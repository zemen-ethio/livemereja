// functions/transcribe.js
// Live speech-to-text with three providers:
//   - Google Cloud Speech-to-Text V2 (Chirp 2): supports Oromo (om-ET), Amharic (am-ET) and 100+ languages.
//   - Gemini (audio input): strong multilingual transcription, no Cloud billing needed.
//   - Cloudflare Workers AI Whisper large-v3-turbo: free fallback, 99 languages (no official Oromo).
//
// POST /transcribe?language=om&provider=auto|google|gemini|whisper
// Body: raw audio bytes (webm/ogg/wav/mp3) or JSON { audio: "<base64>" }.
//
// Secrets (wrangler pages secret put ... --project-name=livemereja-platform):
//   GOOGLE_API_KEY        Google Cloud API key with Speech-to-Text enabled
//   GOOGLE_CLOUD_PROJECT  Google Cloud project id (or number)
//   GOOGLE_STT_LOCATION   optional, default "us-central1"
//   GEMINI_API_KEY        Google AI Studio key (also used for translation)
//   GEMINI_MODEL          optional, default "gemini-3.8-flash"

const WHISPER_MODEL = '@cf/openai/whisper-large-v3-turbo';
const WHISPER_FALLBACK_MODEL = '@cf/openai/whisper';
const GOOGLE_MODEL = 'chirp_2';
const GOOGLE_DEFAULT_LOCATION = 'us-central1';
const GEMINI_DEFAULT_MODEL = 'gemini-3.8-flash';

// Whisper has weak or no support for these, so auto mode prefers Gemini when a key exists.
const GEMINI_PREFERRED = new Set(['om', 'am', 'ti', 'so', 'sw', 'ha', 'ig', 'yo']);

const LANGUAGE_NAMES = {
  om: 'Afaan Oromoo (Oromo, Latin script)',
  am: 'Amharic (Ethiopic script)',
  ti: 'Tigrinya (Ethiopic script)',
  so: 'Somali',
  sw: 'Swahili',
  en: 'English',
  ar: 'Arabic',
  fr: 'French',
  es: 'Spanish',
  zh: 'Chinese'
};

const BCP47 = {
  om: 'om-ET', am: 'am-ET', ti: 'ti-ET', so: 'so-SO', sw: 'sw-KE',
  ar: 'ar-SA', fr: 'fr-FR', es: 'es-ES', pt: 'pt-BR', de: 'de-DE',
  it: 'it-IT', ru: 'ru-RU', zh: 'cmn-Hans-CN', hi: 'hi-IN', tr: 'tr-TR',
  id: 'id-ID', ko: 'ko-KR', ja: 'ja-JP', en: 'en-US', uk: 'uk-UA',
  fa: 'fa-IR', ur: 'ur-PK', bn: 'bn-BD', ta: 'ta-IN', te: 'te-IN',
  ml: 'ml-IN', mr: 'mr-IN', gu: 'gu-IN', pa: 'pa-IN', th: 'th-TH',
  vi: 'vi-VN', ms: 'ms-MY', fil: 'fil-PH', nl: 'nl-NL', pl: 'pl-PL',
  ro: 'ro-RO', el: 'el-GR', he: 'he-IL', sv: 'sv-SE', no: 'nb-NO',
  da: 'da-DK', fi: 'fi-FI', cs: 'cs-CZ', hu: 'hu-HU', bg: 'bg-BG',
  sr: 'sr-RS', hr: 'hr-HR', sk: 'sk-SK', sl: 'sl-SI', lt: 'lt-LT',
  lv: 'lv-LV', et: 'et-EE', ca: 'ca-ES', af: 'af-ZA', zu: 'zu-ZA',
  xh: 'xh-ZA', ha: 'ha-NG', yo: 'yo-NG', ig: 'ig-NG', rw: 'rw-RW',
  lg: 'lg-UG', ny: 'ny-MW', mg: 'mg-MG', km: 'km-KH', lo: 'lo-LA',
  my: 'my-MM', ne: 'ne-NP', si: 'si-LK', ka: 'ka-GE', hy: 'hy-AM',
  az: 'az-AZ', kk: 'kk-KZ', uz: 'uz-UZ', mn: 'mn-MN', ps: 'ps-AF',
  ku: 'ku-TR', ckb: 'ckb-IQ', sd: 'sd-PK'
};

