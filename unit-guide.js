// ---------- Guía de estudio por unidad (Libro 3) ----------
// Consolida el "Key Points" + "Grammar" del workbook y los diálogos del libro de texto
// en una guía navegable por secciones. Solo español por ahora.
// Los datos viven en unit-guide-data*.js (window.UNIT_GUIDES). Clave = unidad de la app
// (Libro 3, unidad N → N + 22).

// ---------- Pantalla ----------
const GUIDE_TABS = [
  { key: "resumen", label: "Resumen" },
  { key: "dialogos", label: "Diálogos" },
  { key: "gramatica", label: "Gramática" },
  { key: "vocab", label: "Vocabulario" },
  { key: "caracteres", label: "Caracteres" },
  { key: "fonetica", label: "Fonética" },
];

function GuideSpeakBtn({ text, speak }) {
  return (
    <button onClick={() => speak(text)} aria-label="Escuchar" style={{
      background: "rgba(255,255,255,0.08)", border: "none", color: TEXT_2, borderRadius: 10,
      width: 34, height: 34, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center"
    }}><Icon name="volume" size={17} /></button>
  );
}

function GuideLine({ zh, py, es, who, speak }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        {who && <div style={{ color: TEXT_3, fontSize: 11, marginBottom: 2 }}>{who}</div>}
        <div style={{ color: "white", fontSize: 19, lineHeight: 1.4 }}>{zh}</div>
        <div style={{ color: "#FFB74D", fontSize: 12.5, marginTop: 2 }}>{py}</div>
        <div style={{ color: TEXT_2, fontSize: 13, marginTop: 2 }}>{es}</div>
      </div>
      <GuideSpeakBtn text={zh.replace(/DVD/g, "D V D")} speak={speak} />
    </div>
  );
}

const guideCard = { background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "14px 16px", marginBottom: 12 };
const guideH = { color: "#FF9D3D", fontSize: 14, fontWeight: "bold", margin: "0 0 8px 0" };

// Unidad y pestaña abiertas: se conservan al salir a practicar y volver.
let GUIDE_VIEW = { unit: null, tab: "resumen" };

