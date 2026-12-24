(function () {
  if (window.CaptBerg) return;

  const LANG_KEY = 'captberg_lang';
  const VISITED_KEY = 'captberg_visited_v1';
  const SCORES_KEY = 'captberg_scores_v1';
  const PILL_POS_KEY = 'captberg_pill_pos_v1';
  const TOTAL_GAMES = 15;

  const LANG_LIST = [
    { code: 'ko', label: '한국어', short: 'KO' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'ja', label: '日本語', short: 'JA' },
    { code: 'zh-Hant', label: '繁體中文', short: '繁中' },
    { code: 'zh-Hans', label: '简体中文', short: '简中' },
    { code: 'es', label: 'Español', short: 'ES' },
    { code: 'pt-BR', label: 'Português (Brasil)', short: 'PT' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'de', label: 'Deutsch', short: 'DE' },
    { code: 'it', label: 'Italiano', short: 'IT' },
    { code: 'id', label: 'Bahasa Indonesia', short: 'ID' },
    { code: 'th', label: 'ไทย', short: 'TH' },
    { code: 'vi', label: 'Tiếng Việt', short: 'VI' }
  ];

  const UI = {
    ko: { hub: '공항 로비로', lang: '언어', passport: '크루 여권', best: '내 최고 기록', rankSoon: '글로벌 랭킹 준비 중 (Step 4)', close: '닫기', hint: '버튼을 드래그해 이동 가능' },
    en: { hub: 'Back to Hub', lang: 'Language', passport: 'Crew Passport', best: 'Local Best', rankSoon: 'Global leaderboard coming in Step 4', close: 'Close', hint: 'Tip: Drag the floating button anywhere' },
    ja: { hub: 'ロビーに戻る', lang: '言語', passport: 'クルーパスポート', best: '自己ベスト', rankSoon: '世界ランキング準備中 (Step 4)', close: '閉じる', hint: 'ボタンはドラッグして移動できます' },
    'zh-Hant': { hub: '返總大廳', lang: '語言', passport: '機組護照', best: '本地最高分', rankSoon: '全球排行榜準備中（Step 4 接通）', close: '關閉', hint: '長按拖曳圓掣可擺去任何位置' },
    'zh-Hans': { hub: '返回大厅', lang: '语言', passport: '机组护照', best: '本地最高分', rankSoon: '全球排行榜准备中（Step 4 接入）', close: '关闭', hint: '拖动圆钮可放在任意位置' },
    es: { hub: 'Volver al lobby', lang: 'Idioma', passport: 'Pasaporte', best: 'Mejor marca', rankSoon: 'Ranking global próximamente (Paso 4)', close: 'Cerrar', hint: 'Arrastra el botón donde prefieras' },
    'pt-BR': { hub: 'Voltar ao lobby', lang: 'Idioma', passport: 'Passaporte', best: 'Recorde local', rankSoon: 'Ranking global em breve (Passo 4)', close: 'Fechar', hint: 'Arraste o botão para qualquer lado' },
    fr: { hub: 'Retour au hall', lang: 'Langue', passport: 'Passeport', best: 'Meilleur score', rankSoon: 'Classement mondial à venir (Étape 4)', close: 'Fermer', hint: 'Faites glisser le bouton où vous voulez' },
    de: { hub: 'Zur Lobby', lang: 'Sprache', passport: 'Crew-Pass', best: 'Bestleistung', rankSoon: 'Weltrangliste folgt (Schritt 4)', close: 'Schließen', hint: 'Button frei verschiebbar' },
    it: { hub: 'Torna alla hall', lang: 'Lingua', passport: 'Passaporto', best: 'Record locale', rankSoon: 'Classifica globale in arrivo (Step 4)', close: 'Chiudi', hint: 'Trascina il pulsante dove preferisci' },
    id: { hub: 'Kembali ke Lobi', lang: 'Bahasa', passport: 'Paspor Kru', best: 'Skor Terbaik', rankSoon: 'Peringkat global segera hadir (Step 4)', close: 'Tutup', hint: 'Seret tombol untuk memindahkannya' },
    th: { hub: 'กลับหน้าหลัก', lang: 'ภาษา', passport: 'พาสปอร์ตลูกเรือ', best: 'คะแนนสูงสุด', rankSoon: 'ตารางอันดับโลกเร็วๆ นี้ (Step 4)', close: 'ปิด', hint: 'ลากปุ่มย้ายตำแหน่งได้ตามใจชอบ' },
    vi: { hub: 'Về sảnh chính', lang: 'Ngôn ngữ', passport: 'Hộ chiếu tổ bay', best: 'Điểm cao nhất', rankSoon: 'Bảng xếp hạng sắp ra mắt (Bước 4)', close: 'Đóng', hint: 'Kéo nút nổi đến bất kỳ góc nào' }
  };

  const validCodes = new Set(LANG_LIST.map(function (l) { return l.code; }));

  function safeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function readJson(k, fallback) {
    try {
      const raw = safeGet(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJson(k, val) {
    safeSet(k, JSON.stringify(val));
  }

  function detectLang() {
    const qp = new URLSearchParams(location.search).get('lang');
    if (qp && validCodes.has(qp)) return qp;
    const saved = safeGet(LANG_KEY);
    if (saved && validCodes.has(saved)) return saved;
    const nav = (navigator.language || 'zh-Hant').toLowerCase();
    if (nav.startsWith('zh-tw') || nav.startsWith('zh-hk') || nav.startsWith('zh-mo') || nav.includes('hant')) return 'zh-Hant';
    if (nav.startsWith('zh')) return 'zh-Hans';
    if (nav.startsWith('pt')) return 'pt-BR';
    const short = nav.split('-')[0];
    return validCodes.has(short) ? short : 'en';
  }

  function detectGameId() {
    const m = location.pathname.match(/\/myairport\/([^/]+)/i);
    return (m && m[1]) ? m[1].toLowerCase() : null;
  }

  function getVisitedSet() {
    const arr = readJson(VISITED_KEY, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function markVisited(id) {
    if (!id) return;
    const set = getVisitedSet();
    if (!set.has(id)) {
      set.add(id);
      writeJson(VISITED_KEY, Array.from(set));
    }
  }

  const currentGameId = detectGameId();
  if (currentGameId) markVisited(currentGameId);

  const api = {
    version: '1.0.0',
    gameId: currentGameId,
    _onSubmit: null,
    getLang: function () { return detectLang(); },
    setLang: function (code) {
      if (!validCodes.has(code)) return;
      safeSet(LANG_KEY, code);
      window.dispatchEvent(new CustomEvent('captberg:lang', { detail: code }));
    },
    markVisited: markVisited,
    getBest: function (id) {
      const gid = id || currentGameId;
      const scores = readJson(SCORES_KEY, {});
      return scores[gid] ? scores[gid].score : null;
    },
    saveScore: function (id, score, meta) {
      const gid = id || currentGameId;
      const num = Number(score);
      if (!gid || !Number.isFinite(num)) return null;
      const scores = readJson(SCORES_KEY, {});
      const prev = scores[gid];
      const lowerWins = Boolean(meta && meta.lowerWins);
      const isNewBest = !prev || (lowerWins ? num < prev.score : num > prev.score);
      if (isNewBest) {
        scores[gid] = { score: num, ts: Date.now(), meta: meta || null };
        writeJson(SCORES_KEY, scores);
      }
      markVisited(gid);
      window.dispatchEvent(new CustomEvent('captberg:score', {
        detail: { gameId: gid, score: num, isNewBest: isNewBest, meta: meta || null }
      }));
      if (typeof api._onSubmit === 'function') {
        try { api._onSubmit(gid, num, meta || null); } catch (e) {}
      }
      return { isNewBest: isNewBest, best: scores[gid] ? scores[gid].score : num };
    },
    openMenu: function () {},
    registerCloudAdapter: function (fn) {
      if (typeof fn === 'function') api._onSubmit = fn;
    }
  };

  window.CaptBerg = api;

  // Only show floating pill inside game pages (not on the main lobby)
  if (!currentGameId && !window.CAPTBERG_FORCE_PILL) return;

  function mountUI() {
    const host = document.createElement('div');
    host.id = 'captberg-sdk-host';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;';
    document.body.appendChild(host);

    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang TC", "Noto Sans TC", sans-serif; }
        .pill {
          position: fixed;
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1.5px solid rgba(245, 185, 66, 0.55);
          background: rgba(11, 16, 28, 0.78);
          color: #f8fafc;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          pointer-events: auto;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: opacity 0.15s, border-color 0.15s;
          opacity: 0.8;
        }
        .pill:active { opacity: 1; border-color: #f5b942; }
        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(4, 6, 12, 0.76);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: none;
          align-items: center;
          justify-content: center;
          padding: 16px;
          pointer-events: none;
        }
        .backdrop.open { display: flex; pointer-events: auto; }
        .card {
          width: 100%;
          max-width: 360px;
          max-height: 82dvh;
          background: #101520;
          border: 1px solid #283247;
          border-radius: 20px;
          padding: 16px;
          color: #f1f5f9;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
          overflow-y: auto;
        }
        .head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .brand { font-weight: 800; font-size: 16px; letter-spacing: -0.02em; }
        .gid {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px;
          color: #f5b942;
          background: rgba(245, 185, 66, 0.12);
          border: 1px solid rgba(245, 185, 66, 0.35);
          padding: 2px 7px;
          border-radius: 6px;
        }
        .btn-hub {
          width: 100%;
          border: 0;
          border-radius: 12px;
          padding: 12px;
          background: linear-gradient(135deg, #f5b942, #e59f24);
          color: #111827;
          font-size: 14.5px;
          font-weight: 800;
          cursor: pointer;
        }
        .info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #161d2c;
          border: 1px solid #252f45;
          border-radius: 12px;
          padding: 10px 12px;
          font-size: 13px;
        }
        .info-val { font-weight: 800; color: #34d399; font-variant-numeric: tabular-nums; }
        .soon {
          font-size: 11.5px;
          color: #94a3b8;
          text-align: center;
          padding: 8px 10px;
          border-radius: 10px;
          border: 1px dashed #2c3852;
        }
        .lang-toggle {
          width: 100%;
          border: 1px solid #2a344a;
          background: #161d2c;
          color: #f1f5f9;
          border-radius: 12px;
          padding: 11px 12px;
          font-size: 13.5px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
        }
        .lang-grid {
          display: none;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          max-height: 210px;
          overflow-y: auto;
        }
        .lang-grid.open { display: grid; }
        .lang-opt {
          border: 1px solid #273147;
          background: #131824;
          color: #cbd5e1;
          border-radius: 10px;
          padding: 8px 9px;
          font-size: 12.5px;
          text-align: left;
          cursor: pointer;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lang-opt.active {
          border-color: #8b5cf6;
          background: rgba(139, 92, 246, 0.2);
          color: #fff;
          font-weight: 700;
        }
        .hint { font-size: 11px; color: #64748b; text-align: center; margin-top: 2px; }
        .btn-close {
          width: 100%;
          border: 1px solid #2c3447;
          background: #1a2130;
          color: #e2e8f0;
          border-radius: 12px;
          padding: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
      </style>
      <button class="pill" id="cbPill" type="button" aria-label="HKIA Menu">⌂</button>
      <div class="backdrop" id="cbBackdrop" role="dialog" aria-modal="true">
        <div class="card">
          <div class="head">
            <span class="brand">🛫 captberglabs</span>
            <span class="gid" id="cbGid"></span>
          </div>
          <button class="btn-hub" id="cbHub" type="button"></button>
          <div class="info-row">
            <span id="cbPassLabel"></span>
            <span class="info-val" id="cbPassVal"></span>
          </div>
          <div class="info-row" id="cbBestRow">
            <span id="cbBestLabel"></span>
            <span class="info-val" id="cbBestVal" style="color:#38bdf8;"></span>
          </div>
          <button class="lang-toggle" id="cbLangToggle" type="button">
            <span id="cbLangLabel"></span>
            <span id="cbLangCur" style="color:#f5b942;font-weight:800;"></span>
          </button>
          <div class="lang-grid" id="cbLangGrid"></div>
          <div class="soon" id="cbSoon"></div>
          <div class="hint" id="cbHint"></div>
          <button class="btn-close" id="cbClose" type="button"></button>
        </div>
      </div>
    `;

    const pill = root.getElementById('cbPill');
    const backdrop = root.getElementById('cbBackdrop');
    const gidEl = root.getElementById('cbGid');
    const hubBtn = root.getElementById('cbHub');
    const passLabel = root.getElementById('cbPassLabel');
    const passVal = root.getElementById('cbPassVal');
    const bestRow = root.getElementById('cbBestRow');
    const bestLabel = root.getElementById('cbBestLabel');
    const bestVal = root.getElementById('cbBestVal');
    const langToggle = root.getElementById('cbLangToggle');
    const langLabel = root.getElementById('cbLangLabel');
    const langCur = root.getElementById('cbLangCur');
    const langGrid = root.getElementById('cbLangGrid');
    const soonEl = root.getElementById('cbSoon');
    const hintEl = root.getElementById('cbHint');
    const closeBtn = root.getElementById('cbClose');

    function clampPos(left, top) {
      const w = pill.offsetWidth || 38;
      const h = pill.offsetHeight || 38;
      const maxL = Math.max(8, window.innerWidth - w - 8);
      const maxT = Math.max(8, window.innerHeight - h - 8);
      return {
        left: Math.min(maxL, Math.max(8, left)),
        top: Math.min(maxT, Math.max(8, top))
      };
    }

    function applyPos(left, top) {
      const p = clampPos(left, top);
      pill.style.left = p.left + 'px';
      pill.style.top = p.top + 'px';
      return p;
    }

    const savedPos = readJson(PILL_POS_KEY, null);
    if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
      applyPos(savedPos.left, savedPos.top);
    } else {
      applyPos(window.innerWidth - 46, 86);
    }

    window.addEventListener('resize', function () {
      const l = parseFloat(pill.style.left) || (window.innerWidth - 46);
      const t = parseFloat(pill.style.top) || 86;
      applyPos(l, t);
    });

    function renderMenu() {
      const code = api.getLang();
      const t = UI[code] || UI.en;
      const langObj = LANG_LIST.find(function (x) { return x.code === code; }) || LANG_LIST[3];

      gidEl.textContent = currentGameId || 'HUB';
      hubBtn.textContent = '← ' + t.hub;
      passLabel.textContent = '🛂 ' + t.passport;
      passVal.textContent = getVisitedSet().size + ' / ' + TOTAL_GAMES;

      const best = api.getBest(currentGameId);
      if (best === null) {
        bestRow.style.display = 'none';
      } else {
        bestRow.style.display = 'flex';
        bestLabel.textContent = '🏆 ' + t.best;
        bestVal.textContent = String(best);
      }

      langLabel.textContent = '🌐 ' + t.lang;
      langCur.textContent = langObj.short + ' ▾';
      soonEl.textContent = t.rankSoon;
      hintEl.textContent = t.hint;
      closeBtn.textContent = t.close;

      langGrid.innerHTML = '';
      LANG_LIST.forEach(function (item) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lang-opt' + (item.code === code ? ' active' : '');
        b.textContent = item.label;
        b.addEventListener('click', function () {
          api.setLang(item.code);
          langGrid.classList.remove('open');
          renderMenu();
        });
        langGrid.appendChild(b);
      });
    }

    function openMenu() {
      renderMenu();
      backdrop.classList.add('open');
    }
    function closeMenu() {
      backdrop.classList.remove('open');
      langGrid.classList.remove('open');
    }
    api.openMenu = openMenu;

    let dragging = false;
    let moved = false;
    let startX = 0, startY = 0, origL = 0, origT = 0;

    pill.addEventListener('pointerdown', function (e) {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origL = parseFloat(pill.style.left) || (window.innerWidth - 46);
      origT = parseFloat(pill.style.top) || 86;
      try { pill.setPointerCapture(e.pointerId); } catch (err) {}
    });

    pill.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 6) moved = true;
      if (moved) applyPos(origL + dx, origT + dy);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      try { pill.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) {
        const p = applyPos(parseFloat(pill.style.left) || 8, parseFloat(pill.style.top) || 86);
        writeJson(PILL_POS_KEY, p);
      } else {
        openMenu();
      }
    }

    pill.addEventListener('pointerup', endDrag);
    pill.addEventListener('pointercancel', endDrag);

    hubBtn.addEventListener('click', function () {
      location.href = '/';
    });
    langToggle.addEventListener('click', function () {
      langGrid.classList.toggle('open');
    });
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeMenu();
    });
    window.addEventListener('captberg:lang', function () {
      if (backdrop.classList.contains('open')) renderMenu();
    });
  }

  if (document.body) {
    mountUI();
  } else {
    document.addEventListener('DOMContentLoaded', mountUI);
  }
})();
