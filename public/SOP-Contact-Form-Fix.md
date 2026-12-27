# SOP — Fixing Contact Form "Connection Error" (Cross-Origin Formspree POST)

**Project:** Live Mereja Platform  
**Page:** `public/contact.html`  
**Root cause:** Cross-origin `fetch` to Formspree blocked / failing from the browser  
**Fix:** Same-origin Cloudflare Pages Function (`/contact`) + forward server-side to Formspree  
**Status:** Deployed to production  

---

## 1. Issue Summary

**Symptom:**  
Submitting the contact form on `contact.html` showed:

> "Connection error. Please check your network."

**Root cause:**  
The form's JavaScript posted `FormData` directly from the browser to an external Formspree endpoint:

```
POST https://formspree.io/f/xvzvaadq   (cross-origin)
```

This cross-origin `fetch` failed (CORS, ad-blocker, corporate firewall, or network routing), so the `.catch()` handler surfaced the generic "Connection error" message.

**Why it happened:**  
- Browsers block/restrict cross-origin POSTs depending on CORS policy.
- Formspree endpoint may reject unauthenticated browser POSTs or block requests from certain networks.
- No server-side retry/fallback existed.

---

## 2. What Was Changed

### A. New file: `public/functions/contact.js`

A Cloudflare Pages Function that handles `POST /contact` (same-origin):

1. Receives the form submission from the browser (same-origin, no CORS issue).
2. Validates required fields (`first_name`, `last_name`, `email`, `message`).
3. Forwards the data to Formspree **server-side** (server-to-server, more reliable).
4. Returns JSON `{ ok: true }` on success or `{ error: "..." }` on failure.
5. Includes `OPTIONS` handler for CORS preflight.

### B. Modified file: `public/contact.html`

Changed the frontend `fetch` target:

| Before | After |
|--------|-------|
| `fetch("https://formspree.io/f/xvzvaadq", ...)` | `fetch("/contact", ...)` |
| Cross-origin direct POST | Same-origin POST to Pages Function |
| FormData with `Accept: application/json` | Plain `FormData` body |
| Redirect on `response.ok` | Parse JSON, redirect only if `result.ok` |

On success, the browser redirects to `thank-you.html`. On failure, it displays the server error message instead of a generic network error.

---

## 3. How It Works (Flow)

```
Browser ───── POST /contact ─────> Pages Function ───── POST formspree.io ─────> Formspree API
   (same-origin)                                   (server-side)
        │                                               │
        └───── 200 + { ok: true } ◄─────────────────────┘
        │
        ▼
   Redirect to thank-you.html
```

---

## 4. SOP: Fix Same Issue on Other Websites

If another website shows **"Connection error" / network failure** on a contact form, follow these steps:

### Step 1 — Confirm the failing endpoint

Open Browser DevTools → **Network tab** → Submit the form → Find the failing request.

If the request goes to an **external service** (e.g., `formspree.io`, `getform.io`, `formsubmit.co`, a third-party API) and fails with CORS / network error, the issue is cross-origin.

### Step 2 — Decide the fix architecture

**Recommended:** Move the form submission behind a **same-origin server endpoint** (Cloudflare Pages Function, Vercel Edge Function, Netlify Function, AWS Lambda, or your own backend). The browser calls your origin; your server calls the third-party service.

**Alternative:** If you cannot run server code, switch to a form service that supports **client-side CORS** or use an `<form action="...">` HTML POST (full page redirect, no JS fetch).

### Step 3 — Create a same-origin handler (Cloudflare Pages example)

1. Create `functions/<name>.js` in your Pages project:

```js
export async function onRequestPost(context) {
  const { request } = context;
  try {
    const formData = await request.formData();
    // validate fields...

    // Forward to third-party service server-side
    const resp = await fetch('https://third-party-form-endpoint', {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    if (resp.ok) return json({ ok: true }, 200);
    return json({ error: 'Submission failed' }, resp.status);
  } catch (err) {
    return json({ error: err.message || 'Connection error' }, 502);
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
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
  });
}
```

2. Update the frontend `fetch` to call `"/<name>"` instead of the external URL.
3. Parse the JSON response and redirect / show message accordingly.

### Step 4 — Deploy & test

- Deploy the function (e.g., `wrangler pages deploy` for Cloudflare Pages).
- Submit the form and confirm:
  - No more "Connection error" message.
  - Success redirect works.
  - Error messages surface server-side reasons (not generic network errors).

### Step 5 — Checklist

- [ ] DevTools Network shows request to same-origin `/contact` (not external).
- [ ] Function returns JSON `{ ok: true }` on success.
- [ ] Browser redirects to thank-you page.
- [ ] Invalid submissions return a clear error message.
- [ ] Works behind ad-blockers / corporate networks (server-side forward).

---

## 5. Files Changed in This Fix

| File | Action | Purpose |
|------|--------|---------|
| `public/functions/contact.js` | Created | Same-origin Pages Function; forwards to Formspree server-side |
| `public/contact.html:259` | Edited | Frontend `fetch` changed from external Formspree URL to `/contact` |

**Deployment:** `npm run deploy` → published to production branch on Cloudflare Pages.

---

*End of SOP*