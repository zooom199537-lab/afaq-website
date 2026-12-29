// Cloudflare Worker for موسوعة آفاق (ffaa1.com)
// Serves static assets + secure D1 API endpoints (/api/*)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Health check endpoint to verify D1 database connection
    if (url.pathname === '/api/health') {
      try {
        const row = await env.DB.prepare('SELECT COUNT(*) AS users FROM users').first();
        return Response.json({ ok: true, db: 'connected', users: row?.users ?? 0 });
      } catch (err) {
        return Response.json({ ok: false, error: 'DB unavailable' }, { status: 500 });
      }
    }

    // 2. Lootably Offerwall Postback endpoint (requires LOOTABLY_SECRET in Cloudflare Secrets)
    if (url.pathname === '/api/postback/lootably') {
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

      // Verify SHA-256(userID + ip + revenue + currencyReward + secret)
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

    // 3. All other requests -> serve static site assets seamlessly
    return env.ASSETS.fetch(request);
  }
};
