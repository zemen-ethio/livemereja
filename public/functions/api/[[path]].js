// functions/api/[[path]].js
// Proxies /api/* requests to the FastAPI backend (Render).
// Keeps the cybersecurity page same-origin (no third-party redirects from the browser).
export async function onRequest(context) {
  const { request, env, params } = context;
  const backendOrigin = (env.BACKEND_ORIGIN || 'https://livemereja.onrender.com').replace(/\/$/, '');

  const incoming = new URL(request.url);
  const pathParts = params.path ? (Array.isArray(params.path) ? params.path : [params.path]) : [];
  const backendPath = '/api/' + pathParts.map(encodeURIComponent).join('/');
  const target = backendOrigin + backendPath + incoming.search;

  const headers = new Headers();
  const contentType = request.headers.get('content-type');
  if (contentType) headers.set('content-type', contentType);
  const accept = request.headers.get('accept');
  if (accept) headers.set('accept', accept);

  const init = {
    method: request.method,
    headers,
  };
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.text();
  }

  try {
    const resp = await fetch(target, init);
    const body = await resp.text();
    const outHeaders = new Headers();
    const respContentType = resp.headers.get('content-type') || 'application/json';
    outHeaders.set('content-type', respContentType);
    outHeaders.set('cache-control', 'no-store');
    return new Response(body, { status: resp.status, headers: outHeaders });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Backend unavailable', detail: err.message }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }
}