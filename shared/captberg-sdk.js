(function () {
  if (window.CaptBerg && window.CaptBerg.version === '2.0.0') return;

  const SUPABASE_URL = 'https://ndrrlitedfolvnuvxsln.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_espxfViugc1o7Dq3uPTK7g_9AN4AdtR';

  const LANG_KEY = 'captberg_lang';
  const VISITED_KEY = 'captberg_visited_v1';
  const SCORES_KEY = 'captberg_scores_v1';
  const PILL_POS_KEY = 'captberg_pill_pos_v1';
  const AUTH_KEY = 'captberg_auth_v1';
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
    ko: {
      hub: '공항 로비로', lang: '언어', passport: '크루 여권', best: '내 최고 기록',
      close: '닫기', hint: '버튼을 드래그해 이동 가능',
      lbTitle: '글로벌 랭킹', allTime: '전체', weekly: '7일',
      callsignPh: '콜사인 입력 (예: KE001)', saveCs: '저장', editCs: '변경',
      uploadBest: '기록 등록', uploading: '전송 중…', uploaded: '등록 완료!',
      needCs: '먼저 콜사인을 설정하세요', loading: '불러오는 중…',
      emptyLb: '아직 등록된 기록이 없습니다', you: '나',
      errTaken: '이미 사용 중인 콜사인입니다', errLen: '2~16자로 입력하세요',
      errAnon: 'Supabase에서 Anonymous Sign-Ins를 켜세요', errNet: '연결 실패, 다시 시도하세요'
    },
    en: {
      hub: 'Back to Hub', lang: 'Language', passport: 'Crew Passport', best: 'Local Best',
      close: 'Close', hint: 'Tip: Drag the floating button anywhere',
      lbTitle: 'Global Ranking', allTime: 'All-Time', weekly: '7D',
      callsignPh: 'Callsign (e.g. CX255)', saveCs: 'Save', editCs: 'Edit',
      uploadBest: 'Submit Best', uploading: 'Sending…', uploaded: 'Uploaded!',
      needCs: 'Claim a callsign first', loading: 'Loading…',
      emptyLb: 'No scores yet — be the first!', you: 'You',
      errTaken: 'Callsign already taken', errLen: 'Use 2–16 characters',
      errAnon: 'Enable Anonymous Sign-Ins in Supabase', errNet: 'Network error, try again'
    },
    ja: {
      hub: 'ロビーに戻る', lang: '言語', passport: 'クルーパスポート', best: '自己ベスト',
      close: '閉じる', hint: 'ボタンはドラッグして移動できます',
      lbTitle: '世界ランキング', allTime: '累計', weekly: '7日間',
      callsignPh: 'コールサイン (例: JL029)', saveCs: '保存', editCs: '変更',
      uploadBest: '記録を送信', uploading: '送信中…', uploaded: '登録完了！',
      needCs: '先にコールサインを登録してください', loading: '読み込み中…',
      emptyLb: 'まだ記録がありません', you: 'あなた',
      errTaken: 'すでに使われています', errLen: '2〜16文字で入力してください',
      errAnon: 'SupabaseでAnonymous Sign-Insを有効にしてください', errNet: '通信エラー、再試行してください'
    },
    'zh-Hant': {
      hub: '返總大廳', lang: '語言', passport: '機組護照', best: '本地最高分',
      close: '關閉', hint: '長按拖曳圓掣可擺去任何位置',
      lbTitle: '全球排行榜', allTime: '全部時間', weekly: '近 7 日',
      callsignPh: '機長代號（如 CX255）', saveCs: '領取', editCs: '改名',
      uploadBest: '上傳上榜', uploading: '上傳中…', uploaded: '已上榜！',
      needCs: '請先設定機長代號再上傳', loading: '載入排行榜中…',
      emptyLb: '暫時未有成績，搶頭位上榜！', you: '你',
      errTaken: '呢個代號有人用咗，換一個試下', errLen: '代號需為 2 至 16 個字',
      errAnon: '請喺 Supabase 開啟 Anonymous Sign-Ins', errNet: '連線失敗，稍後再試'
    },
    'zh-Hans': {
      hub: '返回大厅', lang: '语言', passport: '机组护照', best: '本地最高分',
      close: '关闭', hint: '拖动圆钮可放在任意位置',
      lbTitle: '全球排行榜', allTime: '全部时间', weekly: '近 7 天',
      callsignPh: '机长代号（如 CA101）', saveCs: '领取', editCs: '改名',
      uploadBest: '上传上榜', uploading: '上传中…', uploaded: '已上榜！',
      needCs: '请先设置机长代号再上传', loading: '加载排行榜中…',
      emptyLb: '暂时没有成绩，抢占第一！', you: '你',
      errTaken: '该代号已被使用', errLen: '代号需为 2 至 16 个字',
      errAnon: '请在 Supabase 开启 Anonymous Sign-Ins', errNet: '连接失败，请重试'
    },
    es: {
      hub: 'Volver al lobby', lang: 'Idioma', passport: 'Pasaporte', best: 'Mejor marca',
      close: 'Cerrar', hint: 'Arrastra el botón donde prefieras',
      lbTitle: 'Ranking Global', allTime: 'Histórico', weekly: '7D',
      callsignPh: 'Indicativo (ej. IB680)', saveCs: 'Guardar', editCs: 'Editar',
      uploadBest: 'Subir récord', uploading: 'Enviando…', uploaded: '¡Subido!',
      needCs: 'Elige un indicativo primero', loading: 'Cargando…',
      emptyLb: 'Sin marcas aún, ¡sé el primero!', you: 'Tú',
      errTaken: 'Ese indicativo ya existe', errLen: 'Usa de 2 a 16 caracteres',
      errAnon: 'Activa Anonymous Sign-Ins en Supabase', errNet: 'Error de red, reintenta'
    },
    'pt-BR': {
      hub: 'Voltar ao lobby', lang: 'Idioma', passport: 'Passaporte', best: 'Recorde local',
      close: 'Fechar', hint: 'Arraste o botão para qualquer lado',
      lbTitle: 'Ranking Global', allTime: 'Geral', weekly: '7D',
      callsignPh: 'Indicativo (ex: LA808)', saveCs: 'Salvar', editCs: 'Editar',
      uploadBest: 'Enviar recorde', uploading: 'Enviando…', uploaded: 'Enviado!',
      needCs: 'Defina um indicativo primeiro', loading: 'Carregando…',
      emptyLb: 'Nenhum recorde ainda!', you: 'Você',
      errTaken: 'Indicativo já está em uso', errLen: 'Use de 2 a 16 caracteres',
      errAnon: 'Ative Anonymous Sign-Ins no Supabase', errNet: 'Erro de rede, tente novamente'
    },
    fr: {
      hub: 'Retour au hall', lang: 'Langue', passport: 'Passeport', best: 'Meilleur score',
      close: 'Fermer', hint: 'Faites glisser le bouton où vous voulez',
      lbTitle: 'Classement Mondial', allTime: 'Total', weekly: '7J',
      callsignPh: 'Indicatif (ex: AF188)', saveCs: 'Valider', editCs: 'Modifier',
      uploadBest: 'Publier', uploading: 'Envoi…', uploaded: 'Publié !',
      needCs: 'Choisissez un indicatif avant', loading: 'Chargement…',
      emptyLb: 'Aucun score pour le moment', you: 'Vous',
      errTaken: 'Indicatif déjà pris', errLen: '2 à 16 caractères requis',
      errAnon: 'Activez Anonymous Sign-Ins dans Supabase', errNet: 'Erreur réseau, réessayez'
    },
    de: {
      hub: 'Zur Lobby', lang: 'Sprache', passport: 'Crew-Pass', best: 'Bestleistung',
      close: 'Schließen', hint: 'Button frei verschiebbar',
      lbTitle: 'Weltrangliste', allTime: 'Gesamt', weekly: '7T',
      callsignPh: 'Rufzeichen (z.B. LH796)', saveCs: 'Speichern', editCs: 'Ändern',
      uploadBest: 'Hochladen', uploading: 'Sende…', uploaded: 'Hochgeladen!',
      needCs: 'Zuerst Rufzeichen wählen', loading: 'Lade…',
      emptyLb: 'Noch keine Einträge', you: 'Du',
      errTaken: 'Rufzeichen bereits vergeben', errLen: '2 bis 16 Zeichen nötig',
      errAnon: 'Anonymous Sign-Ins in Supabase aktivieren', errNet: 'Netzwerkfehler, bitte erneut versuchen'
    },
    it: {
      hub: 'Torna alla hall', lang: 'Lingua', passport: 'Passaporto', best: 'Record locale',
      close: 'Chiudi', hint: 'Trascina il pulsante dove preferisci',
      lbTitle: 'Classifica Globale', allTime: 'Sempre', weekly: '7G',
      callsignPh: 'Nome pilota (es. AZ204)', saveCs: 'Salva', editCs: 'Modifica',
      uploadBest: 'Invia record', uploading: 'Invio…', uploaded: 'Inviato!',
      needCs: 'Scegli prima un nome pilota', loading: 'Caricamento…',
      emptyLb: 'Ancora nessun punteggio', you: 'Tu',
      errTaken: 'Nome già usato', errLen: 'Da 2 a 16 caratteri',
      errAnon: 'Attiva Anonymous Sign-Ins su Supabase', errNet: 'Errore di rete, riprova'
    },
    id: {
      hub: 'Kembali ke Lobi', lang: 'Bahasa', passport: 'Paspor Kru', best: 'Skor Terbaik',
      close: 'Tutup', hint: 'Seret tombol untuk memindahkannya',
      lbTitle: 'Peringkat Global', allTime: 'Semua', weekly: '7H',
      callsignPh: 'Callsign (mis. GA876)', saveCs: 'Simpan', editCs: 'Ubah',
      uploadBest: 'Kirim Skor', uploading: 'Mengirim…', uploaded: 'Terkirim!',
      needCs: 'Buat callsign dulu', loading: 'Memuat…',
      emptyLb: 'Belum ada skor masuk', you: 'Kamu',
      errTaken: 'Callsign sudah dipakai', errLen: 'Gunakan 2–16 karakter',
      errAnon: 'Aktifkan Anonymous Sign-Ins di Supabase', errNet: 'Koneksi gagal, coba lagi'
    },
    th: {
      hub: 'กลับหน้าหลัก', lang: 'ภาษา', passport: 'พาสปอร์ตลูกเรือ', best: 'คะแนนสูงสุด',
      close: 'ปิด', hint: 'ลากปุ่มย้ายตำแหน่งได้ตามใจชอบ',
      lbTitle: 'อันดับโลก', allTime: 'ทั้งหมด', weekly: '7 วัน',
      callsignPh: 'ชื่อนักบิน (เช่น TG600)', saveCs: 'บันทึก', editCs: 'แก้ไข',
      uploadBest: 'ส่งคะแนน', uploading: 'กำลังส่ง…', uploaded: 'ส่งสำเร็จ!',
      needCs: 'ตั้งชื่อนักบินก่อนส่งคะแนน', loading: 'กำลังโหลด…',
      emptyLb: 'ยังไม่มีคะแนนในตาราง', you: 'คุณ',
      errTaken: 'ชื่อนี้มีคนใช้แล้ว', errLen: 'ใส่ 2–16 ตัวอักษร',
      errAnon: 'เปิด Anonymous Sign-Ins ใน Supabase ก่อน', errNet: 'เชื่อมต่อไม่สำเร็จ ลองอีกครั้ง'
    },
    vi: {
      hub: 'Về sảnh chính', lang: 'Ngôn ngữ', passport: 'Hộ chiếu tổ bay', best: 'Điểm cao nhất',
      close: 'Đóng', hint: 'Kéo nút nổi đến bất kỳ góc nào',
      lbTitle: 'Bảng Xếp Hạng', allTime: 'Tất cả', weekly: '7 Ngày',
      callsignPh: 'Hô hiệu (vd: VN592)', saveCs: 'Lưu', editCs: 'Đổi',
      uploadBest: 'Gửi điểm', uploading: 'Đang gửi…', uploaded: 'Đã gửi!',
      needCs: 'Hãy đặt hô hiệu trước', loading: 'Đang tải…',
      emptyLb: 'Chưa có kỷ lục nào', you: 'Bạn',
      errTaken: 'Hô hiệu đã có người dùng', errLen: 'Cần 2–16 ký tự',
      errAnon: 'Bật Anonymous Sign-Ins trên Supabase', errNet: 'Lỗi mạng, thử lại sau'
    }
  };

  const validCodes = new Set(LANG_LIST.map(function (l) { return l.code; }));

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function readJson(k, fallback) {
    try {
      const raw = safeGet(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJson(k, val) { safeSet(k, JSON.stringify(val)); }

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

  // ===== Supabase REST + Auth helpers (Publishable key safe) =====
  function readAuth() { return readJson(AUTH_KEY, null); }
  function writeAuth(data) { writeJson(AUTH_KEY, data); }
  function clearAuth() { safeDel(AUTH_KEY); }

  function sbHeaders(token, extra) {
    const h = { apikey: SUPABASE_KEY };
    if (token) h.Authorization = 'Bearer ' + token;
    if (extra) Object.assign(h, extra);
    return h;
  }

  async function parseJsonSafe(res) {
    try { return await res.json(); } catch (e) { return {}; }
  }

  async function refreshSession(refreshToken) {
    if (!refreshToken) return null;
    const res = await fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: sbHeaders(null, { 'Content-Type': 'application/json' }),
      body: JSON.stringify({ refresh_token: refreshToken })
    });
    if (!res.ok) {
      if (res.status === 400 || res.status === 401) clearAuth();
      return null;
    }
    const data = await parseJsonSafe(res);
    if (!data.access_token) return null;
    const prev = readAuth() || {};
    const next = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || refreshToken,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
      user_id: (data.user && data.user.id) || prev.user_id || null,
      callsign: prev.callsign || null
    };
    writeAuth(next);
    return next;
  }

  async function anonSignIn() {
    const res = await fetch(SUPABASE_URL + '/auth/v1/signup', {
      method: 'POST',
      headers: sbHeaders(null, { 'Content-Type': 'application/json' }),
      body: JSON.stringify({})
    });
    const data = await parseJsonSafe(res);
    if (!res.ok) {
      const msg = String(data.msg || data.error_description || data.error_code || '').toLowerCase();
      if (msg.indexOf('anonymous') !== -1 || data.error_code === 'anonymous_provider_disabled') {
        throw new Error('ANON_DISABLED');
      }
      throw new Error('AUTH_FAIL_' + res.status);
    }
    const uid = data.user && data.user.id;
    if (!data.access_token || !uid) throw new Error('NO_SESSION');
    const next = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || null,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
      user_id: uid,
      callsign: null
    };
    writeAuth(next);
    return next;
  }

  async function ensureSession() {
    const auth = readAuth();
    const now = Math.floor(Date.now() / 1000);
    if (auth && auth.access_token && auth.user_id) {
      if (!auth.expires_at || auth.expires_at > now + 60) return auth;
      const refreshed = await refreshSession(auth.refresh_token);
      if (refreshed) return refreshed;
    }
    return anonSignIn();
  }

  async function fetchAuthed(url, opts) {
    let auth = await ensureSession();
    const options = opts || {};
    let res = await fetch(url, {
      method: options.method || 'GET',
      headers: sbHeaders(auth.access_token, options.headers),
      body: options.body
    });
    if (res.status === 401 && auth.refresh_token) {
      const refreshed = await refreshSession(auth.refresh_token);
      if (refreshed) {
        auth = refreshed;
        res = await fetch(url, {
          method: options.method || 'GET',
          headers: sbHeaders(auth.access_token, options.headers),
          body: options.body
        });
      }
    }
    return { res: res, auth: auth };
  }

  async function setCallsign(rawName) {
    const name = String(rawName || '').trim();
    const len = Array.from(name).length;
    if (len < 2 || len > 16) throw new Error('CALLSIGN_LEN');
    const out = await fetchAuthed(SUPABASE_URL + '/rest/v1/profiles?on_conflict=id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify({ id: (await ensureSession()).user_id, callsign: name })
    });
    if (!out.res.ok) {
      const err = await parseJsonSafe(out.res);
      if (out.res.status === 409 || err.code === '23505') throw new Error('CALLSIGN_TAKEN');
      throw new Error('HTTP_' + out.res.status);
    }
    const next = Object.assign({}, out.auth, { callsign: name });
    writeAuth(next);
    window.dispatchEvent(new CustomEvent('captberg:profile', { detail: { userId: next.user_id, callsign: name } }));
    return { userId: next.user_id, callsign: name };
  }

  async function submitScore(gameId, score, meta) {
    const gid = gameId || currentGameId;
    const num = Number(score);
    if (!gid || !Number.isFinite(num) || num < 0 || num > 100000000) {
      return { ok: false, reason: 'INVALID' };
    }
    const current = readAuth();
    if (!current || !current.callsign) {
      return { ok: false, reason: 'NO_CALLSIGN' };
    }
    const rawLvl = meta && meta.level !== undefined ? Number(meta.level) : null;
    const level = (rawLvl !== null && Number.isInteger(rawLvl) && rawLvl >= 0) ? rawLvl : null;
    const cleanMeta = (meta && typeof meta === 'object') ? meta : null;
    try {
      const auth = await ensureSession();
      const out = await fetchAuthed(SUPABASE_URL + '/rest/v1/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          user_id: auth.user_id,
          game_id: gid,
          score: num,
          level: level,
          meta: cleanMeta
        })
      });
      if (!out.res.ok) return { ok: false, reason: 'HTTP_' + out.res.status };
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: e && e.message ? e.message : 'NET_ERR' };
    }
  }

  async function getLeaderboard(gameId, opts) {
    const gid = gameId || currentGameId;
    if (!gid) return [];
    const options = opts || {};
    const limit = Math.min(50, Math.max(1, Number(options.limit) || 20));
    const lowerWins = Boolean(options.lowerWins);
    const days = Number(options.days) || 0;

    let url = SUPABASE_URL + '/rest/v1/scores?game_id=eq.' + encodeURIComponent(gid) +
      '&select=user_id,score,level,created_at' +
      '&order=score.' + (lowerWins ? 'asc' : 'desc') + ',created_at.asc&limit=100';
    if (days > 0) {
      const since = new Date(Date.now() - days * 86400000).toISOString();
      url += '&created_at=gte.' + encodeURIComponent(since);
    }

    const res = await fetch(url, { headers: sbHeaders(null), cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP_' + res.status);
    const rows = await parseJsonSafe(res);
    if (!Array.isArray(rows) || !rows.length) return [];

    // Deduplicate: keep each player's best score
    const seen = new Set();
    const top = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r || !r.user_id || seen.has(r.user_id)) continue;
      seen.add(r.user_id);
      top.push(r);
      if (top.length >= limit) break;
    }

    // Batch fetch callsigns from profiles
    const nameMap = {};
    const uuidList = top.map(function (r) { return r.user_id; })
      .filter(function (id) { return /^[0-9a-f-]{36}$/i.test(id); });
    if (uuidList.length) {
      try {
        const pUrl = SUPABASE_URL + '/rest/v1/profiles?id=in.(' + uuidList.join(',') + ')&select=id,callsign';
        const pRes = await fetch(pUrl, { headers: sbHeaders(null), cache: 'no-store' });
        if (pRes.ok) {
          const profiles = await parseJsonSafe(pRes);
          if (Array.isArray(profiles)) {
            profiles.forEach(function (p) { if (p && p.id && p.callsign) nameMap[p.id] = p.callsign; });
          }
        }
      } catch (e) {}
    }

    const me = readAuth();
    const myId = me && me.user_id;
    return top.map(function (r, idx) {
      return {
        rank: idx + 1,
        userId: r.user_id,
        callsign: nameMap[r.user_id] || ('PILOT-' + String(r.user_id).slice(0, 4).toUpperCase()),
        score: Number(r.score),
        level: r.level,
        createdAt: r.created_at,
        isMe: Boolean(myId && myId === r.user_id)
      };
    });
  }

  function formatScore(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return String(val);
    return Number.isInteger(num) ? num.toLocaleString('en-US') : num.toFixed(1);
  }

  const currentGameId = detectGameId();
  if (currentGameId) markVisited(currentGameId);

  const api = {
    version: '2.0.0',
    gameId: currentGameId,
    _onSubmit: null,
    getLang: detectLang,
    setLang: function (code) {
      if (!validCodes.has(code)) return;
      safeSet(LANG_KEY, code);
      window.dispatchEvent(new CustomEvent('captberg:lang', { detail: code }));
    },
    markVisited: markVisited,
    getProfile: function () {
      const a = readAuth();
      return (a && a.user_id && a.callsign) ? { userId: a.user_id, callsign: a.callsign } : null;
    },
    setCallsign: setCallsign,
    submitScore: submitScore,
    getLeaderboard: getLeaderboard,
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
      // Auto-sync personal best (or explicit forceUpload) to Supabase if callsign exists
      if (isNewBest || (meta && meta.forceUpload)) {
        submitScore(gid, num, meta).catch(function () {});
      }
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

  if (!currentGameId && !window.CAPTBERG_FORCE_PILL) return;

  function mountUI() {
    const oldHost = document.getElementById('captberg-sdk-host');
    if (oldHost) oldHost.remove();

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
          background: rgba(11, 16, 28, 0.8);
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
          opacity: 0.84;
        }
        .pill:active { opacity: 1; border-color: #f5b942; }
        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(4, 6, 12, 0.78);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: none;
          align-items: center;
          justify-content: center;
          padding: 14px;
          pointer-events: none;
        }
        .backdrop.open { display: flex; pointer-events: auto; }
        .card {
          width: 100%;
          max-width: 380px;
          max-height: 86dvh;
          background: #101520;
          border: 1px solid #283247;
          border-radius: 20px;
          padding: 15px;
          color: #f1f5f9;
          display: flex;
          flex-direction: column;
          gap: 9px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .brand { font-weight: 800; font-size: 15.5px; letter-spacing: -0.02em; }
        .gid {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 10.5px; color: #f5b942;
          background: rgba(245, 185, 66, 0.12); border: 1px solid rgba(245, 185, 66, 0.35);
          padding: 2px 7px; border-radius: 6px;
        }
        .btn-hub {
          width: 100%; border: 0; border-radius: 12px; padding: 11px;
          background: linear-gradient(135deg, #f5b942, #e59f24);
          color: #111827; font-size: 14px; font-weight: 800; cursor: pointer;
        }
        .info-row {
          display: flex; justify-content: space-between; align-items: center; gap: 8px;
          background: #161d2c; border: 1px solid #252f45;
          border-radius: 12px; padding: 9px 11px; font-size: 12.5px;
        }
        .info-val { font-weight: 800; color: #34d399; font-variant-numeric: tabular-nums; }
        .best-actions { display: flex; align-items: center; gap: 7px; }
        .mini-btn {
          border: 1px solid rgba(56, 189, 248, 0.45);
          background: rgba(56, 189, 248, 0.14);
          color: #38bdf8; border-radius: 8px;
          padding: 4px 8px; font-size: 11px; font-weight: 700; cursor: pointer;
          white-space: nowrap;
        }
        .mini-btn:disabled { opacity: 0.55; cursor: default; }

        /* Leaderboard panel */
        .lb-box {
          background: #0d121d; border: 1px solid #242f44;
          border-radius: 14px; padding: 10px;
          display: flex; flex-direction: column; gap: 8px;
        }
        .lb-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
        .lb-title { font-size: 13px; font-weight: 800; color: #f8fafc; }
        .lb-tools { display: flex; align-items: center; gap: 5px; }
        .seg {
          display: inline-flex; background: #141b29; border: 1px solid #263147;
          border-radius: 8px; padding: 2px; gap: 2px;
        }
        .seg button {
          border: 0; background: transparent; color: #8f9cb5;
          font-size: 10.5px; font-weight: 700; padding: 3px 7px; border-radius: 6px; cursor: pointer;
        }
        .seg button.active { background: #22304c; color: #fff; }
        .icon-btn {
          border: 1px solid #263147; background: #141b29; color: #cbd5e1;
          border-radius: 8px; width: 24px; height: 24px; font-size: 12px;
          display: grid; place-items: center; cursor: pointer;
        }

        .cs-bar { display: flex; align-items: center; gap: 6px; }
        .cs-input {
          flex: 1; min-width: 0;
          border: 1px solid #2d3852; background: #141b29; color: #fff;
          border-radius: 10px; padding: 7px 10px; font-size: 16px; outline: none;
        }
        .cs-input:focus { border-color: #f5b942; }
        .cs-input::placeholder { color: #64748b; font-size: 13px; }
        .cs-save {
          border: 0; background: #34d399; color: #052e16;
          border-radius: 10px; padding: 8px 12px; font-size: 12.5px; font-weight: 800;
          cursor: pointer; white-space: nowrap;
        }
        .cs-save:disabled { opacity: 0.6; }
        .cs-badge-row {
          display: flex; align-items: center; justify-content: space-between;
          background: rgba(52, 211, 153, 0.08); border: 1px solid rgba(52, 211, 153, 0.25);
          border-radius: 10px; padding: 6px 10px; font-size: 12.5px;
        }
        .cs-name { font-weight: 800; color: #a7f3d0; }
        .cs-edit {
          border: 0; background: transparent; color: #38bdf8;
          font-size: 11.5px; font-weight: 700; cursor: pointer; text-decoration: underline;
        }
        .cs-msg { font-size: 11.5px; color: #f87171; min-height: 0; }
        .cs-msg.ok { color: #34d399; }

        .lb-list {
          display: flex; flex-direction: column; gap: 4px;
          max-height: 185px; overflow-y: auto; -webkit-overflow-scrolling: touch;
        }
        .lb-row {
          display: flex; align-items: center; gap: 8px;
          background: #141b29; border: 1px solid #1e283c;
          border-radius: 9px; padding: 6px 9px; font-size: 12.5px;
        }
        .lb-row.me { border-color: rgba(245, 185, 66, 0.6); background: rgba(245, 185, 66, 0.1); }
        .lb-rank { width: 22px; text-align: center; font-weight: 800; color: #94a3b8; font-size: 12px; flex-shrink: 0; }
        .lb-player { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
        .lb-you {
          font-size: 9.5px; font-weight: 800; color: #f5b942;
          border: 1px solid rgba(245, 185, 66, 0.4); border-radius: 4px;
          padding: 0 4px; margin-left: 4px;
        }
        .lb-score { font-weight: 800; color: #38bdf8; font-variant-numeric: tabular-nums; flex-shrink: 0; }
        .lb-empty { text-align: center; font-size: 12px; color: #8f9cb5; padding: 14px 8px; }

        .lang-toggle {
          width: 100%; border: 1px solid #2a344a; background: #161d2c; color: #f1f5f9;
          border-radius: 12px; padding: 10px 12px; font-size: 13px; font-weight: 600;
          display: flex; justify-content: space-between; align-items: center; cursor: pointer;
        }
        .lang-grid { display: none; grid-template-columns: 1fr 1fr; gap: 6px; max-height: 180px; overflow-y: auto; }
        .lang-grid.open { display: grid; }
        .lang-opt {
          border: 1px solid #273147; background: #131824; color: #cbd5e1;
          border-radius: 10px; padding: 8px 9px; font-size: 12px; text-align: left;
          cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .lang-opt.active { border-color: #8b5cf6; background: rgba(139, 92, 246, 0.2); color: #fff; font-weight: 700; }
        .hint { font-size: 10.5px; color: #64748b; text-align: center; }
        .btn-close {
          width: 100%; border: 1px solid #2c3447; background: #1a2130; color: #e2e8f0;
          border-radius: 12px; padding: 10px; font-size: 13.5px; font-weight: 600; cursor: pointer;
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
            <div class="best-actions">
              <span class="info-val" id="cbBestVal" style="color:#38bdf8;"></span>
              <button class="mini-btn" id="cbUploadBtn" type="button"></button>
            </div>
          </div>

          <div class="lb-box">
            <div class="lb-head">
              <span class="lb-title" id="cbLbTitle"></span>
              <div class="lb-tools">
                <div class="seg">
                  <button id="cbTabAll" class="active" type="button"></button>
                  <button id="cbTab7d" type="button"></button>
                </div>
                <button class="icon-btn" id="cbRefresh" type="button" aria-label="Refresh">↻</button>
              </div>
            </div>
            <div id="cbCsArea"></div>
            <div class="cs-msg" id="cbCsMsg"></div>
            <div class="lb-list" id="cbLbList"></div>
          </div>

          <button class="lang-toggle" id="cbLangToggle" type="button">
            <span id="cbLangLabel"></span>
            <span id="cbLangCur" style="color:#f5b942;font-weight:800;"></span>
          </button>
          <div class="lang-grid" id="cbLangGrid"></div>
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
    const uploadBtn = root.getElementById('cbUploadBtn');
    const lbTitle = root.getElementById('cbLbTitle');
    const tabAll = root.getElementById('cbTabAll');
    const tab7d = root.getElementById('cbTab7d');
    const refreshBtn = root.getElementById('cbRefresh');
    const csArea = root.getElementById('cbCsArea');
    const csMsg = root.getElementById('cbCsMsg');
    const lbList = root.getElementById('cbLbList');
    const langToggle = root.getElementById('cbLangToggle');
    const langLabel = root.getElementById('cbLangLabel');
    const langCur = root.getElementById('cbLangCur');
    const langGrid = root.getElementById('cbLangGrid');
    const hintEl = root.getElementById('cbHint');
    const closeBtn = root.getElementById('cbClose');

    let lbDays = 0;
    let editingCallsign = false;

    function tNow() { return UI[api.getLang()] || UI.en; }

    function setMsg(text, isOk) {
      csMsg.textContent = text || '';
      csMsg.classList.toggle('ok', Boolean(isOk));
    }

    function mapErr(err) {
      const t = tNow();
      const m = (err && err.message) || '';
      if (m === 'CALLSIGN_TAKEN') return t.errTaken;
      if (m === 'CALLSIGN_LEN') return t.errLen;
      if (m === 'ANON_DISABLED') return t.errAnon;
      return t.errNet;
    }

    function renderCallsignArea() {
      const t = tNow();
      const prof = api.getProfile();
      csArea.innerHTML = '';

      if (prof && !editingCallsign) {
        const row = document.createElement('div');
        row.className = 'cs-badge-row';
        const nameSpan = document.createElement('span');
        nameSpan.className = 'cs-name';
        nameSpan.textContent = '✈ ' + prof.callsign;
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'cs-edit';
        editBtn.textContent = t.editCs;
        editBtn.addEventListener('click', function () {
          editingCallsign = true;
          setMsg('');
          renderCallsignArea();
        });
        row.appendChild(nameSpan);
        row.appendChild(editBtn);
        csArea.appendChild(row);
        return;
      }

      const bar = document.createElement('div');
      bar.className = 'cs-bar';
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 16;
      input.className = 'cs-input';
      input.placeholder = t.callsignPh;
      if (prof) input.value = prof.callsign;

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'cs-save';
      saveBtn.textContent = t.saveCs;

      async function handleSave() {
        saveBtn.disabled = true;
        setMsg('');
        try {
          await api.setCallsign(input.value);
          editingCallsign = false;
          renderCallsignArea();
          loadLb();
        } catch (err) {
          setMsg(mapErr(err), false);
        } finally {
          saveBtn.disabled = false;
        }
      }

      saveBtn.addEventListener('click', handleSave);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') handleSave();
      });

      bar.appendChild(input);
      bar.appendChild(saveBtn);
      csArea.appendChild(bar);
    }

    async function loadLb() {
      const t = tNow();
      lbList.innerHTML = '';
      const loading = document.createElement('div');
      loading.className = 'lb-empty';
      loading.textContent = t.loading;
      lbList.appendChild(loading);
      try {
        const rows = await api.getLeaderboard(currentGameId, { limit: 20, days: lbDays });
        lbList.innerHTML = '';
        if (!rows.length) {
          const empty = document.createElement('div');
          empty.className = 'lb-empty';
          empty.textContent = t.emptyLb;
          lbList.appendChild(empty);
          return;
        }
        rows.forEach(function (r) {
          const row = document.createElement('div');
          row.className = 'lb-row' + (r.isMe ? ' me' : '');

          const rank = document.createElement('span');
          rank.className = 'lb-rank';
          rank.textContent = r.rank === 1 ? '🥇' : (r.rank === 2 ? '🥈' : (r.rank === 3 ? '🥉' : String(r.rank)));

          const player = document.createElement('span');
          player.className = 'lb-player';
          player.textContent = r.callsign;
          if (r.isMe) {
            const you = document.createElement('span');
            you.className = 'lb-you';
            you.textContent = t.you;
            player.appendChild(you);
          }

          const score = document.createElement('span');
          score.className = 'lb-score';
          score.textContent = formatScore(r.score);

          row.appendChild(rank);
          row.appendChild(player);
          row.appendChild(score);
          lbList.appendChild(row);
        });
      } catch (err) {
        lbList.innerHTML = '';
        const fail = document.createElement('div');
        fail.className = 'lb-empty';
        fail.style.color = '#f87171';
        fail.textContent = t.errNet;
        lbList.appendChild(fail);
      }
    }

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
      applyPos(parseFloat(pill.style.left) || (window.innerWidth - 46), parseFloat(pill.style.top) || 86);
    });

    function renderMenu() {
      const code = api.getLang();
      const t = tNow();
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
        bestVal.textContent = formatScore(best);
        uploadBtn.textContent = t.uploadBest;
        uploadBtn.disabled = false;
      }

      lbTitle.textContent = '🏆 ' + t.lbTitle;
      tabAll.textContent = t.allTime;
      tab7d.textContent = t.weekly;
      tabAll.classList.toggle('active', lbDays === 0);
      tab7d.classList.toggle('active', lbDays === 7);

      renderCallsignArea();

      langLabel.textContent = '🌐 ' + t.lang;
      langCur.textContent = langObj.short + ' ▾';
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
          loadLb();
        });
        langGrid.appendChild(b);
      });
    }

    function openMenu() {
      setMsg('');
      editingCallsign = false;
      renderMenu();
      backdrop.classList.add('open');
      loadLb();
    }
    function closeMenu() {
      backdrop.classList.remove('open');
      langGrid.classList.remove('open');
    }
    api.openMenu = openMenu;

    let dragging = false, moved = false, startX = 0, startY = 0, origL = 0, origT = 0;

    pill.addEventListener('pointerdown', function (e) {
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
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
        writeJson(PILL_POS_KEY, applyPos(parseFloat(pill.style.left) || 8, parseFloat(pill.style.top) || 86));
      } else {
        openMenu();
      }
    }
    pill.addEventListener('pointerup', endDrag);
    pill.addEventListener('pointercancel', endDrag);

    uploadBtn.addEventListener('click', async function () {
      const t = tNow();
      const best = api.getBest(currentGameId);
      if (best === null) return;
      if (!api.getProfile()) {
        setMsg(t.needCs, false);
        const inp = csArea.querySelector('input');
        if (inp) inp.focus();
        return;
      }
      uploadBtn.disabled = true;
      uploadBtn.textContent = t.uploading;
      setMsg('');
      const res = await api.submitScore(currentGameId, best, { forceUpload: true });
      if (res && res.ok) {
        setMsg(t.uploaded, true);
        uploadBtn.textContent = '✓ ' + t.uploaded;
        loadLb();
      } else {
        setMsg(t.errNet, false);
        uploadBtn.disabled = false;
        uploadBtn.textContent = t.uploadBest;
      }
    });

    tabAll.addEventListener('click', function () {
      lbDays = 0;
      tabAll.classList.add('active');
      tab7d.classList.remove('active');
      loadLb();
    });
    tab7d.addEventListener('click', function () {
      lbDays = 7;
      tab7d.classList.add('active');
      tabAll.classList.remove('active');
      loadLb();
    });
    refreshBtn.addEventListener('click', loadLb);
    hubBtn.addEventListener('click', function () { location.href = '/'; });
    langToggle.addEventListener('click', function () { langGrid.classList.toggle('open'); });
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeMenu(); });
    window.addEventListener('captberg:lang', function () {
      if (backdrop.classList.contains('open')) { renderMenu(); loadLb(); }
    });
  }

  if (document.body) {
    mountUI();
  } else {
    document.addEventListener('DOMContentLoaded', mountUI);
  }
})();
