// ---------- Modo Examen ----------
// Simula el formato del examen parcial de Great Wall Chinese (40 pts, 40 min):
// 1 Opción múltiple (5×2) · 2 Emparejar (5×2) · 3 Correcto/Incorrecto (4×2)
// · 4 Diálogos (4×2) · 5 Lectura (4×1). Se genera al vuelo con las tarjetas
// de las unidades seleccionadas (frases de ejemplo y diálogos "A: … B: …").

const EXAM_MINUTES = 40;

const EXAM_STR = {
  title: { es: "Examen", en: "Exam", fr: "Examen" },
  intro: { es: "Formato de examen parcial: 5 secciones, 40 puntos, 40 minutos. Usa las unidades elegidas en Opciones.", en: "Midterm format: 5 sections, 40 points, 40 minutes. Uses the units chosen in Settings.", fr: "Format d'examen partiel : 5 sections, 40 points, 40 minutes. Utilise les unités choisies dans Réglages." },
  start: { es: "Comenzar examen", en: "Start exam", fr: "Commencer l'examen" },
  not_enough: { es: "No hay suficientes frases en las unidades elegidas. Selecciona más unidades en Opciones.", en: "Not enough sentences in the chosen units. Select more units in Settings.", fr: "Pas assez de phrases dans les unités choisies. Sélectionnez plus d'unités dans Réglages." },
  s1: { es: "Opción múltiple", en: "Multiple Choice", fr: "Choix multiple" },
  s1d: { es: "Elige el significado correcto de cada frase.", en: "Choose the correct meaning of each sentence.", fr: "Choisissez le sens correct de chaque phrase." },
  s2: { es: "Emparejar frases", en: "Match the Sentences", fr: "Associer les phrases" },
  s2d: { es: "Une cada frase en chino con su traducción.", en: "Match each Chinese sentence to its translation.", fr: "Associez chaque phrase chinoise à sa traduction." },
  s3: { es: "Correcto o incorrecto", en: "Correct or Incorrect", fr: "Correct ou incorrect" },
  s3d: { es: "¿La traducción mostrada es correcta? Si no, elige la correcta.", en: "Is the shown translation correct? If not, choose the right one.", fr: "La traduction proposée est-elle correcte ? Sinon, choisissez la bonne." },
  s4: { es: "Completar el diálogo", en: "Complete the Dialogue", fr: "Compléter le dialogue" },
  s4d: { es: "Elige la mejor respuesta.", en: "Choose the best response.", fr: "Choisissez la meilleure réponse." },
  s5: { es: "Comprensión de lectura", en: "Reading Comprehension", fr: "Compréhension écrite" },
  s5d: { es: "Lee el texto y indica qué frase (1–4) significa lo indicado.", en: "Read the passage and say which sentence (1–4) has the given meaning.", fr: "Lisez le texte et indiquez quelle phrase (1–4) a le sens indiqué." },
  correct: { es: "Correcto", en: "Correct", fr: "Correct" },
  incorrect: { es: "Incorrecto", en: "Incorrect", fr: "Incorrect" },
  choose_fix: { es: "Traducción correcta:", en: "Correct translation:", fr: "Traduction correcte :" },
  submit: { es: "Entregar examen", en: "Submit exam", fr: "Rendre l'examen" },
  confirm_submit: { es: "Hay preguntas sin responder. ¿Entregar de todos modos?", en: "Some questions are unanswered. Submit anyway?", fr: "Des questions sont sans réponse. Rendre quand même ?" },
  score: { es: "Puntaje", en: "Score", fr: "Note" },
  again: { es: "Nuevo examen", en: "New exam", fr: "Nouvel examen" },
  exit: { es: "Salir", en: "Exit", fr: "Quitter" },
  confirm_exit: { es: "¿Salir del examen? Se perderán tus respuestas.", en: "Leave the exam? Your answers will be lost.", fr: "Quitter l'examen ? Vos réponses seront perdues." },
  answer: { es: "Respuesta:", en: "Answer:", fr: "Réponse :" },
  time_up: { es: "¡Se acabó el tiempo!", en: "Time's up!", fr: "Temps écoulé !" },
  q_means: { es: "Significa:", en: "It means:", fr: "Signifie :" },
};
const ex = (k, lang) => (EXAM_STR[k] && (EXAM_STR[k][lang] || EXAM_STR[k].es)) || k;

function examShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Separa un diálogo "A: ... B: ..." en sus dos réplicas (null si no encaja).
function splitDialogue(s) {
  const m = /^\s*A\s*[:：]\s*(.*?)\s*B\s*[:：]\s*(.*)$/.exec(s || "");
  return m && m[1] && m[2] ? [m[1], m[2]] : null;
}

function generateExam(cards, lang) {
  const tx = (c, f) => cardText(c, f, lang);
  const li = { es: 2, en: 3, fr: 4 }[lang] || 2;
  const units = new Set(cards.map(c => c.unit));
  const bank = window.EXAM_BANK || {};
  // Frases y diálogos del banco exclusivo del examen (unidades elegidas primero).
  const fromBank = (inUnits) => {
    const ss = [], dd = [];
    Object.keys(bank).forEach(u => {
      if (units.has(Number(u)) !== inUnits) return;
      (bank[u].s || []).forEach(x => ss.push({ zh: x[0], py: x[1], tr: x[li] || x[2] }));
      (bank[u].d || []).forEach(([a, b]) => dd.push({ aZh: a[0], aPy: a[1], bZh: b[0], bPy: b[1], bTr: b[li] || b[2] }));
    });
    return [ss, dd];
  };
  const [bankS, bankD] = fromBank(true);
  // Complemento: frases de ejemplo de las tarjetas de esas unidades.
  const bookS = [], bookD = [];
  cards.forEach(c => {
    if (!c.exZh || isPatternCard(c)) return;
    const zh = splitDialogue(c.exZh);
    if (zh) {
      const py = splitDialogue(c.exPy) || ["", ""];
      const tr = splitDialogue(tx(c, "exEs"));
      if (tr) bookD.push({ aZh: zh[0], aPy: py[0], bZh: zh[1], bPy: py[1], bTr: tr[1] });
    } else if (c.exZh.length <= 30 && tx(c, "exEs")) {
      bookS.push({ zh: c.exZh, py: c.exPy || "", tr: tx(c, "exEs") });
    }
  });
  // Solo material de las unidades elegidas (nunca de otras).
  const sentences = [...examShuffle(bankS), ...examShuffle(bookS)];
  const dialogs = [...examShuffle(bankD), ...examShuffle(bookD)];
  // sin duplicados por texto chino
  const uniq = (list, key) => { const seen = new Set(); return list.filter(x => !seen.has(x[key]) && seen.add(x[key])); };
  // Prioridad: banco del examen > tarjetas de la unidad.
  const S = uniq(sentences, "zh");
  const D = uniq(dialogs, "bZh");
  // 5 + 5 + 4 + 4 frases distintas para las secciones 1, 2, 3 y 5
  // Si la unidad tiene pocas frases distintas, se reutilizan entre secciones (nunca de otras unidades).
  if (S.length < 6) return null;
  const pick = (a, b) => Array.from({ length: b - a }, (_, k) => S[(a + k) % S.length]);

  const distract = (item, n, pool) => examShuffle(pool.filter(x => x.tr !== item.tr)).slice(0, n);
  const mcSet = pick(0, 5), matchSet = pick(5, 10), judgeSet = pick(10, 14), readSet = pick(14, 18);

  const s1 = mcSet.map(it => {
    const opts = examShuffle([{ text: it.tr, ok: true }, ...distract(it, 2, S).map(d => ({ text: d.tr, ok: false }))]);
    return { zh: it.zh, py: it.py, opts, key: opts.findIndex(o => o.ok), pts: 2 };
  });
  const s2opts = examShuffle(matchSet);
  const s2 = { pts: 2, items: matchSet.map(it => ({ zh: it.zh, py: it.py, key: s2opts.indexOf(it) })), opts: s2opts.map(o => o.tr) };
  const s3 = judgeSet.map((it, i) => {
    const isTrue = i % 2 === 0; // mitad correctas, mitad no; el orden luego se baraja
    const wrong = distract(it, 1, S)[0];
    const opts = examShuffle([{ text: it.tr, ok: true }, ...distract(it, 2, S).map(d => ({ text: d.tr, ok: false }))]);
    return { zh: it.zh, py: it.py, shown: isTrue ? it.tr : wrong.tr, isTrue, opts, key: opts.findIndex(o => o.ok), pts: 2 };
  });
  // Sección 4: diálogos; si la unidad tiene menos de 4, el resto son frases sueltas (misma unidad).
  const extra = pick(18, 30);
  const s4 = [];
  D.slice(0, 4).forEach(d => {
    const others = examShuffle(D.filter(x => x !== d)).slice(0, 2);
    const opts = examShuffle([d, ...others]).map(o => ({ zh: o.bZh, py: o.bPy, ok: o === d }));
    if (opts.length < 3) return;
    s4.push({ aZh: d.aZh, aPy: d.aPy, dialog: true, opts, key: opts.findIndex(o => o.ok), pts: 2 });
  });
  for (let i = 0; s4.length < 4 && i < extra.length; i++) {
    const it = extra[i];
    const opts = examShuffle([{ zh: it.tr, py: "", ok: true }, ...distract(it, 2, S).map(d => ({ zh: d.tr, py: "", ok: false }))]);
    s4.push({ aZh: it.zh, aPy: it.py, dialog: false, opts, key: opts.findIndex(o => o.ok), pts: 2 });
  }
  if (s4.length < 4) return null;
  const s5 = { pts: 1, passage: readSet, qs: examShuffle(readSet.map((it, i) => ({ tr: it.tr, key: i }))) };
  return { s1, s2, s3: examShuffle(s3), s4, s5 };
}

