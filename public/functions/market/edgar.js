// functions/market/edgar.js — Real-time EDGAR watchlist dashboard
// Reads /watchlist.txt, fetches SEC EDGAR filings, returns HTML fragment.
// Deployed at /market/edgar on Cloudflare Pages.

const SEC_UA = 'Livemereja Market Dashboard (contact@livemereja.uk)';
const DELAY_MS = 260; // ~4 req/sec, under SEC's 10 req/sec limit

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

async function fetchJson(url) {
  const resp = await fetch(url, {
    headers: {
      'User-Agent': SEC_UA,
      'Accept-Encoding': 'gzip, deflate',
    },
    cf: { cacheTtl: 60, cacheEverything: true },
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
  return resp.json();
}

function readWatchlist(text) {
  return text.split('\n')
    .map((l) => l.split('#')[0].trim())
    .filter(Boolean);
}

async function resolveTickers(tickers) {
  const data = await fetchJson('https://www.sec.gov/files/company_tickers.json');
  const byTicker = {};
  for (const row of Object.values(data)) {
    byTicker[String(row.ticker).toUpperCase()] = {
      cik: Number(row.cik_str),
      title: row.title,
    };
  }
  const out = [];
  for (const t of tickers) {
    const key = t.toUpperCase();
    const info = byTicker[key];
    if (info) {
      out.push({ ticker: key, cik: info.cik, title: info.title });
    } else {
      out.push({ ticker: key, cik: null, title: key, error: 'Not found in SEC ticker file' });
    }
  }
  return out;
}

async function getFilingsSummary(cik) {
  const sub = await fetchJson(`https://data.sec.gov/submissions/CIK${String(cik).padStart(10, '0')}.json`);
  const r = sub.filings.recent;
  const n = r.accessionNumber.length;
  const items = r.items || Array(n).fill('');

  const today = new Date();
  const d30 = new Date(today.getTime() - 30 * 86400000).toISOString().slice(0, 10);

  const RED = new Set(['1.03', '2.06', '3.01', '4.01', '4.02']);
  const WATCH = new Set(['1.01', '2.01', '5.01', '5.02']);

  let n8k = 0;
  let nRed = 0;
  let nWatch = 0;

  for (let i = 0; i < n; i++) {
    const date = r.filingDate[i];
    if (date >= d30 && r.form[i].startsWith('8-K')) {
      n8k++;
      const its = (items[i] || '').split(',').map((x) => x.trim()).filter(Boolean);
      for (const it of its) {
        if (RED.has(it)) nRed++;
        if (WATCH.has(it)) nWatch++;
      }
    }
  }

  let status = 'green';
  let label = 'Clear';
  if (nRed > 0) {
    status = 'red';
    label = 'Review now';
  } else if (nWatch > 0) {
    status = 'amber';
    label = 'Watch';
  }

  return { status, label, n8k, nRed, nWatch };
}

function styleBlock() {
  return `
:root{--bg:#f6f7f9;--card:#fff;--ink:#1b2330;--mute:#667085;--line:#e4e7ec;--red:#b42318;--redbg:#fef3f2;--green:#067647;--amber:#b54708;--ambbg:#fdf3e7;--accent:#1d4ed8}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:16px}
h2{font-size:16px;margin:0 0 8px}
.sub{color:var(--mute);font-size:12px;margin-bottom:16px}
.banner{display:flex;gap:12px;align-items:center;border-radius:10px;padding:14px 18px;margin-bottom:16px;border:1px solid var(--line);background:var(--card)}
.dot{width:12px;height:12px;border-radius:50%;flex:none}
.dot.red{background:var(--red)}.dot.amber{background:var(--amber)}.dot.green{background:var(--green)}
.banner b{font-size:16px}.banner span{color:var(--mute);font-size:13px;display:block}
.wrap{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:10px}
table{border-collapse:collapse;width:100%;font-size:13px}
th,td{padding:8px 12px;text-align:left;border-bottom:1px solid var(--line);white-space:nowrap}
th{color:var(--mute);font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.03em}
tr:last-child td{border-bottom:0}
.pill{color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600}
.pill.red2{background:var(--red)}.pill.amber{background:var(--amber)}.pill.green{background:var(--green)}
.counts{display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.count{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 14px;min-width:110px}
.count b{display:block;font-size:20px}.count span{color:var(--mute);font-size:12px}
.note{color:var(--mute);font-size:11px;margin-top:12px}
.refresh{font-size:11px;color:var(--mute);margin-top:8px}
`;
}

export async function onRequest(context) {
  try {
    const { request } = context;
    const origin = new URL(request.url).origin;

    // Read watchlist.txt from the same origin (served as static asset)
    let watchlistText = '';
    try {
      const wlResp = await fetch(`${origin}/watchlist.txt`);
      if (wlResp.ok) watchlistText = await wlResp.text();
    } catch (e) {
      // watchlist.txt may not exist yet; continue empty
    }

    const tickers = readWatchlist(watchlistText);
    const resolved = await resolveTickers(tickers);

    const companies = [];
    for (const entry of resolved) {
      if (entry.error) {
        companies.push({
          ticker: entry.ticker, name: entry.title,
          status: 'gray', label: 'Not found', n8k: 0, nRed: 0, nWatch: 0,
        });
        continue;
      }
      try {
        const info = await getFilingsSummary(entry.cik);
        companies.push({
          ticker: entry.ticker,
          name: entry.title || entry.ticker,
          ...info,
        });
      } catch (e) {
        companies.push({
          ticker: entry.ticker, name: entry.title || entry.ticker,
          status: 'gray', label: 'Error', n8k: 0, nRed: 0, nWatch: 0,
        });
      }
      await new Promise((r) => setTimeout(r, DELAY_MS));
    }

    const nRed = companies.filter((c) => c.status === 'red').length;
    const nAmber = companies.filter((c) => c.status === 'amber').length;

    let bannerStatus = 'green';
    let bannerHead = 'No red-flag or watch-list events';
    if (nRed > 0) {
      bannerStatus = 'red';
      bannerHead = `${nRed} organization(s) need review now`;
    } else if (nAmber > 0) {
      bannerStatus = 'amber';
      bannerHead = `${nAmber} organization(s) to watch`;
    }

    const rows = companies.map((c) => {
      const pill = c.status === 'red' ? 'red2' : c.status === 'amber' ? 'amber' : 'green';
      return `<tr>
        <td><span class="pill ${pill}">${escapeHtml(c.label)}</span></td>
        <td><b>${escapeHtml(c.ticker)}</b> ${escapeHtml(c.name)}</td>
        <td>${c.n8k}</td>
        <td>${c.nRed}</td>
        <td>${c.nWatch}</td>
      </tr>`;
    }).join('');

    const now = new Date().toLocaleString();
    const css = styleBlock();
    const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EDGAR Watchlist</title><style>${css}</style></head><body>
    <h2>EDGAR Watchlist Status</h2>
    <div class="sub">SEC EDGAR filings &bull; Updated live &bull; Source: data.sec.gov</div>
    <div class="banner"><div class="dot ${bannerStatus}"></div><div><b>${escapeHtml(bannerHead)}</b><span>${companies.length} organizations monitored. Red = bankruptcy, impairment, delisting, auditor change or restatement. Amber = material agreement, acquisition, control or officer change.</span></div></div>
    <div class="counts">
      <div class="count"><b>${companies.length}</b><span>Organizations</span></div>
      <div class="count"><b>${nRed}</b><span>Red-flag (30d)</span></div>
      <div class="count"><b>${nAmber}</b><span>Watch list (30d)</span></div>
    </div>
    <div class="wrap"><table><tr><th>Status</th><th>Organization</th><th>8-Ks (30d)</th><th>Red items</th><th>Watch items</th></tr>${rows}</table></div>
    <div class="refresh">Auto-refreshes every 60 seconds &bull; ${now}</div>
    </body></html>`;

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    return new Response(`EDGAR dashboard error: ${escapeHtml(err.message)}`, {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