function GuideScreen({ onExit, onPractice, speak, setMode, lang }) {
  const [unit, setUnit] = React.useState(GUIDE_VIEW.unit);
  const [tab, setTab] = React.useState(GUIDE_VIEW.tab);
  GUIDE_VIEW = { unit, tab };
  useBackLayer(unit != null, () => setUnit(null));
  const guides = window.UNIT_GUIDES || {};
  const g = unit != null ? guides[unit] : null;

  const unitCards = React.useMemo(() => unit == null ? [] : ALL_CARDS.filter(c => c.unit === unit), [unit]);
  const vocabByZh = (zh) => unitCards.find(c => c.kind === "vocab" && c.zh === zh);

  let body = null;
  if (!g) {
    body = (
      <div>
        <p style={{ color: TEXT_2, fontSize: 13, textAlign: "center", marginBottom: 16, lineHeight: 1.5 }}>
          Guía de estudio por unidad: resumen, diálogos, gramática, vocabulario y caracteres. Libro 3.
        </p>
        {Object.keys(guides).map(Number).sort((a, b) => a - b).map(u => {
          const gg = guides[u]; const uc = UNIT_COLORS[u] || UNIT_COLORS[1];
          return (
            <button key={u} onClick={() => { setUnit(Number(u)); setTab("resumen"); }} style={{
              width: "100%", textAlign: "left", padding: "14px 16px", borderRadius: 16, marginBottom: 10, cursor: "pointer",
              border: `2px solid ${uc.accent}66`, background: "rgba(255,255,255,0.05)", fontFamily: FONT_UI
            }}>
              <div style={{ color: uc.light, fontSize: 12, fontWeight: "bold" }}>Libro 3 · Unidad {gg.num}</div>
              <div style={{ color: "white", fontSize: 20, marginTop: 2 }}>{gg.zh}</div>
              <div style={{ color: TEXT_2, fontSize: 13 }}>{gg.es}</div>
            </button>
          );
        })}
        <p style={{ color: TEXT_3, fontSize: 12, textAlign: "center" }}>Más unidades próximamente.</p>
      </div>
    );
  } else {
    const speakAll = (lines) => speak(lines.map(l => l.zh).join(" "));
    let content = null;
    if (tab === "resumen") {
      content = (
        <div>
          <div style={guideCard}>
            <h3 style={guideH}>Tema</h3>
            <div style={{ color: "white", fontSize: 14, lineHeight: 1.5 }}>{g.subject}</div>
            <h3 style={{ ...guideH, marginTop: 12 }}>Objetivo</h3>
            <div style={{ color: "white", fontSize: 14, lineHeight: 1.5 }}>{g.goals}</div>
          </div>
          <div style={guideCard}>
            <h3 style={guideH}>Puntos de gramática</h3>
            {g.grammar.slice(0, 3).map((x, i) => (
              <div key={i} style={{ color: "white", fontSize: 14, padding: "4px 0" }}>• {x.title.replace(/^\d · /, "")} <span style={{ color: TEXT_3 }}>— {x.formula}</span></div>
            ))}
          </div>
          <div style={guideCard}>
            <h3 style={guideH}>Frases clave</h3>
            {g.focal.map((f, i) => (
              <div key={i} style={{ marginBottom: 6 }}>
                <div style={{ color: TEXT_3, fontSize: 12, marginTop: 6 }}>{f.fn}</div>
                {f.items.map((it, j) => <GuideLine key={j} {...it} speak={speak} />)}
              </div>
            ))}
          </div>
          <div style={guideCard}>
            <h3 style={guideH}>Para el examen</h3>
            {g.examTips.map((t, i) => <div key={i} style={{ color: "white", fontSize: 13.5, lineHeight: 1.5, padding: "4px 0" }}>✔ {t}</div>)}
          </div>
        </div>
      );
    } else if (tab === "dialogos" && !g.dialogues) {
      const phrases = unitCards.filter(c => c.kind !== "vocab" && c.kind !== "pattern" && !/[()（）=+—]|\bvs\b|……/.test(c.zh));
      content = (
        <div style={guideCard}>
          <h3 style={guideH}>Frases de la unidad</h3>
          {phrases.map(c => <GuideLine key={c.id} zh={c.zh} py={c.py} es={c.es} speak={speak} />)}
        </div>
      );
    } else if (tab === "dialogos") {
      content = g.dialogues.map((d, i) => (
        <div key={i} style={guideCard}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <h3 style={{ ...guideH, flex: 1, margin: 0 }}>{d.title}</h3>
            <GuideSpeakBtn text={d.lines.map(l => l.zh).join(" ")} speak={speak} />
          </div>
          {d.lines.map((l, j) => <GuideLine key={j} {...l} speak={speak} />)}
        </div>
      ));
    } else if (tab === "gramatica") {
      content = g.grammar.map((x, i) => (
        <div key={i} style={guideCard}>
          <h3 style={{ ...guideH, fontSize: 15 }}>{x.title}</h3>
          <div style={{ color: "white", background: "rgba(255,157,61,0.12)", borderRadius: 10, padding: "8px 12px", fontSize: 14, marginBottom: 8 }}>{x.formula}</div>
          <div style={{ color: TEXT_2, fontSize: 13.5, lineHeight: 1.55, marginBottom: 6 }}>{x.explain}</div>
          {x.qa && (
            <div style={{ color: TEXT_2, fontSize: 13, lineHeight: 1.5, margin: "8px 0" }}>
              <div><b style={{ color: "white" }}>Pregunta:</b> {x.qa.q}</div>
              <div><b style={{ color: "white" }}>Respuesta:</b> {x.qa.a}</div>
              <div style={{ color: "#FFB74D" }}>{x.qa.ex}</div>
            </div>
          )}
          {x.examples.map((it, j) => <GuideLine key={j} {...it} speak={speak} />)}
          {x.notes && x.notes.map((n, j) => <div key={j} style={{ color: TEXT_2, fontSize: 13, lineHeight: 1.5, padding: "6px 0 0" }}>💡 {n}</div>)}
          {x.patternId && (
            <button onClick={() => onPractice("pattern", x.patternId)} style={{
              marginTop: 10, background: "none", border: "1px solid rgba(255,157,61,0.5)", color: "#FF9D3D",
              borderRadius: 10, padding: "8px 12px", fontSize: 13, cursor: "pointer", fontFamily: FONT_UI
            }}>Ver tarjeta de patrón</button>
          )}
        </div>
      ));
    } else if (tab === "vocab") {
      const grouped = new Set(g.vocabGroups.flatMap(x => x.words));
      const extra = unitCards.filter(c => c.kind === "vocab" && !grouped.has(c.zh)).map(c => c.zh);
      const groups = extra.length ? [...g.vocabGroups, { name: "Otras palabras", words: extra }] : g.vocabGroups;
      content = groups.map((grp, i) => (
        <div key={i} style={guideCard}>
          <h3 style={guideH}>{grp.name}</h3>
          {grp.words.map(w => {
            const c = vocabByZh(w);
            return c ? (
              <div key={w} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ flex: 1 }}>
                  <span style={{ color: "white", fontSize: 20 }}>{c.zh}</span>{" "}
                  <span style={{ color: "#FFB74D", fontSize: 13 }}>{c.py}</span>
                  <div style={{ color: TEXT_2, fontSize: 13 }}>{c.es}</div>
                  <div style={{ color: TEXT_3, fontSize: 12 }}>{c.exZh} · {c.exEs}</div>
                </div>
                <GuideSpeakBtn text={c.zh === "DVD" ? "D V D" : c.zh} speak={speak} />
              </div>
            ) : null;
          })}
        </div>
      ));
    } else if (tab === "caracteres") {
      content = (
        <div>
          <div style={guideCard}>
            <h3 style={guideH}>Caracteres nuevos</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {g.chars.map(ch => (
                <div key={ch.c} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: "10px 12px" }}>
                  <div style={{ color: "white", fontSize: 30, lineHeight: 1 }}>{ch.c}</div>
                  <div style={{ color: TEXT_2, fontSize: 12, marginTop: 4 }}>{ch.m}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={guideCard}>
            <h3 style={guideH}>Radicales de la unidad</h3>
            {g.radicals.map(r => (
              <div key={r.r} style={{ display: "flex", gap: 12, alignItems: "center", padding: "6px 0" }}>
                <span style={{ color: "white", fontSize: 30, width: 40, textAlign: "center" }}>{r.r}</span>
                <div><div style={{ color: "white", fontSize: 13.5 }}>{r.name}</div><div style={{ color: TEXT_2, fontSize: 13 }}>{r.ex}</div></div>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (tab === "fonetica") {
      content = (
        <div style={guideCard}>
          <h3 style={guideH}>Fonética</h3>
          {g.phonetics.map((p, i) => <div key={i} style={{ color: "white", fontSize: 14, lineHeight: 1.55, padding: "6px 0" }}>• {p}</div>)}
        </div>
      );
    }

    body = (
      <div>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ color: "white", fontSize: 24 }}>{g.zh}</div>
          <div style={{ color: "#FFB74D", fontSize: 13 }}>{g.py}</div>
          <div style={{ color: TEXT_2, fontSize: 13 }}>{g.es}</div>
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 14, paddingBottom: 4 }}>
          {GUIDE_TABS.map(tb => (tb.key === "dialogos" && !g.dialogues ? { ...tb, label: "Frases" } : tb)).map(tb => (
            <button key={tb.key} onClick={() => setTab(tb.key)} style={{
              flexShrink: 0, padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontFamily: FONT_UI, fontSize: 13, fontWeight: "bold",
              background: tab === tb.key ? "#FF9D3D" : "rgba(255,255,255,0.08)", color: tab === tb.key ? "#1a1a1a" : TEXT_2
            }}>{tb.label}</button>
          ))}
        </div>
        {content}
        <div style={{ ...guideCard, marginTop: 8 }}>
          <h3 style={guideH}>Practicar esta unidad</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["study", "Tarjetas"], ["patterns", "Patrones"], ["exam", "Examen"]].map(([k, l]) => (
              <button key={k} onClick={() => onPractice(k, unit)} style={{
                padding: "11px 8px", borderRadius: 12, border: "none", background: "rgba(255,255,255,0.1)", color: "white",
                fontSize: 13, fontWeight: "bold", cursor: "pointer", fontFamily: FONT_UI
              }}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: SCREEN_BG, display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 16px", paddingBottom: "calc(20px + 76px + env(safe-area-inset-bottom))", fontFamily: FONT_UI }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
          <button onClick={() => (g ? setUnit(null) : onExit())} style={{ color: TEXT_2, background: "none", border: "none", cursor: "pointer", fontSize: 14, fontFamily: FONT_UI, padding: "8px 4px", flex: 1, textAlign: "left" }}>← {g ? "Unidades" : "Volver"}</button>
          <span style={{ color: "#FF9D3D", fontSize: 16, fontWeight: "bold" }}><Lbl icon="bulb" size={19}>Guía de estudio</Lbl></span>
          <span style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}><SettingsGearButton setMode={setMode} /></span>
        </div>
        {body}
      </div>
      <TabBar activeMode="guide" setMode={setMode} lang={lang} />
    </div>
  );
}
