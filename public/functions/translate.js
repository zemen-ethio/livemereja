// functions/translate.js
// Real-time translation to English + Amharic.
// Order: Google Cloud Translation v2 (if GOOGLE_API_KEY) -> Google web (unofficial)
// -> MyMemory (MYMEMORY_EMAIL raises the daily limit) -> Gemini (GEMINI_API_KEY)
// -> Workers AI LLM. The LLM path uses an English pivot for Amharic.
// Workers AI is a last resort because MyMemory's shared quota is often exhausted
// and Cloudflare's M2M100 model does not support Oromo.
//
// POST /translate
// Body: { "text": "...", "source": "om", "targets": ["en","am"] }
// Response: { "translations": { "en": "...", "am": "..." }, "provider": "google", "warning": null }

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

const GOOGLE_CODE = {
  zh: 'zh-CN',
  fil: 'tl',
  he: 'iw',
  ckb: 'ku',
  nb: 'no'
};

// Tried in order until one returns parseable JSON. Overridable with body.model for testing.
// Llama 4 Scout understands Oromo meaning noticeably better than the others.
const LLM_MODELS = [
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/qwen/qwen3-30b-a3b-fp8'
];

const LANG_NAMES = {
  om: 'Afaan Oromoo (Oromo)',
  am: 'Amharic',
  en: 'English',
  ti: 'Tigrinya',
  so: 'Somali',
  sw: 'Swahili',
  ar: 'Arabic',
  fr: 'French',
  es: 'Spanish',
  zh: 'Chinese'
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const body = await request.json().catch(() => ({}));
    const text = String(body.text || '').trim().slice(0, 2000);
    if (!text) return json({ error: 'Missing text' }, 400);

    const source = normalizeSource(body.source);
    const targets = (Array.isArray(body.targets) && body.targets.length ? body.targets : ['en', 'am'])
      .map((t) => String(t).toLowerCase())
      .filter((t) => /^[a-z]{2,3}$/.test(t))
      .slice(0, 4);

    if (!targets.length) return json({ error: 'No valid targets' }, 400);

    const translations = {};
    const warnings = [];
    const providers = new Set();

    // Same language in and out: pass the text through so identity targets
    // (e.g. English input -> English output) always have content.
    for (const target of targets) {
      if (source !== 'autodetect' && target.split('-')[0] === source) {
        translations[target] = text;
        providers.add('identity');
      }
    }

    if (env.GOOGLE_API_KEY) {
      const todo = targets.filter((t) => !translations[t]);
      try {
        const results = await Promise.all(todo.map(async (target) => {
          return [target, await googleTranslate(env, text, source, target)];
        }));
        for (const pair of results) {
          if (pair[1]) {
            translations[pair[0]] = pair[1];
            providers.add('google');
          }
        }
      } catch (e) {
        warnings.push('Google: ' + errMsg(e));
      }
    }

    let missing = targets.filter((t) => !translations[t]);
    if (missing.length && !env.GOOGLE_API_KEY) {
      const results = await Promise.all(missing.map(async (target) => {
        try {
          return [target, await googleUnofficial(text, source, target)];
        } catch (e) {
          if (!/blocked|HTTP 4|HTTP 5/i.test(errMsg(e))) {
            warnings.push('Google web ' + target + ': ' + errMsg(e));
          }
          return [target, ''];
        }
      }));
      for (const pair of results) {
        if (pair[1]) {
          translations[pair[0]] = pair[1];
          providers.add('google');
        }
      }
    }

    missing = targets.filter((t) => !translations[t]);
    if (missing.length) {
      const results = await Promise.all(missing.map(async (target) => {
        try {
          return [target, await myMemory(env, text, source, target)];
        } catch (e) {
          if (!/quota|no translation|MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(errMsg(e))) {
            warnings.push('MyMemory ' + target + ': ' + errMsg(e));
          }
          return [target, ''];
        }
      }));
      for (const pair of results) {
        if (pair[1]) {
          translations[pair[0]] = pair[1];
          providers.add('mymemory');
        }
      }
    }

    missing = targets.filter((t) => !translations[t]);
    if (missing.length && env.GEMINI_API_KEY) {
      try {
        const gem = await geminiTranslate(env, text, source, missing);
        for (const target of missing) {
          if (gem[target]) {
            translations[target] = gem[target];
            providers.add('gemini');
          }
        }
      } catch (e) {
        warnings.push('Gemini: ' + errMsg(e));
      }
    }

    const attempts = [];
    missing = targets.filter((t) => !translations[t]);
    if (missing.length && env.AI) {
      try {
        const llm = await llmTranslate(env, text, source, missing, body.model, attempts);
        for (const target of missing) {
          if (llm[target]) {
            translations[target] = llm[target];
            providers.add('ai');
          }
        }
      } catch (e) {
        warnings.push('AI translator: ' + errMsg(e));
      }
    }

    if (providers.has('ai')) {
      warnings.push('AI translation; accuracy varies for low-resource languages.');
    }

    return json({
      translations: translations,
      provider: Array.from(providers).join('+') || 'none',
      warning: warnings.length ? warnings.join(' | ') : null,
      // Backward-compatible fields for older callers.
      source: body.source || '',
      english: translations.en || '',
      amharic: translations.am || '',
      debug: body.debug ? attempts : undefined
    }, 200);
  } catch (err) {
    return json({ error: errMsg(err) }, 500);
  }
}

