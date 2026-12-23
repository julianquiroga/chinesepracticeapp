// Practicar hablar: arma un prompt por libro y unidad, para copiar y pegar en el
// asistente de IA que cada quien elija (modo voz). La app no llama a ningún servicio.

const SPEAK_TXT = {
  es: {
    title: "Practicar hablar",
    sub: "Prompt para copiar y pegar en tu IA",
    intro: "La app no conversa contigo: te da un texto para copiar y pegar en el asistente de IA que tú elijas (ChatGPT, Gemini, Claude u otro).",
    steps: ["Elige libro y unidad (o todo el libro) y copia el prompt.", "Pégalo en un chat nuevo de tu asistente y envíalo.", "En ese mismo chat activa el modo voz y habla."],
    note: "La IA puede salirse del vocabulario. Si pasa, dile: 请说简单一点 (más fácil, por favor).",
    book: "Libro", unit: "Unidad", whole: "Todo el libro", copy: "Copiar prompt", copied: "¡Copiado! Pégalo en tu IA",
    failed: "No se pudo copiar: selecciona el texto de abajo y cópialo", preview: "Texto del prompt",
  },
  en: {
    title: "Speaking practice",
    sub: "Prompt to copy and paste into your AI",
    intro: "The app doesn't chat with you: it gives you a text to copy and paste into whichever AI assistant you choose (ChatGPT, Gemini, Claude or another).",
    steps: ["Pick a book and a unit (or the whole book) and copy the prompt.", "Paste it into a new chat in your assistant and send it.", "In that same chat, turn on voice mode and speak."],
    note: "The AI may drift beyond your vocabulary. If it does, tell it: 请说简单一点 (simpler, please).",
    book: "Book", unit: "Unit", whole: "Whole book", copy: "Copy prompt", copied: "Copied! Paste it into your AI",
    failed: "Couldn't copy: select the text below and copy it", preview: "Prompt text",
  },
  fr: {
    title: "Expression orale",
    sub: "Prompt à copier-coller dans votre IA",
    intro: "L'application ne discute pas avec vous : elle vous donne un texte à copier-coller dans l'assistant IA de votre choix (ChatGPT, Gemini, Claude ou autre).",
    steps: ["Choisissez le livre et l'unité (ou tout le livre), puis copiez le prompt.", "Collez-le dans une nouvelle conversation de votre assistant et envoyez-le.", "Dans cette même conversation, activez le mode vocal et parlez."],
    note: "L'IA peut dépasser votre vocabulaire. Dans ce cas, dites-lui : 请说简单一点 (plus simple, s'il vous plaît).",
    book: "Livre", unit: "Unité", whole: "Tout le livre", copy: "Copier le prompt", copied: "Copié ! Collez-le dans votre IA",
    failed: "Copie impossible : sélectionnez le texte ci-dessous et copiez-le", preview: "Texte du prompt",
  },
};

const SPEAK_LANG_NAME = { es: "español", en: "inglés", fr: "francés" };

// num = 0 significa todo el libro.
function buildSpeakPrompt(book, num, lang) {
  const help = SPEAK_LANG_NAME[lang] || SPEAK_LANG_NAME.es;
  const uniq = (a) => [...new Set(a)];
  const inBook = ALL_CARDS.map(c => ({ card: c, info: bookInfo(c.unit) })).filter(x => x.info);
  const learned = inBook.filter(x => x.info.book < book || (x.info.book === book && num > 0 && x.info.num < num));
  const current = inBook.filter(x => x.info.book === book && (num === 0 || x.info.num === num)).map(x => x.card);
  const words = (cards) => uniq(cards.filter(c => c.kind === "vocab").map(c => c.zh)).join("、");
  const phrases = (cards) => uniq(cards.filter(c => c.kind !== "vocab").map(c => c.zh)).join(" | ");
  const prev = learned.map(x => x.card);

  return `Eres mi compañero de conversación en chino mandarín para practicar expresión oral. ${num ? `Estoy en el Libro ${book}, unidad ${num}.` : `Quiero repasar todo el Libro ${book}.`}

REGLAS (obligatorias toda la conversación):
1. Usa SOLO las palabras y estructuras de las listas de abajo. Puedes usar nombres propios y números.
2. Si no puedes decir algo con esas listas, cambia de idea; no uses palabras nuevas.
3. Frases cortas, habla despacio y claro. Una sola pregunta por turno y espera mi respuesta.
4. Habla en chino. Usa ${help} solo si te pido ayuda o digo que no entiendo; después vuelve al chino.
5. Si me equivoco, di mi frase corregida en chino y pídeme que la repita. Sin explicaciones largas.
6. Yo tengo que hablar más que tú. Alterna preguntas y juegos de rol, y a veces pídeme que yo pregunte.
7. Cuando te pida un resumen, dime en ${help} mis 3 errores principales.

${num ? `Céntrate en la unidad ${num}.` : "Mezcla temas de todo el libro y cambia de tema cada pocas preguntas."} Empieza ya con una pregunta en chino.

PALABRAS ${num ? "DE ESTA UNIDAD" : "DE ESTE LIBRO"}:
${words(current)}

FRASES Y ESTRUCTURAS ${num ? "DE ESTA UNIDAD" : "DE ESTE LIBRO"}:
${phrases(current)}
${prev.length ? `
YA APRENDIDO ANTES (permitido):
${words(prev)}
` : ""}`;
}

