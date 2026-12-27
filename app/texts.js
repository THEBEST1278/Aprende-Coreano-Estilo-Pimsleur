// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [coreano, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["영업 중", null, "Abierto"],
    ["오늘 휴무", null, "Cerrado hoy"],
    ["출구", null, "Salida"],
    ["화장실", null, "Baño"],
    ["약국", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Seoyeon se presenta", kind: "Una presentación", lines: [
    ["안녕하세요! 저는 서연이에요.", null, "¡Hola! Me llamo Seoyeon."],
    ["서울에 살아요.", null, "Vivo en Seúl."],
    ["서른 살이에요. 선생님이에요.", null, "Tengo treinta años y soy maestra."],
    ["결혼했어요. 아이가 두 명 있어요.", null, "Estoy casada y tengo dos hijos."],
    ["음악을 좋아해요.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Seoyeon?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["안녕하세요! 미안해요, 늦었어요.", null, "¡Hola! Perdón, voy tarde."],
    ["비가 많이 와요.", null, "Está lloviendo mucho."],
    ["지금 버스에 있어요.", null, "Estoy en el autobús."],
    ["십 분 후에 카페에 가요.", null, "Llego al café en diez minutos."],
    ["너무 배고파요! 나중에 봐요!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["시장에 가 주세요.", null, "Por favor, ve al mercado."],
    ["빵하고 우유하고 계란이 필요해요.", null, "Necesitamos pan, leche y huevos."],
    ["그리고 토마토 일 킬로요.", null, "Y un kilo de tomates."],
    ["생선은 사지 마세요. 너무 비싸요.", null, "No compres pescado: es demasiado caro."],
    ["고마워요! 저녁에 봐요.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Busan", kind: "Un mensaje", lines: [
    ["안녕하세요! 지금 부산에 있어요.", null, "¡Hola! Ahora estoy en Busan."],
    ["여기는 처음이에요. 정말 예뻐요.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["어제 박물관에 갔어요.", null, "Ayer fui al museo."],
    ["음식이 정말 맛있어요. 그리고 싸요.", null, "La comida es muy buena y es barata."],
    ["내일 비가 와요. 그래서 호텔에 있을 거예요.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["보고 싶어요!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["안녕! 오늘은 어때요?", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["엄마가 열이 난다고 했어요.", null, "Tu mamá dice que tienes fiebre."],
    ["차 마시고 많이 자요.", null, "Toma té y duerme mucho."],
    ["내일은 출근하지 마세요.", null, "No vayas al trabajo mañana."],
    ["기도할게요.", null, "Estoy orando por ti."],
    ["빨리 나으세요! 축복합니다!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["어느 날, 지연 씨가 시장에 갔어요.", null, "Un día, Jiyeon fue al mercado."],
    ["갑자기 말했어요. \"지갑이 어디 있어요?\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["정말 걱정했어요.", null, "Estaba muy preocupada."],
    ["한 남자가 말했어요. \"이거 지갑이에요?\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"네! 고마워요!\" 지연 씨가 말했어요.", null, "«¡Sí! ¡Gracias!», dijo Jiyeon."],
    ["결국 정말 기뻤어요. \"하나님, 감사합니다!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Jiyeon?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