async function googleTranslate(env, text, source, target) {
  const payload = {
    q: text,
    target: GOOGLE_CODE[target] || target,
    format: 'text'
  };
  if (source && source !== 'auto' && source !== 'autodetect') {
    payload.source = GOOGLE_CODE[source] || source;
  }

  const url = 'https://translation.googleapis.com/language/translate/v2?key=' +
    encodeURIComponent(env.GOOGLE_API_KEY);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data && data.error && data.error.message ? data.error.message : ('HTTP ' + res.status);
    throw new Error(msg);
  }
  const t = data && data.data && data.data.translations && data.data.translations[0]
    ? data.data.translations[0].translatedText
    : '';
  return decodeEntities(t || '').trim();
}

// Unofficial Google web endpoint (no key). Works from some networks only.
async function googleUnofficial(text, source, target) {
  const sl = (!source || source === 'autodetect') ? 'auto' : source.split('-')[0];
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' +
    encodeURIComponent(sl) + '&tl=' + encodeURIComponent(target.split('-')[0]) +
    '&dt=t&q=' + encodeURIComponent(text);
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
        '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept': 'application/json'
    }
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json().catch(() => null);
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('bad response');
  const t = data[0]
    .map((seg) => (Array.isArray(seg) ? (seg[0] || '') : ''))
    .join('')
    .trim();
  if (!t) throw new Error('empty translation');
  if (/automated queries|unusual traffic/i.test(t)) throw new Error('blocked');
  return t;
}

async function myMemory(env, text, source, target) {
  const src = (!source || source === 'auto' || source === 'autodetect') ? 'autodetect' : source.split('-')[0];
  let url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) +
    '&langpair=' + encodeURIComponent(src + '|' + target.split('-')[0]);
  // A verified email raises the free daily limit from 5k to 50k characters.
  if (env.MYMEMORY_EMAIL) url += '&de=' + encodeURIComponent(env.MYMEMORY_EMAIL);
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));
  if (data.quotaFinished) throw new Error('daily quota finished');
  if (data.responseStatus && String(data.responseStatus) !== '200') {
    throw new Error(data.responseDetails || ('HTTP ' + data.responseStatus));
  }
  const t = data && data.responseData ? (data.responseData.translatedText || '') : '';
  if (!t || /INVALID SOURCE LANGUAGE|QUERY LENGTH LIMIT|MYMEMORY WARNING|PLEASE SELECT TWO DISTINCT/i.test(t)) {
    throw new Error('no translation');
  }
  return t.trim();
}

async function geminiTranslate(env, text, source, targets) {
  // Same English pivot strategy as the Workers AI path.
  const needPivot = source !== 'en' && targets.includes('am');
  const firstTargets = targets.filter((t) => !(needPivot && t === 'am'));
  if (needPivot && !firstTargets.includes('en')) firstTargets.push('en');

  const first = await geminiRun(env, text, source, firstTargets);
  const result = {};
  for (const target of targets) {
    if (needPivot && target === 'am') continue;
    if (first[target]) result[target] = first[target];
  }
  if (needPivot && first.en) {
    const am = await geminiRun(env, first.en, 'en', ['am']);
    if (am.am) result.am = am.am;
  }
  if (!Object.keys(result).length) throw new Error('unusable output');
  return result;
}

async function geminiRun(env, text, source, targets) {
  const { system, user } = buildPrompt(text, source, targets);
  const model = env.GEMINI_MODEL || 'gemini-3.8-flash';
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
    encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(env.GEMINI_API_KEY);

  const properties = {};
  for (const target of targets) properties[target] = { type: 'STRING' };

  const payload = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 1024,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties,
        required: targets
      }
    }
  };

  let res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  let data = await res.json().catch(() => ({}));
  // Some API versions reject responseSchema; retry with a plain JSON prompt.
  if (!res.ok && res.status === 400 &&
      /responseSchema|responseMimeType|generationConfig|Unknown name|Invalid JSON/i.test(
        (data.error && data.error.message) || '')) {
    delete payload.generationConfig.responseSchema;
    delete payload.generationConfig.responseMimeType;
    payload.generationConfig.temperature = 0.2;
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    data = await res.json().catch(() => ({}));
  }
  if (!res.ok) {
    throw new Error((data.error && data.error.message) || ('HTTP ' + res.status));
  }
  if (data.promptFeedback && data.promptFeedback.blockReason) {
    throw new Error('blocked: ' + data.promptFeedback.blockReason);
  }
  const parts = data.candidates && data.candidates[0] && data.candidates[0].content
    ? (data.candidates[0].content.parts || [])
    : [];
  const raw = parts.map((p) => p.text || '').join('');
  const parsed = parseJsonObject(raw);
  const clean = {};
  for (const target of targets) {
    const value = parsed && typeof parsed[target] === 'string' ? parsed[target].trim() : '';
    if (!value) continue;
    if (value.toLowerCase() === text.trim().toLowerCase()) continue;
    if (target === 'am' && !/[\u1200-\u137F]/.test(value)) continue;
    clean[target] = value;
  }
  if (!Object.keys(clean).length) throw new Error('unusable output');
  return clean;
}