export async function onRequestPost(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  try {
    if (!env.AI && !env.GOOGLE_API_KEY && !env.GEMINI_API_KEY) {
      return json({ error: 'No speech recognition provider configured' }, 500);
    }

    const contentType = request.headers.get('content-type') || '';
    let bytes;

    if (contentType.includes('application/json')) {
      const body = await request.json();
      if (!body.audio) return json({ error: 'Missing audio' }, 400);
      bytes = Uint8Array.from(atob(body.audio), (c) => c.charCodeAt(0));
    } else {
      const buf = await request.arrayBuffer();
      if (!buf || buf.byteLength === 0) return json({ error: 'Empty audio' }, 400);
      bytes = new Uint8Array(buf);
    }

    const task = url.searchParams.get('task') === 'translate' ? 'translate' : 'transcribe';
    const language = (url.searchParams.get('language') || '').slice(0, 12) || '';
    const requested = (url.searchParams.get('provider') || 'auto').toLowerCase();

    const googleReady = Boolean(env.GOOGLE_API_KEY && env.GOOGLE_CLOUD_PROJECT);
    const geminiReady = Boolean(env.GEMINI_API_KEY);
    const langKey = (language || '').split('-')[0].toLowerCase();
    let useGoogle = false;
    let useGemini = false;
    let warning = null;

    if (task === 'translate') {
      // Chirp 2 only transcribes; Whisper can translate straight to English.
      useGoogle = false;
      useGemini = false;
    } else if (requested === 'google') {
      useGoogle = googleReady;
      if (!googleReady) warning = 'Google Chirp 2 is not configured on the server; using Whisper.';
    } else if (requested === 'gemini') {
      useGemini = geminiReady;
      if (!geminiReady) warning = 'Gemini is not configured on the server; using Whisper.';
    } else if (requested === 'whisper') {
      useGoogle = false;
      useGemini = false;
    } else if (googleReady && toBCP47(language)) {
      // auto: Chirp 2 when configured and the spoken language is known.
      useGoogle = true;
    } else if (geminiReady && GEMINI_PREFERRED.has(langKey)) {
      // auto: Gemini for languages Whisper handles poorly (e.g. Oromo).
      useGemini = true;
    }

    if (useGoogle) {
      try {
        const out = await transcribeWithGoogle({ env, bytes, contentType, language });
        return json(Object.assign({}, out, {
          provider: 'google',
          model: GOOGLE_MODEL,
          warning: null
        }), 200);
      } catch (err) {
        warning = 'Google Chirp 2 failed (' + errMsg(err) + ');';
        if (geminiReady && GEMINI_PREFERRED.has(langKey)) {
          useGemini = true;
          warning += ' trying Gemini.';
        } else {
          warning += ' using Whisper.';
        }
      }
    }

    if (useGemini) {
      try {
        const out = await transcribeWithGemini({ env, bytes, contentType, language });
        return json(Object.assign({}, out, {
          provider: 'gemini',
          model: env.GEMINI_MODEL || GEMINI_DEFAULT_MODEL,
          warning: warning
        }), 200);
      } catch (err) {
        warning = (warning ? warning + ' ' : '') +
          'Gemini failed (' + errMsg(err) + '); using Whisper.';
      }
    }

    const out = await transcribeWithWhisper({ env, bytes, language, task });
    return json(Object.assign({}, out, {
      provider: 'whisper',
      model: WHISPER_MODEL,
      warning: warning
    }), 200);
  } catch (err) {
    return json({ error: errMsg(err) }, 500);
  }
}

