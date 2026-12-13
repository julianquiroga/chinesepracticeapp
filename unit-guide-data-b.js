// Guías de estudio — Libro 3, unidades 1–5 (unidades 23–27 en la app).
// Fuente: Key Points + Grammar del workbook. Los diálogos completos de estas unidades
// no están cargados todavía: la guía muestra las frases de la unidad (tarjetas) en su lugar.
Object.assign(window.UNIT_GUIDES, {
  23: {
    num: 1,
    zh: "今天又是阴天",
    py: "Jīntiān yòu shì yīntiān",
    es: "Hoy otra vez está nublado",
    subject: "Hablar del clima.",
    goals: "Hablar del clima en general y entender un pronóstico sencillo en radio o televisión.",
    focal: [
      { fn: "Preguntar si el plan cambió", items: [
        { zh: "你说我们还去郊游吗？", py: "Nǐ shuō wǒmen hái qù jiāoyóu ma?", es: "¿Crees que todavía vamos de excursión?" },
      ] },
      { fn: "Expresar pesar", items: [
        { zh: "可惜是阴天。", py: "Kěxī shì yīntiān.", es: "Qué lástima que esté nublado." },
      ] },
      { fn: "Describir el clima", items: [
        { zh: "下雨了。", py: "Xià yǔ le.", es: "Está lloviendo / Ya llovió." },
        { zh: "明天晴天。", py: "Míngtiān qíngtiān.", es: "Mañana estará despejado." },
        { zh: "这几天天气不好，常常刮风。", py: "Zhè jǐ tiān tiānqì bù hǎo, chángcháng guāfēng.", es: "Estos días el tiempo está malo y hay mucho viento." },
      ] },
      { fn: "Pronóstico del tiempo", items: [
        { zh: "明天白天，晴转阴，中午有阵雨，北风3到4级，最高气温19度。", py: "Míngtiān báitiān, qíng zhuǎn yīn, zhōngwǔ yǒu zhènyǔ, běifēng sān dào sì jí, zuì gāo qìwēn shíjiǔ dù.", es: "Mañana de día, de despejado a nublado, chubascos al mediodía, viento norte de fuerza 3 a 4, máxima de 19 grados." },
      ] },
    ],
    grammar: [
      {
        title: "1 · 又 y 再 (repetir una acción)",
        formula: "又 + Verbo + 了 (ya se repitió)  ·  再 + Verbo (se repetirá)",
        explain: "Los dos significan «otra vez». 又 se usa cuando la repetición ya ocurrió (casi siempre con 了). 再 se usa para una repetición futura, un plan o una petición.",
        examples: [
          { zh: "昨天我们又去爬山了。", py: "Zuótiān wǒmen yòu qù páshān le.", es: "Ayer volvimos a subir la montaña." },
          { zh: "我下班以后再给你打电话吧。", py: "Wǒ xiàbān yǐhòu zài gěi nǐ dǎ diànhuà ba.", es: "Te llamo después de salir del trabajo." },
          { zh: "星期一下雨了，星期二又下雨了。", py: "Xīngqīyī xià yǔ le, xīngqī'èr yòu xià yǔ le.", es: "El lunes llovió y el martes volvió a llover." },
        ],
        notes: [
          "✗ 欢迎你下次又来！ → ✓ 欢迎你下次再来！ (la próxima vez = futuro → 再).",
          "Ejercicio típico: elegir 还 / 再 / 又 para completar o corregir oraciones.",
        ],
      },
      {
        title: "2 · 会 (posibilidad / predicción)",
        formula: "Sujeto + 会 + Verbo (+ 吗？)",
        explain: "会 también expresa que algo es probable o que va a ocurrir, según el que habla. La negación es 不会.",
        examples: [
          { zh: "都8点了，你说小王还会来吗？", py: "Dōu bā diǎn le, nǐ shuō Xiǎo Wáng hái huì lái ma?", es: "Ya son las 8; ¿crees que Xiao Wang todavía vendrá?" },
          { zh: "你觉得圆圆会喜欢这个礼物吗？", py: "Nǐ juéde Yuányuan huì xǐhuan zhège lǐwù ma?", es: "¿Crees que a Yuanyuan le gustará este regalo?" },
          { zh: "天气预报说明天会下雨。", py: "Tiānqì yùbào shuō míngtiān huì xià yǔ.", es: "El pronóstico dice que mañana lloverá." },
        ],
        notes: ["Para predicciones del clima: 明天会下雨 / 明天不会下雨。"],
      },
      {
        title: "3 · 还 («todavía, aún»)",
        formula: "Sujeto + 还 + Verbo",
        explain: "还 indica que una situación continúa («todavía») o que algo se mantiene sin cambio. Va antes del verbo.",
        examples: [
          { zh: "他还住在阳光小区。", py: "Tā hái zhù zài Yángguāng Xiǎoqū.", es: "Él todavía vive en la urbanización Yangguang." },
          { zh: "你还想和我们一起去郊游吗？", py: "Nǐ hái xiǎng hé wǒmen yìqǐ qù jiāoyóu ma?", es: "¿Todavía quieres ir de excursión con nosotros?" },
        ],
        notes: ["«Todavía no» = 还没(有) + Verbo.", "Colocación: 还 va justo antes del verbo (o del 会/想 que lo acompaña)."],
      },
    ],
    vocabGroups: [
      { name: "Clima", words: ["阴天", "天气", "天气预报", "下雨", "大雨", "小雨", "阵雨", "风", "刮风", "北风", "晴天", "晴", "阴", "彩虹", "气温", "度", "级", "转"] },
      { name: "Momentos del día", words: ["白天", "中午", "夜间"] },
      { name: "Actividades y lugares", words: ["爬山", "野餐", "植物园", "风景", "空气", "新鲜", "美"] },
      { name: "Palabras funcionales", words: ["会", "为什么", "可惜", "了", "停"] },
    ],
    chars: [
      { c: "阴", m: "nublado (radical 阝)" }, { c: "预", m: "de antemano (radical 页)" }, { c: "雨", m: "lluvia" },
      { c: "为", m: "por, para (为什么)" }, { c: "把", m: "clasificador de objetos con mango (radical 扌)" }, { c: "伞", m: "paraguas" },
      { c: "风", m: "viento" }, { c: "景", m: "paisaje" }, { c: "新", m: "nuevo" }, { c: "鲜", m: "fresco" },
      { c: "惜", m: "lamentar (可惜)" }, { c: "爬", m: "trepar, escalar" }, { c: "停", m: "parar, detenerse" },
      { c: "野", m: "campo, silvestre" }, { c: "餐", m: "comida" }, { c: "彩", m: "color" }, { c: "虹", m: "arcoíris" },
      { c: "植", m: "plantar" }, { c: "物", m: "cosa, ser" }, { c: "园", m: "jardín, parque" }, { c: "刮", m: "soplar, raspar" },
      { c: "晴", m: "despejado" }, { c: "阵", m: "ráfaga, chubasco" }, { c: "级", m: "grado, nivel" },
      { c: "温", m: "tibio, temperatura" }, { c: "度", m: "grado" }, { c: "夜", m: "noche" },
    ],
    phonetics: [
      "Repaso de finales: a, o, uo, ao. Practica: málà, dǎbā, luóbo, bàoguǒ.",
      "Lee en voz alta las palabras del ejercicio de pronunciación del workbook, atento a los tonos.",
    ],
    radicals: [
      { r: "页", name: "yèzìpáng (cabeza)", ex: "项 颜 烦 预" },
      { r: "阝", name: "zuǒ'ěrdāo (a la izquierda del carácter)", ex: "阴 阵" },
    ],
    examTips: [
      "Distingue 又 (ya se repitió) de 再 (se repetirá) y 还 (todavía).",
      "Pronósticos: aprende 晴转阴, 阵雨, 北风……级, 最高气温……度.",
      "Los ejercicios piden elegir la palabra correcta (还 / 再 / 又 / 会) y ordenar palabras en la oración.",
    ],
  },

  24: {
    num: 2,
    zh: "他正在上网呢",
    py: "Tā zhèngzài shàngwǎng ne",
    es: "Él está conectado a internet",
    subject: "Hablar de una acción en curso.",
    goals: "Describir lo que alguien está haciendo en este momento.",
    focal: [
      { fn: "Decir lo que estás haciendo", items: [
        { zh: "我正在练习。", py: "Wǒ zhèngzài liànxí.", es: "Estoy practicando." },
        { zh: "他正在上网呢。", py: "Tā zhèngzài shàngwǎng ne.", es: "Él está conectado a internet." },
      ] },
      { fn: "Pedir que no molesten a alguien", items: [
        { zh: "别打扰他了。", py: "Bié dǎrǎo tā le.", es: "No lo molestes." },
      ] },
      { fn: "Algo que se hace desde hace tiempo", items: [
        { zh: "我一直在找。", py: "Wǒ yìzhí zài zhǎo.", es: "Llevo todo este tiempo buscando." },
      ] },
      { fn: "Algo que aún no se ha hecho", items: [
        { zh: "(我)还没去呢。", py: "(Wǒ) hái méi qù ne.", es: "Todavía no he ido." },
      ] },
    ],
    grammar: [
      {
        title: "1 · 正在 + Verbo + (呢)",
        formula: "Sujeto + 正在 + Verbo (+ Objeto) + (呢)",
        explain: "正在 marca que la acción ocurre justo en este momento. 呢 al final es opcional y le da un tono de «estar ocupado en ello».",
        examples: [
          { zh: "妈妈正在做饭。", py: "Māma zhèngzài zuòfàn.", es: "Mamá está cocinando." },
          { zh: "她正在打电话呢。", py: "Tā zhèngzài dǎ diànhuà ne.", es: "Ella está hablando por teléfono." },
        ],
      },
      {
        title: "2 · 在 + Verbo + (呢)",
        formula: "Sujeto + 在 + Verbo (+ Objeto) + (呢)",
        explain: "Igual que 正在 pero más corto y muy común. Sirve también para preguntar: 你在做什么呢？",
        examples: [
          { zh: "你在做什么呢？", py: "Nǐ zài zuò shénme ne?", es: "¿Qué estás haciendo?" },
          { zh: "快去吧，经理在等你呢。", py: "Kuài qù ba, jīnglǐ zài děng nǐ ne.", es: "Ve rápido, el gerente te está esperando." },
        ],
        notes: ["正在 enfatiza «justo ahora»; 在 es la forma neutra."],
      },
      {
        title: "3 · Verbo + 呢 (sin 在)",
        formula: "Sujeto + Verbo + Objeto + 呢",
        explain: "Solo con 呢 al final también se expresa una acción en curso. Además, «你呢？» devuelve la pregunta («¿y tú?»).",
        examples: [
          { zh: "我看电视呢。", py: "Wǒ kàn diànshì ne.", es: "Estoy viendo la tele." },
          { zh: "我们聊天儿呢。", py: "Wǒmen liáotiānr ne.", es: "Estamos charlando." },
          { zh: "你呢？", py: "Nǐ ne?", es: "¿Y tú?" },
        ],
      },
      {
        title: "4 · 还没 + Verbo + 呢 (todavía no)",
        formula: "Sujeto + 还没 + Verbo + 呢",
        explain: "Dice que algo que se espera todavía no ha ocurrido.",
        examples: [
          { zh: "他还没下班呢。", py: "Tā hái méi xiàbān ne.", es: "Él todavía no ha salido del trabajo." },
          { zh: "我还没吃饭呢。", py: "Wǒ hái méi chī fàn ne.", es: "Todavía no he comido." },
        ],
        notes: [
          "También: 用 + instrumento + Verbo → 用两只手写毛笔字 (escribir caligrafía con las dos manos).",
          "一直 + 在 + Verbo = hacer algo continuamente: 我一直在学习汉语。",
        ],
      },
    ],
    vocabGroups: [
      { name: "Verbos y acciones", words: ["正在", "用", "练习", "倒", "打扰", "聊天"] },
      { name: "Cosas y personas", words: ["手", "毛笔字", "杯", "自己", "姨妈", "岁数", "资料", "演出"] },
      { name: "Otras", words: ["容易", "呀"] },
    ],
    chars: [
      { c: "两", m: "dos (delante de clasificador)" }, { c: "手", m: "mano" }, { c: "毛", m: "pelo; pincel (毛笔)" },
      { c: "笔", m: "pincel, bolígrafo" }, { c: "演", m: "actuar" }, { c: "正", m: "justo, recto" },
      { c: "容", m: "contener (容易)" }, { c: "易", m: "fácil" }, { c: "倒", m: "servir, verter" },
      { c: "杯", m: "vaso" }, { c: "呀", m: "partícula de exclamación" }, { c: "自", m: "uno mismo" },
      { c: "己", m: "uno mismo (自己)" }, { c: "数", m: "número, contar" }, { c: "聊", m: "charlar" }, { c: "资", m: "recursos, datos" },
    ],
    phonetics: [
      "Repaso de finales: e, ei, ai. Practica: hégé, bèipò, bái cài, hēibái.",
      "Cuidado con 手 (shǒu, mano) y 毛 (máo, pelo): se parecen pero son distintos.",
    ],
    radicals: [
      { r: "攵", name: "fǎnwénpáng (mano que golpea)", ex: "放 数" },
    ],
    examTips: [
      "Distingue 正在……呢 / 在……呢 / ……呢 y 还没……呢.",
      "Ejercicios: ordenar palabras, colocar 正在 / 在 / 呢 en la oración y completar diálogos.",
      "别 + Verbo + 了 = «no (sigas) …»: 别打扰他了。",
    ],
  },

  25: {
    num: 3,
    zh: "早上跑步是我的习惯",
    py: "Zǎoshang pǎobù shì wǒ de xíguàn",
    es: "Correr por la mañana es mi costumbre",
    subject: "Hablar de los hábitos.",
    goals: "Contar tus costumbres y tus hábitos de comida y gustos.",
    focal: [
      { fn: "Contar un hábito", items: [
        { zh: "早上跑步是我的习惯。", py: "Zǎoshang pǎobù shì wǒ de xíguàn.", es: "Correr por la mañana es mi costumbre." },
        { zh: "以前我的习惯是看电视，现在常常去散步。", py: "Yǐqián wǒ de xíguàn shì kàn diànshì, xiànzài chángcháng qù sànbù.", es: "Antes mi costumbre era ver la tele; ahora suelo salir a caminar." },
      ] },
      { fn: "Opinar sobre un hábito", items: [
        { zh: "这是个好习惯。", py: "Zhè shì ge hǎo xíguàn.", es: "Es un buen hábito." },
        { zh: "这个习惯不好。", py: "Zhège xíguàn bù hǎo.", es: "Este hábito no es bueno." },
      ] },
      { fn: "Preguntar y decir el gusto", items: [
        { zh: "你喜欢吃什么口味的菜？", py: "Nǐ xǐhuan chī shénme kǒuwèi de cài?", es: "¿Qué sabor de comida te gusta?" },
        { zh: "我喜欢吃辣一点儿的。", py: "Wǒ xǐhuan chī là yìdiǎnr de.", es: "Me gusta lo un poco picante." },
        { zh: "我喜欢吃酸甜的。", py: "Wǒ xǐhuan chī suāntián de.", es: "Me gusta lo agridulce." },
        { zh: "我爱吃清淡的。", py: "Wǒ ài chī qīngdàn de.", es: "Me gusta la comida suave." },
      ] },
    ],
    grammar: [
      {
        title: "1 · 不是……吗？ (pregunta retórica)",
        formula: "Sujeto + 不是 + … + 吗？",
        explain: "Se usa cuando crees que algo es cierto y te sorprende lo contrario, o para confirmarlo («¿acaso no…?»). El significado real es el de la oración afirmativa.",
        examples: [
          { zh: "你不是不喜欢吃辣的吗？", py: "Nǐ bú shì bù xǐhuan chī là de ma?", es: "¿Acaso no te gustaba lo picante? (creía que no)" },
          { zh: "你不是没有时间吗？", py: "Nǐ bú shì méiyǒu shíjiān ma?", es: "¿No decías que no tenías tiempo?" },
          { zh: "你不是美国人吗？", py: "Nǐ bú shì Měiguó rén ma?", es: "¿No eres estadounidense? (= creía que sí lo eras)" },
        ],
        notes: [
          "Truco de examen: 你不是去过他家吗？ significa 你去过他家 (afirmativa), no 没去过.",
          "Si dentro hay otra negación se conserva: 你不是不爱吃清淡的菜吗？ = creía que no te gustaba la comida suave.",
        ],
      },
      {
        title: "2 · 该 + Verbo + 了 («ya es hora de…»)",
        formula: "Sujeto + 该 + Verbo + 了",
        explain: "Dice que ya llegó el momento de hacer algo, o que es lo que corresponde ahora.",
        examples: [
          { zh: "我该去上课了。", py: "Wǒ gāi qù shàngkè le.", es: "Ya me toca ir a clase." },
          { zh: "9点了，我该走了。", py: "Jiǔ diǎn le, wǒ gāi zǒu le.", es: "Son las 9, ya me tengo que ir." },
          { zh: "你该去健身了。", py: "Nǐ gāi qù jiànshēn le.", es: "Ya te toca ir al gimnasio." },
        ],
        notes: ["该……了 ≈ 现在是……的时间了 (ya es la hora de…) / 应该 (deberías)."],
      },
      {
        title: "3 · Otras estructuras de la unidad",
        formula: "辣一点儿的  ·  V + 完  ·  这可不是个好习惯",
        explain: "Aparecen en los diálogos y ejercicios.",
        examples: [
          { zh: "我喜欢吃辣一点儿的。", py: "Wǒ xǐhuan chī là yìdiǎnr de.", es: "Me gusta lo que pica un poco más. (adjetivo + 一点儿 + 的)" },
          { zh: "看完电视再写作业。", py: "Kàn wán diànshì zài xiě zuòyè.", es: "Termina de ver la tele y luego haz la tarea. (V + 完 = terminar de)" },
          { zh: "这可不是个好习惯。", py: "Zhè kě bú shì ge hǎo xíguàn.", es: "Eso sí que no es un buen hábito. (可 enfatiza)" },
        ],
      },
    ],
    vocabGroups: [
      { name: "Hábitos", words: ["早上", "跑步", "习惯", "锻炼", "早饭", "散步", "一般", "该"] },
      { name: "Sabores", words: ["口味", "辣", "酸甜", "清淡", "油腻", "中国菜", "爱"] },
    ],
    chars: [
      { c: "早", m: "temprano, mañana" }, { c: "跑", m: "correr (radical 足)" }, { c: "步", m: "paso" },
      { c: "惯", m: "acostumbrarse (radical 忄)" }, { c: "锻", m: "forjar (radical 钅)" }, { c: "炼", m: "refinar, entrenar" },
      { c: "般", m: "clase, tipo (一般)" }, { c: "辣", m: "picante" }, { c: "爱", m: "amar, gustar" },
      { c: "酸", m: "ácido" }, { c: "淡", m: "suave, insípido" }, { c: "油", m: "aceite" },
      { c: "腻", m: "grasoso, empalagoso" }, { c: "完", m: "terminar" },
    ],
    phonetics: [
      "Repaso de finales: an, en. Practica: fànwèn, kāifàn, rénshēn, zhēnzhì.",
    ],
    radicals: [
      { r: "足", name: "zúzìpáng (pie)", ex: "跑 路 跟 踢" },
      { r: "忄", name: "shùxīnpáng (corazón)", ex: "惯 情 快 忙" },
      { r: "钅", name: "jīnzìpáng (metal)", ex: "锻 钱 银" },
    ],
    examTips: [
      "不是……吗？ = afirmación: traduce al revés (你不是去过他家吗？ → 你去过他家).",
      "该……了 se usa con la hora: 十一点了，我该睡觉了。",
      "Vocabulario de sabores: 辣, 酸甜, 清淡, 油腻.",
    ],
  },

  26: {
    num: 4,
    zh: "那儿的生活方便吗",
    py: "Nàr de shēnghuó fāngbiàn ma",
    es: "¿Es cómoda la vida allí?",
    subject: "Hablar del entorno donde se vive.",
    goals: "Contar brevemente las instalaciones básicas y los vecinos de un barrio.",
    focal: [
      { fn: "Preguntar si es cómodo hacer algo", items: [
        { zh: "从学校来这儿方便吗？", py: "Cóng xuéxiào lái zhèr fāngbiàn ma?", es: "¿Es cómodo venir aquí desde la escuela?" },
        { zh: "买东西方便吗？", py: "Mǎi dōngxi fāngbiàn ma?", es: "¿Es cómodo hacer compras?" },
      ] },
      { fn: "Decir cuánto tiempo se necesita", items: [
        { zh: "到城里要半个小时。", py: "Dào chéng li yào bàn ge xiǎoshí.", es: "Hasta el centro se tarda media hora." },
      ] },
      { fn: "Decir que ya te acostumbraste", items: [
        { zh: "我习惯这儿的生活了。", py: "Wǒ xíguàn zhèr de shēnghuó le.", es: "Ya me acostumbré a la vida aquí." },
      ] },
    ],
    grammar: [
      {
        title: "1 · Una frase verbal como sujeto",
        formula: "Verbo + Objeto + Adjetivo (+ 吗？)",
        explain: "Una acción completa (verbo + objeto) puede funcionar como sujeto de la oración; el predicado suele ser un adjetivo como 方便, 容易, 难.",
        examples: [
          { zh: "坐公共汽车方便吗？", py: "Zuò gōnggòng qìchē fāngbiàn ma?", es: "¿Es cómodo ir en autobús?" },
          { zh: "学好汉语不容易。", py: "Xuéhǎo Hànyǔ bù róngyì.", es: "Aprender bien chino no es fácil." },
        ],
        notes: ["Ejercicios: 学汉语难吗？ / 上网聊天儿方便吗？ / 吃中国菜习惯吗？ — responde con 挺…的 o 不…."],
      },
      {
        title: "2 · 挺 + Adjetivo + 的 («bastante»)",
        formula: "Sujeto + 挺 + Adjetivo + 的",
        explain: "Expresión coloquial para «bastante, muy»; el 的 final es habitual.",
        examples: [
          { zh: "你的房间挺大的。", py: "Nǐ de fángjiān tǐng dà de.", es: "Tu habitación es bastante grande." },
          { zh: "百货大楼离这儿挺远的。", py: "Bǎihuò Dàlóu lí zhèr tǐng yuǎn de.", es: "El centro comercial está bastante lejos de aquí." },
          { zh: "山上的风景挺美的。", py: "Shānshang de fēngjǐng tǐng měi de.", es: "El paisaje de la montaña es bastante bonito." },
        ],
      },
      {
        title: "3 · Palabras que acompañan estas estructuras",
        formula: "从……到……要 + tiempo  ·  刚  ·  一般  ·  好像  ·  旁边",
        explain: "Aparecen en los ejercicios de colocar palabras.",
        examples: [
          { zh: "从我家到公司要一个小时左右。", py: "Cóng wǒ jiā dào gōngsī yào yí ge xiǎoshí zuǒyòu.", es: "De mi casa a la oficina se tarda una hora más o menos." },
          { zh: "他昨天刚从日本来北京。", py: "Tā zuótiān gāng cóng Rìběn lái Běijīng.", es: "Él acaba de llegar de Japón a Beijing." },
          { zh: "玛丽好像还不知道这件事。", py: "Mǎlì hǎoxiàng hái bù zhīdào zhè jiàn shì.", es: "Parece que Mary todavía no sabe esto." },
          { zh: "美容院就在那个花园旁边。", py: "Měiróngyuàn jiù zài nàge huāyuán pángbiān.", es: "El salón de belleza está junto a ese jardín." },
        ],
        notes: ["我一般不在家吃早饭 — 一般 = por lo general."],
      },
    ],
    vocabGroups: [
      { name: "Barrio y lugares", words: ["车站", "胡同", "胡同口儿", "市中心", "中心", "城里", "郊区", "地铁站", "超市", "饭馆", "美容院", "花园", "绿地", "旁边"] },
      { name: "Vivienda", words: ["房子", "四合院", "院儿", "北房", "南房"] },
      { name: "Personas y vida", words: ["邻居", "老伴", "关系", "交通", "饺子", "尝", "参观", "过去"] },
      { name: "Otras", words: ["要", "刚", "好像"] },
    ],
    chars: [
      { c: "胡", m: "extranjero, (胡同: callejón)" }, { c: "市", m: "ciudad, mercado" }, { c: "像", m: "parecerse" },
      { c: "绿", m: "verde (radical 纟)" }, { c: "伴", m: "compañero (老伴)" }, { c: "旁", m: "al lado" },
      { c: "超", m: "superar (超市)" }, { c: "尝", m: "probar (comida)" }, { c: "邻", m: "vecino" },
      { c: "居", m: "residir" }, { c: "饺", m: "empanadilla (饺子)" }, { c: "观", m: "observar" }, { c: "过", m: "pasar; partícula de experiencia" },
    ],
    phonetics: [
      "Repaso de finales: ia, ie, iao, iou. Practica: cǎixiá, qièshí, jiéyuē, xiǎoyǒu.",
    ],
    radicals: [
      { r: "走", name: "zǒuzìpáng (caminar)", ex: "赶 超 起 越" },
      { r: "扌", name: "tíshǒupáng (mano)", ex: "打 找 拿 把" },
      { r: "讠", name: "yánzìpáng (palabra)", ex: "说 请 谁 访" },
    ],
    examTips: [
      "Responde preguntas de «¿es cómodo…?» con 挺方便的 / 不太方便 / 习惯.",
      "Practica colocar 刚, 一般, 好像, 旁边, 要 en la oración.",
      "Vocabulario de vivienda: 胡同, 四合院, 北房, 南房, 郊区.",
    ],
  },

  27: {
    num: 5,
    zh: "我想寄一封信",
    py: "Wǒ xiǎng jì yì fēng xìn",
    es: "Quiero enviar una carta",
    subject: "Enviar cartas y paquetes, y recoger un paquete.",
    goals: "Decir lo que quieres hacer en correos y entender las expresiones habituales.",
    focal: [
      { fn: "Preguntar el destino", items: [
        { zh: "请问您寄到哪儿？", py: "Qǐngwèn nín jì dào nǎr?", es: "Perdone, ¿adónde lo envía?" },
      ] },
      { fn: "Preguntar el tipo de carta", items: [
        { zh: "您寄平信还是挂号信？", py: "Nín jì píngxìn háishi guàhàoxìn?", es: "¿Carta ordinaria o certificada?" },
      ] },
      { fn: "Preguntar y decir cuánto tarda", items: [
        { zh: "请问往英国寄包裹最快需要多长时间？", py: "Qǐngwèn wǎng Yīngguó jì bāoguǒ zuì kuài xūyào duō cháng shíjiān?", es: "¿Cuánto tarda como mínimo un paquete a Inglaterra?" },
        { zh: "特快专递24个小时就能到。", py: "Tèkuài zhuāndì èrshísì ge xiǎoshí jiù néng dào.", es: "El envío exprés llega en 24 horas." },
      ] },
      { fn: "Decir qué hacer", items: [
        { zh: "包裹单背面有几个空格，你填上就行了。", py: "Bāoguǒdān bèimiàn yǒu jǐ ge kònggé, nǐ tiánshang jiù xíng le.", es: "Al dorso del formulario hay unos espacios; con rellenarlos basta." },
      ] },
    ],
    grammar: [
      {
        title: "1 · Verbo + 到 + destino",
        formula: "Verbo + 到 + Lugar",
        explain: "到 después del verbo marca el punto al que llega la acción (destino o hasta dónde).",
        examples: [
          { zh: "这个包裹请送到这个地址。", py: "Zhège bāoguǒ qǐng sòngdào zhège dìzhǐ.", es: "Por favor, entregue este paquete a esta dirección." },
          { zh: "你走到前边的路口就能看见。", py: "Nǐ zǒudào qiánbian de lùkǒu jiù néng kànjiàn.", es: "Si caminas hasta el cruce de adelante, lo verás." },
          { zh: "寄到法国。", py: "Jìdào Fǎguó.", es: "Enviarlo a Francia." },
        ],
        notes: ["Variante: 往 + lugar + Verbo → 往英国寄包裹."],
      },
      {
        title: "2 · Expresiones de duración",
        formula: "Verbo + tiempo  ·  tiempo + 就能 + Verbo  ·  要 + tiempo",
        explain: "Para decir cuánto dura o cuánto se tarda, la cantidad de tiempo va tras el verbo o antes de 就能/要.",
        examples: [
          { zh: "他20分钟就能回来。", py: "Tā èrshí fēnzhōng jiù néng huílai.", es: "Él puede volver en 20 minutos." },
          { zh: "我们两天学一课。", py: "Wǒmen liǎng tiān xué yí kè.", es: "Aprendemos una lección cada dos días." },
          { zh: "平信寄到上海要三天左右。", py: "Píngxìn jìdào Shànghǎi yào sān tiān zuǒyòu.", es: "Una carta ordinaria a Shanghái tarda unos tres días." },
        ],
        notes: [
          "就 resalta que es rápido: 坐地铁半个小时就能到。",
          "左右 = «aproximadamente», va después de la cantidad.",
          "V + 上 + 就行了: 你填上就行了 («con rellenarlo basta»).",
        ],
      },
    ],
    vocabGroups: [
      { name: "Envíos", words: ["寄", "封信", "平信", "挂号信", "包裹", "特快专递", "快递", "明信片", "邮票", "茶叶"] },
      { name: "Trámites", words: ["邮局", "取", "称", "地址", "收件人", "包裹单", "背面", "空格", "填", "学生证", "驾驶证"] },
      { name: "Tiempo y otras", words: ["需要", "多长时间", "长", "小时", "呀"] },
    ],
    chars: [
      { c: "寄", m: "enviar (radical 宀)" }, { c: "封", m: "clasificador de cartas" }, { c: "挂", m: "colgar (挂号)" },
      { c: "邮", m: "correo" }, { c: "需", m: "necesitar (radical 雨)" }, { c: "长", m: "largo" },
      { c: "特", m: "especial" }, { c: "专", m: "especializado" }, { c: "递", m: "entregar" },
      { c: "叶", m: "hoja (茶叶)" }, { c: "址", m: "sitio (地址)" }, { c: "局", m: "oficina" },
      { c: "取", m: "recoger" }, { c: "证", m: "certificado" }, { c: "驶", m: "conducir" },
      { c: "背", m: "espalda, dorso" }, { c: "格", m: "casilla" }, { c: "填", m: "rellenar" },
      { c: "片", m: "tarjeta, lámina" }, { c: "称", m: "pesar" }, { c: "收", m: "recibir" },
    ],
    phonetics: [
      "Repaso de finales: ian, in. Practica: hǎiyán, dānián, yǐnzi, pínfán.",
    ],
    radicals: [
      { r: "雨", name: "yǔzìtóu (arriba; relacionado con el clima)", ex: "雪 零 霜 露 需" },
      { r: "辶", name: "zǒuzhīr (caminar)", ex: "递 送 过 近" },
      { r: "宀", name: "bǎogàitóu (techo)", ex: "寄 安 客 完" },
    ],
    examTips: [
      "Verbo + 到 + lugar: 寄到法国, 送到这个地址, 走到路口.",
      "Duración: 三天左右, 半个小时就能到, 24个小时.",
      "Vocabulario de correos: 平信 / 挂号信 / 特快专递 / 包裹单 / 收件人.",
    ],
  },
});