function buildPrompt(text, source, targets) {
  const srcName = source === 'autodetect' ? 'the source language' : (LANG_NAMES[source] || source);
  const targetNames = targets.map((t) => (LANG_NAMES[t] || t) + ' ("' + t + '")').join(', ');

  const system = 'You are a professional translator. Translate faithfully and naturally. ' +
    'Never explain, transliterate, or add notes. When asked for JSON, output only valid minified JSON.';

  const user = 'Source language: ' + srcName + '\n' +
    'Target languages: ' + targetNames + '\n' +
    'Translate the text between the triple quotes:\n"""\n' + text + '\n"""\n\n' +
    'Return ONLY a JSON object with these keys: ' + targets.map((t) => '"' + t + '"').join(', ') + '.\n' +
    'Rules:\n' +
    '- Translate the meaning, not the sounds. Do NOT write source-language words in another script.\n' +
    '- Amharic ("am") must be natural, fluent Amharic in Ethiopic script.\n' +
    '- Keep names, numbers and places unchanged.\n' +
    '- Do not include the source text, explanations, or markdown.';

  return { system, user };
}

async function llmTranslate(env, text, source, targets, modelOverride, attempts) {
  const models = modelOverride ? [modelOverride] : LLM_MODELS;
  // Amharic quality is far better when pivoting through English, so for
  // non-English sources translate to English first and then English -> Amharic.
  const needPivot = source !== 'en' && targets.includes('am');
  const firstTargets = targets.filter((t) => !(needPivot && t === 'am'));
  if (needPivot && !firstTargets.includes('en')) firstTargets.push('en');

  let lastError = null;
  for (const model of models) {
    try {
      const first = await runLlm(env, model, text, source, firstTargets, attempts, 'first');
      const result = {};
      for (const target of targets) {
        if (needPivot && target === 'am') continue;
        if (first[target]) result[target] = first[target];
      }
      if (needPivot) {
        const pivot = first.en || '';
        if (pivot) {
          const am = await runLlm(env, model, pivot, 'en', ['am'], attempts, 'pivot-am');
          if (am.am) result.am = am.am;
        }
      }
      if (Object.keys(result).length) return result;
      lastError = new Error(model + ' returned unusable output');
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError || new Error('no model available');
}

async function runLlm(env, model, text, source, targets, attempts, stage) {
  const { system, user } = buildPrompt(text, source, targets);

  let out;
  try {
    out = await env.AI.run(model, {
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ],
      max_tokens: 1024,
      temperature: 0.2
    });
  } catch (e) {
    if (attempts) attempts.push({ model, stage, error: errMsg(e) });
    throw e;
  }
  const raw = extractAiText(out);
  const parsed = parseJsonObject(raw);
  const clean = {};
  for (const target of targets) {
    const value = parsed && typeof parsed[target] === 'string' ? parsed[target].trim() : '';
    if (!value) continue;
    if (value.toLowerCase() === text.trim().toLowerCase()) continue;
    if (target === 'am' && !/[\u1200-\u137F]/.test(value)) continue;
    clean[target] = value;
  }
  if (attempts) attempts.push({ model, stage, raw, parsed, clean });
  if (!Object.keys(clean).length) throw new Error(model + ' returned unusable output');
  return clean;
}

function extractAiText(out) {
  if (!out) return '';
  if (typeof out === 'string') return out;
  if (typeof out.response === 'string') return out.response;
  if (out.choices && out.choices[0]) {
    const c = out.choices[0];
    if (c.message && typeof c.message.content === 'string') return c.message.content;
    if (typeof c.text === 'string') return c.text;
  }
  if (typeof out.result === 'string') return out.result;
  return '';
}

function parseJsonObject(raw) {
  let s = String(raw || '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .replace(/^\s*(Here[^\n]*|Translation:)\s*/i, '')
    .trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  s = s.slice(start, end + 1);
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function normalizeSource(source) {
  const s = String(source || '').trim().toLowerCase();
  if (!s || s === 'auto' || s === 'autodetect') return 'autodetect';
  return s.split('-')[0];
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16)));
}

function errMsg(err) {
  return err && err.message ? err.message : String(err);
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json' }, CORS)
  });
}
