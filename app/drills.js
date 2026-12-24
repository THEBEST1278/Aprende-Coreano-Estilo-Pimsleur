// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [coreano, significado]   (la guía sale de app/lang.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['안녕하세요! 저는 지민이에요.', '¡Hola! Soy Jimin.'], ['고마워요. 안녕히 가세요!', 'Gracias. ¡Adiós!'], ['잘 지냈어요? 나중에 봐요.', '¿Cómo has estado? Nos vemos luego.'], ['안녕히 주무세요, 엄마.', 'Buenas noches, mamá.']),
  S('getting-by', ['한국어 몰라요.', 'No sé coreano.'], ['죄송합니다, 다시 말해 주세요.', 'Lo siento, dígalo otra vez, por favor.'], ['네, 알겠어요.', 'Sí, entiendo.'], ['스페인어 조금 해요.', 'Hablo un poco de español.']),
  S('numbers', ['스무 살이에요.', 'Tengo veinte años.'], ['하나, 둘, 셋, 넷!', '¡Uno, dos, tres, cuatro!'], ['몇 살이에요? 열 살?', '¿Cuántos años tienes? ¿Diez?'], ['다섯 개요.', 'Son cinco.']),
  S('money', ['이거 너무 싸요!', '¡Esto es muy barato!'], ['카드 돼요? 현금 없어요.', '¿Puedo pagar con tarjeta? No tengo efectivo.'], ['오천 원이에요.', 'Son cinco mil wones.'], ['영수증 필요 없어요.', 'No necesito recibo.']),
  S('want-have-can', ['시간 없어요.', 'No tengo tiempo.'], ['이거 필요 없어요.', 'No necesito esto.'], ['가고 싶어요? 저도 가고 싶어요.', '¿Quieres ir? Yo también quiero ir.'], ['물 있어요?', '¿Hay agua?']),
  S('question-words', ['이 사람 누구예요?', '¿Quién es esta persona?'], ['언제 가요?', '¿Cuándo vas?'], ['화장실 어디예요? 몰라요.', '¿Dónde está el baño? No sé.'], ['왜 안 와요?', '¿Por qué no vienes?']),
  S('cafe', ['커피 두 잔 주세요.', 'Dos cafés, por favor.'], ['차 한 잔이랑 물 주세요.', 'Un té y agua, por favor.'], ['전부 만 원이에요.', 'Son diez mil wones en total.'], ['따뜻한 커피 주세요.', 'Un café caliente, por favor.']),
  S('food', ['김치 진짜 맛있어요.', 'El kimchi está muy rico.'], ['저는 고기 안 먹어요.', 'Yo no como carne.'], ['밥 먹었어요? 배고파요?', '¿Ya comiste? ¿Tienes hambre?'], ['물 좀 더 주세요.', 'Un poco más de agua, por favor.']),
  S('market', ['더 큰 거 있어요?', '¿Hay uno más grande?'], ['이거 안 예뻐요.', 'Esto no es bonito.'], ['사과 두 개 주세요.', 'Dos manzanas, por favor.'], ['다른 거 입어 봐도 돼요?', '¿Me puedo probar otro?']),
  S('directions', ['은행이 어디예요?', '¿Dónde está el banco?'], ['호텔은 멀어요.', 'El hotel está lejos.'], ['왼쪽으로 가세요. 그리고 쭉 가세요.', 'Vaya a la izquierda. Luego siga derecho.'], ['편의점은 은행 옆에 있어요.', 'La tienda de conveniencia está al lado del banco.']),
  S('transport', ['이 버스 어디 가요?', '¿Adónde va este autobús?'], ['표 두 장 주세요.', 'Dos boletos, por favor.'], ['택시로 가요.', 'Vamos en taxi.'], ['다음 정류장에서 내려요.', 'Me bajo en la próxima parada.']),
  S('airport', ['제 가방이 없어요.', 'Mi maleta no está aquí.'], ['이 주일 있을 거예요.', 'Me voy a quedar dos semanas.'], ['일하러 왔어요?', '¿Vino por trabajo?'], ['여권이 없어요.', 'No tengo pasaporte.']),
  S('hotel', ['사흘이요.', 'Por tres días.'], ['방이 너무 더워요.', 'El cuarto está demasiado caliente.'], ['수건이 없어요.', 'No hay toalla.'], ['열쇠가 안 돼요.', 'La llave no funciona.']),
  S('about-you', ['저는 선생님이에요. 그쪽은요?', 'Soy {maestro|maestra}. ¿Y tú?'], ['아들이 결혼했어요.', 'Mi hijo se casó.'], ['부산에 살아요.', 'Vivo en Busan.'], ['어디 살아요? 서울?', '¿Dónde vives? ¿En Seúl?']),
  S('family', ['우리 아빠는 선생님이에요.', 'Mi papá es maestro.'], ['딸이 일곱 살이에요.', 'Mi hija tiene siete años.'], ['아들 있어요?', '¿Tienes un hijo?'], ['엄마랑 아빠는 집에 있어요.', 'Mamá y papá están en casa.']),
  S('free-time', ['노래방 좋아해요?', '¿Te gusta el karaoke?'], ['영화 보는 거 좋아해요.', 'Me gusta ver películas.'], ['주말에 등산 가요.', 'El fin de semana voy a la montaña.'], ['게임 같이 해요!', '¡Vamos a jugar juntos un videojuego!']),
  S('days', ['오늘은 월요일이에요.', 'Hoy es lunes.'], ['어제는 일요일이었어요.', 'Ayer fue domingo.'], ['매일 운동해요.', 'Hago ejercicio todos los días.'], ['내일 화요일이에요?', '¿Mañana es martes?']),
  S('telling-time', ['다섯 시 반이에요.', 'Son las cinco y media.'], ['몇 시에 와요?', '¿A qué hora vienes?'], ['아침 일찍 가요.', 'Voy temprano en la mañana.'], ['오 분 늦었어요.', 'Llegué cinco minutos tarde.']),
  S('weather', ['오늘 날씨가 더워요.', 'Hoy hace calor.'], ['내일 눈이 와요?', '¿Mañana va a nevar?'], ['바람이 불어요. 추워요.', 'Hace viento. Hace frío.'], ['겨울이 너무 추워요.', 'El invierno es demasiado frío.']),
  S('feelings', ['너무 기뻐요!', '¡Estoy muy feliz!'], ['피곤해요? 졸려요?', '¿Estás {>cansado|cansada}? ¿Tienes sueño?'], ['엄마가 보고 싶어요.', 'Extraño a mi mamá.'], ['걱정하지 마세요. 괜찮아요.', 'No te preocupes. Estoy bien.']),
  S('health', ['배가 너무 아파요.', 'Me duele mucho el estómago.'], ['병원 어디예요?', '¿Dónde está el hospital?'], ['아이가 열이 나요.', 'El niño tiene fiebre.'], ['이 약 좋아요?', '¿Esta medicina es buena?']),
  S('phone', ['전화번호 있어요?', '¿Tienes el número de teléfono?'], ['카톡 보내 주세요.', 'Mándame un KakaoTalk.'], ['지금 잘 들려요.', 'Ahora te oigo bien.'], ['내일 전화할게요.', 'Te llamo mañana.']),
  S('city', ['우체국은 은행 옆에 있어요.', 'La oficina de correos está al lado del banco.'], ['공원에서 만나요.', 'Nos vemos en el parque.'], ['식당이 어디 있어요?', '¿Dónde hay un restaurante?'], ['삼 번 출구에서 기다려요.', 'Te espero en la salida tres.']),
  S('faith', ['우리 엄마는 기독교인이에요.', 'Mi mamá es cristiana.'], ['매일 기도해요.', 'Oro todos los días.'], ['성경 있어요?', '¿Tienes una Biblia?'], ['교회는 은행 옆에 있어요.', 'La iglesia está al lado del banco.']),
  S('manners', ['오늘 수고하셨습니다!', '¡Gracias por su trabajo de hoy!'], ['내일 또 오세요!', '¡Vuelva mañana!'], ['네, 먹었어요. 맛있었어요.', 'Sí, ya comí. Estuvo rico.'], ['선생님, 감사합니다!', '¡Maestro, gracias!']),
  S('reactions', ['진짜요? 대박!', '¿En serio? ¡Increíble!'], ['아, 아쉽네요.', 'Ay, qué lástima.'], ['맞아요, 맞아요.', 'Así es, así es.'], ['어떡해요! 비가 와요!', '¡Ay, no! ¡Está lloviendo!']),
  S('home', ['창문 좀 열어 주세요.', 'Abra la ventana, por favor.'], ['문 좀 닫아 주세요.', 'Cierre la puerta, por favor.'], ['열 시에 자요.', 'Me duermo a las diez.'], ['집에 아무도 없어요.', 'No hay nadie en casa.']),
  S('problems', ['핸드폰이 고장 났어요.', 'Mi teléfono se descompuso.'], ['가방을 잃어버렸어요.', 'Perdí mi bolsa.'], ['이거 너무 매워요.', 'Esto pica demasiado.'], ['조심하세요! 위험해요!', '¡Cuidado! ¡Es peligroso!']),
  S('opinions', ['이거 별로예요.', 'Esto no me gusta mucho.'], ['저는 그렇게 생각 안 해요.', 'Creo que no.'], ['좋은 생각 아니에요.', 'No es buena idea.'], ['정말 중요해요.', 'Es muy importante.']),
  S('work', ['오늘 야근해요.', 'Hoy trabajo hasta tarde.'], ['회의가 몇 시예요?', '¿A qué hora es la reunión?'], ['내일 출근 안 해요.', 'Mañana no voy al trabajo.'], ['일이 다 끝났어요.', 'Ya terminó todo el trabajo.']),
  S('describing', ['이 방은 작아요.', 'Este cuarto es pequeño.'], ['한국어는 어려워요.', 'El coreano es difícil.'], ['그 사람 정말 친절해요.', 'Esa persona es muy amable.'], ['빨간 거 귀여워요.', 'El rojo es lindo.']),
  S('past', ['어제 친구를 만났어요.', 'Ayer me vi con un amigo.'], ['영화 재미있었어요.', 'La película fue divertida.'], ['아침 안 먹었어요.', 'No desayuné.'], ['지난주에 서울에 갔어요.', 'La semana pasada fui a Seúl.']),
  S('future', ['내일 갈 거예요.', 'Mañana voy a ir.'], ['내년에 한국에 갈 거예요.', 'El próximo año voy a Corea.'], ['같이 먹을까요?', '¿Comemos juntos?'], ['제가 전화할게요.', 'Yo llamo.']),
  S('doing-now', ['지금 공부하고 있어요.', 'Ahora estoy estudiando.'], ['밥 먹고 있어요.', 'Estoy comiendo.'], ['친구를 기다리고 있어요.', 'Estoy esperando a un amigo.'], ['지금 가고 있어요?', '¿Ya vienes en camino?']),
  S('comparing', ['이게 더 커요.', 'Este es más grande.'], ['부산이 서울보다 따뜻해요.', 'Busan es más cálido que Seúl.'], ['커피가 제일 좋아요.', 'El café es lo que más me gusta.'], ['이거랑 이거 똑같아요.', 'Este y este son iguales.']),
  S('connectors', ['피곤해서 집에 가요.', 'Estoy {cansado|cansada}, así que me voy a casa.'], ['비싸지만 좋아요.', 'Es caro, pero es bueno.'], ['시간 있으면 같이 가요.', 'Si tienes tiempo, vamos juntos.'], ['커피나 차 마실래요?', '¿Quieres café o té?']),
  S('story', ['어느 날, 호랑이가 왔어요.', 'Un día vino un tigre.'], ['갑자기 비가 왔어요.', 'De repente llovió.'], ['결국 집에 갔어요.', 'Al final me fui a casa.'], ['먼저 밥을 먹었어요.', 'Primero comí.']),
];

// La guía de pronunciación sale de app/lang.js.
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
