// functions/contact.js
// Same-origin contact form handler. Replaces the cross-origin Formspree POST
// from the browser (which was failing with "Connection error...").
export async function onRequestPost(context) {
  const { request } = context;
  try {
    const formData = await request.formData();
    const first_name = String(formData.get('first_name') || '').trim();
    const last_name = String(formData.get('last_name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!first_name || !last_name || !email || !message) {
      return json({ error: 'Please fill in all required fields.' }, 400);
    }

    // Forward to Formspree server-side (no CORS / network-from-browser issues).
    const payload = new FormData();
    payload.append('first_name', first_name);
    payload.append('last_name', last_name);
    payload.append('email', email);
    payload.append('phone', phone);
    payload.append('message', message);

    const resp = await fetch('https://formspree.io/f/xvzvaadq', {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' }
    });

    if (resp.ok) {
      return json({ ok: true }, 200);
    }

    const text = await resp.text().catch(() => '');
    return json({ error: `Submission failed (HTTP ${resp.status})${text ? ': ' + text : ''}` }, resp.status);
  } catch (err) {
    return json({ error: err.message || 'Connection error. Please check your network.' }, 502);
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