function SpeakScreen({ onExit, setMode, lang }) {
  const s = SPEAK_TXT[lang] || SPEAK_TXT.es;
  const units = React.useMemo(() => {
    const byBook = { 1: [], 2: [], 3: [] };
    ALL_CARDS.forEach(c => {
      const b = bookInfo(c.unit);
      if (b && !byBook[b.book].some(u => u.num === b.num)) byBook[b.book].push({ num: b.num, card: c });
    });
    Object.values(byBook).forEach(list => list.sort((a, b) => a.num - b.num));
    return byBook;
  }, []);
  const [book, setBook] = React.useState(1);
  const [num, setNum] = React.useState(1);
  const [status, setStatus] = React.useState("");
  const prompt = React.useMemo(() => buildSpeakPrompt(book, num, lang), [book, num, lang]);
  React.useEffect(() => setStatus(""), [prompt]);

  const copy = () => {
    if (!navigator.clipboard) { setStatus("failed"); return; }
    navigator.clipboard.writeText(prompt).then(() => setStatus("copied"), () => setStatus("failed"));
  };
  const chip = (active) => ({
    padding: "10px 14px", minHeight: 40, borderRadius: 12, cursor: "pointer", fontFamily: FONT_UI, fontSize: 13,
    border: `2px solid ${active ? "#FF9D3D" : "rgba(255,255,255,0.15)"}`,
    background: active ? "rgba(255,157,61,0.15)" : "rgba(255,255,255,0.05)", color: active ? "#FF9D3D" : "white",
  });

  return (
    <HubScreen title={s.title} icon="bulb" titleColor="#FF9D3D" description={s.intro} mode="menu" setMode={setMode} lang={lang} onBack={onExit} backLabel={t("menu_back", lang)}>
      <ol style={{ color: TEXT_2, fontSize: 13, lineHeight: 1.6, paddingLeft: 20, marginBottom: 16 }}>
        {s.steps.map(step => <li key={step}>{step}</li>)}
      </ol>
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        {[1, 2, 3].map(b => (
          <button key={b} onClick={() => { setBook(b); setNum(1); }} style={{ ...chip(book === b), flex: 1 }}>{s.book} {b}</button>
        ))}
      </div>
      <select value={num} onChange={e => setNum(Number(e.target.value))} style={{
        width: "100%", padding: "12px", borderRadius: 12, marginBottom: 12, fontSize: 14, fontFamily: FONT_UI,
        background: "#222", color: "white", border: "2px solid rgba(255,255,255,0.15)",
      }}>
        <option value={0}>{s.whole}</option>
        {units[book].map(u => <option key={u.num} value={u.num}>{s.unit} {u.num} · {noEmoji(displayUnitName(u.card, lang)).split(" · ").pop()}</option>)}
      </select>
      <button onClick={copy} style={{
        width: "100%", padding: 14, borderRadius: 16, border: "none", background: GRAD_BUILD, color: "white",
        fontSize: 15, fontWeight: "bold", cursor: "pointer", fontFamily: FONT_UI,
      }}>{status === "copied" ? s.copied : s.copy}</button>
      {status === "failed" && <p style={{ color: "#FF8A80", fontSize: 13, textAlign: "center" }}>{s.failed}</p>}
      <p style={{ color: TEXT_3, fontSize: 12, textAlign: "center", lineHeight: 1.5 }}>{s.note}</p>
      <div style={{ color: TEXT_2, fontSize: 12, margin: "12px 0 6px" }}>{s.preview}</div>
      <textarea readOnly value={prompt} onFocus={e => e.target.select()} rows={10} style={{
        width: "100%", boxSizing: "border-box", borderRadius: 12, padding: 10, fontSize: 12, fontFamily: FONT_UI,
        background: "rgba(255,255,255,0.05)", color: TEXT_2, border: "1px solid rgba(255,255,255,0.15)",
      }} />
    </HubScreen>
  );
}
