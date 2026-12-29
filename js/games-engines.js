/* === موسوعة آفاق — محركات الألعاب الكلاسيكية (تُحمّل عند الطلب لتسريع الصفحة الرئيسية) === */
    // ---- Engine 1: Tic-Tac-Toe ----
    function mountTTT(body, g) {
      const N = g.cfg.size || 3;
      const winLen = N === 4 ? 4 : 3;
      let board = Array(N * N).fill('');
      let turn = 'X';
      let over = false;
      let wins = 0;

      body.innerHTML = `
        <div class="text-center mb-3 font-bold text-sm" id="tttStatus">دور اللاعب: X</div>
        <div id="tttGrid" class="grid gap-2 mx-auto max-w-xs" style="grid-template-columns:repeat(${N}, minmax(0, 1fr))"></div>`;

      function checkWin(b, sym) {
        const lines = [];
        for (let r = 0; r < N; r++) {
          lines.push(Array.from({ length: N }, (_, c) => r * N + c));
          lines.push(Array.from({ length: N }, (_, c) => c * N + r));
        }
        lines.push(Array.from({ length: N }, (_, i) => i * N + i));
        lines.push(Array.from({ length: N }, (_, i) => i * N + (N - 1 - i)));
        return lines.some(ln => ln.every(idx => b[idx] === sym));
      }

      function aiMove() {
        const empty = board.map((v, i) => v === '' ? i : -1).filter(i => i >= 0);
        if (!empty.length) return;
        let pick = empty[Math.floor(Math.random() * empty.length)];
        if (g.cfg.mode === 'ai-hard') {
          for (const i of empty) { board[i] = 'O'; if (checkWin(board, 'O')) { pick = i; board[i] = ''; break; } board[i] = ''; }
          if (board[pick] === '' && !checkWin(board, 'O')) {
            for (const i of empty) { board[i] = 'X'; if (checkWin(board, 'X')) { pick = i; board[i] = ''; break; } board[i] = ''; }
          }
        }
        board[pick] = 'O';
      }

      function render() {
        const grid = body.querySelector('#tttGrid');
        grid.innerHTML = board.map((v, i) => `
          <button data-i="${i}" class="h-16 sm:h-20 rounded-2xl text-2xl font-extrabold border-2 transition ${v === 'X' ? 'bg-[#0f4c5c] text-white border-[#0f4c5c]' : v === 'O' ? 'bg-[#c8963e] text-white border-[#c8963e]' : 'bg-[#faf7f2] dark:bg-[#0f1d22] border-[#e4dacb] dark:border-slate-700 hover:border-purple-400'}">${v}</button>
        `).join('');
        grid.querySelectorAll('button').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.i);
            if (over || board[idx]) return;
            board[idx] = turn;
            if (checkWin(board, turn)) {
              over = true;
              wins += turn === 'X' ? 1 : 0;
              setBestScore(g.id, Math.max(getBestScore(g.id), wins * 10));
              body.querySelector('#tttStatus').textContent = `🎉 فاز اللاعب ${turn}!`;
              render(); return;
            }
            if (!board.includes('')) {
              over = true;
              body.querySelector('#tttStatus').textContent = 'تعادل! اضغط إعادة للعب مجدداً';
              render(); return;
            }
            if (g.cfg.mode === 'pvp') {
              turn = turn === 'X' ? 'O' : 'X';
              body.querySelector('#tttStatus').textContent = `دور اللاعب: ${turn}`;
            } else {
              aiMove();
              if (checkWin(board, 'O')) { over = true; body.querySelector('#tttStatus').textContent = 'فاز الكمبيوتر! حاول مجدداً'; }
              else if (!board.includes('')) { over = true; body.querySelector('#tttStatus').textContent = 'تعادل!'; }
            }
            render();
          });
        });
      }
      render();
    }

    // ---- Engine 2: Rock Paper Scissors ----
    function mountRPS(body, g) {
      let you = 0, cpu = 0, done = false;
      const opts = [
        { id: 'r', label: 'حجر', emoji: '✊' },
        { id: 'p', label: 'ورقة', emoji: '✋' },
        { id: 's', label: 'مقص', emoji: '✌️' },
      ];
      body.innerHTML = `
        <div class="text-center space-y-4">
          <div class="text-xs font-bold text-slate-500">أول من يصل إلى ${g.cfg.target} نقطة يفوز</div>
          <div class="flex justify-center gap-6 text-xl font-extrabold">
            <span class="text-[#0f4c5c] dark:text-[#e3b868]">أنت: <b id="rpsYou">0</b></span>
            <span class="text-rose-500">الخصم: <b id="rpsCpu">0</b></span>
          </div>
          <div id="rpsResult" class="min-h-[28px] text-sm font-bold text-purple-700 dark:text-purple-300">اختر حركتك!</div>
          <div class="grid grid-cols-3 gap-3 max-w-sm mx-auto">
            ${opts.map(o => `<button data-rps="${o.id}" class="p-4 rounded-2xl bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e4dacb] dark:border-slate-700 hover:border-[#c8963e] transition text-center"><div class="text-4xl mb-1">${o.emoji}</div><div class="text-xs font-bold">${o.label}</div></button>`).join('')}
          </div>
        </div>`;
      body.querySelectorAll('[data-rps]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (done) return;
          const p = btn.dataset.rps;
          const cObj = opts[Math.floor(Math.random() * 3)];
          const c = cObj.id;
          let msg = `الخصم اختار ${cObj.emoji} (${cObj.label}) — `;
          if (p === c) msg += 'تعادل!';
          else if ((p==='r'&&c==='s')||(p==='p'&&c==='r')||(p==='s'&&c==='p')) { you++; msg += 'فزت بالجولة! 🎉'; }
          else { cpu++; msg += 'خسرت الجولة!'; }
          body.querySelector('#rpsYou').textContent = you;
          body.querySelector('#rpsCpu').textContent = cpu;
          if (you >= g.cfg.target) { done = true; msg = `🏆 مبروك! فزت بالمباراة (${you}-${cpu})`; setBestScore(g.id, you * 10); }
          else if (cpu >= g.cfg.target) { done = true; msg = `انتهت المباراة: فاز الخصم (${cpu}-${you})`; }
          body.querySelector('#rpsResult').textContent = msg;
        });
      });
    }

    // ---- Engine 3: Number Guess ----
    function mountGuess(body, g) {
      const secret = 1 + Math.floor(Math.random() * g.cfg.max);
      let left = g.cfg.tries;
      let over = false;
      body.innerHTML = `
        <div class="text-center space-y-4">
          <div class="text-sm font-bold">اختر رقماً بين 1 و ${g.cfg.max}</div>
          <div class="text-xs text-slate-500">المحاولات المتبقية: <b id="gLeft">${left}</b></div>
          <div class="flex gap-2 max-w-xs mx-auto">
            <input id="gInput" type="number" min="1" max="${g.cfg.max}" class="flex-1 px-4 py-2.5 rounded-xl text-center font-bold bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e4dacb] dark:border-slate-700" placeholder="أدخل الرقم" />
            <button id="gBtn" class="px-5 py-2.5 rounded-xl bg-[#43276b] text-white font-bold text-sm">تحقق</button>
          </div>
          <div id="gMsg" class="text-sm font-bold text-[#0f4c5c] dark:text-[#e3b868]">بالتوفيق!</div>
        </div>`;
      body.querySelector('#gBtn').addEventListener('click', () => {
        if (over) return;
        const val = Number(body.querySelector('#gInput').value);
        if (!val || val < 1 || val > g.cfg.max) return;
        left--;
        body.querySelector('#gLeft').textContent = left;
        if (val === secret) {
          over = true;
          const score = (left + 1) * 15;
          setBestScore(g.id, score);
          body.querySelector('#gMsg').textContent = `🎉 إجابة صحيحة! الرقم هو ${secret} (النتيجة: ${score})`;
        } else if (left <= 0) {
          over = true;
          body.querySelector('#gMsg').textContent = `انتهت المحاولات! الرقم كان ${secret}`;
        } else {
          body.querySelector('#gMsg').textContent = val < secret ? '⬆️ أكبر من ذلك!' : '⬇️ أصغر من ذلك!';
        }
      });
    }

    // ---- Engine 4: Memory Match ----
    function mountMemory(body, g) {
      let cards = [...g.cfg.items, ...g.cfg.items].sort(() => Math.random() - 0.5);
      let flipped = [];
      let matched = new Set();
      let moves = 0;
      const cols = cards.length === 16 ? 4 : 4;
      body.innerHTML = `
        <div class="text-center text-xs font-bold mb-3">الحركات: <b id="memMoves">0</b> • المطابقات: <b id="memMatch">0</b>/${g.cfg.items.length}</div>
        <div id="memGrid" class="grid gap-2 max-w-sm mx-auto" style="grid-template-columns:repeat(${cols},minmax(0,1fr))"></div>`;
      function render() {
        const grid = body.querySelector('#memGrid');
        grid.innerHTML = cards.map((sym, i) => {
          const open = flipped.includes(i) || matched.has(i);
          return `<button data-m="${i}" class="h-16 rounded-2xl text-2xl font-bold border transition ${open ? 'bg-white dark:bg-[#0f1d22] border-[#c8963e]' : 'bg-[#43276b] text-white border-[#43276b]'}">${open ? sym : '?'}</button>`;
        }).join('');
        grid.querySelectorAll('button').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.m);
            if (flipped.length === 2 || flipped.includes(idx) || matched.has(idx)) return;
            flipped.push(idx);
            render();
            if (flipped.length === 2) {
              moves++;
              body.querySelector('#memMoves').textContent = moves;
              const [a, b] = flipped;
              if (cards[a] === cards[b]) {
                matched.add(a); matched.add(b); flipped = [];
                body.querySelector('#memMatch').textContent = matched.size / 2;
                if (matched.size === cards.length) {
                  const score = Math.max(10, 150 - moves * 5);
                  setBestScore(g.id, score);
                  showToast(`مبروك! أنهيت الذاكرة بـ ${moves} حركة`);
                }
                render();
              } else {
                setTimeout(() => { flipped = []; render(); }, 650);
              }
            }
          });
        });
      }
      render();
    }

    // ---- Engine 5: Speed Math Quiz ----
    function mountMath(body, g) {
      let score = 0, left = g.cfg.secs, ans = 0, timer = null;
      body.innerHTML = `
        <div class="text-center space-y-4">
          <div class="flex justify-center gap-6 text-sm font-bold">
            <span>الوقت: <b id="mTime">${left}</b> ث</span>
            <span>النقاط: <b id="mScore">0</b></span>
          </div>
          <div id="mQ" class="text-3xl font-extrabold text-[#0f4c5c] dark:text-[#e3b868]">...</div>
          <div id="mOpts" class="grid grid-cols-2 gap-3 max-w-xs mx-auto"></div>
        </div>`;
      function nextQ() {
        const ops = g.cfg.op === 'mix' ? ['+', '-', '*'] : [g.cfg.op];
        const op = ops[Math.floor(Math.random() * ops.length)];
        const a = 1 + Math.floor(Math.random() * (op === '*' ? 12 : g.cfg.max));
        const b = 1 + Math.floor(Math.random() * (op === '*' ? 12 : g.cfg.max));
        ans = op === '+' ? a + b : op === '-' ? a - b : a * b;
        body.querySelector('#mQ').textContent = `${a} ${op === '*' ? '×' : op} ${b} = ?`;
        const opts = new Set([ans]);
        while (opts.size < 4) opts.add(ans + (Math.floor(Math.random() * 11) - 5 || 2));
        const arr = [...opts].sort(() => Math.random() - 0.5);
        body.querySelector('#mOpts').innerHTML = arr.map(v => `<button data-mv="${v}" class="py-3 rounded-2xl bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e4dacb] dark:border-slate-700 hover:border-[#c8963e] text-lg font-extrabold">${v}</button>`).join('');
        body.querySelectorAll('[data-mv]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (left <= 0) return;
            if (Number(btn.dataset.mv) === ans) { score += 10; body.querySelector('#mScore').textContent = score; setBestScore(g.id, score); }
            nextQ();
          });
        });
      }
      nextQ();
      timer = setInterval(() => {
        left--;
        if (body.querySelector('#mTime')) body.querySelector('#mTime').textContent = Math.max(0, left);
        if (left <= 0) {
          clearInterval(timer);
          if (body.querySelector('#mQ')) body.querySelector('#mQ').textContent = `انتهى الوقت! نتيجتك: ${score}`;
          if (body.querySelector('#mOpts')) body.querySelector('#mOpts').innerHTML = '';
        }
      }, 1000);
      activeGameCleanup = () => clearInterval(timer);
    }

    // ---- Engine 6: Reaction Time ----
    function mountReact(body, g) {
      let stateR = 'idle', startTs = 0, round = 0, times = [], waitT = null;
      body.innerHTML = `
        <div class="text-center space-y-3">
          <div class="text-xs font-bold text-slate-500">اضغط عند تغير اللون! (${g.cfg.rounds} جولة)</div>
          <button id="rPad" class="w-full h-52 rounded-3xl bg-[#0f4c5c] text-white font-extrabold text-xl transition">اضغط للبدء</button>
          <div id="rMsg" class="text-sm font-bold">جاهز؟</div>
        </div>`;
      const pad = body.querySelector('#rPad');
      pad.addEventListener('click', () => {
        if (stateR === 'idle') {
          stateR = 'wait';
          pad.className = 'w-full h-52 rounded-3xl bg-rose-600 text-white font-extrabold text-xl transition';
          pad.textContent = 'انتظر اللون...';
          waitT = setTimeout(() => {
            stateR = 'go';
            startTs = Date.now();
            pad.className = `w-full h-52 rounded-3xl ${g.cfg.color} text-white font-extrabold text-xl transition`;
            pad.textContent = 'اضغط الآن!';
          }, 1200 + Math.random() * 2000);
        } else if (stateR === 'wait') {
          clearTimeout(waitT);
          stateR = 'idle';
          pad.className = 'w-full h-52 rounded-3xl bg-[#0f4c5c] text-white font-extrabold text-xl transition';
          pad.textContent = 'استعجلت! اضغط لإعادة المحاولة';
        } else if (stateR === 'go') {
          const ms = Date.now() - startTs;
          times.push(ms);
          round++;
          const score = Math.max(10, 1000 - ms);
          setBestScore(g.id, score);
          if (round >= g.cfg.rounds) {
            const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
            body.querySelector('#rMsg').textContent = `متوسط سرعتك: ${avg} مللي ثانية!`;
            round = 0; times = [];
          } else {
            body.querySelector('#rMsg').textContent = `الزمن: ${ms} ms — اضغط للجولة التالية`;
          }
          stateR = 'idle';
          pad.className = 'w-full h-52 rounded-3xl bg-[#0f4c5c] text-white font-extrabold text-xl transition';
          pad.textContent = 'اضغط للمحاولة مجدداً';
        }
      });
      activeGameCleanup = () => clearTimeout(waitT);
    }

    // ---- Engine 7: Click Speed / Moving Target ----
    function mountClick(body, g) {
      let score = 0, left = g.cfg.secs, started = false, timer = null;
      body.innerHTML = `
        <div class="text-center space-y-3">
          <div class="flex justify-center gap-6 text-sm font-bold">
            <span>الوقت: <b id="cTime">${left}</b> ث</span>
            <span>النقرات: <b id="cScore">0</b></span>
          </div>
          <div id="cArena" class="relative h-56 rounded-3xl bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e4dacb] dark:border-slate-700 overflow-hidden flex items-center justify-center">
            <button id="cTarget" class="px-6 py-4 rounded-full bg-[#c8963e] hover:bg-[#b5842e] text-white font-extrabold text-lg shadow-lg transition">اضغط هنا!</button>
          </div>
        </div>`;
      const target = body.querySelector('#cTarget');
      const arena = body.querySelector('#cArena');
      target.addEventListener('click', () => {
        if (!started) {
          started = true;
          timer = setInterval(() => {
            left--;
            if (body.querySelector('#cTime')) body.querySelector('#cTime').textContent = Math.max(0, left);
            if (left <= 0) {
              clearInterval(timer);
              target.disabled = true;
              target.textContent = `انتهى! ${score} نقرة`;
            }
          }, 1000);
        }
        if (left <= 0) return;
        score++;
        body.querySelector('#cScore').textContent = score;
        setBestScore(g.id, score);
        if (g.cfg.moving) {
          target.style.position = 'absolute';
          const maxX = Math.max(10, arena.clientWidth - target.offsetWidth - 10);
          const maxY = Math.max(10, arena.clientHeight - target.offsetHeight - 10);
          target.style.left = Math.floor(Math.random() * maxX) + 'px';
          target.style.top = Math.floor(Math.random() * maxY) + 'px';
        }
      });
      activeGameCleanup = () => clearInterval(timer);
    }

    // ---- Engine 8: Snake Canvas ----
    function mountSnake(body, g) {
      const size = 280, cell = 20, count = size / cell;
      body.innerHTML = `
        <div class="text-center space-y-3">
          <div class="text-sm font-bold">النقاط: <b id="snScore">0</b></div>
          <canvas id="snCanvas" width="${size}" height="${size}" class="mx-auto rounded-2xl border-2 border-[#0f4c5c] bg-[#0b161a]"></canvas>
          <div class="grid grid-cols-3 gap-2 max-w-[180px] mx-auto">
            <div></div><button data-dir="u" class="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">⬆</button><div></div>
            <button data-dir="l" class="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">⬅</button>
            <button data-dir="d" class="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">⬇</button>
            <button data-dir="r" class="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">➡</button>
          </div>
        </div>`;
      const ctx = body.querySelector('#snCanvas').getContext('2d');
      let snake = [{ x: 7, y: 7 }];
      let dir = { x: 1, y: 0 };
      let food = { x: 10, y: 7 };
      let score = 0;

      const setDir = (nx, ny) => {
        if (nx === -dir.x && ny === -dir.y) return;
        dir = { x: nx, y: ny };
      };
      const onKey = (e) => {
        if (e.key === 'ArrowUp') setDir(0, -1);
        else if (e.key === 'ArrowDown') setDir(0, 1);
        else if (e.key === 'ArrowLeft') setDir(-1, 0);
        else if (e.key === 'ArrowRight') setDir(1, 0);
      };
      window.addEventListener('keydown', onKey);
      body.querySelectorAll('[data-dir]').forEach(b => {
        b.addEventListener('click', () => {
          const d = b.dataset.dir;
          if (d === 'u') setDir(0, -1);
          if (d === 'd') setDir(0, 1);
          if (d === 'l') setDir(-1, 0);
          if (d === 'r') setDir(1, 0);
        });
      });

      const loop = setInterval(() => {
        let head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
        if (g.cfg.wrap) {
          head.x = (head.x + count) % count;
          head.y = (head.y + count) % count;
        } else if (head.x < 0 || head.y < 0 || head.x >= count || head.y >= count) {
          clearInterval(loop);
          showToast(`انتهت اللعبة! نتيجتك: ${score}`);
          return;
        }
        if (snake.some(s => s.x === head.x && s.y === head.y)) {
          clearInterval(loop);
          showToast(`اصطدم الثعبان! نتيجتك: ${score}`);
          return;
        }
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score += 10;
          body.querySelector('#snScore').textContent = score;
          setBestScore(g.id, score);
          food = { x: Math.floor(Math.random() * count), y: Math.floor(Math.random() * count) };
        } else {
          snake.pop();
        }
        ctx.fillStyle = '#0b161a';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(food.x * cell + 2, food.y * cell + 2, cell - 4, cell - 4);
        ctx.fillStyle = g.cfg.color;
        snake.forEach(s => ctx.fillRect(s.x * cell + 1, s.y * cell + 1, cell - 2, cell - 2));
      }, g.cfg.speed);

      activeGameCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', onKey); };
    }

    // ---- Engine 9: Emoji / Word Quiz ----
    function mountQuiz(body, g) {
      const qs = QUIZ_SETS[g.cfg.set] || QUIZ_SETS.flags;
      let idx = 0, score = 0;
      body.innerHTML = `<div class="text-center space-y-4"><div id="qMeta" class="text-xs font-bold text-slate-500"></div><div id="qText" class="text-xl font-extrabold"></div><div id="qOpts" class="grid grid-cols-2 gap-3"></div></div>`;
      function renderQ() {
        if (idx >= qs.length) {
          setBestScore(g.id, score);
          body.querySelector('#qMeta').textContent = 'انتهى الاختبار!';
          body.querySelector('#qText').textContent = `نتيجتك: ${score} / ${qs.length * 10}`;
          body.querySelector('#qOpts').innerHTML = '';
          return;
        }
        const cur = qs[idx];
        body.querySelector('#qMeta').textContent = `سؤال ${idx + 1} من ${qs.length} • النقاط: ${score}`;
        body.querySelector('#qText').textContent = cur.q;
        body.querySelector('#qOpts').innerHTML = cur.opts.map(o => `<button data-qo="${o}" class="p-3 rounded-2xl bg-[#faf7f2] dark:bg-[#0f1d22] border border-[#e4dacb] dark:border-slate-700 hover:border-[#c8963e] text-sm font-bold">${o}</button>`).join('');
        body.querySelectorAll('[data-qo]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (btn.dataset.qo === cur.a) { score += 10; showToast('إجابة صحيحة! ✅'); }
            else showToast(`الصحيح هو: ${cur.a}`);
            idx++; renderQ();
          });
        });
      }
      renderQ();
    }

    // ---- Engine 10: Catch Arcade Canvas ----
    function mountCatch(body, g) {
      const W = 280, H = 260;
      body.innerHTML = `
        <div class="text-center space-y-3">
          <div class="text-sm font-bold">النقاط: <b id="ctScore">0</b></div>
          <canvas id="ctCanvas" width="${W}" height="${H}" class="mx-auto rounded-2xl border-2 border-[#c8963e] bg-[#0b161a] touch-none"></canvas>
          <div class="flex justify-center gap-4">
            <button id="ctLeft" class="px-6 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">⬅ يمين/يسار</button>
            <button id="ctRight" class="px-6 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 font-bold">تحريك ➡</button>
          </div>
        </div>`;
      const canvas = body.querySelector('#ctCanvas');
      const ctx = canvas.getContext('2d');
      let px = W / 2 - 28, score = 0;
      let items = [{ x: Math.random() * (W - 24), y: 0, isBomb: false }];

      const moveP = (dx) => { px = Math.max(0, Math.min(W - 56, px + dx)); };
      body.querySelector('#ctLeft').addEventListener('click', () => moveP(-30));
      body.querySelector('#ctRight').addEventListener('click', () => moveP(30));
      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        px = Math.max(0, Math.min(W - 56, e.clientX - rect.left - 28));
      });
      canvas.addEventListener('touchmove', (e) => {
        const rect = canvas.getBoundingClientRect();
        px = Math.max(0, Math.min(W - 56, e.touches[0].clientX - rect.left - 28));
      }, { passive: true });

      const loop = setInterval(() => {
        if (Math.random() < 0.04) items.push({ x: Math.random() * (W - 24), y: 0, isBomb: g.cfg.bomb && Math.random() < 0.25 });
        ctx.fillStyle = '#0b161a';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#c8963e';
        ctx.fillRect(px, H - 22, 56, 12);
        ctx.font = '20px serif';
        items.forEach((it, idx) => {
          it.y += g.cfg.speed;
          ctx.fillText(it.isBomb ? '💣' : g.cfg.emoji, it.x, it.y);
          if (it.y >= H - 26 && it.y <= H && it.x >= px - 12 && it.x <= px + 56) {
            items.splice(idx, 1);
            if (it.isBomb) {
              clearInterval(loop);
              showToast(`انفجرت قنبلة! نتيجتك: ${score}`);
              return;
            }
            score += 10;
            body.querySelector('#ctScore').textContent = score;
            setBestScore(g.id, score);
          } else if (it.y > H + 10) {
            items.splice(idx, 1);
          }
        });
      }, 30);
      activeGameCleanup = () => clearInterval(loop);
    }


  // ================= 5 NEW POKI-STYLE GAME ENGINES (50 NEW GAMES -> 100 TOTAL) =================
  function mountPaddle(body, g) {
    body.innerHTML = `
      <div class="flex flex-col items-center gap-3">
        <div class="flex items-center justify-between w-full max-w-[420px] text-xs font-extrabold">
          <span>النقاط: <b id="pdScore" class="text-[#c8963e]">0</b></span>
          <span>الأرواح: <b id="pdLives">❤️❤️❤️</b></span>
        </div>
        <canvas id="pdCanvas" width="400" height="320" class="w-full max-w-[400px] rounded-2xl border border-[#c8963e]/40 bg-[#0b1b22] touch-none"></canvas>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">حرّك الماوس أو إصبعك أو الأسهم يمين/يسار لتحريك المضرب</div>
      </div>`;
    const cv = el('pdCanvas'), ctx = cv.getContext('2d');
    let px = 160, pw = 80, ph = 12, bx = 200, by = 260, dx = g.cfg.speed * 0.75, dy = -g.cfg.speed;
    let score = 0, lives = 3, alive = true;
    const cols = 7, rows = g.cfg.rows || 4, bw = 48, bh = 16, pad = 6, offL = 14, offT = 24;
    const bricks = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) bricks.push({ x: offL + c*(bw+pad), y: offT + r*(bh+pad), alive: true });
    const moveTo = (cx) => { const r = cv.getBoundingClientRect(); px = Math.max(0, Math.min(cv.width - pw, ((cx - r.left) / r.width) * cv.width - pw / 2)); };
    cv.addEventListener('mousemove', e => moveTo(e.clientX));
    cv.addEventListener('touchmove', e => { if (e.touches[0]) { e.preventDefault(); moveTo(e.touches[0].clientX); } }, { passive: false });
    const onKey = e => { if (e.key === 'ArrowLeft') px = Math.max(0, px - 24); if (e.key === 'ArrowRight') px = Math.min(cv.width - pw, px + 24); };
    window.addEventListener('keydown', onKey);
    const loop = setInterval(() => {
      if (!alive || !document.body.contains(cv)) { clearInterval(loop); window.removeEventListener('keydown', onKey); return; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      bricks.forEach(b => {
        if (!b.alive) return;
        ctx.fillStyle = g.cfg.color || '#c8963e';
        ctx.fillRect(b.x, b.y, bw, bh);
        if (bx > b.x && bx < b.x + bw && by > b.y && by < b.y + bh) {
          b.alive = false; dy = -dy; score += 10;
          el('pdScore').textContent = score; setBestScore(g.id, score);
        }
      });
      if (bricks.every(b => !b.alive)) { alive = false; ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏆 فزت! النقاط: ' + score, 200, 170); return; }
      ctx.fillStyle = '#f7dca0'; ctx.fillRect(px, cv.height - 22, pw, ph);
      ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI*2); ctx.fillStyle = '#fff'; ctx.fill();
      bx += dx; by += dy;
      if (bx < 7 || bx > cv.width - 7) dx = -dx;
      if (by < 7) dy = -dy;
      if (by > cv.height - 26 && bx > px && bx < px + pw && dy > 0) { dy = -dy; dx = (bx - (px + pw/2)) * 0.12; }
      if (by > cv.height) {
        lives--; el('pdLives').textContent = '❤️'.repeat(Math.max(0, lives));
        if (lives <= 0) { alive = false; ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('انتهت اللعبة! النقاط: ' + score, 200, 170); }
        else { bx = 200; by = 240; dy = -g.cfg.speed; }
      }
    }, 16);
    activeGameCleanup = () => { alive = false; clearInterval(loop); window.removeEventListener('keydown', onKey); };
  }

  function mountFlappy(body, g) {
    body.innerHTML = `
      <div class="flex flex-col items-center gap-3">
        <div class="text-sm font-extrabold">النقاط: <b id="flScore" class="text-[#c8963e]">0</b></div>
        <canvas id="flCanvas" width="380" height="320" class="w-full max-w-[380px] rounded-2xl border border-[#c8963e]/40 cursor-pointer touch-none" style="background:${g.cfg.bg || '#0ea5e9'}"></canvas>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">اضغط على الشاشة أو زر المسافة (Space) للقفز والطيران</div>
      </div>`;
    const cv = el('flCanvas'), ctx = cv.getContext('2d');
    let y = 140, vy = 0, score = 0, frame = 0, alive = true, pipes = [];
    const jump = () => { if (alive) vy = -5.4; else { y = 140; vy = 0; score = 0; frame = 0; pipes = []; alive = true; el('flScore').textContent = '0'; } };
    cv.addEventListener('pointerdown', jump);
    const onKey = e => { if (e.code === 'Space') { e.preventDefault(); jump(); } };
    window.addEventListener('keydown', onKey);
    const loop = setInterval(() => {
      if (!document.body.contains(cv)) { clearInterval(loop); window.removeEventListener('keydown', onKey); return; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (alive) {
        frame++; vy += 0.28; y += vy;
        if (frame % 95 === 0) {
          const top = 40 + Math.random() * (cv.height - g.cfg.gap - 80);
          pipes.push({ x: cv.width, top, passed: false });
        }
        pipes.forEach(p => p.x -= g.cfg.speed);
        pipes = pipes.filter(p => p.x > -60);
      }
      ctx.fillStyle = '#0f4c5c';
      pipes.forEach(p => {
        ctx.fillRect(p.x, 0, 44, p.top);
        ctx.fillRect(p.x, p.top + g.cfg.gap, 44, cv.height - (p.top + g.cfg.gap));
        if (alive && !p.passed && p.x + 44 < 70) { p.passed = true; score++; el('flScore').textContent = score; setBestScore(g.id, score); }
        if (alive && 84 > p.x && 56 < p.x + 44 && (y - 12 < p.top || y + 12 > p.top + g.cfg.gap)) alive = false;
      });
      if (y > cv.height - 10 || y < 10) alive = false;
      ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(g.cfg.emoji || '🐦', 70, y);
      if (!alive) {
        ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 120, cv.width, 75);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif';
        ctx.fillText('انتهت الجولة! اضغط للإعادة (' + score + ')', cv.width/2, 158);
      }
    }, 18);
    activeGameCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', onKey); };
  }

  function mountDino(body, g) {
    body.innerHTML = `
      <div class="flex flex-col items-center gap-3">
        <div class="text-sm font-extrabold">المسافة: <b id="dnScore" class="text-[#c8963e]">0</b> م</div>
        <canvas id="dnCanvas" width="420" height="220" class="w-full max-w-[420px] rounded-2xl border border-[#c8963e]/40 cursor-pointer touch-none" style="background:${g.cfg.bg || '#fef3c7'}"></canvas>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">اضغط على الشاشة أو زر المسافة للقفز فوق الحواجز</div>
      </div>`;
    const cv = el('dnCanvas'), ctx = cv.getContext('2d');
    let py = 175, vy = 0, score = 0, obsX = 430, spd = g.cfg.speed || 5, alive = true;
    const jump = () => {
      if (!alive) { py = 175; vy = 0; score = 0; obsX = 430; spd = g.cfg.speed || 5; alive = true; return; }
      if (py >= 174) vy = -11.5;
    };
    cv.addEventListener('pointerdown', jump);
    const onKey = e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); jump(); } };
    window.addEventListener('keydown', onKey);
    const loop = setInterval(() => {
      if (!document.body.contains(cv)) { clearInterval(loop); window.removeEventListener('keydown', onKey); return; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#0f4c5c'; ctx.fillRect(0, 195, cv.width, 4);
      if (alive) {
        vy += 0.62; py = Math.min(175, py + vy);
        obsX -= spd;
        if (obsX < -30) { obsX = cv.width + 40 + Math.random()*120; spd = Math.min(10, spd + 0.15); }
        score++;
        if (score % 10 === 0) { const s = Math.floor(score/10); el('dnScore').textContent = s; setBestScore(g.id, s); }
        if (obsX < 84 && obsX > 46 && py > 145) alive = false;
      }
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(g.cfg.hero || '🦖', 65, py + 12);
      ctx.fillText(g.cfg.obs || '🌵', obsX, 188);
      if (!alive) {
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 75, cv.width, 65);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 17px sans-serif';
        ctx.fillText('اصطدمت! اضغط للعب مجدداً (' + Math.floor(score/10) + ' م)', cv.width/2, 112);
      }
    }, 20);
    activeGameCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', onKey); };
  }

  function mountWhack(body, g) {
    let score = 0, timeLeft = g.cfg.time || 25, active = -1;
    body.innerHTML = `
      <div class="flex flex-col items-center gap-4">
        <div class="flex items-center justify-between w-full max-w-xs text-sm font-extrabold">
          <span>النقاط: <b id="whScore" class="text-[#c8963e]">0</b></span>
          <span>الوقت: <b id="whTime">${timeLeft}</b> ث</span>
        </div>
        <div id="whGrid" class="grid grid-cols-3 gap-3 w-full max-w-xs">
          ${Array.from({length:9}).map((_,i) => `<button data-hole="${i}" class="h-20 rounded-2xl bg-[#f4efe4] dark:bg-[#0f1d22] border-2 border-[#e4dacb] dark:border-slate-700 text-3xl flex items-center justify-center hover:border-[#c8963e] transition"></button>`).join('')}
        </div>
      </div>`;
    const holes = body.querySelectorAll('[data-hole]');
    const showRandom = () => {
      holes.forEach(h => h.textContent = '');
      active = Math.floor(Math.random() * 9);
      holes[active].textContent = g.cfg.target || '🐹';
    };
    holes.forEach(h => h.addEventListener('click', () => {
      if (Number(h.dataset.hole) === active && timeLeft > 0) {
        score += 5; el('whScore').textContent = score; setBestScore(g.id, score);
        h.textContent = '✨'; active = -1;
      }
    }));
    showRandom();
    const popTimer = setInterval(() => { if (timeLeft > 0) showRandom(); }, g.cfg.rate || 750);
    const secTimer = setInterval(() => {
      timeLeft--; el('whTime').textContent = Math.max(0, timeLeft);
      if (timeLeft <= 0) { clearInterval(popTimer); clearInterval(secTimer); holes.forEach(h => h.textContent = ''); el('whTime').textContent = 'انتهى! النقاط: ' + score; }
    }, 1000);
    activeGameCleanup = () => { clearInterval(popTimer); clearInterval(secTimer); };
  }

  function mountColor(body, g) {
    const COLORS = [
      { n: 'أحمر', hex: '#ef4444' }, { n: 'أزرق', hex: '#3b82f6' },
      { n: 'أخضر', hex: '#22c55e' }, { n: 'أصفر', hex: '#eab308' },
      { n: 'بنفسجي', hex: '#a855f7' }
    ];
    let score = 0, round = 0, timeLeft = g.cfg.time || 25, targetHex = '';
    body.innerHTML = `
      <div class="flex flex-col items-center gap-4">
        <div class="flex items-center justify-between w-full max-w-sm text-sm font-extrabold">
          <span>النقاط: <b id="clScore" class="text-[#c8963e]">0</b></span>
          <span>الوقت: <b id="clTime">${timeLeft}</b> ث</span>
        </div>
        <div class="text-xs text-slate-500">اختر <strong>لون الخط</strong> (وليس الكلمة!)</div>
        <div id="clWord" class="text-5xl font-extrabold py-4">—</div>
        <div id="clBtns" class="flex flex-wrap justify-center gap-2"></div>
      </div>`;
    const nextQ = () => {
      if (timeLeft <= 0 || round >= (g.cfg.rounds || 15)) {
        el('clWord').textContent = '🎉 ' + score + ' نقطة';
        el('clWord').style.color = '#c8963e';
        el('clBtns').innerHTML = '';
        setBestScore(g.id, score);
        return;
      }
      round++;
      const wObj = COLORS[Math.floor(Math.random() * COLORS.length)];
      const cObj = COLORS[Math.floor(Math.random() * COLORS.length)];
      targetHex = cObj.hex;
      el('clWord').textContent = wObj.n;
      el('clWord').style.color = cObj.hex;
      el('clBtns').innerHTML = COLORS.map(c => `<button data-hex="${c.hex}" class="px-4 py-2.5 rounded-xl font-extrabold text-white shadow-sm hover:scale-105 transition" style="background:${c.hex}">${c.n}</button>`).join('');
      el('clBtns').querySelectorAll('[data-hex]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.hex === targetHex) { score += 10; el('clScore').textContent = score; }
        nextQ();
      }));
    };
    const timer = setInterval(() => {
      timeLeft--; el('clTime').textContent = Math.max(0, timeLeft);
      if (timeLeft <= 0) { clearInterval(timer); nextQ(); }
    }, 1000);
    nextQ();
    activeGameCleanup = () => clearInterval(timer);
  }

window.__afaqGameEnginesReady = true;
