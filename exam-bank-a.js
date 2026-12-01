// Banco de frases EXCLUSIVAS del modo Examen (no son tarjetas de estudio).
// Por unidad: s = frases sueltas, d = diálogos (A pregunta, B responde).
// Formato de cada texto: [zh, pinyin, es, en, fr].
window.EXAM_BANK = window.EXAM_BANK || {};
Object.assign(window.EXAM_BANK, {
1: {
  s: [
    ["早上好！", "Zǎoshang hǎo!", "¡Buenos días!", "Good morning!", "Bonjour !"],
    ["晚上好，老师！", "Wǎnshang hǎo, lǎoshī!", "¡Buenas noches, profesor!", "Good evening, teacher!", "Bonsoir, professeur !"],
    ["再见，明天见。", "Zàijiàn, míngtiān jiàn.", "Adiós, hasta mañana.", "Goodbye, see you tomorrow.", "Au revoir, à demain."],
    ["对不起，我来晚了。", "Duìbuqǐ, wǒ lái wǎn le.", "Perdón, llegué tarde.", "Sorry, I'm late.", "Désolé, je suis en retard."],
    ["谢谢你的帮助。", "Xièxie nǐ de bāngzhù.", "Gracias por tu ayuda.", "Thank you for your help.", "Merci pour ton aide."],
    ["没关系，不客气。", "Méi guānxi, bú kèqi.", "No importa, de nada.", "It doesn't matter, you're welcome.", "Ce n'est pas grave, de rien."],
  ],
  d: [
    [["你好吗？", "Nǐ hǎo ma?", "¿Cómo estás?", "How are you?", "Comment vas-tu ?"], ["我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Estoy muy bien, ¿y tú?", "I'm fine, and you?", "Je vais bien, et toi ?"]],
    [["谢谢你！", "Xièxie nǐ!", "¡Gracias!", "Thank you!", "Merci !"], ["不客气。", "Bú kèqi.", "De nada.", "You're welcome.", "De rien."]],
  ],
},
2: {
  s: [
    ["你叫什么名字？", "Nǐ jiào shénme míngzi?", "¿Cómo te llamas?", "What's your name?", "Comment t'appelles-tu ?"],
    ["我姓王，叫王小明。", "Wǒ xìng Wáng, jiào Wáng Xiǎomíng.", "Mi apellido es Wang y me llamo Wang Xiaoming.", "My surname is Wang and my name is Wang Xiaoming.", "Mon nom de famille est Wang et je m'appelle Wang Xiaoming."],
    ["请问，您贵姓？", "Qǐngwèn, nín guìxìng?", "Disculpe, ¿cuál es su apellido?", "Excuse me, what is your surname?", "Excusez-moi, quel est votre nom de famille ?"],
    ["他是我的新同学。", "Tā shì wǒ de xīn tóngxué.", "Él es mi nuevo compañero de clase.", "He is my new classmate.", "C'est mon nouveau camarade de classe."],
    ["这是我的老师，她姓李。", "Zhè shì wǒ de lǎoshī, tā xìng Lǐ.", "Ella es mi profesora, se apellida Li.", "This is my teacher, her surname is Li.", "Voici mon professeur, elle s'appelle Li."],
    ["我不叫小红，我叫小丽。", "Wǒ bú jiào Xiǎohóng, wǒ jiào Xiǎolì.", "No me llamo Xiaohong, me llamo Xiaoli.", "I'm not called Xiaohong, I'm called Xiaoli.", "Je ne m'appelle pas Xiaohong, je m'appelle Xiaoli."],
  ],
  d: [
    [["你叫什么名字？", "Nǐ jiào shénme míngzi?", "¿Cómo te llamas?", "What's your name?", "Comment t'appelles-tu ?"], ["我叫李明。", "Wǒ jiào Lǐ Míng.", "Me llamo Li Ming.", "My name is Li Ming.", "Je m'appelle Li Ming."]],
    [["您贵姓？", "Nín guìxìng?", "¿Cuál es su apellido?", "What is your surname?", "Quel est votre nom de famille ?"], ["我姓张。", "Wǒ xìng Zhāng.", "Mi apellido es Zhang.", "My surname is Zhang.", "Mon nom de famille est Zhang."]],
  ],
},
3: {
  s: [
    ["你是哪国人？", "Nǐ shì nǎ guó rén?", "¿De qué país eres?", "What country are you from?", "De quel pays es-tu ?"],
    ["我是加拿大人，不是美国人。", "Wǒ shì Jiānádà rén, bú shì Měiguó rén.", "Soy canadiense, no estadounidense.", "I'm Canadian, not American.", "Je suis canadien, pas américain."],
    ["他是从法国来的留学生。", "Tā shì cóng Fǎguó lái de liúxuéshēng.", "Él es un estudiante internacional que viene de Francia.", "He is an international student from France.", "C'est un étudiant étranger venu de France."],
    ["你会说汉语吗？", "Nǐ huì shuō Hànyǔ ma?", "¿Sabes hablar chino?", "Can you speak Chinese?", "Sais-tu parler chinois ?"],
    ["我的朋友是中国人，住在北京。", "Wǒ de péngyou shì Zhōngguó rén, zhù zài Běijīng.", "Mi amigo es chino y vive en Pekín.", "My friend is Chinese and lives in Beijing.", "Mon ami est chinois et habite à Pékin."],
    ["你们都是学生吗？", "Nǐmen dōu shì xuésheng ma?", "¿Todos ustedes son estudiantes?", "Are you all students?", "Êtes-vous tous étudiants ?"],
  ],
  d: [
    [["你是哪国人？", "Nǐ shì nǎ guó rén?", "¿De qué país eres?", "What country are you from?", "De quel pays es-tu ?"], ["我是墨西哥人。", "Wǒ shì Mòxīgē rén.", "Soy mexicano.", "I'm Mexican.", "Je suis mexicain."]],
    [["你会说英语吗？", "Nǐ huì shuō Yīngyǔ ma?", "¿Sabes hablar inglés?", "Can you speak English?", "Sais-tu parler anglais ?"], ["会，我说得不太好。", "Huì, wǒ shuō de bú tài hǎo.", "Sí, pero no lo hablo muy bien.", "Yes, but I don't speak it very well.", "Oui, mais je ne le parle pas très bien."]],
  ],
},
4: {
  s: [
    ["你做什么工作？", "Nǐ zuò shénme gōngzuò?", "¿A qué te dedicas?", "What do you do for work?", "Quel travail fais-tu ?"],
    ["我妈妈是医生，在医院工作。", "Wǒ māma shì yīshēng, zài yīyuàn gōngzuò.", "Mi mamá es médica y trabaja en un hospital.", "My mom is a doctor and works at a hospital.", "Ma mère est médecin et travaille à l'hôpital."],
    ["他是公司的经理，工作很忙。", "Tā shì gōngsī de jīnglǐ, gōngzuò hěn máng.", "Él es el gerente de la empresa y está muy ocupado.", "He is the company manager and is very busy.", "Il est directeur de l'entreprise et très occupé."],
    ["我想当老师。", "Wǒ xiǎng dāng lǎoshī.", "Quiero ser profesor.", "I want to be a teacher.", "Je veux devenir professeur."],
    ["她在银行工作，哥哥在学校工作。", "Tā zài yínháng gōngzuò, gēge zài xuéxiào gōngzuò.", "Ella trabaja en un banco y su hermano en una escuela.", "She works at a bank and her brother works at a school.", "Elle travaille dans une banque et son frère dans une école."],
    ["我是大学生，还没有工作。", "Wǒ shì dàxuéshēng, hái méiyǒu gōngzuò.", "Soy universitario y todavía no tengo trabajo.", "I'm a university student and don't have a job yet.", "Je suis étudiant et je n'ai pas encore de travail."],
  ],
  d: [
    [["你做什么工作？", "Nǐ zuò shénme gōngzuò?", "¿A qué te dedicas?", "What do you do for work?", "Quel travail fais-tu ?"], ["我是老师。", "Wǒ shì lǎoshī.", "Soy profesor.", "I'm a teacher.", "Je suis professeur."]],
    [["你在哪儿工作？", "Nǐ zài nǎr gōngzuò?", "¿Dónde trabajas?", "Where do you work?", "Où travailles-tu ?"], ["我在医院工作。", "Wǒ zài yīyuàn gōngzuò.", "Trabajo en un hospital.", "I work at a hospital.", "Je travaille à l'hôpital."]],
  ],
},
5: {
  s: [
    ["你今年多大？", "Nǐ jīnnián duō dà?", "¿Cuántos años tienes este año?", "How old are you this year?", "Quel âge as-tu cette année ?"],
    ["我爸爸今年五十岁。", "Wǒ bàba jīnnián wǔshí suì.", "Mi papá tiene cincuenta años este año.", "My dad is fifty years old this year.", "Mon père a cinquante ans cette année."],
    ["我的妹妹比我小三岁。", "Wǒ de mèimei bǐ wǒ xiǎo sān suì.", "Mi hermana menor tiene tres años menos que yo.", "My younger sister is three years younger than me.", "Ma petite sœur a trois ans de moins que moi."],
    ["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "¿Cuántas personas hay en tu familia?", "How many people are in your family?", "Combien de personnes y a-t-il dans ta famille ?"],
    ["他是二十二岁的大学生。", "Tā shì èrshí'èr suì de dàxuéshēng.", "Él es un universitario de veintidós años.", "He is a twenty-two-year-old university student.", "C'est un étudiant de vingt-deux ans."],
    ["我属龙，今年二十四岁。", "Wǒ shǔ lóng, jīnnián èrshísì suì.", "Soy del año del dragón y tengo veinticuatro años.", "I was born in the year of the dragon and I'm twenty-four.", "Je suis du signe du dragon et j'ai vingt-quatre ans."],
  ],
  d: [
    [["你今年多大？", "Nǐ jīnnián duō dà?", "¿Cuántos años tienes?", "How old are you?", "Quel âge as-tu ?"], ["我今年二十岁。", "Wǒ jīnnián èrshí suì.", "Tengo veinte años.", "I'm twenty years old.", "J'ai vingt ans."]],
    [["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "¿Cuántas personas hay en tu familia?", "How many people are in your family?", "Combien de personnes y a-t-il dans ta famille ?"], ["四口人，爸爸、妈妈、哥哥和我。", "Sì kǒu rén, bàba, māma, gēge hé wǒ.", "Cuatro: papá, mamá, mi hermano mayor y yo.", "Four: dad, mom, my older brother and me.", "Quatre : papa, maman, mon grand frère et moi."]],
  ],
},
6: {
  s: [
    ["她长得很漂亮。", "Tā zhǎng de hěn piàoliang.", "Ella es muy bonita.", "She is very pretty.", "Elle est très jolie."],
    ["我的哥哥又高又帅。", "Wǒ de gēge yòu gāo yòu shuài.", "Mi hermano mayor es alto y guapo.", "My older brother is tall and handsome.", "Mon grand frère est grand et beau."],
    ["这个房间很大，也很干净。", "Zhè ge fángjiān hěn dà, yě hěn gānjìng.", "Esta habitación es grande y también está muy limpia.", "This room is big and also very clean.", "Cette chambre est grande et très propre."],
    ["他的头发是黑色的。", "Tā de tóufa shì hēisè de.", "Su cabello es negro.", "His hair is black.", "Ses cheveux sont noirs."],
    ["这件衣服不太贵，也很好看。", "Zhè jiàn yīfu bú tài guì, yě hěn hǎokàn.", "Esta ropa no es muy cara y además se ve bien.", "This clothing isn't too expensive and looks nice.", "Ce vêtement n'est pas trop cher et il est joli."],
    ["我的汉语老师很年轻，也很有意思。", "Wǒ de Hànyǔ lǎoshī hěn niánqīng, yě hěn yǒuyìsi.", "Mi profesora de chino es muy joven y muy divertida.", "My Chinese teacher is very young and very interesting.", "Mon professeur de chinois est très jeune et très amusant."],
  ],
  d: [
    [["你的同屋怎么样？", "Nǐ de tóngwū zěnmeyàng?", "¿Cómo es tu compañero de cuarto?", "What's your roommate like?", "Comment est ton colocataire ?"], ["他很高，也很友好。", "Tā hěn gāo, yě hěn yǒuhǎo.", "Es muy alto y también muy amable.", "He's very tall and also very friendly.", "Il est très grand et aussi très sympathique."]],
    [["你喜欢这件衣服吗？", "Nǐ xǐhuan zhè jiàn yīfu ma?", "¿Te gusta esta ropa?", "Do you like this clothing?", "Aimes-tu ce vêtement ?"], ["喜欢，颜色很好看。", "Xǐhuan, yánsè hěn hǎokàn.", "Sí, el color es muy bonito.", "Yes, the color is very nice.", "Oui, la couleur est très jolie."]],
  ],
},
7: {
  s: [
    ["我的书在桌子上。", "Wǒ de shū zài zhuōzi shang.", "Mi libro está sobre la mesa.", "My book is on the table.", "Mon livre est sur la table."],
    ["学校的前边有一个商店。", "Xuéxiào de qiánbian yǒu yí ge shāngdiàn.", "Delante de la escuela hay una tienda.", "There is a store in front of the school.", "Devant l'école, il y a un magasin."],
    ["洗手间在楼上，不在楼下。", "Xǐshǒujiān zài lóu shàng, bú zài lóu xià.", "El baño está arriba, no abajo.", "The restroom is upstairs, not downstairs.", "Les toilettes sont à l'étage, pas en bas."],
    ["请问，图书馆在哪儿？", "Qǐngwèn, túshūguǎn zài nǎr?", "Disculpa, ¿dónde está la biblioteca?", "Excuse me, where is the library?", "Excusez-moi, où est la bibliothèque ?"],
    ["银行的旁边是一家饭馆。", "Yínháng de pángbiān shì yì jiā fànguǎn.", "Al lado del banco hay un restaurante.", "Next to the bank is a restaurant.", "À côté de la banque, il y a un restaurant."],
    ["我家在学校的后边，很近。", "Wǒ jiā zài xuéxiào de hòubian, hěn jìn.", "Mi casa está detrás de la escuela, muy cerca.", "My home is behind the school, very close.", "Ma maison est derrière l'école, tout près."],
  ],
  d: [
    [["请问，洗手间在哪儿？", "Qǐngwèn, xǐshǒujiān zài nǎr?", "Disculpa, ¿dónde está el baño?", "Excuse me, where is the restroom?", "Excusez-moi, où sont les toilettes ?"], ["在那边，二楼。", "Zài nàbian, èr lóu.", "Está allá, en el segundo piso.", "Over there, on the second floor.", "Là-bas, au premier étage."]],
    [["你家离学校远吗？", "Nǐ jiā lí xuéxiào yuǎn ma?", "¿Tu casa queda lejos de la escuela?", "Is your home far from school?", "Ta maison est-elle loin de l'école ?"], ["不远，走路十分钟。", "Bù yuǎn, zǒulù shí fēnzhōng.", "No, a diez minutos caminando.", "Not far, ten minutes on foot.", "Pas loin, dix minutes à pied."]],
  ],
},
8: {
  s: [
    ["我有一个哥哥和两个妹妹。", "Wǒ yǒu yí ge gēge hé liǎng ge mèimei.", "Tengo un hermano mayor y dos hermanas menores.", "I have an older brother and two younger sisters.", "J'ai un grand frère et deux petites sœurs."],
    ["我爷爷奶奶住在农村。", "Wǒ yéye nǎinai zhù zài nóngcūn.", "Mis abuelos viven en el campo.", "My grandparents live in the countryside.", "Mes grands-parents vivent à la campagne."],
    ["他的爸爸是工程师，妈妈是护士。", "Tā de bàba shì gōngchéngshī, māma shì hùshi.", "Su papá es ingeniero y su mamá es enfermera.", "His father is an engineer and his mother is a nurse.", "Son père est ingénieur et sa mère est infirmière."],
    ["周末我常常回家看父母。", "Zhōumò wǒ chángcháng huí jiā kàn fùmǔ.", "Los fines de semana suelo ir a casa a ver a mis padres.", "On weekends I often go home to see my parents.", "Le week-end, je rentre souvent voir mes parents."],
    ["你有兄弟姐妹吗？", "Nǐ yǒu xiōngdì jiěmèi ma?", "¿Tienes hermanos?", "Do you have siblings?", "As-tu des frères et sœurs ?"],
    ["我姐姐已经结婚了，有一个儿子。", "Wǒ jiějie yǐjīng jiéhūn le, yǒu yí ge érzi.", "Mi hermana mayor ya se casó y tiene un hijo.", "My older sister is already married and has a son.", "Ma grande sœur est déjà mariée et a un fils."],
  ],
  d: [
    [["你有兄弟姐妹吗？", "Nǐ yǒu xiōngdì jiěmèi ma?", "¿Tienes hermanos?", "Do you have siblings?", "As-tu des frères et sœurs ?"], ["有，我有一个姐姐。", "Yǒu, wǒ yǒu yí ge jiějie.", "Sí, tengo una hermana mayor.", "Yes, I have an older sister.", "Oui, j'ai une grande sœur."]],
    [["你爸爸做什么工作？", "Nǐ bàba zuò shénme gōngzuò?", "¿A qué se dedica tu papá?", "What does your dad do?", "Que fait ton père comme travail ?"], ["他是医生。", "Tā shì yīshēng.", "Es médico.", "He's a doctor.", "Il est médecin."]],
  ],
},
9: {
  s: [
    ["现在几点？", "Xiànzài jǐ diǎn?", "¿Qué hora es ahora?", "What time is it now?", "Quelle heure est-il maintenant ?"],
    ["我每天早上七点起床。", "Wǒ měi tiān zǎoshang qī diǎn qǐchuáng.", "Todos los días me levanto a las siete de la mañana.", "I get up at seven every morning.", "Je me lève tous les matins à sept heures."],
    ["下午两点我们有汉语课。", "Xiàwǔ liǎng diǎn wǒmen yǒu Hànyǔ kè.", "A las dos de la tarde tenemos clase de chino.", "We have Chinese class at two in the afternoon.", "À deux heures de l'après-midi, nous avons cours de chinois."],
    ["我晚上十一点半睡觉。", "Wǒ wǎnshang shíyī diǎn bàn shuìjiào.", "Me duermo a las once y media de la noche.", "I go to bed at eleven thirty at night.", "Je me couche à onze heures et demie du soir."],
    ["星期六他不上班，在家休息。", "Xīngqīliù tā bú shàngbān, zài jiā xiūxi.", "El sábado él no trabaja y descansa en casa.", "He doesn't work on Saturday; he rests at home.", "Le samedi, il ne travaille pas et se repose à la maison."],
    ["你几点下课？", "Nǐ jǐ diǎn xiàkè?", "¿A qué hora terminas la clase?", "What time does your class end?", "À quelle heure finis-tu les cours ?"],
  ],
  d: [
    [["你几点起床？", "Nǐ jǐ diǎn qǐchuáng?", "¿A qué hora te levantas?", "What time do you get up?", "À quelle heure te lèves-tu ?"], ["我六点半起床。", "Wǒ liù diǎn bàn qǐchuáng.", "Me levanto a las seis y media.", "I get up at six thirty.", "Je me lève à six heures et demie."]],
    [["明天星期几？", "Míngtiān xīngqī jǐ?", "¿Qué día de la semana es mañana?", "What day of the week is tomorrow?", "Quel jour de la semaine sommes-nous demain ?"], ["明天星期五。", "Míngtiān xīngqīwǔ.", "Mañana es viernes.", "Tomorrow is Friday.", "Demain, c'est vendredi."]],
  ],
},
10: {
  s: [
    ["我来介绍一下，这是我的朋友。", "Wǒ lái jièshào yíxià, zhè shì wǒ de péngyou.", "Permíteme presentarte, ella es mi amiga.", "Let me introduce you, this is my friend.", "Permettez-moi de vous présenter, voici mon ami."],
    ["很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", "Mucho gusto en conocerte.", "Nice to meet you.", "Enchanté de te connaître."],
    ["请多多关照！", "Qǐng duōduō guānzhào!", "¡Cuento con su apoyo!", "Please take care of me!", "Je compte sur votre soutien !"],
    ["我是新来的学生，我叫大卫。", "Wǒ shì xīn lái de xuésheng, wǒ jiào Dàwèi.", "Soy un estudiante nuevo y me llamo David.", "I'm a new student and my name is David.", "Je suis un nouvel étudiant et je m'appelle David."],
    ["我喜欢踢足球，也喜欢听音乐。", "Wǒ xǐhuan tī zúqiú, yě xǐhuan tīng yīnyuè.", "Me gusta jugar fútbol y también escuchar música.", "I like playing soccer and listening to music.", "J'aime jouer au football et écouter de la musique."],
    ["他们是我的同事，都在这家公司工作。", "Tāmen shì wǒ de tóngshì, dōu zài zhè jiā gōngsī gōngzuò.", "Ellos son mis colegas y todos trabajan en esta empresa.", "They are my colleagues and all work at this company.", "Ce sont mes collègues et ils travaillent tous dans cette entreprise."],
  ],
  d: [
    [["你好，我叫大卫，认识你很高兴。", "Nǐ hǎo, wǒ jiào Dàwèi, rènshi nǐ hěn gāoxìng.", "Hola, me llamo David, mucho gusto.", "Hello, my name is David, nice to meet you.", "Bonjour, je m'appelle David, enchanté."], ["我也很高兴认识你。", "Wǒ yě hěn gāoxìng rènshi nǐ.", "Yo también estoy encantada de conocerte.", "I'm happy to meet you too.", "Moi aussi, je suis ravi de te connaître."]],
    [["你有什么爱好？", "Nǐ yǒu shénme àihào?", "¿Qué pasatiempos tienes?", "What hobbies do you have?", "Quels sont tes loisirs ?"], ["我喜欢看电影。", "Wǒ xǐhuan kàn diànyǐng.", "Me gusta ver películas.", "I like watching movies.", "J'aime regarder des films."]],
  ],
},
});