async function transcribeWithGoogle({ env, bytes, contentType, language }) {
  if (!env.GOOGLE_API_KEY || !env.GOOGLE_CLOUD_PROJECT) {
    throw new Error('Google Speech-to-Text is not configured');
  }
  const lang = toBCP47(language);
  if (!lang) throw new Error('A supported input language is required for Chirp 2');

  const project = env.GOOGLE_CLOUD_PROJECT;
  const location = env.GOOGLE_STT_LOCATION || GOOGLE_DEFAULT_LOCATION;
  const endpoint =
    'https://speech.googleapis.com/v2/projects/' + encodeURIComponent(project) +
    '/locations/' + encodeURIComponent(location) + '/recognizers/_:recognize';

  const config = { languageCodes: [lang], model: GOOGLE_MODEL };
  const ct = (contentType || '').toLowerCase();
  if (ct.includes('webm')) {
    config.explicitDecodingConfig = { encoding: 'WEBM_OPUS', sampleRateHertz: 48000, audioChannelCount: 1 };
  } else if (ct.includes('ogg')) {
    config.explicitDecodingConfig = { encoding: 'OGG_OPUS', sampleRateHertz: 48000, audioChannelCount: 1 };
  } else {
    config.autoDecodingConfig = {};
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': env.GOOGLE_API_KEY
    },
    body: JSON.stringify({ config: config, content: bytesToBase64(bytes) })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data && data.error && data.error.message ? data.error.message : ('HTTP ' + res.status);
    throw new Error(msg);
  }

  const results = Array.isArray(data.results) ? data.results : [];
  const text = results
    .map((r) => (r.alternatives && r.alternatives[0] && r.alternatives[0].transcript) || '')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  const detected = (results[0] && results[0].languageCode) || lang;

  return { text: text, language: detected };
}

async function transcribeWithGemini({ env, bytes, contentType, language }) {
  if (!env.GEMINI_API_KEY) throw new Error('Gemini is not configured');
  const model = env.GEMINI_MODEL || GEMINI_DEFAULT_MODEL;
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
    encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(env.GEMINI_API_KEY);

  const langKey = (language || '').split('-')[0].toLowerCase();
  const name = LANGUAGE_NAMES[langKey];
  let instruction = name
    ? 'Transcribe the speech in this audio verbatim in ' + name + '.'
    : 'Detect the spoken language and transcribe the speech in this audio verbatim in its native script.';
  instruction += ' Return only the transcript text with natural punctuation. ' +
    'Do not translate, summarize, explain, or add notes. ' +
    'If there is no speech, return an empty string.';

  let mime = (contentType || 'audio/webm').split(';')[0].trim().toLowerCase();
  if (!/^audio\//.test(mime)) mime = 'audio/webm';

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        role: 'user',
        parts: [
          { text: instruction },
          { inlineData: { mimeType: mime, data: bytesToBase64(bytes) } }
        ]
      }],
      generationConfig: { temperature: 0, maxOutputTokens: 1024 }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data && data.error && data.error.message ? data.error.message : ('HTTP ' + res.status);
    throw new Error(msg);
  }
  if (data.promptFeedback && data.promptFeedback.blockReason) {
    throw new Error('blocked: ' + data.promptFeedback.blockReason);
  }

  const parts = data.candidates && data.candidates[0] && data.candidates[0].content
    ? (data.candidates[0].content.parts || [])
    : [];
  let text = parts.map((p) => p.text || '').join('').trim();
  text = text.replace(/^```[a-z]*\s*/i, '').replace(/```$/i, '').trim();
  text = text.replace(/^(transcript|transcription)\s*:\s*/i, '').trim();
  text = text.replace(/^["\u201c](.*)["\u201d]$/s, '$1').trim();
  if (/^\[?(no speech|silence|inaudible)\]?\.?$/i.test(text)) text = '';

  return { text: text, language: language || null };
}

async function transcribeWithWhisper({ env, bytes, language, task }) {
  if (!env.AI) throw new Error('AI binding not configured');

  const audio = Array.from(bytes);
  const input = {
    audio: audio,
    task: task,
    vad_filter: true,
    condition_on_previous_text: false
  };
  if (language) input.language = language;

  let result;
  try {
    result = await env.AI.run(WHISPER_MODEL, input);
  } catch (e) {
    const fallback = { audio: audio, task: task };
    if (language) fallback.language = language;
    result = await env.AI.run(WHISPER_FALLBACK_MODEL, fallback);
  }

  return {
    text: (result && result.text ? result.text : '').trim(),
    language: (result && result.language) || language || null,
    duration: result && result.transcription_info ? result.transcription_info.duration : null
  };
}

function toBCP47(code) {
  if (!code) return null;
  const c = String(code).trim();
  if (/^[a-z]{2,3}-[A-Za-z]{2,4}$/.test(c)) return c;
  return BCP47[c.toLowerCase()] || null;
}

function bytesToBase64(bytes) {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
  }
  return btoa(binary);
}

function errMsg(err) {
  return err && err.message ? err.message : String(err);
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors() });
}

function cors() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json' }, cors())
  });
}
