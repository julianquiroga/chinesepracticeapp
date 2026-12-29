// Cuentas y sincronización (Firebase Auth + Firestore por REST, sin SDK).
// Sin sesión se usan las claves de localStorage de siempre; con sesión, las mismas con ":<uid>",
// así cada usuario tiene su progreso y la app sigue funcionando sin conexión.
(function () {
  const ACCOUNTS_KEY = "gwc_accounts_v1";
  const ACTIVE_KEY = "gwc_active_uid_v1";
  const DATA_KEYS = {
    progress: "gwc_srs_progress_v1",
    chars: "gwc_char_progress_v1",
    prefs: "gwc_prefs_v1",
    streak: "gwc_streak_v1",
  };
  const META_KEY = "gwc_sync_meta_v1";

  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* lleno o deshabilitado */ }
  };
  // JSON con claves ordenadas, para comparar contenido sin depender del orden.
  const canon = (v) => JSON.stringify(v, (k, x) =>
    x && typeof x === "object" && !Array.isArray(x)
      ? Object.fromEntries(Object.keys(x).sort().map((n) => [n, x[n]])) : x);

  const accounts = () => read(ACCOUNTS_KEY, []);
  const activeUid = () => localStorage.getItem(ACTIVE_KEY) || "";
  const activeAccount = () => accounts().find((a) => a.uid === activeUid()) || null;
  const scoped = (base, uid = activeUid()) => (uid ? base + ":" + uid : base);
  const config = () => window.FIREBASE_CONFIG || {};
  const configured = () => !!(config().apiKey && config().projectId);

  // ---------- Fusión ----------
  function mergeEntries(a, b, resetAt) {
    const out = {};
    for (const src of [a || {}, b || {}]) {
      for (const [id, e] of Object.entries(src)) {
        if ((e.lastReviewed || 0) <= resetAt) continue;
        if (!out[id] || (e.lastReviewed || 0) > (out[id].lastReviewed || 0)) out[id] = e;
      }
    }
    return out;
  }
  const dayValue = (s) => {
    if (!s) return 0;
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d).getTime();
  };
  function mergeStreak(a, b, resetAt) {
    const live = [a, b].filter((s) => s && s.lastDate && dayValue(s.lastDate) >= new Date(resetAt).setHours(0, 0, 0, 0));
    if (!live.length) return { lastDate: null, current: 0, longest: 0 };
    live.sort((x, y) => dayValue(y.lastDate) - dayValue(x.lastDate) || y.current - x.current);
    return { lastDate: live[0].lastDate, current: live[0].current, longest: Math.max(...live.map((s) => s.longest || 0)) };
  }
  function merge(local, remote) {
    const resetAt = Math.max(local.resetAt || 0, remote.resetAt || 0);
    // Tras un "reiniciar", la racha del lado que aún no se enteró se descarta.
    const streakOf = (side) => ((side.resetAt || 0) < resetAt ? null : side.streak);
    const newerPrefs = remote.prefs && ((remote.prefsAt || 0) >= (local.prefsAt || 0) || !local.prefs) ? remote : local;
    return {
      progress: mergeEntries(local.progress, remote.progress, resetAt),
      chars: mergeEntries(local.chars, remote.chars, resetAt),
      streak: mergeStreak(streakOf(local), streakOf(remote), resetAt),
      prefs: newerPrefs.prefs || local.prefs || null,
      prefsAt: newerPrefs.prefsAt || 0,
      resetAt,
    };
  }

  function snapshot(uid) {
    const meta = read(scoped(META_KEY, uid), {});
    return {
      progress: read(scoped(DATA_KEYS.progress, uid), {}),
      chars: read(scoped(DATA_KEYS.chars, uid), {}),
      streak: read(scoped(DATA_KEYS.streak, uid), null),
      prefs: read(scoped(DATA_KEYS.prefs, uid), null),
      prefsAt: meta.prefsAt || 0,
      resetAt: meta.resetAt || 0,
    };
  }
  function store(uid, data) {
    write(scoped(DATA_KEYS.progress, uid), data.progress);
    write(scoped(DATA_KEYS.chars, uid), data.chars);
    write(scoped(DATA_KEYS.streak, uid), data.streak);
    if (data.prefs) write(scoped(DATA_KEYS.prefs, uid), data.prefs);
    write(scoped(META_KEY, uid), { prefsAt: data.prefsAt, resetAt: data.resetAt });
  }

  // ---------- Firebase por REST ----------
  async function request(url, options) {
    let res;
    try { res = await fetch(url, options); }
    catch (e) { throw Object.assign(new Error("OFFLINE"), { code: "OFFLINE" }); }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const code = String((body.error && body.error.message) || res.status).split(" ")[0];
      throw Object.assign(new Error(code), { code, status: res.status });
    }
    return body;
  }
  const authCall = (method, body) => request(
    "https://identitytoolkit.googleapis.com/v1/accounts:" + method + "?key=" + config().apiKey,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  const tokens = {}; // uid -> { idToken, expires }
  async function idToken(uid) {
    if (tokens[uid] && tokens[uid].expires > Date.now()) return tokens[uid].idToken;
    const account = accounts().find((a) => a.uid === uid);
    if (!account) throw Object.assign(new Error("NO_SESSION"), { code: "NO_SESSION" });
    const r = await request("https://securetoken.googleapis.com/v1/token?key=" + config().apiKey, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(account.refreshToken),
    });
    tokens[uid] = { idToken: r.id_token, expires: Date.now() + (Number(r.expires_in) - 60) * 1000 };
    return r.id_token;
  }

  const docUrl = (uid) => "https://firestore.googleapis.com/v1/projects/" + config().projectId +
    "/databases/(default)/documents/users/" + uid;

  async function runSync(uid) {
    const auth = { Authorization: "Bearer " + (await idToken(uid)) };
    let remote = {};
    try {
      const doc = await request(docUrl(uid), { headers: auth });
      remote = JSON.parse(doc.fields.data.stringValue);
    } catch (e) {
      if (e.status !== 404) throw e;
    }
    // Se lee lo local después de la red: no se pierde lo estudiado mientras tanto.
    const local = snapshot(uid);
    const merged = merge(local, remote);
    const changed = canon(merged) !== canon(local);
    if (changed) store(uid, merged);
    if (canon(merged) !== canon(remote)) {
      await request(docUrl(uid), {
        method: "PATCH",
        headers: { ...auth, "Content-Type": "application/json" },
        body: JSON.stringify({ fields: { data: { stringValue: JSON.stringify(merged) } } }),
      });
    }
    if (changed && uid === activeUid()) window.dispatchEvent(new Event("gwc-synced"));
  }

  let status = "idle"; // idle | syncing | ok | offline | error
  const setStatus = (s) => { status = s; window.dispatchEvent(new Event("gwc-sync-status")); };
  let queue = Promise.resolve();
  function sync(uid = activeUid()) {
    if (!uid || !configured()) return Promise.resolve();
    queue = queue.then(async () => {
      setStatus("syncing");
      try { await runSync(uid); setStatus("ok"); }
      catch (e) { setStatus(e.code === "OFFLINE" ? "offline" : "error"); }
    });
    return queue;
  }
  let timer = null;
  const scheduleSync = () => {
    if (!activeUid()) return;
    clearTimeout(timer);
    timer = setTimeout(() => sync(), 4000);
  };

  // ---------- Ganchos que usa app.js al guardar ----------
  function save(base, value) {
    const key = scoped(base);
    const prev = read(key, null);
    if (canon(prev) === canon(value)) return;
    write(key, value);
    if (base === DATA_KEYS.prefs && prev) {
      write(scoped(META_KEY), { ...read(scoped(META_KEY), {}), prefsAt: Date.now() });
    }
    scheduleSync();
  }
  function markReset() {
    write(scoped(META_KEY), { ...read(scoped(META_KEY), {}), resetAt: Date.now() });
    scheduleSync();
  }

  // ---------- Sesiones ----------
  // Trae a la cuenta activa lo estudiado sin cuenta en este dispositivo (no borra el original).
  function importGuest(uid) {
    const guest = snapshot("");
    const merged = merge(snapshot(uid), { ...guest, resetAt: 0 });
    merged.resetAt = snapshot(uid).resetAt;
    store(uid, merged);
  }

  async function enter(method, email, password) {
    const r = await authCall(method, { email, password, returnSecureToken: true });
    const uid = r.localId;
    const others = accounts().filter((a) => a.uid !== uid);
    write(ACCOUNTS_KEY, [...others, { uid, email: r.email || email, refreshToken: r.refreshToken }]);
    tokens[uid] = { idToken: r.idToken, expires: Date.now() + (Number(r.expiresIn) - 60) * 1000 };
    // Cuenta nueva: hereda el progreso que ya había en el dispositivo.
    if (method === "signUp") {
      const guest = snapshot("");
      store(uid, { ...guest, streak: guest.streak || { lastDate: null, current: 0, longest: 0 }, resetAt: 0 });
    }
    localStorage.setItem(ACTIVE_KEY, uid);
    await sync(uid);
  }

  async function signOut() {
    const uid = activeUid();
    await sync(uid);
    write(ACCOUNTS_KEY, accounts().filter((a) => a.uid !== uid));
    localStorage.removeItem(ACTIVE_KEY);
    delete tokens[uid];
  }

  window.addEventListener("online", () => sync());
  document.addEventListener("visibilitychange", () => sync());

  window.GWCAccount = {
    configured, accounts, activeUid, activeAccount, save, markReset, sync, signOut,
    key: (base) => scoped(base),
    status: () => status,
    signUp: (email, password) => enter("signUp", email, password),
    signIn: (email, password) => enter("signInWithPassword", email, password),
    resetPassword: (email) => authCall("sendOobCode", { requestType: "PASSWORD_RESET", email }),
    switchTo: (uid) => {
      if (uid) localStorage.setItem(ACTIVE_KEY, uid); else localStorage.removeItem(ACTIVE_KEY);
    },
    importGuest: async () => { importGuest(activeUid()); await sync(); },
    hasGuestData: () => Object.keys(read(DATA_KEYS.progress, {})).length + Object.keys(read(DATA_KEYS.chars, {})).length > 0,
  };
})();
