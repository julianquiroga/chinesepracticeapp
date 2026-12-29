// Tarjeta "Cuenta" de la pantalla de opciones.
const ACCOUNT_TXT = {
  es: { title: "Cuenta", guest: "Sin cuenta", guestHint: "Crea una cuenta para sincronizar tu progreso entre dispositivos. La primera cuenta conserva lo que ya estudiaste aquí.", email: "Correo", password: "Contraseña (mínimo 6)", signIn: "Entrar", signUp: "Crear cuenta", forgot: "Olvidé mi contraseña", sent: "Si la cuenta existe, te llegará un correo para cambiar la contraseña (revisa spam).", signOut: "Cerrar sesión", add: "Añadir otra cuenta", cancel: "Cancelar", use: "Cambiar a", importBtn: "Importar lo estudiado sin cuenta", syncNow: "Sincronizar ahora",
    status: { idle: "", syncing: "Sincronizando…", ok: "Sincronizado", offline: "Sin conexión: se guarda aquí y se sincroniza después", error: "No se pudo sincronizar. Si persiste, cierra sesión y vuelve a entrar." },
    errors: { EMAIL_EXISTS: "Ya hay una cuenta con ese correo.", INVALID_LOGIN_CREDENTIALS: "Correo o contraseña incorrectos.", INVALID_EMAIL: "El correo no es válido.", WEAK_PASSWORD: "La contraseña necesita al menos 6 caracteres.", TOO_MANY_ATTEMPTS_TRY_LATER: "Demasiados intentos. Prueba más tarde.", OFFLINE: "Necesitas conexión para esto.", other: "No se pudo completar." } },
  en: { title: "Account", guest: "No account", guestHint: "Create an account to sync your progress across devices. The first account keeps what you already studied here.", email: "Email", password: "Password (6+ characters)", signIn: "Sign in", signUp: "Create account", forgot: "Forgot my password", sent: "If the account exists, you'll get an email to change the password (check spam).", signOut: "Sign out", add: "Add another account", cancel: "Cancel", use: "Switch to", importBtn: "Import what I studied without an account", syncNow: "Sync now",
    status: { idle: "", syncing: "Syncing…", ok: "Synced", offline: "Offline: saved here, will sync later", error: "Couldn't sync. If it keeps happening, sign out and back in." },
    errors: { EMAIL_EXISTS: "There's already an account with that email.", INVALID_LOGIN_CREDENTIALS: "Wrong email or password.", INVALID_EMAIL: "That email isn't valid.", WEAK_PASSWORD: "The password needs at least 6 characters.", TOO_MANY_ATTEMPTS_TRY_LATER: "Too many attempts. Try later.", OFFLINE: "You need a connection for this.", other: "Something went wrong." } },
  fr: { title: "Compte", guest: "Sans compte", guestHint: "Créez un compte pour synchroniser votre progression entre appareils. Le premier compte garde ce que vous avez déjà étudié ici.", email: "E-mail", password: "Mot de passe (6 min.)", signIn: "Se connecter", signUp: "Créer un compte", forgot: "Mot de passe oublié", sent: "Si le compte existe, vous recevrez un e-mail pour changer le mot de passe (vérifiez les spams).", signOut: "Se déconnecter", add: "Ajouter un autre compte", cancel: "Annuler", use: "Passer à", importBtn: "Importer ce que j'ai étudié sans compte", syncNow: "Synchroniser",
    status: { idle: "", syncing: "Synchronisation…", ok: "Synchronisé", offline: "Hors ligne : enregistré ici, synchronisé plus tard", error: "Échec de la synchronisation. Si cela persiste, déconnectez-vous puis reconnectez-vous." },
    errors: { EMAIL_EXISTS: "Un compte existe déjà avec cet e-mail.", INVALID_LOGIN_CREDENTIALS: "E-mail ou mot de passe incorrect.", INVALID_EMAIL: "E-mail non valide.", WEAK_PASSWORD: "Le mot de passe doit avoir au moins 6 caractères.", TOO_MANY_ATTEMPTS_TRY_LATER: "Trop de tentatives. Réessayez plus tard.", OFFLINE: "Une connexion est nécessaire.", other: "Une erreur est survenue." } },
};

