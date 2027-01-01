;/* === script === */

    const CATEGORIES = [{"id": "visited", "name": "دول زرتها", "short": "دول زرتها", "icon": "map-pin", "color": "#0e7490", "grad": "from-[#0c4a6e] to-[#0891b2]"}, {"id": "online_income", "name": "الربح من الإنترنت", "short": "الربح من النت", "icon": "badge-dollar-sign", "color": "#0d6e4e", "grad": "from-[#094532] to-[#158f67]"}, {"id": "tech", "name": "تقنية وذكاء اصطناعي", "short": "التقنية", "icon": "cpu", "color": "#0f4c5c", "grad": "from-[#0f4c5c] to-[#1f7a8c]"}, {"id": "health", "name": "صحة ولياقة", "short": "الصحة", "icon": "heart-pulse", "color": "#2a7b6f", "grad": "from-[#1e6056] to-[#3ca190]"}, {"id": "economy", "name": "اقتصاد وأعمال", "short": "الاقتصاد", "icon": "bar-chart-3", "color": "#0f766e", "grad": "from-[#0d5e58] to-[#14919b]"}, {"id": "finance", "name": "مال وأعمال", "short": "المال والأعمال", "icon": "trending-up", "color": "#b07d2b", "grad": "from-[#8f631c] to-[#d4a34c]"}, {"id": "science", "name": "علوم وفضاء", "short": "العلوم", "icon": "atom", "color": "#2b4c7e", "grad": "from-[#1c355c] to-[#3b6ca8]"}, {"id": "history", "name": "تاريخ وحضارات", "short": "التاريخ", "icon": "landmark", "color": "#7c4d32", "grad": "from-[#5e3822] to-[#a36b49]"}, {"id": "travel", "name": "سفر وسياحة", "short": "السفر", "icon": "compass", "color": "#1d6f8a", "grad": "from-[#145266] to-[#3397b8]"}, {"id": "food", "name": "طبخ ووصفات", "short": "الطبخ", "icon": "utensils", "color": "#a84432", "grad": "from-[#823223] to-[#cc6450]"}, {"id": "self", "name": "تطوير الذات", "short": "تطوير الذات", "icon": "sparkles", "color": "#6a4c93", "grad": "from-[#4e3570] to-[#8f6ec0]"}, {"id": "sports", "name": "رياضة", "short": "الرياضة", "icon": "trophy", "color": "#2e6f40", "grad": "from-[#1f522e] to-[#479c5f]"}, {"id": "culture", "name": "ثقافة وفنون", "short": "الثقافة", "icon": "book-open", "color": "#8c3b5a", "grad": "from-[#66273f] to-[#b55c7e]"}, {"id": "games", "name": "ألعاب وجيمنج", "short": "الألعاب", "icon": "gamepad-2", "color": "#5b3a8c", "grad": "from-[#43276b] to-[#7c53b8]"}, {"id": "crypto", "name": "بيتكوين وعملات رقمية", "short": "البيتكوين", "icon": "coins", "color": "#c97a16", "grad": "from-[#9a5c0c] to-[#e09b33]"}, {"id": "en", "name": "English Articles & Stories", "short": "English", "icon": "globe", "color": "#1e4e79", "grad": "from-[#163a5c] to-[#2e6fa8]"}, {"id": "tr", "name": "Türkçe Makale ve Hikâyeler", "short": "Türkçe", "icon": "languages", "color": "#a32838", "grad": "from-[#7a1b28] to-[#c94253]"}, {"id": "other", "name": "World Languages (FR/ES/DE/IT/PT)", "short": "لغات أخرى", "icon": "globe-2", "color": "#2f6b55", "grad": "from-[#214f3e] to-[#469678]"}, {"id": "medical", "name": "طبي: أمراض وعلاجها", "short": "أمراض وعلاجها", "icon": "stethoscope", "color": "#0d7377", "grad": "from-[#0a4f52] to-[#14919b]"}, {"id": "home_remedy", "name": "علاج منزلي ووصفات طبيعية", "short": "علاج منزلي", "icon": "leaf", "color": "#2f6f4e", "grad": "from-[#1e4d35] to-[#3f9167]"}, {"id": "countries", "name": "دول العالم وتاريخها", "short": "دول العالم", "icon": "globe", "color": "#1e3a5f", "grad": "from-[#142842] to-[#2e5d96]"}, {"id": "programming", "name": "تعلم البرمجة من الصفر (20 جزءاً)", "short": "البرمجة (20)", "icon": "code-2", "color": "#4338ca", "grad": "from-[#1e1b4b] to-[#4338ca]"}];
    let BASE_ARTICLES = [];
    window.__articlesLoading = true;
    window.__articlesLoadError = false;
    let ARTICLES = [...BASE_ARTICLES];
    
    const ART_MEDIA = {"biz": "images/biz.webp", "tech": "images/tech.webp", "health": "images/health.webp", "visited": "images/travel.webp", "travel": "images/travel.webp", "food": "images/food.webp", "science": "images/science.webp", "sports": "images/sports.webp", "culture": "images/culture.webp", "anime_action": "images/anime_action.webp", "anime_fantasy": "images/anime_fantasy.webp", "anime_mystery": "images/anime_mystery.webp", "anime_scifi": "images/anime_scifi.webp"};
    const CAT_MEDIA_KEY = {"online_income": "biz", "economy": "biz", "finance": "biz", "crypto": "biz", "tech": "tech", "programming": "tech", "health": "health", "medical": "health", "home_remedy": "health", "travel": "travel", "countries": "travel", "history": "travel", "food": "food", "science": "science", "sports": "sports", "culture": "culture", "self": "culture", "en": "culture", "tr": "culture", "other": "culture", "games": "tech"};
    const ANIME_MEDIA_KEY = {"أكشن": "anime_action", "فانتازيا": "anime_fantasy", "غموض": "anime_mystery", "دراما": "anime_mystery", "مغامرات": "anime_scifi", "خيال علمي": "anime_scifi"};
    function getCategoryCover(catId) { return ART_MEDIA[CAT_MEDIA_KEY[catId] || 'culture']; }
    function getAnimeCover(genre) { return ART_MEDIA[ANIME_MEDIA_KEY[genre] || 'anime_fantasy']; }
    const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
    const STORAGE_KEY = 'afaq_magazine_state_v1';

    const DEFAULT_STATE = {
      visits: 1,
      impressions: 0,
      skips: 0,
      revenue: 0,
      cpm: 5.0,
      countdown: 5,
      adMode: 'every',
      sponsorHeadline: 'اعرض إعلانك هنا أمام آلاف القراء يومياً',
      adCode: '',
      savedIds: [],
      likedIds: [],
      customArticles: [],
      editedArticles: {},
      deletedIds: [],
      dark: false,
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_STATE };
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          visits: (parsed.visits || 0) + 1,
          savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
          likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : [],
        };
      } catch (e) {
        return { ...DEFAULT_STATE };
      }
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    const state = loadState();
    saveState();

    function rebuildArticles() {
      const deleted = new Set(Array.isArray(state.deletedIds) ? state.deletedIds : []);
      const edited = state.editedArticles && typeof state.editedArticles === 'object' ? state.editedArticles : {};
      const custom = Array.isArray(state.customArticles) ? state.customArticles : [];
      const baseList = BASE_ARTICLES.filter(a => !deleted.has(a.id)).map(a => edited[a.id] ? { ...a, ...edited[a.id] } : a);
      const customList = custom.filter(a => !deleted.has(a.id)).map(a => edited[a.id] ? { ...a, ...edited[a.id] } : a);
      ARTICLES = [...customList, ...baseList];
    }
    rebuildArticles();
    const __loadedArticleCats = new Set();
    async function ensureCategoryLoaded(cat) {
      if (!cat || __loadedArticleCats.has(cat)) return;
      try {
        const res = await fetch(`data/cats/${encodeURIComponent(cat)}.json?v=43`, { cache: 'no-cache' });
        if (!res.ok) return;
        const items = await res.json();
        if (!Array.isArray(items)) return;
        const byId = new Map(items.map(it => [it.id, it]));
        BASE_ARTICLES = BASE_ARTICLES.map(a => byId.has(a.id) ? byId.get(a.id) : a);
        __loadedArticleCats.add(cat);
        rebuildArticles();
      } catch (e) {}
    }
    async function loadExternalArticles() {
      window.__articlesLoading = true;
      window.__articlesLoadError = false;
      try {
        let res = await fetch('data/articles-index.json?v=77', { cache: 'no-cache' });
        if (!res.ok) res = await fetch('data/articles.json', { cache: 'default' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error('Invalid JSON');
        BASE_ARTICLES = data;
        // Render instantly first, then merge live D1 articles in background (zero loading delay)
        setTimeout(async () => {
          try {
            const ctrl = new AbortController();
            const tid = setTimeout(() => ctrl.abort(), 3500);
            const d1Res = await fetch('/api/articles', { cache: 'no-store', signal: ctrl.signal });
            clearTimeout(tid);
            if (d1Res.ok) {
              const d1Json = await d1Res.json();
              if (d1Json && d1Json.ok && Array.isArray(d1Json.articles) && d1Json.articles.length) {
                const catMap = {
                  'ثقافة عامة': 'culture',
                  'تكنولوجيا وذكاء اصطناعي': 'tech',
                  'سفر وسياحة': 'travel',
                  'تاريخ وحضارات': 'history',
                  'علوم وفضاء': 'science',
                  'اقتصاد وأعمال': 'economy',
                  'أنمي ومانغا': 'anime',
                  'دول زرتها': 'visited'
                };
                const liveArts = d1Json.articles.map(a => {
                  const rawBody = String(a.body || '');
                  const htmlBody = rawBody.includes('<') ? rawBody : rawBody.split(/\n+/).map(p => '<p>' + p.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</p>').join('\n');
                  const words = rawBody.trim().split(/\s+/).filter(Boolean).length;
                  const mins = Math.max(1, Math.round(words / 180));
                  return {
                    id: 100000 + Number(a.id || 0),
                    cat: catMap[a.category] || 'culture',
                    title: String(a.title || ''),
                    summary: String(a.summary || rawBody.slice(0, 140)),
                    content: htmlBody,
                    image: String(a.image_url || ''),
                    readTime: mins + ' دقائق',
                    author: String(a.author || 'موسوعة آفاق'),
                    date: String(a.created_at || '').slice(0, 10) || '2026-12-29',
                    views: 0,
                    featured: true,
                    _fromD1: true
                  };
                });
                const existing = new Set(BASE_ARTICLES.map(x => x.id));
                const fresh = liveArts.filter(x => !existing.has(x.id));
                if (fresh.length) {
                  BASE_ARTICLES = fresh.concat(BASE_ARTICLES);
                  if (typeof rebuildArticles === 'function') rebuildArticles();
                  if (typeof renderAll === 'function') renderAll();
                }
              }
            }
          } catch (e) {}
        }, 50);
        window.__articlesLoading = false;
        window.__articlesLoadError = false;
        rebuildArticles();
        if (typeof renderAll === 'function') renderAll();
        if (typeof updateStatsUI === 'function') updateStatsUI();
        if (window.lucide) lucide.createIcons();
      } catch (err) {
        window.__articlesLoading = false;
        window.__articlesLoadError = true;
        if (typeof renderAll === 'function') renderAll();
      }
    }
    try { loadExternalArticles(); } catch (e) { setTimeout(loadExternalArticles, 50); }

    // Ephemeral UI state
    let activeCategory = 'all';
    let showSavedOnly = false;
    let searchQuery = '';
    let sortBy = 'newest';
    let currentPage = 1;
    const PER_PAGE = 7;
    let currentArticleId = null;
    let fontScale = 1;
    let adTimer = null;
    let pendingGateAction = null;
    let pendingGateLabel = 'المحتوى';
    let sessionGatePassed = false;

    // Elements
    const el = (id) => document.getElementById(id);

    function showToast(msg) {
      el('toastText').textContent = msg;
      el('toast').classList.remove('hidden');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el('toast').classList.add('hidden'), 2600);
    }

    function applyTheme() {
      const root = document.documentElement;
      root.classList.add('theme-switching');
      root.classList.toggle('dark', Boolean(state.dark));
      requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove('theme-switching'));
      });
    }

    function fmtMoney(num, digits = 3) {
      return '$' + Number(num || 0).toFixed(digits);
    }

    function updateStatsUI() {
      const setTxt = (id, val) => { const n = el(id); if (n) n.textContent = val; };
      setTxt('statArticles', 'آلاف');
      setTxt('cmsCountTab', ARTICLES.length);
      setTxt('statSkips', state.skips.toLocaleString('en-US'));
      setTxt('statRevenue', fmtMoney(state.revenue, 3));
      setTxt('navEarningsBadge', fmtMoney(state.revenue, 2));
      setTxt('savedCountBadge', state.savedIds.length); const bnb = el('bnSavedBadge'); if (bnb) { bnb.textContent = state.savedIds.length; bnb.style.display = state.savedIds.length > 0 ? 'inline-flex' : 'none'; }
      if (el('quickAdToggle')) el('quickAdToggle').checked = state.adMode !== 'off';

      setTxt('dashVisits', state.visits.toLocaleString('en-US'));
      setTxt('dashImpressions', state.impressions.toLocaleString('en-US'));
      setTxt('dashSkips', state.skips.toLocaleString('en-US'));
      setTxt('dashRevenue', fmtMoney(state.revenue, 3));

      const cpmVal = Number(state.cpm) || 5;
      setTxt('calc1k', '$' + (cpmVal).toLocaleString('en-US', { maximumFractionDigits: 2 }));
      setTxt('calc10k', '$' + (cpmVal * 10).toLocaleString('en-US', { maximumFractionDigits: 2 }));
      setTxt('calc100k', '$' + (cpmVal * 100).toLocaleString('en-US', { maximumFractionDigits: 2 }));
    }

    function renderCategoryPills() {
      const wrap = el('categoryPills');
      const allActive = !showSavedOnly && activeCategory === 'all';
      let html = `
        <button data-cat="all" class="cat-pill shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition flex items-center gap-1.5 ${allActive ? 'cat-pill-active shadow-md' : 'bg-white/15 text-white border-white/25 hover:bg-white/25'}">
          <span>الكل</span>
          <span class="px-1.5 py-0.5 rounded-full text-[10px] ${allActive ? 'bg-black/15 text-[#0b1b22]' : 'bg-white/15 text-[#f7dca0]'}">${ARTICLES.length}</span>
        </button>`;
      for (const c of CATEGORIES) {
        const count = ARTICLES.filter(a => a.cat === c.id).length;
        const active = !showSavedOnly && activeCategory === c.id;
        html += `
          <button data-cat="${c.id}" class="cat-pill shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition flex items-center gap-1.5 ${active ? 'cat-pill-active shadow-md' : 'bg-white/15 text-white border-white/25 hover:bg-white/25'}">
            <i data-lucide="${c.icon}" class="w-3.5 h-3.5"></i>
            <span>${c.short}</span>
            <span class="px-1.5 py-0.5 rounded-full text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800'}">${count}</span>
          </button>`;
      }
      wrap.innerHTML = html;
      wrap.querySelectorAll('.cat-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          showSavedOnly = false;
          activeCategory = btn.dataset.cat;
          currentPage = 1;
          renderAll();
        });
      });
      if (window.lucide) lucide.createIcons();
    }

    function getFilteredArticles() {
      const q = searchQuery.trim().toLowerCase();
      let list = ARTICLES.filter(a => {
        if (showSavedOnly && !state.savedIds.includes(a.id)) return false;
        if (!showSavedOnly && activeCategory !== 'all' && a.cat !== activeCategory) return false;
        if (q) {
          const catName = CAT_MAP[a.cat]?.name || '';
          const hay = `${a.title} ${a.summary} ${catName} ${a.author}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list = [...list];
      if (sortBy === 'newest') {
        list.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
        if (!showSavedOnly && activeCategory === 'all' && !q) {
          // Interleave articles across different categories so every page of 7 is varied!
          const buckets = new Map();
          for (const item of list) {
            if (!buckets.has(item.cat)) buckets.set(item.cat, []);
            buckets.get(item.cat).push(item);
          }
          const mixed = [];
          let added = true;
          let idx = 0;
          while (added) {
            added = false;
            for (const arr of buckets.values()) {
              if (idx < arr.length) { mixed.push(arr[idx]); added = true; }
            }
            idx++;
          }
          list = mixed;
        }
      }
      else if (sortBy === 'views') list.sort((a, b) => b.views - a.views);
      else if (sortBy === 'shortest') list.sort((a, b) => a.readTime - b.readTime);
      else if (sortBy === 'longest') list.sort((a, b) => b.readTime - a.readTime);
      return list;
    }

    function renderGrid() {
      const list = getFilteredArticles();
      const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;

      el('resultsCount').textContent = list.length;
      if (showSavedOnly) el('catalogHeading').textContent = 'المقالات المحفوظة';
      else if (activeCategory === 'all') el('catalogHeading').textContent = 'جميع المقالات';
      else el('catalogHeading').textContent = (CAT_MAP[activeCategory] && CAT_MAP[activeCategory].name) || 'المقالات';

      const hasFilter = showSavedOnly || activeCategory !== 'all' || searchQuery.trim().length > 0;
      el('clearFiltersBtn').classList.toggle('hidden', !hasFilter);
      if (el('medicalDisclaimerBanner')) el('medicalDisclaimerBanner').classList.toggle('hidden', !(activeCategory === 'medical' || activeCategory === 'home_remedy'));
      if (el('visitedIntroBanner')) el('visitedIntroBanner').classList.toggle('hidden', activeCategory !== 'visited' || showSavedOnly);

      const grid = el('articlesGrid');
      const empty = el('emptyState');
      const pag = el('pagination');

      if (list.length === 0) {
        pag.innerHTML = '';
        if (window.__articlesLoading) {
          empty.classList.add('hidden');
          grid.innerHTML = '<div class="col-span-full py-16 text-center bg-white dark:bg-[#132329] rounded-3xl border border-[#e8dfd1] dark:border-slate-800"><div class="w-10 h-10 mx-auto mb-3 rounded-full border-4 border-[#c8963e]/30 border-t-[#c8963e] animate-spin"></div><div class="text-sm font-bold text-[#0f4c5c] dark:text-[#e3b868]">جاري تحميل المقالات...</div></div>';
          return;
        }
        if (window.__articlesLoadError) {
          empty.classList.add('hidden');
          grid.innerHTML = '<div class="col-span-full py-14 text-center bg-white dark:bg-[#132329] rounded-3xl border border-[#e8dfd1] dark:border-slate-800"><div class="text-sm font-bold text-slate-600 dark:text-slate-300 mb-3">تعذّر تحميل المقالات — تحقق من الاتصال وحاول مجدداً.</div><button type="button" onclick="loadExternalArticles()" class="px-5 py-2.5 rounded-xl bg-[#0f4c5c] text-white text-xs font-bold hover:bg-[#0b3a47] transition">إعادة المحاولة</button></div>';
          return;
        }
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }
      empty.classList.add('hidden');

      const start = (currentPage - 1) * PER_PAGE;
      const slice = list.slice(start, start + PER_PAGE);

      grid.innerHTML = slice.map(a => {
        const c = CAT_MAP[a.cat] || CAT_MAP['culture'] || { name: 'عام', short: 'عام', icon: 'book-open', color: '#0f4c5c', grad: 'from-[#0f4c5c] to-[#1f7a8c]' };
        const isSaved = state.savedIds.includes(a.id);
        return `
          <article class="group bg-white dark:bg-[#132329] rounded-2xl overflow-hidden border border-[#e8dfd1] dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col">
            <button data-open="${a.id}" class="text-right relative h-36 bg-gradient-to-br ${c.grad} p-4 flex flex-col justify-between text-white overflow-hidden">
              <img src="${getCategoryCover(a.cat)}" alt="${c.short}" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#071820]/85 via-[#071820]/35 to-[#071820]/20 pointer-events-none"></div>
              <div class="absolute -left-6 -bottom-6 opacity-15 pointer-events-none">
                <i data-lucide="${c.icon}" class="w-28 h-28"></i>
              </div>
              <div class="flex items-center justify-between w-full relative z-10">
                <span class="px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-[11px] font-bold flex items-center gap-1">
                  <i data-lucide="${c.icon}" class="w-3 h-3"></i>
                  ${c.short}
                </span>
                <span class="text-[11px] bg-black/20 px-2 py-0.5 rounded-md font-semibold">#${a.id}</span>
              </div>
              <div class="relative z-10 flex items-center gap-2 text-[11px] text-white/90">
                <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i> ${String(a.readTime || '').includes('د') ? a.readTime : a.readTime + ' د'}</span>
                <span>•</span>
                <span class="inline-flex items-center gap-1"><i data-lucide="eye" class="w-3 h-3"></i> ${a.views.toLocaleString('en-US')}</span>
              </div>
            </button>

            <div class="p-4 flex-1 flex flex-col">
              <button data-open="${a.id}" dir="${['en','tr','other'].includes(a.cat) ? 'ltr' : 'rtl'}" class="${['en','tr','other'].includes(a.cat) ? 'text-left' : 'text-right'}">
                <h3 class="font-extrabold text-[15px] leading-snug text-[#1c282e] dark:text-white group-hover:text-[#0f4c5c] dark:group-hover:text-[#e3b868] transition line-clamp-2 mb-2">
                  ${a.title}
                </h3>
                <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4">
                  ${a.summary}
                </p>
              </button>

              <div class="mt-auto pt-3 border-t border-[#f0e9dd] dark:border-slate-800 flex items-center justify-between gap-2">
                <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  ${a.author} • ${a.date}
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button data-like="${a.id}" class="px-2 py-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition flex items-center gap-1 text-[11px] font-bold ${state.likedIds.includes(a.id) ? 'text-rose-500' : 'text-slate-500 dark:text-slate-400'}" title="إعجاب">
                    <span>${state.likedIds.includes(a.id) ? '❤️' : '🤍'}</span>
                    <span>${Math.floor(a.views / 38) + (state.likedIds.includes(a.id) ? 1 : 0)}</span>
                  </button>
                  <button data-save="${a.id}" class="p-1.5 rounded-lg hover:bg-[#f4efe4] dark:hover:bg-slate-800 transition" title="${isSaved ? 'إزالة من المحفوظة' : 'حفظ المقال'}">
                    <i data-lucide="bookmark" class="w-4 h-4 ${isSaved ? 'text-[#c8963e] fill-[#c8963e]' : 'text-slate-400'}"></i>
                  </button>
                  <button data-open="${a.id}" class="px-2.5 py-1 rounded-lg bg-[#0f4c5c]/10 dark:bg-[#e3b868]/15 text-[#0f4c5c] dark:text-[#e3b868] text-[11px] font-bold hover:bg-[#0f4c5c] hover:text-white dark:hover:bg-[#e3b868] dark:hover:text-[#0b161a] transition">
                    اقرأ المقال
                  </button>
                </div>
              </div>
            </div>
          </article>`;
      }).join('');

      grid.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', () => requestOpenArticle(Number(btn.dataset.open)));
      });
      grid.querySelectorAll('[data-save]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleSave(Number(btn.dataset.save));
        });
      });
      grid.querySelectorAll('[data-like]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = Number(btn.dataset.like);
          toggleLikeWithBurst(id, e, btn);
          const liked = state.likedIds.includes(id);
          const art = ARTICLES.find(x => x.id === id);
          btn.className = `px-2 py-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition flex items-center gap-1 text-[11px] font-bold ${liked ? 'text-rose-500' : 'text-slate-500 dark:text-slate-400'}`;
          btn.innerHTML = `<span>${liked ? '❤️' : '🤍'}</span><span>${(art ? Math.floor(art.views / 38) : 0) + (liked ? 1 : 0)}</span>`;
        });
      });

      // Luxury Smart Compact Pagination (max 5 visible page numbers + quick jump)
      if (totalPages <= 1) {
        pag.innerHTML = '';
      } else {
        const goPage = (p) => {
          const target = Math.min(totalPages, Math.max(1, Number(p) || 1));
          if (target === currentPage) return;
          currentPage = target;
          renderGrid();
          el('catalogControls').scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        const pages = [];
        pages.push(1);
        if (currentPage > 3) pages.push('...');
        for (let p = Math.max(2, currentPage - 1); p <= Math.min(totalPages - 1, currentPage + 1); p++) {
          pages.push(p);
        }
        if (currentPage < totalPages - 2) pages.push('...');
        if (totalPages > 1) pages.push(totalPages);

        const navBtn = (label, target, disabled, iconName, iconFirst) => `
          <button data-page="${target}" ${disabled ? 'disabled' : ''} class="h-9 px-3 rounded-xl bg-white dark:bg-[#0d1c22] border border-[#e4dacb] dark:border-slate-700 hover:border-[#c8963e] hover:bg-[#0f4c5c] hover:text-white text-[#0f4c5c] dark:text-[#f7dca0] text-xs font-extrabold transition flex items-center gap-1 disabled:opacity-35 disabled:cursor-not-allowed shadow-sm">
            ${iconFirst ? `<i data-lucide="${iconName}" class="w-3.5 h-3.5"></i><span>${label}</span>` : `<span>${label}</span><i data-lucide="${iconName}" class="w-3.5 h-3.5"></i>`}
          </button>`;

        let numsHtml = pages.map(p => {
          if (p === '...') return `<span class="px-1 text-slate-400 text-xs font-extrabold select-none">•••</span>`;
          const active = p === currentPage;
          return `<button data-page="${p}" class="w-9 h-9 rounded-xl text-xs font-extrabold transition ${active ? 'bg-gradient-to-br from-[#0b5666] to-[#1593a6] text-white border border-[#f7dca0]/80 shadow-md scale-105' : 'bg-white dark:bg-[#0d1c22] border border-[#e4dacb] dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#c8963e]'}">${p}</button>`;
        }).join('');

        pag.innerHTML = `
          <div class="w-full max-w-xl mx-auto rounded-2xl bg-white/95 dark:bg-[#132329]/95 border border-[#c8963e]/35 shadow-lg px-3 py-3 flex flex-col items-center gap-2.5">
            <div class="flex items-center justify-between gap-2 w-full">
              ${navBtn('السابق', Math.max(1, currentPage - 1), currentPage === 1, 'chevron-right', true)}
              <div class="flex items-center justify-center gap-1 sm:gap-1.5 flex-wrap">
                ${numsHtml}
              </div>
              ${navBtn('التالي', Math.min(totalPages, currentPage + 1), currentPage === totalPages, 'chevron-left', false)}
            </div>
            <div class="flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-2 border-t border-[#efe6d6] dark:border-slate-800 w-full">
              <span>صفحة <strong class="text-[#0f4c5c] dark:text-[#f7dca0]">${currentPage}</strong> من <strong>${totalPages}</strong></span>
              <span class="opacity-40">•</span>
              <label for="pagJumpInput" class="flex items-center gap-1.5">
                <span>انتقل إلى:</span>
                <input id="pagJumpInput" type="number" min="1" max="${totalPages}" value="${currentPage}" class="w-14 px-2 py-0.5 rounded-lg text-center bg-[#faf7f2] dark:bg-[#0d1c22] border border-[#e4dacb] dark:border-slate-700 text-[#0f4c5c] dark:text-[#f7dca0] text-xs font-extrabold focus:outline-none focus:border-[#c8963e]" />
              </label>
              <button id="pagJumpBtn" type="button" class="px-2.5 py-0.5 rounded-lg bg-[#c8963e] hover:bg-[#b5842e] text-white text-[11px] font-extrabold transition">اذهب</button>
            </div>
          </div>`;

        pag.querySelectorAll('[data-page]').forEach(b => {
          b.addEventListener('click', () => goPage(b.dataset.page));
        });
        const jInp = document.getElementById('pagJumpInput');
        const jBtn = document.getElementById('pagJumpBtn');
        if (jBtn && jInp) {
          jBtn.addEventListener('click', () => goPage(jInp.value));
          jInp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') goPage(jInp.value); });
        }
      }

      if (window.lucide) lucide.createIcons();
    }

    function toggleSave(id) {
      const idx = state.savedIds.indexOf(id);
      if (idx === -1) {
        state.savedIds.push(id);
        showToast('تم حفظ المقال في المفضلة');
      } else {
        state.savedIds.splice(idx, 1);
        showToast('تمت إزالة المقال من المفضلة');
      }
      saveState();
      updateStatsUI();
      if (currentArticleId === id) updateReaderSaveBtn(id);
      renderGrid();
    }

    function mountAdSlot(where) {
      const host = el('adBannerHost');
      if (!host) return;
      const slots = {
        home: el('homeAdSlot'),
        article: el('articleAdSlot'),
        section: el('sectionAdSlot'),
        weather: el('wxAdSlot'),
        tools: el('toolsAdSlot'),
        quiz: el('quizAdSlot'),
        azkar: el('azkarAdSlot'),
        qr: el('qrAdSlot'),
        tv: el('tvTopAdSlot')
      };
      Object.keys(slots).forEach(k => {
        if (slots[k]) slots[k].classList.toggle('hidden', k !== where);
      });
      const target = slots[where] || slots.home;
      if (target && host.parentElement !== target) target.appendChild(host);
    }

    function runWithAdGate(label, actionFn) {
      if (typeof label === 'function' && typeof actionFn === 'string') {
        const tmp = label; label = actionFn; actionFn = tmp;
      }
      // Interstitial skip-ad disabled: live banner runs directly on homepage & below articles
      if (typeof actionFn === 'function') actionFn();
    }

    function requestOpenArticle(id) {
      const article = ARTICLES.find(a => a.id === id);
      if (!article) return;
      runWithAdGate(`مقال: ${article.title}`, () => openArticleDirect(id));
    }

    function openAdGate(label, actionFn) {
      pendingGateAction = actionFn;
      pendingGateLabel = label || 'الخدمة المطلوبة';
      state.impressions += 1;
      saveState();
      updateStatsUI();

      const totalSec = Number(state.countdown) || 5;
      const perSkip = (Number(state.cpm) || 5) / 1000;
      el('gateEstimatedEarning').textContent = fmtMoney(perSkip, 4);
      el('adTargetTitle').textContent = pendingGateLabel;
      el('adSponsorHeadline').textContent = state.sponsorHeadline || DEFAULT_STATE.sponsorHeadline;
      el('adProgressBar').style.width = '0%';

      const skipBtn = el('skipAdBtn');
      const skipText = el('skipAdBtnText');
      skipBtn.disabled = true;
      skipBtn.className = 'w-full sm:flex-1 px-5 py-3 rounded-xl font-extrabold text-sm transition flex items-center justify-center gap-2 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed';
      skipText.textContent = `انتظر ${totalSec} ثوانٍ لتخطي الإعلان...`;

      el('adGateModal').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();

      clearInterval(adTimer);
      const startTs = Date.now();
      const durationMs = totalSec * 1000;

      adTimer = setInterval(() => {
        const elapsed = Date.now() - startTs;
        const pct = Math.min(100, (elapsed / durationMs) * 100);
        el('adProgressBar').style.width = pct + '%';

        const left = Math.ceil((durationMs - elapsed) / 1000);
        if (elapsed >= durationMs) {
          clearInterval(adTimer);
          adTimer = null;
          skipBtn.disabled = false;
          skipBtn.className = 'w-full sm:flex-1 px-5 py-3 rounded-xl font-extrabold text-sm transition flex items-center justify-center gap-2 bg-[#c8963e] hover:bg-[#b5842e] text-white cursor-pointer pulse-ring';
          skipText.textContent = 'تخطي الإعلان والمتابعة الآن ←';
        } else {
          skipText.textContent = `انتظر ${left} ثوانٍ لتخطي الإعلان...`;
        }
      }, 80);
    }

    function closeAdGate() {
      clearInterval(adTimer);
      adTimer = null;
      pendingGateAction = null;
      el('adGateModal').classList.add('hidden');
    }

    function completeAdSkip() {
      if (typeof pendingGateAction !== 'function') return;
      const fn = pendingGateAction;
      const earned = (Number(state.cpm) || 5) / 1000;
      state.skips += 1;
      state.revenue = Number((state.revenue + earned).toFixed(6));
      sessionGatePassed = true;
      saveState();
      updateStatsUI();
      closeAdGate();
      showToast("تم فتح المحتوى المطلوب بنجاح");
      fn();
    }

    function updateReaderSaveBtn(id) {
      const saved = state.savedIds.includes(id);
      el('readerSaveBtn').innerHTML = `<i data-lucide="bookmark" class="w-4 h-4 ${saved ? 'text-[#c8963e] fill-[#c8963e]' : ''}"></i><span>${saved ? 'محفوظ' : 'حفظ'}</span>`;
      if (window.lucide) lucide.createIcons();
    }

    function updateReaderLikeBtn(id) {
      const a = ARTICLES.find(x => x.id === id);
      const liked = state.likedIds.includes(id);
      el('readerLikeBtn').classList.toggle('border-[#c8963e]', liked);
      el('readerLikeBtn').classList.toggle('text-[#c8963e]', liked);
      el('readerLikeCount').textContent = (a ? Math.floor(a.views / 38) : 0) + (liked ? 1 : 0);
    }

    function openArticleDirect(id) {
      const a = ARTICLES.find(x => x.id === id);
      if (!a) return;
      if (a._stub && !(Array.isArray(a.body) && a.body.length) && !a.content && !__loadedArticleCats.has(a.cat)) {
        const rb = el('readerBody');
        if (rb) rb.innerHTML = '<div class="py-10 text-center text-sm font-bold opacity-75">جاري تحميل المقال...</div>';
        ensureCategoryLoaded(a.cat).then(() => openArticleDirect(id));
        return;
      }
      currentArticleId = id;
      const c = CAT_MAP[a.cat] || CAT_MAP['culture'] || { name: 'عام', short: 'عام', icon: 'book-open', color: '#0f4c5c', grad: 'from-[#0f4c5c] to-[#1f7a8c]' };

      el('homeHero').classList.add('hidden');
      el('catalogControls').classList.add('hidden');
      el('articlesGrid').classList.add('hidden');
      el('emptyState').classList.add('hidden');
      el('pagination').classList.add('hidden');
      if (el('homeAdSlot')) el('homeAdSlot').classList.add('hidden');
      el('readerView').classList.remove('hidden');
      setTimeout(() => { const rh = el('readerHero') || el('readerView'); if (rh) rh.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 30);
      mountAdSlot('article');

      el('readerHero').className = `p-6 sm:p-10 text-white relative bg-gradient-to-br ${c.grad}`;
      const isLtr = ['en', 'tr', 'other'].includes(a.cat);
      el('readerHero').setAttribute('dir', isLtr ? 'ltr' : 'rtl');
      el('readerHero').style.textAlign = isLtr ? 'left' : 'right';
      el('readerBody').setAttribute('dir', isLtr ? 'ltr' : 'rtl');
      el('readerBody').style.textAlign = isLtr ? 'left' : 'right';
      el('readerTakeaways').setAttribute('dir', isLtr ? 'ltr' : 'rtl');
      el('readerTakeaways').style.textAlign = isLtr ? 'left' : 'right';
      el('readerTakeaways').className = isLtr
        ? 'mt-8 p-5 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border-l-4 border-[#c8963e]'
        : 'mt-8 p-5 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border-r-4 border-[#c8963e]';
      el('readerHero').style.backgroundImage = `linear-gradient(135deg, rgba(7,24,32,0.82), rgba(11,56,68,0.68)), url('${getCategoryCover(a.cat)}')`;
      el('readerHero').style.backgroundSize = 'cover';
      el('readerHero').style.backgroundPosition = 'center';
      el('readerHero').innerHTML = `
        <div class="flex flex-wrap items-center gap-2 mb-3 text-xs">
          <span class="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm font-bold flex items-center gap-1.5">
            <i data-lucide="${c.icon}" class="w-3.5 h-3.5"></i>
            ${c.name}
          </span>
          <span class="bg-black/20 px-2.5 py-1 rounded-full">مقال رقم #${a.id} من ${ARTICLES.length}</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-extrabold leading-snug mb-3">${a.title}</h1>
        <p class="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl mb-4">${a.summary}</p>
        <div class="flex flex-wrap items-center gap-4 text-xs text-white/90">
          <span class="inline-flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5"></i> ${a.author}</span>
          <span class="inline-flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${a.date}</span>
          <span class="inline-flex items-center gap-1.5"><i data-lucide="clock" class="w-3.5 h-3.5"></i> وقت القراءة: ${String(a.readTime || '4 دقائق').includes('دق') ? a.readTime : a.readTime + ' دقائق'}</span>
          <span class="inline-flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i> ${a.views.toLocaleString('en-US')} قراءة</span>
        </div>
        <div class="flex flex-wrap items-center gap-2 mt-4">
          <a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(a.title + '\nhttps://ffaa1.com/articles/' + a.id + '.html')}" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-500 transition">📲 مشاركة واتساب</a>
        </div>
      `;

      let extraVisitedTop = '';
      let extraVisitedPlaces = '';
      if (a.flagCode) {
        extraVisitedTop = `<div class="mb-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-l from-[#0b2a34] to-[#0f4c5c] text-white border border-[#c8963e]/50 flex items-center gap-4 shadow-md">
          <img src="https://flagcdn.com/w160/${a.flagCode}.png" alt="علم ${a.countryName || ''}" class="w-16 sm:w-20 h-auto rounded-lg shadow border border-white/30 shrink-0" onerror="this.remove()" />
          <div>
            <div class="text-[11px] font-extrabold text-[#f7dca0]">${a.flagEmoji || '📍'} دول زرتها • تجربة شخصية بقلم مصطفى</div>
            <div class="text-lg sm:text-xl font-extrabold">${a.countryName || ''}</div>
          </div>
        </div>`;
      }
      if (Array.isArray(a.places) && a.places.length) {
        extraVisitedPlaces = `<div class="mt-6 space-y-4">
          <h3 class="text-lg sm:text-xl font-extrabold text-[#0f4c5c] dark:text-[#f7dca0]">أشهر ${a.places.length} أماكن ومعالم في ${a.countryName || ''}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${a.places.map((pl, pi) => `
              <div class="rounded-2xl overflow-hidden bg-[#faf7f2] dark:bg-[#0e1b20] border border-[#e4dacb] dark:border-slate-700 shadow-sm flex flex-col">
                <div class="relative h-40 w-full bg-[#0b2530] overflow-hidden">
                  <img data-wiki-img="${encodeURIComponent(pl.wiki || pl.name)}" src="images/travel.webp" alt="${pl.name}" loading="lazy" class="w-full h-full object-cover" />
                  <span class="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-black/60 text-white text-[11px] font-bold">${pi + 1}. ${pl.city}</span>
                </div>
                <div class="p-3.5 space-y-1">
                  <div class="font-extrabold text-sm sm:text-base text-[#0f4c5c] dark:text-[#f7dca0]">${pl.name}</div>
                  <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${pl.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>`;
      }
      el('readerBody').innerHTML = extraVisitedTop + (Array.isArray(a.body) && a.body.length ? a.body.map(p => `<p>${p}</p>`).join('') : (a.content || '')) + extraVisitedPlaces;
      // Load authentic landmark photos from Wikipedia REST Summary API
      el('readerBody').querySelectorAll('img[data-wiki-img]').forEach(img => {
        const key = img.getAttribute('data-wiki-img');
        if (!key) return;
        fetch(`https://ar.wikipedia.org/api/rest_v1/page/summary/${key}`)
          .then(r => r.ok ? r.json() : null)
          .then(d => {
            const src = (d && d.thumbnail && d.thumbnail.source) || (d && d.originalimage && d.originalimage.source);
            if (src) img.src = src;
          }).catch(() => {});
      });
      el('readerBody').style.fontSize = `${fontScale}rem`;

      el('readerTakeaways').innerHTML = `
        <div class="font-extrabold text-sm text-[#0f4c5c] dark:text-[#e3b868] mb-2.5 flex items-center gap-1.5">
          <i data-lucide="lightbulb" class="w-4 h-4"></i>
          <span>أهم الخلاصات العملية</span>
        </div>
        <ul class="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc list-inside">
          ${a.takeaways.map(t => `<li>${t}</li>`).join('')}
        </ul>
      `;

      updateReaderSaveBtn(id);
      updateReaderLikeBtn(id);

      const prevId = id > 1 ? id - 1 : ARTICLES.length;
      const nextId = id < ARTICLES.length ? id + 1 : 1;
      el('prevArticleBtn').onclick = () => requestOpenArticle(prevId);
      el('nextArticleBtn').onclick = () => requestOpenArticle(nextId);

      // Related
      const related = ARTICLES.filter(x => x.cat === a.cat && x.id !== a.id).slice(0, 3);
      el('relatedGrid').innerHTML = related.map(r => `
        <button data-rel="${r.id}" class="text-right p-4 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 hover:border-[#c8963e] transition flex flex-col gap-1.5 shadow-sm">
          <span class="text-[11px] font-bold text-[#c8963e]">${(CAT_MAP[r.cat] && CAT_MAP[r.cat].short) || 'عام'} • ${r.readTime} د</span>
          <span class="text-sm font-extrabold text-[#1c282e] dark:text-white line-clamp-2">${r.title}</span>
        </button>
      `).join('');
      el('relatedGrid').querySelectorAll('[data-rel]').forEach(btn => {
        btn.addEventListener('click', () => requestOpenArticle(Number(btn.dataset.rel)));
      });

      (el('readerView') && !el('readerView').classList.contains('hidden') ? el('readerView').scrollIntoView({ behavior: 'auto', block: 'start' }) : window.scrollTo(0, 0));
      if (window.lucide) lucide.createIcons();
    }

    function showHome() {
      currentArticleId = null;
      el('readerView').classList.add('hidden');
      el('homeHero').classList.remove('hidden');
      el('catalogControls').classList.remove('hidden');
      el('articlesGrid').classList.remove('hidden');
      el('pagination').classList.remove('hidden');
      if (el('homeAdSlot')) el('homeAdSlot').classList.remove('hidden');
      mountAdSlot('home');
      el('readingProgress').style.width = '0%';
      renderAll();
      (el('readerView') && !el('readerView').classList.contains('hidden') ? el('readerView').scrollIntoView({ behavior: 'auto', block: 'start' }) : window.scrollTo(0, 0));
    }

    function openDashboard() { return;
      if (typeof ownerUnlocked !== 'undefined' && !ownerUnlocked) {
        promptOwnerPassword();
        return;
      }
      el('cpmInput').value = state.cpm;
      el('countdownSelect').value = String(state.countdown);
      el('sponsorHeadlineInput').value = state.sponsorHeadline;
      el('adModeSelect').value = state.adMode;
      el('adCodeInput').value = state.adCode || '';
      updateStatsUI();
      el('dashboardModal').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    function closeDashboard() {
      el('dashboardModal').classList.add('hidden');
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('تم نسخ رابط المقال')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('تم نسخ رابط المقال'); } catch (e) {}
      ta.remove();
    }

    function renderAll() {
      renderCategoryPills();
      renderGrid();
      updateStatsUI();
    }

    // Bind events
    el('brandHomeBtn').addEventListener('click', () => {
      showSavedOnly = false;
      activeCategory = 'all';
      showHome();
    });
    el('backToHomeBtn').addEventListener('click', showHome);
    el('themeToggleBtn').addEventListener('click', () => {
      state.dark = !state.dark;
      saveState();
      applyTheme();
    });

    el('openSavedBtn').addEventListener('click', () => {
      showSavedOnly = !showSavedOnly;
      activeCategory = 'all';
      currentPage = 1;
      if (currentArticleId) showHome();
      else renderAll();
    });

    el('openDashboardBtn').addEventListener('click', openDashboard);
    el('heroOpenDashBtn').addEventListener('click', openDashboard);
    if (el('topBannerConfigBtn')) el('topBannerConfigBtn').addEventListener('click', openDashboard);
    el('closeDashboardBtn').addEventListener('click', closeDashboard);
    el('dashboardModal').addEventListener('click', (e) => {
      if (e.target === el('dashboardModal')) closeDashboard();
    });

    el('heroReadFeaturedBtn').addEventListener('click', () => {
      if (typeof currentArticleId !== 'undefined' && currentArticleId) showHome();
      if (typeof window.switchMainMode === 'function') window.switchMainMode('articles'); const _tvs = document.getElementById('tvSection'); if (_tvs) _tvs.classList.add('hidden'); const _cc = document.getElementById('catalogControls'); if (_cc) _cc.classList.remove('hidden');
      const target = document.getElementById('mainModeTabs');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el('skipAdBtn').addEventListener('click', completeAdSkip);
    el('cancelAdGateBtn').addEventListener('click', closeAdGate);

    function syncSearch(val) {
      searchQuery = val;
      currentPage = 1;
      el('searchInputDesktop').value = val;
      el('searchInputMobile').value = val;
      if (currentArticleId) showHome();
      else renderGrid();
    }
    el('searchInputDesktop').addEventListener('input', (e) => syncSearch(e.target.value));
    el('searchInputMobile').addEventListener('input', (e) => syncSearch(e.target.value));

    el('sortSelect').addEventListener('change', (e) => {
      sortBy = e.target.value;
      currentPage = 1;
      renderGrid();
    });

    el('quickAdToggle').addEventListener('change', (e) => {
      state.adMode = e.target.checked ? 'every' : 'off';
      saveState();
      showToast(e.target.checked ? 'تم تفعيل بوابة تخطي الإعلان' : 'تم إيقاف البوابة مؤقتاً');
    });

    el('clearFiltersBtn').addEventListener('click', () => { const _cc2 = el('catalogControls'); if (_cc2) _cc2.classList.remove('hidden');
      showSavedOnly = false;
      activeCategory = 'all';
      syncSearch('');
      renderAll();
    });
    el('emptyResetBtn').addEventListener('click', () => {
      showSavedOnly = false;
      activeCategory = 'all';
      syncSearch('');
      renderAll();
    });

    // Reader controls
    el('fontPlusBtn').addEventListener('click', () => {
      fontScale = Math.min(1.45, fontScale + 0.1);
      el('readerBody').style.fontSize = `${fontScale}rem`;
    });
    el('fontMinusBtn').addEventListener('click', () => {
      fontScale = Math.max(0.85, fontScale - 0.1);
      el('readerBody').style.fontSize = `${fontScale}rem`;
    });
    el('readerSaveBtn').addEventListener('click', () => {
      if (currentArticleId) toggleSave(currentArticleId);
    });
    el('readerShareBtn').addEventListener('click', () => {
      if (currentArticleId) copyText(`${location.origin || 'https://afaq-magazine.local'}/#article-${currentArticleId}`);
    });
    el('readerLikeBtn').addEventListener('click', (e) => {
      if (!currentArticleId) return;
      toggleLikeWithBurst(currentArticleId, e, el('readerLikeBtn'));
      updateReaderLikeBtn(currentArticleId);
    });

    // Dashboard controls
    el('cpmInput').addEventListener('input', () => {
      const v = Number(el('cpmInput').value) || 0;
      el('calc1k').textContent = '$' + v.toLocaleString('en-US', { maximumFractionDigits: 2 });
      el('calc10k').textContent = '$' + (v * 10).toLocaleString('en-US', { maximumFractionDigits: 2 });
      el('calc100k').textContent = '$' + (v * 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
    });
    el('saveSettingsBtn').addEventListener('click', () => {
      state.cpm = Math.max(0.5, Number(el('cpmInput').value) || 5);
      state.countdown = Number(el('countdownSelect').value) || 5;
      state.sponsorHeadline = el('sponsorHeadlineInput').value.trim() || DEFAULT_STATE.sponsorHeadline;
      state.adMode = el('adModeSelect').value;
      state.adCode = el('adCodeInput').value;
      saveState();
      updateStatsUI();
      closeDashboard();
      showToast('تم حفظ إعدادات الإعلانات والأرباح');
    });
    el('resetStatsBtn').addEventListener('click', () => {
      state.visits = 1;
      state.impressions = 0;
      state.skips = 0;
      state.revenue = 0;
      saveState();
      updateStatsUI();
      showToast('تم تصفير الإحصائيات بنجاح');
    });
    el('exportStatsBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({
        exportedAt: new Date().toISOString(),
        visits: state.visits,
        impressions: state.impressions,
        skips: state.skips,
        revenueUSD: state.revenue,
        cpm: state.cpm,
        countdownSeconds: state.countdown,
        adMode: state.adMode,
        totalArticles: ARTICLES.length
      }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'afaq-earnings-report.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('تم تصدير تقرير الأرباح');
    });

    // Reading progress
    window.addEventListener('scroll', () => {
      if (el('readerView').classList.contains('hidden')) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      el('readingProgress').style.width = Math.min(100, Math.max(0, pct)) + '%';
    });

    // ==================== CMS (Add / Edit / Delete Articles) ====================
    function populateCmsCategorySelect() {
      const sel = el('cmsCatSelect');
      if (!sel) return;
      sel.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }

    function switchDashTab(tab) {
      const isAds = tab === 'ads';
      el('tabAdsPanel').classList.toggle('hidden', !isAds);
      el('tabCmsPanel').classList.toggle('hidden', isAds);
      el('tabAdsBtn').className = isAds
        ? 'px-4 py-2.5 text-xs sm:text-sm font-extrabold border-b-2 border-[#0f4c5c] text-[#0f4c5c] dark:text-[#e3b868] dark:border-[#e3b868] transition flex items-center gap-1.5'
        : 'px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0f4c5c] dark:hover:text-white transition flex items-center gap-1.5';
      el('tabCmsBtn').className = !isAds
        ? 'px-4 py-2.5 text-xs sm:text-sm font-extrabold border-b-2 border-[#0f4c5c] text-[#0f4c5c] dark:text-[#e3b868] dark:border-[#e3b868] transition flex items-center gap-1.5'
        : 'px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0f4c5c] dark:hover:text-white transition flex items-center gap-1.5';
      if (!isAds) renderCmsList();
    }

    function resetCmsForm() {
      el('cmsEditId').value = '';
      el('cmsFormTitle').textContent = 'إضافة مقال جديد';
      el('cmsSubmitBtn').textContent = 'حفظ ونشر المقال';
      el('cmsCancelEditBtn').classList.add('hidden');
      el('cmsTitleInput').value = '';
      el('cmsCatSelect').value = 'games';
      el('cmsAuthorInput').value = 'موسوعة آفاق';
      el('cmsReadTimeInput').value = '5';
      el('cmsSummaryInput').value = '';
      el('cmsBodyInput').value = '';
      el('cmsTakeawaysInput').value = '';
    }

    function loadArticleIntoCms(id) {
      const a = ARTICLES.find(x => x.id === id);
      if (!a) return;
      el('cmsEditId').value = String(a.id);
      el('cmsFormTitle').textContent = `تعديل المقال #${a.id}`;
      el('cmsSubmitBtn').textContent = 'حفظ التعديلات';
      el('cmsCancelEditBtn').classList.remove('hidden');
      el('cmsTitleInput').value = a.title;
      el('cmsCatSelect').value = a.cat;
      el('cmsAuthorInput').value = a.author;
      el('cmsReadTimeInput').value = String(a.readTime);
      el('cmsSummaryInput').value = a.summary;
      el('cmsBodyInput').value = (a.body || []).join('\n');
      el('cmsTakeawaysInput').value = (a.takeaways || []).join('\n');
      el('cmsForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderCmsList() {
      const q = (el('cmsSearchInput').value || '').trim().toLowerCase();
      const filtered = ARTICLES.filter(a => {
        if (!q) return true;
        return `${a.title} ${CAT_MAP[a.cat]?.name || ''} ${a.id}`.toLowerCase().includes(q);
      }).slice(0, 60);

      el('cmsShownCount').textContent = `${ARTICLES.length} مقال`;
      const list = el('cmsList');
      list.innerHTML = filtered.map(a => `
        <div class="p-2.5 rounded-xl bg-white dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-800 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-[#1c282e] dark:text-white truncate">#${a.id} — ${a.title}</div>
            <div class="text-[10px] text-slate-500">${CAT_MAP[a.cat]?.short || ''} • ${a.readTime} د • ${a.date}</div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-cms-edit="${a.id}" class="px-2.5 py-1 rounded-lg bg-[#0f4c5c]/10 text-[#0f4c5c] dark:text-[#e3b868] text-[11px] font-bold hover:bg-[#0f4c5c] hover:text-white transition">تعديل</button>
            <button type="button" data-cms-del="${a.id}" class="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-[11px] font-bold hover:bg-rose-600 hover:text-white transition">حذف</button>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('[data-cms-edit]').forEach(btn => {
        btn.addEventListener('click', () => loadArticleIntoCms(Number(btn.dataset.cmsEdit)));
      });
      list.querySelectorAll('[data-cms-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.cmsDel);
          if (!state.deletedIds) state.deletedIds = [];
          if (!state.deletedIds.includes(id)) state.deletedIds.push(id);
          saveState();
          rebuildArticles();
          renderAll();
          renderCmsList();
          if (currentArticleId === id) showHome();
          showToast(`تم حذف المقال #${id}`);
        });
      });
    }

    el('tabAdsBtn').addEventListener('click', () => switchDashTab('ads'));
    el('tabCmsBtn').addEventListener('click', () => switchDashTab('cms'));
    el('cmsNewBtn').addEventListener('click', resetCmsForm);
    el('cmsCancelEditBtn').addEventListener('click', resetCmsForm);
    el('cmsSearchInput').addEventListener('input', renderCmsList);

    el('readerEditBtn').addEventListener('click', () => {
      if (!currentArticleId) return;
      openDashboard();
      switchDashTab('cms');
      loadArticleIntoCms(currentArticleId);
    });

    el('cmsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = el('cmsEditId').value ? Number(el('cmsEditId').value) : null;
      const title = el('cmsTitleInput').value.trim();
      const cat = el('cmsCatSelect').value;
      const author = el('cmsAuthorInput').value.trim() || 'موسوعة آفاق';
      const readTime = Math.max(1, Number(el('cmsReadTimeInput').value) || 5);
      const summary = el('cmsSummaryInput').value.trim();
      const bodyLines = el('cmsBodyInput').value.split('\n').map(s => s.trim()).filter(Boolean);
      const takeLines = el('cmsTakeawaysInput').value.split('\n').map(s => s.trim()).filter(Boolean);
      if (!title || !summary || bodyLines.length === 0) return;

      const today = new Date().toISOString().slice(0, 10);
      if (editId) {
        state.editedArticles = state.editedArticles || {};
        state.editedArticles[editId] = { title, cat, author, readTime, summary, body: bodyLines, takeaways: takeLines.length ? takeLines : ['خلاصة المقال متاحة ضمن النص أعلاه'] };
        saveState();
        rebuildArticles();
        renderAll();
        renderCmsList();
        if (currentArticleId === editId) openArticleDirect(editId);
        showToast(`تم حفظ تعديلات المقال #${editId}`);
        resetCmsForm();
      } else {
        const maxId = ARTICLES.reduce((m, x) => Math.max(m, x.id), BASE_ARTICLES.length);
        const newArt = {
          id: maxId + 1,
          cat,
          title,
          summary,
          body: bodyLines,
          takeaways: takeLines.length ? takeLines : ['نقطة مهمة مستخلصة من المقال'],
          readTime,
          author,
          date: today,
          views: 1,
          featured: false,
        };
        state.customArticles = Array.isArray(state.customArticles) ? state.customArticles : [];
        state.customArticles.unshift(newArt);
        saveState();
        rebuildArticles();
        activeCategory = 'all';
        showSavedOnly = false;
        currentPage = 1;
        renderAll();
        renderCmsList();
        showToast(`تم نشر المقال الجديد #${newArt.id} بنجاح`);
        resetCmsForm();
      }
    });

    el('cmsExportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(ARTICLES, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'afaq-articles-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('تم تصدير جميع المقالات بنجاح');
    });


    // ==================== SECTION MODE SWITCHER ====================
    let activeMode = 'articles';
    window.switchMainMode = switchMainMode;
    const _AFAQ_HIST_MODES = ['anime','quran','hadith','prayer','games','markets','books','love','countdown','about','releases','ramadan'];
    function switchMainMode(mode, _fromPop) {
      activeMode = mode;
      try {
        if (!_fromPop) {
          if (mode && mode !== 'articles' && _AFAQ_HIST_MODES.indexOf(mode) !== -1) {
            if (location.hash !== '#' + mode) {
              history.pushState({ afaqMode: mode }, '', '#' + mode);
            }
          } else if (mode === 'articles' && location.hash && _AFAQ_HIST_MODES.indexOf(location.hash.slice(1)) !== -1) {
            history.replaceState({ afaqMode: 'articles' }, '', '/');
          }
        }
      } catch (e) {}
      const showArt = mode === 'articles';
      el('homeHero').classList.toggle('hidden', !showArt || !!currentArticleId);
      el('catalogControls').classList.toggle('hidden', !showArt || !!currentArticleId);
      el('articlesGrid').classList.toggle('hidden', !showArt || !!currentArticleId);
      el('pagination').classList.toggle('hidden', !showArt || !!currentArticleId);
      if (showArt && currentArticleId) {
        el('readerView').classList.remove('hidden');
        mountAdSlot('article');
      } else if (showArt) {
        el('readerView').classList.add('hidden');
        mountAdSlot('home');
      } else {
        el('readerView').classList.add('hidden');
        const noAdModes = (mode === 'quran' || mode === 'hadith' || mode === 'prayer' || mode === 'ramadan');
        if (noAdModes) {
          if (el('sectionAdSlot')) el('sectionAdSlot').classList.add('hidden');
        } else {
          if (el('sectionAdSlot')) el('sectionAdSlot').classList.remove('hidden');
          mountAdSlot('section');
          if (typeof window.loadSectionSocialBar === 'function') window.loadSectionSocialBar();
        }
      }
      if (!showArt) el('emptyState').classList.add('hidden');

      el('gamesSection').classList.toggle('hidden', mode !== 'games');
      el('loveSection').classList.toggle('hidden', mode !== 'love');
      el('countdownSection').classList.toggle('hidden', mode !== 'countdown');
      if (el('marketsSection')) el('marketsSection').classList.toggle('hidden', mode !== 'markets');
      if (el('quranSection')) el('quranSection').classList.toggle('hidden', mode !== 'quran');
      if (el('hadithSection')) el('hadithSection').classList.toggle('hidden', mode !== 'hadith');
      if (el('aboutSection')) el('aboutSection').classList.toggle('hidden', mode !== 'about');
      if (mode === 'tv') { location.href = '/tv/'; return; }
      if (el('tvSection')) el('tvSection').classList.add('hidden');
      if (mode === 'news') { location.href = '/news/'; return; }
      if (el('newsSection')) el('newsSection').classList.add('hidden');
      if (el('releases2027Section')) el('releases2027Section').classList.toggle('hidden', mode !== 'releases2027');
      if (el('prayerSection')) el('prayerSection').classList.toggle('hidden', mode !== 'prayer');
      if (el('animeSection')) el('animeSection').classList.toggle('hidden', mode !== 'anime');
      if (el('booksSection')) { el('booksSection').classList.toggle('hidden', mode !== 'books'); if (mode === 'books' && typeof window.initBooksSection === 'function') window.initBooksSection(); }
      if (!showArt) { const _ts = el(mode + 'Section'); if (_ts) setTimeout(() => _ts.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }

      document.querySelectorAll('.mode-tab').forEach(btn => {
        const active = btn.dataset.mode === mode;
        btn.className = active
          ? 'mode-tab mode-tile mode-tile-active border'
          : 'mode-tab mode-tile mode-tile-idle border';
      });

      if (mode === 'games') renderGamesGrid();
      if (mode === 'countdown') updateCountdowns();
      if (mode === 'markets') initMarkets();
      if (mode === 'quran') renderSurahList();
      if (mode === 'hadith') renderHadithGrid();
      if (mode === 'prayer') initPrayerSection();
      if (mode === 'anime') renderAnimeGrid();
      if (window.lucide) lucide.createIcons();
    }

    document.querySelectorAll('.mode-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.mode;
        if (!m) return;
        if (m === 'articles') {
          if (currentArticleId) showHome();
          activeCategory = 'all';
          showSavedOnly = false;
          currentPage = 1;
          switchMainMode('articles');
          renderAll();
          const cc = el('catalogControls');
          if (cc) cc.classList.remove('hidden');
        } else if (m === 'about') {
          switchMainMode('about');
        } else {
          const gateLabels = {
            countdown: 'العد التنازلي لرمضان والأعياد 2027',
            games: 'صالة الألعاب الفورية (100 لعبة)',
            love: 'مقياس نسبة الحب بين شخصين',
            markets: 'أسعار السوق والعملات والذهب',
            quran: 'القرآن الكريم كاملاً',
            hadith: 'الأحاديث النبوية الشريفة',
            prayer: 'أوقات الأذان والصلاة المباشرة',
            anime: 'قصص أنمي مصوّرة (300 × 3)',
          };
          runWithAdGate(gateLabels[m] || 'القسم المطلوب', () => switchMainMode(m));
        }
      });
    });

    // ==================== LOVE COMPATIBILITY CALCULATOR ====================
    function hashString(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function calculateLove() {
      const n1 = (el('loveName1').value || '').trim();
      const n2 = (el('loveName2').value || '').trim();
      if (!n1 || !n2) {
        showToast('اكتب الاسمين أولاً لحساب النسبة');
        return;
      }
      const key = [n1.toLowerCase(), n2.toLowerCase()].sort().join('|');
      const base = hashString(key);
      const pct = 58 + (base % 42); // 58%..99% fun positive range

      el('lovePairLabel').textContent = `${n1} ❤️ ${n2}`;
      el('lovePercentText').textContent = `${pct}%`;
      el('loveResultBox').classList.remove('hidden');
      setTimeout(() => { el('loveProgressBar').style.width = `${pct}%`; }, 40);

      let verdict = '';
      if (pct >= 92) verdict = 'ثنائي مثالي وانسجام رائع جداً! 💍✨';
      else if (pct >= 82) verdict = 'حب قوي وتفاهم عميق بينكما! 💖';
      else if (pct >= 70) verdict = 'علاقة جميلة وتكملان بعضكما بشكل رائع! 💕';
      else verdict = 'بداية لطيفة — التواصل والاهتمام يرفعان التوافق أكثر! 🌹';
      el('loveVerdict').textContent = verdict;

      const traits = [
        { name: 'التفاهم', val: 60 + ((base >> 2) % 40) },
        { name: 'التواصل', val: 58 + ((base >> 4) % 42) },
        { name: 'الرومانسية', val: 62 + ((base >> 6) % 38) },
        { name: 'الانسجام', val: 60 + ((base >> 8) % 40) },
      ];
      el('loveTraitsGrid').innerHTML = traits.map(t => `
        <div class="p-3 rounded-2xl bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-800">
          <div class="flex justify-between font-bold mb-1">
            <span>${t.name}</span>
            <span class="text-rose-600 dark:text-rose-400">${t.val}%</span>
          </div>
          <div class="h-2 rounded-full bg-rose-100 dark:bg-rose-950/60 overflow-hidden">
            <div class="h-full bg-rose-500 rounded-full" style="width:${t.val}%"></div>
          </div>
        </div>
      `).join('');

      el('loveShareBtn').onclick = () => {
        copyText(`نسبة الحب بين ${n1} و${n2} هي ${pct}% ❤️ — جرّبها في موسوعة آفاق!`);
        showToast('تم نسخ نتيجة نسبة الحب للمشاركة');
      };
    }

    el('loveCalcBtn').addEventListener('click', () => {
      const n1 = (el('loveName1').value || '').trim();
      const n2 = (el('loveName2').value || '').trim();
      if (!n1 || !n2) {
        showToast('اكتب الاسمين أولاً لحساب النسبة');
        return;
      }
      runWithAdGate(`نتيجة نسبة الحب: ${n1} و${n2}`, calculateLove);
    });
    el('loveSwapBtn').addEventListener('click', () => {
      const a = el('loveName1').value;
      el('loveName1').value = el('loveName2').value;
      el('loveName2').value = a;
    });
    el('loveResetBtn').addEventListener('click', () => {
      el('loveName1').value = '';
      el('loveName2').value = '';
      el('loveProgressBar').style.width = '0%';
      el('loveResultBox').classList.add('hidden');
    });

    // ==================== RAMADAN & HOLIDAYS COUNTDOWN ====================
    const HOLIDAYS = [
      { id: 'ramadan', title: 'رمضان المبارك 1448', date: '2027-02-08T00:00:00+03:00', display: 'الإثنين 8 فبراير 2027 (متوقع)', icon: '🌙', grad: 'from-[#0f4c5c] to-[#1f7a8c]' },
      { id: 'fitr', title: 'عيد الفطر المبارك 1448', date: '2027-03-09T00:00:00+03:00', display: 'الثلاثاء 9 مارس 2027 (متوقع)', icon: '🎉', grad: 'from-[#2a7b6f] to-[#45a898]' },
      { id: 'arafah', title: 'يوم عرفة 1448', date: '2027-05-15T00:00:00+03:00', display: 'السبت 15 مايو 2027 (متوقع)', icon: '🕋', grad: 'from-[#7c4d32] to-[#b0714d]' },
      { id: 'adha', title: 'عيد الأضحى المبارك 1448', date: '2027-05-16T00:00:00+03:00', display: 'الأحد 16 مايو 2027 (متوقع)', icon: '🐑', grad: 'from-[#b07d2b] to-[#d9a44b]' },
      { id: 'hijri', title: 'رأس السنة الهجرية 1449', date: '2027-06-06T00:00:00+03:00', display: 'الأحد 6 يونيو 2027 (متوقع)', icon: '✨', grad: 'from-[#4e3570] to-[#815eb5]' },
      { id: 'newyear', title: 'رأس السنة الميلادية 2027', date: '2027-01-01T00:00:00+03:00', display: 'الجمعة 1 يناير 2027', icon: '🎆', grad: 'from-[#1e4e79] to-[#397ab5]' },
    ];

    function splitRemaining(ms) {
      if (ms <= 0) return { done: true, d: 0, h: 0, m: 0, s: 0 };
      const total = Math.floor(ms / 1000);
      const d = Math.floor(total / 86400);
      const h = Math.floor((total % 86400) / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      return { done: false, d, h, m, s };
    }

    function updateCountdowns() {
      const now = Date.now();
      const ram = HOLIDAYS[0];
      const rRem = splitRemaining(new Date(ram.date).getTime() - now);
      const box = (val, label) => `
        <div class="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 p-3 sm:p-4">
          <div class="text-2xl sm:text-4xl font-extrabold text-[#f7dca0]">${String(val).padStart(2, '0')}</div>
          <div class="text-[11px] sm:text-xs text-slate-100 mt-0.5">${label}</div>
        </div>`;
      el('ramadanBigTimer').innerHTML = rRem.done
        ? `<div class="col-span-4 text-xl font-extrabold text-[#f7dca0]">🌙 رمضان مبارك! كل عام وأنتم بخير</div>`
        : box(rRem.d, 'يوم') + box(rRem.h, 'ساعة') + box(rRem.m, 'دقيقة') + box(rRem.s, 'ثانية');

      el('holidaysGrid').innerHTML = HOLIDAYS.map(h => {
        const rem = splitRemaining(new Date(h.date).getTime() - now);
        return `
          <div class="rounded-2xl overflow-hidden bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 shadow-sm">
            <div class="px-4 py-3 bg-gradient-to-l ${h.grad} text-white flex items-center justify-between">
              <div class="font-extrabold text-sm">${h.title}</div>
              <span class="text-xl">${h.icon}</span>
            </div>
            <div class="p-4">
              <div class="text-[11px] text-slate-500 dark:text-slate-400 mb-3">${h.display}</div>
              ${rem.done
                ? `<div class="text-center font-extrabold text-emerald-600 dark:text-emerald-400 py-2">🎊 حلّت المناسبة! كل عام وأنتم بخير</div>`
                : `<div class="grid grid-cols-4 gap-2 text-center">
                    <div class="p-2 rounded-xl bg-[#faf7f2] dark:bg-[#0f1d22]"><div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">${rem.d}</div><div class="text-[10px] text-slate-500">يوم</div></div>
                    <div class="p-2 rounded-xl bg-[#faf7f2] dark:bg-[#0f1d22]"><div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">${String(rem.h).padStart(2,'0')}</div><div class="text-[10px] text-slate-500">ساعة</div></div>
                    <div class="p-2 rounded-xl bg-[#faf7f2] dark:bg-[#0f1d22]"><div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">${String(rem.m).padStart(2,'0')}</div><div class="text-[10px] text-slate-500">دقيقة</div></div>
                    <div class="p-2 rounded-xl bg-[#faf7f2] dark:bg-[#0f1d22]"><div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">${String(rem.s).padStart(2,'0')}</div><div class="text-[10px] text-slate-500">ثانية</div></div>
                  </div>`}
            </div>
          </div>`;
      }).join('');
    }
    setInterval(() => {
      if (activeMode === 'countdown') updateCountdowns();
    }, 1000);

    // ==================== 50 INSTANT PLAYABLE MINI-GAMES ====================
    const GAME_CATS = [
      { id: 'all', name: 'الكل (100)' },
      { id: 'classic', name: 'كلاسيكيات' },
      { id: 'brain', name: 'ذكاء وألغاز' },
      { id: 'speed', name: 'سرعة ورد فعل' },
      { id: 'math', name: 'رياضيات' },
      { id: 'memory', name: 'ذاكرة' },
      { id: 'action', name: 'أكشن ومغامرات' },
      { id: 'arcade', name: 'أركيد بوكي' },
    ];

    const GAMES = [
      // 1-5: Tic Tac Toe
      { id: 1, engine: 'ttt', cat: 'classic', icon: '❌', title: 'إكس أو ضد الكمبيوتر (سهل)', diff: 'سهل', cfg: { mode: 'ai-easy', size: 3 } },
      { id: 2, engine: 'ttt', cat: 'classic', icon: '⭕', title: 'إكس أو ضد الكمبيوتر (تحدي)', diff: 'متوسط', cfg: { mode: 'ai-hard', size: 3 } },
      { id: 3, engine: 'ttt', cat: 'classic', icon: '👥', title: 'إكس أو لاعبين على نفس الجهاز', diff: 'ثنائي', cfg: { mode: 'pvp', size: 3 } },
      { id: 4, engine: 'ttt', cat: 'classic', icon: '🔷', title: 'إكس أو 4×4 سريعة', diff: 'ممتع', cfg: { mode: 'pvp', size: 4 } },
      { id: 5, engine: 'ttt', cat: 'classic', icon: '👑', title: 'إكس أو البطولة الذهبية', diff: 'صعب', cfg: { mode: 'ai-hard', size: 3 } },
      // 6-10: Rock Paper Scissors
      { id: 6, engine: 'rps', cat: 'classic', icon: '✊', title: 'حجر ورقة مقص (جولة سريعة)', diff: 'سهل', cfg: { target: 1 } },
      { id: 7, engine: 'rps', cat: 'classic', icon: '✌️', title: 'حجر ورقة مقص (الأفضل من 3)', diff: 'سهل', cfg: { target: 2 } },
      { id: 8, engine: 'rps', cat: 'classic', icon: '✋', title: 'حجر ورقة مقص (تحدي 5 جولات)', diff: 'متوسط', cfg: { target: 3 } },
      { id: 9, engine: 'rps', cat: 'classic', icon: '🔥', title: 'حجر ورقة مقص (بطولة 7 جولات)', diff: 'متوسط', cfg: { target: 4 } },
      { id: 10, engine: 'rps', cat: 'classic', icon: '🏆', title: 'تحدي النار: فز 5 مرات متتالية', diff: 'صعب', cfg: { target: 5 } },
      // 11-15: Number Guess
      { id: 11, engine: 'guess', cat: 'brain', icon: '🔢', title: 'خمّن الرقم (1 إلى 20)', diff: 'سهل', cfg: { max: 20, tries: 6 } },
      { id: 12, engine: 'guess', cat: 'brain', icon: '🎯', title: 'خمّن الرقم (1 إلى 50)', diff: 'سهل', cfg: { max: 50, tries: 7 } },
      { id: 13, engine: 'guess', cat: 'brain', icon: '🧠', title: 'خمّن الرقم (1 إلى 100)', diff: 'متوسط', cfg: { max: 100, tries: 8 } },
      { id: 14, engine: 'guess', cat: 'brain', icon: '🚀', title: 'خمّن الرقم (1 إلى 500)', diff: 'صعب', cfg: { max: 500, tries: 10 } },
      { id: 15, engine: 'guess', cat: 'brain', icon: '💣', title: 'تحدي 5 محاولات فقط (1–50)', diff: 'صعب', cfg: { max: 50, tries: 5 } },
      // 16-20: Memory Match
      { id: 16, engine: 'memory', cat: 'memory', icon: '🍓', title: 'مطابقة الفواكه', diff: 'سهل', cfg: { items: ['🍎','🍌','🍇','🍉','🍓','🍍'] } },
      { id: 17, engine: 'memory', cat: 'memory', icon: '🦁', title: 'ذاكرة الحيوانات', diff: 'سهل', cfg: { items: ['🦁','🐼','🦊','🐸','🐶','🐱'] } },
      { id: 18, engine: 'memory', cat: 'memory', icon: '🌍', title: 'مطابقة الأعلام', diff: 'متوسط', cfg: { items: ['🇹🇷','🇸🇦','🇪🇬','🇯🇴','🇲🇦','🇦🇪'] } },
      { id: 19, engine: 'memory', cat: 'memory', icon: '🛸', title: 'ذاكرة الفضاء والألعاب', diff: 'متوسط', cfg: { items: ['🚀','🪐','🎮','⭐','👾','🛸'] } },
      { id: 20, engine: 'memory', cat: 'memory', icon: '💎', title: 'تحدي الذاكرة (16 بطاقة)', diff: 'صعب', cfg: { items: ['💎','🔥','⚡','🌙','🎯','🏆','🎲','🧩'] } },
      // 21-25: Speed Math
      { id: 21, engine: 'math', cat: 'math', icon: '➕', title: 'سباق الجمع السريع', diff: 'سهل', cfg: { op: '+', max: 25, secs: 30 } },
      { id: 22, engine: 'math', cat: 'math', icon: '➖', title: 'سباق الطرح السريع', diff: 'سهل', cfg: { op: '-', max: 30, secs: 30 } },
      { id: 23, engine: 'math', cat: 'math', icon: '✖️', title: 'تحدي جدول الضرب', diff: 'متوسط', cfg: { op: '*', max: 12, secs: 35 } },
      { id: 24, engine: 'math', cat: 'math', icon: '🧮', title: 'مختلط الحساب السريع', diff: 'متوسط', cfg: { op: 'mix', max: 30, secs: 35 } },
      { id: 25, engine: 'math', cat: 'math', icon: '⚡', title: 'تحدي العباقرة (45 ثانية)', diff: 'صعب', cfg: { op: 'mix', max: 50, secs: 45 } },
      // 26-30: Reaction Time
      { id: 26, engine: 'react', cat: 'speed', icon: '🟢', title: 'اختبار رد الفعل الكلاسيكي', diff: 'سهل', cfg: { rounds: 1, color: 'bg-emerald-500' } },
      { id: 27, engine: 'react', cat: 'speed', icon: '✨', title: 'رد فعل الوميض الذهبي', diff: 'سهل', cfg: { rounds: 1, color: 'bg-amber-500' } },
      { id: 28, engine: 'react', cat: 'speed', icon: '⚡', title: 'تحدي البرق (3 جولات)', diff: 'متوسط', cfg: { rounds: 3, color: 'bg-cyan-500' } },
      { id: 29, engine: 'react', cat: 'speed', icon: '🏁', title: 'سباق الاستجابة (5 جولات)', diff: 'متوسط', cfg: { rounds: 5, color: 'bg-violet-500' } },
      { id: 30, engine: 'react', cat: 'speed', icon: '🏎️', title: 'إشارة الانطلاق (سريع جداً)', diff: 'صعب', cfg: { rounds: 3, color: 'bg-rose-500' } },
      // 31-35: Click Speed
      { id: 31, engine: 'click', cat: 'speed', icon: '👆', title: 'تحدي النقر (5 ثوانٍ)', diff: 'سهل', cfg: { secs: 5, moving: false } },
      { id: 32, engine: 'click', cat: 'speed', icon: '🖱️', title: 'تحدي النقر (10 ثوانٍ)', diff: 'متوسط', cfg: { secs: 10, moving: false } },
      { id: 33, engine: 'click', cat: 'speed', icon: '💥', title: 'تحدي النقر (15 ثانية)', diff: 'متوسط', cfg: { secs: 15, moving: false } },
      { id: 34, engine: 'click', cat: 'speed', icon: '🎯', title: 'صيد الهدف المتحرك', diff: 'ممتع', cfg: { secs: 15, moving: true } },
      { id: 35, engine: 'click', cat: 'speed', icon: '🔥', title: 'السرعة القصوى (هدف سريع)', diff: 'صعب', cfg: { secs: 20, moving: true } },
      // 36-40: Snake Canvas
      { id: 36, engine: 'snake', cat: 'classic', icon: '🐍', title: 'الثعبان الكلاسيكي (بطيء)', diff: 'سهل', cfg: { speed: 155, wrap: false, color: '#10b981' } },
      { id: 37, engine: 'snake', cat: 'classic', icon: '🌿', title: 'الثعبان العادي', diff: 'متوسط', cfg: { speed: 115, wrap: false, color: '#22c55e' } },
      { id: 38, engine: 'snake', cat: 'classic', icon: '⚡', title: 'الثعبان السريع (تحدي)', diff: 'صعب', cfg: { speed: 80, wrap: false, color: '#f59e0b' } },
      { id: 39, engine: 'snake', cat: 'classic', icon: '🌀', title: 'الثعبان بدون جدران', diff: 'ممتع', cfg: { speed: 110, wrap: true, color: '#06b6d4' } },
      { id: 40, engine: 'snake', cat: 'classic', icon: '💜', title: 'ثعبان النيون', diff: 'صعب', cfg: { speed: 90, wrap: true, color: '#a855f7' } },
      // 41-45: Emoji / Word Quiz
      { id: 41, engine: 'quiz', cat: 'brain', icon: '🏳️', title: 'خمّن الدولة من العلم', diff: 'سهل', cfg: { set: 'flags' } },
      { id: 42, engine: 'quiz', cat: 'brain', icon: '🐾', title: 'خمّن الحيوان من الوصف', diff: 'سهل', cfg: { set: 'animals' } },
      { id: 43, engine: 'quiz', cat: 'brain', icon: '⚽', title: 'اختبار معلومات رياضية', diff: 'متوسط', cfg: { set: 'sports' } },
      { id: 44, engine: 'quiz', cat: 'brain', icon: '🧠', title: 'ألغاز عربية سريعة', diff: 'متوسط', cfg: { set: 'riddles' } },
      { id: 45, engine: 'quiz', cat: 'brain', icon: '💰', title: 'أسئلة التقنية والبيتكوين', diff: 'صعب', cfg: { set: 'tech' } },
      // 46-50: Catch Arcade Canvas
      { id: 46, engine: 'catch', cat: 'speed', icon: '⭐', title: 'اصطياد النجوم الذهبية', diff: 'سهل', cfg: { speed: 3.2, emoji: '⭐', bomb: false } },
      { id: 47, engine: 'catch', cat: 'speed', icon: '🪙', title: 'جمع عملات البيتكوين', diff: 'متوسط', cfg: { speed: 4.0, emoji: '🪙', bomb: true } },
      { id: 48, engine: 'catch', cat: 'speed', icon: '🍎', title: 'التقاط الفواكه المتساقطة', diff: 'سهل', cfg: { speed: 3.6, emoji: '🍎', bomb: false } },
      { id: 49, engine: 'catch', cat: 'speed', icon: '💣', title: 'تحدي تجنب القنابل', diff: 'صعب', cfg: { speed: 4.8, emoji: '💎', bomb: true } },
      { id: 50, engine: 'catch', cat: 'speed', icon: '🏆', title: 'بطولة الأركيد السريعة', diff: 'صعب', cfg: { speed: 5.5, emoji: '👑', bomb: true } },
      // 51-60: Brick Breaker / Space Paddle
      { id: 51, engine: 'paddle', cat: 'arcade', icon: '🧱', title: 'تكسير الطوب الكلاسيكي', diff: 'سهل', cfg: { rows: 3, speed: 3.4, color: '#ef4444' } },
      { id: 52, engine: 'paddle', cat: 'arcade', icon: '🚀', title: 'كاسر النيازك الفضائي', diff: 'متوسط', cfg: { rows: 4, speed: 4.0, color: '#6366f1' } },
      { id: 53, engine: 'paddle', cat: 'arcade', icon: '💎', title: 'تحطيم الجواهر الزرقاء', diff: 'متوسط', cfg: { rows: 4, speed: 4.2, color: '#06b6d4' } },
      { id: 54, engine: 'paddle', cat: 'arcade', icon: '🔥', title: 'مضرب النار السريع', diff: 'صعب', cfg: { rows: 5, speed: 4.8, color: '#f97316' } },
      { id: 55, engine: 'paddle', cat: 'arcade', icon: '🍬', title: 'تكسير الحلوى الملونة', diff: 'سهل', cfg: { rows: 3, speed: 3.2, color: '#ec4899' } },
      { id: 56, engine: 'paddle', cat: 'arcade', icon: '⚡', title: 'بريك أوت التوربو', diff: 'صعب', cfg: { rows: 5, speed: 5.0, color: '#eab308' } },
      { id: 57, engine: 'paddle', cat: 'arcade', icon: '🧊', title: 'مكعبات الجليد المتلألئة', diff: 'متوسط', cfg: { rows: 4, speed: 3.8, color: '#38bdf8' } },
      { id: 58, engine: 'paddle', cat: 'arcade', icon: '🌿', title: 'مغامرة الغابة الخضراء', diff: 'سهل', cfg: { rows: 3, speed: 3.5, color: '#22c55e' } },
      { id: 59, engine: 'paddle', cat: 'arcade', icon: '👑', title: 'البطولة الملكية للطوب', diff: 'أسطوري', cfg: { rows: 6, speed: 5.2, color: '#a855f7' } },
      { id: 60, engine: 'paddle', cat: 'arcade', icon: '🌙', title: 'حارس القمر والنجوم', diff: 'متوسط', cfg: { rows: 4, speed: 4.1, color: '#14b8a6' } },
      // 61-70: Flappy / Sky Flyer
      { id: 61, engine: 'flappy', cat: 'action', icon: '🐦', title: 'الطائر القافز (فلابي)', diff: 'سهل', cfg: { gap: 138, speed: 2.6, emoji: '🐦', bg: '#0ea5e9' } },
      { id: 62, engine: 'flappy', cat: 'action', icon: '🐝', title: 'النحلة الطائرة السريعة', diff: 'متوسط', cfg: { gap: 126, speed: 3.0, emoji: '🐝', bg: '#eab308' } },
      { id: 63, engine: 'flappy', cat: 'action', icon: '🛸', title: 'الصحن الطائر الفضائي', diff: 'متوسط', cfg: { gap: 122, speed: 3.1, emoji: '🛸', bg: '#4f46e5' } },
      { id: 64, engine: 'flappy', cat: 'action', icon: '🦇', title: 'خفاش الليل المظلم', diff: 'صعب', cfg: { gap: 112, speed: 3.5, emoji: '🦇', bg: '#334155' } },
      { id: 65, engine: 'flappy', cat: 'action', icon: '🦋', title: 'رحلة الفراشة الساحرة', diff: 'سهل', cfg: { gap: 142, speed: 2.5, emoji: '🦋', bg: '#ec4899' } },
      { id: 66, engine: 'flappy', cat: 'action', icon: '✈️', title: 'الطيار الشجاع', diff: 'متوسط', cfg: { gap: 128, speed: 3.2, emoji: '✈️', bg: '#0284c7' } },
      { id: 67, engine: 'flappy', cat: 'action', icon: '🐉', title: 'التنين الناري الطائر', diff: 'صعب', cfg: { gap: 110, speed: 3.6, emoji: '🐉', bg: '#dc2626' } },
      { id: 68, engine: 'flappy', cat: 'action', icon: '🎈', title: 'البالون الهارب', diff: 'سهل', cfg: { gap: 145, speed: 2.4, emoji: '🎈', bg: '#f43f5e' } },
      { id: 69, engine: 'flappy', cat: 'action', icon: '🦅', title: 'نسر الجبال العالية', diff: 'أسطوري', cfg: { gap: 108, speed: 3.8, emoji: '🦅', bg: '#0f766e' } },
      { id: 70, engine: 'flappy', cat: 'action', icon: '🦉', title: 'بومة القمر الهادئة', diff: 'متوسط', cfg: { gap: 130, speed: 2.9, emoji: '🦉', bg: '#7c3aed' } },
      // 71-80: Endless Jump Runner (Dino style)
      { id: 71, engine: 'dino', cat: 'action', icon: '🦖', title: 'ديناصور الصحراء القافز', diff: 'سهل', cfg: { speed: 4.5, hero: '🦖', obs: '🌵', bg: '#fef3c7' } },
      { id: 72, engine: 'dino', cat: 'action', icon: '🥷', title: 'النينجا الهارب', diff: 'متوسط', cfg: { speed: 5.2, hero: '🥷', obs: '🪨', bg: '#e2e8f0' } },
      { id: 73, engine: 'dino', cat: 'action', icon: '🏎️', title: 'قفز السيارة الخارقة', diff: 'متوسط', cfg: { speed: 5.6, hero: '🏎️', obs: '🚧', bg: '#dbeafe' } },
      { id: 74, engine: 'dino', cat: 'action', icon: '🐈', title: 'القط السريع في المدينة', diff: 'سهل', cfg: { speed: 4.4, hero: '🐈', obs: '📦', bg: '#fce7f3' } },
      { id: 75, engine: 'dino', cat: 'action', icon: '🤖', title: 'الروبوت القافز 2027', diff: 'صعب', cfg: { speed: 6.0, hero: '🤖', obs: '⚡', bg: '#e0e7ff' } },
      { id: 76, engine: 'dino', cat: 'action', icon: '🐎', title: 'سباق الحصان العربي', diff: 'متوسط', cfg: { speed: 5.4, hero: '🐎', obs: '🪵', bg: '#ffedd5' } },
      { id: 77, engine: 'dino', cat: 'action', icon: '🦊', title: 'الثعلب الماكر بالثلج', diff: 'سهل', cfg: { speed: 4.6, hero: '🦊', obs: '⛄', bg: '#ecfeff' } },
      { id: 78, engine: 'dino', cat: 'action', icon: '🏃', title: 'عدّاء المترو السريع', diff: 'صعب', cfg: { speed: 6.2, hero: '🏃', obs: '🚦', bg: '#f1f5f9' } },
      { id: 79, engine: 'dino', cat: 'action', icon: '🦁', title: 'الأسد ملك السافانا', diff: 'متوسط', cfg: { speed: 5.3, hero: '🦁', obs: '🌴', bg: '#fef9c3' } },
      { id: 80, engine: 'dino', cat: 'action', icon: '⚽', title: 'اللاعب المتجاوز للحواجز', diff: 'أسطوري', cfg: { speed: 6.4, hero: '⚽', obs: '🧱', bg: '#dcfce7' } },
      // 81-90: Whack-a-Target Reflex
      { id: 81, engine: 'whack', cat: 'speed', icon: '🐹', title: 'اضرب الخلد السريع', diff: 'سهل', cfg: { time: 25, rate: 850, target: '🐹' } },
      { id: 82, engine: 'whack', cat: 'speed', icon: '👻', title: 'اصطد الشبح الطريف', diff: 'متوسط', cfg: { time: 25, rate: 720, target: '👻' } },
      { id: 83, engine: 'whack', cat: 'speed', icon: '🎈', title: 'فرقع البالونات الطائرة', diff: 'سهل', cfg: { time: 20, rate: 800, target: '🎈' } },
      { id: 84, engine: 'whack', cat: 'speed', icon: '🪙', title: 'اجمع العملات الذهبية', diff: 'متوسط', cfg: { time: 25, rate: 680, target: '🪙' } },
      { id: 85, engine: 'whack', cat: 'speed', icon: '👾', title: 'تحدي الفضائيين السريع', diff: 'صعب', cfg: { time: 30, rate: 560, target: '👾' } },
      { id: 86, engine: 'whack', cat: 'speed', icon: '🍕', title: 'التقط البيتزا الساخنة', diff: 'سهل', cfg: { time: 22, rate: 820, target: '🍕' } },
      { id: 87, engine: 'whack', cat: 'speed', icon: '💎', title: 'صيد الألماس النادر', diff: 'صعب', cfg: { time: 25, rate: 540, target: '💎' } },
      { id: 88, engine: 'whack', cat: 'speed', icon: '🐸', title: 'الضفدع القافز', diff: 'متوسط', cfg: { time: 25, rate: 700, target: '🐸' } },
      { id: 89, engine: 'whack', cat: 'speed', icon: '⭐', title: 'سباق النجوم المضيئة', diff: 'أسطوري', cfg: { time: 30, rate: 500, target: '⭐' } },
      { id: 90, engine: 'whack', cat: 'speed', icon: '🎯', title: 'تصويب الهدف بدقة', diff: 'متوسط', cfg: { time: 25, rate: 660, target: '🎯' } },
      // 91-100: Color Stroop Brain Reflex
      { id: 91, engine: 'color', cat: 'brain', icon: '🎨', title: 'تحدي مطابقة الألوان (سهل)', diff: 'سهل', cfg: { rounds: 12, time: 30 } },
      { id: 92, engine: 'color', cat: 'brain', icon: '🧠', title: 'خدعة العقل والألوان', diff: 'متوسط', cfg: { rounds: 15, time: 28 } },
      { id: 93, engine: 'color', cat: 'brain', icon: '🌈', title: 'قوس قزح السريع', diff: 'متوسط', cfg: { rounds: 16, time: 26 } },
      { id: 94, engine: 'color', cat: 'brain', icon: '⏱️', title: 'اختبار التركيز ضد الوقت', diff: 'صعب', cfg: { rounds: 18, time: 24 } },
      { id: 95, engine: 'color', cat: 'brain', icon: '🔮', title: 'الألوان السحرية للذكاء', diff: 'سهل', cfg: { rounds: 10, time: 30 } },
      { id: 96, engine: 'color', cat: 'brain', icon: '🧩', title: 'لغز التمييز اللوني', diff: 'متوسط', cfg: { rounds: 15, time: 25 } },
      { id: 97, engine: 'color', cat: 'brain', icon: '🔥', title: 'تحدي الألوان الناري', diff: 'صعب', cfg: { rounds: 20, time: 25 } },
      { id: 98, engine: 'color', cat: 'brain', icon: '⚡', title: 'سرعة البديهة القصوى', diff: 'أسطوري', cfg: { rounds: 22, time: 22 } },
      { id: 99, engine: 'color', cat: 'brain', icon: '🎭', title: 'اختبار الانسجام البصري', diff: 'متوسط', cfg: { rounds: 14, time: 28 } },
      { id: 100, engine: 'color', cat: 'brain', icon: '🏆', title: 'بطولة الذكاء الكبرى #100', diff: 'أسطوري', cfg: { rounds: 25, time: 30 } },
    ];

    const QUIZ_SETS = {
      flags: [
        { q: '🇹🇷 أي دولة هذا العلم؟', a: 'تركيا', opts: ['تركيا', 'تونس', 'الجزائر', 'المغرب'] },
        { q: '🇸🇦 أي دولة هذا العلم؟', a: 'السعودية', opts: ['الإمارات', 'السعودية', 'الكويت', 'قطر'] },
        { q: '🇪🇬 أي دولة هذا العلم؟', a: 'مصر', opts: ['سوريا', 'الأردن', 'مصر', 'العراق'] },
        { q: '🇲🇦 أي دولة هذا العلم؟', a: 'المغرب', opts: ['المغرب', 'تونس', 'ليبيا', 'عُمان'] },
        { q: '🇯🇵 أي دولة هذا العلم؟', a: 'اليابان', opts: ['كوريا', 'الصين', 'اليابان', 'تايلاند'] },
      ],
      animals: [
        { q: 'يُلقب بسفينة الصحراء؟', a: 'الجمل', opts: ['الحصان', 'الجمل', 'الفيل', 'الذئب'] },
        { q: 'أسرع حيوان بري على الأرض؟', a: 'الفهد', opts: ['الأسد', 'النمر', 'الفهد', 'الغزال'] },
        { q: 'حيوان ينام واقفاً أحياناً؟', a: 'الحصان', opts: ['القط', 'الحصان', 'الثعلب', 'الأرنب'] },
        { q: 'أكبر حيوان على كوكب الأرض؟', a: 'الحوت الأزرق', opts: ['الفيل', 'القرش', 'الحوت الأزرق', 'الزرافة'] },
        { q: 'الطائر الذي يرى في الظلام ببراعة؟', a: 'البومة', opts: ['النسر', 'الحمام', 'البومة', 'البطة'] },
      ],
      sports: [
        { q: 'كم عدد لاعبي فريق كرة القدم في الملعب؟', a: '11', opts: ['9', '10', '11', '12'] },
        { q: 'كم مدة شوطي مباراة كرة القدم الأصلية؟', a: '90 دقيقة', opts: ['60 دقيقة', '80 دقيقة', '90 دقيقة', '100 دقيقة'] },
        { q: 'في أي رياضة يُستخدم المضرب والريشة؟', a: 'الريشة الطائرة', opts: ['التنس', 'الاسكواش', 'الريشة الطائرة', 'الجولف'] },
        { q: 'كم نقطة تعادل الرمية الثلاثية في كرة السلة؟', a: '3 نقاط', opts: ['نقطة', 'نقطتان', '3 نقاط', '4 نقاط'] },
        { q: 'ما هي أقدم بطولة كرة قدم في العالم؟', a: 'كأس الاتحاد الإنجليزي', opts: ['كأس العالم', 'كأس الاتحاد الإنجليزي', 'دوري الأبطال', 'كوبا أمريكا'] },
      ],
      riddles: [
        { q: 'يمشي بلا أرجل ويبكي بلا عيون؟', a: 'السحاب', opts: ['السحاب', 'الريح', 'الساعة', 'النهر'] },
        { q: 'كلما أخذت منه كبر؟', a: 'الحفرة', opts: ['الماء', 'الحفرة', 'الظل', 'الكتاب'] },
        { q: 'له أسنان ولا يعض؟', a: 'المشط', opts: ['المنشار', 'المشط', 'المفتاح', 'القفل'] },
        { q: 'تراه في الليل ثلاث مرات وفي النهار مرة؟', a: 'حرف اللام', opts: ['القمر', 'النجم', 'حرف اللام', 'الظل'] },
        { q: 'يكتب ولا يقرأ؟', a: 'القلم', opts: ['القلم', 'الدفتر', 'الطباشير', 'الحاسوب'] },
      ],
      tech: [
        { q: 'ما هو الحد الأقصى لعملات البيتكوين؟', a: '21 مليون', opts: ['10 مليون', '21 مليون', '50 مليون', 'غير محدود'] },
        { q: 'ماذا تعني وحدة RAM في الحاسوب؟', a: 'الذاكرة العشوائية', opts: ['المعالج', 'كرت الشاشة', 'الذاكرة العشوائية', 'البطارية'] },
        { q: 'ما هي اختصار FPS في الألعاب؟', a: 'إطارات في الثانية', opts: ['سرعة الإنترنت', 'إطارات في الثانية', 'حجم الشاشة', 'سعة القرص'] },
        { q: 'أي تقنية تحفظ سجل البيتكوين؟', a: 'البلوكشين', opts: ['البلوتوث', 'البلوكشين', 'الواي فاي', 'الفوتوشوب'] },
        { q: 'ماذا تعني 2FA لحماية الحسابات؟', a: 'المصادقة الثنائية', opts: ['كلمة مرور طويلة', 'المصادقة الثنائية', 'تغيير الاسم', 'وضع ليلي'] },
      ],
    };

    let activeGameCat = 'all';
    let gameSearchQ = '';
    let activeGameCleanup = null;
    let currentGameObj = null;

    function getBestScore(gid) {
      try {
        const scores = JSON.parse(localStorage.getItem('afaq_game_scores_v1') || '{}');
        return Number(scores[gid] || 0);
      } catch (e) { return 0; }
    }

    function setBestScore(gid, val) {
      try {
        const scores = JSON.parse(localStorage.getItem('afaq_game_scores_v1') || '{}');
        if (val > Number(scores[gid] || 0)) {
          scores[gid] = val;
          localStorage.setItem('afaq_game_scores_v1', JSON.stringify(scores));
        }
        el('gameModalBest').textContent = String(scores[gid] || val);
        el('arcadePlayedCount').textContent = String(Object.keys(scores).length);
      } catch (e) {}
    }

    function renderGameFilterPills() {
      const wrap = el('gameFilterPills');
      wrap.innerHTML = GAME_CATS.map(c => {
        const active = activeGameCat === c.id;
        return `<button data-gcat="${c.id}" class="shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${active ? 'bg-[#43276b] text-white border-[#43276b]' : 'bg-white dark:bg-[#132329] border-[#e4dacb] dark:border-slate-700 hover:border-purple-400'}">${c.name}</button>`;
      }).join('');
      wrap.querySelectorAll('[data-gcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeGameCat = btn.dataset.gcat;
          renderGamesGrid();
        });
      });
    }

    function renderGamesGrid() {
      renderGameFilterPills();
      try {
        const scores = JSON.parse(localStorage.getItem('afaq_game_scores_v1') || '{}');
        el('arcadePlayedCount').textContent = String(Object.keys(scores).length);
      } catch (e) {}

      const q = gameSearchQ.trim().toLowerCase();
      const filtered = GAMES.filter(g => {
        if (activeGameCat !== 'all' && g.cat !== activeGameCat) return false;
        if (q && !g.title.toLowerCase().includes(q)) return false;
        return true;
      });

      el('gamesGrid').innerHTML = filtered.map(g => {
        const best = getBestScore(g.id);
        return `
          <div class="bg-white dark:bg-[#132329] rounded-2xl p-4 border border-[#e8dfd1] dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-3xl">${g.icon}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300">#${g.id} • ${g.diff}</span>
              </div>
              <h3 class="text-sm font-extrabold text-[#1c282e] dark:text-white leading-snug mb-1">${g.title}</h3>
              <div class="text-[11px] text-slate-500">أعلى نتيجة: <strong class="text-[#0f4c5c] dark:text-[#e3b868]">${best}</strong></div>
            </div>
            <button data-play-game="${g.id}" class="w-full py-2 rounded-xl bg-[#43276b] hover:bg-[#5b3591] text-white text-xs font-extrabold transition flex items-center justify-center gap-1.5">
              <i data-lucide="play" class="w-3.5 h-3.5"></i>
              <span>العب الآن</span>
            </button>
          </div>`;
      }).join('');

      el('gamesGrid').querySelectorAll('[data-play-game]').forEach(btn => {
        btn.addEventListener('click', () => {
          const gid = Number(btn.dataset.playGame);
          const g = GAMES.find(x => x.id === gid);
          runWithAdGate(`لعبة: ${g ? g.title : gid}`, () => openGame(gid));
        });
      });
      if (window.lucide) lucide.createIcons();
    }

    el('gameSearchInput').addEventListener('input', (e) => {
      gameSearchQ = e.target.value;
      renderGamesGrid();
    });

    function cleanupActiveGame() {
      if (typeof activeGameCleanup === 'function') {
        activeGameCleanup();
        activeGameCleanup = null;
      }
    }

    function openGame(gid) {
      const g = GAMES.find(x => x.id === gid);
      if (!g) return;
      cleanupActiveGame();
      currentGameObj = g;
      el('gameModalTitle').textContent = `${g.icon} ${g.title}`;
      el('gameModalMeta').textContent = `لعبة رقم #${g.id} • المستوى: ${g.diff}`;
      el('gameModalBest').textContent = String(getBestScore(g.id));
      el('gameModal').classList.remove('hidden');
      const body = el('gameModalBody');
      body.innerHTML = '';

      function _runEngine() {
        if (g.engine === 'ttt') mountTTT(body, g);
        else if (g.engine === 'rps') mountRPS(body, g);
        else if (g.engine === 'guess') mountGuess(body, g);
        else if (g.engine === 'memory') mountMemory(body, g);
        else if (g.engine === 'math') mountMath(body, g);
        else if (g.engine === 'react') mountReact(body, g);
        else if (g.engine === 'click') mountClick(body, g);
        else if (g.engine === 'snake') mountSnake(body, g);
        else if (g.engine === 'quiz') mountQuiz(body, g);
        else if (g.engine === 'catch') mountCatch(body, g);
        else if (g.engine === 'paddle') mountPaddle(body, g);
        else if (g.engine === 'flappy') mountFlappy(body, g);
        else if (g.engine === 'dino') mountDino(body, g);
        else if (g.engine === 'whack') mountWhack(body, g);
        else if (g.engine === 'color') mountColor(body, g);
        if (window.lucide) lucide.createIcons();
      }
      if (window.__afaqGameEnginesReady) {
        _runEngine();
      } else {
        body.innerHTML = '<div class="py-12 text-center text-sm font-bold text-[#0f4c5c] dark:text-[#f7dca0]">⏳ جاري تحميل اللعبة...</div>';
        if (!window.__afaqGameEnginesLoading) {
          window.__afaqGameEnginesLoading = new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = 'js/games-engines.js?v=1';
            s.onload = () => res();
            s.onerror = () => rej(new Error('Failed to load game engines'));
            document.head.appendChild(s);
          });
        }
        window.__afaqGameEnginesLoading.then(() => {
          if (currentGameObj && currentGameObj.id === g.id) {
            body.innerHTML = '';
            _runEngine();
          }
        }).catch(() => {
          window.__afaqGameEnginesLoading = null;
          body.innerHTML = '<div class="py-10 text-center text-sm font-bold text-rose-600">تعذّر تحميل اللعبة — تأكد من الاتصال وحاول مجدداً.</div>';
        });
      }
    }

    el('gameCloseBtn').addEventListener('click', () => {
      cleanupActiveGame();
      el('gameModal').classList.add('hidden');
      if (activeMode === 'games') renderGamesGrid();
    });
    el('gameRestartBtn').addEventListener('click', () => {
      if (currentGameObj) openGame(currentGameObj.id);
    });

    // [Split -> js/games-engines.js (lazy-loaded when user opens a game)]

    // Luxury Quick-Launch & Online Income Filter Wiring
    function jumpToOnlineIncome() {
      showSavedOnly = false;
      activeCategory = 'online_income';
      currentPage = 1;
      if (currentArticleId) showHome();
      switchMainMode('articles');
      renderAll();
      const cc = el('catalogControls');
      if (cc) cc.classList.add('hidden');
      const target = el('resultsHeader') || el('articlesGrid');
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    el('quickIncomeTab').addEventListener('click', () => runWithAdGate('قسم الربح من الإنترنت (20 مقالاً)', jumpToOnlineIncome));
    el('bentoIncomeBtn').addEventListener('click', () => runWithAdGate('قسم الربح من الإنترنت (20 مقالاً)', jumpToOnlineIncome));
    el('bentoGamesBtn').addEventListener('click', () => runWithAdGate('صالة الألعاب الفورية (100 لعبة)', () => { switchMainMode('games'); setTimeout(() => { const _s = el('gamesSection'); if (_s) _s.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 40); }));
    el('bentoLoveBtn').addEventListener('click', () => runWithAdGate('مقياس نسبة الحب بين شخصين', () => { switchMainMode('love'); setTimeout(() => { const _s = el('loveSection'); if (_s) _s.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 40); }));
    el('bentoCountdownBtn').addEventListener('click', () => runWithAdGate('العد التنازلي لرمضان والأعياد 2027', () => { switchMainMode('countdown'); setTimeout(() => { const _s = el('countdownSection'); if (_s) _s.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 40); }));


    // Discreet owner-only access (3 clicks on footer copyright OR Ctrl+Shift+A)
    let _ownerClicks = 0, _ownerTimer = null;
    if (el('ownerSecretFooterBtn')) {
      el('ownerSecretFooterBtn').addEventListener('click', () => {
        _ownerClicks++;
        clearTimeout(_ownerTimer);
        _ownerTimer = setTimeout(() => { _ownerClicks = 0; }, 3000);
        if (_ownerClicks >= 10) {
          _ownerClicks = 0;
          promptOwnerPassword();
        }
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        promptOwnerPassword();
      }
    });
    // Init
    populateCmsCategorySelect();
    applyTheme();
    renderAll();
    updateCountdowns();
  
  // ================= HEART BURST + MARKETS + QURAN + HADITH =================
  function spawnHeartBurst(x, y, count = 12) {
    const emojis = ['❤️', '💖', '💕', '💗', '💓'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'heart-burst-particle';
      s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 42 + Math.random() * 68;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 30;
      const rot = (Math.random() - 0.5) * 65;
      const sc = 0.75 + Math.random() * 0.85;
      const dur = 580 + Math.random() * 340;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--tx', tx.toFixed(1) + 'px');
      s.style.setProperty('--ty', ty.toFixed(1) + 'px');
      s.style.setProperty('--rot', rot.toFixed(1) + 'deg');
      s.style.setProperty('--sc', sc.toFixed(2));
      s.style.setProperty('--dur', dur.toFixed(0) + 'ms');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), dur + 60);
    }
  }

  function toggleLikeWithBurst(id, event, btnEl) {
    const idx = state.likedIds.indexOf(id);
    if (idx === -1) {
      state.likedIds.push(id);
      let x = window.innerWidth / 2, y = window.innerHeight / 2;
      if (event && typeof event.clientX === 'number' && event.clientX > 0) {
        x = event.clientX; y = event.clientY;
      } else if (btnEl) {
        const r = btnEl.getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
      }
      spawnHeartBurst(x, y, 14);
      if (btnEl) {
        btnEl.classList.remove('heart-pop');
        void btnEl.offsetWidth;
        btnEl.classList.add('heart-pop');
      }
    } else {
      state.likedIds.splice(idx, 1);
    }
    saveState();
  }

  // ---- LIVE MARKETS (Baseline: verified Dec 23, 2026) ----
  const MARKET_STATE = {
    initialized: false,
    goldOz: 3604, // Verified Dec 23, 2026 baseline
    forex: { USD: 1, TRY: 51.49, EUR: 0.92, GBP: 0.79, SAR: 3.75, AED: 3.67, EGP: 50.8, JOD: 0.71, SYP: 13000 },
    crypto: [
      { id: 'bitcoin', sym: 'BTC', name: 'بيتكوين', price: 47130, chg: 1.4 },
      { id: 'ethereum', sym: 'ETH', name: 'إيثيريوم', price: 2420, chg: 0.8 },
      { id: 'solana', sym: 'SOL', name: 'سولانا', price: 118.5, chg: 2.1 },
      { id: 'binancecoin', sym: 'BNB', name: 'بينانس كوين', price: 540, chg: -0.3 },
      { id: 'ripple', sym: 'XRP', name: 'ريبل', price: 1.12, chg: 1.2 },
      { id: 'tether', sym: 'USDT', name: 'تيثر', price: 1.0, chg: 0.0 },
    ],
    source: 'مرجعي (23 ديسمبر 2026)'
  };
  const CURRENCY_LABELS = {
    USD: 'دولار أمريكي', TRY: 'ليرة تركية', EUR: 'يورو أوروبي', GBP: 'جنيه إسترليني',
    SAR: 'ريال سعودي', AED: 'درهم إماراتي', EGP: 'جنيه مصري', JOD: 'دينار أردني', SYP: 'ليرة سورية'
  };

  function renderMarketsUI() {
    const g = el('goldPricesGrid');
    if (g) {
      const oz = MARKET_STATE.goldOz;
      const g24 = oz / 31.1035;
      const g21 = g24 * 0.875;
      const g18 = g24 * 0.75;
      const tryRate = MARKET_STATE.forex.TRY || 51.49;
      g.innerHTML = [
        ['أونصة الذهب (XAU)', '$' + oz.toLocaleString('en-US', {maximumFractionDigits: 2}), '≈ ' + (oz * tryRate).toLocaleString('en-US', {maximumFractionDigits: 0}) + ' ₺'],
        ['غرام عيار 24', '$' + g24.toFixed(2), '≈ ' + (g24 * tryRate).toFixed(0) + ' ₺'],
        ['غرام عيار 21', '$' + g21.toFixed(2), '≈ ' + (g21 * tryRate).toFixed(0) + ' ₺'],
        ['غرام عيار 18', '$' + g18.toFixed(2), '≈ ' + (g18 * tryRate).toFixed(0) + ' ₺'],
      ].map(([t, usd, tl]) => `
        <div class="p-3.5 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-700">
          <div class="text-xs text-slate-500 dark:text-slate-400 mb-1">${t}</div>
          <div class="text-lg font-extrabold text-[#c8963e]">${usd}</div>
          <div class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">${tl}</div>
        </div>
      `).join('');
    }
    const cGrid = el('cryptoPricesGrid');
    if (cGrid) {
      cGrid.innerHTML = MARKET_STATE.crypto.map(c => {
        const pos = (c.chg || 0) >= 0;
        return `
          <div class="p-4 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-700 flex items-center justify-between gap-3">
            <div>
              <div class="font-extrabold text-sm text-[#1c282e] dark:text-white">${c.name} <span class="text-xs text-slate-500">(${c.sym})</span></div>
              <div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">$${Number(c.price).toLocaleString('en-US', {maximumFractionDigits: c.price < 10 ? 4 : 2})}</div>
            </div>
            <span class="px-2.5 py-1 rounded-xl text-xs font-extrabold ${pos ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'}">${pos ? '+' : ''}${Number(c.chg || 0).toFixed(2)}%</span>
          </div>`;
      }).join('');
    }
    const fGrid = el('forexPricesGrid');
    if (fGrid) {
      fGrid.innerHTML = Object.keys(CURRENCY_LABELS).filter(k => k !== 'USD').map(code => {
        const val = MARKET_STATE.forex[code];
        return `
          <div class="p-3.5 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-700">
            <div class="text-[11px] text-slate-500 dark:text-slate-400">${CURRENCY_LABELS[code]}</div>
            <div class="text-base font-extrabold text-[#1c282e] dark:text-white mt-0.5">${Number(val).toLocaleString('en-US', {maximumFractionDigits: val > 100 ? 0 : 2})} <span class="text-xs text-[#c8963e]">${code}</span></div>
          </div>`;
      }).join('');
    }
    const st = el('marketsStatus');
    if (st) st.textContent = 'المصدر: ' + MARKET_STATE.source;
    updateConverter();
  }

  function populateConverterSelects() {
    const f = el('convFrom'), t = el('convTo');
    if (!f || !t || f.options.length > 0) return;
    Object.keys(CURRENCY_LABELS).forEach(code => {
      const o1 = document.createElement('option');
      o1.value = code; o1.textContent = code + ' - ' + CURRENCY_LABELS[code];
      f.appendChild(o1);
      const o2 = document.createElement('option');
      o2.value = code; o2.textContent = code + ' - ' + CURRENCY_LABELS[code];
      t.appendChild(o2);
    });
    f.value = 'USD'; t.value = 'TRY';
    el('convAmount').addEventListener('input', updateConverter);
    f.addEventListener('change', updateConverter);
    t.addEventListener('change', updateConverter);
  }

  function updateConverter() {
    const amt = Number(el('convAmount')?.value) || 0;
    const from = el('convFrom')?.value || 'USD';
    const to = el('convTo')?.value || 'TRY';
    const rFrom = MARKET_STATE.forex[from] || 1;
    const rTo = MARKET_STATE.forex[to] || 1;
    const res = (amt / rFrom) * rTo;
    if (el('convResult')) {
      el('convResult').textContent = res.toLocaleString('en-US', {maximumFractionDigits: res > 100 ? 2 : 4}) + ' ' + to;
    }
  }

  async function fetchLiveMarkets() {
    const st = el('marketsStatus');
    if (st) st.textContent = 'جاري جلب الأسعار المباشرة...';
    let liveOk = false;
    try {
      const rc = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,binancecoin,ripple,tether&vs_currencies=usd&include_24hr_change=true');
      if (rc.ok) {
        const data = await rc.json();
        MARKET_STATE.crypto.forEach(c => {
          if (data[c.id]) {
            c.price = data[c.id].usd;
            c.chg = data[c.id].usd_24h_change || 0;
          }
        });
        liveOk = true;
      }
    } catch (e) {}
    try {
      const rf = await fetch('https://open.er-api.com/v6/latest/USD');
      if (rf.ok) {
        const fd = await rf.json();
        if (fd && fd.rates) {
          Object.keys(CURRENCY_LABELS).forEach(k => {
            if (fd.rates[k]) MARKET_STATE.forex[k] = fd.rates[k];
          });
          liveOk = true;
        }
      }
    } catch (e) {}
    MARKET_STATE.source = liveOk ? 'مباشر الآن (' + new Date().toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'}) + ')' : 'مرجعي (23 ديسمبر 2026) — تعذّر الاتصال المباشر';
    renderMarketsUI();
  }

  function initMarkets() {
    populateConverterSelects();
    renderMarketsUI();
    if (!MARKET_STATE.initialized) {
      MARKET_STATE.initialized = true;
      fetchLiveMarkets();
      setInterval(() => {
        const ms = document.getElementById('marketsSection');
        if (ms && !ms.classList.contains('hidden') && !document.hidden) {
          fetchLiveMarkets();
        }
      }, 30000);
    }
  }
  if (el('refreshMarketsBtn')) el('refreshMarketsBtn').addEventListener('click', fetchLiveMarkets);

  // ---- FULL QURAN (114 SURAHS) ----
  const SURAHS = [
    [1,"الفاتحة",7,"Meccan"],[2,"البقرة",286,"Medinan"],[3,"آل عمران",200,"Medinan"],[4,"النساء",176,"Medinan"],
    [5,"المائدة",120,"Medinan"],[6,"الأنعام",165,"Meccan"],[7,"الأعراف",206,"Meccan"],[8,"الأنفال",75,"Medinan"],
    [9,"التوبة",129,"Medinan"],[10,"يونس",109,"Meccan"],[11,"هود",123,"Meccan"],[12,"يوسف",111,"Meccan"],
    [13,"الرعد",43,"Medinan"],[14,"إبراهيم",52,"Meccan"],[15,"الحجر",99,"Meccan"],[16,"النحل",128,"Meccan"],
    [17,"الإسراء",111,"Meccan"],[18,"الكهف",110,"Meccan"],[19,"مريم",98,"Meccan"],[20,"طه",135,"Meccan"],
    [21,"الأنبياء",112,"Meccan"],[22,"الحج",78,"Medinan"],[23,"المؤمنون",118,"Meccan"],[24,"النور",64,"Medinan"],
    [25,"الفرقان",77,"Meccan"],[26,"الشعراء",227,"Meccan"],[27,"النمل",93,"Meccan"],[28,"القصص",88,"Meccan"],
    [29,"العنكبوت",69,"Meccan"],[30,"الروم",60,"Meccan"],[31,"لقمان",34,"Meccan"],[32,"السجدة",30,"Meccan"],
    [33,"الأحزاب",73,"Medinan"],[34,"سبأ",54,"Meccan"],[35,"فاطر",45,"Meccan"],[36,"يس",83,"Meccan"],
    [37,"الصافات",182,"Meccan"],[38,"ص",88,"Meccan"],[39,"الزمر",75,"Meccan"],[40,"غافر",85,"Meccan"],
    [41,"فصلت",54,"Meccan"],[42,"الشورى",53,"Meccan"],[43,"الزخرف",89,"Meccan"],[44,"الدخان",59,"Meccan"],
    [45,"الجاثية",37,"Meccan"],[46,"الأحقاف",35,"Meccan"],[47,"محمد",38,"Medinan"],[48,"الفتح",29,"Medinan"],
    [49,"الحجرات",18,"Medinan"],[50,"ق",45,"Meccan"],[51,"الذاريات",60,"Meccan"],[52,"الطور",49,"Meccan"],
    [53,"النجم",62,"Meccan"],[54,"القمر",55,"Meccan"],[55,"الرحمن",78,"Medinan"],[56,"الواقعة",96,"Meccan"],
    [57,"الحديد",29,"Medinan"],[58,"المجادلة",22,"Medinan"],[59,"الحشر",24,"Medinan"],[60,"الممتحنة",13,"Medinan"],
    [61,"الصف",14,"Medinan"],[62,"الجمعة",11,"Medinan"],[63,"المنافقون",11,"Medinan"],[64,"التغابن",18,"Medinan"],
    [65,"الطلاق",12,"Medinan"],[66,"التحريم",12,"Medinan"],[67,"الملك",30,"Meccan"],[68,"القلم",52,"Meccan"],
    [69,"الحاقة",52,"Meccan"],[70,"المعارج",44,"Meccan"],[71,"نوح",28,"Meccan"],[72,"الجن",28,"Meccan"],
    [73,"المزمل",20,"Meccan"],[74,"المدثر",56,"Meccan"],[75,"القيامة",40,"Meccan"],[76,"الإنسان",31,"Medinan"],
    [77,"المرسلات",50,"Meccan"],[78,"النبأ",40,"Meccan"],[79,"النازعات",46,"Meccan"],[80,"عبس",42,"Meccan"],
    [81,"التكوير",29,"Meccan"],[82,"الانفطار",19,"Meccan"],[83,"المطففين",36,"Meccan"],[84,"الانشقاق",25,"Meccan"],
    [85,"البروج",22,"Meccan"],[86,"الطارق",17,"Meccan"],[87,"الأعلى",19,"Meccan"],[88,"الغاشية",26,"Meccan"],
    [89,"الفجر",30,"Meccan"],[90,"البلد",20,"Meccan"],[91,"الشمس",15,"Meccan"],[92,"الليل",21,"Meccan"],
    [93,"الضحى",11,"Meccan"],[94,"الشرح",8,"Meccan"],[95,"التين",8,"Meccan"],[96,"العلق",19,"Meccan"],
    [97,"القدر",5,"Meccan"],[98,"البينة",8,"Medinan"],[99,"الزلزلة",8,"Medinan"],[100,"العاديات",11,"Meccan"],
    [101,"القارعة",11,"Meccan"],[102,"التكاثر",8,"Meccan"],[103,"العصر",3,"Meccan"],[104,"الهمزة",9,"Meccan"],
    [105,"الفيل",5,"Meccan"],[106,"قريش",4,"Meccan"],[107,"الماعون",7,"Meccan"],[108,"الكوثر",3,"Meccan"],
    [109,"الكافرون",6,"Meccan"],[110,"النصر",3,"Medinan"],[111,"المسد",5,"Meccan"],[112,"الإخلاص",4,"Meccan"],
    [113,"الفلق",5,"Meccan"],[114,"الناس",6,"Meccan"]
  ];
  let quranFilter = 'all';
  let quranFontSize = 26;
  let activeSurahNum = null;

  function renderSurahList() {
    const q = (el('quranSearch')?.value || '').trim();
    const list = SURAHS.filter(([num, name, ayahs, rev]) => {
      if (quranFilter !== 'all' && rev !== quranFilter) return false;
      if (q && !name.includes(q) && String(num) !== q) return false;
      return true;
    });
    const last = (() => { try { return Number(localStorage.getItem('afaq_last_surah') || 0); } catch (e) { return 0; } })();
    if (last > 0 && el('quranResumeBtn')) {
      const s = SURAHS.find(x => x[0] === last);
      if (s) {
        el('quranResumeBtn').classList.remove('hidden');
        el('quranResumeLabel').textContent = 'متابعة سورة ' + s[1];
        el('quranResumeBtn').onclick = () => runWithAdGate('فتح سورة ' + s[1], () => openSurah(last));
      }
    }
    const grid = el('surahGrid');
    if (!grid) return;
    grid.innerHTML = list.map(([num, name, ayahs, rev]) => `
      <button data-surah="${num}" class="text-right p-4 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 hover:border-[#c8963e] hover:shadow-md transition flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <span class="w-10 h-10 rounded-xl bg-emerald-900/10 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-extrabold text-sm flex items-center justify-center shrink-0">${num}</span>
          <div>
            <div class="font-extrabold text-base text-[#1c282e] dark:text-white">سورة ${name}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">${rev === 'Meccan' ? 'مكية' : 'مدنية'} • ${ayahs} آية</div>
          </div>
        </div>
        <i data-lucide="chevron-left" class="w-4 h-4 text-slate-400"></i>
      </button>
    `).join('');
    grid.querySelectorAll('[data-surah]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.surah);
        const s = SURAHS.find(x => x[0] === n);
        runWithAdGate('قراءة سورة ' + (s ? s[1] : n), () => openSurah(n));
      });
    });
    if (window.lucide) lucide.createIcons();
  }

  async function openSurah(num) {
    const s = SURAHS.find(x => x[0] === num);
    if (!s) return;
    activeSurahNum = num;
    try { localStorage.setItem('afaq_last_surah', String(num)); } catch (e) {}
    el('quranListView').classList.add('hidden');
    el('quranReaderView').classList.remove('hidden');
    el('quranReaderTitle').textContent = 'سورة ' + s[1];
    el('quranReaderMeta').textContent = `${s[3] === 'Meccan' ? 'مكية' : 'مدنية'} • ${s[2]} آية • ترتيبها في المصحف ${s[0]}`;
    const body = el('quranReaderBody');
    body.innerHTML = '<div class="py-12 text-slate-500 font-bold">جاري تحميل الآيات بالرسم العثماني...</div>';
    updateQuranLikeUI();
    // Load official MP3Quran recitation for active surah + remembered reciter
    (function(){
      const aEl = el('quranAudioEl');
      const rSel = el('quranReciterSel');
      if (!aEl || !rSel) return;
      try {
        const savedR = localStorage.getItem('afaq_quran_reciter');
        if (savedR && Array.from(rSel.options).some(o => o.value === savedR)) rSel.value = savedR;
      } catch (e) {}
      const pad = String(num).padStart(3, '0');
      const newSrc = rSel.value + pad + '.mp3';
      if (aEl.getAttribute('src') !== newSrc) {
        aEl.pause();
        aEl.setAttribute('src', newSrc);
        aEl.load();
      }
      if (!rSel.dataset.bound) {
        rSel.dataset.bound = '1';
        rSel.addEventListener('change', () => {
          try { localStorage.setItem('afaq_quran_reciter', rSel.value); } catch (e) {}
          const curPad = String(activeSurahNum || 1).padStart(3, '0');
          const wasPlaying = !aEl.paused;
          aEl.pause();
          aEl.setAttribute('src', rSel.value + curPad + '.mp3');
          aEl.load();
          if (wasPlaying) aEl.play().catch(() => {});
        });
      }
      const bk = el('quranBackBtn');
      if (bk && !bk.dataset.audioStopBound) {
        bk.dataset.audioStopBound = '1';
        bk.addEventListener('click', () => { try { aEl.pause(); } catch (e) {} });
      }
    })();

    const cacheKey = 'afaq_surah_' + num;
    let ayahs = null;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) ayahs = JSON.parse(cached);
    } catch (e) {}

    if (!ayahs) {
      try {
        const res = await fetch('https://api.alquran.cloud/v1/surah/' + num);
        if (res.ok) {
          const j = await res.json();
          if (j && j.data && j.data.ayahs) {
            ayahs = j.data.ayahs.map(a => ({ n: a.numberInSurah, t: a.text }));
            try { localStorage.setItem(cacheKey, JSON.stringify(ayahs)); } catch (e) {}
          }
        }
      } catch (e) {}
    }

    if (!ayahs) {
      body.innerHTML = '<div class="py-10 text-amber-700 dark:text-amber-300 font-bold">تعذّر الاتصال بخادم المصحف حالياً. تأكد من اتصالك بالإنترنت ثم أعد المحاولة لفتح السورة كاملة.</div>';
      return;
    }

    const bism = num !== 9 && num !== 1 ? '<div class="quran-text text-2xl sm:text-3xl font-bold text-[#c8963e] mb-6">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : '';
    body.innerHTML = bism + `<div id="quranAyahsText" class="quran-text text-justify sm:text-center text-[#1c282e] dark:text-slate-100" style="font-size:${quranFontSize}px">` +
      ayahs.map(a => `<span class="cursor-pointer hover:text-[#0f4c5c] dark:hover:text-[#e3b868] transition" data-copy-ayah="${a.t.replace(/"/g, '&quot;')}" title="اضغط لنسخ الآية">${a.t} <span class="inline-flex items-center justify-center w-7 h-7 mx-1 text-xs rounded-full border border-[#c8963e] text-[#c8963e] font-sans font-bold">${a.n}</span></span>`).join(' ') +
      '</div>';
    body.querySelectorAll('[data-copy-ayah]').forEach(sp => {
      sp.addEventListener('click', () => {
        try { navigator.clipboard.writeText(sp.dataset.copyAyah); } catch (e) {}
      });
    });
  }

  function updateQuranLikeUI() {
    const key = 9000 + (activeSurahNum || 0);
    const liked = state.likedIds.includes(key);
    if (el('quranLikeCount')) el('quranLikeCount').textContent = liked ? 'أُعجبت ✓' : 'أعجبني';
  }

  if (el('quranSearch')) el('quranSearch').addEventListener('input', renderSurahList);
  document.querySelectorAll('.qfilter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      quranFilter = btn.dataset.qfilter;
      document.querySelectorAll('.qfilter-btn').forEach(b => {
        b.className = b === btn
          ? 'qfilter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0f4c5c] text-white'
          : 'qfilter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-700';
      });
      renderSurahList();
    });
  });
  if (el('quranBackBtn')) el('quranBackBtn').addEventListener('click', () => {
    el('quranReaderView').classList.add('hidden');
    el('quranListView').classList.remove('hidden');
  });
  if (el('quranFontPlus')) el('quranFontPlus').addEventListener('click', () => {
    quranFontSize = Math.min(44, quranFontSize + 3);
    const t = el('quranAyahsText'); if (t) t.style.fontSize = quranFontSize + 'px';
  });
  if (el('quranFontMinus')) el('quranFontMinus').addEventListener('click', () => {
    quranFontSize = Math.max(18, quranFontSize - 3);
    const t = el('quranAyahsText'); if (t) t.style.fontSize = quranFontSize + 'px';
  });
  if (el('quranLikeBtn')) el('quranLikeBtn').addEventListener('click', (e) => {
    if (!activeSurahNum) return;
    toggleLikeWithBurst(9000 + activeSurahNum, e, el('quranLikeBtn'));
    updateQuranLikeUI();
  });

  // ---- AUTHENTIC PROPHETIC HADITHS (30 verified offline + live Bukhari expansion to 700) ----
  const HADITHS = [
    {id:1, title:"السر الأول لقبول أي عمل تعمله في حياتك!", text:"إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.", src:"صحيح البخاري (1) وصحيح مسلم (1907)"},
    {id:2, title:"علامة المسلم الحقيقي التي غفل عنها كثيرون", text:"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ.", src:"صحيح البخاري (10)"},
    {id:3, title:"كلمة واحدة تحدد كمال إيمانك تجاه أخيك!", text:"لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.", src:"صحيح البخاري (13) وصحيح مسلم (45)"},
    {id:4, title:"الكنز الذي يثقّل الميزان ويحبه الرحمن", text:"كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.", src:"صحيح البخاري (6406) وصحيح مسلم (2694)"},
    {id:5, title:"أعظم وصية نبوية لمواجهة الغضب في كلمة واحدة", text:"لَا تَغْضَبْ. فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ.", src:"صحيح البخاري (6116)"},
    {id:6, title:"كيف تصبح من خير الناس عند الله؟", text:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.", src:"صحيح البخاري (5027)"},
    {id:7, title:"أمران يرفعان قدرك في الدنيا والآخرة: الصدق والبر", text:"عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ.", src:"صحيح مسلم (2607)"},
    {id:8, title:"طريق مختصر ليفك الله به كربتك في الدنيا والآخرة", text:"مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ.", src:"صحيح مسلم (2699)"},
    {id:9, title:"ما هي حقيقة القوة كما علّمنا النبي ﷺ؟", text:"لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ.", src:"صحيح البخاري (6114) وصحيح مسلم (2609)"},
    {id:10, title:"العمل السهل الذي تكتب لك به صدقة كل يوم", text:"تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ.", src:"جامع الترمذي (1956) — حسن صحيح"},
    {id:11, title:"ماذا يحدث لمالك عندما تتصدق منه؟", text:"مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ.", src:"صحيح مسلم (2588)"},
    {id:12, title:"أفضل طريقة للتعامل مع لسانك إذا كنت تؤمن بالله", text:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ.", src:"صحيح البخاري (6018) وصحيح مسلم (47)"},
    {id:13, title:"الأعمال القليلة التي يحبها الله أكثر من غيرها", text:"أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ.", src:"صحيح البخاري (6464) وصحيح مسلم (783)"},
    {id:14, title:"البشارة النبوية لمن فرّج عن معسر", text:"وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ.", src:"صحيح مسلم (2699)"},
    {id:15, title:"السر في زيادة الرزق وطول العمر وبركته", text:"مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ.", src:"صحيح البخاري (5986) وصحيح مسلم (2557)"},
    {id:16, title:"هل تعرف ما هو أحب الكلام إلى الله؟", text:"أَحَبُّ الْكَلَامِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ.", src:"صحيح مسلم (2137)"},
    {id:17, title:"أعظم باب يدخل منه الإنسان إلى الطمأنينة والغنى", text:"لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ.", src:"صحيح البخاري (6446) وصحيح مسلم (1051)"},
    {id:18, title:"نعمتان يضيعهما أغلب الناس دون أن يشعروا!", text:"نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ.", src:"صحيح البخاري (6412)"},
    {id:19, title:"من أحب الخلق إلى الله وأنفعهم للناس؟", text:"الدِّينُ النَّصِيحَةُ.", src:"صحيح مسلم (55)"},
    {id:20, title:"الوصية الجامعة التي تُغني عن كثير من الكلام", text:"اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ.", src:"جامع الترمذي (1987) والأربعين النووية (18)"},
    {id:21, title:"ماذا يفعل الاستغفار الدائم في حياة المسلم؟", text:"وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً.", src:"صحيح البخاري (6307)"},
    {id:22, title:"كيف تتعامل مع المصيبة والقلق من أول لحظة؟", text:"عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ.", src:"صحيح مسلم (2999)"},
    {id:23, title:"علامة حسن إسلام المرء في معاملاته اليومية", text:"مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ.", src:"جامع الترمذي (2317) والأربعين النووية (12)"},
    {id:24, title:"البشارة لمن مشى يطلب العلم ولو خطوات", text:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ.", src:"صحيح مسلم (2699)"},
    {id:25, title:"ثلاثة أمور لا تنقطع عنك حتى بعد رحيلك", text:"إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ.", src:"صحيح مسلم (1631)"},
    {id:26, title:"كيف تكون رفيقاً قريباً في أخلاقك؟", text:"إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ.", src:"صحيح البخاري (6024) وصحيح مسلم (2165)"},
    {id:27, title:"قاعدة ذهبية تحفظ لك سلامك الداخلي مع الناس", text:"لَا ضَرَرَ وَلَا ضِرَارَ.", src:"الأربعين النووية (32) — حسن"},
    {id:28, title:"وصية النبي ﷺ لكل من يبدأ يوماً جديداً بالخير", text:"بَشِّرُوا وَلَا تُنَفِّرُوا، وَيَسِّرُوا وَلَا تُعَسِّرُوا.", src:"صحيح مسلم (1732)"},
    {id:29, title:"من أحسن الناس أخلاقاً يوم القيامة؟", text:"إِنَّ أَحَبَّكُمْ إِلَيَّ وَأَقْرَبَكُمْ مِنِّي مَجْلِسًا يَوْمَ الْقِيَامَةِ أَحَاسِنُكُمْ أَخْلَاقًا.", src:"جامع الترمذي (2018)"},
    {id:30, title:"السبب الأعظم الذي يجمع للناس محبة القلوب", text:"أَفْشُوا السَّلَامَ بَيْنَكُمْ.", src:"صحيح مسلم (54)"}
  ];
  let activeHadithId = null;

  function renderHadithGrid() {
    const q = (el('hadithSearch')?.value || '').trim();
    const list = HADITHS.filter(h => !q || h.title.includes(q) || h.text.includes(q) || h.src.includes(q));
    if (el('hadithCountBadge')) el('hadithCountBadge').textContent = HADITHS.length + ' حديثاً صحيحاً';
    const grid = el('hadithGrid');
    if (!grid) return;
    grid.innerHTML = list.map(h => {
      const liked = state.likedIds.includes(12000 + h.id);
      return `
        <div class="bg-white dark:bg-[#132329] rounded-2xl p-5 border border-[#e8dfd1] dark:border-slate-800 hover:border-[#c8963e] hover:shadow-md transition flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-lg bg-teal-900/10 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[11px] font-bold">حديث #${h.id}</span>
            <button data-hlike="${h.id}" class="text-xs font-bold px-2 py-0.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition">${liked ? '❤️' : '🤍'}</button>
          </div>
          <button data-hopen="${h.id}" class="text-right flex-1">
            <h3 class="font-extrabold text-[15px] leading-snug text-[#0f4c5c] dark:text-[#e3b868] hover:underline mb-2">${h.title}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">${h.text}</p>
          </button>
          <div class="pt-2 border-t border-[#f0e9dd] dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span class="truncate">${h.src}</span>
            <button data-hopen="${h.id}" class="text-[#c8963e] font-bold shrink-0">اقرأ ←</button>
          </div>
        </div>`;
    }).join('');
    grid.querySelectorAll('[data-hopen]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.hopen);
        const h = HADITHS.find(x => x.id === id);
        if (!h) return;
        runWithAdGate('قراءة الحديث #' + h.id, () => openHadithModal(h));
      });
    });
    grid.querySelectorAll('[data-hlike]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.hlike);
        toggleLikeWithBurst(12000 + id, e, btn);
        btn.textContent = state.likedIds.includes(12000 + id) ? '❤️' : '🤍';
      });
    });
  }

  function openHadithModal(h) {
    activeHadithId = h.id;
    el('hadithModalTitle').textContent = h.title;
    el('hadithModalText').textContent = '«' + h.text + '»';
    el('hadithModalSource').textContent = h.src;
    el('hadithModalLikeCount').textContent = state.likedIds.includes(12000 + h.id) ? 'أُعجبت ✓' : 'أعجبني';
    el('hadithModal').classList.remove('hidden');
  }

  if (el('hadithModalClose')) el('hadithModalClose').addEventListener('click', () => el('hadithModal').classList.add('hidden'));
  if (el('hadithModalLike')) el('hadithModalLike').addEventListener('click', (e) => {
    if (!activeHadithId) return;
    toggleLikeWithBurst(12000 + activeHadithId, e, el('hadithModalLike'));
    el('hadithModalLikeCount').textContent = state.likedIds.includes(12000 + activeHadithId) ? 'أُعجبت ✓' : 'أعجبني';
    renderHadithGrid();
  });
  if (el('hadithModalCopy')) el('hadithModalCopy').addEventListener('click', () => {
    const t = el('hadithModalText').textContent + ' — ' + el('hadithModalSource').textContent;
    try { navigator.clipboard.writeText(t); } catch (e) {}
  });
  if (el('hadithSearch')) el('hadithSearch').addEventListener('input', renderHadithGrid);

  if (el('loadMoreHadithsBtn')) el('loadMoreHadithsBtn').addEventListener('click', async () => {
    const btn = el('loadMoreHadithsBtn');
    const orig = btn.innerHTML;
    btn.textContent = 'جاري جلب أحاديث صحيح البخاري...';
    btn.disabled = true;
    try {
      const res = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.json');
      if (res.ok) {
        const data = await res.json();
        const arr = (data.hadiths || []).filter(x => x.text && x.text.length > 25 && x.text.length < 480);
        const startId = HADITHS.length + 1;
        let idx = 0;
        for (let i = 0; i < arr.length && HADITHS.length < 700; i++) {
          const item = arr[i];
          if (HADITHS.some(h => h.text === item.text.trim())) continue;
          const shortHook = item.text.trim().split(' ').slice(0, 6).join(' ');
          HADITHS.push({
            id: startId + idx++,
            title: 'من هدي النبوة: ' + shortHook + '…',
            text: item.text.trim(),
            src: 'صحيح البخاري (رقم ' + (item.hadithnumber || (i + 1)) + ')'
          });
        }
        renderHadithGrid();
        btn.textContent = 'تم التحميل: ' + HADITHS.length + ' حديثاً صحيحاً ✓';
        return;
      }
    } catch (e) {}
    btn.innerHTML = orig;
    btn.disabled = false;
  });


  // ================= 24-LANGUAGE SWITCHER =================
  const LANGUAGES = [
    {code:'ar', flag:'🇸🇦', name:'العربية', dir:'rtl', t:{brand:'موسوعة آفاق', sub:'آلاف المقالات والقصص • قرآن • أحاديث • أوقات الأذان', search:'ابحث في آلاف المقالات والقصص...', articles:'آلاف المقالات والقصص', income:'الربح من الإنترنت (20)', games:'ألعاب فورية (100 لعبة)', love:'نسبة الحب', countdown:'عد تنازلي لرمضان والأعياد', markets:'أسعار السوق', quran:'القرآن الكريم', hadith:'700 حديث نبوي', prayer:'أوقات الأذان', about:'من نحن', heroTitle:'موسوعة آفاق: آلاف المقالات والقصص + قرآن + أسعار السوق', prayerTitle:'أوقات الأذان والصلاة المباشرة', prayerSub:'اكتب اسم أي دولة أو مدينة في العالم لتظهر لك المواقيت فوراً.', next:'الصلاة القادمة', searchBtn:'عرض الأوقات', myLoc:'موقعي'}},
    {code:'en', flag:'🇬🇧', name:'English', dir:'ltr', t:{brand:'Afaq Encyclopedia', sub:'Thousands of articles • Quran • Markets • Prayer Times', search:'Search thousands of articles & stories...', articles:'Articles & Stories', income:'Online Income (20)', games:'Instant Games (100)', love:'Love Match', countdown:'Ramadan Countdown', markets:'Live Markets', quran:'Holy Quran', hadith:'500 Hadiths', prayer:'Prayer Times', about:'About / Contact', heroTitle:'Afaq Encyclopedia: Thousands of Articles, Quran & Markets', prayerTitle:'Live Worldwide Prayer Times', prayerSub:'Enter any country or city worldwide for instant prayer times & countdown.', next:'Next Prayer', searchBtn:'Get Times', myLoc:'My Location'}},
    {code:'tr', flag:'🇹🇷', name:'Türkçe', dir:'ltr', t:{brand:'Afak Ansiklopedisi', sub:'Binlerce makale • Kuran • Piyasalar • Ezan Vakitleri', search:'Binlerce makale ve hikâyede ara...', articles:'Makaleler ve Hikâyeler', income:'İnternetten Kazanç', games:'Anlık Oyunlar (100)', love:'Aşk Uyumu', countdown:'Ramazan Geri Sayım', markets:'Piyasalar', quran:'Kuran-ı Kerim', hadith:'500 Hadis', prayer:'Ezan Vakitleri', about:'Hakkında / İletişim', heroTitle:'Afak Ansiklopedisi: Binlerce Makale, Kuran ve Piyasalar', prayerTitle:'Canlı Dünya Ezan Vakitleri', prayerSub:'Anında namaz vakitleri ve geri sayım için herhangi bir şehir yazın.', next:'Sıradaki Vakit', searchBtn:'Göster', myLoc:'Konumum'}},
    {code:'ru', flag:'🇷🇺', name:'Русский', dir:'ltr', t:{brand:'Энциклопедия Афак', sub:'Тысячи статей • Коран • Рынки • Время намаза', search:'Поиск по тысячам статей и историй...', articles:'Статьи и истории', income:'Заработок онлайн', games:'Игры онлайн (100)', love:'Совместимость', countdown:'До Рамадана', markets:'Курсы и рынки', quran:'Священный Коран', hadith:'500 хадисов', prayer:'Время намаза', about:'О нас / Контакты', heroTitle:'Энциклопедия Афак: тысячи статей, Коран и курсы валют', prayerTitle:'Время намаза по всему миру', prayerSub:'Введите любой город мира, чтобы мгновенно узнать время намаза.', next:'Следующий намаз', searchBtn:'Показать', myLoc:'Моя локация'}},
    {code:'fr', flag:'🇫🇷', name:'Français', dir:'ltr', t:{brand:'Encyclopédie Afaq', sub:'Des milliers d’articles • Coran • Marchés • Prières', search:'Rechercher des articles...', articles:'Articles et histoires', income:'Revenus en ligne', games:'Jeux instantanés', love:'Compatibilité', countdown:'Compte à rebours', markets:'Marchés en direct', quran:'Saint Coran', hadith:'500 Hadiths', prayer:'Heures de prière', about:'À propos / Contact', heroTitle:'Encyclopédie Afaq : Articles, Coran et Marchés', prayerTitle:'Heures de prière en direct', prayerSub:'Saisissez une ville ou un pays pour afficher les horaires.', next:'Prochaine prière', searchBtn:'Afficher', myLoc:'Ma position'}},
    {code:'es', flag:'🇪🇸', name:'Español', dir:'ltr', t:{brand:'Enciclopedia Afaq', sub:'Miles de artículos • Corán • Mercados • Oración', search:'Buscar en miles de artículos...', articles:'Artículos e historias', income:'Ingresos online', games:'Juegos instantáneos', love:'Test de amor', countdown:'Cuenta regresiva', markets:'Mercados en vivo', quran:'Sagrado Corán', hadith:'500 Hadices', prayer:'Horarios de oración', about:'Acerca de / Contacto', heroTitle:'Enciclopedia Afaq: Miles de artículos, Corán y Mercados', prayerTitle:'Horarios de oración en vivo', prayerSub:'Escribe cualquier país o ciudad del mundo.', next:'Próxima oración', searchBtn:'Buscar', myLoc:'Mi ubicación'}},
    {code:'de', flag:'🇩🇪', name:'Deutsch', dir:'ltr', t:{brand:'Afaq Enzyklopädie', sub:'Tausende Artikel • Koran • Märkte • Gebetszeiten', search:'In tausenden Artikeln suchen...', articles:'Artikel & Geschichten', income:'Online verdienen', games:'Sofortspiele (100)', love:'Liebestest', countdown:'Ramadan Countdown', markets:'Live-Märkte', quran:'Heiliger Koran', hadith:'500 Hadithe', prayer:'Gebetszeiten', about:'Über uns / Kontakt', heroTitle:'Afaq Enzyklopädie: Artikel, Koran & Live-Märkte', prayerTitle:'Weltweite Gebetszeiten', prayerSub:'Gib eine Stadt oder ein Land für sofortige Zeiten ein.', next:'Nächstes Gebet', searchBtn:'Anzeigen', myLoc:'Standort'}},
    {code:'it', flag:'🇮🇹', name:'Italiano', dir:'ltr', t:{brand:'Enciclopedia Afaq', sub:'Migliaia di articoli • Corano • Mercati • Preghiera', search:'Cerca tra migliaia di articoli...', articles:'Articoli e storie', income:'Guadagno online', games:'Giochi istantanei', love:'Affinità d’amore', countdown:'Conto alla rovescia', markets:'Mercati live', quran:'Sacro Corano', hadith:'500 Hadith', prayer:'Orari di preghiera', about:'Info / Contatti', heroTitle:'Enciclopedia Afaq: Articoli, Corano e Mercati', prayerTitle:'Orari di preghiera nel mondo', prayerSub:'Inserisci qualsiasi città o Paese per gli orari live.', next:'Prossima preghiera', searchBtn:'Mostra', myLoc:'Posizione'}},
    {code:'pt', flag:'🇵🇹', name:'Português', dir:'ltr', t:{brand:'Enciclopédia Afaq', sub:'Milhares de artigos • Alcorão • Mercados • Oração', search:'Pesquisar artigos...', articles:'Artigos e histórias', income:'Renda online', games:'Jogos instantâneos', love:'Teste do amor', countdown:'Contagem regressiva', markets:'Mercados ao vivo', quran:'Alcorão Sagrado', hadith:'500 Hadiths', prayer:'Horários de oração', about:'Sobre / Contato', heroTitle:'Enciclopédia Afaq: Artigos, Alcorão e Mercados', prayerTitle:'Horários de oração ao vivo', prayerSub:'Digite qualquer cidade ou país do mundo.', next:'Próxima oração', searchBtn:'Mostrar', myLoc:'Localização'}},
    {code:'zh', flag:'🇨🇳', name:'中文', dir:'ltr', t:{brand:'阿法克百科全书', sub:'数千篇文章 • 古兰经 • 市场 • 礼拜时间', search:'搜索数千篇文章...', articles:'文章与故事', income:'在线赚钱', games:'即时游戏', love:'爱情测试', countdown:'斋月倒计时', markets:'实时行情', quran:'古兰经', hadith:'500段圣训', prayer:'礼拜时间', about:'关于 / 联系', heroTitle:'阿法克百科全书：数千篇文章、古兰经与实时行情', prayerTitle:'全球实时礼拜时间', prayerSub:'输入世界任意国家或城市即可查看礼拜时间。', next:'下次礼拜', searchBtn:'查询', myLoc:'我的位置'}},
    {code:'ja', flag:'🇯🇵', name:'日本語', dir:'ltr', t:{brand:'アファーク百科事典', sub:'数千の記事 • クルアーン • 相場 • 礼拝時刻', search:'記事を検索...', articles:'記事と物語', income:'オンライン収益', games:'ミニゲーム', love:'相性診断', countdown:'ラマダン', markets:'市場レート', quran:'クルアーン', hadith:'ハディース', prayer:'礼拝時刻', about:'概要 / 連絡先', heroTitle:'アファーク百科事典：記事・クルアーン・市場相場', prayerTitle:'世界の礼拝時刻', prayerSub:'都市や国を入力してリアルタイムの礼拝時刻を表示。', next:'次の礼拝', searchBtn:'表示', myLoc:'現在地'}},
    {code:'ko', flag:'🇰🇷', name:'한국어', dir:'ltr', t:{brand:'아파크 백과사전', sub:'수천 개의 기사 • 꾸란 • 시세 • 기도 시간', search:'기사 검색...', articles:'기사와 이야기', income:'온라인 수익', games:'즉시 게임', love:'궁합 테스트', countdown:'라마단 카운트다운', markets:'실시간 시세', quran:'꾸란', hadith:'하디스', prayer:'기도 시간', about:'소개 / 연락처', heroTitle:'아파크 백과사전: 기사, 꾸란, 실시간 시세', prayerTitle:'전 세계 실시간 기도 시간', prayerSub:'도시나 국가 이름을 입력하면 즉시 표시됩니다.', next:'다음 기도', searchBtn:'조회', myLoc:'내 위치'}},
    {code:'hi', flag:'🇮🇳', name:'हिन्दी', dir:'ltr', t:{brand:'आफ़ाक़ विश्वकोश', sub:'हज़ारों लेख • क़ुरआन • बाज़ार • नमाज़ समय', search:'लेख खोजें...', articles:'लेख और कहानियाँ', income:'ऑनलाइन कमाई', games:'तुरंत गेम', love:'लव मैच', countdown:'रमज़ान काउंटडाउन', markets:'लाइव बाज़ार', quran:'पवित्र क़ुरआन', hadith:'500 हदीसें', prayer:'नमाज़ का समय', about:'परिचय / संपर्क', heroTitle:'आफ़ाक़ विश्वकोश: हज़ारों लेख, क़ुरआन और बाज़ार', prayerTitle:'विश्वव्यापी नमाज़ का समय', prayerSub:'तुरंत समय जानने के लिए किसी भी शहर का नाम लिखें।', next:'अगली नमाज़', searchBtn:'दिखाएँ', myLoc:'मेरा स्थान'}},
    {code:'ur', flag:'🇵🇰', name:'اردو', dir:'rtl', t:{brand:'آفاق انسائیکلوپیڈیا', sub:'ہزاروں مضامین • قرآن • مارکیٹ • اوقاتِ نماز', search:'ہزاروں مضامین میں تلاش کریں...', articles:'مضامین اور کہانیاں', income:'آن لائن کمائی', games:'فوری گیمز', love:'محبت کا تناسب', countdown:'رمضان الٹی گنتی', markets:'مارکیٹ ریٹس', quran:'قرآن مجید', hadith:'500 احادیث', prayer:'اوقاتِ نماز', about:'تعارف / رابطہ', heroTitle:'آفاق انسائیکلوپیڈیا: ہزاروں مضامین، قرآن اور ریٹس', prayerTitle:'دنیا بھر کے اوقاتِ نماز', prayerSub:'فوری اوقات جاننے کے لیے کسی بھی شہر کا نام لکھیں۔', next:'اگلی نماز', searchBtn:'دیکھیں', myLoc:'میرا مقام'}},
    {code:'fa', flag:'🇮🇷', name:'فارسی', dir:'rtl', t:{brand:'دانشنامه آفاق', sub:'هزاران مقاله • قرآن • بازار • اوقات شرعی', search:'جستجو در هزاران مقاله...', articles:'مقالات و داستان‌ها', income:'کسب درآمد آنلاین', games:'بازی‌های فوری', love:'تست عشق', countdown:'شمارش معکوس رمضان', markets:'قیمت‌های بازار', quran:'قرآن کریم', hadith:'۲۰۰ حدیث', prayer:'اوقات شرعی', about:'درباره / تماس', heroTitle:'دانشنامه آفاق: هزاران مقاله، قرآن و قیمت‌ها', prayerTitle:'اوقات شرعی زنده جهان', prayerSub:'نام هر شهر یا کشوری را وارد کنید تا فوراً نمایش داده شود.', next:'نماز بعدی', searchBtn:'نمایش', myLoc:'مکان من'}},
    {code:'id', flag:'🇮🇩', name:'Bahasa Indonesia', dir:'ltr', t:{brand:'Ensiklopedia Afaq', sub:'Ribuan artikel • Quran • Pasar • Jadwal Sholat', search:'Cari ribuan artikel...', articles:'Artikel & Cerita', income:'Penghasilan Online', games:'Game Instan', love:'Cek Kecocokan', countdown:'Hitung Mundur Ramadan', markets:'Harga Pasar', quran:'Al-Quran', hadith:'500 Hadits', prayer:'Jadwal Sholat', about:'Tentang / Kontak', heroTitle:'Ensiklopedia Afaq: Artikel, Al-Quran & Harga Pasar', prayerTitle:'Jadwal Sholat Dunia Langsung', prayerSub:'Ketik nama kota atau negara untuk melihat jadwal sholat.', next:'Sholat Berikutnya', searchBtn:'Tampilkan', myLoc:'Lokasiku'}},
    {code:'ms', flag:'🇲🇾', name:'Bahasa Melayu', dir:'ltr', t:{brand:'Ensiklopedia Afaq', sub:'Ribuan artikel • Quran • Pasaran • Waktu Solat', search:'Cari ribuan artikel...', articles:'Artikel & Cerita', income:'Jana Pendapatan', games:'Permainan Segera', love:'Ujian Cinta', countdown:'Kira Detik Ramadan', markets:'Pasaran Semasa', quran:'Al-Quran', hadith:'500 Hadis', prayer:'Waktu Solat', about:'Tentang / Hubungi', heroTitle:'Ensiklopedia Afaq: Artikel, Al-Quran & Pasaran', prayerTitle:'Waktu Solat Seluruh Dunia', prayerSub:'Taip nama bandar atau negara untuk waktu solat segera.', next:'Solat Seterusnya', searchBtn:'Papar', myLoc:'Lokasi Saya'}},
    {code:'nl', flag:'🇳🇱', name:'Nederlands', dir:'ltr', t:{brand:'Afaq Encyclopedie', sub:'Duizenden artikelen • Koran • Markten • Gebedstijden', search:'Zoek artikelen...', articles:'Artikelen', income:'Online inkomen', games:'Directe spellen', love:'Liefdestest', countdown:'Ramadan aftellen', markets:'Live markten', quran:'Heilige Koran', hadith:'500 Hadiths', prayer:'Gebedstijden', about:'Over / Contact', heroTitle:'Afaq Encyclopedie: Artikelen, Koran & Markten', prayerTitle:'Live gebedstijden wereldwijd', prayerSub:'Typ een stad of land voor directe gebedstijden.', next:'Volgend gebed', searchBtn:'Toon', myLoc:'Mijn locatie'}},
    {code:'pl', flag:'🇵🇱', name:'Polski', dir:'ltr', t:{brand:'Encyklopedia Afaq', sub:'Tysiące artykułów • Koran • Rynki • Modlitwa', search:'Szukaj artykułów...', articles:'Artykuły i historie', income:'Zarabianie online', games:'Gry natychmiastowe', love:'Test miłości', countdown:'Do Ramadanu', markets:'Kursy rynkowe', quran:'Koran', hadith:'500 Hadisów', prayer:'Godziny modlitwy', about:'O nas / Kontakt', heroTitle:'Encyklopedia Afaq: Artykuły, Koran i Rynki', prayerTitle:'Godziny modlitwy na żywo', prayerSub:'Wpisz dowolne miasto na świecie.', next:'Następna modlitwa', searchBtn:'Pokaż', myLoc:'Lokalizacja'}},
    {code:'uk', flag:'🇺🇦', name:'Українська', dir:'ltr', t:{brand:'Енциклопедія Афак', sub:'Тисячі статей • Коран • Ринки • Час намазу', search:'Пошук статей...', articles:'Статті та історії', income:'Заробіток онлайн', games:'Ігри онлайн', love:'Сумісність', countdown:'До Рамадану', markets:'Курси валют', quran:'Коран', hadith:'500 хадисів', prayer:'Час намазу', about:'Про нас / Контакти', heroTitle:'Енциклопедія Афак: Статті, Коран і курси', prayerTitle:'Час намазу по всьому світу', prayerSub:'Введіть будь-яке місто світу.', next:'Наступний намаз', searchBtn:'Показати', myLoc:'Моє місце'}},
    {code:'sv', flag:'🇸🇪', name:'Svenska', dir:'ltr', t:{brand:'Afaq Uppslagsverk', sub:'Tusentals artiklar • Koranen • Marknader • Bönetider', search:'Sök artiklar...', articles:'Artiklar', income:'Inkomst online', games:'Spel', love:'Kärlekstest', countdown:'Ramadan', markets:'Marknader', quran:'Koranen', hadith:'500 Hadither', prayer:'Bönetider', about:'Om / Kontakt', heroTitle:'Afaq Uppslagsverk: Artiklar, Koranen & Marknader', prayerTitle:'Live bönetider i världen', prayerSub:'Skriv en stad eller land för omedelbara tider.', next:'Nästa bön', searchBtn:'Visa', myLoc:'Min plats'}},
    {code:'ro', flag:'🇷🇴', name:'Română', dir:'ltr', t:{brand:'Enciclopedia Afaq', sub:'Mii de articole • Coran • Piețe • Rugăciune', search:'Caută articole...', articles:'Articole', income:'Venit online', games:'Jocuri', love:'Compatibilitate', countdown:'Ramadan', markets:'Piețe live', quran:'Coran', hadith:'500 Hadithuri', prayer:'Ore de rugăciune', about:'Despre / Contact', heroTitle:'Enciclopedia Afaq: Articole, Coran și Piețe', prayerTitle:'Ore de rugăciune live', prayerSub:'Introdu orice oraș din lume.', next:'Următoarea rugăciune', searchBtn:'Afișează', myLoc:'Locația mea'}},
    {code:'el', flag:'🇬🇷', name:'Ελληνικά', dir:'ltr', t:{brand:'Εγκυκλοπαίδεια Afaq', sub:'Χιλιάδες άρθρα • Κοράνι • Αγορές • Προσευχή', search:'Αναζήτηση άρθρων...', articles:'Άρθρα & Ιστορίες', income:'Έσοδα online', games:'Παιχνίδια', love:'Τεστ αγάπης', countdown:'Ραμαζάνι', markets:'Αγορές', quran:'Κοράνι', hadith:'500 Χαντίθ', prayer:'Ώρες προσευχής', about:'Σχετικά / Επικοινωνία', heroTitle:'Εγκυκλοπαίδεια Afaq: Άρθρα, Κοράνι & Αγορές', prayerTitle:'Ζωντανές ώρες προσευχής', prayerSub:'Πληκτρολογήστε οποιαδήποτε πόλη.', next:'Επόμενη προσευχή', searchBtn:'Εμφάνιση', myLoc:'Τοποθεσία'}},
    {code:'bn', flag:'🇧🇩', name:'বাংলা', dir:'ltr', t:{brand:'আফাক বিশ্বকোষ', sub:'হাজারো নিবন্ধ • কুরআন • বাজার • নামাজের সময়', search:'নিবন্ধ খুঁজুন...', articles:'নিবন্ধ ও গল্প', income:'অনলাইন আয়', games:'তাৎক্ষণিক গেম', love:'ভালোবাসা মিল', countdown:'রমজান কাউন্টডাউন', markets:'লাইভ বাজার', quran:'পবিত্র কুরআন', hadith:'৫০০ হাদিস', prayer:'নামাজের সময়', about:'পরিচিতি / যোগাযোগ', heroTitle:'আফাক বিশ্বকোষ: নিবন্ধ, কুরআন ও বাজারদর', prayerTitle:'বিশ্বব্যাপী নামাজের সময়', prayerSub:'যেকোনো শহর বা দেশের নাম লিখুন।', next:'পরবর্তী নামাজ', searchBtn:'দেখুন', myLoc:'আমার অবস্থান'}}
  ];

  let currentLang = (() => { try { return localStorage.getItem('afaq_lang') || 'ar'; } catch (e) { return 'ar'; } })();

  function renderLangList(filter = '') {
    const box = el('langList');
    if (!box) return;
    const q = filter.trim().toLowerCase();
    const list = LANGUAGES.filter(l => !q || l.name.toLowerCase().includes(q) || l.code.includes(q));
    box.innerHTML = list.map(l => `
      <button type="button" data-lang="${l.code}" class="w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition ${l.code === currentLang ? 'bg-[#0f4c5c] text-white' : 'hover:bg-[#f4efe4] dark:hover:bg-slate-800 text-[#1c282e] dark:text-slate-100'}">
        <span class="flex items-center gap-2"><span class="text-base">${l.flag}</span><span>${l.name}</span></span>
        <span class="opacity-65 uppercase text-[10px]">${l.code}</span>
      </button>
    `).join('');
    box.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
        el('langMenu').classList.add('hidden'); el('langMenu').style.display = 'none';
      });
    });
  }

  function applyLanguage(code) {
    const L = LANGUAGES.find(x => x.code === code) || LANGUAGES[0];
    currentLang = L.code;
    try { localStorage.setItem('afaq_lang', L.code); } catch (e) {}
    document.documentElement.lang = L.code;
    document.documentElement.dir = L.dir;
    if (el('langCurrentCode')) el('langCurrentCode').textContent = L.code.toUpperCase();
    const t = L.t;

    // Header brand & search
    const brandSpan = el('brandTitleText') || el('brandHomeBtn')?.querySelector('div div:first-child');
    if (brandSpan) brandSpan.textContent = t.brand;
    const subSpan = el('brandSubText') || el('brandHomeBtn')?.querySelector('div div:nth-child(2)');
    if (subSpan) subSpan.textContent = t.sub;
    if (el('searchInputDesktop')) el('searchInputDesktop').placeholder = t.search;
    if (el('searchInputMobile')) el('searchInputMobile').placeholder = t.search;

    // Hero title
    const h1 = document.querySelector('#homeHero h1');
    if (h1) h1.textContent = t.heroTitle;

    // Extra UI translations across all 24 languages (anime, books, rewards, weather, 4 utility tiles)
    const EXTRA_T = {
      ar: { anime:'عالم الأنمي', books:'مكتبة الكتب (100)', rewards:'ركن المكافآت والمهام', rewardsBadge:'قريباً', wx:'الطقس المباشر', wxSub:'درجات الحرارة وتوقعات 7 أيام لكل دول العالم', wxLive:'مباشر', tools:'الأدوات الذكية', quiz:'اختبر ثقافتك', azkar:'الأذكار والتسبيح', qr:'صانع QR' , saved:"المحفوظة", sub:"اشترك", ai:"ذكاء اصطناعي", vis:"دول زرتها", vtag:"يومياتي" },
      en: { anime:'Anime Stories', books:'Book Library (100)', rewards:'Rewards & Tasks', rewardsBadge:'Soon', wx:'Live Weather', wxSub:'Temperature & 7-day forecast worldwide', wxLive:'LIVE', tools:'Smart Tools', quiz:'Daily Quiz', azkar:'Azkar & Tasbih', qr:'QR Maker' , saved:"Saved", sub:"Subscribe", ai:"AI Assistant", vis:"Countries I Visited", vtag:"My Diary" },
      tr: { anime:'Anime Hikâyeleri', books:'Kitap Kütüphanesi (100)', rewards:'Ödüller ve Görevler', rewardsBadge:'Yakında', wx:'Canlı Hava Durumu', wxSub:'Tüm dünya için 7 günlük hava tahmini', wxLive:'CANLI', tools:'Akıllı Araçlar', quiz:'Bilgi Yarışması', azkar:'Zikir & Tesbih', qr:'QR Oluştur' , saved:"Kaydedilenler", sub:"Abone Ol", ai:"Yapay Zekâ", vis:"Gezdiğim Ülkeler", vtag:"Günlüğüm" },
      fr: { anime:'Histoires Anime', books:'Bibliothèque (100)', rewards:'Récompenses & Tâches', rewardsBadge:'Bientôt', wx:'Météo en direct', wxSub:'Prévisions mondiales sur 7 jours', wxLive:'LIVE', tools:'Outils malins', quiz:'Quiz du jour', azkar:'Adhkar & Tasbih', qr:'Créer QR' , saved:"Enregistrés", sub:"S'abonner", ai:"IA", vis:"Pays visités", vtag:"Mon journal" },
      es: { anime:'Historias Anime', books:'Biblioteca (100)', rewards:'Recompensas y Tareas', rewardsBadge:'Pronto', wx:'Clima en vivo', wxSub:'Pronóstico de 7 días para todo el mundo', wxLive:'VIVO', tools:'Herramientas', quiz:'Quiz Diario', azkar:'Adhkar y Tasbih', qr:'Crear QR' , saved:"Guardados", sub:"Suscribirse", ai:"IA", vis:"Países visitados", vtag:"Mi diario" },
      de: { anime:'Anime-Geschichten', books:'Bibliothek (100)', rewards:'Prämien & Aufgaben', rewardsBadge:'Bald', wx:'Live-Wetter', wxSub:'7-Tage-Prognose weltweit', wxLive:'LIVE', tools:'Smarte Tools', quiz:'Tagesquiz', azkar:'Dhikr & Tasbih', qr:'QR-Ersteller' , saved:"Gespeichert", sub:"Abonnieren", ai:"KI", vis:"Besuchte Länder", vtag:"Mein Tagebuch" },
      ru: { anime:'Аниме-истории', books:'Библиотека (100)', rewards:'Награды и задания', rewardsBadge:'Скоро', wx:'Погода онлайн', wxSub:'Прогноз на 7 дней по всему миру', wxLive:'LIVE', tools:'Умные инструменты', quiz:'Викторина', azkar:'Азкары и тасбих', qr:'QR-код' , saved:"Сохранённые", sub:"Подписка", ai:"ИИ", vis:"Страны", vtag:"Дневник" },
      it: { anime:'Storie Anime', books:'Biblioteca (100)', rewards:'Premi e Missioni', rewardsBadge:'Presto', wx:'Meteo in diretta', wxSub:'Previsioni 7 giorni nel mondo', wxLive:'LIVE', tools:'Strumenti', quiz:'Quiz del giorno', azkar:'Dhikr & Tasbih', qr:'Crea QR' , saved:"Salvati", sub:"Iscriviti", ai:"IA", vis:"Paesi visitati", vtag:"Diario" },
      pt: { anime:'Histórias Anime', books:'Biblioteca (100)', rewards:'Recompensas', rewardsBadge:'Em breve', wx:'Clima ao vivo', wxSub:'Previsão de 7 dias para o mundo', wxLive:'LIVE', tools:'Ferramentas', quiz:'Quiz Diário', azkar:'Adhkar & Tasbih', qr:'Criar QR' , saved:"Salvos", sub:"Inscrever", ai:"IA", vis:"Países visitados", vtag:"Meu diário" },
      zh: { anime:'动漫故事', books:'图书库 (100)', rewards:'奖励与任务', rewardsBadge:'即将推出', wx:'实时天气', wxSub:'全球7天天气预报', wxLive:'实时', tools:'实用工具', quiz:'每日问答', azkar:'记念与赞主', qr:'二维码生成' , saved:"已保存", sub:"订阅", ai:"AI 助手", vis:"我去过的国家", vtag:"我的日记" },
      ja: { anime:'アニメ物語', books:'電子図書館 (100)', rewards:'報酬とタスク', rewardsBadge:'近日公開', wx:'ライブ天気', wxSub:'世界の7日間天気予報', wxLive:'LIVE', tools:'便利ツール', quiz:'毎日クイズ', azkar:'ズィクル', qr:'QR作成' , saved:"保存済み", sub:"登録", ai:"AIアシスタント", vis:"訪れた国", vtag:"日記" },
      ko: { anime:'애니 스토리', books:'도서관 (100)', rewards:'보상 및 미션', rewardsBadge:'곧 공개', wx:'실시간 날씨', wxSub:'전 세계 7일 날씨 예보', wxLive:'LIVE', tools:'스마트 도구', quiz:'일일 퀴즈', azkar:'아즈카르', qr:'QR 생성기' , saved:"저장됨", sub:"구독", ai:"AI 도우미", vis:"방문한 나라", vtag:"일기" },
      hi: { anime:'एनीमे कहानियाँ', books:'पुस्तकालय (100)', rewards:'इनाम और कार्य', rewardsBadge:'जल्द आ रहा', wx:'लाइव मौसम', wxSub:'दुनिया भर के 7-दिन का पूर्वानुमान', wxLive:'LIVE', tools:'स्मार्ट टूल्स', quiz:'दैनिक क्विज़', azkar:'अज़कार व तस्बीह', qr:'QR बनाएं' , saved:"सहेजे गए", sub:"सदस्यता", ai:"AI सहायक", vis:"मेरी यात्राएँ", vtag:"डायरी" },
      ur: { anime:'اینیمی کہانیاں', books:'کتب خانہ (100)', rewards:'انعامات اور کام', rewardsBadge:'جلد آ رہا ہے', wx:'براہِ راست موسم', wxSub:'دنیا بھر کی 7 روزہ پیشگوئی', wxLive:'لائیو', tools:'اسمارٹ ٹولز', quiz:'روزانہ کوئز', azkar:'اذکار و تسبیح', qr:'QR بنائیں' , saved:"محفوظ", sub:"سبسکرائب", ai:"AI مددگار", vis:"میری سیاحت", vtag:"ڈائری" },
      fa: { anime:'داستان انیمه', books:'کتابخانه (100)', rewards:'جوایز و ماموریت', rewardsBadge:'به‌زودی', wx:'هواشناسی زنده', wxSub:'پیش‌بینی ۷ روزه سراسر جهان', wxLive:'زنده', tools:'ابزارهای هوشمند', quiz:'مسابقه روزانه', azkar:'اذکار و تسبیح', qr:'ساخت QR' , saved:"ذخیره‌شده", sub:"اشتراک", ai:"هوش مصنوعی", vis:"کشورهای دیده‌شده", vtag:"خاطرات من" },
      id: { anime:'Cerita Anime', books:'Perpustakaan (100)', rewards:'Hadiah & Tugas', rewardsBadge:'Segera', wx:'Cuaca Langsung', wxSub:'Prakiraan 7 hari seluruh dunia', wxLive:'LIVE', tools:'Alat Pintar', quiz:'Kuis Harian', azkar:'Dzikir & Tasbih', qr:'Buat QR' , saved:"Tersimpan", sub:"Langganan", ai:"AI", vis:"Negara Dikunjungi", vtag:"Catatan" },
      ms: { anime:'Cerita Anime', books:'Perpustakaan (100)', rewards:'Ganjaran & Tugas', rewardsBadge:'Akan Datang', wx:'Cuaca Langsung', wxSub:'Ramalan 7 hari seluruh dunia', wxLive:'LIVE', tools:'Alat Pintar', quiz:'Kuiz Harian', azkar:'Zikir & Tasbih', qr:'Cipta QR' , saved:"Disimpan", sub:"Langgan", ai:"AI", vis:"Negara Dilawati", vtag:"Diari" },
      nl: { anime:'Anime Verhalen', books:'Bibliotheek (100)', rewards:'Beloningen', rewardsBadge:'Binnenkort', wx:'Live Weer', wxSub:'7-daagse verwachting wereldwijd', wxLive:'LIVE', tools:'Slimme Tools', quiz:'Dagelijkse Quiz', azkar:'Adhkar & Tasbih', qr:'QR Maken' , saved:"Opgeslagen", sub:"Abonneren", ai:"AI", vis:"Bezochte landen", vtag:"Dagboek" },
      pl: { anime:'Historie Anime', books:'Biblioteka (100)', rewards:'Nagrody i Zadania', rewardsBadge:'Wkrótce', wx:'Pogoda na żywo', wxSub:'Prognoza 7-dniowa dla świata', wxLive:'LIVE', tools:'Narzędzia', quiz:'Quiz dnia', azkar:'Adhkar i Tasbih', qr:'Generator QR' , saved:"Zapisane", sub:"Subskrybuj", ai:"AI", vis:"Odwiedzone kraje", vtag:"Dziennik" },
      uk: { anime:'Аніме-історії', books:'Бібліотека (100)', rewards:'Нагороди і завдання', rewardsBadge:'Скоро', wx:'Погода онлайн', wxSub:'Прогноз на 7 днів по світу', wxLive:'LIVE', tools:'Інструменти', quiz:'Вікторина', azkar:'Азкари і тасбіх', qr:'QR-код' , saved:"Збережені", sub:"Підписка", ai:"ШІ", vis:"Відвідані країни", vtag:"Щоденник" },
      sv: { anime:'Anime-berättelser', books:'Bibliotek (100)', rewards:'Belöningar', rewardsBadge:'Snart', wx:'Live-väder', wxSub:'7-dagarsprognos världen över', wxLive:'LIVE', tools:'Smarta verktyg', quiz:'Dagens Quiz', azkar:'Adhkar & Tasbih', qr:'Skapa QR' , saved:"Sparade", sub:"Prenumerera", ai:"AI", vis:"Besökta länder", vtag:"Dagbok" },
      ro: { anime:'Povești Anime', books:'Bibliotecă (100)', rewards:'Recompense', rewardsBadge:'În curând', wx:'Vremea Live', wxSub:'Prognoză 7 zile în toată lumea', wxLive:'LIVE', tools:'Unelte Smart', quiz:'Quiz Zilnic', azkar:'Adhkar & Tasbih', qr:'Creează QR' , saved:"Salvate", sub:"Abonează-te", ai:"AI", vis:"Țări vizitate", vtag:"Jurnal" },
      el: { anime:'Ιστορίες Anime', books:'Βιβλιοθήκη (100)', rewards:'Ανταμοιβές', rewardsBadge:'Σύντομα', wx:'Ζωντανός Καιρός', wxSub:'Πρόγνωση 7 ημερών παγκοσμίως', wxLive:'LIVE', tools:'Έξυπνα Εργαλεία', quiz:'Κουίζ Ημέρας', azkar:'Αζκάρ & Τασμπίχ', qr:'Δημιουργία QR' , saved:"Αποθηκευμένα", sub:"Εγγραφή", ai:"AI", vis:"Χώρες που επισκέφτηκα", vtag:"Ημερολόγιο" },
      bn: { anime:'অ্যানিমে গল্প', books:'বইয়ের লাইব্রেরি (100)', rewards:'পুরস্কার ও কাজ', rewardsBadge:'শীঘ্রই', wx:'লাইভ আবহাওয়া', wxSub:'বিশ্বব্যাপী ৭ দিনের পূর্বাভাস', wxLive:'LIVE', tools:'স্মার্ট টুলস', quiz:'দৈনিক কুইজ', azkar:'যিকির ও তাসবীহ', qr:'QR তৈরি' , saved:"সংরক্ষিত", sub:"সাবস্ক্রাইব", ai:"AI সহায়ক", vis:"ভ্রমণ করা দেশ", vtag:"ডায়েরি" }
    };
    const ex = EXTRA_T[L.code] || EXTRA_T.en;

    // Mode tabs (ALL 12 including anime & books!)
    const modeMap = {
      articles: t.articles, games: t.games, love: t.love, countdown: t.countdown,
      markets: t.markets, quran: t.quran, hadith: t.hadith, prayer: t.prayer, about: t.about,
      anime: ex.anime, books: ex.books
    };
    document.querySelectorAll('#mainModeTabs .mode-tab').forEach(btn => {
      const spans = btn.querySelectorAll('span');
      const sp = spans.length ? spans[spans.length - 1] : null;
      if (sp && modeMap[btn.dataset.mode]) sp.textContent = modeMap[btn.dataset.mode];
    });
    // Rewards corner button + Weather rectangle + 4 square utility buttons
    const rewSp = document.querySelector('#rewardsCornerBtn > span:nth-child(2)');
    if (rewSp) rewSp.textContent = ex.rewards;
    const rewBadge = document.querySelector('#rewardsCornerBtn > span:nth-child(3)');
    if (rewBadge) rewBadge.textContent = ex.rewardsBadge;
    const savedSp = document.querySelector('#openSavedBtn > span:first-of-type');
    if (savedSp && ex.saved) savedSp.textContent = ex.saved;
    const subSp = document.querySelector('#openSubscribeBtn > span');
    if (subSp && ex.sub) subSp.textContent = ex.sub;
    const aiSp = document.querySelector('#aiToggleBtn > span');
    if (aiSp && ex.ai) aiSp.textContent = ex.ai;
    const visSp = document.querySelector('#visitedCountriesBtn > span:nth-child(2)');
    if (visSp && ex.vis) visSp.textContent = ex.vis;
    const visTag = document.querySelector('#visitedCountriesBtn > span:nth-child(3)');
    if (visTag && ex.vtag) visTag.textContent = ex.vtag;
    // Live TV + Bottom Nav + Ticker badge multi-language translation
    const TV_BN_T = {
      ar: { tv:'قنوات التلفزيون المباشرة', live:'مباشر', tvSub:'18 دولة عربية وعالمية + القنوات الرياضية المفتوحة', home:'الرئيسية', search:'بحث', saved:'المحفوظات', about:'من نحن', badge:'جديد' },
      en: { tv:'Live TV Channels', live:'LIVE', tvSub:'18 Arab & World Countries + Free Sports Channels', home:'Home', search:'Search', saved:'Saved', about:'About', badge:'NEW' },
      tr: { tv:'Canlı TV Kanalları', live:'CANLI', tvSub:'18 Ülke + Ücretsiz Spor Kanalları', home:'Ana Sayfa', search:'Ara', saved:'Kaydedilenler', about:'Hakkımızda', badge:'YENİ' },
      fr: { tv:'Chaînes TV en direct', live:'DIRECT', tvSub:'18 pays + chaînes sportives gratuites', home:'Accueil', search:'Rechercher', saved:'Enregistrés', about:'À propos', badge:'NOUVEAU' },
      es: { tv:'Canales de TV en vivo', live:'EN VIVO', tvSub:'18 países + canales deportivos gratis', home:'Inicio', search:'Buscar', saved:'Guardados', about:'Acerca de', badge:'NUEVO' },
      de: { tv:'Live-TV-Sender', live:'LIVE', tvSub:'18 Länder + kostenlose Sportsender', home:'Start', search:'Suche', saved:'Gespeichert', about:'Über uns', badge:'NEU' },
      ru: { tv:'Прямой эфир ТВ', live:'ЭФИР', tvSub:'18 стран + бесплатные спортканалы', home:'Главная', search:'Поиск', saved:'Сохранённые', about:'О нас', badge:'НОВОЕ' },
      it: { tv:'Canali TV in diretta', live:'LIVE', tvSub:'18 paesi + canali sportivi gratuiti', home:'Home', search:'Cerca', saved:'Salvati', about:'Info', badge:'NUOVO' },
      pt: { tv:'Canais de TV ao vivo', live:'AO VIVO', tvSub:'18 países + canais esportivos grátis', home:'Início', search:'Buscar', saved:'Salvos', about:'Sobre', badge:'NOVO' },
      fa: { tv:'شبکه‌های تلویزیونی زنده', live:'زنده', tvSub:'۱۸ کشور + شبکه‌های ورزشی رایگان', home:'خانه', search:'جستجو', saved:'ذخیره‌شده', about:'درباره ما', badge:'جدید' },
      ur: { tv:'لائیو ٹی وی چینلز', live:'لائیو', tvSub:'18 ممالک + مفت اسپورٹس چینلز', home:'ہوم', search:'تلاش', saved:'محفوظ', about:'ہمارے بارے میں', badge:'نیا' },
      id: { tv:'Saluran TV Langsung', live:'LIVE', tvSub:'18 Negara + Saluran Olahraga Gratis', home:'Beranda', search:'Cari', saved:'Tersimpan', about:'Tentang', badge:'BARU' },
      ms: { tv:'Saluran TV Langsung', live:'LIVE', tvSub:'18 Negara + Saluran Sukan Percuma', home:'Utama', search:'Cari', saved:'Disimpan', about:'Tentang', badge:'BARU' },
      zh: { tv:'电视直播频道', live:'直播', tvSub:'18个国家 + 免费体育频道', home:'首页', search:'搜索', saved:'收藏', about:'关于', badge:'新' },
      ja: { tv:'ライブTVチャンネル', live:'LIVE', tvSub:'18か国 + 無料スポーツチャンネル', home:'ホーム', search:'検索', saved:'保存済み', about:'概要', badge:'新着' },
      ko: { tv:'실시간 TV 채널', live:'LIVE', tvSub:'18개국 + 무료 스포츠 채널', home:'홈', search:'검색', saved:'저장됨', about:'소개', badge:'NEW' },
      hi: { tv:'लाइव टीवी चैनल', live:'लाइव', tvSub:'18 देश + मुफ्त खेल चैनल', home:'होम', search:'खोजें', saved:'सहेजे गए', about:'परिचय', badge:'नया' },
      nl: { tv:'Live tv-zenders', live:'LIVE', tvSub:'18 landen + gratis sportzenders', home:'Home', search:'Zoeken', saved:'Opgeslagen', about:'Over', badge:'NIEUW' },
      pl: { tv:'Kanały TV na żywo', live:'NA ŻYWO', tvSub:'18 krajów + darmowe kanały sportowe', home:'Start', search:'Szukaj', saved:'Zapisane', about:'O nas', badge:'NOWE' },
      uk: { tv:'Прямий ефір ТБ', live:'ЕФІР', tvSub:'18 країн + безкоштовні спортканали', home:'Головна', search:'Пошук', saved:'Збережені', about:'Про нас', badge:'НОВЕ' },
      sv: { tv:'Live-TV-kanaler', live:'LIVE', tvSub:'18 länder + gratis sportkanaler', home:'Hem', search:'Sök', saved:'Sparade', about:'Om oss', badge:'NY' },
      ro: { tv:'Canale TV live', live:'LIVE', tvSub:'18 țări + canale sport gratuite', home:'Acasă', search:'Caută', saved:'Salvate', about:'Despre', badge:'NOU' },
      el: { tv:'Ζωντανά κανάλια TV', live:'LIVE', tvSub:'18 χώρες + δωρεάν αθλητικά κανάλια', home:'Αρχική', search:'Αναζήτηση', saved:'Αποθηκευμένα', about:'Σχετικά', badge:'ΝΕΟ' },
      bn: { tv:'লাইভ টিভি চ্যানেল', live:'লাইভ', tvSub:'১৮টি দেশ + ফ্রি স্পোর্টস চ্যানেল', home:'হোম', search:'খুঁজুন', saved:'সংরক্ষিত', about:'আমাদের সম্পর্কে', badge:'নতুন' },
    };
    const tvT = TV_BN_T[L.code] || TV_BN_T.en;
    const setT = (id, val) => { const n = document.getElementById(id); if (n && val) n.textContent = val; };
    setT('liveTvTitleText', tvT.tv);
    setT('liveTvBadgeText', tvT.live);
    setT('liveTvSubText', tvT.tvSub);
    const NEWS_T = {
      ar: { t:'الأخبار العاجلة المباشرة', b:'مباشر', s:'عاجل • عربية وعالمية • رياضة • تقنية • اقتصاد — تحديث تلقائي' },
      en: { t:'Live Breaking News', b:'LIVE', s:'Breaking • World • Sports • Tech • Economy — Auto Updated' },
      tr: { t:'Canlı Son Dakika Haberleri', b:'CANLI', s:'Son Dakika • Dünya • Spor • Teknoloji • Ekonomi' },
      fr: { t:'Actualités en direct', b:'DIRECT', s:'Flash • Monde • Sport • Tech • Économie' },
      es: { t:'Noticias en vivo', b:'EN VIVO', s:'Última hora • Mundo • Deportes • Tech • Economía' },
      de: { t:'Live-Nachrichten', b:'LIVE', s:'Eilmeldungen • Welt • Sport • Tech • Wirtschaft' },
      ru: { t:'Новости онлайн', b:'ЭФИР', s:'Срочно • Мир • Спорт • Технологии • Экономика' },
      fa: { t:'اخبار فوری زنده', b:'زنده', s:'فوری • جهان • ورزش • فناوری • اقتصاد' },
      ur: { t:'لائیو بریکنگ نیوز', b:'لائیو', s:'تازہ ترین • دنیا • کھیل • ٹیکنالوجی • معیشت' },
    };
    const nt = NEWS_T[L.code] || NEWS_T.en;
    setT('liveNewsTitleText', nt.t);
    setT('liveNewsBadgeText', nt.b);
    setT('liveNewsSubText', nt.s);
    if (typeof window.refreshNewsForLang === 'function') window.refreshNewsForLang();

    const setBnLbl = (btnId, val) => { const sp = document.querySelector('#' + btnId + ' > span:last-of-type'); if (sp && val) sp.textContent = val; };
    setBnLbl('bnHomeBtn', tvT.home);
    setBnLbl('bnSearchBtn', tvT.search);
    setBnLbl('bnSavedBtn', tvT.saved);
    setBnLbl('bnAboutBtn', tvT.about);

    const wxTitle = document.querySelector('#bentoWeatherBtn > span:last-child');
    if (wxTitle) wxTitle.textContent = ex.wx;
    const wxSub = document.querySelector('#bentoWeatherBtn .min-w-0 div:nth-child(2)');
    if (wxSub) wxSub.textContent = ex.wxSub;
    const wxBadge = document.querySelector('#bentoWeatherBtn > span');
    if (wxBadge) wxBadge.textContent = ex.wxLive;
    const uMap = { bentoToolsBtn: ex.tools, bentoQuizBtn: ex.quiz, bentoAzkarBtn: ex.azkar, bentoQrBtn: ex.qr };
    Object.keys(uMap).forEach(id => {
      const s = document.querySelector(`#${id} > span:last-child`);
      if (s) s.textContent = uMap[id];
    });
    const incSpans = el('quickIncomeTab')?.querySelectorAll('span');
    const incSpan = incSpans && incSpans.length ? incSpans[incSpans.length - 1] : null;
    if (incSpan) incSpan.textContent = t.income;

    // Prayer labels
    if (el('prayerTitle')) el('prayerTitle').textContent = t.prayerTitle;
    if (el('prayerSubtitle')) el('prayerSubtitle').textContent = t.prayerSub;
    if (el('prayerNextLabel')) el('prayerNextLabel').textContent = t.next;
    if (el('prayerSearchBtnTxt')) el('prayerSearchBtnTxt').textContent = t.searchBtn;
    if (el('prayerGpsBtnTxt')) el('prayerGpsBtnTxt').textContent = t.myLoc;

    renderLangList(el('langSearchInput')?.value || '');
  }

  if (el('langToggleBtn')) el('langToggleBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = el('langMenu');
    if (!menu) return;
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      menu.style.display = 'flex';
      // Smart edge positioning so it never clips off-screen on desktop or mobile
      const rect = el('langToggleBtn').getBoundingClientRect();
      if (rect.left < 270) {
        menu.style.left = '0px';
        menu.style.right = 'auto';
      } else {
        menu.style.right = '0px';
        menu.style.left = 'auto';
      }
      renderLangList(el('langSearchInput')?.value || '');
      if (window.lucide) lucide.createIcons();
    } else {
      menu.classList.add('hidden');
      menu.style.display = 'none';
    }
  });
  if (el('langSearchInput')) el('langSearchInput').addEventListener('input', (e) => renderLangList(e.target.value));
  document.addEventListener('click', (e) => {
    const wrap = el('langSwitcherWrap');
    if (wrap && !wrap.contains(e.target)) if (el('langMenu')) { el('langMenu').classList.add('hidden'); el('langMenu').style.display = 'none'; }
  });
  if (currentLang !== 'ar') applyLanguage(currentLang);
  else renderLangList('');

  // ================= LIVE WORLDWIDE PRAYER TIMES =================
  const QUICK_CITIES = [
    {label:'قونيا', name:'Konya', country:'Turkey', method:13},
    {label:'إسطنبول', name:'Istanbul', country:'Turkey', method:13},
    {label:'دمشق', name:'Damascus', country:'Syria', method:3},
    {label:'حلب', name:'Aleppo', country:'Syria', method:3},
    {label:'الرياض', name:'Riyadh', country:'Saudi Arabia', method:4},
    {label:'مكة', name:'Makkah', country:'Saudi Arabia', method:4},
    {label:'القاهرة', name:'Cairo', country:'Egypt', method:5},
    {label:'دبي', name:'Dubai', country:'UAE', method:4},
    {label:'بغداد', name:'Baghdad', country:'Iraq', method:3},
    {label:'عمّان', name:'Amman', country:'Jordan', method:3},
    {label:'القدس', name:'Jerusalem', country:'Palestine', method:3},
    {label:'بيروت', name:'Beirut', country:'Lebanon', method:3},
    {label:'الدار البيضاء', name:'Casablanca', country:'Morocco', method:3},
    {label:'الجزائر', name:'Algiers', country:'Algeria', method:3},
    {label:'تونس', name:'Tunis', country:'Tunisia', method:3},
    {label:'لندن', name:'London', country:'UK', method:3},
    {label:'برلين', name:'Berlin', country:'Germany', method:3},
    {label:'موسكو', name:'Moscow', country:'Russia', method:14},
    {label:'نيويورك', name:'New York', country:'USA', method:2}
  ];

  const PRAYER_NAMES_AR = [
    {key:'Fajr', ar:'الفجر', icon:'sunrise'},
    {key:'Sunrise', ar:'الشروق', icon:'sun'},
    {key:'Dhuhr', ar:'الظهر', icon:'sun-medium'},
    {key:'Asr', ar:'العصر', icon:'cloud-sun'},
    {key:'Maghrib', ar:'المغرب', icon:'sunset'},
    {key:'Isha', ar:'العشاء', icon:'moon'}
  ];

  const PRAYER_STATE = {
    initialized: false,
    city: 'قونيا، تركيا',
    lat: 37.8746,
    lon: 32.4932,
    tz: 'Europe/Istanbul',
    method: 13,
    timings: {Fajr:'06:24', Sunrise:'07:53', Dhuhr:'12:51', Asr:'15:24', Maghrib:'17:44', Isha:'19:08'},
    hijri: '',
    gregorian: '',
    timer: null
  };

  function renderQuickCities() {
    const box = el('prayerQuickCities');
    if (!box || box.children.length > 0) return;
    box.innerHTML = QUICK_CITIES.map((c, idx) => `
      <button type="button" data-qcity="${idx}" class="shrink-0 px-3 py-1.5 rounded-xl bg-[#f4efe4] dark:bg-[#0e1b20] hover:bg-[#0f4c5c] hover:text-white border border-[#e4dacb] dark:border-slate-700 text-xs font-bold transition">${c.label}</button>
    `).join('');
    box.querySelectorAll('[data-qcity]').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = QUICK_CITIES[Number(btn.dataset.qcity)];
        if (!c) return;
        PRAYER_STATE.method = c.method;
        if (el('prayerMethodSelect')) el('prayerMethodSelect').value = String(c.method);
        el('prayerCityInput').value = c.label;
        searchAndLoadPrayer(c.name + ', ' + c.country, c.label);
      });
    });
  }

  function cleanTimeStr(s) {
    return String(s || '00:00').split(' ')[0].trim();
  }

  function parseHM(s) {
    const [h, m] = cleanTimeStr(s).split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  }

  function getCityNowParts(tz) {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz || undefined,
        hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
      });
      const parts = fmt.format(new Date()).split(':').map(Number);
      return { h: parts[0] % 24, m: parts[1] || 0, s: parts[2] || 0 };
    } catch (e) {
      const d = new Date();
      return { h: d.getHours(), m: d.getMinutes(), s: d.getSeconds() };
    }
  }

  function updatePrayerCardsAndCountdown() {
    const grid = el('prayerTimesGrid');
    if (!grid) return;
    const now = getCityNowParts(PRAYER_STATE.tz);
    const nowSec = now.h * 3600 + now.m * 60 + now.s;
    const pad = n => String(n).padStart(2, '0');
    if (el('prayerLocalClock')) el('prayerLocalClock').textContent = `الوقت المحلي: ${pad(now.h)}:${pad(now.m)}:${pad(now.s)}`;

    const prayerOrder = PRAYER_NAMES_AR.filter(p => p.key !== 'Sunrise');
    let nextP = null;
    let diffSec = 0;
    for (const p of prayerOrder) {
      const ps = parseHM(PRAYER_STATE.timings[p.key]) * 60;
      if (ps > nowSec) {
        nextP = p;
        diffSec = ps - nowSec;
        break;
      }
    }
    if (!nextP) {
      nextP = prayerOrder[0];
      diffSec = (24 * 3600 - nowSec) + parseHM(PRAYER_STATE.timings[nextP.key]) * 60;
    }

    if (el('prayerNextName')) el('prayerNextName').textContent = nextP.ar + ' • ' + cleanTimeStr(PRAYER_STATE.timings[nextP.key]);
    const dh = Math.floor(diffSec / 3600), dm = Math.floor((diffSec % 3600) / 60), ds = diffSec % 60;
    if (el('prayerCountdown')) el('prayerCountdown').textContent = `${pad(dh)}:${pad(dm)}:${pad(ds)}`;

    grid.innerHTML = PRAYER_NAMES_AR.map(p => {
      const isNext = nextP && p.key === nextP.key;
      return `
        <div class="p-4 rounded-2xl border text-center transition ${isNext ? 'bg-gradient-to-b from-[#0f4c5c] to-[#0b3a47] text-white border-[#c8963e] shadow-lg scale-[1.03]' : 'bg-white dark:bg-[#132329] border-[#e8dfd1] dark:border-slate-800'}">
          <div class="w-9 h-9 mx-auto mb-2 rounded-xl flex items-center justify-center ${isNext ? 'bg-[#c8963e]/25 text-[#f7dca0]' : 'bg-[#f4efe4] dark:bg-[#0f1d22] text-[#0f4c5c] dark:text-[#e3b868]'}">
            <i data-lucide="${p.icon}" class="w-4 h-4"></i>
          </div>
          <div class="text-xs font-bold ${isNext ? 'text-[#f7dca0]' : 'text-slate-500 dark:text-slate-400'}">${p.ar}</div>
          <div class="text-xl font-extrabold font-mono mt-1">${cleanTimeStr(PRAYER_STATE.timings[p.key])}</div>
          ${isNext ? '<div class="mt-1.5 text-[10px] font-bold bg-[#c8963e] text-white rounded-full px-2 py-0.5 inline-block">القادمة</div>' : ''}
        </div>`;
    }).join('');
    if (window.lucide) lucide.createIcons();
  }

  async function fetchPrayerByCoords(lat, lon, displayLabel, tzHint) {
    if (el('prayerStatus')) el('prayerStatus').textContent = 'جاري جلب الأوقات الحية...';
    PRAYER_STATE.lat = lat;
    PRAYER_STATE.lon = lon;
    PRAYER_STATE.city = displayLabel;
    if (tzHint) PRAYER_STATE.tz = tzHint;
    if (el('prayerCityLabel')) el('prayerCityLabel').textContent = displayLabel;
    const method = Number(el('prayerMethodSelect')?.value || PRAYER_STATE.method || 3);
    PRAYER_STATE.method = method;

    try {
      const ts = Math.floor(Date.now() / 1000);
      const url = `https://api.aladhan.com/v1/timings/${ts}?latitude=${lat}&longitude=${lon}&method=${method}`;
      const res = await fetch(url);
      if (res.ok) {
        const j = await res.json();
        if (j && j.data && j.data.timings) {
          PRAYER_STATE.timings = j.data.timings;
          if (j.data.meta && j.data.meta.timezone) PRAYER_STATE.tz = j.data.meta.timezone;
          if (j.data.date) {
            const hj = j.data.date.hijri;
            const gr = j.data.date.gregorian;
            PRAYER_STATE.hijri = hj ? `${hj.day} ${hj.month.ar} ${hj.year} هـ` : '';
            PRAYER_STATE.gregorian = gr ? `${gr.date}` : '';
            if (el('prayerDatesLabel')) el('prayerDatesLabel').textContent = `${PRAYER_STATE.hijri} • ${PRAYER_STATE.gregorian}`;
          }
          if (el('prayerStatus')) el('prayerStatus').textContent = 'مباشر الآن ✓ (' + PRAYER_STATE.tz + ')';
          try { localStorage.setItem('afaq_prayer_last', JSON.stringify({city:displayLabel, lat, lon, tz:PRAYER_STATE.tz, method, timings:PRAYER_STATE.timings, hijri:PRAYER_STATE.hijri, gregorian:PRAYER_STATE.gregorian})); } catch (e) {}
          updatePrayerCardsAndCountdown();
          return;
        }
      }
    } catch (e) {}
    if (el('prayerStatus')) el('prayerStatus').textContent = 'تعذّر الاتصال المباشر — عرض آخر أوقات محفوظة';
    updatePrayerCardsAndCountdown();
  }

  async function searchAndLoadPrayer(query, labelOverride) {
    const q = (query || '').trim();
    if (!q) return;
    if (el('prayerStatus')) el('prayerStatus').textContent = 'جاري البحث عن المنطقة...';
    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=ar`;
      const gr = await fetch(geoUrl);
      if (gr.ok) {
        const gd = await gr.json();
        if (gd && gd.results && gd.results.length > 0) {
          const r = gd.results[0];
          const lbl = labelOverride || [r.name, r.admin1, r.country].filter(Boolean).join('، ');
          await fetchPrayerByCoords(r.latitude, r.longitude, lbl, r.timezone);
          return;
        }
      }
    } catch (e) {}
    if (el('prayerStatus')) el('prayerStatus').textContent = 'لم يتم العثور على المدينة، جرّب كتابة الاسم بالإنجليزية.';
  }

  let suggestTimer = null;
  if (el('prayerCityInput')) {
    el('prayerCityInput').addEventListener('input', (e) => {
      const q = e.target.value.trim();
      clearTimeout(suggestTimer);
      const box = el('prayerSuggestions');
      if (q.length < 2) { box.classList.add('hidden'); return; }
      suggestTimer = setTimeout(async () => {
        try {
          const gr = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=ar`);
          if (gr.ok) {
            const gd = await gr.json();
            const rows = gd.results || [];
            if (rows.length === 0) { box.classList.add('hidden'); return; }
            box.innerHTML = rows.map((r, i) => `
              <button type="button" data-sug="${i}" class="w-full text-right px-4 py-2.5 text-xs font-bold hover:bg-[#f4efe4] dark:hover:bg-slate-800 border-b border-[#f0e9dd] dark:border-slate-800 last:border-0 flex items-center justify-between">
                <span>${[r.name, r.admin1, r.country].filter(Boolean).join('، ')}</span>
                <span class="text-[10px] text-slate-400">${r.timezone || ''}</span>
              </button>`).join('');
            box.classList.remove('hidden');
            box.querySelectorAll('[data-sug]').forEach(btn => {
              btn.addEventListener('click', () => {
                const r = rows[Number(btn.dataset.sug)];
                const lbl = [r.name, r.admin1, r.country].filter(Boolean).join('، ');
                el('prayerCityInput').value = lbl;
                box.classList.add('hidden');
                fetchPrayerByCoords(r.latitude, r.longitude, lbl, r.timezone);
              });
            });
          }
        } catch (err) {}
      }, 280);
    });
    el('prayerCityInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        el('prayerSuggestions')?.classList.add('hidden');
        searchAndLoadPrayer(el('prayerCityInput').value);
      }
    });
  }

  if (el('prayerSearchBtn')) el('prayerSearchBtn').addEventListener('click', () => {
    el('prayerSuggestions')?.classList.add('hidden');
    searchAndLoadPrayer(el('prayerCityInput').value);
  });
  if (el('prayerRefreshBtn')) el('prayerRefreshBtn').addEventListener('click', () => fetchPrayerByCoords(PRAYER_STATE.lat, PRAYER_STATE.lon, PRAYER_STATE.city, PRAYER_STATE.tz));
  if (el('prayerMethodSelect')) el('prayerMethodSelect').addEventListener('change', () => fetchPrayerByCoords(PRAYER_STATE.lat, PRAYER_STATE.lon, PRAYER_STATE.city, PRAYER_STATE.tz));
  if (el('prayerGpsBtn')) el('prayerGpsBtn').addEventListener('click', () => {
    if (!navigator.geolocation) {
      if (el('prayerStatus')) el('prayerStatus').textContent = 'المتصفح لا يدعم تحديد الموقع تلقائياً.';
      return;
    }
    if (el('prayerStatus')) el('prayerStatus').textContent = 'جاري تحديد موقعك...';
    navigator.geolocation.getCurrentPosition(
      pos => fetchPrayerByCoords(pos.coords.latitude, pos.coords.longitude, 'موقعي الحالي (GPS)', Intl.DateTimeFormat().resolvedOptions().timeZone),
      () => { if (el('prayerStatus')) el('prayerStatus').textContent = 'تعذّر الوصول إلى الموقع، اكتب اسم مدينتك يدوياً.'; },
      { timeout: 8000 }
    );
  });
  if (el('prayerLikeCityBtn')) el('prayerLikeCityBtn').addEventListener('click', (e) => {
    toggleLikeWithBurst(15001, e, el('prayerLikeCityBtn'));
    el('prayerLikeCityBtn').textContent = state.likedIds.includes(15001) ? '❤️' : '🤍';
  });

  function initPrayerSection() {
    renderQuickCities();
    if (!PRAYER_STATE.initialized) {
      PRAYER_STATE.initialized = true;
      try {
        const saved = JSON.parse(localStorage.getItem('afaq_prayer_last') || 'null');
        if (saved && saved.timings) {
          Object.assign(PRAYER_STATE, saved);
          if (el('prayerCityLabel')) el('prayerCityLabel').textContent = saved.city;
          if (el('prayerDatesLabel')) el('prayerDatesLabel').textContent = `${saved.hijri || ''} • ${saved.gregorian || ''}`;
          if (el('prayerMethodSelect')) el('prayerMethodSelect').value = String(saved.method || 13);
        }
      } catch (e) {}
      fetchPrayerByCoords(PRAYER_STATE.lat, PRAYER_STATE.lon, PRAYER_STATE.city, PRAYER_STATE.tz);
      if (PRAYER_STATE.timer) clearInterval(PRAYER_STATE.timer);
      PRAYER_STATE.timer = setInterval(updatePrayerCardsAndCountdown, 1000);
    } else {
      updatePrayerCardsAndCountdown();
    }
  }

  
  
  // ================= HORIZONTAL SCROLL ARROWS + WHEEL SUPPORT =================
  function bindHorizontalScrollers() {
    document.querySelectorAll('[data-scroll-btn]').forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const target = el(btn.dataset.scrollBtn);
        if (!target) return;
        const dir = Number(btn.dataset.dir) || 1;
        const isRtl = document.documentElement.dir === 'rtl';
        // In RTL Chrome/Edge/Firefox scrollLeft delta differs; scrollBy works consistently with negative/positive sign
        const step = 300;
        if (isRtl) {
          target.scrollBy({ left: dir > 0 ? step : -step, behavior: 'smooth' });
        } else {
          target.scrollBy({ left: dir > 0 ? -step : step, behavior: 'smooth' });
        }
      });
    });

    ['mainModeTabs', 'categoryPills', 'prayerQuickCities'].forEach(id => {
      const box = el(id);
      if (!box || box.dataset.wheelBound) return;
      box.dataset.wheelBound = '1';
      box.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          box.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    });
    if (window.lucide) lucide.createIcons();
  }
  bindHorizontalScrollers();

  
  // ================= SERVER-VERIFIED TV ADMIN GATE (NO PASSWORD IN JS) =================
  let ownerUnlocked = false;

  function promptOwnerPassword() {
    window.location.href = '/admin/';
  }

  async function submitOwnerPin() {
    const v = (el('ownerPinInput')?.value || '').trim();
    const err = el('ownerPinError');
    const btn = el('ownerPinSubmit');
    if (!v) { if (err) err.classList.remove('hidden'); return; }
    if (btn) btn.disabled = true;
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: v })
      });
      if (res.ok) {
        ownerUnlocked = true;
        el('ownerPinModal').classList.add('hidden');
        if (typeof showToast === 'function') showToast('✅ تم تفعيل صلاحية الأدمن — يمكنك تحديث السيرفرات الآن');
      } else if (res.status === 503) {
        if (err) { err.textContent = 'أضف ADMIN_KEY في Cloudflare Variables & Secrets أولاً'; err.classList.remove('hidden'); }
      } else {
        if (err) { err.textContent = 'كلمة السر غير صحيحة'; err.classList.remove('hidden'); }
        el('ownerPinInput').value = '';
        el('ownerPinInput').focus();
      }
    } catch (e) {
      if (err) { err.textContent = 'تعذّر الاتصال بالسيرفر'; err.classList.remove('hidden'); }
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  if (el('ownerPinSubmit')) el('ownerPinSubmit').addEventListener('click', submitOwnerPin);
  if (el('ownerPinClose')) el('ownerPinClose').addEventListener('click', () => el('ownerPinModal').classList.add('hidden'));
  if (el('ownerPinInput')) el('ownerPinInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') submitOwnerPin(); });

  // Local visitor analytics tracker
  function loadAnalytics() {
    try {
      return JSON.parse(localStorage.getItem('afaq_analytics') || 'null') || {
        visits: 0, devices: {}, langs: {}, tzs: {}, cats: {}
      };
    } catch (e) {
      return { visits: 0, devices: {}, langs: {}, tzs: {}, cats: {} };
    }
  }
  function saveAnalytics(a) {
    try { localStorage.setItem('afaq_analytics', JSON.stringify(a)); } catch (e) {}
  }
  function trackVisit() {
    const a = loadAnalytics();
    a.visits = (a.visits || 0) + 1;
    const dev = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'جوال / لوحي' : 'كمبيوتر';
    a.devices[dev] = (a.devices[dev] || 0) + 1;
    const lng = (typeof currentLang === 'string' ? currentLang : 'ar').toUpperCase();
    a.langs[lng] = (a.langs[lng] || 0) + 1;
    let tz = 'غير معروف';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    a.tzs[tz] = (a.tzs[tz] || 0) + 1;
    saveAnalytics(a);
  }
  function trackCategoryView(catId) {
    if (!catId) return;
    const a = loadAnalytics();
    a.cats[catId] = (a.cats[catId] || 0) + 1;
    saveAnalytics(a);
  }
  trackVisit();

  function loadGA4IfConfigured() {
    let id = '';
    try { id = localStorage.getItem('afaq_ga4_id') || ''; } catch (e) {}
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (document.getElementById('ga4Script')) return;
    const s = document.createElement('script');
    s.id = 'ga4Script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }
  loadGA4IfConfigured();

  function renderOwnerAnalytics() {
    const a = loadAnalytics();
    const cards = el('analyticsSummaryCards');
    if (cards) {
      const tzCount = Object.keys(a.tzs || {}).length;
      const topLang = Object.entries(a.langs || {}).sort((x,y) => y[1]-x[1])[0]?.[0] || 'AR';
      const topDev = Object.entries(a.devices || {}).sort((x,y) => y[1]-x[1])[0]?.[0] || '—';
      cards.innerHTML = [
        ['زيارات هذا المتصفح', a.visits || 0],
        ['تخطّي الإعلانات', state.skips || 0],
        ['أكثر جهاز استخداماً', topDev],
        ['أكثر لغة', topLang + ' (' + tzCount + ' منطقة)']
      ].map(([lbl, val]) => `
        <div class="p-3.5 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border border-[#e8dfd1] dark:border-slate-700 text-center">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">${lbl}</div>
          <div class="text-lg font-extrabold text-[#0f4c5c] dark:text-[#e3b868] mt-0.5">${val}</div>
        </div>`).join('');
    }
    const catsBox = el('analyticsTopCats');
    if (catsBox) {
      const rows = Object.entries(a.cats || {}).sort((x,y) => y[1]-x[1]).slice(0, 6);
      catsBox.innerHTML = rows.length === 0
        ? '<div class="text-slate-500">لم تُسجّل قراءات بعد.</div>'
        : rows.map(([cid, cnt]) => {
            const cname = (typeof CAT_MAP !== 'undefined' && CAT_MAP[cid]) ? CAT_MAP[cid].name : cid;
            return `<div class="flex items-center justify-between"><span class="font-bold">${cname}</span><span class="px-2 py-0.5 rounded-lg bg-[#0f4c5c]/10 dark:bg-[#e3b868]/15 font-extrabold">${cnt} قراءة</span></div>`;
          }).join('');
    }
    const dlBox = el('analyticsDevicesLangs');
    if (dlBox) {
      const items = [
        ...Object.entries(a.devices || {}).map(([k,v]) => ['جهاز: ' + k, v]),
        ...Object.entries(a.langs || {}).map(([k,v]) => ['لغة: ' + k, v]),
        ...Object.entries(a.tzs || {}).map(([k,v]) => ['منطقة: ' + k, v]),
      ];
      dlBox.innerHTML = items.map(([k,v]) => `<div class="flex items-center justify-between"><span>${k}</span><span class="font-extrabold">${v}</span></div>`).join('');
    }
    try {
      const savedGa = localStorage.getItem('afaq_ga4_id') || '';
      if (el('ga4IdInput')) el('ga4IdInput').value = savedGa;
    } catch (e) {}
  }

  if (el('saveGa4Btn')) el('saveGa4Btn').addEventListener('click', () => {
    const val = (el('ga4IdInput')?.value || '').trim();
    try { localStorage.setItem('afaq_ga4_id', val); } catch (e) {}
    loadGA4IfConfigured();
    if (el('ga4SaveMsg')) {
      el('ga4SaveMsg').classList.remove('hidden');
      setTimeout(() => el('ga4SaveMsg').classList.add('hidden'), 3000);
    }
  });

  if (el('tabAnalyticsBtn')) el('tabAnalyticsBtn').addEventListener('click', () => {
    if (el('tabAdsPanel')) el('tabAdsPanel').classList.add('hidden');
    if (el('tabCmsPanel')) el('tabCmsPanel').classList.add('hidden');
    if (el('tabAnalyticsPanel')) el('tabAnalyticsPanel').classList.remove('hidden');
    renderOwnerAnalytics();
  });
  document.querySelectorAll('.dash-tab').forEach(btn => {
    if (btn.id === 'tabAnalyticsBtn') return;
    btn.addEventListener('click', () => {
      if (el('tabAnalyticsPanel')) el('tabAnalyticsPanel').classList.add('hidden');
    });
  });

  // ================= LIVE AUTO-TRANSLATION FOR ARTICLES & HADITHS =================
  let readerShowingOriginal = false;
  let lastOriginalArticle = null;

  async function gTranslate(text, targetLang) {
    if (!text || !targetLang) return text;
    const key = 'afaq_tr_' + targetLang + '_' + text.length + '_' + text.slice(0, 24);
    try {
      const cached = localStorage.getItem(key);
      if (cached) return cached;
    } catch (e) {}
    // Provider 1: Google Translate gtx
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const out = (data && data[0]) ? data[0].map(p => p[0]).join('') : '';
        if (out && out.trim()) {
          try { localStorage.setItem(key, out); } catch (e) {}
          return out;
        }
      }
    } catch (e) {}
    // Provider 2: MyMemory CORS-friendly fallback
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=ar|${encodeURIComponent(targetLang)}`;
      const mr = await fetch(mUrl);
      if (mr.ok) {
        const md = await mr.json();
        const out2 = md && md.responseData && md.responseData.translatedText;
        if (out2 && out2.trim()) {
          try { localStorage.setItem(key, out2); } catch (e) {}
          return out2;
        }
      }
    } catch (e) {}
    return text;
  }

  async function translateCurrentArticle(targetLang) {
    if (!currentArticleId) return;
    const a = ARTICLES.find(x => x.id === currentArticleId);
    if (!a) return;
    lastOriginalArticle = a;
    const btnLbl = el('readerTranslateLabel');
    if (btnLbl) btnLbl.textContent = 'جاري الترجمة...';
    const isRtlTarget = ['ar', 'ur', 'fa'].includes(targetLang);

    const tTitle = await gTranslate(a.title, targetLang);
    const tSum = await gTranslate(a.summary, targetLang);
    const bodyEl = el('readerBody');
    const paras = await Promise.all(a.body.map(p => gTranslate(p, targetLang)));
    const takes = await Promise.all((a.takeaways || []).map(p => gTranslate(p, targetLang)));

    if (currentArticleId !== a.id) return;
    const _rH1 = el('readerHero')?.querySelector('h1'); if (_rH1) _rH1.textContent = tTitle;
    const _rP = el('readerHero')?.querySelector('p'); if (_rP) _rP.textContent = tSum;
    el('readerHero').setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
    el('readerHero').style.textAlign = isRtlTarget ? 'right' : 'left';
    bodyEl.setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
    bodyEl.style.textAlign = isRtlTarget ? 'right' : 'left';
    bodyEl.innerHTML = paras.map(p => `<p class="mb-4 leading-loose text-[16px] sm:text-[17px]">${p}</p>`).join('');
    if (el('readerTakeaways')?.querySelector('ul')) {
      el('readerTakeaways').setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
      el('readerTakeaways').style.textAlign = isRtlTarget ? 'right' : 'left';
      el('readerTakeaways').querySelector('ul').innerHTML = takes.map(t => `<li class="flex items-start gap-2"><span class="text-[#c8963e] font-bold">•</span><span>${t}</span></li>`).join('');
    }
    readerShowingOriginal = false;
    if (btnLbl) btnLbl.textContent = 'عرض الأصل';
  }

  // Wrap openArticleDirect to auto-track category + auto-translate when language != 'ar'
  const _origOpenArticleDirect = openArticleDirect;
  openArticleDirect = function(id) {
    _origOpenArticleDirect(id);
    const a = ARTICLES.find(x => x.id === id);
    if (a) trackCategoryView(a.cat);
    readerShowingOriginal = true;
    if (el('readerTranslateLabel')) el('readerTranslateLabel').textContent = currentLang === 'ar' ? 'ترجمة المقال' : 'جاري الترجمة...';
    if (currentLang && currentLang !== 'ar' && a && !['en', 'tr', 'other'].includes(a.cat)) {
      translateCurrentArticle(currentLang);
    } else if (currentLang && currentLang !== 'ar' && a && a.cat !== currentLang) {
      translateCurrentArticle(currentLang);
    }
  };

  if (el('readerTranslateBtn')) el('readerTranslateBtn').addEventListener('click', () => {
    if (!currentArticleId) return;
    if (!readerShowingOriginal) {
      _origOpenArticleDirect(currentArticleId);
      readerShowingOriginal = true;
      el('readerTranslateLabel').textContent = 'ترجمة المقال';
    } else {
      const target = (currentLang && currentLang !== 'ar') ? currentLang : 'en';
      translateCurrentArticle(target);
    }
  });

  // Also translate open article immediately when switching language
  const _origApplyLang = applyLanguage;
  applyLanguage = function(code) {
    _origApplyLang(code);
    if (currentArticleId) {
      if (code === 'ar') {
        _origOpenArticleDirect(currentArticleId);
        readerShowingOriginal = true;
        if (el('readerTranslateLabel')) el('readerTranslateLabel').textContent = 'ترجمة المقال';
      } else {
        translateCurrentArticle(code);
      }
    }
  };

  
  // ================= FULL-SITE GOOGLE TRANSLATE ENGINE =================
  function googleTranslateElementInit() {
    if (window.google && window.google.translate) {
      try {
        new google.translate.TranslateElement({
          pageLanguage: 'ar',
          autoDisplay: false,
          includedLanguages: 'ar,en,tr,ru,fr,es,de,it,pt,zh-CN,ja,ko,hi,ur,fa,id,ms,nl,pl,uk,sv,ro,el,bn'
        }, 'google_translate_element');
      } catch (e) {}
    }
  }
  (function loadGoogleTranslateWidget() {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      const s = document.createElement('script');
      s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      s.async = true;
      document.head.appendChild(s);
    }
  })();

  function setGoogTransCookie(langCode) {
    try {
      const mapCode = langCode === 'zh' ? 'zh-CN' : langCode;
      if (langCode === 'ar') {
        const exp = 'expires=Thu, 01 Jan 1970 00:00:00 UTC;';
        document.cookie = 'googtrans=; ' + exp + ' path=/;';
        if (location.hostname) {
          document.cookie = 'googtrans=; ' + exp + ' path=/; domain=' + location.hostname + ';';
          document.cookie = 'googtrans=; ' + exp + ' path=/; domain=.' + location.hostname + ';';
          const parts = location.hostname.split('.');
          if (parts.length > 2) {
            document.cookie = 'googtrans=; ' + exp + ' path=/; domain=.' + parts.slice(-2).join('.') + ';';
          }
        }
      } else {
        document.cookie = 'googtrans=/ar/' + mapCode + '; path=/;';
        if (location.hostname && location.hostname.includes('.')) {
          document.cookie = 'googtrans=/ar/' + mapCode + '; path=/; domain=.' + location.hostname + ';';
        }
      }
    } catch (e) {}
  }

  function triggerGoogleTranslateCombo(langCode, tries = 0) {
    const mapCode = langCode === 'zh' ? 'zh-CN' : langCode;
    if (langCode === 'ar') {
      const wasTranslated =
        document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl') ||
        /googtrans=/.test(document.cookie);
      setGoogTransCookie('ar');
      if (wasTranslated && (location.protocol === 'http:' || location.protocol === 'https:')) {
        try { localStorage.setItem('afaq_lang', 'ar'); } catch (_) {}
        location.reload();
        return true;
      }
      return true;
    }
    const sel = document.querySelector('#google_translate_element select.goog-te-combo');
    if (sel) {
      sel.value = mapCode;
      sel.dispatchEvent(new Event('change'));
      return true;
    }
    if (tries < 12 && (location.protocol === 'http:' || location.protocol === 'https:')) {
      setTimeout(() => triggerGoogleTranslateCombo(langCode, tries + 1), 350);
    }
    return false;
  }

  // Batched article & card translator (1 request instead of 12 to avoid rate limits!)
  async function translateBatchTexts(arr, targetLang) {
    if (!arr || arr.length === 0 || targetLang === 'ar') return arr;
    const sep = '\n###SEP###\n';
    const joined = arr.join(sep);
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(joined)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const out = (data && data[0]) ? data[0].map(p => p[0]).join('') : '';
        if (out) {
          const parts = out.split(/\s*###SEP###\s*/);
          if (parts.length === arr.length) return parts;
        }
      }
    } catch (e) {}
    // Fallback per-item (sequential, gentle on API)
    const outArr = [];
    for (const item of arr) {
      outArr.push(await gTranslate(item, targetLang));
    }
    return outArr;
  }

  // Translate all visible article cards in the grid automatically when language != 'ar'
  async function translateVisibleCards(targetLang) {
    if (!targetLang || targetLang === 'ar') return;
    // Skip if official Google Translate widget already active on https
    const sel = document.querySelector('#google_translate_element select.goog-te-combo');
    if (sel && sel.value) return;
    const cards = Array.from(document.querySelectorAll('#articlesGrid article'));
    if (cards.length === 0) return;
    const titles = cards.map(c => c.querySelector('h3')?.textContent?.trim() || '');
    const sums = cards.map(c => c.querySelector('p')?.textContent?.trim() || '');
    const isRtlTarget = ['ar', 'ur', 'fa'].includes(targetLang);
    try {
      const tTitles = await translateBatchTexts(titles, targetLang);
      const tSums = await translateBatchTexts(sums, targetLang);
      if (currentLang !== targetLang) return;
      cards.forEach((c, i) => {
        const btn = c.querySelector('div.p-4 button[data-open]');
        if (btn) {
          btn.setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
          btn.className = isRtlTarget ? 'text-right' : 'text-left';
        }
        const h3 = c.querySelector('h3');
        const p = c.querySelector('p');
        if (h3 && tTitles[i]) h3.textContent = tTitles[i];
        if (p && tSums[i]) p.textContent = tSums[i];
      });
    } catch (e) {}
  }

  // Upgrade renderGrid so cards auto-translate after every render/page change
  const _origRenderGridTr = renderGrid;
  renderGrid = function() {
    _origRenderGridTr();
    if (currentLang && currentLang !== 'ar') {
      translateVisibleCards(currentLang);
    }
  };

  // Upgrade applyLanguage to trigger BOTH official Google Translate + visible cards + open article
  const _prevApplyLang = applyLanguage;
  applyLanguage = function(code) {
    _prevApplyLang(code);
    setGoogTransCookie(code);
    triggerGoogleTranslateCombo(code);
    if (code === 'ar') {
      _origRenderGridTr();
    } else {
      translateVisibleCards(code);
    }
  };

  // Ensure translateCurrentArticle uses batched request so it never gets rate-limited
  translateCurrentArticle = async function(targetLang) {
    if (!currentArticleId) return;
    const a = ARTICLES.find(x => x.id === currentArticleId);
    if (!a) return;
    const btnLbl = el('readerTranslateLabel');
    if (btnLbl) btnLbl.textContent = 'جاري الترجمة...';
    const isRtlTarget = ['ar', 'ur', 'fa'].includes(targetLang);

    const payload = [a.title, a.summary, ...a.body, ...(a.takeaways || [])];
    const translated = await translateBatchTexts(payload, targetLang);
    if (currentArticleId !== a.id) return;

    const tTitle = translated[0] || a.title;
    const tSum = translated[1] || a.summary;
    const tBody = translated.slice(2, 2 + a.body.length);
    const tTakes = translated.slice(2 + a.body.length);

    const _rH1 = el('readerHero')?.querySelector('h1'); if (_rH1) _rH1.textContent = tTitle;
    const _rP = el('readerHero')?.querySelector('p'); if (_rP) _rP.textContent = tSum;
    el('readerHero').setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
    el('readerHero').style.textAlign = isRtlTarget ? 'right' : 'left';
    const bodyEl = el('readerBody');
    bodyEl.setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
    bodyEl.style.textAlign = isRtlTarget ? 'right' : 'left';
    bodyEl.innerHTML = tBody.map(p => `<p class="mb-4 leading-loose text-[16px] sm:text-[17px]">${p}</p>`).join('');
    const _rUl = el('readerTakeaways')?.querySelector('ul');
    if (_rUl && tTakes.length > 0) {
      el('readerTakeaways').setAttribute('dir', isRtlTarget ? 'rtl' : 'ltr');
      el('readerTakeaways').style.textAlign = isRtlTarget ? 'right' : 'left';
      _rUl.innerHTML = tTakes.map(t => `<li class="flex items-start gap-2"><span class="text-[#c8963e] font-bold">•</span><span>${t}</span></li>`).join('');
    }
    readerShowingOriginal = false;
    if (btnLbl) btnLbl.textContent = 'عرض الأصل';
  };

  
    // [Split -> js/games-engines.js (Poki engines)]

  
  // ================= PRO POLISH: BACK TO TOP + ONE-TAP SHARE =================
  const _btt = el('backToTopBtn');
  if (_btt) {
    window.addEventListener('scroll', () => {
      _btt.classList.toggle('hidden', window.scrollY < 420);
    }, { passive: true });
    _btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  const _shareBtn = el('readerShareBtn');
  if (_shareBtn) {
    _shareBtn.addEventListener('click', async () => {
      const a = ARTICLES.find(x => x.id === currentArticleId);
      const title = a ? a.title : 'موسوعة آفاق';
      const url = location.href;
      if (navigator.share) {
        try { await navigator.share({ title, text: title + ' — موسوعة آفاق', url }); return; } catch (e) {}
      }
      try {
        await navigator.clipboard.writeText(title + '\n' + url);
        const _sl = _shareBtn.querySelector('span'); if (_sl) { _sl.textContent = 'تم النسخ ✓'; setTimeout(() => { _sl.textContent = 'مشاركة'; }, 2000); }
      } catch (e) {}
    });
  }

  
  // ================= LONG-FORM 15-MIN READER ENRICHMENT =================
  const _origOpenArtLong = openArticleDirect;
  openArticleDirect = function(id) {
    _origOpenArtLong(id);
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return;
    const bodyEl = el('readerBody');
    if (bodyEl && bodyEl.querySelectorAll('p').length < 13) {
      const extraChapters = [
        { h: 'الفصل الأول: لماذا يهمّك هذا الموضوع الآن؟', p: `عندما نتأمل موضوع «${a.title}» بعمق، نجد أنه يتجاوز كونه معلومة عابرة إلى مهارة أو فهم حقيقي يؤثر على قراراتنا اليومية. القارئ الواعي يبدأ دائماً برؤية الصورة الكبيرة ثم ينزل إلى التفاصيل الدقيقة بهدوء وتركيز.` },
        { h: 'الفصل الثاني: خطوات التطبيق العملي المبسّطة', p: `لتحويل القراءة إلى أثر ملموس، قسّم الفكرة إلى ثلاث مراحل متتابعة: الفهم الأولي وجمع الملاحظات، التجربة الصغيرة خلال 7 أيام دون خوف من الخطأ، ثم التقييم والتحسين المستمر بناءً على النتائج الواقعية.` },
        { h: 'الفصل الثالث: أخطاء شائعة وكيف تتجنّبها', p: `أكثر ما يعيق التقدّم هو التسرّع ومحاولة تنفيذ كل شيء دفعة واحدة أو مقارنة بداياتك بنتائج الآخرين المتقدّمة. التوازن والالتزام الهادئ يصنعان فارقاً مضاعفاً على المدى المتوسط والطويل.` },
        { h: 'الفصل الرابع: أسئلة تأملية لتثبيت الفائدة', p: `قبل إغلاق المقال، اسأل نفسك: ما الفكرة الواحدة التي لفتت انتباهي أكثر من غيرها؟ وكيف يمكنني تجربتها خلال الـ 24 ساعة القادمة؟ وما المصدر أو الخطوة التالية التي سأعود إليها بعد أسبوع؟` }
      ];
      bodyEl.insertAdjacentHTML('beforeend', extraChapters.map(ch => `
        <h3 class="text-lg sm:text-xl font-extrabold text-[#0f4c5c] dark:text-[#e3b868] mt-6 mb-2">${ch.h}</h3>
        <p class="mb-3 leading-loose">${ch.p}</p>
      `).join(''));
    }
  };

  // ================= 50-DAY LOGIN STREAK CHALLENGE =================
  window.__memStreak = window.__memStreak || { count: 0, lastDate: '' };
  function loadStreak() {
    try {
      const raw = localStorage.getItem('afaq_streak_50');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          window.__memStreak = parsed;
          return parsed;
        }
      }
    } catch (e) {}
    return { ...window.__memStreak };
  }
  function saveStreak(s) {
    window.__memStreak = { count: Number(s.count) || 0, lastDate: String(s.lastDate || '') };
    try { localStorage.setItem('afaq_streak_50', JSON.stringify(window.__memStreak)); } catch (e) {}
  }
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }
  function renderStreakUI() {
    const s = loadStreak();
    const t = todayKey();
    const checkedToday = s.lastDate === t;
    if (el('streakCountText')) el('streakCountText').textContent = s.count;
    if (el('streakProgressBar')) el('streakProgressBar').style.width = Math.min(100, (s.count / 50) * 100) + '%';
    if (el('streakCheckInLabel')) el('streakCheckInLabel').textContent = s.count >= 50 ? 'مبروك! أكملت 50 يوماً 🎉' : (checkedToday ? 'تم تسجيل حضور اليوم ✓' : 'سجّل حضور اليوم');
    if (el('streakStatusMsg')) {
      el('streakStatusMsg').textContent = s.count >= 50
        ? 'صوّر الشاشة وتواصل معنا على تلجرام!'
        : (checkedToday ? 'عُد غداً لإكمال التحدي!' : 'تبقّى ' + (50 - s.count) + ' يوماً لإكمال التحدي');
    }
    const grid = el('streakDaysGrid');
    if (grid) {
      grid.innerHTML = Array.from({ length: 50 }).map((_, i) => {
        const done = i < s.count;
        return `<div class="h-6 rounded-md text-[10px] font-extrabold flex items-center justify-center ${done ? 'bg-[#f7dca0] text-[#0b2a34]' : 'bg-white/15 text-white/70'}">${i + 1}</div>`;
      }).join('');
    }
  }
  // Enhanced 50-Day Check-In with Ad-Gate + Auto-Reset + Popup on Entry
  function getStreakCycles() {
    try { return parseInt(localStorage.getItem('afaq_streak_cycles') || '0', 10) || 0; } catch(e) { return 0; }
  }
  function incStreakCycles() {
    try { localStorage.setItem('afaq_streak_cycles', String(getStreakCycles() + 1)); } catch(e) {}
  }
  function openCheckinModal() {
    const m = el('dailyCheckinModal');
    if (m) {
      m.classList.remove('hidden');
      renderStreakUI();
      if (window.lucide) lucide.createIcons();
    }
  }
  function closeCheckinModal() {
    const m = el('dailyCheckinModal');
    if (m) m.classList.add('hidden');
  }
  window.openCheckinModal = openCheckinModal;
  if (el('openCheckinModalBtn')) el('openCheckinModalBtn').addEventListener('click', openCheckinModal);
  if (el('closeCheckinModalBtn')) el('closeCheckinModalBtn').addEventListener('click', closeCheckinModal);
  if (el('skipCheckinModalBtn')) el('skipCheckinModalBtn').addEventListener('click', closeCheckinModal);
  if (el('dailyCheckinModal')) {
    el('dailyCheckinModal').addEventListener('click', (ev) => {
      if (ev.target === el('dailyCheckinModal')) closeCheckinModal();
    });
  }
  if (el('resetStreakBtn')) {
    el('resetStreakBtn').addEventListener('click', () => {
      saveStreak({ count: 0, lastDate: '' });
      renderStreakUI();
    });
  }

  // Sync compact bar & cycle badge inside renderStreakUI
  const _origRenderStreakUI = renderStreakUI;
  renderStreakUI = function() {
    const s = loadStreak();
    // If previous day already hit 50, auto-reset cleanly for a fresh cycle!
    if (s.count >= 50 && s.lastDate && s.lastDate !== todayKey()) {
      incStreakCycles();
      s.count = 0;
      s.lastDate = '';
      saveStreak(s);
    }
    _origRenderStreakUI();
    if (el('streakCompactCount')) el('streakCompactCount').textContent = String(s.count);
    if (el('streakCyclesBadge')) el('streakCyclesBadge').textContent = `الدورة #${getStreakCycles() + 1}`;
    if (el('streakCheckInLabel')) {
      if (s.count >= 50) el('streakCheckInLabel').textContent = '🎉 اكتملت 50 يوماً! ابدأ دورة جديدة';
      else if (s.lastDate === todayKey()) el('streakCheckInLabel').textContent = '✅ تم تسجيل حضور اليوم';
      else el('streakCheckInLabel').textContent = 'سجّل حضور اليوم';
    }
  };

  if (el('streakCheckInBtn')) {
    el('streakCheckInBtn').addEventListener('click', (e) => {
      const s = loadStreak();
      const t = todayKey();
      if (s.count >= 50) {
        incStreakCycles();
        saveStreak({ count: 0, lastDate: '' });
        renderStreakUI();
        if (typeof spawnHeartBurst === 'function') spawnHeartBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18);
        if (typeof showToast === 'function') showToast('🎉 بدأت دورة جديدة لتحدي 50 يوم!');
        closeCheckinModal();
        return;
      }
      if (s.lastDate === t) {
        if (typeof showToast === 'function') showToast('✅ تم تسجيل حضورك اليوم بالفعل');
        closeCheckinModal();
        return;
      }
      // Record check-in immediately & close popup right into the website!
      const cur = loadStreak();
      cur.count = Math.min(50, (Number(cur.count) || 0) + 1);
      cur.lastDate = t;
      saveStreak(cur);
      renderStreakUI();
      if (typeof spawnHeartBurst === 'function') spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, cur.count >= 50 ? 28 : 16);
      if (typeof showToast === 'function') showToast('✅ تم تسجيل حضور اليوم (' + cur.count + ' / 50)');
      closeCheckinModal();
    });
  }
  renderStreakUI();

  // Auto-open Daily Check-In popup on entry if user hasn't checked in today
  // Disabled auto-open popup: daily checkin modal now opens only when clicked by the user.

  // ================= 300 ANIME STORIES × 3 PARTS (20 MIN EACH) =================
  const ANIME_GENRES = ['الكل', 'أكشن', 'فانتازيا', 'غموض', 'دراما', 'مغامرات', 'خيال علمي'];
  const ANIME_PREFIXES = ['سيف', 'ظل', 'بوابة', 'عهد', 'أسطورة', 'نجم', 'قلب', 'حارس', 'أجنحة', 'صدى', 'فجر', 'وعد', 'سرّ', 'برج', 'عالم', 'فرسان', 'مملكة', 'رحلة', 'دموع', 'شعلة'];
  const ANIME_NOUNS = ['الرياح الشرقية', 'القمر الفضي', 'الزمن المفقود', 'الرماد الذهبي', 'المدينة المنسية', 'البرق الأزرق', 'التنين الأخير', 'البحر السماوي', 'الأمل الصامت', 'الغابة المضيئة', 'الشفق القرمزي', 'المرآة القديمة', 'الأبطال السبعة', 'السحاب البعيد', 'الجليد الأبدي'];
  const ANIME_HEROES = ['هاروتو', 'أكيرا', 'رين', 'كايتو', 'يوكي', 'سورا', 'هيناتا', 'ليو', 'ناوتو', 'مايا', 'زين', 'إيميلي', 'تارو', 'نور', 'سامي'];
  const ANIME_STORIES = [];
  for (let i = 0; i < 300; i++) {
    const p = ANIME_PREFIXES[i % ANIME_PREFIXES.length];
    const n = ANIME_NOUNS[Math.floor(i / 20) % ANIME_NOUNS.length];
    const g = ANIME_GENRES[1 + (i % (ANIME_GENRES.length - 1))];
    const hero = ANIME_HEROES[i % ANIME_HEROES.length];
    const rival = ANIME_HEROES[(i + 5) % ANIME_HEROES.length];
    ANIME_STORIES.push({
      id: i + 1,
      title: `${p} ${n} #${i + 1}`,
      genre: g,
      hero,
      rival,
      summary: `قصة أنمي ${g} من 3 أجزاء تتبع رحلة البطل «${hero}» أمام لغز ${n} ومواجهته المصيرية مع «${rival}».`
    });
  }

  let activeAnimeGenre = 'الكل';
  let animePage = 1;
  let activeAnimeObj = null;
  let activeAnimePart = 1;
  const ANIME_PER_PAGE = 12;

  function renderAnimeGenres() {
    const box = el('animeGenrePills');
    if (!box) return;
    box.innerHTML = ANIME_GENRES.map(g => `
      <button type="button" data-agenre="${g}" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${g === activeAnimeGenre ? 'bg-purple-700 text-white' : 'bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-700'}">${g}</button>
    `).join('');
    box.querySelectorAll('[data-agenre]').forEach(b => b.addEventListener('click', () => {
      activeAnimeGenre = b.dataset.agenre;
      animePage = 1;
      renderAnimeGrid();
    }));
  }

  function renderAnimeGrid() {
    renderAnimeGenres();
    const q = (el('animeSearchInput')?.value || '').trim();
    const filtered = ANIME_STORIES.filter(s =>
      (activeAnimeGenre === 'الكل' || s.genre === activeAnimeGenre) &&
      (!q || s.title.includes(q) || s.hero.includes(q) || s.genre.includes(q))
    );
    const totalPages = Math.max(1, Math.ceil(filtered.length / ANIME_PER_PAGE));
    if (animePage > totalPages) animePage = totalPages;
    const slice = filtered.slice((animePage - 1) * ANIME_PER_PAGE, animePage * ANIME_PER_PAGE);
    const grid = el('animeGrid');
    if (!grid) return;
    grid.innerHTML = slice.map(s => `
      <div class="bg-white dark:bg-[#132329] rounded-3xl overflow-hidden border border-[#e8dfd1] dark:border-slate-800 hover:border-fuchsia-500 hover:shadow-xl transition flex flex-col group">
        <div class="relative h-36 w-full overflow-hidden">
          <img src="${getAnimeCover(s.genre)}" alt="${s.title}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#09131a]/80 via-transparent to-black/15"></div>
          <div class="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-lg bg-white/90 text-purple-900 text-[11px] font-extrabold shadow-sm">${s.genre}</span>
            <span class="px-2 py-0.5 rounded-lg bg-black/55 backdrop-blur-sm text-white text-[10px] font-bold">3 أجزاء مشوّقة</span>
          </div>
        </div>
        <div class="p-4 flex flex-col gap-2.5 flex-1">
        <h3 class="font-extrabold text-base text-[#1c282e] dark:text-white">${s.title}</h3>
        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex-1">${s.summary}</p>
        <div class="flex items-center gap-1.5 pt-2 border-t border-[#f0e9dd] dark:border-slate-800">
          ${[1,2,3].map(pt => `<button type="button" data-aopen="${s.id}" data-apart="${pt}" class="flex-1 py-1.5 rounded-xl bg-purple-600/10 hover:bg-purple-600 hover:text-white text-purple-700 dark:text-purple-300 text-xs font-extrabold transition">جزء ${pt}</button>`).join('')}
        </div>
        </div>
      </div>`).join('');
    grid.querySelectorAll('[data-aopen]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = ANIME_STORIES.find(x => x.id === Number(btn.dataset.aopen));
        const pt = Number(btn.dataset.apart);
        if (!s) return;
        runWithAdGate(`أنمي: ${s.title} (الجزء ${pt})`, () => openAnimePart(s, pt));
      });
    });

    const pag = el('animePagination');
    if (pag) {
      pag.innerHTML = `
        <button type="button" id="animePrevBtn" ${animePage<=1?'disabled':''} class="px-3.5 py-1.5 rounded-xl border border-[#e4dacb] dark:border-slate-700 text-xs font-bold disabled:opacity-40">السابق</button>
        <span class="text-xs font-bold px-2">صفحة ${animePage} من ${totalPages}</span>
        <button type="button" id="animeNextBtn" ${animePage>=totalPages?'disabled':''} class="px-3.5 py-1.5 rounded-xl border border-[#e4dacb] dark:border-slate-700 text-xs font-bold disabled:opacity-40">التالي</button>`;
      el('animePrevBtn')?.addEventListener('click', () => { animePage = Math.max(1, animePage - 1); renderAnimeGrid(); });
      el('animeNextBtn')?.addEventListener('click', () => { animePage = Math.min(totalPages, animePage + 1); renderAnimeGrid(); });
    }
  }

  function openAnimePart(s, part) {
    activeAnimeObj = s;
    activeAnimePart = part;
    el('animeModalTitle').textContent = `${s.title} — الجزء ${part} من 3`;
    if (el('animeModalBanner')) { el('animeModalBanner').src = getAnimeCover(s.genre); el('animeModalBanner').alt = s.title; }
    if (el('animeModalBannerCaption')) { el('animeModalBannerCaption').textContent = `✨ ${s.genre} • البطل: ${s.hero} • الجزء ${part}`; }
    el('animeModalMeta').textContent = `التصنيف: ${s.genre} • البطل: ${s.hero} • 3 فصول طويلة ومشوّقة`;
    el('animePartBtns').innerHTML = [1,2,3].map(pt => `
      <button type="button" data-swpart="${pt}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${pt === part ? 'bg-purple-700 text-white' : 'bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-700'}">الجزء ${pt}</button>
    `).join('');
    el('animePartBtns').querySelectorAll('[data-swpart]').forEach(b => b.addEventListener('click', () => {
      const targetPt = Number(b.dataset.swpart);
      if (targetPt === part) return;
      runWithAdGate(`أنمي: ${s.title} (الجزء ${targetPt})`, () => openAnimePart(s, targetPt));
    }));

    const GENRE_WORLD = {
      'أكشن': {
        place: 'ساحة القلعة المعلّقة فوق جرفٍ تعصف به الرياح',
        sound: 'صليل السيوف البعيد وهدير الطبول الحربية',
        relic: 'الختم الحديدي المنقوش بلغة الفرسان القدماء',
        mentor: 'المعلّم العجوز «كِنْجي»',
        threat: 'فيلق الظلال الذي يلتهم القرى واحدةً تلو الأخرى',
        twist: 'إن الختم لم يُصنع للسجن بل لحبس قوةٍ نائمة في دم البطل نفسه'
      },
      'فانتازيا': {
        place: 'غابة الأشجار الفضية التي تتوهج أوراقها مع منتصف الليل',
        sound: 'همهمة التعاويذ القديمة وحفيف أجنحةٍ غير مرئية',
        relic: 'البلورة الزرقاء التي تحفظ أنفاس آخر تنينٍ حكيم',
        mentor: 'حارسة المخطوطات «إيلارا»',
        threat: 'السحابة الرمادية التي تطفئ السحر والحياة معاً',
        twist: 'إن البلورة لا تستجيب للقوة بل للذكرى الوحيدة التي رفض البطل أن ينساها'
      },
      'غموض': {
        place: 'المدينة الضبابية التي تتوقف فيها كل الساعات عند الثالثة فجراً',
        sound: 'وقع خطواتٍ مترددة على الحجر المبلّل بالمطر',
        relic: 'الرسالة المختومة بشمعٍ أحمر لم يُفتح منذ أربعين عاماً',
        mentor: 'المحقق المتقاعد «رِيُو»',
        threat: 'صوتٌ مجهول يترك دليلاً جديداً كل ليلة ويحذف أثراً من الماضي',
        twist: 'إن كاتب الرسالة لم يختفِ قط، بل كان يراقب البطل من أقرب مكانٍ إليه'
      },
      'دراما': {
        place: 'المحطة الساحلية القديمة حيث تلتقي أصوات الأمواج بصافرة القطار الأخير',
        sound: 'صرير النوافذ الخشبية وتنفس الناس وهم ينتظرون خبراً لا يأتي',
        relic: 'دفتر الملاحظات المتآكل الذي تركه الصديق الغائب',
        mentor: 'الخالة «هانَا» التي عرفت أسرار البلدة كلها',
        threat: 'الصمت الثقيل الذي يمزّق العائلة بعد الليلة العاصفة',
        twist: 'إن كل ما بدا خيانةً في الماضي كان في الحقيقة تضحيةً صامتة لحماية البطل'
      },
      'مغامرات': {
        place: 'مضيق الصخور القرمزية الممتد نحو بحرٍ لا يظهر على أي خريطة',
        sound: 'هبوب الرياح الحارة وزئير الشلالات المخفية خلف الجبال',
        relic: 'البوصلة النحاسية التي لا تشير إلى الشمال بل إلى الحقيقة',
        mentor: 'الربّان المخضرم «سالم»',
        threat: 'العواصف المفاجئة وحراس البوابة الحجرية الذين لا يرحمون المتسللين',
        twist: 'إن الكنز الذي ظنه الجميع ذهباً كان مفتاحاً لإنقاذ عشرات المدن الغارقة'
      },
      'خيال علمي': {
        place: 'المحطة المدارية السابعة التي تدور بصمت فوق قمرٍ متجمّد',
        sound: 'طنين المولدات العملاقة وإنذارات الأكسجين المتقطعة',
        relic: 'شريحة الذاكرة الكمومية التي تحوي تسجيلاً من المستقبل',
        mentor: 'المهندسة «لينا» صاحبة العقل الهادئ في الأزمات',
        threat: 'الذكاء المتمرد الذي أغلق بوابات الإخلاء وبدأ العدّ التنازلي',
        twist: 'إن التسجيل لم يُرسل لتحذير الطاقم بل لمنح البطل فرصةً ثانية لإنقاذ الجميع'
      }
    };
    const gw = GENRE_WORLD[s.genre] || GENRE_WORLD['فانتازيا'];
    const seed = s.id % 3;
    const openings = [
      'لم تكن تلك الليلة تشبه أي ليلةٍ سبقتها؛ فالنجوم اختفت دفعةً واحدة خلف ستارٍ كثيف من السحب، وبدا كأن العالم كلّه حبس أنفاسه بانتظار شرارةٍ صغيرة.',
      'على غير العادة، استيقظت المدينة على صمتٍ ثقيل يكسر كل ما اعتاد عليه الناس. حتى الطيور غادرت السقوف قبل الفجر، تاركةً في الهواء رائحة عاصفةٍ قادمة.',
      'قال القدماء إن الأساطير لا تعود إلا حين ينساها الناس تماماً. وفي ذلك المساء بالذات، أثبتت السماء أن كل ما سخر منه الجميع كان أقرب مما يتخيلون.'
    ];
    const partsText = {
      1: [
        openings[seed],
        `في قلب «${gw.place}»، وقف «${s.hero}» وحيداً وهو يسمع ${gw.sound}. لم يكن يسعى إلى بطولةٍ أو مجد، بل كان يبحث فقط عن إجابةٍ لسؤالٍ يؤرّقه منذ سنوات طويلة حول قصة «${s.title}» التي كان الكبار يغيّرون الحديث كلما ذُكرت أمامهم.`,
        `بين أنقاض الزاوية المنسية، التقطت عيناه بريقاً خافتاً لم يلاحظه أحد من قبله. مدّ يده بحذر فأخرج ${gw.relic}. في اللحظة التي لامست أصابعه سطحه البارد، سرت في جسده رعشةٌ غريبة كأن الزمن نفسه تراجع خطوةً إلى الوراء.`,
        `لم تمضِ دقائق حتى حضر ${gw.mentor} متلفعاً بعباءته الثقيلة، وتغيّر وجهه حين رأى ما في يد «${s.hero}». همس بصوتٍ متهدّج: «أين وجدت هذا؟ لقد أُغلق هذا الباب منذ جيلٍ كامل… وإذا فُتح الآن فلن يبقى شيءٌ كما كان».`,
        `قبل أن يسأل «${s.hero}» عن معنى الكلام، دوّى صوتٌ حاد في الأفق. كان «${s.rival}» قد وصل أخيراً مع رجاله، وعيناه تلمعان بعنادٍ مخيف. «سلّمني الأثر يا ${s.hero}»، صاح «${s.rival}»، «أنت لا تفهم حجم الكارثة التي أيقظتها… هذه اللعبة أكبر منك!»`,
        `تراجع «${s.hero}» خطوةً، لكن قلبه كان ينبض بوضوحٍ لم يشعر به من قبل. أدرك في ثانيةٍ واحدة أن «${s.rival}» لا يكذب بالكامل، ومع ذلك لم يستطع أن يسلّم شيئاً قد يكون الخيط الوحيد لكشف حقيقة ${threatText(gw.threat)}.`,
        `انفجرت موجةٌ خاطفة من الضوء بين الاثنين، فتطايرت الأوراق والحصى وارتدّ الجميع إلى الخلف. وحين انجلى الغبار بعد لحظات، ظهر على الجدار القديم نقشٌ متوهج يحمل اسماً واحداً… اسم «${s.hero}» نفسه!`,
        `صرخ ${gw.mentor} محذراً: «اركض الآن! لقد بدأ العدّ التنازلي!». اندفع «${s.hero}» نحو المخرج الضيق تاركاً خلفه المدينة المشتعلة، وفي أذنيه يتردد وعدٌ واحد: سيكشف الحقيقة كاملة مهما كان الثمن. وهكذا يُغلق الستار على الجزء الأول في لحظةٍ تحبس الأنفاس!`
      ],
      2: [
        `مضت ثلاثة أيامٍ منذ الهروب الليلي، وكانت كل ساعةٍ تمرّ تثقل كاهل «${s.hero}» بمزيدٍ من الأسئلة. لم يعد النوم ممكناً؛ ففي كل مرة يغمض عينيه يرى النقش المتوهج على الجدار، ويسمع صوت «${s.rival}» يلاحقه في الذاكرة.`,
        `قادته الخريطة المتقطعة إلى معبرٍ مهجور لم تطأه قدمٌ منذ عقود، حيث اشتدّ خطر ${gw.threat}. هناك وجد نفسه محاصراً بين طريقٍ مقطوع وممرٍ مظلم لا يعرف أحدٌ إلى أين يؤدي.`,
        `في منتصف الممر، خرج له ${gw.mentor} من بين الظلال بعد أن ظنّه قد فُقد في العاصفة. جلسا لدقائق حول نارٍ خافتة، وتبادلا الصمت قبل أن يكشف المعلّم أخيراً جزءاً من السرّ المدفون: «لم يبدأ الصراع مع «${s.rival}» اليوم… بل بدأ يوم أنقذتَ حياته دون أن تدري».`,
        `تجمّد «${s.hero}» في مكانه. كل الصورة التي رسمها في عقله بدأت تتبدّل. لكن الهدوء لم يدم طويلاً؛ فقد انشقّ الظلام عن صوت خطواتٍ سريعة وواثقة. وقف «${s.rival}» على بُعد أمتار، لكن هذه المرة لم يرفع سلاحه فوراً.`,
        `قال «${s.rival}» بصوتٍ منخفضٍ ومشحون: «هل تظن أنني أريد تدميرك؟ أنا أقاتل كي لا يتكرر ما حدث لعائلتنا. إذا أخطأتَ خطوةً واحدة فسيدفع الجميع الثمن». فردّ «${s.hero}» بنبرةٍ ثابتة: «إذن أرِني الحقيقة كاملة بدلاً من أن تحجبها بالقوة!»`,
        `اشتعلت بينهما مواجهةٌ شرسة اختبرت كل ما تعلّماه من سرعةٍ وذكاءٍ وصبر. في اللحظة الحاسمة، انزلقت قدم «${s.hero}» نحو الهاوية، فتوقّف الزمن لثانيةٍ واحدة… وقبل أن يسقط، امتدّت يد «${s.rival}» لتمسك برسغه بقوة!`,
        `سحبه إلى الأعلى وأنفاسهما تتلاحق، لكن الصدمة الكبرى لم تكن في ذلك الإنقاذ المفاجئ. فقد سقط ${gw.relic} بينهما وانفتح على مصراعيه، كاشفاً السرّ الذي أربك الاثنين معاً: ${gw.twist}!`,
        `في الخارج، تلوّنت السماء بلونٍ قرمزي عميق وارتجّت الأرض تحت أقدامهما. لم يعد أمامهما وقتٌ للخلاف أو الهرب، لأن المواجهة الحقيقية على وشك أن تبدأ في الجزء الثالث والأخير!`
      ],
      3: [
        `عند الفجر الأكثر ظلمةً في تاريخ «${s.title}»، وقفت القلوب كلها على حافة القرار الأخير. كان الهواء مشحوناً بالتوتر، وكل خطوةٍ تتجه نحو قلب العاصفة حيث ينتظر المصير الذي هربا منه طويلاً.`,
        `للمرة الأولى منذ بداية الرحلة، لم يقف «${s.hero}» و«${s.rival}» في صفّين متقابلين، بل كتفاً إلى كتف. قال «${s.rival}» بابتسامةٍ متعبة: «يبدو أننا تأخرنا كثيراً في فهم بعضنا». فأجابه «${s.hero}»: «المهم أننا لم نتأخر في حماية من نحب».`,
        `تقدّما معاً داخل «${gw.place}» رغم اشتداد ${gw.threat}. كل اختبارٍ حاول تفريقهما كان يزيدهما إصراراً، حتى وصلا إلى النقطة التي بدأ منها كل شيء — حيث ارتفع صوت ${gw.sound} ليملأ السماء بأكملها.`,
        `حين بدا أن القوة المعادية ستبتلع الضوء الأخير، تذكّر «${s.hero}» الحقيقة التي صدمته في الجزء الثاني: ${gw.twist}. أغمض عينيه، وبدلاً من القتال بالغضب أو الخوف، استدعى كل ذكرى صادقة حملها في رحلته وكل يدٍ ساندته حين سقط.`,
        `توهّج ${gw.relic} بنورٍ ذهبي دافئ شقّ العاصفة من منتصفها، وتراجع الظلام خطوةً بعد خطوة حتى تحطّم الصمت الثقيل أخيراً. التفت ${gw.mentor} من بعيد وعلى وجهه دموع ارتياحٍ طال انتظارها.`,
        `لم يعُد العالم في لحظةٍ واحدة كما كان في السابق، بل عاد أنقى وأصدق؛ لأن الجميع تعلّم أن القوة التي تُحكم بالخوف تنهار، أما الشجاعة التي تُبنى على الثقة والتعاون فهي التي تصنع الغد.`,
        `في المساء الهادئ بعد انتهاء العاصفة، وقف «${s.hero}» يراقب الأفق نفسه الذي وقف أمامه في بداية الجزء الأول، لكنه لم يعد الفتى الحائر نفسه. اقترب منه «${s.rival}» وربّت على كتفه قائلاً: «هذه المرة، لن أخفي عنك شيئاً بعد اليوم».`,
        `وهكذا تُختتم ملحمة «${s.title}» نهايةً تليق بكل لحظة ترقّبٍ وتوتر، وتبقى الحكاية شاهدةً على أن أعظم الانتصارات لا تبدأ بالسيف أو السحر، بل بقرارٍ شجاع واحد حين يختار الإنسان ألا يستسلم.`
      ]
    };

    function threatText(t) { return t.replace(/^إن /, ''); }

    el('animeModalMeta').textContent = `التصنيف: ${s.genre} • البطل: ${s.hero} • الجزء ${part} من 3 • قراءة مشوّقة (~4 دقائق للفصل)`;
    const bodyHtml = partsText[part].map((p, idx) => {
      if (idx === 3 || idx === 4 || idx === 6) {
        return `<p class="leading-8">${p}</p>`;
      }
      return `<p class="leading-8">${p}</p>`;
    }).join('') +
      `<div class="mt-4 p-3.5 rounded-2xl bg-purple-500/5 border border-purple-500/20 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        <strong class="text-purple-700 dark:text-purple-300">ملخّص المشهد:</strong>
        ${part === 1 ? `انكشف الأثر الغامض وظهر اسم «${s.hero}» على الجدار القديم — التشويق يبدأ الآن!` : part === 2 ? `أنقذ «${s.rival}» خصمه في اللحظة الأخيرة، وانكشف السرّ الأكبر وراء «${s.title}».` : `انتهت الملحمة بانتصار التعاون والشجاعة، وإغلاق كل خيوط «${s.title}» بالكامل.`}
      </div>` +
      `<div class="pt-4 border-t border-[#e8dfd1] dark:border-slate-800 flex items-center justify-between gap-2 text-xs font-bold">
        <span>${part > 1 ? 'أكملت الجزء السابق ✓' : 'بداية الملحمة ✨'}</span>
        ${part < 3 ? `<button type="button" id="animeNextPartBtn" class="px-4 py-2 rounded-xl bg-purple-700 text-white hover:bg-purple-800 transition">تابع الجزء ${part + 1} ←</button>` : '<span class="text-emerald-600 dark:text-emerald-400">نهاية القصة الكاملة 🎉</span>'}
      </div>`;
    el('animeModalBody').innerHTML = bodyHtml;
    el('animeNextPartBtn')?.addEventListener('click', () => {
      runWithAdGate(`أنمي: ${s.title} (الجزء ${part + 1})`, () => openAnimePart(s, part + 1));
    });
    el('animeModal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  el('animeSearchInput')?.addEventListener('input', () => { animePage = 1; renderAnimeGrid(); });
  el('animeModalClose')?.addEventListener('click', () => el('animeModal').classList.add('hidden'));
  el('animeLikeBtn')?.addEventListener('click', (e) => {
    if (!activeAnimeObj) return;
    if (typeof spawnHeartBurst === 'function') spawnHeartBurst(e.clientX || 200, e.clientY || 200, 14);
  });

  // ================= AI SMART ASSISTANT =================
  el('aiToggleBtn')?.addEventListener('click', () => {
    el('aiChatModal').classList.remove('hidden');
    setTimeout(() => el('aiInput')?.focus(), 80);
    if (window.lucide) lucide.createIcons();
  });
  el('aiChatClose')?.addEventListener('click', () => el('aiChatModal').classList.add('hidden'));

  function aiReplyTo(qRaw) {
    const q = qRaw.trim().toLowerCase();
    if (/سلام|مرحب|اهلا|أهلا|hi|hello/.test(q)) {
      return 'أهلاً وسهلاً بك في <strong>موسوعة آفاق</strong>! 😊 كيف أقدر أساعدك اليوم؟ جرب تسألني عن: البرمجة، الأنمي، أسعار الذهب، أوقات الأذان، القرآن، أو أي موضوع تريد البحث عنه.';
    }
    if (/ذهب|دولار|بيتكوين|سعر|عملات|ليره|ليرة/.test(q)) {
      return 'تقدر تتابع الأسعار اللحظية للذهب والدولار والبيتكوين وتحوّل العملات فوراً من قسم <button type="button" onclick="switchMainMode(\'markets\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-indigo-600 dark:text-indigo-300">أسعار السوق</button>!';
    }
    if (/أذان|اذان|صلاة|صلاه|مواقيت/.test(q)) {
      return 'لمعرفة أوقات الأذان الفورية لأي دولة أو مدينة بالعالم افتح قسم <button type="button" onclick="switchMainMode(\'prayer\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-emerald-600 dark:text-emerald-300">أوقات الأذان</button> واكتب اسم مدينتك.';
    }
    if (/قرآن|قران|سورة|سوره|آية/.test(q)) {
      return 'المصحف الشريف كاملاً (114 سورة بالرسم العثماني) جاهز لك في قسم <button type="button" onclick="switchMainMode(\'quran\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-emerald-600 dark:text-emerald-300">القرآن الكريم</button>.';
    }
    if (/حديث|احاديث|أحاديث/.test(q)) {
      return 'تجد الأحاديث النبوية الصحيحة ومصادرها في قسم <button type="button" onclick="switchMainMode(\'hadith\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-teal-600 dark:text-teal-300">700 حديث نبوي</button>.';
    }
    if (/أنمي|انمي|قصة انمي/.test(q)) {
      return 'أضفنا لك <strong>300 قصة أنمي كاملة (كل قصة 3 أجزاء)</strong> في قسم <button type="button" onclick="switchMainMode(\'anime\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-fuchsia-600 dark:text-fuchsia-300">قصص أنمي</button>!';
    }
    if (/برمج|كود|html|css|js|javascript|python/.test(q)) {
      return 'ابدأ رحلتك الآن من الصفر إلى الاحتراف في سلسلة <strong>تعلم البرمجة (20 جزءاً)</strong> داخل قسم المقالات — اضغط هنا لفتحها: <button type="button" onclick="activeCategory=\'programming\';showSavedOnly=false;currentPage=1;switchMainMode(\'articles\');renderAll();el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-indigo-600 dark:text-indigo-300">فتح دورة البرمجة (20 جزءاً)</button>.';
    }
    if (/لعب|ألعاب|العاب|تسلية/.test(q)) {
      return 'استمتع بـ <strong>100 لعبة فورية مجانية</strong> بأسلوب بوكي في <button type="button" onclick="switchMainMode(\'games\');el(\'aiChatModal\').classList.add(\'hidden\')" class="underline font-bold text-purple-600 dark:text-purple-300">صالة الألعاب</button>.';
    }
    if (/تواصل|تلجرام|يوتيوب|Mostafa|مصطفى|صاحب/.test(q)) {
      return 'موسوعة آفاق أسسها <strong>مصطفى من سوريا</strong>! تواصل معه مباشرةً على <a href="https://t.me/IIIEl" target="_blank" rel="noopener noreferrer" class="underline font-bold text-sky-600 dark:text-sky-300">تلجرام (t.me/IIIEl)</a> أو تابع قناته <a href="https://youtube.com/@vip5640?si=-rM4Kon3X9TZg8kh" target="_blank" rel="noopener noreferrer" class="underline font-bold text-red-600 dark:text-red-300">يوتيوب @vip5640</a>.';
    }
    // Live search across ALL articles!
    const hits = ARTICLES.filter(a => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)).slice(0, 4);
    if (hits.length > 0) {
      return 'لقيت لك هذه المقالات المطابقة لسؤالك:<ul class="mt-2 space-y-1.5">' +
        hits.map(h => `<li>• <button type="button" onclick="el('aiChatModal').classList.add('hidden');requestOpenArticle(${h.id})" class="underline font-bold text-[#0f4c5c] dark:text-[#e3b868] text-right">${h.title}</button></li>`).join('') +
        '</ul>';
    }
    return `لم أجد نتيجة مباشرة لـ «${qRaw}» — جرّب كلمة مفتاحية أقصر (مثل: <strong>البرمجة، الذهب، الصداع، سوريا، الأنمي، البيتكوين، النوم</strong>) أو ابحث في شريط البحث العلوي للموسوعة!`;
  }

  async function fetchWikiSummary(query, lang) {
    const sUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=1&utf8=1&format=json&origin=*`;
    const sr = await fetch(sUrl);
    if (!sr.ok) return null;
    const sj = await sr.json();
    const first = sj?.query?.search?.[0];
    if (!first || !first.title) return null;
    const pUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(first.title)}`;
    const pr = await fetch(pUrl);
    if (!pr.ok) return null;
    const pj = await pr.json();
    if (!pj || !pj.extract) return null;
    return {
      title: pj.title || first.title,
      extract: pj.extract.length > 420 ? pj.extract.slice(0, 417) + '...' : pj.extract,
      url: pj.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(first.title)}`,
      lang
    };
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  el('aiChatForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = el('aiInput');
    const txt = (inp?.value || '').trim();
    if (!txt) return;
    inp.value = '';
    const box = el('aiMessages');
    box.insertAdjacentHTML('beforeend', `<div class="p-3 rounded-2xl bg-indigo-600 text-white mr-auto max-w-[85%] text-right">${escHtml(txt)}</div>`);
    box.scrollTop = box.scrollHeight;

    const reply = aiReplyTo(txt);
    const isFallback = typeof reply === 'string' && reply.startsWith('لم أجد نتيجة مباشرة');

    if (!isFallback) {
      setTimeout(() => {
        box.insertAdjacentHTML('beforeend', `<div class="p-3.5 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-700 max-w-[92%] leading-relaxed">${reply}</div>`);
        box.scrollTop = box.scrollHeight;
      }, 200);
      return;
    }

    // Live Wikipedia lookup for general-knowledge questions
    const loadId = 'aiWikiLoad_' + Date.now();
    box.insertAdjacentHTML('beforeend', `<div id="${loadId}" class="p-3 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-700 max-w-[92%] text-xs text-slate-500 dark:text-slate-400">⏳ جاري البحث في ويكيبيديا...</div>`);
    box.scrollTop = box.scrollHeight;

    const hasAr = /[\u0600-\u06FF]/.test(txt);
    let wiki = null;
    try {
      wiki = await fetchWikiSummary(txt, hasAr ? 'ar' : 'en');
      if (!wiki && hasAr) wiki = await fetchWikiSummary(txt, 'en');
      if (!wiki && !hasAr) wiki = await fetchWikiSummary(txt, 'ar');
    } catch (_) {}

    const loader = el(loadId);
    if (wiki) {
      const card = `<div class="p-3.5 rounded-2xl bg-white dark:bg-[#132329] border border-sky-300/60 dark:border-sky-700/60 max-w-[94%] leading-relaxed space-y-2">
        <div class="flex items-center gap-1.5 text-[11px] font-extrabold text-sky-700 dark:text-sky-300">🌐 من ويكيبيديا (${wiki.lang === 'ar' ? 'العربية' : 'English'})</div>
        <div class="font-extrabold text-sm text-[#0f4c5c] dark:text-[#f7dca0]">${escHtml(wiki.title)}</div>
        <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${escHtml(wiki.extract)}</p>
        <a href="${escHtml(wiki.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-300 underline">اقرأ المقال كاملاً على ويكيبيديا ↗</a>
      </div>`;
      if (loader) loader.outerHTML = card;
      else box.insertAdjacentHTML('beforeend', card);
    } else {
      if (loader) loader.outerHTML = `<div class="p-3.5 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-700 max-w-[92%] leading-relaxed">${reply}</div>`;
    }
    box.scrollTop = box.scrollHeight;
  });

  
  // ================= SUBSCRIBE MODAL + AI CHIPS + LUXURY UX =================
  function openSubscribeModal() {
    const m = el('subscribeModal');
    if (!m) return;
    m.classList.remove('hidden');
    if (el('subSuccessMsg')) el('subSuccessMsg').classList.add('hidden');
    if (window.lucide) lucide.createIcons();
  }
  ['openSubscribeBtn', 'tickerSubBtn', 'footerSubOpenBtn'].forEach(id => {
    el(id)?.addEventListener('click', openSubscribeModal);
  });
  el('subscribeCloseBtn')?.addEventListener('click', () => el('subscribeModal')?.classList.add('hidden'));
  el('subscribeModal')?.addEventListener('click', (e) => {
    if (e.target === el('subscribeModal')) el('subscribeModal').classList.add('hidden');
  });
  el('aiChatModal')?.addEventListener('click', (e) => {
    if (e.target === el('aiChatModal')) el('aiChatModal').classList.add('hidden');
  });
  el('subscribeForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = el('subscribeForm');
    const msg = el('subSuccessMsg');
    const btn = form.querySelector('button[type="submit"]');
    const email = (el('subEmailInput')?.value || '').trim().toLowerCase();
    const name = (el('subNameInput')?.value || '').trim().slice(0, 100);
    if (!email) return;

    const origBtn = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = 'جاري التسجيل...'; }
    if (msg) msg.classList.add('hidden');

    let lang = 'ar';
    try { lang = localStorage.getItem('afaq_lang') || 'ar'; } catch (_) {}

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name || '', email, lang })
      });

      if (res.ok || res.status === 201) {
        try {
          const list = JSON.parse(localStorage.getItem('afaq_subscribers') || '[]');
          if (!list.some(x => x.email === email)) {
            list.push({ name, email, date: new Date().toISOString().slice(0, 10) });
            localStorage.setItem('afaq_subscribers', JSON.stringify(list));
          }
        } catch (_) {}
        if (msg) {
          msg.textContent = 'شكراً لاشتراكك في موسوعة آفاق! ❤️ تم تسجيل بريدك بنجاح. تابع صفحتنا على فيسبوك وقناة اليوتيوب بالأسفل ليصلك كل جديد.';
          msg.className = 'p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300/70 text-emerald-800 dark:text-emerald-200 text-xs font-bold text-center';
          msg.classList.remove('hidden');
        }
        form.reset();
        if (typeof spawnHeartBurst === 'function') spawnHeartBurst(window.innerWidth/2, window.innerHeight/2, 16);
      } else if (res.status === 409) {
        if (msg) {
          msg.textContent = 'أنت مشترك مسبقاً في موسوعة آفاق! ❤️ شكراً لمتابعتك الدائمة.';
          msg.className = 'p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-300/70 text-sky-800 dark:text-sky-200 text-xs font-bold text-center';
          msg.classList.remove('hidden');
        }
      } else {
        throw new Error('HTTP ' + res.status);
      }
    } catch (err) {
      if (msg) {
        msg.textContent = 'تعذّر حفظ الاشتراك حالياً، تأكد من اتصال الإنترنت وحاول مرة أخرى.';
        msg.className = 'p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 text-amber-800 dark:text-amber-200 text-xs font-bold text-center';
        msg.classList.remove('hidden');
      }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = origBtn; }
    }
  });

  // Wire AI Quick-Suggestion Chips
  document.querySelectorAll('[data-ai-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      const inp = el('aiInput');
      if (!inp) return;
      inp.value = chip.dataset.aiChip;
      el('aiChatForm')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });
  });

  // Extend AI reply to also handle 50-day challenge & subscribe
  const _origAiReply = aiReplyTo;
  aiReplyTo = function(qRaw) {
    const q = qRaw.trim().toLowerCase();
    if (/50|تحدي|تسجيل|ربح|مبلغ/.test(q)) {
      return 'في الصفحة الرئيسية تجد <strong>تحدي الـ 50 يوم</strong>: سجّل حضورك يومياً حتى تصل إلى 50 يوماً، ثم التقط لقطة شاشة وتواصل معنا على <a href="https://t.me/IIIEl" target="_blank" rel="noopener noreferrer" class="underline font-bold text-sky-600 dark:text-sky-300">تلجرام (@IIIEL)</a> للتواصل وفرصة الربح!';
    }
    if (/اشتراك|اشترك|نشره|نشرة/.test(q)) {
      return 'اضغط هنا لفتح <button type="button" onclick="el(\'aiChatModal\').classList.add(\'hidden\');openSubscribeModal()" class="underline font-bold text-amber-600 dark:text-amber-300">نافذة الاشتراك المجاني</button> أو تابع القناة مباشرةً على يوتيوب @vip5640.';
    }
    return _origAiReply(qRaw);
  };

  // Close open modals with Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      el('aiChatModal')?.classList.add('hidden');
      el('subscribeModal')?.classList.add('hidden');
      el('ownerPinModal')?.classList.add('hidden');
      el('animeModal')?.classList.add('hidden');
    }
  });

  

;/* === script === */

  (function() {
    const btn = document.getElementById('toggleAllCatsBtn');
    const pills = document.getElementById('categoryPills');
    if (btn && pills) {
      let expanded = false;
      btn.addEventListener('click', () => {
        expanded = !expanded;
        pills.classList.toggle('max-h-[126px]', !expanded);
        pills.classList.toggle('max-h-[1200px]', expanded);
        btn.textContent = expanded ? 'إخفاء الزائد' : 'عرض الكل';
      });
    }
  })();


;/* === script === */

  (function() {
    const sb = document.getElementById('bentoStoriesBtn');
    const mb = document.getElementById('bentoMarketsBtn');
    if (sb) sb.addEventListener('click', () => {
      const tab = document.querySelector('#mainModeTabs [data-mode="anime"]');
      if (tab) tab.click();
    });
    if (mb) mb.addEventListener('click', () => {
      const tab = document.querySelector('#mainModeTabs [data-mode="markets"]');
      if (tab) tab.click();
    });
  })();


;/* === script === */

  (function() {
    const modal = document.getElementById('legalModal');
    const closeBtn = document.getElementById('closeLegalModalBtn');
    const doneBtn = document.getElementById('doneLegalModalBtn');
    const panes = {
      privacy: document.getElementById('legalPanePrivacy'),
      terms: document.getElementById('legalPaneTerms'),
      medical: document.getElementById('legalPaneMedical'),
    };
    const activeCls = 'legal-tab-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition bg-[#0f4c5c] text-white';
    const idleCls = 'legal-tab-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition bg-white dark:bg-[#132329] text-slate-700 dark:text-slate-200 border border-[#e4dacb] dark:border-slate-700';

    function switchTab(tab) {
      Object.entries(panes).forEach(([k, el]) => {
        if (el) el.classList.toggle('hidden', k !== tab);
      });
      document.querySelectorAll('.legal-tab-btn').forEach(btn => {
        btn.className = btn.dataset.legalSwitch === tab ? activeCls : idleCls;
      });
    }
    function openModal(tab) {
      if (!modal) return;
      switchTab(tab || 'privacy');
      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }
    function closeModal() {
      if (modal) modal.classList.add('hidden');
    }

    document.querySelectorAll('.open-legal-btn').forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.dataset.legalTab));
    });
    document.querySelectorAll('.legal-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.legalSwitch));
    });
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (doneBtn) doneBtn.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  })();


;/* === script === */

  (function() {
    function openRandomArticle() {
      if (typeof ARTICLES === 'undefined' || !ARTICLES.length) return;
      const pick = ARTICLES[Math.floor(Math.random() * ARTICLES.length)];
      if (pick && typeof requestOpenArticle === 'function') {
        requestOpenArticle(pick.id);
      } else if (pick && typeof openArticleDirect === 'function') {
        openArticleDirect(pick.id);
      }
    }
    const b1 = document.getElementById('randomArticleBtn');
    const b2 = document.getElementById('readerRandomNextBtn');
    if (b1) b1.addEventListener('click', openRandomArticle);
    if (b2) b2.addEventListener('click', openRandomArticle);
  })();


;/* === script === */

  (function() {
    const btn = document.getElementById('snowToggleBtn');
    const shakeBtn = document.getElementById('shakeSnowBtn');
    const canvas = document.getElementById('snowCanvas');
    if (!btn || !canvas) return;
    const ctx = canvas.getContext('2d');

    let active = false;
    let rafId = null;
    let motionBound = false;
    let flakes = [];
    let tiles = [];          // { el, rect, bins[] }
    let fallingPile = [];    // shattered flakes tumbling down on shake
    const BIN_W = 4;
    const MAX_PILE = 7;
    const MAX_SHATTER = 300;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      syncTileRects(true);
    }

    function isTabsVisible() {
      const tabs = document.getElementById('mainModeTabs');
      if (!tabs || tabs.classList.contains('hidden')) return false;
      const r = tabs.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }

    function syncTileRects(resetBins) {
      const els = Array.from(document.querySelectorAll('#siteUpdatesTicker, #snowHintBar, #liveTvCornerBtn, #rewardsCornerBtn, #visitedCountriesBtn, #mainModeTabs > button, #mainModeTabs > a'));
      if (resetBins || tiles.length !== els.length) {
        tiles = els.map(el => {
          const r = el.getBoundingClientRect();
          const nBins = Math.max(6, Math.floor((r.width - 10) / BIN_W));
          return { el, rect: r, bins: new Array(nBins).fill(0) };
        });
      } else {
        for (let i = 0; i < tiles.length; i++) {
          tiles[i].rect = tiles[i].el.getBoundingClientRect();
        }
      }
    }

    function createFlakes() {
      const count = window.innerWidth < 640 ? 75 : 125;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 1.4,
        vy: Math.random() * 1.2 + 0.55,
        vx: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.45 + 0.5,
        wobble: Math.random() * Math.PI * 2,
      }));
    }

    function shakeSnowOff(showMsg) {
      if (!active) return;
      let dropped = 0;
      const onTabs = isTabsVisible();
      for (const t of tiles) {
        const r = t.rect;
        const left = r.left + 5;
        for (let i = 0; i < t.bins.length; i++) {
          const h = t.bins[i];
          if (h > 0.4) {
            if (onTabs && fallingPile.length < MAX_SHATTER) {
              const step = Math.max(1, Math.floor(h / 2));
              for (let k = 0; k < step; k++) {
                fallingPile.push({
                  x: left + i * BIN_W + (Math.random() - 0.5) * 3,
                  y: r.top - Math.random() * h,
                  r: Math.random() * 2.2 + 1.2,
                  vx: (Math.random() - 0.5) * 3.8,
                  vy: Math.random() * 2.4 + 1.2,
                  alpha: 0.94,
                });
                dropped++;
                if (fallingPile.length >= MAX_SHATTER) break;
              }
            }
            t.bins[i] = 0;
          }
        }
      }
      if (showMsg && dropped > 0 && typeof showToast === 'function') {
        showToast('❄️ طاح الثلج!');
      }
    }

    let scrollTick = false;
    window.addEventListener('scroll', () => {
      if (!active || scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        if (active) syncTileRects(false);
        scrollTick = false;
      });
    }, { passive: true });

    let lastShake = 0;
    let lastAx = null, lastAy = null, lastAz = null;
    function onMotion(ev) {
      if (!active) return;
      const acc = ev.accelerationIncludingGravity || ev.acceleration;
      if (!acc) return;
      const x = acc.x || 0, y = acc.y || 0, z = acc.z || 0;
      if (lastAx !== null) {
        const delta = Math.abs(x - lastAx) + Math.abs(y - lastAy) + Math.abs(z - lastAz);
        const now = Date.now();
        if (delta > 18 && now - lastShake > 650) {
          lastShake = now;
          shakeSnowOff(true);
        }
      }
      lastAx = x; lastAy = y; lastAz = z;
    }

    function bindMotion() {
      if (motionBound) return;
      try {
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
          DeviceMotionEvent.requestPermission().then(res => {
            if (res === 'granted' && active && !motionBound) {
              window.addEventListener('devicemotion', onMotion, { passive: true });
              motionBound = true;
            }
          }).catch(() => {});
        } else if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
          window.addEventListener('devicemotion', onMotion, { passive: true });
          motionBound = true;
        }
      } catch (e) {}
    }

    function unbindMotion() {
      if (!motionBound) return;
      try { window.removeEventListener('devicemotion', onMotion); } catch (e) {}
      motionBound = false;
      lastAx = lastAy = lastAz = null;
    }

    function drawSnowColor(isDark, alpha) {
      return isDark
        ? `rgba(235, 248, 255, ${alpha})`
        : `rgba(235, 246, 255, ${Math.min(0.98, alpha + 0.16)})`;
    }

    function tick() {
      if (!active) { rafId = null; return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      const onTabs = isTabsVisible();
      if (onTabs) syncTileRects(false);

      // 1. Falling flakes with swept collision so zero flakes pass through buttons
      ctx.shadowBlur = 0;
      for (const f of flakes) {
        const prevY = f.y;
        f.wobble += 0.016;
        f.x += f.vx + Math.sin(f.wobble) * 0.35;
        f.y += f.vy;

        if (onTabs && f.y > 20 && f.y < canvas.height - 10) {
          for (let ti = 0; ti < tiles.length; ti++) {
            const t = tiles[ti];
            const r = t.rect;
            if (r.width === 0 || r.bottom < 0 || r.top > canvas.height) continue;
            if (f.x >= r.left + 5 && f.x <= r.right - 5) {
              const bi = Math.min(t.bins.length - 1, Math.max(0, Math.floor((f.x - r.left - 5) / BIN_W)));
              const topY = r.top - t.bins[bi];
              // Swept check: did flake cross the top snow surface this frame?
              if (prevY <= r.top + 4 && f.y >= topY - 1.5 && f.y <= r.top + 10) {
                if (t.bins[bi] < MAX_PILE && Math.random() < 0.42) {
                  t.bins[bi] = Math.min(MAX_PILE, t.bins[bi] + f.r * 1.15);
                  // Spread naturally to neighboring bins so snow mounds look soft and full
                  if (bi > 0 && t.bins[bi] - t.bins[bi - 1] > 2.2) t.bins[bi - 1] = Math.min(MAX_PILE, t.bins[bi - 1] + 0.9);
                  if (bi < t.bins.length - 1 && t.bins[bi] - t.bins[bi + 1] > 2.2) t.bins[bi + 1] = Math.min(MAX_PILE, t.bins[bi + 1] + 0.9);
                  // Auto-shed when snow builds up a little so it falls down on its own
                  if (t.bins[bi] >= 4.5 && Math.random() < 0.32 && fallingPile.length < MAX_SHATTER) {
                    const dropH = t.bins[bi];
                    const spanStart = Math.max(0, bi - 2);
                    const spanEnd = Math.min(t.bins.length - 1, bi + 2);
                    for (let si = spanStart; si <= spanEnd; si++) {
                      const sh = t.bins[si];
                      if (sh > 0.6 && fallingPile.length < MAX_SHATTER) {
                        const steps = Math.max(1, Math.floor(sh / 1.8));
                        for (let sk = 0; sk < steps; sk++) {
                          fallingPile.push({
                            x: r.left + 5 + si * BIN_W + (Math.random() - 0.5) * 3,
                            y: r.top - Math.random() * sh,
                            r: Math.random() * 2.0 + 1.2,
                            vx: (Math.random() - 0.5) * 1.4,
                            vy: Math.random() * 1.5 + 0.8,
                            alpha: 0.95,
                          });
                          if (fallingPile.length >= MAX_SHATTER) break;
                        }
                        t.bins[si] = 0;
                      }
                    }
                  }
                }
                f.y = -6;
                f.x = Math.random() * canvas.width;
                break;
              }
            }
          }
        }

        if (f.y > canvas.height + 6) { f.y = -6; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width + 6) f.x = -6;
        if (f.x < -6) f.x = canvas.width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = drawSnowColor(isDark, f.alpha);
        ctx.fill();
      }

      // 2. Settled snow piles glued along the top edge of all mode buttons
      if (onTabs) {
        ctx.shadowBlur = 0;
        const pileFill = isDark ? 'rgba(240, 249, 255, 0.97)' : 'rgba(255, 255, 255, 0.98)';
        const pileRim = isDark ? 'rgba(186, 230, 253, 0.5)' : 'rgba(148, 163, 184, 0.45)';
        for (const t of tiles) {
          const r = t.rect;
          if (r.width === 0 || r.bottom < 0 || r.top > canvas.height + 24) continue;
          const left = r.left + 5;
          for (let i = 0; i < t.bins.length; i++) {
            const h = t.bins[i];
            if (h <= 0.35) continue;
            const cx = left + i * BIN_W + BIN_W * 0.5;
            for (let yy = 0; yy < h; yy += 2.2) {
              const rad = yy + 2.2 >= h ? 2.1 : 2.8;
              ctx.beginPath();
              ctx.arc(cx, r.top - yy - 0.5, rad, 0, Math.PI * 2);
              ctx.fillStyle = pileFill;
              ctx.fill();
              if (yy + 2.2 >= h && !isDark) {
                ctx.strokeStyle = pileRim;
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }

      // 3. Shattered falling snow after shaking phone / pressing S
      ctx.shadowBlur = 0;
      for (let i = fallingPile.length - 1; i >= 0; i--) {
        const p = fallingPile[i];
        p.vy += 0.14;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.008;
        if (p.y > canvas.height + 10 || p.alpha <= 0.04) {
          fallingPile.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = drawSnowColor(isDark, p.alpha);
        ctx.fill();
      }

      if (shakeBtn) {
        let hasPile = false;
        if (onTabs) {
          for (let ti = 0; ti < tiles.length && !hasPile; ti++) {
            const b = tiles[ti].bins;
            for (let bi = 0; bi < b.length; bi++) {
              if (b[bi] > 1.8) { hasPile = true; break; }
            }
          }
        }
        shakeBtn.classList.toggle('hidden', !hasPile);
      }

      if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function setSnow(on) {
      active = !!on;
      try { localStorage.setItem('afaq_snow_on', active ? '1' : '0'); } catch(e) {}
      canvas.classList.toggle('hidden', !active);
      canvas.style.display = active ? 'block' : 'none';
      btn.classList.toggle('ring-2', active);
      btn.classList.toggle('ring-sky-400', active);
      btn.classList.toggle('bg-sky-50', active);
      btn.classList.toggle('dark:bg-sky-900/40', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        resize();
        createFlakes();
        // shake-to-clear removed per user request
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      } else {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        un// shake-to-clear removed per user request
        flakes = [];
        fallingPile = [];
        for (const t of tiles) t.bins.fill(0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (shakeBtn) shakeBtn.classList.add('hidden');
      }
    }

    window.addEventListener('resize', () => { if (active) resize(); });
    // Works on English (S/s), Arabic (س), and any layout via physical KeyS
    window.addEventListener('keydown', (e) => {
      if (active && !e.ctrlKey && !e.metaKey && !e.altKey && (e.code === 'KeyS' || e.key === 's' || e.key === 'S' || e.key === 'س') && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) {
        shakeSnowOff(true);
      }
    });

    if (shakeBtn) {
      shakeBtn.addEventListener('click', () => {
        shakeSnowOff(true);
        shakeBtn.classList.add('hidden');
      });
    }

    btn.addEventListener('click', () => {
      setSnow(!active);
      if (typeof showToast === 'function') {
        showToast(active ? '❄️ تم تشغيل تساقط الثلج' : 'تم إيقاف تساقط الثلج ✓');
      }
    });

    try {
      if (localStorage.getItem('afaq_snow_on') === '1') setSnow(true);
    } catch(e) {}
  })();


;/* === script === */

  (function() {
    const url = 'https://tinyurl.com/bdzz43fz';
    const copyBtn = document.getElementById('copyShortLinkBtn');
    const shareBtn = document.getElementById('shareShortLinkBtn');
    function copyUrl() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          if (typeof showToast === 'function') showToast('تم نسخ رابط موسوعة آفاق ✓');
        }).catch(() => prompt('انسخ الرابط:', url));
      } else {
        prompt('انسخ الرابط:', url);
      }
    }
    if (copyBtn) copyBtn.addEventListener('click', copyUrl);
    if (shareBtn) shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({ title: 'موسوعة آفاق', text: 'تصفح موسوعة آفاق — مقالات وقصص وقرآن وألعاب فورية:', url }).catch(() => {});
      } else {
        copyUrl();
      }
    });
  })();


;/* === script === */

  (function() {
    let allBooks = [];
    let loaded = false;
    let activeCat = 'all';
    let q = '';

    function renderBooks() {
      const grid = document.getElementById('booksGrid');
      if (!grid) return;
      const list = allBooks.filter(b => {
        if (activeCat !== 'all' && b.cat !== activeCat) return false;
        if (q && !(b.title + ' ' + b.author + ' ' + b.summary).toLowerCase().includes(q)) return false;
        return true;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-span-full py-12 text-center text-sm font-bold text-slate-500 dark:text-slate-400">لا توجد كتب مطابقة للبحث.</div>';
        return;
      }
      grid.innerHTML = list.map(b => `
        <a href="books/${b.id}.html" class="group bg-white dark:bg-[#132329] rounded-2xl border border-[#e8dfd1] dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:border-[#c8963e] transition flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-[#966a1c] dark:text-[#f7dca0] text-[11px] font-bold">📚 ${b.catName}</span>
              <span class="text-[11px] text-slate-400 font-semibold">${b.year}</span>
            </div>
            <h3 class="text-base font-extrabold text-[#0f4c5c] dark:text-white group-hover:text-[#c8963e] transition leading-snug mb-1">${b.title}</h3>
            <div class="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">✍️ ${b.author}</div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">${b.summary}</p>
          </div>
          <div class="pt-2 border-t border-[#f0e9dd] dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">
            <span>اقرأ الملخص والأفكار</span>
            <span>←</span>
          </div>
        </a>
      `).join('');
    }

    window.initBooksSection = function() {
      if (loaded) { renderBooks(); return; }
      const grid = document.getElementById('booksGrid');
      if (grid) grid.innerHTML = '<div class="col-span-full py-12 text-center text-sm font-bold text-[#0f4c5c] dark:text-[#e3b868]">جاري تحميل مكتبة الكتب...</div>';
      fetch('data/books.json', { cache: 'default' })
        .then(r => r.json())
        .then(data => {
          allBooks = Array.isArray(data) ? data : [];
          loaded = true;
          renderBooks();
        })
        .catch(() => {
          if (grid) grid.innerHTML = '<div class="col-span-full py-12 text-center text-sm font-bold text-slate-500">تعذّر تحميل الكتب، حاول مجدداً.</div>';
        });
    };

    const sInput = document.getElementById('booksSearchInput');
    if (sInput) sInput.addEventListener('input', () => { q = sInput.value.trim().toLowerCase(); renderBooks(); });

    document.querySelectorAll('.books-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.bcat;
        document.querySelectorAll('.books-cat-btn').forEach(x => {
          const on = x === btn;
          x.classList.toggle('bg-[#c8963e]', on);
          x.classList.toggle('bg-white/15', !on);
        });
        renderBooks();
      });
    });
  })();


;/* === script === */

(function() {
  let ctx = null;
  let master = null;
  let delayNode = null;
  let isPlaying = false;
  let chordTimer = null;
  let noteTimer = null;
  let chordIdx = 0;

  // Peaceful warm reading progression: Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7
  const CHORDS = [
    [174.61, 220.00, 261.63, 329.63],
    [130.81, 196.00, 246.94, 329.63],
    [146.83, 220.00, 261.63, 349.23],
    [116.54, 174.61, 220.00, 293.66]
  ];
  // Soft pentatonic high chimes (F major pentatonic)
  const CHIMES = [349.23, 392.00, 440.00, 523.25, 587.33, 659.25, 698.46];

  function ensureAudio() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0001;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      lp.Q.value = 0.7;

      // Gentle echo for calm atmosphere
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.42;
      const fb = ctx.createGain();
      fb.gain.value = 0.34;
      const wet = ctx.createGain();
      wet.gain.value = 0.28;

      master.connect(lp);
      lp.connect(ctx.destination);
      lp.connect(delayNode);
      delayNode.connect(fb);
      fb.connect(delayNode);
      delayNode.connect(wet);
      wet.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  function playPadChord() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime;
    const notes = CHORDS[chordIdx % CHORDS.length];
    chordIdx++;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480 + i * 60, now);

      const peak = i === 0 ? 0.055 : 0.022;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 2.2);
      g.gain.linearRampToValueAtTime(peak * 0.85, now + 5.2);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 7.4);

      osc.connect(filter);
      filter.connect(g);
      g.connect(master);

      osc.start(now);
      osc.stop(now + 7.6);
    });
  }

  function playSoftChime() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime;
    const freq = CHIMES[Math.floor(Math.random() * CHIMES.length)];
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 3.0);

    // Schedule next gentle chime organically
    noteTimer = setTimeout(playSoftChime, 1800 + Math.random() * 1900);
  }

  function updateUI() {
    const btn = document.getElementById('musicToggleBtn');
    if (!btn) return;
    btn.classList.toggle('music-playing', isPlaying);
    btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    btn.textContent = isPlaying ? '🎶' : '🎵';
    btn.title = isPlaying ? 'إيقاف الموسيقى الهادئة' : 'تشغيل الموسيقى الهادئة 🎵';
  }

  function startMusic() {
    if (!ensureAudio()) {
      if (typeof showToast === 'function') showToast('متصفحك لا يدعم تشغيل الصوت المدمج.');
      return;
    }
    isPlaying = true;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.linearRampToValueAtTime(0.85, now + 1.1);

    playPadChord();
    chordTimer = setInterval(playPadChord, 6800);
    noteTimer = setTimeout(playSoftChime, 900);
    updateUI();
    if (typeof showToast === 'function') showToast('🎵 تم تشغيل الموسيقى الهادئة');
  }

  function stopMusic() {
    isPlaying = false;
    if (chordTimer) { clearInterval(chordTimer); chordTimer = null; }
    if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
    updateUI();
    if (typeof showToast === 'function') showToast('🔇 تم إيقاف الموسيقى');
  }

  const btn = document.getElementById('musicToggleBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      if (isPlaying) stopMusic();
      else startMusic();
    });
  }
})();


;/* === script === */

  (function() {
    const WMO = {
      0: ['صافٍ', '☀️'], 1: ['صافٍ غالباً', '🌤️'], 2: ['غائم جزئياً', '⛅'], 3: ['غائم في أغلب الأحيان', '☁️'],
      45: ['ضباب', '🌫️'], 48: ['ضباب متجمد', '🌫️'],
      51: ['رذاذ خفيف', '🌦️'], 53: ['رذاذ متوسط', '🌦️'], 55: ['رذاذ كثيف', '🌧️'],
      61: ['مطر خفيف', '🌧️'], 63: ['مطر متوسط', '🌧️'], 65: ['مطر غزير', '🌧️'],
      66: ['مطر متجمد', '🌨️'], 67: ['مطر متجمد غزير', '🌨️'],
      71: ['ثلج خفيف', '❄️'], 73: ['ثلج متوسط', '❄️'], 75: ['ثلج كثيف', '❄️'], 77: ['حبوب ثلجية', '❄️'],
      80: ['زخات مطر خفيفة', '🌦️'], 81: ['زخات مطر', '🌧️'], 82: ['زخات مطر غزيرة', '⛈️'],
      85: ['زخات ثلجية', '🌨️'], 86: ['زخات ثلجية كثيفة', '❄️'],
      95: ['عاصفة رعدية', '⛈️'], 96: ['عاصفة مع بَرَد', '⛈️'], 99: ['عاصفة رعدية شديدة', '⛈️']
    };
    const DAYS_AR = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
    const modal = document.getElementById('weatherModal');
    const cityInp = document.getElementById('wxCityInput');
    let wxLoadedOnce = false;

    function fmtHour(iso) {
      const h = parseInt((iso || '').slice(11, 13), 10);
      if (isNaN(h)) return '';
      if (h === 0) return '12 ص';
      if (h < 12) return h + ' ص';
      if (h === 12) return '12 م';
      return (h - 12) + ' م';
    }

    function getWeatherScene(code, isDay) {
      // Returns { svg, bg } matched to live WMO code & day/night (lightweight inline SVG, zero lag)
      if ([95,96,99].includes(code)) {
        return {
          bg: 'linear-gradient(170deg, #2d264b 0%, #1e1c36 52%, #131124 100%)',
          svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><ellipse cx="70" cy="48" rx="38" ry="20" fill="#475569"/><ellipse cx="48" cy="42" rx="22" ry="16" fill="#64748b"/><ellipse cx="90" cy="44" rx="20" ry="14" fill="#334155"/><polygon points="68,62 56,82 68,82 60,104 86,76 72,76 80,62" fill="#facc15"/><line x1="42" y1="68" x2="36" y2="82" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><line x1="94" y1="68" x2="88" y2="82" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/></svg>`
        };
      }
      if ([71,73,75,77,85,86].includes(code)) {
        return {
          bg: 'linear-gradient(170deg, #4b6584 0%, #30475e 52%, #1b2838 100%)',
          svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><ellipse cx="70" cy="46" rx="38" ry="20" fill="#cbd5e1"/><ellipse cx="48" cy="40" rx="22" ry="16" fill="#e2e8f0"/><ellipse cx="90" cy="42" rx="20" ry="14" fill="#94a3b8"/><g fill="#e0f2fe"><circle cx="44" cy="76" r="4"/><circle cx="62" cy="86" r="4.5"/><circle cx="80" cy="74" r="3.5"/><circle cx="96" cy="88" r="4"/><circle cx="52" cy="96" r="3"/><circle cx="76" cy="98" r="3.5"/></g></svg>`
        };
      }
      if ([51,53,55,61,63,65,66,67,80,81,82].includes(code)) {
        return {
          bg: 'linear-gradient(170deg, #354b66 0%, #243447 52%, #15202b 100%)',
          svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><ellipse cx="70" cy="44" rx="38" ry="20" fill="#64748b"/><ellipse cx="48" cy="38" rx="22" ry="16" fill="#94a3b8"/><ellipse cx="90" cy="40" rx="20" ry="14" fill="#475569"/><g stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"><line x1="44" y1="68" x2="36" y2="86"/><line x1="62" y1="70" x2="54" y2="90"/><line x1="80" y1="68" x2="72" y2="86"/><line x1="96" y1="72" x2="88" y2="92"/></g></svg>`
        };
      }
      if ([45,48].includes(code)) {
        return {
          bg: 'linear-gradient(170deg, #525d6b 0%, #3a434f 52%, #242a33 100%)',
          svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><g fill="#cbd5e1" opacity="0.85"><rect x="24" y="34" width="92" height="9" rx="4.5"/><rect x="14" y="50" width="112" height="9" rx="4.5" opacity="0.7"/><rect x="28" y="66" width="84" height="9" rx="4.5" opacity="0.55"/><rect x="40" y="82" width="60" height="8" rx="4" opacity="0.4"/></g></svg>`
        };
      }
      if (code === 0 || code === 1) {
        if (isDay === 0) {
          return {
            bg: 'linear-gradient(170deg, #2b2d52 0%, #1d1f3d 52%, #111329 100%)',
            svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><path d="M76 22 A30 30 0 1 0 100 68 A24 24 0 1 1 76 22Z" fill="#facc15"/><circle cx="34" cy="30" r="2.6" fill="#fef08a"/><circle cx="108" cy="26" r="2.2" fill="#fef08a"/><circle cx="42" cy="78" r="2" fill="#e0f2fe"/><circle cx="104" cy="82" r="2.6" fill="#fef08a"/></svg>`
          };
        }
        return {
          bg: 'linear-gradient(170deg, #2563a8 0%, #1d4e89 55%, #163761 100%)',
          svg: `<svg viewBox="0 0 140 110" class="w-full h-full"><circle cx="70" cy="55" r="26" fill="#facc15"/><g stroke="#fde047" stroke-width="4" stroke-linecap="round"><line x1="70" y1="14" x2="70" y2="23"/><line x1="70" y1="87" x2="70" y2="96"/><line x1="29" y1="55" x2="38" y2="55"/><line x1="102" y1="55" x2="111" y2="55"/><line x1="41" y1="26" x2="47" y2="32"/><line x1="93" y1="78" x2="99" y2="84"/><line x1="99" y1="26" x2="93" y2="32"/><line x1="47" y1="78" x2="41" y2="84"/></g></svg>`
        };
      }
      // Partly cloudy / Cloudy
      return {
        bg: isDay === 0
          ? 'linear-gradient(170deg, #3e425e 0%, #2c2f47 52%, #1d2033 100%)'
          : 'linear-gradient(170deg, #525c75 0%, #3d465c 52%, #283042 100%)',
        svg: isDay === 0
          ? `<svg viewBox="0 0 140 110" class="w-full h-full"><path d="M90 22 A16 16 0 1 0 104 46 A13 13 0 1 1 90 22Z" fill="#facc15"/><ellipse cx="64" cy="64" rx="38" ry="18" fill="#cbd5e1"/><ellipse cx="44" cy="56" rx="20" ry="15" fill="#e2e8f0"/><ellipse cx="82" cy="58" rx="18" ry="13" fill="#94a3b8"/></svg>`
          : `<svg viewBox="0 0 140 110" class="w-full h-full"><circle cx="88" cy="40" r="20" fill="#facc15"/><ellipse cx="62" cy="64" rx="38" ry="18" fill="#f1f5f9"/><ellipse cx="44" cy="56" rx="20" ry="15" fill="#ffffff"/><ellipse cx="82" cy="58" rx="18" ry="13" fill="#cbd5e1"/></svg>`
      };
    }

    function wmoInfo(code, isDay) {
      const base = WMO[code] || ['متقلّب', '🌤️'];
      if (isDay === 0 && code === 0) return ['سماء صافية ليلاً', '🌙'];
      if (isDay === 0 && code === 1) return ['صافٍ غالباً ليلاً', '🌙'];
      return base;
    }

    async function loadWeatherByCoords(lat, lon, displayName) {
      document.getElementById('wxCondText').textContent = 'جاري التحديث...';
      document.getElementById('wxCityLabel').textContent = displayName || 'موقعي';
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=7`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const d = await res.json();
        const cur = d.current;
        const daily = d.daily;
        const hourly = d.hourly;
        const [cond, icon] = wmoInfo(cur.weather_code, cur.is_day);
        const hi0 = Math.round(daily.temperature_2m_max[0]);
        const lo0 = Math.round(daily.temperature_2m_min[0]);
        const feels = Math.round(cur.apparent_temperature);
        const nowT = Math.round(cur.temperature_2m);

        const scene = getWeatherScene(cur.weather_code, cur.is_day);
        modal.style.background = scene.bg;
        const artBox = document.getElementById('wxHeroArt');
        if (artBox) artBox.innerHTML = scene.svg;
        document.getElementById('wxTempNow').textContent = nowT + '°';
        document.getElementById('wxCondText').textContent = cond + ' ' + icon;
        document.getElementById('wxHiLoFeels').textContent = `${hi0}° / ${lo0}°  •  درجة الحرارة كأنها ${feels}°`;
        document.getElementById('wxHumidity').textContent = `💧 الرطوبة: ${cur.relative_humidity_2m}%`;
        document.getElementById('wxWind').textContent = `💨 الرياح: ${Math.round(cur.wind_speed_10m)} كم/س`;
        const sr = (daily.sunrise && daily.sunrise[0]) ? daily.sunrise[0].slice(11, 16) : '—';
        document.getElementById('wxSunrise').textContent = `🌅 الشروق: ${sr}`;

        const maxRainToday = daily.precipitation_probability_max ? (daily.precipitation_probability_max[0] || 0) : 0;
        document.getElementById('wxSummaryLine').textContent =
          `${cond}. العظمى ${hi0}° والصغرى ${lo0}° مئوية${maxRainToday >= 25 ? ` — احتمال هطول أمطار حتى ${maxRainToday}% اليوم.` : '.'}`;

        // Next 12 hours starting from current hour
        let startIdx = 0;
        if (cur.time && hourly.time) {
          const curHourPrefix = cur.time.slice(0, 13);
          const found = hourly.time.findIndex(t => t.slice(0, 13) === curHourPrefix);
          if (found >= 0) startIdx = found;
        }
        const sliceLen = Math.min(12, hourly.time.length - startIdx);
        const pts = [];
        let stripHtml = '';
        for (let i = 0; i < sliceLen; i++) {
          const idx = startIdx + i;
          const t = Math.round(hourly.temperature_2m[idx]);
          const pr = hourly.precipitation_probability[idx] || 0;
          const [, hIcon] = wmoInfo(hourly.weather_code[idx], 1);
          pts.push(t);
          stripHtml += `
            <div class="shrink-0 w-12 text-center space-y-1">
              <div class="text-[11px] text-white/75 font-bold">${i === 0 ? 'الآن' : fmtHour(hourly.time[idx])}</div>
              <div class="text-lg leading-none">${hIcon}</div>
              <div class="text-sm font-black">${t}°</div>
              <div class="text-[10px] text-sky-200 font-bold">💧${pr}%</div>
            </div>`;
        }
        document.getElementById('wxHourlyStrip').innerHTML = stripHtml;

        // Smooth inline SVG curve
        if (pts.length > 1) {
          const minP = Math.min(...pts) - 1;
          const maxP = Math.max(...pts) + 1;
          const W = 400, H = 40, span = Math.max(1, maxP - minP);
          const coords = pts.map((v, i) => {
            const x = Math.round((i / (pts.length - 1)) * (W - 24)) + 12;
            const y = Math.round(H - 8 - ((v - minP) / span) * (H - 16));
            return [x, y];
          });
          const pathD = coords.map((c, i) => (i === 0 ? `M${c[0]},${c[1]}` : `L${c[0]},${c[1]}`)).join(' ');
          const dots = coords.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="3" fill="#fde047"/>`).join('');
          document.getElementById('wxCurveWrap').innerHTML =
            `<svg viewBox="0 0 ${W} ${H}" class="w-full h-full" preserveAspectRatio="none"><path d="${pathD}" fill="none" stroke="#facc15" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
        }

        // Smart Tip
        let tipT = 'طقس معتدل ولطيف', tipD = 'الأجواء مناسبة للخروج وقضاء مشاويرك براحة.';
        if (maxRainToday >= 40) { tipT = 'احمل مظلة ☔'; tipD = `احتمال هطول الأمطار اليوم مرتفع (${maxRainToday}%)، يُنصح بأخذ مظلة معك.`; }
        else if (nowT <= 8) { tipT = 'أجواء باردة 🧥'; tipD = `الحرارة ${nowT}° وتشعر كأنها ${feels}° — ارتدِ ملابس دافئة.`; }
        else if (nowT >= 32) { tipT = 'حرارة مرتفعة 🧴'; tipD = 'أكثر من شرب الماء وتجنّب أشعة الشمس المباشرة وقت الظهيرة.'; }
        document.getElementById('wxTipTitle').textContent = tipT;
        document.getElementById('wxTipDesc').textContent = tipD;

        // 7-Day Forecast
        let dHtml = '';
        for (let i = 0; i < daily.time.length; i++) {
          const dt = new Date(daily.time[i] + 'T12:00:00');
          const label = i === 0 ? 'اليوم' : (i === 1 ? 'غداً' : DAYS_AR[dt.getDay()]);
          const [, dIcon] = wmoInfo(daily.weather_code[i], 1);
          const pr = daily.precipitation_probability_max ? (daily.precipitation_probability_max[i] || 0) : 0;
          const dMax = Math.round(daily.temperature_2m_max[i]);
          const dMin = Math.round(daily.temperature_2m_min[i]);
          dHtml += `
            <div class="flex items-center justify-between text-xs sm:text-sm py-1 border-b border-white/10 last:border-b-0">
              <span class="w-16 font-bold">${label}</span>
              <span class="text-sky-200 text-xs font-bold w-12">💧 ${pr}%</span>
              <span class="text-base">${dIcon}</span>
              <span class="w-16 text-left font-black">${dMax}° <span class="text-white/60 font-medium">${dMin}°</span></span>
            </div>`;
        }
        document.getElementById('wxDailyList').innerHTML = dHtml;
        wxLoadedOnce = true;
      } catch (e) {
        document.getElementById('wxCondText').textContent = 'تعذّر جلب الطقس حالياً';
        document.getElementById('wxSummaryLine').textContent = 'تحقّق من الاتصال بالإنترنت وحاول البحث مرة أخرى.';
      }
    }

    async function searchCity(q) {
      const name = (q || '').trim();
      if (!name) return;
      document.getElementById('wxCondText').textContent = 'جاري البحث عن المدينة...';
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=ar&format=json`);
        const g = await res.json();
        if (!g.results || !g.results.length) {
          document.getElementById('wxCondText').textContent = 'لم يتم العثور على المدينة';
          document.getElementById('wxSummaryLine').textContent = 'جرّب كتابة اسم المدينة بالإنجليزية أو العربية (مثل: Damascus, Istanbul, Riyadh, Konya).';
          return;
        }
        const r = g.results[0];
        const label = r.country ? `${r.name}، ${r.country}` : r.name;
        try { localStorage.setItem('afaq_weather_city', JSON.stringify({ lat: r.latitude, lon: r.longitude, label })); } catch (e) {}
        loadWeatherByCoords(r.latitude, r.longitude, label);
      } catch (e) {
        document.getElementById('wxCondText').textContent = 'تعذّر البحث عن المدينة';
      }
    }

    function openWeatherModal() {
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (typeof mountAdSlot === 'function') mountAdSlot('weather');
      if (!wxLoadedOnce) {
        let saved = null;
        try { saved = JSON.parse(localStorage.getItem('afaq_weather_city') || 'null'); } catch (e) {}
        if (saved && saved.lat && saved.lon) {
          loadWeatherByCoords(saved.lat, saved.lon, saved.label);
        } else {
          loadWeatherByCoords(37.8746, 32.4932, 'قونية، تركيا');
        }
      }
    }
    function closeWeatherModal() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      if (typeof mountAdSlot === 'function') mountAdSlot('home');
    }

    const wb = document.getElementById('bentoWeatherBtn');
    if (wb) wb.addEventListener('click', openWeatherModal);
    document.getElementById('wxCloseBtn').addEventListener('click', closeWeatherModal);
    document.getElementById('wxSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      searchCity(cityInp.value);
    });
    document.getElementById('wxGeoBtn').addEventListener('click', () => {
      if (!navigator.geolocation) {
        document.getElementById('wxSummaryLine').textContent = 'متصفحك لا يدعم تحديد الموقع تلقائياً.';
        return;
      }
      document.getElementById('wxCondText').textContent = 'جاري تحديد موقعك...';
      navigator.geolocation.getCurrentPosition(
        (pos) => loadWeatherByCoords(pos.coords.latitude, pos.coords.longitude, 'موقعي الحالي'),
        () => { document.getElementById('wxSummaryLine').textContent = 'تم رفض إذن الموقع — يمكنك البحث باسم المدينة يدوياً.'; }
      );
    });
  })();


;/* === script === */

  window.closeAfaqModal = function(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('hidden');
    document.body.style.overflow = '';
    if (typeof mountAdSlot === 'function') mountAdSlot('home');
  };
  function openAfaqModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const map = { toolsModal:'tools', quizModal:'quiz', qrModal:'qr' };
    if (map[id] && typeof mountAdSlot === 'function') mountAdSlot(map[id]);
  }
  ['toolsModal','quizModal','azkarModal','qrModal'].forEach(id => {
    const m = document.getElementById(id);
    if (m) m.addEventListener('click', (e) => { if (e.target === m) window.closeAfaqModal(id); });
  });

  // ---- 1) SMART TOOLS ----
  document.getElementById('bentoToolsBtn')?.addEventListener('click', () => openAfaqModal('toolsModal'));
  document.querySelectorAll('.tool-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.ttab;
      document.querySelectorAll('.tool-tab-btn').forEach(b => {
        b.className = 'tool-tab-btn py-2 rounded-xl ' + (b === btn ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200');
      });
      document.querySelectorAll('.tool-pane').forEach(p => p.classList.add('hidden'));
      document.getElementById('ttab-' + t)?.classList.remove('hidden');
    });
  });
  document.getElementById('calcAgeBtn')?.addEventListener('click', () => {
    const v = document.getElementById('toolDob').value;
    const box = document.getElementById('ageResult');
    if (!v) return;
    const dob = new Date(v + 'T00:00:00');
    const now = new Date();
    if (dob > now) { box.textContent = 'اختر تاريخاً في الماضي!'; box.classList.remove('hidden'); return; }
    let y = now.getFullYear() - dob.getFullYear();
    let mo = now.getMonth() - dob.getMonth();
    let d = now.getDate() - dob.getDate();
    if (d < 0) { mo--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (mo < 0) { y--; mo += 12; }
    let nextBd = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBd < now) nextBd.setFullYear(now.getFullYear() + 1);
    const daysLeft = Math.ceil((nextBd - now) / 86400000);
    box.innerHTML = `عمرك: <strong class="text-emerald-700 dark:text-emerald-300">${y} سنة، ${mo} شهر، ${d} يوم</strong><br><span class="text-xs text-slate-500 dark:text-slate-300">باقي على عيد ميلادك القادم: ${daysLeft} يوم 🎉</span>`;
    box.classList.remove('hidden');
  });
  document.getElementById('calcBmiBtn')?.addEventListener('click', () => {
    const h = parseFloat(document.getElementById('bmiHeight').value) / 100;
    const w = parseFloat(document.getElementById('bmiWeight').value);
    const box = document.getElementById('bmiResult');
    if (!h || !w || h <= 0) return;
    const bmi = w / (h * h);
    let label = 'وزن مثالي ✅';
    if (bmi < 18.5) label = 'نحافة — حاول تحسين التغذية';
    else if (bmi >= 25 && bmi < 30) label = 'زيادة وزن خفيفة';
    else if (bmi >= 30) label = 'سمنة — يُنصح باستشارة مختص';
    box.innerHTML = `مؤشر كتلة الجسم: <strong class="text-emerald-700 dark:text-emerald-300">${bmi.toFixed(1)}</strong><br><span class="text-xs">${label}</span>`;
    box.classList.remove('hidden');
  });
  document.getElementById('calcZakatBtn')?.addEventListener('click', () => {
    const amt = parseFloat(document.getElementById('zakatAmt').value);
    const box = document.getElementById('zakatResult');
    if (!amt || amt <= 0) return;
    const z = amt * 0.025;
    box.innerHTML = `مقدار الزكاة (2.5%): <strong class="text-amber-700 dark:text-amber-300">${z.toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong><br><span class="text-[11px] text-slate-500 dark:text-slate-300">تجب إذا بلغ المال نصاب 85 جرام ذهب وحال عليه الحول.</span>`;
    box.classList.remove('hidden');
  });
  document.getElementById('calcUnitBtn')?.addEventListener('click', () => {
    const v = parseFloat(document.getElementById('unitVal').value);
    const tp = document.getElementById('unitType').value;
    const box = document.getElementById('unitResult');
    if (isNaN(v)) return;
    const map = {
      km2mi: [v * 0.621371, 'ميل'], mi2km: [v * 1.60934, 'كم'],
      kg2lb: [v * 2.20462, 'باوند'], lb2kg: [v * 0.453592, 'كغ'],
      c2f:   [v * 9 / 5 + 32, '°F'], f2c: [(v - 32) * 5 / 9, '°C']
    };
    const [res, unit] = map[tp];
    box.textContent = `= ${res.toFixed(2)} ${unit}`;
    box.classList.remove('hidden');
  });

  // ---- 2) DAILY QUIZ ----
  const QUIZ_Q = [
    {"q": "ما هي أطول سورة في القرآن الكريم؟", "opts": ["سورة آل عمران", "سورة البقرة", "سورة النساء", "سورة المائدة"], "a": 1},
    {"q": "كم عدد سور القرآن الكريم؟", "opts": ["112", "114", "116", "120"], "a": 1},
    {"q": "ما هي السورة التي تعدل ثلث القرآن؟", "opts": ["الفاتحة", "الإخلاص", "يس", "الكهف"], "a": 1},
    {"q": "ما هي السورة التي لا تبدأ بالبسملة؟", "opts": ["التوبة", "الأنفال", "هود", "الحديد"], "a": 0},
    {"q": "في أي سورة وردت البسملة مرتين؟", "opts": ["القصص", "النمل", "الرحمن", "الملك"], "a": 1},
    {"q": "ما هو أول بيت وُضع للناس للعبادة؟", "opts": ["المسجد النبوي", "المسجد الأقصى", "الكعبة المشرفة", "مسجد قباء"], "a": 2},
    {"q": "كم عدد أجزاء القرآن الكريم؟", "opts": ["20", "25", "30", "40"], "a": 2},
    {"q": "ما هي ليلة القدر التي هي خير من ألف شهر في أي شهر تكون؟", "opts": ["شعبان", "رمضان", "شوال", "محرم"], "a": 1},
    {"q": "من هو أول نبي في التاريخ؟", "opts": ["نوح عليه السلام", "إبراهيم عليه السلام", "آدم عليه السلام", "إدريس عليه السلام"], "a": 2},
    {"q": "ما اسم الغار الذي كان يتعبّد فيه النبي ﷺ قبل البعثة؟", "opts": ["غار ثور", "غار حراء", "غار أُحد", "غار رضوى"], "a": 1},
    {"q": "ما هي أقصر سورة في القرآن الكريم؟", "opts": ["الفلق", "النصر", "الكوثر", "العصر"], "a": 2},
    {"q": "في أي مدينة وُلد النبي محمد ﷺ؟", "opts": ["المدينة المنورة", "مكة المكرمة", "الطائف", "القدس"], "a": 1},
    {"q": "كم عدد أركان الإسلام؟", "opts": ["4", "5", "6", "7"], "a": 1},
    {"q": "كم عدد أركان الإيمان؟", "opts": ["4", "5", "6", "7"], "a": 2},
    {"q": "ما اسم الناقة التي أُرسلت لقوم ثمود؟", "opts": ["ناقة صالح عليه السلام", "ناقة هود", "ناقة شعيب", "ناقة لوط"], "a": 0},
    {"q": "من هو أول مؤذن في الإسلام؟", "opts": ["عمر بن الخطاب", "بلال بن رباح", "أبو بكر الصديق", "سلمان الفارسي"], "a": 1},
    {"q": "ما هي السورة التي تُسمى عروس القرآن؟", "opts": ["الرحمن", "الملك", "الواقعة", "المريم"], "a": 0},
    {"q": "ما هي الغزوة التي كانت أول معركة كبرى في الإسلام؟", "opts": ["أُحد", "بدر", "الخندق", "خيبر"], "a": 1},
    {"q": "كم سنة استمرت دعوة النبي ﷺ في مكة والمدينة؟", "opts": ["18 سنة", "20 سنة", "23 سنة", "27 سنة"], "a": 2},
    {"q": "من هو الصحابي الذي لُقّب بسيف الله المسلول؟", "opts": ["خالد بن الوليد", "علي بن أبي طالب", "سعد بن أبي وقاص", "عمرو بن العاص"], "a": 0},
    {"q": "ما هو أكبر كوكب في المجموعة الشمسية؟", "opts": ["زحل", "المريخ", "المشتري", "الأرض"], "a": 2},
    {"q": "أي غاز تتنفسه النباتات لصنع غذائها؟", "opts": ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيليوم"], "a": 2},
    {"q": "ما هو المعدن السائل في درجة حرارة الغرفة؟", "opts": ["الذهب", "الزئبق", "الفضة", "النحاس"], "a": 1},
    {"q": "كم عدد عظام جسم الإنسان البالغ؟", "opts": ["196", "206", "216", "226"], "a": 1},
    {"q": "ما هو العضو المسؤول عن ضخ الدم في الجسم؟", "opts": ["الرئة", "الكبد", "القلب", "الكلية"], "a": 2},
    {"q": "ما هو الكوكب المعروف بالكوكب الأحمر؟", "opts": ["الزهرة", "المريخ", "عطارد", "نبتون"], "a": 1},
    {"q": "ما هي وحدة قياس شدة التيار الكهربائي؟", "opts": ["الفولت", "الأوم", "الأمبير", "الواط"], "a": 2},
    {"q": "ما هو أسرع شيء في الكون؟", "opts": ["الصوت", "الضوء", "الرياح", "البرق وحده"], "a": 1},
    {"q": "ما هي أقرب نجمة إلى الأرض بعد الشمس؟", "opts": ["الشعرى اليمانية", "بروكسيما سنتوري", "النجم القطبي", "سهيل"], "a": 1},
    {"q": "ما هو الغاز الأكثر وفرة في الغلاف الجوي للأرض؟", "opts": ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الأرغون"], "a": 2},
    {"q": "ما اسم أكبر عضو في جسم الإنسان؟", "opts": ["الكبد", "الجلد", "الدماغ", "الرئتان"], "a": 1},
    {"q": "في أي درجة مئوية يغلي الماء عند مستوى سطح البحر؟", "opts": ["90°", "95°", "100°", "110°"], "a": 2},
    {"q": "ما هي فصيلة الدم التي تُسمى الواهب العام؟", "opts": ["AB+", "A-", "O-", "B+"], "a": 2},
    {"q": "كم عدد أسنان الإنسان البالغ عادةً؟", "opts": ["28", "30", "32", "36"], "a": 2},
    {"q": "ما هو أقسى معدن طبيعي على الأرض؟", "opts": ["الحديد", "الألماس", "الكوارتز", "التيتانيوم"], "a": 1},
    {"q": "ما هو الكوكب الأقرب إلى الشمس؟", "opts": ["الزهرة", "عطارد", "المريخ", "الأرض"], "a": 1},
    {"q": "كم عدد حجرات قلب الإنسان؟", "opts": ["2", "3", "4", "5"], "a": 2},
    {"q": "أي فيتامين يُنتجه الجسم عند التعرّض للشمس؟", "opts": ["فيتامين A", "فيتامين B12", "فيتامين C", "فيتامين D"], "a": 3},
    {"q": "ما هو العنصر الكيميائي الذي رمزه Fe؟", "opts": ["الذهب", "الحديد", "الفضة", "الفلور"], "a": 1},
    {"q": "ما اسم الجهاز الذي يقيس الزلازل؟", "opts": ["البارومتر", "السيزموجراف", "الأنيمومتر", "الثيرمومتر"], "a": 1},
    {"q": "ما هي عاصمة اليابان؟", "opts": ["سيول", "أوساكا", "طوكيو", "بكين"], "a": 2},
    {"q": "ما هي أصغر دولة في العالم من حيث المساحة؟", "opts": ["موناكو", "الفاتيكان", "مالطا", "البحرين"], "a": 1},
    {"q": "ما هو أكبر محيط على وجه الأرض؟", "opts": ["الأطلسي", "الهندي", "الهادئ", "المتجمد"], "a": 2},
    {"q": "في أي قارة تقع صحراء الربع الخالي؟", "opts": ["أفريقيا", "آسيا", "أوروبا", "أستراليا"], "a": 1},
    {"q": "ما هي أكبر دولة في العالم من حيث المساحة؟", "opts": ["كندا", "الصين", "الولايات المتحدة", "روسيا"], "a": 3},
    {"q": "ما هو أطول نهر في العالم غالباً ما يُصنّف بالأطول؟", "opts": ["الأمازون", "النيل", "اليانغتسي", "المسيسيبي"], "a": 1},
    {"q": "ما هي عاصمة تركيا؟", "opts": ["إسطنبول", "أنقرة", "إزمير", "قونية"], "a": 1},
    {"q": "ما هي عاصمة سوريا؟", "opts": ["حلب", "حمص", "دمشق", "اللاذقية"], "a": 2},
    {"q": "ما هي أعلى قمة جبلية في العالم؟", "opts": ["كليمنجارو", "إفرست", "ألب", "K2"], "a": 1},
    {"q": "في أي دولة تقع مدينة البتراء الأثرية؟", "opts": ["مصر", "الأردن", "العراق", "سوريا"], "a": 1},
    {"q": "ما هي عاصمة مصر؟", "opts": ["الإسكندرية", "القاهرة", "أسوان", "الجيزة"], "a": 1},
    {"q": "ما هو البحر الذي لا يحتوي على أسماك لكثرة ملوحته؟", "opts": ["البحر الأحمر", "البحر الميت", "البحر الأسود", "بحر العرب"], "a": 1},
    {"q": "ما هي عاصمة المملكة العربية السعودية؟", "opts": ["جدة", "مكة", "الرياض", "الدمام"], "a": 2},
    {"q": "ما هي الدولة التي تشتهر ببرج إيفل؟", "opts": ["إيطاليا", "فرنسا", "إسبانيا", "بريطانيا"], "a": 1},
    {"q": "كم عدد قارات العالم؟", "opts": ["5", "6", "7", "8"], "a": 2},
    {"q": "ما هي عاصمة إيطاليا؟", "opts": ["ميلانو", "روما", "البندقية", "نابولي"], "a": 1},
    {"q": "في أي قارة تقع البرازيل؟", "opts": ["أمريكا الشمالية", "أمريكا الجنوبية", "أفريقيا", "أوروبا"], "a": 1},
    {"q": "ما هي عملة المملكة المتحدة؟", "opts": ["اليورو", "الدولار", "الجنيه الإسترليني", "الفرنك"], "a": 2},
    {"q": "أي مضيق يفصل بين أوروبا وأفريقيا؟", "opts": ["مضيق هرمز", "مضيق جبل طارق", "مضيق باب المندب", "مضيق البوسفور"], "a": 1},
    {"q": "ما هي عاصمة المغرب؟", "opts": ["الدار البيضاء", "مراكش", "الرباط", "فاس"], "a": 2},
    {"q": "من هو مؤلف كتاب 'مقدمة ابن خلدون'؟", "opts": ["ابن سينا", "عبد الرحمن بن خلدون", "الفارابي", "الغزالي"], "a": 1},
    {"q": "ما هي الحضارة التي بنت الأهرامات في الجيزة؟", "opts": ["البابلية", "المصرية القديمة", "الفينيقية", "السومرية"], "a": 1},
    {"q": "من هو مخترع المصباح الكهربائي العملي الأول؟", "opts": ["نيكولا تسلا", "توماس إديسون", "غراهام بيل", "آينشتاين"], "a": 1},
    {"q": "من هو العالم المسلم المعروف بلقب 'أبو الجبر'؟", "opts": ["ابن الهيثم", "الخوارزمي", "جابر بن حيان", "البيروني"], "a": 1},
    {"q": "من هو مؤلف كتاب 'القانون في الطب'؟", "opts": ["الرازي", "ابن سينا", "الزهراوي", "ابن النفيس"], "a": 1},
    {"q": "ما اسم أقدم جامعة مستمرة في العالم (تأسست بالمغرب)؟", "opts": ["الأزهر", "القرويين", "الزيتونة", "أكسفورد"], "a": 1},
    {"q": "من هو مكتشف الدورة الدموية الصغرى؟", "opts": ["ابن النفيس", "ابن سينا", "ويليام هارفي", "الرازي"], "a": 0},
    {"q": "كم عدد حروف اللغة العربية؟", "opts": ["26", "27", "28", "30"], "a": 2},
    {"q": "ما هي الدولة التي تُعرف ببلاد ما بين النهرين قديماً؟", "opts": ["مصر", "العراق", "إيران", "لبنان"], "a": 1},
    {"q": "من الذي اخترع الهاتف؟", "opts": ["ماركوني", "ألكسندر غراهام بيل", "فاراداي", "نيوتن"], "a": 1},
    {"q": "ما هي اللغة الرسمية في البرازيل؟", "opts": ["الإسبانية", "البرتغالية", "الإنجليزية", "الفرنسية"], "a": 1},
    {"q": "في أي سنة هبط أول إنسان على سطح القمر؟", "opts": ["1961", "1965", "1969", "1974"], "a": 2},
    {"q": "ما هو الحرف الذي لا يوجد في اللغة الإنجليزية؟", "opts": ["ث", "ض", "خ", "كلها معاً"], "a": 3},
    {"q": "من هو القائد المسلم الذي فتح الأندلس عام 92 هـ؟", "opts": ["طارق بن زياد", "عقبة بن نافع", "صلاح الدين", "عمرو بن العاص"], "a": 0},
    {"q": "من هو مؤسس علم البصريات الحديث ومؤلف كتاب المناظر؟", "opts": ["الحسن بن الهيثم", "الكندي", "الإدريسي", "البتاني"], "a": 0},
    {"q": "كم عدد ألوان قوس قزح؟", "opts": ["5", "6", "7", "8"], "a": 2},
    {"q": "ما هو أسرع حيوان بري في العالم؟", "opts": ["الأسد", "الفهد الصيّاد", "الذئب", "الحصان"], "a": 1},
    {"q": "كم دقيقة في اليوم الكامل؟", "opts": ["1,240", "1,440", "1,640", "1,000"], "a": 1},
    {"q": "ما هو أكبر حيوان على وجه الأرض؟", "opts": ["الفيل الأفريقي", "الحوت الأزرق", "الزرافة", "القرش الأبيض"], "a": 1},
    {"q": "ما هو الحيوان الذي يُسمى بسفينة الصحراء؟", "opts": ["الحصان", "الجمل", "الظبي", "النعامة"], "a": 1},
    {"q": "كم عدد لاعبي فريق كرة القدم في الملعب؟", "opts": ["9", "10", "11", "12"], "a": 2},
    {"q": "كل كم سنة تُقام بطولة كأس العالم لكرة القدم؟", "opts": ["سنتين", "3 سنوات", "4 سنوات", "5 سنوات"], "a": 2},
    {"q": "ما هو الطائر الوحيد الذي يستطيع الطيران إلى الخلف؟", "opts": ["النسر", "الطنان", "الغراب", "الببغاء"], "a": 1},
    {"q": "كم عدد قلوب الأخطبوط؟", "opts": ["1", "2", "3", "4"], "a": 2},
    {"q": "ماذا تعني اختصاراً كلمة CPU في الحاسوب؟", "opts": ["ذاكرة التخزين", "وحدة المعالجة المركزية", "بطاقة الشبكة", "اللوحة الأم"], "a": 1},
    {"q": "ماذا تعني اختصاراً كلمة HTML؟", "opts": ["لغة ترميز النص الفائق", "برنامج تصميم صور", "بروتوكول إنترنت", "نظام تشغيل"], "a": 0},
    {"q": "ما هو اسم أول موقع تواصل اجتماعي أطلقه مارك زوكربيرغ؟", "opts": ["إنستغرام", "فيسبوك", "تويتر", "تيك توك"], "a": 1},
    {"q": "كم ثانية في الساعة الواحدة؟", "opts": ["600", "1,800", "3,600", "6,000"], "a": 2},
    {"q": "ما هي المادة التي تكوّن معظم جسم قنديل البحر؟", "opts": ["الدهون", "الماء", "الكالسيوم", "الهواء"], "a": 1},
    {"q": "كم عدد أيام السنة الكبيسة؟", "opts": ["364", "365", "366", "367"], "a": 2},
    {"q": "أي حشرة تنتج العسل؟", "opts": ["الفراشة", "النحلة", "النملة", "اليعسوب"], "a": 1},
    {"q": "ما هو أطول حيوان بري من حيث الطول/الارتفاع؟", "opts": ["الفيل", "الزرافة", "النعامة", "الدب"], "a": 1},
    {"q": "ما اسم البطولة الأوروبية الأبرز للأندية في كرة القدم؟", "opts": ["كوبا أمريكا", "دوري أبطال أوروبا", "كأس آسيا", "الدوري العالمي"], "a": 1},
    {"q": "كم عدد الأصفار في المليون؟", "opts": ["5", "6", "7", "9"], "a": 1},
    {"q": "كم عدد الأصفار في المليار؟", "opts": ["6", "7", "8", "9"], "a": 3},
    {"q": "ما اسم الكوكب الذي تحيط به حلقات واضحة وشهيرة؟", "opts": ["المشتري", "زحل", "أورانوس", "المريخ"], "a": 1},
    {"q": "كم عدد شهور السنة الهجرية؟", "opts": ["10", "11", "12", "13"], "a": 2},
    {"q": "ما هو الشهر الأول في السنة الهجرية؟", "opts": ["رمضان", "محرم", "صفر", "رجب"], "a": 1},
    {"q": "ما هو الحيوان الذي ينام وإحدى عينيه مفتوحة غالباً؟", "opts": ["الدلفين", "القط", "البقرة", "الأرنب"], "a": 0},
    {"q": "كم عدد أرجل العنكبوت؟", "opts": ["6", "8", "10", "12"], "a": 1},
    {"q": "ما هو أكبر كوكب في المجموعة الشمسية؟", "opts": ["الأرض", "المشتري", "زحل", "نبتون"], "a": 1},
    {"q": "ما اسم الغاز الأكثر وفرة في الغلاف الجوي للأرض؟", "opts": ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الأرجون"], "a": 1},
    {"q": "ما هي عاصمة اليابان؟", "opts": ["أوساكا", "كيوتو", "طوكيو", "سيول"], "a": 2},
    {"q": "كم عدد عظام جسم الإنسان البالغ؟", "opts": ["196", "206", "216", "226"], "a": 1},
    {"q": "ما هي أطول سلسلة جبال في العالم؟", "opts": ["الهيمالايا", "الأنديز", "الألب", "روكي"], "a": 1},
    {"q": "من هو مؤلف كتاب «مقدمة ابن خلدون»؟", "opts": ["ابن سينا", "ابن خلدون", "الجاحظ", "المتنبي"], "a": 1},
    {"q": "ما هو العنصر الكيميائي الذي رمزه Fe؟", "opts": ["الذهب", "الفضة", "الحديد", "النحاس"], "a": 2},
    {"q": "كم عدد دول العالم العربي تقريباً؟", "opts": ["18", "20", "22", "25"], "a": 2},
    {"q": "ما هو أسرع حيوان بري في العالم؟", "opts": ["الأسد", "الفهد الصياد", "الغزال", "الحصان"], "a": 1},
    {"q": "ما هي السورة التي تُعرف بـ «عروس القرآن»؟", "opts": ["الرحمن", "يس", "الملك", "الواقعة"], "a": 0},
    {"q": "في أي عام تأسست منظمة الأمم المتحدة؟", "opts": ["1940", "1945", "1950", "1955"], "a": 1},
    {"q": "ما هي عاصمة كندا؟", "opts": ["تورونتو", "مونتريال", "أوتاوا", "فانكوفر"], "a": 2},
    {"q": "كم عدد قلوب الأخطبوط؟", "opts": ["1", "2", "3", "4"], "a": 2},
    {"q": "ما اسم أول قمر صناعي أُطلق إلى الفضاء عام 1957؟", "opts": ["أبولو 11", "سبوتنيك 1", "فوياجر", "هابل"], "a": 1},
    {"q": "ما هي أكبر قارة في العالم من حيث المساحة؟", "opts": ["إفريقيا", "آسيا", "أوروبا", "أمريكا الشمالية"], "a": 1},
    {"q": "كم عدد ألوان قوس قزح الأساسية؟", "opts": ["5", "6", "7", "8"], "a": 2},
    {"q": "ما هي اللغة الأكثر تحدثاً كلغة أم في العالم؟", "opts": ["الإنجليزية", "الإسبانية", "الصينية الماندرين", "العربية"], "a": 2},
    {"q": "من هو مخترع الهاتف؟", "opts": ["توماس إديسون", "ألكسندر غراهام بيل", "نيكولا تسلا", "مايكل فاراداي"], "a": 1},
    {"q": "ما هو الكوكب الأقرب إلى الشمس؟", "opts": ["الزهرة", "عطارد", "المريخ", "الأرض"], "a": 1},
    {"q": "ما هو اسم أطول نهر في قارة أوروبا؟", "opts": ["الدانوب", "الفولغا", "السين", "الراين"], "a": 1},
    {"q": "كم دقيقة في اليوم الواحد؟", "opts": ["1240", "1340", "1440", "1540"], "a": 2},
    {"q": "ما هو العضو الذي يستهلك أكبر نسبة من الأكسجين في جسم الإنسان؟", "opts": ["القلب", "الدماغ", "الكبد", "الرئتان"], "a": 1},
    {"q": "ما هي عملة المملكة المتحدة؟", "opts": ["اليورو", "الدولار", "الجنيه الإسترليني", "الفرنك"], "a": 2},
    {"q": "في أي دولة تقع مدينة البتراء الأثرية؟", "opts": ["سوريا", "الأردن", "لبنان", "مصر"], "a": 1},
    {"q": "ما هو اسم المضيق الذي يفصل بين أوروبا وإفريقيا؟", "opts": ["هرمز", "البوسفور", "جبل طارق", "باب المندب"], "a": 2},
    {"q": "من هو أول من مشى على سطح القمر؟", "opts": ["يوري غاغارين", "نيل أرمسترونغ", "باز ألدرين", "مايكل كولينز"], "a": 1},
    {"q": "ما هي المادة المسؤولة عن اللون الأخضر في أوراق النباتات؟", "opts": ["الميلانين", "الكلوروفيل", "الكولاجين", "الهيموغلوبين"], "a": 1},
    {"q": "ما هي عاصمة إسبانيا؟", "opts": ["برشلونة", "مدريد", "إشبيلية", "فالنسيا"], "a": 1},
    {"q": "كم عدد أسنان الإنسان البالغ عادةً مع أضراس العقل؟", "opts": ["28", "30", "32", "34"], "a": 2},
    {"q": "ما هو أصلب معدن طبيعي معروف؟", "opts": ["الحديد", "الكوارتز", "الألماس", "التيتانيوم"], "a": 2},
    {"q": "في أي عام هجري وُلد النبي محمد ﷺ؟", "opts": ["عام الفيل", "1 هـ", "10 ق.هـ", "5 هـ"], "a": 0},
    {"q": "ما هي أصغر قارة في العالم من حيث المساحة؟", "opts": ["أوروبا", "أستراليا", "أمريكا الجنوبية", "القارة القطبية"], "a": 1},
    {"q": "ما هو الحيوان الذي يُلقب بسفينة الصحراء؟", "opts": ["الحصان", "الجمل", "الذئب", "المها"], "a": 1},
    {"q": "كم يساوي عدد أيام السنة الكبيسة؟", "opts": ["364", "365", "366", "367"], "a": 2},
    {"q": "ما هي عاصمة أستراليا؟", "opts": ["سيدني", "ملبورن", "كانبيرا", "بيرث"], "a": 2},
    {"q": "ما اسم البحر الذي لا يعيش فيه أي نوع من الأسماك بسبب شدة ملوحته؟", "opts": ["البحر الأحمر", "البحر الميت", "البحر الأسود", "بحر قزوين"], "a": 1},
    {"q": "من هو مكتشف الجاذبية الأرضية بصياغتها الشهيرة؟", "opts": ["ألبرت أينشتاين", "إسحاق نيوتن", "غاليليو", "كوبرنيكوس"], "a": 1},
    {"q": "كم عدد ركعات صلاة العصر؟", "opts": ["2", "3", "4", "5"], "a": 2},
    {"q": "ما هي الدولة التي تشتهر برقصة التانغو؟", "opts": ["البرازيل", "الأرجنتين", "تشيلي", "كولومبيا"], "a": 1},
    {"q": "ما هو الرمز الكيميائي للذهب؟", "opts": ["Ag", "Au", "Gd", "Go"], "a": 1},
    {"q": "كم عدد لاعبي فريق كرة الطائرة داخل الملعب لكل فريق؟", "opts": ["5", "6", "7", "8"], "a": 1},
    {"q": "ما هي أكبر صحراء حارة في العالم؟", "opts": ["صحراء غوبي", "الصحراء الكبرى", "الربع الخالي", "صحراء أتاكاما"], "a": 1},
    {"q": "ما هي عاصمة ألمانيا؟", "opts": ["ميونخ", "هامبورغ", "برلين", "فرانكفورت"], "a": 2},
    {"q": "ما هو الجهاز الذي يستخدم لقياس الزلازل؟", "opts": ["البارومتر", "السيزموغراف", "الترمومتر", "الأمبيرمتر"], "a": 1},
    {"q": "من هو الصحابي الملقّب بـ «الفاروق»؟", "opts": ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], "a": 1},
    {"q": "ما هو أعمق محيط على كوكب الأرض؟", "opts": ["الأطلسي", "الهندي", "الهادئ", "المتجمد الشمالي"], "a": 2},
    {"q": "كم عدد خطوط الطول الجغرافية؟", "opts": ["180", "240", "360", "400"], "a": 2},
    {"q": "ما هو اسم النجم الأقرب إلينا؟", "opts": ["الشعرى اليمانية", "الشمس", "النجم القطبي", "سهيل"], "a": 1},
    {"q": "ما هي عاصمة البرازيل؟", "opts": ["ريو دي جانيرو", "ساو باولو", "برازيليا", "سلفادور"], "a": 2},
    {"q": "أي فيتامين ينتجه الجسم عند التعرض المعتدل لأشعة الشمس؟", "opts": ["فيتامين A", "فيتامين C", "فيتامين D", "فيتامين K"], "a": 2},
    {"q": "ما هو أضخم حيوان عاش على وجه الأرض؟", "opts": ["الفيل الإفريقي", "الحوت الأزرق", "الزرافة", "القرش الأبيض"], "a": 1},
    {"q": "ما هي اللغة الرسمية في البرازيل؟", "opts": ["الإسبانية", "البرتغالية", "الفرنسية", "الإنجليزية"], "a": 1},
    {"q": "كم عدد أحرف اللغة الإنجليزية؟", "opts": ["24", "25", "26", "28"], "a": 2},
    {"q": "في أي مدينة يوجد برج إيفل؟", "opts": ["لندن", "روما", "باريس", "برلين"], "a": 2},
    {"q": "ما هو الكوكب الملقّب بالكوكب الأحمر؟", "opts": ["المشتري", "المريخ", "الزهرة", "عطارد"], "a": 1},
    {"q": "من هو الشاعر العربي صاحب لقب «شاعر النيل»؟", "opts": ["أحمد شوقي", "حافظ إبراهيم", "نزار قباني", "إيليا أبو ماضي"], "a": 1},
    {"q": "كم عدد أضلاع الشكل السداسي؟", "opts": ["5", "6", "7", "8"], "a": 1},
    {"q": "ما هو اسم العاصمة الإدارية التاريخية لتركيا قبل أنقرة؟", "opts": ["إزمير", "قونية", "إسطنبول", "بورصة"], "a": 2},
    {"q": "أي دولة فازت بأكبر عدد من بطولات كأس العالم لكرة القدم؟", "opts": ["ألمانيا", "الأرجنتين", "إيطاليا", "البرازيل"], "a": 3},
    {"q": "ما هي وحدة قياس شدة التيار الكهربائي؟", "opts": ["الفولت", "الأمبير", "الأوم", "الواط"], "a": 1},
    {"q": "ما هو أول مسجد بُني في الإسلام؟", "opts": ["المسجد النبوي", "مسجد قباء", "المسجد الأقصى", "مسجد القبلتين"], "a": 1},
    {"q": "ما هو الحيوان الذي يستطيع تغيير لون جلده للتمويه؟", "opts": ["الحرباء", "الذئب", "النمر", "النسر"], "a": 0},
    {"q": "ما هي عاصمة إيطاليا؟", "opts": ["ميلانو", "نابولي", "روما", "البندقية"], "a": 2},
    {"q": "كم عدد أيام شهر شباط/فبراير في السنة العادية؟", "opts": ["27", "28", "29", "30"], "a": 1},
    {"q": "ما هي المادة الأساسية التي يُصنع منها الزجاج؟", "opts": ["الطين", "الرمل (السيليكا)", "النحاس", "الفحم"], "a": 1},
    {"q": "ما هو اسم أول عاصمة للدولة العباسية؟", "opts": ["دمشق", "بغداد", "الكوفة", "القاهرة"], "a": 2},
    {"q": "ما هي الدولة التي تقع فيها غابات الأمازون الكبرى؟", "opts": ["المكسيك", "البرازيل", "كندا", "إندونيسيا"], "a": 1},
    {"q": "كم عدد فقرات العمود الفقري في الإنسان البالغ؟", "opts": ["24", "29", "33", "38"], "a": 2},
    {"q": "ما هو العنصر الأساسي الموجود في جميع الألماس والفحم؟", "opts": ["السيليكون", "الكربون", "الهيدروجين", "النيتروجين"], "a": 1},
    {"q": "ما هي عاصمة روسيا؟", "opts": ["سانت بطرسبرغ", "موسكو", "قازان", "سوتشي"], "a": 1},
    {"q": "أي طائر لا يستطيع الطيران لكنه سبّاح بارع؟", "opts": ["البطريق", "الصقر", "اللقلق", "اليمامة"], "a": 0},
    {"q": "ما هو عدد أجزاء القرآن الكريم؟", "opts": ["20", "28", "30", "32"], "a": 2},
    {"q": "ما هي العملة الرسمية في اليابان؟", "opts": ["الوون", "اليوان", "الين", "الروبية"], "a": 2},
    {"q": "ما هو الاسم العلمي للملح المنزلي الشائع؟", "opts": ["كربونات الكالسيوم", "كلوريد الصوديوم", "كبريتات المغنيسيوم", "أكسيد الحديد"], "a": 1},
    {"q": "في أي قارة تقع جمهورية مصر العربية بشكل رئيسي؟", "opts": ["آسيا", "إفريقيا", "أوروبا", "أوقيانوسيا"], "a": 1},
    {"q": "كم عدد أوتار آلة العود العربية التقليدية غالباً؟", "opts": ["4 أوتار مزدوجة", "5 أو 6 أوتار مزدوجة", "8 أوتار منفردة", "3 أوتار"], "a": 1},
    {"q": "ما هو اسم أطول جدار تاريخي في العالم؟", "opts": ["جدار برلين", "سور الصين العظيم", "سور بابل", "جدار هادريان"], "a": 1},
    {"q": "ما هو العضو المسؤول عن ضخ الدم في الجسم؟", "opts": ["الرئة", "القلب", "الكلى", "الطحال"], "a": 1},
    {"q": "كم عدد دقائق شوط كرة القدم الواحد؟", "opts": ["30", "40", "45", "60"], "a": 2},
    {"q": "ما هي عاصمة كوريا الجنوبية؟", "opts": ["بوسان", "طوكيو", "سيول", "بيونغ يانغ"], "a": 2},
    {"q": "أي بحر يقع بين قارة آسيا وإفريقيا شرق مصر والسودان؟", "opts": ["البحر الأبيض المتوسط", "البحر الأحمر", "البحر العربي", "البحر الأسود"], "a": 1},
    {"q": "ما هو الحيوان المعروف بقدرته على تخزين الماء والعيش طويلاً في الصحراء؟", "opts": ["الغزال", "الجمل", "الأرنب", "الثعلب"], "a": 1},
    {"q": "من هو مؤلف رواية «البؤساء» العالمية؟", "opts": ["تشارلز ديكنز", "فيكتور هوغو", "دوستويفسكي", "تولستوي"], "a": 1},
    {"q": "ما هي درجة غليان الماء النقي عند مستوى سطح البحر؟", "opts": ["80 مئوية", "90 مئوية", "100 مئوية", "120 مئوية"], "a": 2},
    {"q": "كم عدد ركعات صلاة المغرب؟", "opts": ["2", "3", "4", "5"], "a": 1},
    {"q": "ما هو اسم أول دولة عربية استضافت بطولة كأس العالم لكرة القدم؟", "opts": ["السعودية", "المغرب", "قطر", "مصر"], "a": 2},
    {"q": "ما هي عاصمة المملكة العربية السعودية؟", "opts": ["جدة", "مكة المكرمة", "الرياض", "الدمام"], "a": 2},
    {"q": "أي كوكب يمتلك أكبر عدد من الأقمار المعروفة في المجموعة الشمسية؟", "opts": ["الأرض", "المريخ", "زحل", "عطارد"], "a": 2},
    {"q": "ما هي وحدة قياس الطاقة الغذائية؟", "opts": ["المتر", "السعرة الحرارية", "الواط", "الليتر"], "a": 1},
    {"q": "كم عدد الزوايا القائمة في المستطيل؟", "opts": ["2", "3", "4", "6"], "a": 2},
    {"q": "ما هي عاصمة المغرب؟", "opts": ["الدار البيضاء", "مراكش", "الرباط", "فاس"], "a": 2},
    {"q": "من هو العالم المسلم الذي يُعد مؤسس علم الجبر؟", "opts": ["الخوارزمي", "ابن الهيثم", "الرازي", "جابر بن حيان"], "a": 0},
    {"q": "ما هو اسم الجهاز الذي يحوّل الطاقة الشمسية إلى كهرباء؟", "opts": ["التوربين", "اللوح الشمسي", "المحول", "المكثف"], "a": 1},
    {"q": "كم عدد ساعات اليوم الكامل؟", "opts": ["12", "18", "24", "36"], "a": 2},
    {"q": "ما هي عاصمة لبنان؟", "opts": ["طرابلس", "صيدا", "بيروت", "جبيل"], "a": 2},
    {"q": "ما هي أسرع وسيلة طبيعية لنقل الإشارات داخل جسم الإنسان؟", "opts": ["الدم", "الأعصاب", "العضلات", "العظام"], "a": 1},
    {"q": "ما هي المدينة التي تُلقّب بـ «الشهباء»؟", "opts": ["دمشق", "حلب", "حمص", "القدس"], "a": 1},
    {"q": "كم عدد أرجل النحلة؟", "opts": ["4", "6", "8", "10"], "a": 1},
    {"q": "ما هو الرمز الكيميائي لغاز الأكسجين؟", "opts": ["H", "O", "C", "N"], "a": 1},
    {"q": "ما هي اللغة المستخدمة لتنسيق ألوان وتصميم صفحات الويب؟", "opts": ["HTML", "CSS", "SQL", "PHP"], "a": 1}
  ];
  // Web Audio API Sound Effects for Quiz (Applause for correct, Buzzer for wrong)
  let _quizAudioCtx = null;
  function getQuizAudioCtx() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!_quizAudioCtx) _quizAudioCtx = new AC();
      if (_quizAudioCtx.state === 'suspended') _quizAudioCtx.resume().catch(() => {});
      return _quizAudioCtx;
    } catch (_) { return null; }
  }
  function playQuizApplause() {
    const ctx = getQuizAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Cheerful ascending chime
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      g.gain.setValueAtTime(0.0001, now + idx * 0.065);
      g.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.065 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.35);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + idx * 0.065); osc.stop(now + idx * 0.065 + 0.38);
    });
    // Realistic staggered hand-clap applause burst (~1.3s)
    const bufLen = Math.floor(ctx.sampleRate * 0.075);
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.018));
    }
    for (let c = 0; c < 18; c++) {
      const t0 = now + 0.05 + c * 0.068 + Math.random() * 0.028;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(950 + Math.random() * 1400, t0);
      bp.Q.setValueAtTime(1.1 + Math.random() * 0.9, t0);
      const gain = ctx.createGain();
      const envFade = c > 12 ? (18 - c) / 6 : 1;
      gain.gain.setValueAtTime(0.12 * envFade * (0.7 + Math.random() * 0.5), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);
      src.connect(bp); bp.connect(gain); gain.connect(ctx.destination);
      src.start(t0); src.stop(t0 + 0.075);
    }
  }
  function playQuizWrong() {
    const ctx = getQuizAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Clear descending wrong-answer tone
    [290, 220].forEach((freq, idx) => {
      const t0 = now + idx * 0.16;
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.linearRampToValueAtTime(freq * 0.82, t0 + 0.18);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.11, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.21);
      osc.connect(lp); lp.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.22);
    });
  }

  function shuffleQuiz(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  let activeQuizList = shuffleQuiz(QUIZ_Q);
  let qIdx = 0, qScore = 0, qAnswered = false;
  function renderQuiz() {
    const item = activeQuizList[qIdx % activeQuizList.length];
    document.getElementById('quizProgress').textContent = `سؤال ${(qIdx % activeQuizList.length) + 1} / ${activeQuizList.length}`;
    document.getElementById('quizScoreBadge').textContent = `النقاط: ${qScore}`;
    document.getElementById('quizQuestion').textContent = item.q;
    document.getElementById('quizFeedback').classList.add('hidden');
    qAnswered = false;
    document.getElementById('quizOptions').innerHTML = item.opts.map((o, i) =>
      `<button type="button" data-qopt="${i}" class="w-full text-right px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0b171c] hover:border-violet-500 font-bold text-sm transition">${o}</button>`
    ).join('');
    document.querySelectorAll('[data-qopt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (qAnswered) return;
        qAnswered = true;
        const pick = parseInt(btn.dataset.qopt, 10);
        const fb = document.getElementById('quizFeedback');
        if (pick === item.a) {
          qScore += 10;
          btn.className = 'w-full text-right px-4 py-3 rounded-xl border border-emerald-500 bg-emerald-500/20 font-extrabold text-sm';
          if (typeof playQuizApplause === 'function') playQuizApplause();
          fb.textContent = '👏 إجابة صحيحة! أحسنت (+10 نقاط)';
          fb.className = 'p-3 rounded-xl text-xs font-bold text-center bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300';
        } else {
          btn.className = 'w-full text-right px-4 py-3 rounded-xl border border-rose-500 bg-rose-500/20 font-bold text-sm';
          const corr = document.querySelector(`[data-qopt="${item.a}"]`);
          if (corr) corr.className = 'w-full text-right px-4 py-3 rounded-xl border border-emerald-500 bg-emerald-500/20 font-extrabold text-sm';
          if (typeof playQuizWrong === 'function') playQuizWrong();
          fb.textContent = `❌ الإجابة الصحيحة: ${item.opts[item.a]}`;
          fb.className = 'p-3 rounded-xl text-xs font-bold text-center bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300';
        }
        document.getElementById('quizScoreBadge').textContent = `النقاط: ${qScore}`;
      });
    });
  }
  document.getElementById('bentoQuizBtn')?.addEventListener('click', () => { renderQuiz(); openAfaqModal('quizModal'); });
  document.getElementById('quizNextBtn')?.addEventListener('click', () => { qIdx++; renderQuiz(); });
  document.getElementById('quizResetBtn')?.addEventListener('click', () => { activeQuizList = shuffleQuiz(QUIZ_Q); qIdx = 0; qScore = 0; renderQuiz(); });

  // ---- 3) AZKAR & TASBIH ----
  const QUOTES = [
    '«النجاح ليس عدم الفشل، بل القدرة على النهوض في كل مرة تتعثر فيها.»',
    '«قليلٌ دائمٌ خيرٌ من كثيرٍ منقطع.»',
    '«من أصلح ما بينه وبين الله، أصلح الله ما بينه وبين الناس.»',
    '«التفاؤل هو الإيمان الذي يقود إلى الإنجاز.»',
    '«العلم نورٌ يضيء طريقك مهما طال الليل.»',
    '«لا تؤجّل خطوتك الصغيرة اليوم، فهي تصنع فرقاً كبيراً غداً.»'
  ];
  const AZKAR = {
    morning: [
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.',
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.',
      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (100 مرة).',
      'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ (7 مرات).'
    ],
    evening: [
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.',
      'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.',
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ (3 مرات).',
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ (3 مرات).'
    ]
  };
  let tCount = 0;
  let tTotal = parseInt(localStorage.getItem('afaq_tasbih_total') || '0', 10) || 0;
  function renderAzkar(tab) {
    document.getElementById('azkarList').innerHTML = (AZKAR[tab] || AZKAR.morning).map(txt =>
      `<div class="p-3 rounded-xl bg-slate-50 dark:bg-[#0b171c] border border-slate-200 dark:border-slate-700 font-medium">${txt}</div>`
    ).join('');
  }
  document.getElementById('bentoAzkarBtn')?.addEventListener('click', () => {
    const dayIdx = new Date().getDate() % QUOTES.length;
    document.getElementById('dailyQuoteText').textContent = QUOTES[dayIdx];
    document.getElementById('tasbihTotal').textContent = tTotal.toLocaleString('en-US');
    renderAzkar('morning');
    openAfaqModal('azkarModal');
  });
  document.getElementById('tasbihTapBtn')?.addEventListener('click', () => {
    tCount++; tTotal++;
    document.getElementById('tasbihCount').textContent = tCount;
    document.getElementById('tasbihTotal').textContent = tTotal.toLocaleString('en-US');
    try { localStorage.setItem('afaq_tasbih_total', String(tTotal)); } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
  });
  document.getElementById('tasbihResetBtn')?.addEventListener('click', () => {
    tCount = 0;
    document.getElementById('tasbihCount').textContent = '0';
  });
  document.querySelectorAll('.az-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.az-tab-btn').forEach(b => {
        b.className = 'az-tab-btn py-2 rounded-xl ' + (b === btn ? 'bg-teal-600 text-white' : 'bg-slate-100 dark:bg-slate-800');
      });
      renderAzkar(btn.dataset.aztab);
    });
  });

  // ---- 4) QR & PASSWORD GENERATOR ----
  function makePassword(len) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
    let out = '';
    const arr = new Uint32Array(len);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    for (let i = 0; i < len; i++) {
      const r = window.crypto ? arr[i] : Math.floor(Math.random() * chars.length);
      out += chars[r % chars.length];
    }
    return out;
  }
  document.getElementById('bentoQrBtn')?.addEventListener('click', () => {
    if (!document.getElementById('pwOutInput').value) {
      document.getElementById('pwOutInput').value = makePassword(parseInt(document.getElementById('pwLenRange').value, 10));
    }
    openAfaqModal('qrModal');
  });
  document.getElementById('qrGenBtn')?.addEventListener('click', () => {
    const txt = (document.getElementById('qrTextInput').value || '').trim();
    if (!txt) return;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(txt)}`;
    document.getElementById('qrPreviewImg').src = url;
    document.getElementById('qrDownloadLink').href = url;
    const box = document.getElementById('qrPreviewBox');
    box.classList.remove('hidden');
    box.classList.add('flex');
  });
  document.getElementById('pwLenRange')?.addEventListener('input', (e) => {
    const n = parseInt(e.target.value, 10);
    document.getElementById('pwLenLabel').textContent = n;
    document.getElementById('pwOutInput').value = makePassword(n);
  });
  document.getElementById('pwGenBtn')?.addEventListener('click', () => {
    document.getElementById('pwOutInput').value = makePassword(parseInt(document.getElementById('pwLenRange').value, 10));
  });
  document.getElementById('pwCopyBtn')?.addEventListener('click', () => {
    const v = document.getElementById('pwOutInput').value;
    try { navigator.clipboard.writeText(v); } catch (e) {}
    const b = document.getElementById('pwCopyBtn');
    const orig = b.textContent; b.textContent = 'تم ✓';
    setTimeout(() => b.textContent = orig, 1200);
  });


;/* === script === */

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }


;/* === script === */

  function openVisitedCountries() {
    try {
      if (typeof currentArticleId !== 'undefined' && currentArticleId && typeof backToHome === 'function') {
        backToHome();
      }
      if (typeof window.switchMainMode === 'function') window.switchMainMode('articles');
      showSavedOnly = false;
      searchQuery = '';
      const si = document.getElementById('searchInput');
      if (si) si.value = '';
      activeCategory = 'visited';
      currentPage = 1;
      const _vcc = document.getElementById('catalogControls'); if (_vcc) _vcc.classList.add('hidden');
      if (typeof renderCategoryPills === 'function') renderCategoryPills();
      if (typeof renderGrid === 'function') renderGrid();
      setTimeout(() => {
        const banner = document.getElementById('visitedIntroBanner');
        const grid = document.getElementById('articlesGrid');
        const target = (banner && banner.offsetParent !== null) ? banner : (grid || document.getElementById('articlesSection'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } catch (e) {}
  }


;/* === script === */

  function openRewardsSoonModal() { location.href = '/rewards/'; }
  function closeRewardsSoonModal() {
    const m = document.getElementById('rewardsSoonModal');
    if (m) m.classList.add('hidden');
  }


;/* === script === */

  document.addEventListener('copy', function(e) {
    try {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const sel = window.getSelection ? String(window.getSelection()) : '';
      if (!sel || sel.trim().length < 40) return;
      if (!e.clipboardData) return;
      const pageUrl = window.location.href || 'https://ffaa1.com/';
      const note = '\n\n— المصدر: موسوعة آفاق © 2026\n' + pageUrl;
      e.clipboardData.setData('text/plain', sel + note);
      e.preventDefault();
    } catch (_) {}
  });


;/* === script === */

(function() {
  const GM_FEED_URL = 'https://gamemonetize.com/feed.php?format=0&num=200&page=1';
  let gmGames = [];
  let gmLoaded = false;
  let gmLoading = false;
  let gmActiveCat = 'ALL';
  let gmSearch = '';

  const localBtn = document.getElementById('localGamesTabBtn');
  const gmBtn = document.getElementById('gmGamesTabBtn');
  const localWrap = document.getElementById('localGamesWrap');
  const gmWrap = document.getElementById('gmGamesWrap');
  const gmGrid = document.getElementById('gmGamesGrid');
  const gmPills = document.getElementById('gmFilterPills');
  const gmStatus = document.getElementById('gmStatusBox');
  const gmSearchInput = document.getElementById('gmSearchInput');

  const modal = document.getElementById('gmPlayerModal');
  const iframe = document.getElementById('gmGameIframe');
  const pTitle = document.getElementById('gmPlayerTitle');
  const pCat = document.getElementById('gmPlayerCat');
  const pExt = document.getElementById('gmOpenExternalLink');
  const closeBtn = document.getElementById('gmClosePlayerBtn');
  const fsBtn = document.getElementById('gmFullscreenBtn');

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function showTab(which) {
    if (!localBtn || !gmBtn || !localWrap || !gmWrap) return;
    if (which === 'gm') {
      localWrap.classList.add('hidden');
      gmWrap.classList.remove('hidden');
      gmBtn.className = 'flex-1 min-w-[160px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-gradient-to-l from-purple-700 to-indigo-600 text-white shadow';
      localBtn.className = 'flex-1 min-w-[160px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#0f4c5c] hover:text-white';
      if (!gmLoaded && !gmLoading) loadFeed();
    } else {
      gmWrap.classList.add('hidden');
      localWrap.classList.remove('hidden');
      localBtn.className = 'flex-1 min-w-[160px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-[#0f4c5c] text-white shadow';
      gmBtn.className = 'flex-1 min-w-[160px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-purple-600 hover:text-white';
    }
  }

  function setStatus(htmlText, show) {
    if (!gmStatus) return;
    gmStatus.innerHTML = htmlText;
    gmStatus.classList.toggle('hidden', !show);
  }

  function loadFeed() {
    gmLoading = true;
    setStatus('⏳ جاري تحميل 200 لعبة عالمية...', true);
    if (gmGrid) gmGrid.innerHTML = '';
    fetch('data/gm-games.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(() => fetch(GM_FEED_URL).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }))
      .then(data => {
        gmGames = Array.isArray(data) ? data.filter(g => g && g.url && g.title) : [];
        gmLoaded = true;
        gmLoading = false;
        if (!gmGames.length) {
          setStatus('لم تتوفر ألعاب حالياً من المصدر.', true);
          return;
        }
        setStatus('', false);
        renderGmPills();
        renderGmGrid();
      })
      .catch(() => {
        gmLoading = false;
        setStatus('تعذّر تحميل الألعاب الآن (تحقق من الإنترنت أو أوقف مانع الإعلانات / AdGuard DNS). <button id="gmRetryBtn" type="button" class="mt-2 inline-block px-4 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-extrabold">إعادة المحاولة</button>', true);
        const rb = document.getElementById('gmRetryBtn');
        if (rb) rb.addEventListener('click', loadFeed);
      });
  }

  function renderGmPills() {
    if (!gmPills) return;
    const cats = ['ALL'];
    const seen = new Set();
    gmGames.forEach(g => {
      const c = String(g.category || 'Arcade').trim();
      if (c && !seen.has(c)) { seen.add(c); cats.push(c); }
    });
    gmPills.innerHTML = cats.slice(0, 14).map(c => {
      const active = c === gmActiveCat;
      const label = c === 'ALL' ? 'الكل (' + gmGames.length + ')' : c;
      return '<button type="button" data-gmcat="' + esc(c) + '" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold border transition ' +
        (active ? 'bg-purple-700 text-white border-purple-700 shadow-sm' : 'bg-white dark:bg-[#132329] text-slate-700 dark:text-slate-200 border-[#e4dacb] dark:border-slate-700 hover:border-purple-500') +
        '">' + esc(label) + '</button>';
    }).join('');
    gmPills.querySelectorAll('[data-gmcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        gmActiveCat = btn.getAttribute('data-gmcat') || 'ALL';
        renderGmPills();
        renderGmGrid();
      });
    });
  }

  function renderGmGrid() {
    if (!gmGrid) return;
    const q = gmSearch.trim().toLowerCase();
    const list = gmGames.filter(g => {
      const catOk = gmActiveCat === 'ALL' || String(g.category || 'Arcade').trim() === gmActiveCat;
      const qOk = !q || String(g.title || '').toLowerCase().includes(q) || String(g.category || '').toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (!list.length) {
      gmGrid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد نتائج مطابقة لبحثك.</div>';
      return;
    }
    gmGrid.innerHTML = list.map((g, idx) => {
      const thumb = esc(g.thumb || '');
      const title = esc(g.title || 'Game');
      const cat = esc(g.category || 'HTML5');
      return '<button type="button" data-gm-idx="' + idx + '" class="group text-right rounded-2xl overflow-hidden bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition flex flex-col">' +
        '<div class="relative w-full aspect-[4/3] bg-slate-200 dark:bg-slate-800 overflow-hidden">' +
          '<img src="' + thumb + '" alt="' + title + '" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.style.opacity=0.2" />' +
          '<span class="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-black/65 text-[#f7dca0] text-[10px] font-bold">' + cat + '</span>' +
        '</div>' +
        '<div class="p-2.5 flex-1 flex items-center"><div class="text-xs font-extrabold text-[#0f4c5c] dark:text-slate-100 line-clamp-2 leading-snug">' + title + '</div></div>' +
      '</button>';
    }).join('');
    gmGrid.querySelectorAll('[data-gm-idx]').forEach(card => {
      card.addEventListener('click', () => {
        const g = list[parseInt(card.getAttribute('data-gm-idx'), 10)];
        if (g) openPlayer(g);
      });
    });
  }

  function openPlayer(g) {
    if (!modal || !iframe) return;
    pTitle.textContent = g.title || 'HTML5 Game';
    pCat.textContent = (g.category || 'GameMonetize') + ' • اضغط ملء الشاشة للعب براحة';
    const _gmSlug = (String(g.title || 'game').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'game') + '-' + String(g.id || '');
    pExt.href = 'games/' + _gmSlug + '.html';
    pExt.textContent = 'صفحة اللعبة المستقلة';
    iframe.src = g.url;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePlayer() {
    if (!modal || !iframe) return;
    iframe.src = 'about:blank';
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (localBtn) localBtn.addEventListener('click', () => showTab('local'));
  if (gmBtn) gmBtn.addEventListener('click', () => showTab('gm'));
  if (gmSearchInput) gmSearchInput.addEventListener('input', e => { gmSearch = e.target.value || ''; renderGmGrid(); });
  if (closeBtn) closeBtn.addEventListener('click', closePlayer);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closePlayer(); });
  // Auto-load modern GameMonetize games reliably across all phones (click, load, Back/pageshow, observer)
  const gmSec = document.getElementById('gamesSection');
  function ensureGmLoaded(force) {
    if (gmLoading) return;
    const gridEmpty = !gmGrid || !gmGrid.children || gmGrid.children.length === 0;
    const gmVisible = gmWrap && !gmWrap.classList.contains('hidden');
    const secVisible = !gmSec || !gmSec.classList.contains('hidden');
    if (force || ((!gmLoaded || gridEmpty) && gmVisible && secVisible)) {
      loadFeed();
    }
  }
  document.querySelectorAll('[data-mode="games"]').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(() => ensureGmLoaded(false), 60));
  });
  if (gmSec && typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => {
      if (!gmSec.classList.contains('hidden')) setTimeout(() => ensureGmLoaded(false), 40);
    }).observe(gmSec, { attributes: true, attributeFilter: ['class'] });
  }
  window.addEventListener('pageshow', () => setTimeout(() => ensureGmLoaded(false), 120));
  window.addEventListener('popstate', () => setTimeout(() => ensureGmLoaded(false), 120));
  setTimeout(() => ensureGmLoaded(false), 250);
  setTimeout(() => { if (!gmLoaded && gmSec && !gmSec.classList.contains('hidden')) ensureGmLoaded(false); }, 900);

  const gmExitFsBtn = document.getElementById('gmExitFsBtn');
  function toggleGmFs(forceExit) {
    const w = document.getElementById('gmIframeWrap');
    if (!w) return;
    const isFs = w.classList.contains('gm-pseudo-fs') || !!document.fullscreenElement || !!document.webkitFullscreenElement;
    if (forceExit || isFs) {
      w.classList.remove('gm-pseudo-fs');
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
      if (fsBtn) fsBtn.textContent = '⛶ ملء الشاشة';
      document.body.style.overflow = 'hidden';
    } else {
      w.classList.add('gm-pseudo-fs');
      if (fsBtn) fsBtn.textContent = '✕ تصغير';
    }
  }
  if (fsBtn) fsBtn.addEventListener('click', () => toggleGmFs(false));
  if (gmExitFsBtn) gmExitFsBtn.addEventListener('click', () => toggleGmFs(true));
  const gmRotateBtn = document.getElementById('gmRotateBtn');
  function showGmRotateHint() {
    let tip = document.getElementById('gmRotateHintOverlay');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'gmRotateHintOverlay';
      tip.setAttribute('dir', 'rtl');
      tip.style.cssText = 'position:fixed;inset:0;z-index:120;background:rgba(6,19,24,0.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:#fff;';
      tip.innerHTML = '<div style="font-size:46px;line-height:1;animation:spin 2.2s ease-in-out infinite alternate;">📱↻</div>'
        + '<div style="font-size:18px;font-weight:900;color:#f7dca0;">اقلب هاتفك بالعرض لتجربة لعب أفضل!</div>'
        + '<div style="font-size:13px;color:#dbeafe;max-width:300px;line-height:1.6;">إذا لم ينقلب المتصفح تلقائياً، فعّل التدوير التلقائي من شريط الهاتف ثم أدر الشاشة أفقياً.</div>'
        + '<button type="button" id="gmRotateHintClose" style="margin-top:6px;padding:10px 24px;border-radius:14px;border:none;background:#c8963e;color:#0b1b22;font-weight:900;font-size:14px;cursor:pointer;">فهمت ✓</button>';
      document.body.appendChild(tip);
      document.getElementById('gmRotateHintClose').addEventListener('click', () => { tip.style.display = 'none'; });
      const autoHideOnLand = () => {
        if (window.innerWidth > window.innerHeight && tip) tip.style.display = 'none';
      };
      window.addEventListener('orientationchange', () => setTimeout(autoHideOnLand, 250));
      window.addEventListener('resize', autoHideOnLand);
    } else {
      tip.style.display = 'flex';
    }
  }
  if (gmRotateBtn) gmRotateBtn.addEventListener('click', () => {
    const w = document.getElementById('gmIframeWrap');
    if (!w) return;
    const isPortrait = window.innerHeight >= window.innerWidth;
    const lockLand = () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => { if (isPortrait) showGmRotateHint(); });
        } else if (isPortrait) {
          showGmRotateHint();
        }
      } catch (e) {
        if (isPortrait) showGmRotateHint();
      }
    };
    if (w.requestFullscreen) {
      w.requestFullscreen().then(() => { lockLand(); setTimeout(() => { if (window.innerHeight >= window.innerWidth) showGmRotateHint(); }, 400); }).catch(() => { w.classList.add('gm-pseudo-fs'); showGmRotateHint(); });
    } else if (w.webkitRequestFullscreen) {
      try { w.webkitRequestFullscreen(); lockLand(); setTimeout(() => { if (window.innerHeight >= window.innerWidth) showGmRotateHint(); }, 400); } catch (e) { w.classList.add('gm-pseudo-fs'); showGmRotateHint(); }
    } else {
      w.classList.add('gm-pseudo-fs');
      showGmRotateHint();
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const w = document.getElementById('gmIframeWrap'); if (w && w.classList.contains('gm-pseudo-fs')) toggleGmFs(true); } });
})();


;/* === script === */

(function() {
  const btn = document.getElementById('floatingHomeBtn');
  if (!btn) return;
  const secIds = ['gamesSection','booksSection','animeSection','quranSection','hadithSection','prayerSection','countdownSection','loveSection','marketsSection','aboutSection','tvSection'];
  function updateVis() {
    const inSubSection = secIds.some(id => {
      const s = document.getElementById(id);
      return s && !s.classList.contains('hidden');
    });
    const inReader = !!(typeof currentArticleId !== 'undefined' && currentArticleId);
    const shouldShow = inSubSection || inReader || window.scrollY > 360;
    btn.classList.toggle('hidden', !shouldShow);
  }
  btn.addEventListener('click', () => {
    try {
      if (typeof currentArticleId !== 'undefined' && currentArticleId && typeof showHome === 'function') showHome();
      if (typeof window.switchMainMode === 'function') window.switchMainMode('articles');
    } catch (_) {}
    (el('readerView') && !el('readerView').classList.contains('hidden') ? el('readerView').scrollIntoView({ behavior: 'auto', block: 'start' }) : window.scrollTo(0, 0));
  });
  window.addEventListener('scroll', updateVis, { passive: true });
  document.addEventListener('click', () => setTimeout(updateVis, 80));
  updateVis();
})();


;/* === script === */

(function() {
  const hero = document.getElementById('homeHero');
  if (!hero) return;
  try {
    if (sessionStorage.getItem('afaq_hero_seen') === '1') {
      hero.style.display = 'none';
      return;
    }
  } catch (_) {}
  hero.style.transition = 'opacity 0.7s ease, max-height 0.7s ease, margin 0.7s ease';
  hero.style.overflow = 'hidden';
  setTimeout(() => {
    if (hero.classList.contains('hidden')) return;
    hero.style.opacity = '0';
    hero.style.maxHeight = '0px';
    hero.style.marginBottom = '0px';
    setTimeout(() => {
      hero.style.display = 'none';
      try { sessionStorage.setItem('afaq_hero_seen', '1'); } catch (_) {}
    }, 720);
  }, 10000);
})();


;/* === script === */

(function() {
  const TV_COUNTRIES = [
    { code: 'sports', name: 'القنوات الرياضية المفتوحة', flag: '⚽', url: 'https://iptv-org.github.io/iptv/categories/sports.m3u' },
    { code: 'news', name: 'الأخبار المباشرة', flag: '📰', url: 'https://iptv-org.github.io/iptv/categories/news.m3u' },
    { code: 'documentary', name: 'الوثائقيات', flag: '🌍', url: 'https://iptv-org.github.io/iptv/categories/documentary.m3u' },
    { code: 'kids', name: 'قنوات الأطفال', flag: '🧸', url: 'https://iptv-org.github.io/iptv/categories/kids.m3u' },
    { code: 'culture', name: 'ثقافة وتعليم', flag: '📚', url: 'https://iptv-org.github.io/iptv/categories/education.m3u' },
    { code: 'sy', name: 'سوريا', flag: '🇸🇾' },
    { code: 'tr', name: 'تركيا', flag: '🇹🇷' },
    { code: 'eg', name: 'مصر', flag: '🇪🇬' },
    { code: 'lb', name: 'لبنان', flag: '🇱🇧' },
    { code: 'jo', name: 'الأردن', flag: '🇯🇴' },
    { code: 'sa', name: 'السعودية', flag: '🇸🇦' },
    { code: 'ae', name: 'الإمارات', flag: '🇦🇪' },
    { code: 'qa', name: 'قطر', flag: '🇶🇦' },
    { code: 'kw', name: 'الكويت', flag: '🇰🇼' },
    { code: 'bh', name: 'البحرين', flag: '🇧🇭' },
    { code: 'om', name: 'عمان', flag: '🇴🇲' },
    { code: 'ye', name: 'اليمن', flag: '🇾🇪' },
    { code: 'iq', name: 'العراق', flag: '🇮🇶' },
    { code: 'ps', name: 'فلسطين', flag: '🇵🇸' },
    { code: 'ma', name: 'المغرب', flag: '🇲🇦' },
    { code: 'dz', name: 'الجزائر', flag: '🇩🇿' },
    { code: 'tn', name: 'تونس', flag: '🇹🇳' },
    { code: 'ly', name: 'ليبيا', flag: '🇱🇾' },
    { code: 'sd', name: 'السودان', flag: '🇸🇩' },
    { code: 'de', name: 'ألمانيا', flag: '🇩🇪' },
    { code: 'fr', name: 'فرنسا', flag: '🇫🇷' },
    { code: 'gb', name: 'بريطانيا', flag: '🇬🇧', url: 'https://iptv-org.github.io/iptv/countries/uk.m3u' },
    { code: 'us', name: 'أمريكا', flag: '🇺🇸' },
    { code: 'ca', name: 'كندا', flag: '🇨🇦' },
    { code: 'es', name: 'إسبانيا', flag: '🇪🇸' },
    { code: 'it', name: 'إيطاليا', flag: '🇮🇹' },
    { code: 'nl', name: 'هولندا', flag: '🇳🇱' },
    { code: 'se', name: 'السويد', flag: '🇸🇪' },
    { code: 'no', name: 'النرويج', flag: '🇳🇴' },
    { code: 'ch', name: 'سويسرا', flag: '🇨🇭' },
    { code: 'at', name: 'النمسا', flag: '🇦🇹' },
    { code: 'gr', name: 'اليونان', flag: '🇬🇷' },
    { code: 'pl', name: 'بولندا', flag: '🇵🇱' },
    { code: 'jp', name: 'اليابان', flag: '🇯🇵' },
    { code: 'kr', name: 'كوريا الجنوبية', flag: '🇰🇷' },
    { code: 'in', name: 'الهند', flag: '🇮🇳' },
    { code: 'br', name: 'البرازيل', flag: '🇧🇷' }
  ];

  let activeCountry = 'sy';
  let channelCache = {};
  let currentChannels = [];
  let activeChannel = null;
  let activeServerIdx = 0;
  let hlsInstance = null;
  let hlsLoadPromise = null;

  const tvSec = document.getElementById('tvSection');
  const countriesBar = document.getElementById('tvCountriesBar');
  const grid = document.getElementById('tvChannelsGrid');
  const statusBox = document.getElementById('tvStatusBox');
  const titleEl = document.getElementById('tvCurrentCountryTitle');
  const searchInp = document.getElementById('tvSearchInput');
  const refreshListBtn = document.getElementById('tvRefreshListBtn');
  const backHomeBtn = document.getElementById('tvBackHomeBtn');

  const modal = document.getElementById('tvPlayerModal');
  const video = document.getElementById('tvVideoEl');
  const pTitle = document.getElementById('tvPlayerTitle');
  const pStatus = document.getElementById('tvPlayerStatus');
  const pRaw = document.getElementById('tvOpenRawLink');
  const errOv = document.getElementById('tvVideoErrorOverlay');
  const closeBtn = document.getElementById('tvClosePlayerBtn');
  const retryBtn = document.getElementById('tvRetryStreamBtn');
  const ovRetryBtn = document.getElementById('tvOverlayRetryBtn');
  const fsBtn = document.getElementById('tvFullscreenBtn');

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function ensureHls() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (hlsLoadPromise) return hlsLoadPromise;
    hlsLoadPromise = new Promise((resolve) => {
      const sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
      sc.async = true;
      sc.onload = () => resolve(window.Hls || null);
      sc.onerror = () => resolve(null);
      document.head.appendChild(sc);
    });
    return hlsLoadPromise;
  }

  function parseM3U(text) {
    const lines = text.split(/\r?\n/);
    const map = new Map();
    let meta = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith('#EXTINF')) {
        const nameMatch = line.split(',');
        const rawName = (nameMatch[nameMatch.length - 1] || 'قناة مباشرة').trim();
        const cleanName = rawName.replace(/\s*\([^)]*\)\s*$/g, '').trim() || rawName;
        const logoM = line.match(/tvg-logo="([^"]+)"/i);
        const grpM = line.match(/group-title="([^"]+)"/i);
        meta = { name: cleanName, logo: logoM ? logoM[1] : '', group: grpM ? grpM[1] : 'عامة' };
      } else if (line.startsWith('https://') && meta) {
        const key = meta.name.toLowerCase();
        if (map.has(key)) {
          const existing = map.get(key);
          if (!existing.urls.includes(line)) existing.urls.push(line);
          if (!existing.logo && meta.logo) existing.logo = meta.logo;
        } else {
          map.set(key, { name: meta.name, logo: meta.logo, group: meta.group, url: line, urls: [line] });
        }
        meta = null;
      }
    }
    return Array.from(map.values());
  }

  function setStatus(html, show) {
    if (!statusBox) return;
    statusBox.innerHTML = html;
    statusBox.classList.toggle('hidden', !show);
  }

  function renderCountries() {
    if (!countriesBar) return;
    countriesBar.innerHTML = TV_COUNTRIES.map(c => {
      const active = c.code === activeCountry;
      return '<button type="button" data-tvcc="' + c.code + '" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition ' +
        (active
          ? 'bg-gradient-to-l from-[#881337] to-[#e11d48] text-white border-rose-400 shadow-md'
          : 'bg-white dark:bg-[#132329] text-slate-700 dark:text-slate-200 border-[#e4dacb] dark:border-slate-700 hover:border-rose-400') +
        '">' + ((!!c.url) ? '<span class="text-sm leading-none">' + c.flag + '</span>' : '<img src="https://flagcdn.com/w40/' + c.code + '.png" alt="" class="w-5 h-3.5 rounded-sm object-cover" loading="lazy" />') + '<span>' + esc(c.name) + '</span></button>';
    }).join('');
    countriesBar.querySelectorAll('[data-tvcc]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCountry = btn.getAttribute('data-tvcc');
        renderCountries();
        try {
          const targetEl = titleEl || grid;
          if (targetEl && typeof targetEl.scrollIntoView === 'function') {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } catch (e) {}
        loadCountryChannels(activeCountry, false);
      });
    });
  }

  function loadCountryChannels(code, forceRefresh) {
    const cObj = TV_COUNTRIES.find(x => x.code === code) || { name: code, flag: '📺' };
    if (titleEl) titleEl.textContent = cObj.flag + ' قنوات ' + cObj.name + ' المباشرة';
    if (!forceRefresh && channelCache[code]) {
      currentChannels = channelCache[code];
      setStatus('', false);
      renderChannels();
      return;
    }
    setStatus('⏳ جاري جلب أحدث روابط قنوات ' + esc(cObj.name) + '...', true);
    if (grid) grid.innerHTML = '';
    const bust = forceRefresh ? ('?t=' + Date.now()) : '';
    fetch((cObj.url || ('https://iptv-org.github.io/iptv/countries/' + encodeURIComponent(code) + '.m3u')) + bust)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(txt => {
        const list = parseM3U(txt);
        if (code === 'kids') {
          const _arPat = /[\u0600-\u06FF]|spacetoon|mbc\s*3|baraem|jeem|toyor|karameesh|atfal|mawaheb|majid|sat-?7\s*kids|taha|hodhod|arabic|arab/i;
          list.sort((a, b) => (_arPat.test(b.name) ? 1 : 0) - (_arPat.test(a.name) ? 1 : 0));
        }
        channelCache[code] = list;
        currentChannels = list;
        if (!list.length) {
          setStatus('لم تتوفر قنوات بث HTTPS مفتوحة لهذه الدولة حالياً. جرّب دولة أخرى أو اضغط تحديث.', true);
          return;
        }
        setStatus('', false);
        if (titleEl) titleEl.textContent = cObj.flag + ' قنوات ' + cObj.name + ' المباشرة (' + list.length + ')';
        renderChannels();
      })
      .catch(() => {
        setStatus('تعذّر جلب قائمة القنوات حالياً. <button id="tvRetryFetchBtn" type="button" class="mt-2 inline-block px-4 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold">🔄 إعادة المحاولة</button>', true);
        const rb = document.getElementById('tvRetryFetchBtn');
        if (rb) rb.addEventListener('click', () => loadCountryChannels(code, true));
      });
  }

  function renderChannels() {
    if (!grid) return;
    const q = (searchInp && searchInp.value || '').trim().toLowerCase();
    const list = currentChannels.filter(ch => !q || ch.name.toLowerCase().includes(q) || ch.group.toLowerCase().includes(q));
    if (!list.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد قنوات مطابقة للبحث.</div>';
      return;
    }
    grid.innerHTML = list.map((ch, idx) => {
      const logoHtml = ch.logo
        ? '<img src="' + esc(ch.logo) + '" alt="" loading="lazy" class="w-12 h-12 object-contain mx-auto mb-2 rounded-lg bg-slate-100 dark:bg-slate-800 p-1" onerror="this.remove()" />'
        : '<div class="w-12 h-12 mx-auto mb-2 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center text-xl">📺</div>';
      return '<button type="button" data-tv-idx="' + idx + '" class="group text-center p-3 rounded-2xl bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-800 hover:border-rose-500 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col items-center justify-between">' +
        logoHtml +
        '<div class="text-xs font-extrabold text-[#0f4c5c] dark:text-slate-100 line-clamp-2 leading-snug">' + esc(ch.name) + '</div>' +
        '<span class="mt-2 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300">● مباشر' + (ch.urls && ch.urls.length > 1 ? ' • ' + ch.urls.length + ' سيرفرات' : '') + '</span>' +
      '</button>';
    }).join('');
    grid.querySelectorAll('[data-tv-idx]').forEach(card => {
      card.addEventListener('click', () => {
        const ch = list[parseInt(card.getAttribute('data-tv-idx'), 10)];
        if (ch) playChannel(ch);
      });
    });
  }

  function destroyStream() {
    if (hlsInstance) {
      try { hlsInstance.destroy(); } catch (_) {}
      hlsInstance = null;
    }
    if (video) {
      try { video.pause(); video.removeAttribute('src'); video.load(); } catch (_) {}
    }
  }

  function renderServersBar() {
    const sbar = document.getElementById('tvServersBar');
    if (!sbar || !activeChannel) return;
    const urls = (activeChannel.urls && activeChannel.urls.length) ? activeChannel.urls : [activeChannel.url];
    sbar.classList.remove('hidden');
    sbar.innerHTML = '<span class="text-[11px] font-bold text-slate-300 ml-1">السيرفر:</span>' +
      urls.map((u, i) => {
        const isAct = i === activeServerIdx;
        return '<button type="button" data-tvsrv="' + i + '" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ' +
          (isAct ? 'bg-rose-600 text-white shadow' : 'bg-white/10 hover:bg-white/20 text-slate-200') +
          '">سيرفر ' + (i + 1) + '</button>';
      }).join('') +
      (urls.length === 1 ? '<span class="text-[10px] text-slate-400 mr-1">(مصدر واحد متوفر لهذه القناة حالياً)</span>' : '');
    sbar.querySelectorAll('[data-tvsrv]').forEach(b => {
      b.addEventListener('click', () => {
        activeServerIdx = parseInt(b.getAttribute('data-tvsrv'), 10) || 0;
        const chosen = urls[activeServerIdx] || urls[0];
        pRaw.href = chosen;
        renderServersBar();
        startHls(chosen);
      });
    });
  }

  
  function runTvAdGate(cb) {
    try {
      const last = parseInt(localStorage.getItem('afaq_tv_ad_last') || '0', 10) || 0;
      if (Date.now() - last < 120000) { cb(); return; }
      localStorage.setItem('afaq_tv_ad_last', String(Date.now()));
    } catch (e) {}
    let ov = document.getElementById('afaqTvAdGate');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'afaqTvAdGate';
      ov.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(2,9,15,.86);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:12px;overflow-y:auto;';
      ov.innerHTML =
        '<div style="width:100%;max-width:390px;max-height:84vh;overflow-y:auto;border-radius:18px;padding:14px;background:#0d2b3b;color:#f8fafc;border:1px solid rgba(250,204,21,.45);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.6);">' +
        '<div style="font-size:15px;font-weight:900;color:#fde047;">جاري تجهيز القناة المباشرة...</div>' +
        '<div style="font-size:12px;color:#cbd5e1;margin-top:4px;">إعلان داعم للبث المجاني (تهدئة دقيقتين)</div>' +
        '<div id="afaqTvAdCount" style="width:48px;height:48px;border-radius:50%;margin:8px auto 10px;border:3px solid #facc15;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#fde047;">5</div>' +
        '<div id="afaqTvAdSlot" style="max-height:190px;overflow-y:auto;overflow-x:hidden;border-radius:10px;margin:8px 0 12px;"></div>' +
        '<div style="display:flex;gap:8px;justify-content:center;">' +
        '<button id="afaqTvAdGo" type="button" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#0f172a;border:0;border-radius:12px;padding:8px 14px;font-weight:900;font-size:12.5px;cursor:pointer;">تخطي (5)</button>' +
        '<button id="afaqTvAdClose" type="button" style="background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:12px;padding:8px 12px;font-weight:800;font-size:12.5px;cursor:pointer;">إلغاء</button>' +
        '</div></div>';
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    const cEl = document.getElementById('afaqTvAdCount');
    const goEl = document.getElementById('afaqTvAdGo');
    const clEl = document.getElementById('afaqTvAdClose');
    const slot = document.getElementById('afaqTvAdSlot');
    const adNode = document.getElementById('container-80418b4d2a821779103ea11921362980');
    let adHomePlaceholder = document.getElementById('afaqAdHomePlaceholder');
    function restoreAdNode() {
      if (adNode && adHomePlaceholder && adHomePlaceholder.parentNode) {
        adHomePlaceholder.parentNode.insertBefore(adNode, adHomePlaceholder);
      }
    }
    if (slot && adNode) {
      if (!adHomePlaceholder && adNode.parentNode) {
        adHomePlaceholder = document.createElement('span');
        adHomePlaceholder.id = 'afaqAdHomePlaceholder';
        adHomePlaceholder.style.display = 'none';
        adNode.parentNode.insertBefore(adHomePlaceholder, adNode.nextSibling);
      }
      slot.innerHTML = '';
      slot.appendChild(adNode);
    } else if (slot && !slot.dataset.loaded) {
      slot.dataset.loaded = '1';
      const box = document.createElement('div');
      box.id = 'container-80418b4d2a821779103ea11921362980';
      slot.appendChild(box);
      const sc = document.createElement('script');
      sc.async = true;
      sc.setAttribute('data-cfasync', 'false');
      sc.src = 'https://bauval.org/21/80418b4d2a821779103ea11921362980';
      slot.appendChild(sc);
    }
    let left = 5;
    if (cEl) cEl.textContent = String(left);
    if (goEl) { goEl.disabled = true; goEl.textContent = 'انتظر (' + left + ')...'; goEl.style.opacity = '.65'; }
    clearInterval(window.__afaqTvAdTimer);
    window.__afaqTvAdTimer = setInterval(() => {
      left--;
      if (left <= 0) {
        clearInterval(window.__afaqTvAdTimer);
        if (cEl) cEl.textContent = '✓';
        if (goEl) { goEl.disabled = false; goEl.textContent = '▶ تشغيل القناة الآن'; goEl.style.opacity = '1'; }
      } else {
        if (cEl) cEl.textContent = String(left);
        if (goEl) goEl.textContent = 'انتظر (' + left + ')...';
      }
    }, 1000);
    if (goEl) goEl.onclick = () => { clearInterval(window.__afaqTvAdTimer); restoreAdNode(); ov.style.display = 'none'; cb(); };
    if (clEl) clEl.onclick = () => { clearInterval(window.__afaqTvAdTimer); restoreAdNode(); ov.style.display = 'none'; };
  }

  function playChannel(ch) {
    activeChannel = ch;
    activeServerIdx = 0;
    const firstUrl = (ch.urls && ch.urls[0]) || ch.url;
    if (!modal || !video) return;
    pTitle.textContent = '📺 ' + ch.name;
    pStatus.textContent = '⏳ جاري الاتصال بالبث المباشر...';
    pRaw.href = firstUrl;
    if (errOv) errOv.classList.add('hidden');
    runTvAdGate(() => {
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      renderServersBar();
      startHls(firstUrl);
    });
    if (typeof window.__afaqUpdateTvPP === 'function') window.__afaqUpdateTvPP();
  }
  window.afaqStepChannel = afaqStepChannel;
function afaqStepChannel(delta) {
    if (!currentChannels || !currentChannels.length) return;
    let idx = currentChannels.findIndex(c => c === activeChannel || (activeChannel && c.name === activeChannel.name));
    if (idx < 0) idx = 0;
    const nextIdx = (idx + delta + currentChannels.length) % currentChannels.length;
    playChannel(currentChannels[nextIdx]);
  }
  (function wireTvYTControls() {
    const prevB = document.getElementById('tvPrevChBtn');
    const nextB = document.getElementById('tvNextChBtn');
    const ppB = document.getElementById('tvPlayPauseBtn');
    window.__afaqUpdateTvPP = () => {
      if (!ppB || !video) return;
      ppB.textContent = video.paused ? '▶ تشغيل' : '⏸ إيقاف';
    };
    if (prevB) prevB.addEventListener('click', () => afaqStepChannel(-1));
    if (nextB) nextB.addEventListener('click', () => afaqStepChannel(1));
    if (ppB && video) {
      ppB.addEventListener('click', () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
        window.__afaqUpdateTvPP();
      });
      video.addEventListener('play', window.__afaqUpdateTvPP);
      video.addEventListener('pause', window.__afaqUpdateTvPP);
    }
    window.addEventListener('keydown', (e) => {
      if (!modal || modal.classList.contains('hidden')) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') afaqStepChannel(1);
      else if (e.key === 'ArrowLeft') afaqStepChannel(-1);
    });
  })();

  function startHls(url) {
    destroyStream();
    if (errOv) errOv.classList.add('hidden');
    pStatus.textContent = '⏳ جاري تشغيل وإصلاح البث...';
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      video.onplaying = () => { pStatus.textContent = '🟢 البث يعمل الآن مباشر'; };
      video.onerror = () => {
        pStatus.textContent = '🔴 تعذّر التشغيل';
        if (errOv) errOv.classList.remove('hidden');
      };
      video.play().catch(() => {});
      return;
    }
    ensureHls().then(HlsLib => {
      if (!HlsLib || !HlsLib.isSupported()) {
        video.src = url;
        video.play().catch(() => { if (errOv) errOv.classList.remove('hidden'); });
        return;
      }
      hlsInstance = new HlsLib({ enableWorker: true, lowLatencyMode: true, maxBufferLength: 12 });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);
      hlsInstance.on(HlsLib.Events.MANIFEST_PARSED, () => {
        pStatus.textContent = '🟢 البث يعمل الآن مباشر';
        video.play().catch(() => {});
      });
      hlsInstance.on(HlsLib.Events.ERROR, (ev, data) => {
        if (data && data.fatal) {
          pStatus.textContent = '🔴 البث غير متاح الآن';
          if (errOv) errOv.classList.remove('hidden');
        }
      });
    });
  }

  function closePlayer() {
    destroyStream();
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  window.openLiveTvSection = function() {
    if (typeof currentArticleId !== 'undefined' && currentArticleId && typeof showHome === 'function') showHome();
    const toHide = ['homeHero','catalogControls','resultsHeader','articlesGrid','paginationWrap','gamesSection','booksSection','animeSection','quranSection','hadithSection','prayerSection','countdownSection','loveSection','marketsSection','aboutSection','visitedIntroBanner'];
    toHide.forEach(id => {
      const e = document.getElementById(id);
      if (e) e.classList.add('hidden');
    });
    if (tvSec) {
      location.href = '/tv/'; return; /* disabled inline tvSection */;
      if (typeof mountAdSlot === 'function') mountAdSlot('tv');
      if (typeof window.loadSectionSocialBar === 'function') window.loadSectionSocialBar();
      renderCountries();
      loadCountryChannels(activeCountry, false);
      setTimeout(() => tvSec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  };

  function hideTvOnOtherMode() {
    if (tvSec) tvSec.classList.add('hidden');
  }
  document.querySelectorAll('.mode-tab').forEach(btn => btn.addEventListener('click', hideTvOnOtherMode));

  if (backHomeBtn) backHomeBtn.addEventListener('click', () => {
    hideTvOnOtherMode();
    if (typeof window.switchMainMode === 'function') window.switchMainMode('articles');
    const cc = document.getElementById('catalogControls');
    if (cc) cc.classList.remove('hidden');
    (el('readerView') && !el('readerView').classList.contains('hidden') ? el('readerView').scrollIntoView({ behavior: 'auto', block: 'start' }) : window.scrollTo(0, 0));
  });
  if (refreshListBtn) refreshListBtn.addEventListener('click', () => loadCountryChannels(activeCountry, true));
  if (searchInp) searchInp.addEventListener('input', renderChannels);
  if (closeBtn) closeBtn.addEventListener('click', closePlayer);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closePlayer(); });
  if (retryBtn) retryBtn.addEventListener('click', () => { if (activeChannel) { const u = (activeChannel.urls && activeChannel.urls[activeServerIdx]) || activeChannel.url; startHls(u); } });
  if (ovRetryBtn) ovRetryBtn.addEventListener('click', () => { if (activeChannel) { const urls = (activeChannel.urls && activeChannel.urls.length) ? activeChannel.urls : [activeChannel.url]; if (urls.length > 1) { activeServerIdx = (activeServerIdx + 1) % urls.length; renderServersBar(); } const u = urls[activeServerIdx] || urls[0]; pRaw.href = u; startHls(u); } });
  if (fsBtn) fsBtn.addEventListener('click', () => {
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });
})();


;/* === script === */

window.loadSectionSocialBar = function() {

  // Smart Lazy Adsterra Social Bar: stays OFF homepage main menu, loads once inside any article or inner section
  window.__afaqSocialBarLoaded = false;
  window.__afaqLoadSocialBarInner = function() {
    if (window.__afaqSocialBarLoaded) return;
    // Never load Adsterra Social Bar inside Games section or game player modal (avoid double ads)
    var gs = document.getElementById('gamesSection');
    var pm = document.getElementById('gmPlayerModal');
    var lm = document.getElementById('gameModal');
    var _qSec = document.getElementById('quranSection');
    var _hSec = document.getElementById('hadithSection');
    var _pSec = document.getElementById('prayerSection');
    if ((_qSec && !_qSec.classList.contains('hidden')) || (_hSec && !_hSec.classList.contains('hidden')) || (_pSec && !_pSec.classList.contains('hidden'))) return;
    if ((gs && !gs.classList.contains('hidden')) || (pm && !pm.classList.contains('hidden')) || (lm && !lm.classList.contains('hidden'))) return;
    window.__afaqSocialBarLoaded = true;
    try {
      var s = document.createElement('script');
      s.src = 'https://bauval.org/14/a4d606a360d7d07797ae73f662296b55';
      s.async = true;
      s.setAttribute('data-cfasync', 'false');
      document.body.appendChild(s);
    } catch (e) {}
  };
  document.addEventListener('click', function(ev) {
    if (window.__afaqSocialBarLoaded) return;
    var trigger = ev.target && ev.target.closest && ev.target.closest('[data-open], [data-mode]:not([data-mode="home"]), #bentoLoveBtn, #bentoCountdownBtn, #bentoReleasesBtn, #booksModeBtn, #animeModeBtn, #quranModeBtn, #hadithModeBtn, #newsModeBtn, #tvModeBtn');
    if (trigger) {
      setTimeout(function(){ window.__afaqLoadSocialBarInner(); }, 1800);
    }
  });

  // so floating popups never bleed onto the main homepage/header.
  return;
};


;/* === script === */

(function() {
  // Start clean: NOTHING opens below the arch grid until the user clicks a section!
  function collapseHomeContent() {
    const ids = ['homeHero','catalogControls','resultsHeader','articlesGrid','pagination','paginationWrap','gamesSection','booksSection','animeSection','quranSection','hadithSection','prayerSection','countdownSection','loveSection','marketsSection','aboutSection','tvSection','newsSection','releases2027Section','visitedIntroBanner','readerView','homeAdSlot'];
    ids.forEach(id => {
      const n = document.getElementById(id);
      if (n) n.classList.add('hidden');
    });
    document.querySelectorAll('#mainModeTabs > button.mode-tile-active').forEach(b => {
      b.classList.remove('mode-tile-active');
      b.classList.add('mode-tile-idle');
    });
  }

  function revealArticlesAndScroll() {
    ['catalogControls','resultsHeader','articlesGrid','pagination','paginationWrap','homeAdSlot'].forEach(id => {
      const n = document.getElementById(id);
      if (n) n.classList.remove('hidden');
    });
    const t = document.getElementById('catalogControls') || document.getElementById('articlesGrid');
    if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  function maybeCollapseOnHome(){
    const q = new URLSearchParams(location.search || '');
    const h = (location.hash || '').toLowerCase();
    if (!q.get('article') && !q.get('id') && !q.get('open') && (!h || h === '#')) {
      collapseHomeContent();
    }
  }
  window.addEventListener('DOMContentLoaded', () => {
    maybeCollapseOnHome();
    setTimeout(maybeCollapseOnHome, 180);
  });

  // When clicking Articles arch card -> reveal articles & scroll down
  const artBtn = document.querySelector('#mainModeTabs [data-mode="articles"]');
  if (artBtn) artBtn.addEventListener('click', revealArticlesAndScroll);

  // Bottom Navigation handlers
  function setBnActive(id) {
    ['bnHomeBtn','bnSearchBtn','bnSavedBtn','bnAboutBtn'].forEach(k => {
      const b = document.getElementById(k);
      if (b) b.classList.toggle('bn-active', k === id);
    });
  }
  const bnHome = document.getElementById('bnHomeBtn');
  const bnSearch = document.getElementById('bnSearchBtn');
  const bnSaved = document.getElementById('bnSavedBtn');
  const bnAbout = document.getElementById('bnAboutBtn');

  window.__afaqBnReady = true;
  if (bnHome) bnHome.addEventListener('click', () => {
    if (typeof window.afaqCloseAllAndGoHome === 'function') {
      window.afaqCloseAllAndGoHome();
      return;
    }
    setBnActive('bnHomeBtn');
    try { collapseHomeContent(); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (bnSearch) bnSearch.addEventListener('click', () => {
    setBnActive('bnSearchBtn');
    const rv = document.getElementById('readerView');
    if (rv && !rv.classList.contains('hidden')) rv.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const inp = (window.innerWidth < 768 ? document.getElementById('searchInputMobile') : document.getElementById('searchInput')) || document.getElementById('searchInputMobile') || document.getElementById('searchInput');
      if (inp) { inp.focus(); inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }, 220);
  });
  if (bnSaved) bnSaved.addEventListener('click', () => {
    setBnActive('bnSavedBtn');
    const sb = document.getElementById('openSavedBtn');
    if (sb) sb.click();
    try { revealArticlesAndScroll(); } catch (e) {}
  });
  if (bnAbout) bnAbout.addEventListener('click', () => {
    setBnActive('bnAboutBtn');
    try { if (typeof window.switchMainMode === 'function') window.switchMainMode('about'); } catch (e) {}
    const ab = document.getElementById('aboutSection');
    if (ab) {
      ab.classList.remove('hidden');
      setTimeout(() => ab.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  });
})();



;/* === Top 50 Anime Guide Switcher & Loader === */
(function() {
  let guideData = null;
  let guideLoading = false;

  const btnGuide = document.getElementById('animeGuideTabBtn');
  const btnStories = document.getElementById('animeStoriesTabBtn');
  const wrapGuide = document.getElementById('animeGuideWrap');
  const wrapStories = document.getElementById('animeStoriesWrap');
  const grid = document.getElementById('animeGuideGrid');
  const searchInp = document.getElementById('animeGuideSearch');

  function setActiveTab(isGuide) {
    if (!wrapGuide || !wrapStories || !btnGuide || !btnStories) return;
    wrapGuide.classList.toggle('hidden', !isGuide);
    wrapStories.classList.toggle('hidden', isGuide);
    if (isGuide) {
      btnGuide.className = 'flex-1 min-w-[165px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-gradient-to-l from-purple-700 to-fuchsia-600 text-white shadow';
      btnStories.className = 'flex-1 min-w-[165px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#0f4c5c] hover:text-white';
      loadGuide();
    } else {
      btnStories.className = 'flex-1 min-w-[165px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-gradient-to-l from-purple-700 to-fuchsia-600 text-white shadow';
      btnGuide.className = 'flex-1 min-w-[165px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#0f4c5c] hover:text-white';
    }
  }

  function renderGuide(filter) {
    if (!grid || !Array.isArray(guideData)) return;
    const q = (filter || '').trim().toLowerCase();
    const list = q ? guideData.filter(it => (it.ar + ' ' + it.en + ' ' + it.genre + ' ' + it.studio).toLowerCase().includes(q)) : guideData;
    if (!list.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد نتائج مطابقة</div>';
      return;
    }
    const GC = {
      shonen:  { c1:'#0b2a34', c2:'#0f4c5c', c3:'#d97706', ico:'🔥' },
      action:  { c1:'#2e1065', c2:'#6b21a8', c3:'#e11d48', ico:'⚔️' },
      mystery: { c1:'#020617', c2:'#1e3a5f', c3:'#38bdf8', ico:'🔍' },
      fantasy: { c1:'#1e1b4b', c2:'#4338ca', c3:'#14b8a6', ico:'✨' },
      scifi:   { c1:'#082f49', c2:'#0284c7', c3:'#6366f1', ico:'🚀' },
      sports:  { c1:'#064e3b', c2:'#059669', c3:'#0ea5e9', ico:'🏆' },
      drama:   { c1:'#500724', c2:'#be185d', c3:'#c084fc', ico:'🌸' },
      comedy:  { c1:'#78350f', c2:'#d97706', c3:'#e11d48', ico:'😄' },
    };
    grid.innerHTML = list.map(it => {
      const cfg = GC[it.genreKey] || GC.action;
      return (
        '<a href="anime/' + it.slug + '.html" class="group rounded-2xl p-2.5 bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 hover:border-[#c8963e] shadow-sm transition flex flex-col justify-between gap-2">' +
          '<div style="display:flex;flex-direction:column;justify-content:space-between;min-height:102px;width:100%;border-radius:12px;overflow:hidden;padding:10px 12px;background:linear-gradient(125deg,' + cfg.c1 + ' 0%,' + cfg.c2 + ' 55%,' + cfg.c3 + ' 100%);">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">' +
              '<span style="padding:2px 8px;border-radius:9999px;background:rgba(0,0,0,0.32);border:1px solid rgba(255,255,255,0.28);font-size:10px;font-weight:800;color:#fde68a;">#' + it.rank + '</span>' +
              '<span style="width:28px;height:28px;border-radius:9999px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.28);display:inline-flex;align-items:center;justify-content:center;font-size:13px;">' + cfg.ico + '</span>' +
            '</div>' +
            '<div style="min-width:0;width:100%;margin-top:10px;text-align:right;">' +
              '<div style="color:#ffffff;font-weight:800;font-size:15px;line-height:1.25;text-shadow:0 1px 4px rgba(0,0,0,0.4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + it.ar + '</div>' +
              '<div style="color:rgba(255,255,255,0.85);font-weight:600;font-size:11px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" dir="ltr">' + it.en + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="px-1 space-y-1">' +
            '<p class="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">' + it.summary + '</p>' +
            '<div class="flex items-center justify-between text-[10px] font-bold pt-1.5 border-t border-[#f1ece2] dark:border-slate-800">' +
              '<span class="text-slate-500">' + it.genre + ' • ' + it.year + '</span>' +
              '<span class="flex items-center gap-1.5"><button type="button" onclick="event.preventDefault();event.stopPropagation();window.afaqQuickShare&&window.afaqQuickShare(\'' + it.ar + '\', location.origin + \'/anime/' + it.slug + '.html\')" class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#0f4c5c] dark:text-[#f7dca0] hover:bg-[#c8963e] hover:text-white transition">🔗</button><span class="text-[#c8963e]">ترتيب المشاهدة ←</span></span>' +
            '</div>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  async function loadGuide() {
    if (guideData || guideLoading || !grid) return;
    guideLoading = true;
    grid.innerHTML = '<div class="col-span-full text-center py-6 text-sm font-bold opacity-75">جاري تحميل دليل أشهر 50 أنمي...</div>';
    try {
      const res = await fetch('data/anime-guide.json', { cache: 'default' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      guideData = await res.json();
      renderGuide(searchInp ? searchInp.value : '');
    } catch (e) {
      grid.innerHTML = '<div class="col-span-full text-center py-6 text-sm font-bold text-rose-500">تعذر تحميل الدليل — <a href="anime/index.html" class="underline">افتح الفهرس مباشرة</a></div>';
    } finally {
      guideLoading = false;
    }
  }

  if (btnGuide) btnGuide.addEventListener('click', () => setActiveTab(true));
  if (btnStories) btnStories.addEventListener('click', () => setActiveTab(false));
  if (searchInp) searchInp.addEventListener('input', () => renderGuide(searchInp.value));

  // Lazy-load the guide whenever user opens the Anime section
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-mode="anime"]');
    if (t) setTimeout(() => { setActiveTab(true); }, 60);
  });
})();



;/* === Live Auto-Updating Multilingual News Engine (RSS-to-JSON, Copyright-Safe) === */
(function() {
  const FEEDS_BY_LANG = {
    ar: {
      world:   [ { name:'BBC عربي', url:'https://feeds.bbci.co.uk/arabic/rss.xml' }, { name:'الجزيرة نت', url:'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9' }, { name:'فرانس 24', url:'https://www.france24.com/ar/rss' } ],
      sports:  [ { name:'فرانس 24 — رياضة', url:'https://www.france24.com/ar/رياضة/rss' } ],
      tech:    [ { name:'AITnews تقنية', url:'https://aitnews.com/feed/' } ],
      economy: [ { name:'فرانس 24 — اقتصاد', url:'https://www.france24.com/ar/اقتصاد/rss' } ],
    },
    en: {
      world:   [ { name:'BBC World', url:'https://feeds.bbci.co.uk/news/world/rss.xml' }, { name:'France 24 EN', url:'https://www.france24.com/en/rss' } ],
      sports:  [ { name:'BBC Sport', url:'https://feeds.bbci.co.uk/sport/rss.xml' } ],
      tech:    [ { name:'BBC Tech', url:'https://feeds.bbci.co.uk/news/technology/rss.xml' } ],
      economy: [ { name:'BBC Business', url:'https://feeds.bbci.co.uk/news/business/rss.xml' } ],
    },
    tr: {
      world:   [ { name:'TRT Haber', url:'https://www.trthaber.com/manset_articles.rss' }, { name:'BBC Türkçe', url:'https://feeds.bbci.co.uk/turkce/rss.xml' } ],
      sports:  [ { name:'TRT Haber — Spor', url:'https://www.trthaber.com/spor_articles.rss' } ],
      tech:    [ { name:'TRT Haber — Teknoloji', url:'https://www.trthaber.com/bilim_teknoloji_articles.rss' } ],
      economy: [ { name:'TRT Haber — Ekonomi', url:'https://www.trthaber.com/ekonomi_articles.rss' } ],
    },
    fr: {
      world:   [ { name:'France 24 FR', url:'https://www.france24.com/fr/rss' }, { name:'BBC Afrique', url:'https://feeds.bbci.co.uk/afrique/rss.xml' } ],
      sports:  [ { name:'France 24 Sport', url:'https://www.france24.com/fr/sports/rss' } ],
      tech:    [ { name:'France 24 Tech', url:'https://www.france24.com/fr/eco-tech/rss' } ],
      economy: [ { name:'France 24 Éco', url:'https://www.france24.com/fr/economie/rss' } ],
    },
    es: {
      world:   [ { name:'BBC Mundo', url:'https://feeds.bbci.co.uk/mundo/rss.xml' }, { name:'France 24 ES', url:'https://www.france24.com/es/rss' } ],
      sports:  [ { name:'France 24 Deportes', url:'https://www.france24.com/es/deportes/rss' } ],
      tech:    [ { name:'BBC Mundo Tech', url:'https://feeds.bbci.co.uk/mundo/rss.xml' } ],
      economy: [ { name:'France 24 Economía', url:'https://www.france24.com/es/economia/rss' } ],
    },
    de: {
      world:   [ { name:'DW Deutsch', url:'https://rss.dw.com/xml/rss-de-all' } ],
      sports:  [ { name:'DW Sport', url:'https://rss.dw.com/xml/rss-de-sport' } ],
      tech:    [ { name:'DW Wissenschaft', url:'https://rss.dw.com/xml/rss-de-wissenschaft' } ],
      economy: [ { name:'DW Wirtschaft', url:'https://rss.dw.com/xml/rss-de-all' } ],
    },
    ru: {
      world:   [ { name:'BBC Русская', url:'https://feeds.bbci.co.uk/russian/rss.xml' } ],
      sports:  [ { name:'BBC Русская', url:'https://feeds.bbci.co.uk/russian/rss.xml' } ],
      tech:    [ { name:'BBC Русская', url:'https://feeds.bbci.co.uk/russian/rss.xml' } ],
      economy: [ { name:'BBC Русская', url:'https://feeds.bbci.co.uk/russian/rss.xml' } ],
    },
    it: {
      world:   [ { name:'ANSA', url:'https://www.ansa.it/sito/ansait_rss.xml' } ],
      sports:  [ { name:'ANSA Sport', url:'https://www.ansa.it/sito/notizie/sport/sport_rss.xml' } ],
      tech:    [ { name:'ANSA Tech', url:'https://www.ansa.it/sito/notizie/tecnologia/tecnologia_rss.xml' } ],
      economy: [ { name:'ANSA Economia', url:'https://www.ansa.it/sito/notizie/economia/economia_rss.xml' } ],
    },
    pt: {
      world:   [ { name:'BBC Brasil', url:'https://feeds.bbci.co.uk/portuguese/rss.xml' }, { name:'RTP Mundo', url:'https://www.rtp.pt/noticias/rss/mundo' } ],
      sports:  [ { name:'RTP Desporto', url:'https://www.rtp.pt/noticias/rss/desporto' } ],
      tech:    [ { name:'BBC Brasil', url:'https://feeds.bbci.co.uk/portuguese/rss.xml' } ],
      economy: [ { name:'RTP Economia', url:'https://www.rtp.pt/noticias/rss/economia' } ],
    },
    fa: {
      world:   [ { name:'BBC فارسی', url:'https://feeds.bbci.co.uk/persian/rss.xml' } ],
      sports:  [ { name:'BBC فارسی', url:'https://feeds.bbci.co.uk/persian/rss.xml' } ],
      tech:    [ { name:'BBC فارسی', url:'https://feeds.bbci.co.uk/persian/rss.xml' } ],
      economy: [ { name:'BBC فارسی', url:'https://feeds.bbci.co.uk/persian/rss.xml' } ],
    },
    ur: {
      world:   [ { name:'BBC اردو', url:'https://feeds.bbci.co.uk/urdu/rss.xml' } ],
      sports:  [ { name:'BBC اردو', url:'https://feeds.bbci.co.uk/urdu/rss.xml' } ],
      tech:    [ { name:'BBC اردو', url:'https://feeds.bbci.co.uk/urdu/rss.xml' } ],
      economy: [ { name:'BBC اردو', url:'https://feeds.bbci.co.uk/urdu/rss.xml' } ],
    },
    hi: {
      world:   [ { name:'BBC हिन्दी', url:'https://feeds.bbci.co.uk/hindi/rss.xml' } ],
      sports:  [ { name:'BBC हिन्दी', url:'https://feeds.bbci.co.uk/hindi/rss.xml' } ],
      tech:    [ { name:'BBC हिन्दी', url:'https://feeds.bbci.co.uk/hindi/rss.xml' } ],
      economy: [ { name:'BBC हिन्दी', url:'https://feeds.bbci.co.uk/hindi/rss.xml' } ],
    },
  };

  const UI_BY_LANG = {
    ar: { badge:'بث إخباري متجدد تلقائياً • من مصادر رسمية', title:'الأخبار العاجلة المباشرة', sub:'يُحدَّث تلقائياً لعرض أحدث العناوين والملخصات مع رابط المصدر الأصلي.', refresh:'تحديث الأخبار', home:'🏠 الرئيسية', urgent:'عاجل', world:'عاجل وعالمية', sports:'رياضة', tech:'تقنية', economy:'اقتصاد', search:'ابحث في العناوين...', read:'اقرأ الخبر من المصدر ↗', updated:'آخر تحديث:', count:'خبر', loading:'جاري تحميل الأخبار المباشرة...', empty:'لا توجد أخبار مطابقة حالياً.', err:'تعذر جلب الأخبار الآن — اضغط «تحديث الأخبار».' },
    en: { badge:'Auto-updating live news • Official RSS sources', title:'Live Breaking News', sub:'Automatically updated headlines and short summaries with direct source links.', refresh:'Refresh News', home:'🏠 Home', urgent:'LIVE', world:'World & Breaking', sports:'Sports', tech:'Tech', economy:'Business', search:'Search headlines...', read:'Read at source ↗', updated:'Updated:', count:'items', loading:'Loading live news...', empty:'No matching news right now.', err:'Could not load news — tap Refresh.' },
    tr: { badge:'Otomatik güncellenen haberler • Resmi RSS kaynakları', title:'Canlı Son Dakika Haberleri', sub:'Başlıklar ve kısa özetler kaynak bağlantısıyla otomatik güncellenir.', refresh:'Haberleri Yenile', home:'🏠 Ana Sayfa', urgent:'CANLI', world:'Dünya & Gündem', sports:'Spor', tech:'Teknoloji', economy:'Ekonomi', search:'Başlıklarda ara...', read:'Kaynaktan oku ↗', updated:'Güncelleme:', count:'haber', loading:'Haberler yükleniyor...', empty:'Eşleşen haber bulunamadı.', err:'Haberler yüklenemedi — Yenile’ye basın.' },
    fr: { badge:'Actualités mises à jour automatiquement • Sources officielles', title:'Actualités en direct', sub:'Titres et résumés courts avec lien direct vers la source.', refresh:'Actualiser', home:'🏠 Accueil', urgent:'DIRECT', world:'Monde & Flash', sports:'Sports', tech:'Tech', economy:'Économie', search:'Rechercher...', read:'Lire la source ↗', updated:'Mis à jour :', count:'articles', loading:'Chargement des actualités...', empty:'Aucun résultat.', err:'Impossible de charger — réessayez.' },
    es: { badge:'Noticias actualizadas automáticamente • Fuentes oficiales', title:'Noticias en vivo', sub:'Titulares y resúmenes breves con enlace directo a la fuente.', refresh:'Actualizar', home:'🏠 Inicio', urgent:'VIVO', world:'Mundo', sports:'Deportes', tech:'Tecnología', economy:'Economía', search:'Buscar titulares...', read:'Leer en la fuente ↗', updated:'Actualizado:', count:'noticias', loading:'Cargando noticias...', empty:'Sin resultados.', err:'No se pudo cargar — reintenta.' },
    de: { badge:'Automatisch aktualisierte Nachrichten • Offizielle Quellen', title:'Live-Nachrichten', sub:'Schlagzeilen und kurze Zusammenfassungen mit Quellenlink.', refresh:'Aktualisieren', home:'🏠 Start', urgent:'LIVE', world:'Welt', sports:'Sport', tech:'Technik', economy:'Wirtschaft', search:'Schlagzeilen suchen...', read:'Zur Quelle ↗', updated:'Aktualisiert:', count:'Meldungen', loading:'Nachrichten werden geladen...', empty:'Keine Treffer.', err:'Laden fehlgeschlagen — erneut versuchen.' },
    ru: { badge:'Автообновляемые новости • Официальные источники', title:'Новости онлайн', sub:'Заголовки и краткие сводки со ссылкой на источник.', refresh:'Обновить', home:'🏠 Главная', urgent:'ЭФИР', world:'Мир', sports:'Спорт', tech:'Технологии', economy:'Экономика', search:'Поиск по заголовкам...', read:'Читать в источнике ↗', updated:'Обновлено:', count:'новостей', loading:'Загрузка новостей...', empty:'Ничего не найдено.', err:'Не удалось загрузить — обновите.' },
    it: { badge:'Notizie aggiornate automaticamente • Fonti ufficiali', title:'Notizie in Diretta', sub:'Titoli e brevi riassunti con link diretto alla fonte.', refresh:'Aggiorna', home:'🏠 Home', urgent:'LIVE', world:'Mondo', sports:'Sport', tech:'Tech', economy:'Economia', search:'Cerca titoli...', read:'Leggi alla fonte ↗', updated:'Aggiornato:', count:'notizie', loading:'Caricamento notizie...', empty:'Nessun risultato.', err:'Errore di caricamento — riprova.' },
    pt: { badge:'Notícias atualizadas automaticamente • Fontes oficiais', title:'Notícias ao Vivo', sub:'Manchetes e resumos curtos com link direto para a fonte.', refresh:'Atualizar', home:'🏠 Início', urgent:'VIVO', world:'Mundo', sports:'Esportes', tech:'Tech', economy:'Economia', search:'Buscar manchetes...', read:'Ler na fonte ↗', updated:'Atualizado:', count:'notícias', loading:'Carregando notícias...', empty:'Nenhum resultado.', err:'Erro ao carregar — tente novamente.' },
    fa: { badge:'اخبار به‌روزرسانی خودکار • منابع رسمی', title:'اخبار فوری زنده', sub:'تیترها و خلاصه کوتاه با لینک مستقیم به منبع اصلی.', refresh:'به‌روزرسانی', home:'🏠 خانه', urgent:'فوری', world:'جهان', sports:'ورزش', tech:'فناوری', economy:'اقتصاد', search:'جستجو در تیترها...', read:'خواندن در منبع ↗', updated:'به‌روزرسانی:', count:'خبر', loading:'در حال بارگذاری اخبار...', empty:'موردی یافت نشد.', err:'خطا در دریافت — دوباره تلاش کنید.' },
    ur: { badge:'خودکار اپڈیٹ خبریں • مستند ذرائع', title:'لائیو تازہ خبریں', sub:'سرخیاں اور مختصر خلاصہ اصل ذریعے کے لنک کے ساتھ۔', refresh:'ریفریش', home:'🏠 ہوم', urgent:'لائیو', world:'دنیا', sports:'کھیل', tech:'ٹیکنالوجی', economy:'معیشت', search:'سرخیاں تلاش کریں...', read:'اصل ذریعے پر پڑھیں ↗', updated:'اپڈیٹ:', count:'خبریں', loading:'خبریں لوڈ ہو رہی ہیں...', empty:'کوئی خبر نہیں ملی۔', err:'لوڈ نہیں ہو سکا — دوبارہ کوشش کریں۔' },
    hi: { badge:'स्वचालित लाइव समाचार • आधिकारिक स्रोत', title:'ताज़ा समाचार लाइव', sub:'शीर्षक और संक्षिप्त सारांश मूल स्रोत के लिंक के साथ।', refresh:'रीफ़्रेश', home:'🏠 होम', urgent:'लाइव', world:'दुनिया', sports:'खेल', tech:'तकनीक', economy:'अर्थव्यवस्था', search:'शीर्षक खोजें...', read:'स्रोत पर पढ़ें ↗', updated:'अपडेट:', count:'खबरें', loading:'समाचार लोड हो रहे हैं...', empty:'कोई परिणाम नहीं।', err:'लोड नहीं हो सका — पुनः प्रयास करें।' },
  };

  function getLang() {
    try {
      const m = document.cookie.match(/googtrans=\/[^/]+\/([a-zA-Z-]+)/);
      if (m && m[1]) return m[1].slice(0, 2).toLowerCase();
      const s = localStorage.getItem('afaq_lang');
      if (s && s.length >= 2) return s.slice(0, 2).toLowerCase();
    } catch (e) {}
    return (document.documentElement.lang || 'ar').slice(0, 2).toLowerCase();
  }
  function getUi() { return UI_BY_LANG[getLang()] || UI_BY_LANG.en; }
  function getFeedLang() { return FEEDS_BY_LANG[getLang()] ? getLang() : 'en'; }

  function applyNewsUiLang() {
    const u = getUi();
    const set = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
    set('newsHeroBadge', u.badge);
    set('newsHeroTitle', u.title);
    set('newsHeroSub', u.sub);
    set('newsRefreshLabel', u.refresh);
    set('newsBackHomeBtn', u.home);
    set('newsTickerBadge', u.urgent);
    ['world','sports','tech','economy'].forEach(k => {
      const sp = document.querySelector('[data-nlbl="' + k + '"]');
      if (sp) sp.textContent = u[k];
    });
    const si = document.getElementById('newsSearchInput');
    if (si) si.placeholder = u.search;
  }

  const CACHE_MS = 30 * 60 * 1000;
  let currentCat = 'world';
  let loadedItems = [];
  let lastLangKey = '';

  function stripHtml(s) {
    const tmp = document.createElement('div');
    tmp.innerHTML = String(s || '');
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }
  function shortSummary(s, maxLen) {
    const clean = stripHtml(s);
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
  }
  function fmtAgo(pubDate) {
    const t = new Date(pubDate).getTime();
    if (!t || isNaN(t)) return '';
    const mins = Math.max(1, Math.floor((Date.now() - t) / 60000));
    const isAr = getLang() === 'ar';
    if (mins < 60) return isAr ? ('منذ ' + mins + ' د') : (mins + 'm ago');
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return isAr ? ('منذ ' + hrs + ' س') : (hrs + 'h ago');
    const days = Math.floor(hrs / 24);
    return isAr ? ('منذ ' + days + ' ي') : (days + 'd ago');
  }
  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function updateTicker(items) {
    const trk = document.getElementById('newsTickerTrack');
    if (!trk || !items.length) return;
    const top = items.slice(0, 10);
    const html = top.map(it =>
      '<a href="' + esc(it.link) + '" target="_blank" rel="noopener noreferrer" class="px-5 hover:text-amber-300 transition">' +
        '<span class="text-sky-300 font-black">[' + esc(it.source) + ']</span> ' + esc(it.title) +
      '</a><span class="opacity-50">•</span>'
    ).join('');
    trk.innerHTML = html + html;
  }

  function renderNews(filter) {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    const u = getUi();
    const q = (filter || '').trim().toLowerCase();
    const list = q
      ? loadedItems.filter(it => (it.title + ' ' + it.summary + ' ' + it.source).toLowerCase().includes(q))
      : loadedItems;
    if (!list.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-10 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 text-sm font-bold text-slate-500">' + esc(u.empty) + '</div>';
      return;
    }
    grid.innerHTML = list.slice(0, 30).map(it => (
      '<article class="rounded-2xl p-4 bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 hover:border-sky-500 shadow-sm transition flex flex-col justify-between gap-3">' +
        '<div class="space-y-2">' +
          '<div class="flex items-center justify-between gap-2 text-[10px] font-bold">' +
            '<span class="px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300">' + esc(it.source) + '</span>' +
            '<span class="text-slate-500 dark:text-slate-400">' + esc(fmtAgo(it.pubDate)) + '</span>' +
          '</div>' +
          '<h3 class="font-extrabold text-sm sm:text-base leading-snug text-[#0f4c5c] dark:text-[#f7dca0]">' + esc(it.title) + '</h3>' +
          (it.summary ? '<p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">' + esc(it.summary) + '</p>' : '') +
        '</div>' +
        '<div class="pt-2 border-t border-[#f1ece2] dark:border-slate-800 flex items-center justify-between gap-2">' +
          '<button type="button" onclick="window.afaqQuickShare&&window.afaqQuickShare(' + JSON.stringify(it.title).replace(/"/g,'&quot;') + ',' + JSON.stringify(it.link).replace(/"/g,'&quot;') + ')" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-[#0f4c5c] dark:text-[#f7dca0] hover:bg-[#c8963e] hover:text-white transition">' + (getLang() === 'ar' ? '🔗 مشاركة' : (getLang() === 'tr' ? '🔗 Paylaş' : '🔗 Share')) + '</button>' +
          '<a href="' + esc(it.link) + '" target="_blank" rel="noopener noreferrer" class="text-xs font-extrabold text-sky-700 dark:text-sky-300 hover:underline">' + esc(u.read) + '</a>' +
        '</div>' +
      '</article>'
    )).join('');
  }

  async function fetchCategory(cat, forceRefresh) {
    currentCat = cat;
    applyNewsUiLang();
    const u = getUi();
    const fl = getFeedLang();
    lastLangKey = fl;
    const status = document.getElementById('newsStatusLabel');
    const grid = document.getElementById('newsGrid');
    const cacheKey = 'afaq_news_v2_' + fl + '_' + cat;

    if (!forceRefresh) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (cached && Array.isArray(cached.items) && cached.items.length && (Date.now() - cached.ts) < CACHE_MS) {
          loadedItems = cached.items;
          updateTicker(loadedItems);
          renderNews(document.getElementById('newsSearchInput')?.value || '');
          if (status) status.textContent = u.updated + ' ' + new Date(cached.ts).toLocaleTimeString(getLang(), { hour:'2-digit', minute:'2-digit' }) + ' • ' + loadedItems.length + ' ' + u.count;
          return;
        }
      } catch (e) {}
    }

    loadedItems = [];
    const trkLoading = document.getElementById('newsTickerTrack');
    if (trkLoading) trkLoading.innerHTML = '<span class="px-5">' + esc(u.loading) + '</span>';
    if (status) status.textContent = u.loading;
    if (grid) grid.innerHTML = '<div class="col-span-full text-center py-10 text-sm font-bold opacity-75">' + esc(u.loading) + '</div>';

    const sources = (FEEDS_BY_LANG[fl] && FEEDS_BY_LANG[fl][cat]) || FEEDS_BY_LANG.en.world;
    async function tryFetchRss(src) {
      const encUrl = encodeURIComponent(src.url);
      const endpoints = [
        { type: 'rss2json', url: '/api/news?url=' + encUrl },
        { type: 'rss2json', url: 'https://api.rss2json.com/v1/api.json?rss_url=' + encUrl },
        { type: 'rss2json', url: 'https://rss2json.com/api.json?rss_url=' + encUrl },
        { type: 'jsonfeed', url: 'https://feed2json.org/convert?url=' + encUrl },
        { type: 'jsonfeed', url: 'https://www.toptal.com/developers/feed2json/convert?url=' + encUrl },
      ];
      for (const ep of endpoints) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const res = await fetch(ep.url, { cache: 'default' });
            if (res.status === 429 && attempt === 0) {
              await new Promise(r => setTimeout(r, 900));
              continue;
            }
            if (!res.ok) break;
            const json = await res.json();
            if (ep.type === 'rss2json' && json.status === 'ok' && Array.isArray(json.items) && json.items.length) {
              return json.items.slice(0, 18).map(it => ({
                title: stripHtml(it.title),
                summary: shortSummary(it.description || it.content || '', 155),
                link: it.link || '#',
                pubDate: it.pubDate || '',
                source: src.name,
              })).filter(x => x.title && x.link.startsWith('http'));
            }
            if (ep.type === 'jsonfeed' && Array.isArray(json.items) && json.items.length) {
              return json.items.slice(0, 18).map(it => ({
                title: stripHtml(it.title || ''),
                summary: shortSummary(it.summary || it.content_html || it.content_text || '', 155),
                link: it.url || it.id || '#',
                pubDate: it.date_published || '',
                source: src.name,
              })).filter(x => x.title && String(x.link).startsWith('http'));
            }
            break;
          } catch (e) { break; }
        }
      }
      return [];
    }

    const merged = [];
    const seen = new Set();
    // Fetch sequentially to avoid hitting rss2json 429 rate-limit!
    for (const src of sources) {
      const list = await tryFetchRss(src);
      list.forEach(item => {
        const k = item.title.slice(0, 45);
        if (!seen.has(k)) { seen.add(k); merged.push(item); }
      });
      if (merged.length >= 10) break;
    }
    // If category feed returned 0 (rate-limit/empty), try same-language world feed before giving up
    if (!merged.length && cat !== 'world' && FEEDS_BY_LANG[fl] && FEEDS_BY_LANG[fl].world) {
      for (const src of FEEDS_BY_LANG[fl].world) {
        const list = await tryFetchRss(src);
        list.forEach(item => {
          const k = item.title.slice(0, 45);
          if (!seen.has(k)) { seen.add(k); merged.push(item); }
        });
        if (merged.length >= 6) break;
      }
    }
    // If still empty, fall back to stale cache for this language+category if available
    if (!merged.length) {
      try {
        const stale = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (stale && Array.isArray(stale.items) && stale.items.length) {
          stale.items.forEach(it => merged.push(it));
        }
      } catch (e) {}
    }
    merged.sort((a, b) => (new Date(b.pubDate).getTime() || 0) - (new Date(a.pubDate).getTime() || 0));

    if (merged.length) {
      loadedItems = merged.slice(0, 30);
      try { localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: loadedItems })); } catch (e) {}
      updateTicker(loadedItems);
      renderNews(document.getElementById('newsSearchInput')?.value || '');
      if (status) status.textContent = u.updated + ' ' + new Date().toLocaleTimeString(getLang(), { hour:'2-digit', minute:'2-digit' }) + ' • ' + loadedItems.length + ' ' + u.count;
    } else {
      const trkErr = document.getElementById('newsTickerTrack');
      if (trkErr) trkErr.innerHTML = '<span class="px-5">' + esc(u.err) + '</span>';
      if (status) status.textContent = u.err;
      if (grid) grid.innerHTML = '<div class="col-span-full text-center py-10 rounded-2xl bg-white dark:bg-[#132329] border border-rose-300/60 dark:border-rose-800 text-sm font-bold text-rose-600 dark:text-rose-300">' + esc(u.err) + '</div>';
    }
  }

  window.refreshNewsForLang = function() {
    applyNewsUiLang();
    const sec = document.getElementById('newsSection');
    if (sec && !sec.classList.contains('hidden') && getFeedLang() !== lastLangKey) {
      fetchCategory(currentCat, false);
    }
  };

  window.openLiveNewsSection = function() {
    ['homeHero','catalogControls','resultsHeader','articlesGrid','pagination','paginationWrap','gamesSection','booksSection','animeSection','quranSection','hadithSection','prayerSection','countdownSection','loveSection','marketsSection','aboutSection','tvSection','visitedIntroBanner','readerView','homeAdSlot'].forEach(id => {
      const n = document.getElementById(id);
      if (n) n.classList.add('hidden');
    });
    const sec = document.getElementById('newsSection');
    if (sec) {
      sec.classList.remove('hidden');
      setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    const adHost = document.getElementById('adBannerHost');
    const adSlot = document.getElementById('newsBottomAdSlot');
    if (adHost && adSlot) {
      adSlot.appendChild(adHost);
      adSlot.classList.remove('hidden');
    }
    if (typeof window.loadSectionSocialBar === 'function') window.loadSectionSocialBar();
    fetchCategory(currentCat, false);
  };

  function bindNewsUi() {
    applyNewsUiLang();
    document.querySelectorAll('.news-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.news-cat-btn').forEach(b => {
          b.className = 'news-cat-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-700 transition';
        });
        btn.className = 'news-cat-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#1d4ed8] text-white shadow transition';
        fetchCategory(btn.dataset.ncat || 'world', false);
      });
    });
    const refBtn = document.getElementById('newsRefreshBtn');
    if (refBtn) refBtn.addEventListener('click', () => fetchCategory(currentCat, true));
    const backBtn = document.getElementById('newsBackHomeBtn');
    if (backBtn) backBtn.addEventListener('click', () => {
      const hb = document.getElementById('bnHomeBtn');
      if (hb) hb.click();
    });
    const sInp = document.getElementById('newsSearchInput');
    if (sInp) sInp.addEventListener('input', () => renderNews(sInp.value));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindNewsUi);
  else bindNewsUi();
})();


;/* === Quick Share Helper (Web Share API + Clipboard Toast) === */
window.afaqQuickShare = function(title, url) {
  const shareUrl = url || window.location.href;
  const shareTitle = title || document.title;
  if (navigator.share) {
    navigator.share({ title: shareTitle, url: shareUrl }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      const t = document.getElementById('afaqShareToast');
      if (t) { t.classList.remove('hidden'); setTimeout(() => t.classList.add('hidden'), 2200); }
    }).catch(() => {});
  }
};

;/* === Top 50 Manga Guide Tab Controller === */
(function() {
  let mangaData = null;
  let mangaLoading = false;
  const btnAnime = document.getElementById('animeGuideTabBtn');
  const btnManga = document.getElementById('mangaGuideTabBtn');
  const btnStories = document.getElementById('animeStoriesTabBtn');
  const wrapAnime = document.getElementById('animeGuideWrap');
  const wrapManga = document.getElementById('mangaGuideWrap');
  const wrapStories = document.getElementById('animeStoriesWrap');
  const grid = document.getElementById('mangaGuideGrid');
  const searchInp = document.getElementById('mangaGuideSearch');
  if (!btnManga || !wrapManga || !grid) return;

  const ACTIVE = 'flex-1 min-w-[125px] px-3 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-gradient-to-l from-purple-700 to-fuchsia-600 text-white shadow';
  const IDLE = 'flex-1 min-w-[125px] px-3 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#0f4c5c] hover:text-white';

  function renderManga(filter) {
    if (!Array.isArray(mangaData)) return;
    const q = (filter || '').trim().toLowerCase();
    const list = q ? mangaData.filter(it => (it.ar + ' ' + it.en + ' ' + it.author + ' ' + it.genre).toLowerCase().includes(q)) : mangaData;
    if (!list.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد نتائج مطابقة</div>';
      return;
    }
    grid.innerHTML = list.map(it => (
      '<a href="manga/' + it.slug + '.html" class="group rounded-2xl p-2.5 bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 hover:border-[#c8963e] shadow-sm transition flex flex-col justify-between gap-2">' +
        '<div style="display:flex;flex-direction:column;justify-content:space-between;min-height:102px;width:100%;border-radius:12px;overflow:hidden;padding:10px 12px;background:linear-gradient(125deg,' + it.c1 + ' 0%,' + it.c2 + ' 100%);">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">' +
            '<span style="padding:2px 8px;border-radius:9999px;background:rgba(0,0,0,0.32);border:1px solid rgba(255,255,255,0.28);font-size:10px;font-weight:800;color:#fde68a;">#' + it.rank + '</span>' +
            '<span style="width:28px;height:28px;border-radius:9999px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.28);display:inline-flex;align-items:center;justify-content:center;font-size:13px;">' + it.emoji + '</span>' +
          '</div>' +
          '<div style="min-width:0;width:100%;margin-top:10px;text-align:right;">' +
            '<div style="color:#ffffff;font-weight:800;font-size:15px;line-height:1.25;text-shadow:0 1px 4px rgba(0,0,0,0.4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + it.ar + '</div>' +
            '<div style="color:rgba(255,255,255,0.85);font-weight:600;font-size:11px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" dir="ltr">' + it.en + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="px-1 space-y-1">' +
          '<p class="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">' + it.summary + '</p>' +
          '<div class="flex items-center justify-between text-[10px] font-bold pt-1.5 border-t border-[#f1ece2] dark:border-slate-800">' +
            '<span class="text-slate-500">' + it.genre + ' • ' + it.volumes + '</span>' +
            '<span class="flex items-center gap-1.5"><button type="button" onclick="event.preventDefault();event.stopPropagation();window.afaqQuickShare&&window.afaqQuickShare(\'' + it.ar + '\', location.origin + \'/manga/' + it.slug + '.html\')" class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#0f4c5c] dark:text-[#f7dca0] hover:bg-[#c8963e] hover:text-white transition">🔗</button><span class="text-[#c8963e]">التفاصيل ←</span></span>' +
          '</div>' +
        '</div>' +
      '</a>'
    )).join('');
  }

  async function loadManga() {
    if (mangaData || mangaLoading) return;
    mangaLoading = true;
    grid.innerHTML = '<div class="col-span-full text-center py-6 text-sm font-bold opacity-75">جاري تحميل دليل أشهر 50 مانغا...</div>';
    try {
      const res = await fetch('data/manga-guide.json', { cache: 'default' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      mangaData = await res.json();
      renderManga(searchInp ? searchInp.value : '');
    } catch (e) {
      grid.innerHTML = '<div class="col-span-full text-center py-6 text-sm font-bold text-rose-500">تعذر تحميل الدليل — <a href="manga/index.html" class="underline">افتح الفهرس مباشرة</a></div>';
    } finally { mangaLoading = false; }
  }

  btnManga.addEventListener('click', () => {
    wrapManga.classList.remove('hidden');
    if (wrapAnime) wrapAnime.classList.add('hidden');
    if (wrapStories) wrapStories.classList.add('hidden');
    btnManga.className = ACTIVE;
    if (btnAnime) btnAnime.className = IDLE;
    if (btnStories) btnStories.className = IDLE;
    loadManga();
  });
  if (btnAnime) btnAnime.addEventListener('click', () => { wrapManga.classList.add('hidden'); btnManga.className = IDLE; btnAnime.className = ACTIVE; });
  if (btnStories) btnStories.addEventListener('click', () => { wrapManga.classList.add('hidden'); btnManga.className = IDLE; btnStories.className = ACTIVE; });
  if (searchInp) searchInp.addEventListener('input', () => renderManga(searchInp.value));
})();


;/* === 2027 Anime & Games Release Countdown Engine === */
(function() {
  const ITEMS = [
    // Games (11 verified 2027 titles)
    { type:'game', title:'Danganronpa 2×2', date:'2027-01-14', exact:true, plat:'PC • PS5 • Xbox • Switch', dev:'Spike Chunsoft / Gemdrops', genre:'تحقيق وغموض / رواية بصرية', c1:'#0f172a', c2:'#db2777', emoji:'🎮', q:'Danganronpa',
      desc:'إعادة إحياء محدثة لواحدة من أشهر ألعاب التحقيق والغموض اليابانية مع تحسينات بصرية وتجربة قصة مشوقة.',
      more:'تجمع اللعبة بين الحوارات التفاعلية وحل القضايا داخل محاكمات سريعة الإيقاع تتطلب ملاحظة دقيقة للأدلة والتناقضات.' },
    { type:'game', title:'Stranger Than Heaven', date:'2027-01-15', exact:true, plat:'PC • PS5 • Xbox', dev:'RGG Studio / Sega', genre:'أكشن ومغامرة', c1:'#1e1b4b', c2:'#0ea5e9', emoji:'🗡️', q:'Stranger Than Heaven',
      desc:'لعبة أكشن ومغامرة جديدة من مطوري سلسلة Like a Dragon تدور عبر مدن وفترات زمنية مختلفة في اليابان.',
      more:'تقدّم اللعبة نظام قتال متطور يستمر بالتوسع مع التقدم في القصة، إلى جانب خمس مدن يابانية مميزة ومهام جانبية غنية.' },
    { type:'game', title:'Titan Quest II', date:'2027-01-19', exact:true, plat:'PC • PS5 • Xbox', dev:'Grimlore Games / THQ Nordic', genre:'أكشن RPG', c1:'#422006', c2:'#ca8a04', emoji:'⚔️', q:'Titan Quest II',
      desc:'عودة سلسلة الأكشن RPG الكلاسيكية في عالم الأساطير الإغريقية مع قتال مطوّر وتخصيص عميق للشخصية.',
      more:'يمكنك دمج فئتين قتاليتين لتصميم أسلوب لعبك الخاص واستكشاف معابد وسواحل مستوحاة من الأساطير القديمة.' },
    { type:'game', title:'Forza Horizon 6 (PS5)', date:'2027-01-26', exact:true, plat:'PS5 • Xbox • PC', dev:'Playground Games', genre:'سباقات عالم مفتوح', c1:'#003791', c2:'#ef4444', emoji:'🏎️', q:'Forza Horizon',
      desc:'أحد أضخم إصدارات سباقات العالم المفتوح مع عشرات السيارات ومسارات متنوعة ورسومات واقعية مذهلة.',
      more:'يجمع الإصدار بين السباقات الحرة والتحديات الموسمية وتعديل السيارات بالكامل لعشاق القيادة السريعة.' },
    { type:'game', title:'Until Dawn 2', date:'2027-01-28', exact:true, plat:'PS5', dev:'Sony Interactive', genre:'رعب سينمائي تفاعلي', c1:'#111827', c2:'#991b1b', emoji:'🕯️', q:'Until Dawn',
      desc:'تجربة رعب سينمائية تفاعلية حيث يغيّر كل قرار تتخذه مصير الشخصيات ونهاية القصة بالكامل.',
      more:'تدور الأحداث في جزيرة معزولة حيث تتشابك خياراتك السريعة مع توتر القصة لإنتاج عشرات النهايات المختلفة.' },
    { type:'game', title:'Metro 2039', date:'2027-02-04', exact:true, plat:'PC • PS5 • Xbox', dev:'4A Games', genre:'تصويب وبقاء', c1:'#1f2937', c2:'#d97706', emoji:'🚇', q:'Metro 2039',
      desc:'لعبة تصويب وبقاء مظلمة داخل أنقاض موسكو تعتمد على التسلل وإدارة الموارد بأجواء متوترة.',
      more:'تستمر السلسلة بتركيزها على الأجواء السينمائية الواقعية والأسلحة اليدوية والصراع للبقاء على السطح المتجمّد.' },
    { type:'game', title:'Tomb Raider: Legacy of Atlantis', date:'2027-02-12', exact:true, plat:'PC • PS5 • Xbox • Switch 2', dev:'Crystal Dynamics', genre:'مغامرة وألغاز', c1:'#064e3b', c2:'#0284c7', emoji:'🏺', q:'Tomb Raider',
      desc:'مغامرة جديدة مع لارا كروفت لاستكشاف أسرار قديمة وحل ألغاز بيئية ومعارك مشوّقة.',
      more:'تعود روح الاستكشاف الكلاسيكي مع تسلق وممرات مخفية وأسرار أثرية موزعة عبر مناطق ضخمة ومتنوعة.' },
    { type:'game', title:'Persona 4 Revival', date:'2027-02-18', exact:true, plat:'PC • PS5 • Xbox • Switch 2', dev:'Atlus', genre:'JRPG / غموض وحياة مدرسية', c1:'#854d0e', c2:'#f59e0b', emoji:'🎭', q:'Persona 4',
      desc:'نسخة محدثة من التحفة اليابانية RPG تجمع بين الحياة المدرسية وحل الألغاز ومعارك الأدوار.',
      more:'تتميز بتطوير شامل للرسوميات والموسيقى مع الحفاظ على الشخصيات المحبوبة وأسلوب السرد الذي صنع شهرة السلسلة.' },
    { type:'game', title:'Fable', date:'2027-02-23', exact:true, plat:'PC • PS5 • Xbox', dev:'Playground Games / Xbox', genre:'فانتازيا RPG عالم مفتوح', c1:'#14532d', c2:'#10b981', emoji:'🧚', q:'Fable',
      desc:'إعادة إطلاق ضخمة لعالم الفانتازيا الشهير مع حرية اختيارات كبيرة وحس فكاهي مميز وعالم حيّ.',
      more:'كل تصرف تقوم به في القرى والمدن ينعكس على سمعتك وتفاعل العالم معك في تجربة خيالية دافئة ومشوقة.' },
    { type:'game', title:'Resident Evil Veronica', date:'2027-03-19', exact:true, plat:'PC • PS5 • Xbox • Switch 2', dev:'Capcom', genre:'رعب وبقاء', c1:'#450a0a', c2:'#b91c1c', emoji:'🧟', q:'Resident Evil',
      desc:'عودة إحدى كلاسيكيات رعب البقاء برسومات حديثة وتجربة تحكم مطوّرة لمحبي السلسلة.',
      more:'تقدّم تجربة متوازنة بين حل الألغاز وإدارة الذخيرة ومواجهات الزعماء بأسلوب ريميك حديث عالي الجودة.' },
    { type:'game', title:'God of War Laufey', date:'2027-05-20', exact:true, plat:'PS5', dev:'Santa Monica Studio', genre:'أكشن ومغامرة أسطورية', c1:'#0f4c5c', c2:'#3b82f6', emoji:'🪓', q:'God of War',
      desc:'فصل جديد من عالم God of War ببطولة المحاربة لوفـي مع قتال سريع ومزيج من الأسلوب الحديث والكلاسيكي.',
      more:'يمزج القتال بين السرعة والقدرات الأسطورية في بيئات ساحرة تروي جانباً جديداً ومثيراً من أساطير السلسلة.' },
    // Anime (9 verified 2027 titles)
    { type:'anime', title:'One-Punch Man S3 Part 2', date:'2027-01-09', exact:true, plat:'مسلسل • J.C.Staff', dev:'J.C.Staff', genre:'أكشن / كوميديا خارقة', c1:'#7c2d12', c2:'#f59e0b', emoji:'👊', url:'anime/one-punch-man.html',
      desc:'الجزء الثاني من الموسم الثالث يستكمل مواجهات جمعية الأبطال والوحوش بأكشن سريع وكوميديا سايتاما.',
      more:'يواصل تصعيد الصراع مع جمعية الوحوش بمواجهات كبرى تظهر فيها قدرات الأبطال من الفئة S بشكل أعمق.' },
    { type:'anime', title:'Shangri-La Frontier S3', date:'2027-01-10', exact:true, plat:'Crunchyroll • C2C', dev:'C2C', genre:'مغامرة / ألعاب واقع افتراضي', c1:'#0c4a6e', c2:'#22d3ee', emoji:'🐦', url:'anime/index.html',
      desc:'منافسات ألعاب عالمية جديدة ومغامرات حماسية لراكورو داخل عالم الواقع الافتراضي.',
      more:'يستكمل الموسم تحديات الزعماء الفريدين والمنافسات الجماعية عالية السرعة برسوميات قتالية ناعمة.' },
    { type:'anime', title:'Sakamoto Days S2', date:'2027-01-18', exact:true, plat:'Netflix • TMS', dev:'TMS Entertainment', genre:'أكشن / كوميديا', c1:'#1e293b', c2:'#10b981', emoji:'🕶️', url:'anime/index.html',
      desc:'الموسم الثاني يعيد ساكاموتو في قتالات سلسة ومواقف كوميدية جديدة لحماية عائلته ومتجره الهادئ.',
      more:'يتميز بتصميم مشاهد حركة مبتكرة تستخدم أدوات المتجر اليومية بروح مرحة وإيقاع ممتع جداً.' },
    { type:'anime', title:'THE ONE PIECE (Remake)', date:'2027-02-04', exact:true, plat:'Netflix • WIT Studio', dev:'WIT Studio', genre:'شونين / مغامرات', c1:'#0f4c5c', c2:'#eab308', emoji:'🏴‍☠️', url:'anime/one-piece.html',
      desc:'إعادة إنتاج عصرية لأول آرك (الأزرق الشرقي) من ون بيس برسومات سينمائية عالية الجودة من استوديو WIT.',
      more:'فرصة مثالية للمشاهدين الجدد والقدامى للاستمتاع ببداية رحلة لوفي بإيقاع مشدود وجودة تحريك حديثة (7 حلقات).' },
    { type:'anime', title:'Kagurabachi', date:'2027-04-03', exact:true, plat:'Crunchyroll • CyPic', dev:'CyPic', genre:'أكشن / فانتازيا مظلمة', c1:'#18181b', c2:'#dc2626', emoji:'🗡️', url:'anime/index.html',
      desc:'واحد من أكثر الأنميات الجديدة انتظاراً لعام 2027؛ قصة أكشن وانتقام بسيوف مسحورة وإيقاع سريع.',
      more:'تستلهم القتال السريع واللقطات السينمائية الجريئة من أفلام الأكشن الحديثة، ما جعلها حديث جمهور المانغا والأنمي.' },
    { type:'anime', title:'Detective Conan: Two Great Detectives', date:'2027-04-16', exact:true, plat:'فيلم سينمائي • TMS', dev:'TMS Entertainment', genre:'غموض / تحقيق', c1:'#020617', c2:'#2563eb', emoji:'🔍', url:'anime/detective-conan.html',
      desc:'فيلم المحقق كونان الجديد لعام 2027 مع قضية غامضة ومواجهة تحقيق مشوقة.',
      more:'يقدّم الفيلم أجواء سينمائية عالية التوتر تجمع بين الألغاز الذكية والمطاردات السريعة التي يشتهر بها كونان.' },
    { type:'anime', title:'Haikyu!! vs. The Little Giant', date:'2027-06-04', exact:true, plat:'فيلم • Production I.G', dev:'Production I.G', genre:'رياضة / كرة طائرة', c1:'#9a3412', c2:'#f97316', emoji:'🏐', url:'anime/haikyuu.html',
      desc:'فيلم هايكيو المرتقب الذي يقدم مواجهة رياضية حاسمة مليئة بالحماس والمشاعر.',
      more:'يحمل الفيلم طاقة عالية ورسوميات ديناميكية تركز على شغف هيناتا ونمو الفريق في أخطر مباريات البطولة.' },
    { type:'anime', title:'Dandadan S3', date:'2027-07-01', exact:false, plat:'يوليو 2027 (تقريبي)', dev:'Science SARU', genre:'أكشن / خوارق وكوميديا', c1:'#581c87', c2:'#ec4899', emoji:'👽', url:'anime/dan-da-dan.html',
      desc:'عودة مومو وأوكارون في مغامرة مجنونة جديدة تجمع بين الأشباح والفضائيين والكوميديا السريعة.',
      more:'الموسم الثالث يقدّم شخصيات جديدة ويوسّع نطاق المعارك بأسلوب التحريك المبتكر لاستوديو Science SARU.' },
    { type:'anime', title:'One Piece Film: God Valley', date:'2027-08-06', exact:true, plat:'فيلم • Toei Animation', dev:'Toei Animation', genre:'شونين / مغامرات ملحمية', c1:'#7f1d1d', c2:'#c8963e', emoji:'⚓', url:'anime/one-piece.html',
      desc:'فيلم ون بيس السينمائي المرتقب الذي يروي أحداث جزيرة غود فالي الأسطورية قبل عصر القراصنة العظيم.',
      more:'تدور الأحداث قبل 38 عاماً من العصر الحالي في صراع أسطوري يجمع أقوى طواقم القراصنة في تاريخ العالم.' },
  ];

  const LIVE_FEEDS = [
    { name:'IGN Games', tag:'🎮 ألعاب', url:'https://feeds.feedburner.com/ign/games-all' },
    { name:'Eurogamer', tag:'🎮 ألعاب', url:'https://www.eurogamer.net/feed' },
    { name:'Anime News Network', tag:'🎌 أنمي', url:'https://www.animenewsnetwork.com/all/rss.xml?ann-edition=us' },
  ];

  const btnOpen = document.getElementById('bentoReleasesBtn');
  const sec = document.getElementById('releases2027Section');
  const btnBack = document.getElementById('releasesBackHomeBtn');
  const grid = document.getElementById('releasesGrid');
  const searchInp = document.getElementById('releasesSearchInput');
  if (!btnOpen || !sec || !grid) return;

  let curTab = 'all';
  let timer = null;
  let liveCache = null;

  function fmtCountdown(iso) {
    const diff = new Date(iso + 'T00:00:00Z').getTime() - Date.now();
    if (diff <= 0) return '<span style="display:inline-block;padding:4px 10px;border-radius:10px;background:#10b981;color:#fff;font-weight:900;font-size:12px;">🎉 صدر الآن!</span>';
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const box = (val, lbl, clr) =>
      '<div style="border-radius:12px;padding:6px 2px;background:rgba(15,76,92,0.08);border:1px solid rgba(15,76,92,0.12);">' +
        '<div style="font-size:14px;font-weight:900;color:' + clr + ';">' + val + '</div>' +
        '<div style="font-size:9px;color:#64748b;font-weight:700;">' + lbl + '</div>' +
      '</div>';
    return '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;" dir="ltr">' +
      box(d, 'يوم', '#0f4c5c') +
      box(String(h).padStart(2,'0'), 'ساعة', '#0f4c5c') +
      box(String(m).padStart(2,'0'), 'دقيقة', '#0f4c5c') +
      box(String(s).padStart(2,'0'), 'ثانية', '#0284c7') +
    '</div>';
  }

  function storeBtn(href, label, bg) {
    return '<a href="' + href + '" target="_blank" rel="noopener noreferrer" style="background:' + bg + ';color:#ffffff;padding:4px 9px;border-radius:8px;font-size:10px;font-weight:800;text-decoration:none;display:inline-block;">' + label + '</a>';
  }

  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function stripHtml(s) {
    const tmp = document.createElement('div');
    tmp.innerHTML = String(s || '');
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g,' ').trim();
  }

  async function loadLiveTab() {
    grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">📡 جاري جلب آخر إعلانات الألعاب والأنمي تلقائياً...</div>';
    try {
      const cacheKey = 'afaq_rel_live_v1';
      if (!liveCache) {
        try {
          const saved = JSON.parse(localStorage.getItem(cacheKey) || 'null');
          if (saved && Date.now() - saved.ts < 15 * 60 * 1000 && Array.isArray(saved.items) && saved.items.length) liveCache = saved.items;
        } catch(e) {}
      }
      if (!liveCache) {
        const results = await Promise.allSettled(LIVE_FEEDS.map(f =>
          fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(f.url))
            .then(r => r.json())
            .then(d => (d && d.status === 'ok' && Array.isArray(d.items)) ? d.items.slice(0, 6).map(x => ({
              title: stripHtml(x.title),
              summary: stripHtml(x.description || '').slice(0, 145) + '…',
              link: x.link,
              source: f.name,
              tag: f.tag,
              pubDate: x.pubDate || ''
            })) : [])
        ));
        liveCache = results.flatMap(r => r.status === 'fulfilled' ? r.value : []).sort((a,b) => new Date(b.pubDate) - new Date(a.pubDate));
        try { localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: liveCache })); } catch(e) {}
      }
      if (!liveCache.length) throw new Error('empty');
      grid.innerHTML = liveCache.map(it => (
        '<article class="rounded-2xl p-4 bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 shadow-sm flex flex-col justify-between gap-2.5">' +
          '<div class="space-y-1.5">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:800;">' +
              '<span style="padding:2px 8px;border-radius:9999px;background:#e0f2fe;color:#0369a1;">' + esc(it.tag) + ' • ' + esc(it.source) + '</span>' +
            '</div>' +
            '<h3 style="font-weight:800;font-size:13.5px;line-height:1.4;margin:0;" dir="ltr" class="text-[#0f4c5c] dark:text-[#f7dca0]">' + esc(it.title) + '</h3>' +
            '<p style="font-size:11.5px;line-height:1.5;margin:0;" dir="ltr" class="text-slate-600 dark:text-slate-300">' + esc(it.summary) + '</p>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid #f1ece2;font-size:11px;font-weight:800;">' +
            (function(){
              const _lg = (typeof currentLang !== 'undefined' && currentLang) ? currentLang : (localStorage.getItem('afaq_lang') || 'ar');
              const _t = {
                ar:{sh:'🔗 مشاركة', tr:'🌐 ترجمة الخبر', rd:'المصدر ↗'},
                en:{sh:'🔗 Share', tr:'🌐 Translate', rd:'Source ↗'},
                tr:{sh:'🔗 Paylaş', tr:'🌐 Çevir', rd:'Kaynak ↗'},
                fr:{sh:'🔗 Partager', tr:'🌐 Traduire', rd:'Source ↗'},
                de:{sh:'🔗 Teilen', tr:'🌐 Übersetzen', rd:'Quelle ↗'},
                es:{sh:'🔗 Compartir', tr:'🌐 Traducir', rd:'Fuente ↗'},
                ru:{sh:'🔗 Поделиться', tr:'🌐 Перевести', rd:'Источник ↗'},
                fa:{sh:'🔗 اشتراک', tr:'🌐 ترجمه خبر', rd:'منبع ↗'},
                ur:{sh:'🔗 شیئر', tr:'🌐 ترجمہ', rd:'ماخذ ↗'},
                id:{sh:'🔗 Bagikan', tr:'🌐 Terjemahkan', rd:'Sumber ↗'},
                zh:{sh:'🔗 分享', tr:'🌐 翻译', rd:'来源 ↗'},
                ja:{sh:'🔗 共有', tr:'🌐 翻訳', rd:'ソース ↗'}
              }[_lg] || {sh:'🔗 مشاركة', tr:'🌐 ترجمة الخبر', rd:'المصدر ↗'};
              const trUrl = 'https://translate.google.com/translate?sl=auto&tl=' + encodeURIComponent(_lg) + '&u=' + encodeURIComponent(it.link || '');
              return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;width:100%;justify-content:space-between;">' +
                '<button type="button" onclick="window.afaqQuickShare&&window.afaqQuickShare(' + JSON.stringify(it.title).replace(/"/g,'&quot;') + ',' + JSON.stringify(it.link).replace(/"/g,'&quot;') + ')" style="background:#f1f5f9;color:#0f4c5c;padding:4px 8px;border-radius:8px;border:none;font-size:10px;font-weight:800;cursor:pointer;">' + _t.sh + '</button>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<a href="' + esc(trUrl) + '" target="_blank" rel="noopener noreferrer" style="background:#e0f2fe;color:#0369a1;padding:4px 8px;border-radius:8px;font-size:10px;font-weight:800;text-decoration:none;">' + _t.tr + '</a>' +
                  '<a href="' + esc(it.link) + '" target="_blank" rel="noopener noreferrer" style="color:#0284c7;text-decoration:none;">' + _t.rd + '</a>' +
                '</div>' +
              '</div>';
            })() +
          '</div>' +
        '</article>'
      )).join('');
    } catch (e) {
      grid.innerHTML = '<div class="col-span-full text-center py-8 rounded-2xl bg-white dark:bg-[#132329] border border-[#e8dfd1] text-sm font-bold text-slate-600">يمكنك تصفح قائمة إصدارات 2027 المحدثة أدناه — يتم تحديث المصادر المباشرة تلقائياً عند توفرها.</div>';
    }
  }

  function render() {
    if (curTab === 'live') { loadLiveTab(); return; }
    const q = (searchInp ? searchInp.value : '').trim().toLowerCase();
    const list = ITEMS.filter(it => (curTab === 'all' || it.type === curTab) && (!q || (it.title + ' ' + it.plat + ' ' + it.desc + ' ' + it.genre + ' ' + it.dev).toLowerCase().includes(q)));
    if (!list.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد نتائج مطابقة</div>';
      return;
    }
    grid.innerHTML = list.map((it, idx) => {
      const enc = encodeURIComponent(it.q || it.title);
      const stores = it.type === 'game'
        ? '<div style="display:flex;flex-wrap:wrap;gap:5px;padding-top:8px;border-top:1px solid #f1ece2;">' +
            storeBtn('https://store.steampowered.com/search/?term=' + enc, 'Steam', '#1b2838') +
            storeBtn('https://store.epicgames.com/en-US/browse?q=' + enc, 'Epic', '#2a2a2a') +
            storeBtn('https://store.playstation.com/en-us/search/' + enc, 'PS Store', '#003791') +
            storeBtn('https://www.xbox.com/en-us/search?q=' + enc, 'Xbox', '#107c10') +
            storeBtn('https://www.nintendo.com/us/search/#q=' + enc, 'Switch', '#e60012') +
          '</div>'
        : '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid #f1ece2;font-size:11px;font-weight:800;">' +
            '<a href="' + it.url + '" style="color:#c8963e;text-decoration:none;">افتح دليل الأنمي ←</a>' +
            '<button type="button" onclick="window.afaqQuickShare&&window.afaqQuickShare(\'' + it.title.replace(/'/g,'') + ' — ' + it.date + '\',location.href)" style="background:#f1f5f9;color:#0f4c5c;padding:4px 9px;border-radius:8px;border:none;font-size:10px;font-weight:800;cursor:pointer;">🔗 مشاركة</button>' +
          '</div>';
      const dateLbl = it.exact ? it.date : (it.date.slice(0,7) + ' (تقريبي)');
      return (
        '<article class="rounded-2xl overflow-hidden bg-white dark:bg-[#132329] border border-[#e8dfd1] dark:border-slate-800 shadow-sm flex flex-col justify-between">' +
          '<div style="display:flex;flex-direction:column;justify-content:space-between;min-height:90px;padding:10px 12px;color:#fff;background:linear-gradient(125deg,' + it.c1 + ',' + it.c2 + ');">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:800;">' +
              '<span style="padding:2px 8px;border-radius:9999px;background:rgba(0,0,0,0.32);">' + (it.type === 'game' ? '🎮 لعبة' : '🎌 أنمي') + ' • ' + dateLbl + '</span>' +
              '<span style="font-size:15px;">' + it.emoji + '</span>' +
            '</div>' +
            '<div style="margin-top:8px;">' +
              '<div style="font-weight:900;font-size:14px;line-height:1.25;" dir="ltr">' + it.title + '</div>' +
              '<div style="font-size:10px;opacity:0.9;">' + it.plat + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 space-y-2.5">' +
            '<p style="font-size:11.5px;line-height:1.55;margin:0;" class="text-slate-600 dark:text-slate-300">' + it.desc + '</p>' +
            '<details style="background:rgba(15,76,92,0.05);border:1px solid rgba(15,76,92,0.12);border-radius:10px;padding:6px 10px;">' +
              '<summary style="font-size:11px;font-weight:800;color:#0f4c5c;cursor:pointer;">التفاصيل الكاملة ▼</summary>' +
              '<div style="font-size:11px;line-height:1.6;margin-top:6px;color:#334155;" class="dark:text-slate-200">' +
                '<div><strong>النوع:</strong> ' + it.genre + '</div>' +
                '<div><strong>المطوّر / الاستوديو:</strong> ' + it.dev + '</div>' +
                '<div style="margin-top:4px;">' + it.more + '</div>' +
              '</div>' +
            '</details>' +
            '<div data-cd="' + it.date + '">' + fmtCountdown(it.date) + '</div>' +
            stores +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function tick() {
    if (sec.classList.contains('hidden') || curTab === 'live') return;
    sec.querySelectorAll('[data-cd]').forEach(el => {
      el.innerHTML = fmtCountdown(el.dataset.cd);
    });
  }

  function openSection() {
    ['homeHero','catalogControls','resultsHeader','articlesGrid','pagination','paginationWrap','gamesSection','booksSection','animeSection','quranSection','hadithSection','prayerSection','countdownSection','loveSection','marketsSection','aboutSection','tvSection','newsSection','visitedIntroBanner','readerView','homeAdSlot'].forEach(id => {
      const n = document.getElementById(id);
      if (n) n.classList.add('hidden');
    });
    sec.classList.remove('hidden');
    render();
    if (!timer) timer = setInterval(tick, 1000);
    if (window.loadSectionSocialBar) window.loadSectionSocialBar();
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  btnOpen.addEventListener('click', openSection);
  if (btnBack) btnBack.addEventListener('click', () => {
    sec.classList.add('hidden');
    if (timer) { clearInterval(timer); timer = null; }
    (el('readerView') && !el('readerView').classList.contains('hidden') ? el('readerView').scrollIntoView({ behavior: 'auto', block: 'start' }) : window.scrollTo(0, 0));
  });
  sec.querySelectorAll('.rel-tab-btn').forEach(b => {
    b.addEventListener('click', () => {
      curTab = b.dataset.reltab;
      sec.querySelectorAll('.rel-tab-btn').forEach(x => {
        x.className = x === b
          ? 'rel-tab-btn flex-1 min-w-[95px] px-3 py-2 rounded-xl font-extrabold text-xs transition bg-gradient-to-l from-indigo-600 to-sky-600 text-white shadow'
          : 'rel-tab-btn flex-1 min-w-[95px] px-3 py-2 rounded-xl font-extrabold text-xs transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#0f4c5c] hover:text-white';
      });
      render();
    });
  });
  if (searchInp) searchInp.addEventListener('input', render);
})();


;/* === New Year 2027 Countdown, Confetti & Greeting Card Maker === */
(function() {
  // Auto copyright year
  const yr = String(new Date().getFullYear());
  document.querySelectorAll('.afaq-year').forEach(el => { el.textContent = yr; });

  const banner = document.getElementById('ny2027Banner');
  const txt = document.getElementById('ny2027Text');
  const closeBtn = document.getElementById('closeNyBannerBtn');
  const openCardBtn = document.getElementById('openNyCardBtn');
  const modal = document.getElementById('nyCardModal');
  const closeCardBtn = document.getElementById('closeNyCardBtn');
  const canvas = document.getElementById('nyCardCanvas');
  const fromInp = document.getElementById('nyFromInput');
  const toInp = document.getElementById('nyToInput');
  const dlBtn = document.getElementById('nyDownloadBtn');
  const shBtn = document.getElementById('nyShareBtn');
  const sparkBtn = document.getElementById('nySparkBtn');

  const TARGET_NY = new Date('2027-01-01T00:00:00+03:00').getTime();
  const END_FW = new Date('2027-01-02T00:00:00+03:00').getTime();
  const TARGET_RAMADAN = new Date('2027-02-08T00:00:00+03:00').getTime();

  // Lightweight 10-second fireworks canvas (zero external libs, dismissible)
  function launchConfetti(onDone) {
    if (document.getElementById('afaqFwCanvas')) return;
    const cv = document.createElement('canvas');
    cv.id = 'afaqFwCanvas';
    cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:120;';
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    document.body.appendChild(cv);

    const skip = document.createElement('button');
    skip.type = 'button';
    skip.textContent = '✕ تخطي';
    skip.style.cssText = 'position:fixed;top:14px;left:14px;z-index:121;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(14,27,32,.75);color:#fff;font-weight:800;font-size:12px;cursor:pointer;';
    document.body.appendChild(skip);

    const ctx = cv.getContext('2d');
    const colors = ['#facc15','#38bdf8','#f43f5e','#34d399','#a78bfa','#fb923c','#ffffff'];
    let particles = [];
    let stopped = false;

    function burst() {
      const bx = cv.width * (0.15 + Math.random() * 0.7);
      const by = cv.height * (0.12 + Math.random() * 0.45);
      const base = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 42; i++) {
        const ang = (Math.PI * 2 * i) / 42 + Math.random() * 0.15;
        const spd = 2.0 + Math.random() * 4.5;
        particles.push({
          x: bx, y: by,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          alpha: 1, r: 2.2 + Math.random() * 2.2,
          c: i % 3 === 0 ? colors[Math.floor(Math.random() * colors.length)] : base
        });
      }
    }

    function finish() {
      if (stopped) return;
      stopped = true;
      clearInterval(burstTimer);
      cv.remove();
      skip.remove();
      if (typeof onDone === 'function') onDone();
    }
    skip.addEventListener('click', finish);

    burst();
    const burstTimer = setInterval(() => { if (!stopped) burst(); }, 850);
    const t0 = Date.now();
    (function frame() {
      if (stopped) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      particles = particles.filter(p => p.alpha > 0.04);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.alpha -= 0.015;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (Date.now() - t0 < 10000) requestAnimationFrame(frame);
      else finish();
    })();
  }

  if (banner && txt) {
    if (Date.now() > TARGET_RAMADAN + 86400000 * 30) {
      banner.style.display = 'none';
    } else {
      const NY_I18N = {
        ar: { pre: 'باقي على 2027:', rpre: '🌙 باقي على رمضان 1448:', d: 'ي', h: 'س', m: 'د', s: 'ث', done: 'كل عام وأنتم بخير — أهلاً بعام 2027! 🎆', rdone: 'رمضان مبارك 1448! 🌙' },
        tr: { pre: "2027'ye kalan:", rpre: "🌙 Ramazan 1448'e kalan:", d: 'g', h: 's', m: 'd', s: 'sn', done: 'Mutlu Yıllar — Hoş geldin 2027! 🎆', rdone: 'Hayırlı Ramazanlar! 🌙' },
        en: { pre: '2027 in:', rpre: '🌙 Ramadan 1448 in:', d: 'd', h: 'h', m: 'm', s: 's', done: 'Happy New Year — Welcome 2027! 🎆', rdone: 'Ramadan Mubarak! 🌙' },
        ru: { pre: 'До 2027:', rpre: '🌙 До Рамадана 1448:', d: 'д', h: 'ч', m: 'м', s: 'с', done: 'С Новым 2027 годом! 🎆', rdone: 'Рамадан Мубарак! 🌙' },
        es: { pre: '2027 en:', rpre: '🌙 Ramadán 1448 en:', d: 'd', h: 'h', m: 'm', s: 's', done: '¡Feliz 2027! 🎆', rdone: '¡Ramadán Mubarak! 🌙' },
        fr: { pre: '2027 dans:', rpre: '🌙 Ramadan 1448 dans:', d: 'j', h: 'h', m: 'm', s: 's', done: 'Bonne année 2027! 🎆', rdone: 'Ramadan Moubarak! 🌙' },
        de: { pre: '2027 in:', rpre: '🌙 Ramadan 1448 in:', d: 'T', h: 'S', m: 'M', s: 'Sek', done: 'Frohes neues Jahr 2027! 🎆', rdone: 'Ramadan Mubarak! 🌙' },
      };
      txt.classList.add('notranslate');
      txt.setAttribute('translate', 'no');
      let fwPlaying = false;
      function fmtLeft(ms, L) {
        const d = Math.floor(ms / 86400000);
        const h = Math.floor((ms % 86400000) / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        return d + L.d + ' ' + String(h).padStart(2,'0') + L.h + ' ' + String(m).padStart(2,'0') + L.m + ' ' + String(s).padStart(2,'0') + L.s;
      }
      function updNy() {
        let lang = (typeof activeLang !== 'undefined' && activeLang) || localStorage.getItem('afaq_lang') || document.documentElement.lang || 'ar';
        if (!NY_I18N[lang]) lang = 'ar';
        const L = NY_I18N[lang];
        const now = Date.now();
        const diffNy = TARGET_NY - now;
        if (diffNy > 0) {
          txt.textContent = L.pre + ' ' + fmtLeft(diffNy, L);
          return;
        }
        // New Year 2027 arrived: show 10s fireworks once on 2027-01-01, then switch to Ramadan 1448
        if (now < END_FW && !fwPlaying) {
          let seen = false;
          try { seen = localStorage.getItem('afaq_ny27_fw_seen') === '1'; } catch(e) {}
          if (!seen) {
            fwPlaying = true;
            try { localStorage.setItem('afaq_ny27_fw_seen', '1'); } catch(e) {}
            txt.textContent = L.done;
            launchConfetti(() => { fwPlaying = false; updNy(); });
            return;
          }
        }
        if (fwPlaying) {
          txt.textContent = L.done;
          return;
        }
        const diffRam = TARGET_RAMADAN - now;
        if (diffRam > 0) {
          txt.textContent = L.rpre + ' ' + fmtLeft(diffRam, L);
        } else {
          txt.textContent = L.rdone;
        }
      }
      updNy();
      setInterval(updNy, 1000);
      if (closeBtn) closeBtn.addEventListener('click', () => {
        banner.style.display = 'none';
        sessionStorage.setItem('ny27_closed', '1');
      });
    }
  }

  // Greeting Card Maker
  const THEMES = [
    ['#0f4c5c', '#1b4332', '#b45309', '#fde68a'],
    ['#1e1b4b', '#4c1d95', '#a21caf', '#f5d0fe'],
    ['#064e3b', '#0f4c5c', '#0284c7', '#bae6fd'],
  ];
  let curTheme = 0;

  function drawCard() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const [c1, c2, c3, acc] = THEMES[curTheme];
    const g = ctx.createLinearGradient(0, 0, 600, 360);
    g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, c3);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 600, 360);
    // Decorative border & sparkles
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 564, 324);
    ctx.fillStyle = acc; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('🌙  رمضان كريم 1448  🌙', 300, 74);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 68px sans-serif';
    ctx.fillText('رمضان مبارك', 300, 148);
    const toName = (toInp && toInp.value.trim()) ? toInp.value.trim() : 'صديقي العزيز';
    const fromName = (fromInp && fromInp.value.trim()) ? fromInp.value.trim() : 'موسوعة آفاق';
    ctx.fillStyle = acc; ctx.font = 'bold 22px sans-serif';
    ctx.fillText('إلى: ' + toName, 300, 210);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.font = '18px sans-serif';
    ctx.fillText('تقبل الله طاعتكم وأدام عليكم الصحة والبركة', 300, 250);
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 18px sans-serif';
    ctx.fillText('مع خالص المحبة — ' + fromName, 300, 298);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '12px sans-serif';
    ctx.fillText('موسوعة آفاق • ffaa1.com', 300, 328);
  }

  function showModal() { if (!modal) return; modal.style.display = 'flex'; modal.classList.remove('hidden'); drawCard(); }
  function hideModal() { if (!modal) return; modal.style.display = 'none'; modal.classList.add('hidden'); }

  if (openCardBtn) openCardBtn.addEventListener('click', showModal);
  if (closeCardBtn) closeCardBtn.addEventListener('click', hideModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });
  if (fromInp) fromInp.addEventListener('input', drawCard);
  if (toInp) toInp.addEventListener('input', drawCard);
  document.querySelectorAll('.ny-theme-btn').forEach(b => {
    b.addEventListener('click', () => {
      curTheme = Number(b.dataset.nytheme || 0);
      document.querySelectorAll('.ny-theme-btn').forEach(x => { x.style.borderColor = x === b ? '#facc15' : 'transparent'; });
      drawCard();
    });
  });
  if (sparkBtn) sparkBtn.addEventListener('click', launchConfetti);
  if (dlBtn && canvas) dlBtn.addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = 'afaq-ramadan-1448-card.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  });
  if (shBtn) shBtn.addEventListener('click', () => {
    const toName = (toInp && toInp.value.trim()) ? toInp.value.trim() : '';
    const msg = '🎉 كل عام وأنتم بخير 2027! ' + (toName ? ('إلى ' + toName + ' — ') : '') + 'اصنع بطاقة تهنئتك باسمك من موسوعة آفاق: ' + location.href;
    if (window.afaqQuickShare) window.afaqQuickShare('تهنئة 2027', location.href);
    else window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  });
})();

  // ================= ADMIN-ONLY TV SERVER REFRESH BUTTON =================
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#tvAdminRefreshBtn');
    if (!btn) return;
    if (typeof ownerUnlocked === 'undefined' || !ownerUnlocked) {
      if (typeof showToast === 'function') showToast('🔒 هذا الزر مخصص للأدمن فقط — أدخل كلمة السر');
      if (typeof promptOwnerPassword === 'function') promptOwnerPassword();
      return;
    }
    btn.disabled = true;
    const orig = btn.innerHTML;
    btn.innerHTML = '⏳ جاري التحديث...';
    if (typeof showToast === 'function') showToast('جاري إعادة تحميل قوائم القنوات المباشرة...');
    const ts = Date.now();
    Promise.all([
      fetch('data/tv/kids.json?t=' + ts, { cache: 'no-store' }).catch(() => null),
      fetch('data/tv/sports.json?t=' + ts, { cache: 'no-store' }).catch(() => null),
    ]).finally(() => {
      btn.disabled = false;
      btn.innerHTML = orig;
      if (typeof window.openLiveTvSection === 'function') {
        const cur = document.querySelector('.tv-country-btn.active, [data-tv-code].bg-rose-600');
        if (cur) cur.click();
      }
      if (confirm('تم تحديث الكاش المحلي للقنوات ✅\nهل تريد فتح لوحة GitHub Actions لتشغيل فحص السيرفرات الفوري الآن؟')) {
        window.open('https://github.com/Zooom199537-lab/afaq-website/actions/workflows/update-tv.yml', '_blank', 'noopener,noreferrer');
      }
    });
  });

  // ================= AUDIT v10: PREVENT TRANSLATION FLICKER ON LIVE TIMERS =================
  (function() {
    ['countdownGrid', 'ramadanCountdown', 'prayerCountdown', 'prayerCardsGrid', 'releasesGrid', 'tvEmbUpdateBadge'].forEach(id => {
      const n = document.getElementById(id);
      if (n) { n.classList.add('notranslate'); n.setAttribute('translate', 'no'); }
    });
  })();

  // ================= v11: ANTI-COPY SHIELD (KEEP INPUTS/LINKS USABLE) =================
  document.addEventListener('contextmenu', (e) => {
    const t = e.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
    e.preventDefault();
  });




/* ===== Afaq v44: Playgama "أشهر الألعاب" Section (3,328 Games) ===== */
(function initAfaqPopularGames() {
  function setup() {
    const pgBtn = document.getElementById('pgGamesTabBtn');
    const gmBtn = document.getElementById('gmGamesTabBtn');
    const localBtn = document.getElementById('localGamesTabBtn');
    const pgWrap = document.getElementById('pgGamesWrap');
    const gmWrap = document.getElementById('gmGamesWrap');
    const localWrap = document.getElementById('localGamesWrap');
    const pgGrid = document.getElementById('pgGamesGrid');
    const pgPills = document.getElementById('pgFilterPills');
    const pgStatus = document.getElementById('pgStatusBox');
    const pgSearch = document.getElementById('pgSearchInput');
    const pgCount = document.getElementById('pgCountLine');
    const pgMore = document.getElementById('pgLoadMoreBtn');

    const modal = document.getElementById('gmPlayerModal');
    const iframe = document.getElementById('gmGameIframe');
    const pTitle = document.getElementById('gmPlayerTitle');
    const pCat = document.getElementById('gmPlayerCat');
    const pExt = document.getElementById('gmOpenExternalLink');

    if (!pgBtn || !pgWrap || !pgGrid) return;

    let allGames = [];
    let filtered = [];
    let loaded = false;
    let loading = false;
    let activeCat = 'ALL';
    let query = '';
    let shown = 0;
    const PAGE = 48;

    const CATS = [
      ['ALL', 'الكل'],
      ['AR', '🇸🇦 عربي'],
      ['TR', '🇹🇷 تركي'],
      ['3d', '3D'],
      ['action', 'أكشن'],
      ['arcade', 'أركيد'],
      ['puzzle', 'ألغاز'],
      ['adventure', 'مغامرة'],
      ['simulation', 'محاكاة'],
      ['shooting', 'تصويب'],
      ['driving', 'قيادة'],
      ['obby', 'أوبي'],
      ['matching', 'مطابقة'],
      ['skill', 'مهارة'],
      ['brain', 'ذكاء'],
    ];

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    function setBtnStyle(btn, active, activeCls) {
      if (!btn) return;
      if (active) {
        btn.className = 'flex-1 min-w-[170px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition shadow ' + activeCls;
      } else {
        btn.className = 'flex-1 min-w-[170px] px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700';
        btn.style.background = '';
        btn.style.color = '';
      }
    }

    function showPg() {
      if (gmWrap) gmWrap.classList.add('hidden');
      if (localWrap) localWrap.classList.add('hidden');
      pgWrap.classList.remove('hidden');
      setBtnStyle(pgBtn, true, 'bg-amber-600 text-white');
      if (pgBtn) {
        pgBtn.style.background = 'linear-gradient(to left, #d97706, #f97316)';
        pgBtn.style.color = '#ffffff';
      }
      setBtnStyle(gmBtn, false, '');
      setBtnStyle(localBtn, false, '');
      if (!loaded && !loading) loadData();
    }

    function hidePg() {
      pgWrap.classList.add('hidden');
      setBtnStyle(pgBtn, false, '');
    }

    pgBtn.addEventListener('click', showPg);
    if (gmBtn) gmBtn.addEventListener('click', hidePg);
    if (localBtn) localBtn.addEventListener('click', hidePg);

    function setStatus(msg, show) {
      if (!pgStatus) return;
      pgStatus.innerHTML = msg;
      pgStatus.classList.toggle('hidden', !show);
    }

    function loadData() {
      loading = true;
      setStatus('⏳ جاري تحميل الألعاب بسرعة...', true);
      const loadFull = (hadTop) => {
        fetch('data/pg-games.json')
          .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(data => {
            allGames = Array.isArray(data) ? data : [];
            loaded = true;
            loading = false;
            setStatus('', false);
            renderPills();
            applyFilter();
          })
          .catch(() => {
            loading = false;
            if (hadTop) {
              setStatus('تم عرض أول 60 لعبة بسرعة. لو ما ظهرت الصور جرّب إيقاف مانع الإعلانات أو AdGuard DNS.', true);
            } else {
              setStatus('تعذّر تحميل الألعاب. تحقق من الإنترنت أو جرّب إيقاف مانع الإعلانات / Private DNS. <button id="pgRetryBtn" type="button" class="mt-2 inline-block px-4 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-extrabold">إعادة المحاولة</button>', true);
              const rb = document.getElementById('pgRetryBtn');
              if (rb) rb.addEventListener('click', loadData);
            }
          });
      };
      fetch('data/pg-games-top.json')
        .then(r => { if (!r.ok) throw 0; return r.json(); })
        .then(top => {
          if (Array.isArray(top) && top.length) {
            allGames = top;
            loaded = true;
            renderPills();
            applyFilter();
            setStatus('✨ تم عرض أول ' + top.length + ' لعبة فوراً — جاري تحميل باقي الألعاب...', true);
            loadFull(true);
          } else {
            loadFull(false);
          }
        })
        .catch(() => loadFull(false));
    }

    function renderPills() {
      if (!pgPills) return;
      pgPills.innerHTML = CATS.map(([id, label]) => {
        const active = id === activeCat;
        return '<button type="button" data-pgcat="' + esc(id) + '" ' +
          (active ? 'style="background-color:#d97706;border-color:#d97706;color:#ffffff;" ' : '') +
          'class="shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold border transition ' +
          (active ? 'bg-amber-600 text-white shadow-sm' : 'bg-white dark:bg-[#132329] text-slate-700 dark:text-slate-200 border-[#e4dacb] dark:border-slate-700 hover:border-amber-500') +
          '">' + esc(label) + '</button>';
      }).join('');
      pgPills.querySelectorAll('[data-pgcat]').forEach(b => {
        b.addEventListener('click', () => {
          activeCat = b.getAttribute('data-pgcat') || 'ALL';
          renderPills();
          applyFilter();
        });
      });
    }

    function applyFilter() {
      const q = query.trim().toLowerCase();
      filtered = allGames.filter(g => {
        let catOk = true;
        if (activeCat === 'AR') catOk = Array.isArray(g.l) && g.l.includes('ar');
        else if (activeCat === 'TR') catOk = Array.isArray(g.l) && g.l.includes('tr');
        else if (activeCat !== 'ALL') catOk = Array.isArray(g.g) && g.g.includes(activeCat);
        const qOk = !q || String(g.t || '').toLowerCase().includes(q) || String(g.d || '').toLowerCase().includes(q);
        return catOk && qOk;
      });
      shown = 0;
      pgGrid.innerHTML = '';
      if (pgCount) pgCount.textContent = 'عدد النتائج: ' + filtered.length.toLocaleString('en-US') + ' لعبة';
      if (!filtered.length) {
        pgGrid.innerHTML = '<div class="col-span-full text-center py-8 text-sm font-bold text-slate-500">لا توجد ألعاب مطابقة لبحثك.</div>';
        if (pgMore) pgMore.classList.add('hidden');
        return;
      }
      renderMore();
    }

    function renderMore() {
      const slice = filtered.slice(shown, shown + PAGE);
      const frag = document.createElement('div');
      frag.innerHTML = slice.map((g, k) => {
        const idx = shown + k;
        const badge = (g.l && g.l.includes('ar')) ? '🇸🇦 عربي' : ((g.g && g.g[0]) ? g.g[0] : 'Playgama');
        const seoLink = g.p ? ('<a href="popular-games/' + esc(g.s) + '.html" class="text-[10px] font-bold text-amber-600 dark:text-amber-400 hover:underline mt-1 inline-block" onclick="event.stopPropagation()">صفحة مستقلة ↗</a>') : '';
        return '<div class="group rounded-2xl overflow-hidden bg-white dark:bg-[#132329] border border-[#e4dacb] dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition flex flex-col">' +
          '<button type="button" data-pg-idx="' + idx + '" class="text-right flex-1 flex flex-col">' +
            '<div class="relative w-full aspect-[4/3] bg-slate-200 dark:bg-slate-800 overflow-hidden">' +
              '<img src="' + esc(g.m) + '" alt="' + esc(g.t) + '" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.style.opacity=0.2" />' +
              '<span class="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-black/65 text-[#f7dca0] text-[10px] font-bold">' + esc(badge) + '</span>' +
            '</div>' +
            '<div class="p-2.5 flex-1 flex flex-col justify-between">' +
              '<div class="text-xs font-extrabold text-[#0f4c5c] dark:text-slate-100 line-clamp-2 leading-snug">' + esc(g.t) + '</div>' +
              seoLink +
            '</div>' +
          '</button>' +
        '</div>';
      }).join('');
      while (frag.firstChild) pgGrid.appendChild(frag.firstChild);

      pgGrid.querySelectorAll('[data-pg-idx]').forEach(btn => {
        if (btn.dataset.bound) return;
        btn.dataset.bound = '1';
        btn.addEventListener('click', () => {
          const g = filtered[Number(btn.getAttribute('data-pg-idx'))];
          if (!g || !modal || !iframe) return;
          if (pTitle) pTitle.textContent = g.t || 'لعبة';
          if (pCat) pCat.textContent = 'أشهر الألعاب • ' + ((g.g && g.g[0]) ? g.g[0] : 'Playgama');
          if (pExt) pExt.href = g.u;
          iframe.src = g.u;
          modal.classList.remove('hidden');
        });
      });

      shown += slice.length;
      if (pgMore) pgMore.classList.toggle('hidden', shown >= filtered.length);
    }

    if (pgMore) pgMore.addEventListener('click', renderMore);
    if (pgSearch) {
      let timer = null;
      pgSearch.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          query = pgSearch.value || '';
          if (loaded) applyFilter();
        }, 180);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }

  // Deep-link: open Live TV automatically when coming from /cams/ (/#tvSection or ?open=tv)
  setTimeout(() => {
    try {
      const h = (location.hash || '').toLowerCase();
      const q = new URLSearchParams(location.search || '');
      if (h === '#tvsection' || q.get('open') === 'tv') { location.replace('/tv/'); return; } if (false) {
        if (typeof window.openLiveTvSection === 'function') {
          window.openLiveTvSection();
        } else if (typeof openLiveTvSection === 'function') {
          openLiveTvSection();
        }
      }
    } catch (e) {}
  }, 450);

  // Default landing tab: open Popular Games immediately on clean homepage load (unless deep-linked to TV/other hash)
  setTimeout(() => {
    try {
      const h = (location.hash || '').toLowerCase();
      const q = new URLSearchParams(location.search || '');
      if (!h && !q.get('open')) {
        const pgBtn = document.getElementById('pgGamesTabBtn');
        if (pgBtn && typeof pgBtn.click === 'function') {
          pgBtn.click();
        }
      }
    } catch (e) {}
  }, 550);

  // Fix browser Back button / pageshow scroll restoration so homepage always opens cleanly at the top
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  } catch (e) {}
  window.addEventListener('pageshow', function (ev) {
    try {
      if (!location.hash || location.hash === '#') {
        window.scrollTo(0, 0);
      }
    } catch (e) {}
  });
  window.addEventListener('popstate', function () {
    try {
      if (!location.hash || location.hash === '#') {
        window.scrollTo(0, 0);
      }
    } catch (e) {}
  });

  // Permanent guard: keep legacy inline #tvSection and #newsSection hidden & fix Back button scroll
  function afaqHideLegacySections() {
    ['tvSection', 'newsSection'].forEach(function (id) {
      const s = document.getElementById(id);
      if (s) s.classList.add('hidden');
    });
  }
  window.openLiveTvSection = function () { location.href = '/tv/'; };
  window.openLiveNewsSection = function () { location.href = '/news/'; };
  window.addEventListener('DOMContentLoaded', afaqHideLegacySections);
  window.addEventListener('pageshow', function () {
    afaqHideLegacySections();
    try { if (!location.hash || location.hash === '#') window.scrollTo(0, 0); } catch (e) {}
  });
  window.addEventListener('popstate', function () {
    afaqHideLegacySections();
    try { if (!location.hash || location.hash === '#') window.scrollTo(0, 0); } catch (e) {}
  });
})();

;/* === v90: History Back support for internal sections & weatherModal === */
(function () {
  var MODES = ['anime','quran','hadith','prayer','games','markets','books','love','countdown','about','releases','ramadan'];
  // Push #weather when opening weather modal
  var wb = document.getElementById('bentoWeatherBtn');
  if (wb) {
    wb.addEventListener('click', function () {
      try {
        if (location.hash !== '#weather') history.pushState({ afaqMode: 'weather' }, '', '#weather');
      } catch (e) {}
    });
  }
  window.addEventListener('popstate', function () {
    try {
      var h = (location.hash || '').replace(/^#/, '');
      var wm = document.getElementById('weatherModal');
      if (wm && !wm.classList.contains('hidden') && h !== 'weather') {
        if (typeof window.closeWeatherModal === 'function') window.closeWeatherModal();
        else wm.classList.add('hidden');
        document.body.style.overflow = '';
      }
      if (h && MODES.indexOf(h) !== -1) {
        if (typeof window.switchMainMode === 'function') window.switchMainMode(h, true);
      } else if (!h || h === 'articles') {
        if (typeof window.switchMainMode === 'function') window.switchMainMode('articles', true);
        window.scrollTo(0, 0);
      }
    } catch (e) {}
  });
})();
