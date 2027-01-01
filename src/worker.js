// Cloudflare Worker for موسوعة آفاق (ffaa1.com)
// Serves static assets + D1 API endpoints (/api/*) + Cloudflare Access protected Admin API (/api/admin/*)
// v82 Hardened: fail-closed ADMIN_EMAIL check, /api/news RSS allowlist + CORS lock + size cap,
// timingSafeEqualStr on postback, image_url protocol validation, and isolate-cached table init.

let _articlesTableReady = false;
let _viewsTableReady = false;
let _subscribersTableReady = false;

const ALLOWED_NEWS_HOSTS = new Set([
  'feeds.bbci.co.uk',
  'www.bbc.com',
  'www.bbc.co.uk',
  'www.aljazeera.net',
  'www.skynewsarabia.com',
  'www.tagesschau.de',
  'aitnews.com',
  'www.aitnews.com',
  'rss.dw.com',
  'www.france24.com',
  'arabic.cnn.com',
  'www.reutersagency.com',
]);

function timingSafeEqualStr(aStr, bStr) {
  const enc = new TextEncoder();
  const a = enc.encode(String(aStr || ''));
  const b = enc.encode(String(bStr || ''));
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    diff |= (a[i] || 0) ^ (b[i] || 0);
  }
  return diff === 0 && a.length > 0;
}

function isAllowedNewsHost(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/\.$/, '');
  return ALLOWED_NEWS_HOSTS.has(h);
}

function sanitizeImageUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (s.startsWith('/') && !s.startsWith('//')) return s.slice(0, 500);
  if (/^https:\/\//i.test(s)) return s.slice(0, 500);
  return '';
}

function getAuthenticatedAdmin(request, env) {
  // Primary: Cloudflare Access Zero Trust header (injected ONLY by Cloudflare after Email OTP)
  const cfEmail = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').trim().toLowerCase();
  if (cfEmail) {
    const allowedEmail = (env.ADMIN_EMAIL || '').trim().toLowerCase();
    // Fail-closed: ADMIN_EMAIL must be explicitly configured
    if (allowedEmail && cfEmail === allowedEmail) {
      return { ok: true, method: 'cloudflare-access', email: cfEmail };
    }
    return { ok: false, reason: allowedEmail ? 'email_mismatch' : 'admin_email_not_configured' };
  }

  // Fallback: optional x-admin-key header matching env.ADMIN_KEY secret
  const headerKey = (request.headers.get('x-admin-key') || '').trim();
  if (headerKey && env.ADMIN_KEY && timingSafeEqualStr(headerKey, env.ADMIN_KEY)) {
    return { ok: true, method: 'admin-key', email: env.ADMIN_EMAIL || 'admin' };
  }

  return { ok: false, reason: 'unauthorized' };
}