function AccountCard({ lang }) {
  const A = window.GWCAccount;
  const tx = ACCOUNT_TXT[lang] || ACCOUNT_TXT.es;
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [adding, setAdding] = React.useState(false);
  const [, setTick] = React.useState(0);
  React.useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener("gwc-sync-status", refresh);
    return () => window.removeEventListener("gwc-sync-status", refresh);
  }, []);
  if (!A.configured()) return null;

  const current = A.activeAccount();
  const others = A.accounts().filter((a) => !current || a.uid !== current.uid);
  // Recargar es la forma más simple de que toda la app lea los datos del nuevo usuario.
  const run = async (fn, reload = true) => {
    setBusy(true);
    setMessage("");
    try {
      await fn();
      if (reload) { window.location.reload(); return; }
    } catch (e) {
      setMessage(tx.errors[e.code] || tx.errors.other);
    }
    setBusy(false);
  };

  const button = (primary) => ({
    padding: "10px 14px", minHeight: 44, borderRadius: 12, cursor: "pointer", fontSize: 13, fontWeight: "bold", fontFamily: FONT_UI,
    border: primary ? "none" : "1px solid rgba(255,255,255,0.2)",
    background: primary ? GRAD_PRIMARY : "rgba(255,255,255,0.06)", color: "#fff",
  });
  const input = {
    width: "100%", padding: "10px 12px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(0,0,0,0.25)", color: "#fff", marginBottom: 8, fontFamily: FONT_UI,
  };
  const note = { color: TEXT_3, fontSize: 12, margin: "8px 0 0 0", fontFamily: FONT_UI, lineHeight: 1.5 };
  const row = { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 };
  const showForm = !current || adding;

  return (
    <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 16, padding: 16, marginBottom: 12 }}>
      <p style={{ color: TEXT_2, fontSize: 13, margin: "0 0 10px 0", fontFamily: FONT_UI }}>{tx.title}</p>
      <p style={{ color: "#fff", fontSize: 15, fontWeight: "bold", margin: 0, fontFamily: FONT_UI, wordBreak: "break-all" }}>
        {current ? current.email : tx.guest}
      </p>
      {current && !adding && (
        <>
          <p role="status" style={note}>{tx.status[A.status()]}</p>
          <div style={row}>
            <button style={button()} disabled={busy} onClick={() => run(() => A.sync(), false)}>{tx.syncNow}</button>
            {A.hasGuestData() && <button style={button()} disabled={busy} onClick={() => run(A.importGuest)}>{tx.importBtn}</button>}
            <button style={button()} disabled={busy} onClick={() => setAdding(true)}>{tx.add}</button>
            <button style={button()} disabled={busy} onClick={() => run(A.signOut)}>{tx.signOut}</button>
          </div>
        </>
      )}
      {(others.length > 0 || current) && (
        <div style={row}>
          {others.map((a) => (
            <button key={a.uid} style={button()} disabled={busy} onClick={() => run(async () => { A.switchTo(a.uid); })}>{tx.use} {a.email}</button>
          ))}
          {current && <button style={button()} disabled={busy} onClick={() => run(async () => { A.switchTo(""); })}>{tx.use} {tx.guest.toLowerCase()}</button>}
        </div>
      )}
      {showForm && (
        <form style={{ marginTop: 12 }} onSubmit={(e) => { e.preventDefault(); run(() => A.signIn(email.trim(), password)); }}>
          {!current && <p style={{ ...note, margin: "0 0 10px 0" }}>{tx.guestHint}</p>}
          <input style={input} type="email" required autoComplete="email" aria-label={tx.email} placeholder={tx.email} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input style={input} type="password" required minLength={6} autoComplete="current-password" aria-label={tx.password} placeholder={tx.password} value={password} onChange={(e) => setPassword(e.target.value)} />
          <div style={row}>
            <button type="submit" style={button(true)} disabled={busy}>{tx.signIn}</button>
            <button type="button" style={button()} disabled={busy} onClick={(e) => { if (e.target.form.reportValidity()) run(() => A.signUp(email.trim(), password)); }}>{tx.signUp}</button>
            {adding && <button type="button" style={button()} onClick={() => setAdding(false)}>{tx.cancel}</button>}
          </div>
          <button type="button" disabled={busy} style={{ background: "none", border: "none", color: TEXT_3, fontSize: 12, textDecoration: "underline", cursor: "pointer", padding: "10px 0 0 0", fontFamily: FONT_UI }}
            onClick={() => run(async () => {
              if (!email.trim()) throw { code: "INVALID_EMAIL" };
              await A.resetPassword(email.trim());
              setMessage(tx.sent);
            }, false)}>{tx.forgot}</button>
        </form>
      )}
      {message && <p role="alert" style={{ ...note, color: "#FF9D3D" }}>{message}</p>}
    </div>
  );
}