function examTotal(exam, ans) {
  const rows = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 };
  exam.s1.forEach((q, i) => { if (ans[`1.${i}`] === q.key) rows.s1 += q.pts; });
  exam.s2.items.forEach((q, i) => { if (ans[`2.${i}`] === q.key) rows.s2 += exam.s2.pts; });
  exam.s3.forEach((q, i) => {
    const j = ans[`3.${i}`];
    if (q.isTrue ? j === true : (j === false && ans[`3f.${i}`] === q.key)) rows.s3 += q.pts;
  });
  exam.s4.forEach((q, i) => { if (ans[`4.${i}`] === q.key) rows.s4 += q.pts; });
  exam.s5.qs.forEach((q, i) => { if (ans[`5.${i}`] === q.key) rows.s5 += exam.s5.pts; });
  return rows;
}

const EXAM_MAX = { s1: 10, s2: 10, s3: 8, s4: 8, s5: 4 };

function ExamScreen({ cards, lang, showPinyin, onExit }) {
  const [exam, setExam] = React.useState(null);
  const [ans, setAns] = React.useState({});
  const [done, setDone] = React.useState(false);
  const [timeUp, setTimeUp] = React.useState(false);
  const [left, setLeft] = React.useState(EXAM_MINUTES * 60);
  const [failed, setFailed] = React.useState(false);

  const start = () => {
    const e = generateExam(cards, lang);
    if (!e) { setFailed(true); return; }
    setFailed(false); setExam(e); setAns({}); setDone(false); setTimeUp(false); setLeft(EXAM_MINUTES * 60);
  };

  React.useEffect(() => {
    if (!exam || done) return;
    const id = setInterval(() => setLeft(l => l - 1), 1000);
    return () => clearInterval(id);
  }, [exam, done]);
  React.useEffect(() => {
    if (exam && !done && left <= 0) { setTimeUp(true); setDone(true); window.scrollTo(0, 0); }
  }, [left, exam, done]);

  // Con un examen en curso, salir (botón o gesto "atrás") pide confirmación.
  const running = !!exam && !done;
  const leave = () => { if (!running || window.confirm(ex("confirm_exit", lang))) onExit(); };
  useBackLayer(running, leave);

  const set = (k, v) => !done && setAns(a => ({ ...a, [k]: v }));
  const pinyin = (py) => showPinyin && py ? <div style={{ color: TEXT_3, fontSize: 12, marginTop: 2 }}>{py}</div> : null;
  const wrap = { minHeight: "100vh", background: SCREEN_BG, display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 16px", paddingBottom: 40, fontFamily: FONT_UI };
  const card = { background: "rgba(255,255,255,0.05)", border: CARD_BORDER, borderRadius: 16, padding: 14, marginBottom: 12 };
  const ACCENT = "#FF9D3D";

  if (!exam) return (
    <div style={wrap}><div style={{ maxWidth: 480, width: "100%", textAlign: "center", marginTop: 40 }}>
      <h2 style={{ color: ACCENT, fontSize: 22 }}>{ex("title", lang)} · 考试</h2>
      <p style={{ color: TEXT_2, fontSize: 14, lineHeight: 1.5, margin: "12px 0 24px" }}>{ex("intro", lang)}</p>
      {failed && <p style={{ color: "#FF8A80", fontSize: 13 }}>{ex("not_enough", lang)}</p>}
      <button onClick={start} style={{ width: "100%", minHeight: 50, borderRadius: 16, border: "none", background: "linear-gradient(135deg,#FF9D3D,#FF6B35)", color: "#fff", fontSize: 16, fontWeight: "bold", cursor: "pointer", fontFamily: FONT_UI }}>{ex("start", lang)}</button>
      <button onClick={onExit} style={{ marginTop: 10, width: "100%", minHeight: 44, background: "none", border: "none", color: TEXT_3, fontSize: 14, cursor: "pointer", fontFamily: FONT_UI }}>{ex("exit", lang)}</button>
    </div></div>
  );

  const Opt = ({ label, selected, state, onClick, children }) => {
    // state: undefined | "ok" | "bad" (solo tras entregar)
    const border = state === "ok" ? "#66BB6A" : state === "bad" ? "#FF8A80" : selected ? ACCENT : "rgba(255,255,255,0.15)";
    const bg = state === "ok" ? "rgba(102,187,106,0.14)" : state === "bad" ? "rgba(255,138,128,0.14)" : selected ? "rgba(255,157,61,0.14)" : "transparent";
    return (
      <button onClick={onClick} style={{ display: "flex", gap: 8, width: "100%", textAlign: "left", padding: "10px 12px", marginTop: 6, borderRadius: 12, border: `1px solid ${border}`, background: bg, color: "#fff", fontSize: 14, cursor: done ? "default" : "pointer", fontFamily: FONT_UI, lineHeight: 1.4 }}>
        <b style={{ color: ACCENT, minWidth: 16 }}>{label}</b><span style={{ flex: 1 }}>{children}</span>
      </button>
    );
  };
  // Estado visual de una opción tras entregar: marca la correcta y la elegida errónea.
  const st = (picked, key, i) => !done ? undefined : i === key ? "ok" : picked === i ? "bad" : undefined;
  const L = "ABCDE";
  const Head = ({ n, pts, children, desc }) => (
    <div style={{ margin: "22px 0 10px" }}>
      <div style={{ color: ACCENT, fontWeight: "bold", fontSize: 16 }}>{n}. {children} <span style={{ color: TEXT_3, fontWeight: "normal", fontSize: 12 }}>({pts})</span></div>
      <div style={{ color: TEXT_2, fontSize: 12, marginTop: 2 }}>{desc}</div>
    </div>
  );
  const Q = ({ n, zh, py, children }) => (
    <div style={card}>
      <div style={{ fontSize: 17, color: "#fff" }}>{n}. {zh}</div>{pinyin(py)}{children}
    </div>
  );

  const rows = examTotal(exam, ans);
  const total = Object.values(rows).reduce((a, b) => a + b, 0);
  const answered = Object.keys(ans).filter(k => !k.startsWith("3f")).length;
  const nQ = exam.s1.length + exam.s2.items.length + exam.s3.length + exam.s4.length + exam.s5.qs.length;
  const submit = () => {
    if (answered < nQ && !window.confirm(ex("confirm_submit", lang))) return;
    setDone(true); window.scrollTo(0, 0);
  };
  const mm = String(Math.max(0, Math.floor(left / 60))).padStart(2, "0"), ss = String(Math.max(0, left % 60)).padStart(2, "0");
  let qn = 0;

  return (
    <div style={wrap}><div style={{ maxWidth: 520, width: "100%" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 20, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", marginBottom: 6, borderRadius: 14, background: "rgba(12,14,19,0.95)", border: CARD_BORDER }}>
        <button onClick={leave} style={{ background: "none", border: "none", color: TEXT_3, fontSize: 14, cursor: "pointer", fontFamily: FONT_UI }}>← {ex("exit", lang)}</button>
        {done
          ? <b style={{ color: ACCENT }}>{ex("score", lang)}: {total}/40</b>
          : <b style={{ color: left < 300 ? "#FF8A80" : "#fff", fontVariantNumeric: "tabular-nums" }}>{mm}:{ss}</b>}
      </div>

      {done && (
        <div style={{ ...card, textAlign: "center" }}>
          {timeUp && <div style={{ color: "#FF8A80", marginBottom: 6 }}>{ex("time_up", lang)}</div>}
          <div style={{ fontSize: 40, fontWeight: 700, color: total >= 28 ? "#66BB6A" : total >= 20 ? "#FFA726" : "#FF8A80" }}>{total}<span style={{ fontSize: 20, color: TEXT_3 }}>/40</span></div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 10, color: TEXT_2, fontSize: 12 }}>
            {["s1", "s2", "s3", "s4", "s5"].map((k, i) => <span key={k}>{i + 1}: <b style={{ color: "#fff" }}>{rows[k]}/{EXAM_MAX[k]}</b></span>)}
          </div>
          <button onClick={start} style={{ marginTop: 14, width: "100%", minHeight: 46, borderRadius: 14, border: "none", background: "linear-gradient(135deg,#FF9D3D,#FF6B35)", color: "#fff", fontSize: 15, fontWeight: "bold", cursor: "pointer", fontFamily: FONT_UI }}>{ex("again", lang)}</button>
        </div>
      )}

      {/* 1. Opción múltiple */}
      <Head n={1} pts="5×2" desc={ex("s1d", lang)}>{ex("s1", lang)}</Head>
      {exam.s1.map((q, i) => (
        <Q key={i} n={++qn} zh={q.zh} py={q.py}>
          {q.opts.map((o, j) => <Opt key={j} label={L[j]} selected={ans[`1.${i}`] === j} state={st(ans[`1.${i}`], q.key, j)} onClick={() => set(`1.${i}`, j)}>{o.text}</Opt>)}
        </Q>
      ))}

      {/* 2. Emparejar */}
      <Head n={2} pts="5×2" desc={ex("s2d", lang)}>{ex("s2", lang)}</Head>
      <div style={card}>
        {exam.s2.opts.map((o, j) => <div key={j} style={{ color: TEXT_2, fontSize: 13, marginBottom: 4 }}><b style={{ color: ACCENT }}>{L[j]}.</b> {o}</div>)}
      </div>
      {exam.s2.items.map((q, i) => {
        const v = ans[`2.${i}`];
        return (
          <Q key={i} n={++qn} zh={q.zh} py={q.py}>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {exam.s2.opts.map((_, j) => <Opt key={j} label={L[j]} selected={v === j} state={st(v, q.key, j)} onClick={() => set(`2.${i}`, j)}>{""}</Opt>)}
            </div>
          </Q>
        );
      })}

      {/* 3. Correcto / Incorrecto */}
      <Head n={3} pts="4×2" desc={ex("s3d", lang)}>{ex("s3", lang)}</Head>
      {exam.s3.map((q, i) => {
        const j = ans[`3.${i}`];
        const jst = (val) => !done ? undefined : q.isTrue === val ? "ok" : j === val ? "bad" : undefined;
        return (
          <Q key={i} n={++qn} zh={q.zh} py={q.py}>
            <div style={{ color: TEXT_2, fontSize: 14, margin: "8px 0 2px" }}>→ {q.shown}</div>
            <div style={{ display: "flex", gap: 6 }}>
              <Opt label="✓" selected={j === true} state={jst(true)} onClick={() => set(`3.${i}`, true)}>{ex("correct", lang)}</Opt>
              <Opt label="✗" selected={j === false} state={jst(false)} onClick={() => set(`3.${i}`, false)}>{ex("incorrect", lang)}</Opt>
            </div>
            {(j === false || (done && !q.isTrue)) && (
              <div style={{ marginTop: 8 }}>
                <div style={{ color: TEXT_3, fontSize: 12 }}>{ex("choose_fix", lang)}</div>
                {q.opts.map((o, k) => <Opt key={k} label={L[k]} selected={ans[`3f.${i}`] === k} state={st(ans[`3f.${i}`], q.key, k)} onClick={() => set(`3f.${i}`, k)}>{o.text}</Opt>)}
              </div>
            )}
          </Q>
        );
      })}

      {/* 4. Diálogos */}
      <Head n={4} pts="4×2" desc={ex("s4d", lang)}>{ex("s4", lang)}</Head>
      {exam.s4.map((q, i) => (
        <Q key={i} n={++qn} zh={q.dialog ? `A: ${q.aZh}` : q.aZh} py={q.aPy}>
          {q.opts.map((o, j) => (
            <Opt key={j} label={L[j]} selected={ans[`4.${i}`] === j} state={st(ans[`4.${i}`], q.key, j)} onClick={() => set(`4.${i}`, j)}>
              {o.zh}{pinyin(o.py)}
            </Opt>
          ))}
        </Q>
      ))}

      {/* 5. Lectura */}
      <Head n={5} pts="4×1" desc={ex("s5d", lang)}>{ex("s5", lang)}</Head>
      <div style={card}>
        {exam.s5.passage.map((p, i) => (
          <div key={i} style={{ marginBottom: 6 }}><span style={{ color: ACCENT, fontWeight: "bold" }}>{i + 1}.</span> {p.zh}{pinyin(p.py)}</div>
        ))}
      </div>
      {exam.s5.qs.map((q, i) => (
        <div key={i} style={card}>
          <div style={{ color: "#fff", fontSize: 14 }}>{++qn}. {ex("q_means", lang)} “{q.tr}”</div>
          <div style={{ display: "flex", gap: 6 }}>
            {exam.s5.passage.map((_, j) => <Opt key={j} label={String(j + 1)} selected={ans[`5.${i}`] === j} state={st(ans[`5.${i}`], q.key, j)} onClick={() => set(`5.${i}`, j)}>{""}</Opt>)}
          </div>
        </div>
      ))}

      {!done && (
        <button onClick={submit} style={{ width: "100%", minHeight: 50, marginTop: 10, borderRadius: 16, border: "none", background: "linear-gradient(135deg,#FF9D3D,#FF6B35)", color: "#fff", fontSize: 16, fontWeight: "bold", cursor: "pointer", fontFamily: FONT_UI }}>{ex("submit", lang)}</button>
      )}
    </div></div>
  );
}
