// Cloudflare Worker for موسوعة آفاق (ffaa1.com)
// Serves static assets + D1 API endpoints (/api/*) + Cloudflare Access protected Admin API (/api/admin/*)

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

function getAuthenticatedAdmin(request, env) {
  // Primary: Cloudflare Access Zero Trust header (injected ONLY by Cloudflare after Email OTP)
  const cfEmail = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').trim().toLowerCase();
  if (cfEmail) {
    const allowedEmail = (env.ADMIN_EMAIL || '').trim().toLowerCase();
    if (!allowedEmail || cfEmail === allowedEmail) {
      return { ok: true, method: 'cloudflare-access', email: cfEmail };
    }
    return { ok: false, reason: 'email_mismatch' };
  }

  // Fallback: optional x-admin-key header matching env.ADMIN_KEY secret
  const headerKey = (request.headers.get('x-admin-key') || '').trim();
  if (headerKey && env.ADMIN_KEY && timingSafeEqualStr(headerKey, env.ADMIN_KEY)) {
    return { ok: true, method: 'admin-key', email: env.ADMIN_EMAIL || 'admin' };
  }

  return { ok: false, reason: 'unauthorized' };
}

async function ensureArticlesTable(env) {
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


    // 1b. Server-side RSS News Proxy (eliminates browser CORS & rate-limit failures across all 12 languages)
    if (path === '/api/news' && request.method === 'GET') {
      const target = (url.searchParams.get('url') || '').trim();
      if (!target || !/^https:\/\//i.test(target)) {
        return Response.json({ ok: false, error: 'Invalid URL' }, { status: 400 });
      }
      try {
        const parsed = new URL(target);
        if (parsed.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(parsed.hostname)) {
          return Response.json({ ok: false, error: 'Forbidden host' }, { status: 403 });
        }
        const upstream = await fetch(target, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; AfaqNewsBot/1.0; +https://ffaa1.com)',
            'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'
          },
          cf: { cacheTtl: 300, cacheEverything: true }
        });
        if (!upstream.ok) {
          return Response.json({ ok: false, status: upstream.status, items: [] }, { status: 502 });
        }
        const xml = await upstream.text();
        const items = [];
        const entryRegex = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
        let m;
        while ((m = entryRegex.exec(xml)) !== null && items.length < 25) {
          const block = m[1];
          const pick = (tag) => {
            const r = new RegExp('<' + tag + '\b[^>]*>([\s\S]*?)<\/' + tag + '>', 'i');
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
          const pubDate = pick('pubDate') || pick('published') || pick('updated') || '';
          const desc = (pick('description') || pick('summary') || '').slice(0, 220);
          if (title) items.push({ title, link, pubDate, description: desc });
        }
        return Response.json(
          { status: 'ok', ok: true, items },
          { headers: { 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } }
        );
      } catch (err) {
        return Response.json({ ok: false, items: [] }, { status: 502 });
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
      // Backwards-compatible server-side key verification
      if (path === '/api/admin/verify' && request.method === 'POST') {
        const expected = env.ADMIN_KEY;
        if (!expected) {
          return Response.json({ ok: false, error: 'ADMIN_KEY not configured' }, { status: 503 });
        }
        try {
          const body = await request.json();
          const provided = String(body && body.key || '');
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

      // 3a. Who am I
      if (path === '/api/admin/me' && request.method === 'GET') {
        return Response.json({ ok: true, email: auth.email, method: auth.method });
      }

      // 3b. List ALL articles (published + drafts)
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

      // 3c. Create new article
      if (path === '/api/admin/articles' && request.method === 'POST') {
        try {
          await ensureArticlesTable(env);
          const data = await request.json();
          const title = String(data.title || '').trim();
          const category = String(data.category || 'ثقافة عامة').trim();
          const summary = String(data.summary || '').trim();
          const body = String(data.body || '').trim();
          const imageUrl = String(data.image_url || '').trim();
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

      // 3d. Update or Delete article by ID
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
            const imageUrl = String(data.image_url || '').trim();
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
      if (hash !== expected) {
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

    // 5. All other requests -> serve static site assets seamlessly
    return env.ASSETS.fetch(request);
  }
};