async function ensureArticlesTable(env) {
  if (_articlesTableReady) return;
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS custom_articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'ثقافة عامة',
      summary TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      author TEXT NOT NULL DEFAULT 'موسوعة آفاق',
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `).run();
  _articlesTableReady = true;
}

async function ensureViewsTable(env) {
  if (_viewsTableReady) return;
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT NOT NULL,
      country TEXT DEFAULT 'XX',
      referrer TEXT DEFAULT 'direct',
      visitor_hash TEXT NOT NULL,
      day TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`
  ).run();
  await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_pv_day ON page_views(day)`).run();
  _viewsTableReady = true;
}

async function ensureSubscribersTable(env) {
  if (_subscribersTableReady) return;
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT DEFAULT '',
      email TEXT NOT NULL UNIQUE,
      lang TEXT DEFAULT 'ar',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`
  ).run();
  _subscribersTableReady = true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // 1. Health check endpoint to verify D1 database connection
    if (path === '/api/health') {
      try {
        const row = await env.DB.prepare('SELECT COUNT(*) AS users FROM users').first();
        return Response.json({ ok: true, db: 'connected', users: row?.users ?? 0 });
      } catch (err) {
        return Response.json({ ok: false, error: 'DB unavailable' }, { status: 500 });
      }
    }

    // 1b. Server-side RSS News Proxy (strict allowlist against SSRF + size cap + origin lock)
    if (path === '/api/news' && request.method === 'GET') {
      const target = (url.searchParams.get('url') || '').trim();
      if (!target || !/^https:\/\//i.test(target)) {
        return Response.json({ ok: false, error: 'Invalid URL' }, { status: 400 });
      }
      try {
        let parsed = new URL(target);
        if (!isAllowedNewsHost(parsed.hostname)) {
          return Response.json({ ok: false, error: 'Forbidden host' }, { status: 403 });
        }
        const fetchOpts = {
          redirect: 'manual',
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; AfaqNewsBot/1.0; +https://ffaa1.com)',
            'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'
          },
          cf: { cacheTtl: 300, cacheEverything: true }
        };
        let upstream = await fetch(parsed.toString(), fetchOpts);
        // Follow at most 1 redirect if it stays on an allowlisted HTTPS host
        if (upstream.status >= 300 && upstream.status < 400) {
          const loc = upstream.headers.get('location');
          if (!loc) return Response.json({ ok: false, items: [] }, { status: 502 });
          const nextUrl = new URL(loc, parsed);
          if (nextUrl.protocol !== 'https:' || !isAllowedNewsHost(nextUrl.hostname)) {
            return Response.json({ ok: false, error: 'Forbidden redirect' }, { status: 403 });
          }
          upstream = await fetch(nextUrl.toString(), fetchOpts);
        }
        if (!upstream.ok) {
          return Response.json({ ok: false, status: upstream.status, items: [] }, { status: 502 });
        }
        const rawXml = await upstream.text();
        if (rawXml.length > 2_000_000) {
          return Response.json({ ok: false, error: 'Feed too large', items: [] }, { status: 502 });
        }
        const items = [];
        const entryRegex = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
        let m;
        while ((m = entryRegex.exec(rawXml)) !== null && items.length < 25) {
          const block = m[1];
          const pick = (tag) => {
            const r = new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)<\\/' + tag + '>', 'i');
            const hit = r.exec(block);
            if (!hit) return '';
            return hit[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').trim();
          };
          const title = pick('title');
          let link = pick('link');
          if (!link) {
            const hm = /<link[^>]+href=["']([^"']+)["']/i.exec(block);
            if (hm) link = hm[1];
          }
          if (link && !/^https?:\/\//i.test(link)) link = '';
          const pubDate = pick('pubDate') || pick('published') || pick('updated') || '';
          const desc = (pick('description') || pick('summary') || '').slice(0, 220);
          if (title) items.push({ title, link, pubDate, description: desc });
        }
        return Response.json(
          { status: 'ok', ok: true, items },
          { headers: { 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': 'https://ffaa1.com' } }
        );
      } catch (err) {
        return Response.json({ ok: false, items: [] }, { status: 502 });
      }
    }

    // 1c. Public Newsletter Subscribe endpoint (stored safely in Cloudflare D1)
    if (path === '/api/subscribe' && request.method === 'POST') {
      try {
        const data = await request.json();
        const email = String((data && data.email) || '').trim().toLowerCase().slice(0, 180);
        const name = String((data && data.name) || '').trim().slice(0, 100);
        const lang = String((data && data.lang) || 'ar').trim().toLowerCase().slice(0, 10) || 'ar';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return Response.json({ ok: false, error: 'invalid_email' }, { status: 400 });
        }
        await ensureSubscribersTable(env);
        const res = await env.DB.prepare(
          'INSERT OR IGNORE INTO subscribers (name, email, lang) VALUES (?, ?, ?)'
        ).bind(name, email, lang).run();
        if (!res.meta || res.meta.changes === 0) {
          return Response.json({ ok: false, status: 'exists' }, { status: 409 });
        }
        return Response.json({ ok: true, status: 'subscribed' }, { status: 201 });
      } catch (err) {
        return Response.json({ ok: false, error: 'db_error' }, { status: 500 });
      }
    }

    // 1d. Live World Webcams API powered by YouTube Data API v3 (eventType=live ONLY, smart fallback, 30-min cache)
    if (path === '/api/cams' && request.method === 'GET') {
      const code = (url.searchParams.get('country') || '').trim().toLowerCase().replace(/[^a-z]/g, '').slice(0, 8);
      const refresh = url.searchParams.get('refresh') === '1';
      const CAM_QUERIES = {
        sa: ['Makkah live', 'Saudi Arabia live'],
        tr: ['Istanbul live', 'Turkey live'],
        ae: ['Dubai live', 'UAE live'],
        eg: ['Cairo live', 'Egypt live'],
        jo: ['Amman live', 'Jordan live'],
        lb: ['Beirut live', 'Lebanon live'],
        ps: ['Jerusalem live', 'Al Aqsa live'],
        sy: ['Damascus live', 'Syria live'],
        iq: ['Baghdad live', 'Iraq live'],
        kw: ['Kuwait live', 'Kuwait City live'],
        qa: ['Doha live', 'Qatar live'],
        bh: ['Bahrain live', 'Manama live'],
        om: ['Muscat live', 'Oman live'],
        ye: ['Yemen live', 'Sanaa live'],
        ma: ['Morocco live', 'Marrakech live'],
        dz: ['Algiers live', 'Algeria live'],
        tn: ['Tunis live', 'Tunisia live'],
        ly: ['Libya live', 'Tripoli live'],
        sd: ['Sudan live', 'Khartoum live'],
        us: ['Times Square live', 'New York live cam'],
        gb: ['London live', 'UK live cam'],
        fr: ['Paris live', 'Eiffel Tower live'],
        de: ['Berlin live', 'Germany live cam'],
        it: ['Rome live', 'Venice live cam'],
        es: ['Madrid live', 'Barcelona live cam'],
        pt: ['Lisbon live', 'Portugal live cam'],
        nl: ['Amsterdam live', 'Netherlands live cam'],
        ch: ['Switzerland live cam', 'Zurich live'],
        at: ['Vienna live', 'Austria live cam'],
        gr: ['Athens live', 'Santorini live cam'],
        se: ['Stockholm live', 'Sweden live cam'],
        no: ['Norway live cam', 'Oslo live'],
        pl: ['Warsaw live', 'Poland live cam'],
        ru: ['Moscow live', 'Russia live cam'],
        jp: ['Tokyo live', 'Shibuya live cam'],
        kr: ['Seoul live', 'Korea live cam'],
        cn: ['Hong Kong live', 'Shanghai live'],
        th: ['Bangkok live', 'Thailand live cam'],
        my: ['Kuala Lumpur live', 'Malaysia live'],
        id: ['Bali live', 'Jakarta live'],
        in: ['Mumbai live', 'India live cam'],
        au: ['Sydney live', 'Australia live cam'],
        ca: ['Toronto live', 'Niagara Falls live'],
        br: ['Rio de Janeiro live', 'Brazil live cam']
      };
      const isNyWindow = Date.now() < Date.parse('2027-01-01T03:00:00Z');
      CAM_QUERIES.events = isNyWindow
        ? ['New Year 2027 fireworks live', 'New Year live stream', 'fireworks live']
        : ['festival live stream', 'fireworks live', 'street festival live'];
      if (!code || !CAM_QUERIES[code]) {
        return Response.json({ ok: false, error: 'Unsupported country', cams: [] }, { status: 400 });
      }
      if (!env.YOUTUBE_API_KEY) {
        return Response.json({ ok: false, error: 'YOUTUBE_API_KEY not configured', cams: [] }, { status: 503 });
      }

      async function searchYtLive(q) {
        const ytUrl = new URL('https://www.googleapis.com/youtube/v3/search');
        ytUrl.searchParams.set('part', 'snippet');
        ytUrl.searchParams.set('type', 'video');
        ytUrl.searchParams.set('eventType', 'live');
        ytUrl.searchParams.set('videoEmbeddable', 'true');
        ytUrl.searchParams.set('safeSearch', 'moderate');
        ytUrl.searchParams.set('maxResults', '10');
        ytUrl.searchParams.set('q', q);
        ytUrl.searchParams.set('key', env.YOUTUBE_API_KEY);
        const upstream = await fetch(ytUrl.toString(), { headers: { 'Accept': 'application/json' } });
        if (!upstream.ok) {
          let detail = '';
          try { const errJ = await upstream.json(); detail = (errJ && errJ.error && errJ.error.message) || ''; } catch (e) {}
          return { ok: false, status: upstream.status, detail, items: [] };
        }
        const json = await upstream.json();
        return { ok: true, items: json.items || [] };
      }

      try {
        const cache = caches.default;
        const cacheKey = new Request(url.origin + '/__cache/cams_v3/' + code + (code === 'events' ? (isNyWindow ? '_ny' : '_gen') : ''), { method: 'GET' });
        if (!refresh) {
          const cached = await cache.match(cacheKey);
          if (cached) return cached;
        }
        const queries = CAM_QUERIES[code];
        const seen = new Set();
        const cams = [];
        let lastErr = null;
        for (const q of queries) {
          const res = await searchYtLive(q);
          if (!res.ok) {
            lastErr = res;
            break;
          }
          for (const item of res.items) {
            const id = item && item.id && item.id.videoId;
            if (!id || seen.has(id)) continue;
            seen.add(id);
            const sn = item.snippet || {};
            cams.push({
              id,
              title: String(sn.title || 'Live Cam').slice(0, 90),
              channel: String(sn.channelTitle || '').slice(0, 60),
              thumb: (sn.thumbnails && sn.thumbnails.medium && sn.thumbnails.medium.url) || ''
            });
            if (cams.length >= 6) break;
          }
          if (cams.length >= 2) break;
        }
        if (lastErr && cams.length === 0) {
          return Response.json(
            { ok: false, error: 'YouTube API error', status: lastErr.status, detail: lastErr.detail, cams: [] },
            { status: 502, headers: { 'Cache-Control': 'no-store' } }
          );
        }
        const ttl = cams.length > 0 ? (refresh ? 120 : 1800) : 30;
        const resp = Response.json(
          { ok: true, country: code, updated_at: new Date().toISOString(), count: cams.length, cams },
          { headers: { 'Cache-Control': 'public, max-age=' + ttl } }
        );
        if (cams.length > 0) {
          await cache.put(cacheKey, resp.clone());
        }
        return resp;
      } catch (err) {
        return Response.json({ ok: false, error: 'Cams fetch failed', cams: [] }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
      }
    }

    // 2. Public endpoint: list published custom articles stored in D1
    if (path === '/api/articles' && request.method === 'GET') {
      try {
        await ensureArticlesTable(env);
        const { results } = await env.DB.prepare(
          `SELECT id, title, category, summary, body, image_url, author, created_at, updated_at
           FROM custom_articles
           WHERE status = 'published'
           ORDER BY id DESC
           LIMIT 200`
        ).all();
        return Response.json({ ok: true, articles: results || [] });
      } catch (err) {
        return Response.json({ ok: false, error: 'DB error' }, { status: 500 });
      }
    }

    // 3. Protected Admin API (/api/admin/*) — requires Cloudflare Access Email OTP
    if (path.startsWith('/api/admin/')) {
      if (path === '/api/admin/verify' && request.method === 'POST') {
        const expected = env.ADMIN_KEY;
        if (!expected) {
          return Response.json({ ok: false, error: 'ADMIN_KEY not configured' }, { status: 503 });
        }
        try {
          const body = await request.json();
          const provided = String((body && body.key) || '');
          if (timingSafeEqualStr(provided, expected)) {
            return Response.json({ ok: true });
          }
          return Response.json({ ok: false }, { status: 403 });
        } catch (e) {
          return Response.json({ ok: false }, { status: 400 });
        }
      }

      const auth = getAuthenticatedAdmin(request, env);
      if (!auth.ok) {
        return Response.json(
          { ok: false, error: 'Unauthorized: Cloudflare Access verification required.' },
          { status: 403 }
        );
      }

      if (path === '/api/admin/me' && request.method === 'GET') {
        return Response.json({ ok: true, email: auth.email, method: auth.method });
      }

      if (path === '/api/admin/stats' && request.method === 'GET') {
        try {
          await ensureViewsTable(env);
          const today = new Date().toISOString().slice(0, 10);
          const d7 = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);

          const [tRow, wRow, aRow, topPages, topCountries, topRefs, daily] = await Promise.all([
            env.DB.prepare('SELECT COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS visitors FROM page_views WHERE day = ?').bind(today).first(),
            env.DB.prepare('SELECT COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS visitors FROM page_views WHERE day >= ?').bind(d7).first(),
            env.DB.prepare('SELECT COUNT(*) AS views FROM page_views').first(),
            env.DB.prepare('SELECT path, COUNT(*) AS views FROM page_views WHERE day >= ? GROUP BY path ORDER BY views DESC LIMIT 10').bind(d7).all(),
            env.DB.prepare('SELECT country, COUNT(*) AS views FROM page_views WHERE day >= ? GROUP BY country ORDER BY views DESC LIMIT 10').bind(d7).all(),
            env.DB.prepare('SELECT referrer, COUNT(*) AS views FROM page_views WHERE day >= ? GROUP BY referrer ORDER BY views DESC LIMIT 10').bind(d7).all(),
            env.DB.prepare('SELECT day, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS visitors FROM page_views WHERE day >= ? GROUP BY day ORDER BY day DESC').bind(d7).all(),
          ]);

          return Response.json({
            ok: true,
            today,
            today_views: (tRow && tRow.views) || 0,
            today_visitors: (tRow && tRow.visitors) || 0,
            week_views: (wRow && wRow.views) || 0,
            week_visitors: (wRow && wRow.visitors) || 0,
            total_views: (aRow && aRow.views) || 0,
            top_pages: (topPages && topPages.results) || [],
            top_countries: (topCountries && topCountries.results) || [],
            top_referrers: (topRefs && topRefs.results) || [],
            daily_7d: (daily && daily.results) || [],
          });
        } catch (err) {
          return Response.json({ ok: false, error: 'Stats DB error' }, { status: 500 });
        }
      }

      if (path === '/api/admin/subscribers' && request.method === 'GET') {
        try {
          await ensureSubscribersTable(env);
          const { results } = await env.DB.prepare(
            'SELECT id, name, email, lang, created_at FROM subscribers ORDER BY id DESC LIMIT 500'
          ).all();
          return Response.json({ ok: true, subscribers: results || [], count: (results || []).length });
        } catch (err) {
          return Response.json({ ok: false, error: 'Subscribers DB error' }, { status: 500 });
        }
      }

      if (path === '/api/admin/articles' && request.method === 'GET') {
        try {
          await ensureArticlesTable(env);
          const { results } = await env.DB.prepare(
            `SELECT id, title, category, summary, body, image_url, author, status, created_at, updated_at
             FROM custom_articles
             ORDER BY id DESC`
          ).all();
          return Response.json({ ok: true, articles: results || [] });
        } catch (err) {
          return Response.json({ ok: false, error: 'DB error' }, { status: 500 });
        }
      }

      if (path === '/api/admin/articles' && request.method === 'POST') {
        try {
          await ensureArticlesTable(env);
          const data = await request.json();
          const title = String(data.title || '').trim();
          const category = String(data.category || 'ثقافة عامة').trim();
          const summary = String(data.summary || '').trim();
          const body = String(data.body || '').trim();
          const imageUrl = sanitizeImageUrl(data.image_url);
          const author = String(data.author || 'موسوعة آفاق').trim() || 'موسوعة آفاق';
          const status = data.status === 'draft' ? 'draft' : 'published';

          if (!title || !body) {
            return Response.json({ ok: false, error: 'العنوان والمحتوى مطلوبان.' }, { status: 400 });
          }

          const res = await env.DB.prepare(
            `INSERT INTO custom_articles (title, category, summary, body, image_url, author, status)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(title, category, summary, body, imageUrl, author, status).run();

          return Response.json({ ok: true, id: res.meta?.last_row_id || null }, { status: 201 });
        } catch (err) {
          return Response.json({ ok: false, error: 'تعذر حفظ المقال' }, { status: 500 });
        }
      }

      const match = path.match(/^\/api\/admin\/articles\/(\d+)$/);
      if (match) {
        const id = Number(match[1]);
        await ensureArticlesTable(env);

        if (request.method === 'PUT') {
          try {
            const data = await request.json();
            const title = String(data.title || '').trim();
            const category = String(data.category || 'ثقافة عامة').trim();
            const summary = String(data.summary || '').trim();
            const body = String(data.body || '').trim();
            const imageUrl = sanitizeImageUrl(data.image_url);
            const author = String(data.author || 'موسوعة آفاق').trim() || 'موسوعة آفاق';
            const status = data.status === 'draft' ? 'draft' : 'published';

            if (!title || !body) {
              return Response.json({ ok: false, error: 'العنوان والمحتوى مطلوبان.' }, { status: 400 });
            }

            await env.DB.prepare(
              `UPDATE custom_articles
               SET title = ?, category = ?, summary = ?, body = ?, image_url = ?, author = ?, status = ?, updated_at = datetime('now')
               WHERE id = ?`
            ).bind(title, category, summary, body, imageUrl, author, status, id).run();

            return Response.json({ ok: true, id });
          } catch (err) {
            return Response.json({ ok: false, error: 'تعذر تعديل المقال' }, { status: 500 });
          }
        }

        if (request.method === 'DELETE') {
          try {
            await env.DB.prepare('DELETE FROM custom_articles WHERE id = ?').bind(id).run();
            return Response.json({ ok: true, id });
          } catch (err) {
            return Response.json({ ok: false, error: 'تعذر حذف المقال' }, { status: 500 });
          }
        }
      }

      return Response.json({ ok: false, error: 'Not found' }, { status: 404 });
    }

    // 4. Lootably Offerwall Postback endpoint (requires LOOTABLY_SECRET in Cloudflare Secrets)
    if (path === '/api/postback/lootably') {
      const secret = env.LOOTABLY_SECRET;
      if (!secret) {
        return new Response('Postback secret not configured', { status: 503 });
      }
      const p = url.searchParams;
      const userId = (p.get('userID') || '').trim();
      const txId = (p.get('transactionID') || '').trim();
      const ip = (p.get('ip') || '').trim();
      const revenue = (p.get('revenue') || '0').trim();
      const currencyReward = (p.get('currencyReward') || '0').trim();
      const offerName = (p.get('offerName') || '').trim();
      const status = (p.get('status') || '1').trim();
      const hash = (p.get('hash') || '').trim().toLowerCase();

      if (!userId || !txId || !hash) {
        return new Response('0', { status: 400 });
      }

      const data = new TextEncoder().encode(userId + ip + revenue + currencyReward + secret);
      const digest = await crypto.subtle.digest('SHA-256', data);
      const expected = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
      if (!timingSafeEqualStr(hash, expected)) {
        return new Response('Invalid hash', { status: 403 });
      }

      const pts = Math.max(0, Math.round(Number(currencyReward) || 0));
      const payout = Math.max(0, Number(revenue) || 0);
      if (status !== '1' || pts <= 0) {
        return new Response('1', { status: 200 });
      }

      try {
        const res = await env.DB.prepare(
          'INSERT OR IGNORE INTO offer_conversions (provider, tx_id, user_id, offer_name, payout_usd, reward_points, status) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).bind('lootably', txId, Number(userId) || 0, offerName, payout, pts, 'approved').run();

        if (res.meta && res.meta.changes > 0) {
          await env.DB.prepare(
            'UPDATE users SET points = points + ?, total_earned = total_earned + ? WHERE id = ?'
          ).bind(pts, pts, Number(userId) || 0).run();
        }
        return new Response('1', { status: 200 });
      } catch (e) {
        return new Response('0', { status: 500 });
      }
    }

    // 4b. Lightweight privacy-friendly D1 page view tracker (no raw IPs, bot-filtered)
    if (path === '/api/track' && request.method === 'POST') {
      try {
        const ua = (request.headers.get('User-Agent') || '').toLowerCase();
        if (/bot|spider|crawl|headless|slurp|lighthouse|pingdom|uptime/i.test(ua)) {
          return new Response(null, { status: 204 });
        }
        let payload = {};
        try { payload = await request.json(); } catch (e) {}
        let p = String(payload.path || '/').slice(0, 120);
        if (!p.startsWith('/')) p = '/' + p;
        if (p.startsWith('/admin') || p.startsWith('/api')) {
          return new Response(null, { status: 204 });
        }
        const rawRef = String(payload.ref || '').trim();
        let ref = 'direct';
        if (rawRef) {
          try {
            const h = new URL(rawRef).hostname.replace(/^www\./, '').toLowerCase();
            ref = (h && h !== 'ffaa1.com') ? h.slice(0, 60) : 'internal';
          } catch (e) { ref = 'direct'; }
        }
        const country = ((request.cf && request.cf.country) || 'XX').toUpperCase().slice(0, 4);
        const day = new Date().toISOString().slice(0, 10);
        const ip = request.headers.get('CF-Connecting-IP') || '0.0.0.0';
        const hashBuf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + '|' + ua.slice(0, 80) + '|' + day));
        const vHash = [...new Uint8Array(hashBuf)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');

        await ensureViewsTable(env);
        await env.DB.prepare(
          'INSERT INTO page_views (path, country, referrer, visitor_hash, day) VALUES (?, ?, ?, ?, ?)'
        ).bind(p, country, ref, vHash, day).run();
        return new Response(null, { status: 204 });
      } catch (e) {
        return new Response(null, { status: 204 });
      }
    }

    // 5. All other requests -> serve static site assets seamlessly
    return env.ASSETS.fetch(request);
  }
};
