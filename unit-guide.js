// ---------- Guía de estudio por unidad (Libro 3) ----------
// Consolida el "Key Points" + "Grammar" del workbook y los diálogos del libro de texto
// en una guía navegable por secciones. Solo español por ahora.
// Clave = número de unidad dentro de la app (Libro 3, unidad N → N + 22).

window.UNIT_GUIDES = {
  32: {
    num: 10,
    zh: "你以前来过北京吗",
    py: "Nǐ yǐqián láiguo Běijīng ma",
    es: "¿Has estado antes en Beijing?",
    subject: "Hablar de una acción o evento del pasado.",
    goals: "Contar lo que has vivido (o no) y narrar brevemente algo que te marcó.",
    focal: [
      { fn: "Preguntar por una experiencia", items: [
        { zh: "你以前吃过烤鸭吗？", py: "Nǐ yǐqián chīguo kǎoyā ma?", es: "¿Has comido pato laqueado alguna vez?" },
        { zh: "你以前来过北京吗？", py: "Nǐ yǐqián láiguo Běijīng ma?", es: "¿Has estado antes en Beijing?" },
      ] },
      { fn: "Decir que algo nunca ha ocurrido", items: [
        { zh: "她从来没去过英国。", py: "Tā cónglái méi qùguo Yīngguó.", es: "Ella nunca ha ido a Inglaterra." },
      ] },
      { fn: "Decir qué oficio se ha desempeñado", items: [
        { zh: "她当过护士。", py: "Tā dāngguo hùshi.", es: "Ella fue enfermera." },
      ] },
    ],
    dialogues: [
      { title: "Lección 1 · En un restaurante de pato laqueado", lines: [
        { who: "山口", zh: "北京烤鸭真好吃。", py: "Běijīng kǎoyā zhēn hǎochī.", es: "El pato laqueado de Beijing está riquísimo." },
        { who: "金太成", zh: "你以前吃过烤鸭吗？", py: "Nǐ yǐqián chīguo kǎoyā ma?", es: "¿Has comido pato laqueado antes?" },
        { who: "山口", zh: "吃过，我爸爸带我来过北京。", py: "Chīguo, wǒ bàba dài wǒ láiguo Běijīng.", es: "Sí, mi papá me trajo a Beijing una vez." },
        { who: "金太成", zh: "中国有很多好吃的菜。", py: "Zhōngguó yǒu hěn duō hǎochī de cài.", es: "En China hay muchos platos ricos." },
        { who: "山口", zh: "你吃过什么好吃的菜？", py: "Nǐ chīguo shénme hǎochī de cài?", es: "¿Qué platos ricos has comido?" },
        { who: "金太成", zh: "很多，我吃过广东的海鲜、云南的米线、四川的小吃。", py: "Hěn duō, wǒ chīguo Guǎngdōng de hǎixiān, Yúnnán de mǐxiàn, Sìchuān de xiǎochī.", es: "Muchos: he comido los mariscos de Guangdong, los fideos de arroz de Yunnan y los snacks de Sichuan." },
        { who: "山口", zh: "你去过那么多地方？", py: "Nǐ qùguo nàme duō dìfang?", es: "¿Has estado en tantos lugares?" },
        { who: "金太成", zh: "对，我经常出差。", py: "Duì, wǒ jīngcháng chūchāi.", es: "Sí, viajo con frecuencia por trabajo." },
        { who: "山口", zh: "你以前来过北京吗？", py: "Nǐ yǐqián láiguo Běijīng ma?", es: "¿Habías venido antes a Beijing?" },
        { who: "金太成", zh: "没来过。", py: "Méi láiguo.", es: "No, nunca." },
      ] },
      { title: "Lección 2 · En un taxi: hablando de películas", lines: [
        { who: "张圆圆", zh: "你觉得刚才的电影怎么样？", py: "Nǐ juéde gāngcái de diànyǐng zěnmeyàng?", es: "¿Qué te pareció la película de hace un rato?" },
        { who: "麦克", zh: "不错。", py: "Bú cuò.", es: "Nada mal." },
        { who: "张圆圆", zh: "你以前看过中国电影吗？", py: "Nǐ yǐqián kànguo Zhōngguó diànyǐng ma?", es: "¿Has visto películas chinas antes?" },
        { who: "麦克", zh: "看过一些，但是都是DVD。", py: "Kànguo yìxiē, dànshì dōu shì DVD.", es: "He visto algunas, pero todas en DVD." },
        { who: "张圆圆", zh: "你都看过什么电影？", py: "Nǐ dōu kànguo shénme diànyǐng?", es: "¿Qué películas has visto?" },
        { who: "麦克", zh: "名字我忘了，很多都是武打片。", py: "Míngzi wǒ wàng le, hěn duō dōu shì wǔdǎpiàn.", es: "Olvidé los nombres; muchas eran películas de kung-fu." },
        { who: "张圆圆", zh: "我不太喜欢看武打片，我喜欢看爱情片。", py: "Wǒ bú tài xǐhuan kàn wǔdǎpiàn, wǒ xǐhuan kàn àiqíngpiàn.", es: "A mí no me gustan mucho las de kung-fu; me gustan las románticas." },
        { who: "麦克", zh: "下次我请你看吧。", py: "Xià cì wǒ qǐng nǐ kàn ba.", es: "La próxima vez te invito a ver una." },
      ] },
      { title: "Lección 3 · En la sala: la abuela de Mary", lines: [
        { who: "菲雅", zh: "玛丽，你见过外婆吗？", py: "Mǎlì, nǐ jiànguo wàipó ma?", es: "Mary, ¿has conocido a tu abuela materna?" },
        { who: "玛丽", zh: "没见过。她从来没去过英国。", py: "Méi jiànguo. Tā cónglái méi qùguo Yīngguó.", es: "No. Ella nunca ha ido a Inglaterra." },
        { who: "菲雅", zh: "你外婆以前做什么？", py: "Nǐ wàipó yǐqián zuò shénme?", es: "¿A qué se dedicaba tu abuela antes?" },
        { who: "玛丽", zh: "她当过护士。", py: "Tā dāngguo hùshi.", es: "Fue enfermera." },
        { who: "菲雅", zh: "你外公呢？", py: "Nǐ wàigōng ne?", es: "¿Y tu abuelo?" },
        { who: "玛丽", zh: "他当时是一名记者。", py: "Tā dāngshí shì yì míng jìzhě.", es: "En aquel entonces era periodista." },
        { who: "菲雅", zh: "他采访过你外婆？", py: "Tā cǎifǎng guo nǐ wàipó?", es: "¿Él entrevistó a tu abuela?" },
        { who: "玛丽", zh: "没有。我外公有一次采访时受了伤。", py: "Méiyǒu. Wǒ wàigōng yǒu yí cì cǎifǎng shí shòule shāng.", es: "No. Una vez mi abuelo resultó herido durante una entrevista." },
        { who: "菲雅", zh: "啊！你外婆照顾过你外公？", py: "À! Nǐ wàipó zhàogù guo nǐ wàigōng?", es: "¡Ah! ¿Tu abuela cuidó de tu abuelo?" },
        { who: "玛丽", zh: "对。他们后来相爱了。", py: "Duì. Tāmen hòulái xiāng'ài le.", es: "Sí. Después se enamoraron." },
      ] },
    ],
    grammar: [
      {
        title: "1 · Verbo + 过 (experiencia)",
        formula: "Sujeto + Verbo + 过 + Objeto",
        explain: "过 (guo, tono neutro) va justo después del verbo y dice que el sujeto ha vivido esa experiencia al menos una vez en el pasado. No dice cuándo ocurrió.",
        examples: [
          { zh: "我见过他的女朋友。", py: "Wǒ jiànguo tā de nǚpéngyou.", es: "He conocido a su novia." },
          { zh: "我去过那家饭馆儿。", py: "Wǒ qùguo nà jiā fànguǎnr.", es: "He ido a ese restaurante." },
        ],
        qa: { q: "Verbo + 过 + objeto + 吗？", a: "Sí: Verbo + 过.  No: 没(有) + Verbo + 过.", ex: "你以前吃过烤鸭吗？ → 吃过。/ 没吃过。" },
        notes: [
          "过 va pegado al verbo y antes del objeto: 去过北京 (no 去北京过).",
          "Para un hecho concreto con fecha dicha usa 了 o 是…的 (我昨天去了北京), no 过.",
          "En preguntas es muy común 以前 (antes): 你以前来过北京吗？",
        ],
        patternId: 1408,
      },
      {
        title: "2 · 没 + Verbo + 过 (nunca)",
        formula: "Sujeto + (从来) + 没(有) + Verbo + 过 + Objeto",
        explain: "Para negar una experiencia se usa 没(有), nunca 不, y 过 se mantiene. 从来 (cónglái) antes de 没 refuerza el sentido de «nunca, jamás».",
        examples: [
          { zh: "弟弟从来没去过上海。", py: "Dìdi cónglái méi qùguo Shànghǎi.", es: "Mi hermano menor nunca ha ido a Shanghái." },
          { zh: "我没寄过特快专递。", py: "Wǒ méi jìguo tèkuài zhuāndì.", es: "Nunca he enviado un paquete exprés." },
          { zh: "她从来没去过英国。", py: "Tā cónglái méi qùguo Yīngguó.", es: "Ella nunca ha ido a Inglaterra." },
        ],
        notes: [
          "✗ 我不去过上海 → ✓ 我没去过上海.",
          "Respuesta corta negativa: 没来过 / 没见过 (repite el verbo + 过).",
          "Ejercicio típico: pasar de afirmativa a negativa y viceversa: 我写过毛笔字 ⇄ 我没写过毛笔字. Con 已经 («ya») la negativa usa 还没: 我已经告诉过他了 ⇄ 我还没告诉过他.",
        ],
        patternId: 1409,
      },
      {
        title: "3 · Verbo + 过 + cantidad (cuántas veces)",
        formula: "Sujeto + Verbo + 过 + Número + Clasificador (+ Objeto)",
        explain: "Para decir cuántas veces se ha hecho algo, la cantidad va después de 过. Con un objeto-sustantivo la cantidad va antes del sustantivo; con un pronombre como objeto, el pronombre va antes de la cantidad.",
        examples: [
          { zh: "我去过两次古玩城。", py: "Wǒ qùguo liǎng cì Gǔwán Chéng.", es: "He ido dos veces a la Ciudad de las Antigüedades." },
          { zh: "来中国以后，我给他寄过两封信。", py: "Lái Zhōngguó yǐhòu, wǒ gěi tā jìguo liǎng fēng xìn.", es: "Desde que vine a China le he enviado dos cartas." },
          { zh: "我见过他两次。", py: "Wǒ jiànguo tā liǎng cì.", es: "Lo he visto dos veces." },
        ],
        notes: [
          "Clasificadores de la unidad: 次 (veces), 封 (cartas), 个 (llamadas: 打过一个电话).",
          "「两」 y no 二 delante de clasificador: 两次, 两封.",
        ],
        patternId: 1410,
      },
      {
        title: "4 · Oficios y otras estructuras de la unidad",
        formula: "当过 + oficio  ·  那么 + 多  ·  有一次……时",
        explain: "Frases focales de la lección 3 y otras que aparecen en los diálogos.",
        examples: [
          { zh: "她当过护士。", py: "Tā dāngguo hùshi.", es: "Ella fue enfermera. (当 = ejercer de)" },
          { zh: "你去过那么多地方？", py: "Nǐ qùguo nàme duō dìfang?", es: "¿Has estado en tantos lugares? (那么 = tan)" },
          { zh: "我外公有一次采访时受了伤。", py: "Wǒ wàigōng yǒu yí cì cǎifǎng shí shòule shāng.", es: "Una vez, mi abuelo se hirió durante una entrevista. (……时 = cuando…)" },
        ],
        notes: [
          "Palabras de tiempo: 以前 (antes), 当时 (en aquel momento), 后来 (después, solo para el pasado; 以后 también puede ser futuro).",
        ],
      },
    ],
    vocabGroups: [
      { name: "Comida y regiones", words: ["海鲜", "米线", "小吃", "广东", "云南", "四川"] },
      { name: "Cine", words: ["DVD", "武打片", "爱情片"] },
      { name: "Tiempo", words: ["从来", "当时", "后来"] },
      { name: "Acciones y relaciones", words: ["出差", "忘", "采访", "受伤", "照顾", "相爱"] },
      { name: "Otras", words: ["那么"] },
    ],
    chars: [
      { c: "海", m: "mar (radical 氵 agua)" },
      { c: "忘", m: "olvidar (心 corazón debajo)" },
      { c: "武", m: "marcial (武打片)" },
      { c: "情", m: "sentimiento (radical 忄)" },
      { c: "采", m: "recoger (采访)" },
      { c: "访", m: "visitar, entrevistar (radical 讠)" },
      { c: "受", m: "recibir, sufrir" },
      { c: "伤", m: "herida (radical 亻)" },
      { c: "顾", m: "cuidar, atender" },
      { c: "广", m: "amplio (广东)" },
      { c: "云", m: "nube (云南)" },
      { c: "川", m: "río (四川)" },
    ],
    phonetics: [
      "Repaso de finales con ü: ü, üe, üan, ün. Se pronuncian con labios redondeados (como la «u» francesa). Ejemplos: xūwù, jiéyuē, juéduàn, yuánlái, yùnshū, cānjūn.",
      "Después de j, q, x, y la ü se escribe sin puntos (ju, qu, xu, yu, juan, quan, yuan, jun), pero se pronuncia igual.",
      "不 (bù) cambia a bú delante de una sílaba de 4.º tono: bú qù, bú dòng (pero bù tīng, bù xué, bù chī).",
    ],
    radicals: [
      { r: "马", name: "mǎzìpáng (caballo)", ex: "吗 妈 码 驾 驶" },
      { r: "忄", name: "shùxīnpáng (corazón)", ex: "情 快 怕 惯 忙" },
    ],
    examTips: [
      "Fíjate en la forma del examen: completar con la palabra correcta (当时 / 后来 / 从来 / 那么 / 出差), completar diálogos y pasar de afirmativo a negativo.",
      "Negar siempre con 没, no con 不: 没去过. «Nunca» = 从来没……过.",
      "Cantidad de veces: Verbo + 过 + 两次 (+ lugar). Con pronombre: 见过他两次.",
      "Distingue las palabras de tiempo: 以前 (antes) · 当时 (en aquel momento) · 后来 (después, en una historia pasada).",
    ],
  },
};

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

function GuideScreen({ onExit, onPractice, speak, setMode, lang }) {
  const [unit, setUnit] = React.useState(null);
  const [tab, setTab] = React.useState("resumen");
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
        {Object.keys(guides).map(u => {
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
      content = g.vocabGroups.map((grp, i) => (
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
          {GUIDE_TABS.map(tb => (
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
          <button onClick={() => (g ? setUnit(null) : onExit())} style={{ color: TEXT_2, background: "none", border: "none", cursor: "pointer", fontSize: 14, fontFamily: FONT_UI, padding: "8px 4px", flex: 1, textAlign: "left" }}>← {g ? "Unidades" : "Menú"}</button>
          <span style={{ color: "#FF9D3D", fontSize: 16, fontWeight: "bold" }}><Lbl icon="bulb" size={19}>Guía de estudio</Lbl></span>
          <span style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}><SettingsGearButton setMode={setMode} /></span>
        </div>
        {body}
      </div>
      <TabBar activeMode="guide" setMode={setMode} lang={lang} />
    </div>
  );
}
