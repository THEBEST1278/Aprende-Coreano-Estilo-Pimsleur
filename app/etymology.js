// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
// Unas seis de cada diez palabras coreanas vinieron del chino hace mucho, y cada una de sus sílabas todavía
// quiere decir algo, con su carácter chino (hanja): 학 es aprender (學) y 교 una escuela (校), así que 학교 es
// una escuela y 학생, vida que aprende, un estudiante. Si conoces una sílaba, puedes adivinar la siguiente
// palabra que la lleva. Las palabras de la casa y el cuerpo son casi todas coreanas, y muchas nuevas
// vienen del inglés.
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [coreano, guía, lo que quiere decir la pieza, con su carácter]
//          (guía: null, sale de app/lang.js al final de este archivo)
//   note:  opcional; la historia detrás, u otras palabras hechas igual
// Las claves son las palabras como salen en el curso, con la terminación que lleven.
// Un hablante nativo debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  '안녕하세요': { en: 'hola', parts: [['안', null, '安, paz'], ['녕', null, '寧, paz, calma'], ['하세요', null, '¿hace usted? (cortés)']], note: '¿Está usted en paz? El mismo 안녕 sirve para despedirse: 안녕히 가세요, vaya en paz.' },
  '감사합니다': { en: 'gracias', parts: [['감', null, '感, sentir'], ['사', null, '謝, agradecer'], ['합니다', null, 'hago (formal)']], note: 'Hago el sentimiento de gracias. 고마워요, el gracias puramente coreano, es más cálido.' },
  '한국어': { en: 'el coreano (el idioma)', parts: [['한', null, '韓, Corea'], ['국', null, '國, un país'], ['어', null, '語, un idioma']], note: 'Cualquier país más 어 es su idioma: 스페인어, el español; 영어, el inglés; 중국어, el chino; 일본어, el japonés.' },
  '학교': { en: 'una escuela', parts: [['학', null, '學, aprender'], ['교', null, '校, una escuela']] },
  '학생이에요': { en: 'soy estudiante', parts: [['학', null, '學, aprender'], ['생', null, '生, vida, una persona'], ['이에요', null, 'soy']], note: 'Un estudiante: una vida que aprende. 대학생, estudiante de lo grande, es un estudiante de universidad.' },
  '선생님이에요': { en: 'soy maestro, soy maestra', parts: [['선', null, '先, antes'], ['생', null, '生, nacido'], ['님', null, 'con respeto'], ['이에요', null, 'soy']], note: 'Un maestro: alguien que nació antes que tú, con respeto. A los doctores y otros expertos también se les dice 선생님.' },
  '화장실이': { en: 'el baño', parts: [['화', null, '化, cambio'], ['장', null, '粧, maquillaje'], ['실', null, '室, un cuarto'], ['이', null, '(el sujeto)']], note: 'El cuarto donde te arreglas el maquillaje. 실, un cuarto, está en 욕실, el cuarto de la regadera, y 교실, un salón de clases.' },
  '지하철': { en: 'el metro', parts: [['지', null, '地, la tierra'], ['하', null, '下, abajo'], ['철', null, '鐵, hierro']], note: 'El camino de hierro bajo la tierra. Un tren es 기차, un carro de vapor.' },
  '지하철역이': { en: 'la estación del metro', parts: [['지하철', null, 'el metro'], ['역', null, '驛, una estación'], ['이', null, '(el sujeto)']] },
  '약국': { en: 'una farmacia', parts: [['약', null, '藥, medicina'], ['국', null, '局, una oficina']], note: 'La oficina de las medicinas. 우체국, el correo, es la oficina de las cartas.' },
  '우체국': { en: 'la oficina de correos', parts: [['우', null, '郵, el correo'], ['체', null, '遞, pasar de mano en mano'], ['국', null, '局, una oficina']] },
  '박물관': { en: 'un museo', parts: [['박', null, '博, amplio'], ['물', null, '物, cosas'], ['관', null, '館, una sala grande']], note: 'Una sala con cosas de todo tipo. 도서관, una biblioteca, es una sala de dibujos y libros.' },
  '병원이': { en: 'el hospital', parts: [['병', null, '病, enfermedad'], ['원', null, '院, una institución'], ['이', null, '(el sujeto)']] },
  '의사가': { en: 'un doctor', parts: [['의', null, '醫, curar'], ['사', null, '師, un maestro'], ['가', null, '(el sujeto)']] },
  '회사에': { en: 'a la empresa, a la oficina', parts: [['회', null, '會, reunirse'], ['사', null, '社, una sociedad'], ['에', null, 'a, en']], note: 'Una empresa: una sociedad que se reúne. 회의, una reunión, es reunirse para discutir.' },
  '회의가': { en: 'una reunión', parts: [['회', null, '會, reunirse'], ['의', null, '議, discutir'], ['가', null, '(el sujeto)']] },
  '가족': { en: 'una familia', parts: [['가', null, '家, una casa'], ['족', null, '族, un clan']] },
  '주말에': { en: 'en el fin de semana', parts: [['주', null, '週, una semana'], ['말', null, '末, el final'], ['에', null, 'en']] },
  '매일': { en: 'todos los días', parts: [['매', null, '每, cada'], ['일', null, '日, un día']] },
  '내일': { en: 'mañana (el día que viene)', parts: [['내', null, '來, que viene'], ['일', null, '日, un día']], note: 'El día que viene. 오늘, hoy, y 어제, ayer, son palabras puramente coreanas.' },
  '생일이': { en: 'un cumpleaños', parts: [['생', null, '生, nacer'], ['일', null, '日, un día'], ['이', null, '(el sujeto)']] },
  '월요일': { en: 'lunes', parts: [['월', null, '月, la luna'], ['요일', null, '曜日, un día de la semana']], note: 'En español también: lunes es el día de la luna. Los días coreanos son la luna, el fuego, el agua, la madera, el metal, la tierra y el sol.' },
  '화요일': { en: 'martes', parts: [['화', null, '火, fuego'], ['요일', null, 'un día de la semana']] },
  '수요일': { en: 'miércoles', parts: [['수', null, '水, agua'], ['요일', null, 'un día de la semana']] },
  '목요일': { en: 'jueves', parts: [['목', null, '木, madera, un árbol'], ['요일', null, 'un día de la semana']] },
  '금요일': { en: 'viernes', parts: [['금', null, '金, metal, oro'], ['요일', null, 'un día de la semana']] },
  '토요일': { en: 'sábado', parts: [['토', null, '土, tierra'], ['요일', null, 'un día de la semana']] },
  '일요일': { en: 'domingo', parts: [['일', null, '日, el sol'], ['요일', null, 'un día de la semana']] },
  '일주일': { en: 'una semana', parts: [['일', null, '一, uno'], ['주', null, '週, una semana'], ['일', null, '日, un día']], note: 'Una semana de días. 이 주일, dos semanas.' },
  '편의점': { en: 'una tienda de conveniencia', parts: [['편', null, '便, cómodo'], ['의', null, '宜, adecuado'], ['점', null, '店, una tienda']], note: '점, una tienda, está en 서점, una librería, y 백화점, una tienda departamental: la tienda de las cien mercancías.' },
  '식당': { en: 'un restaurante', parts: [['식', null, '食, comer'], ['당', null, '堂, una sala']] },
  '노래방': { en: 'un cuarto de karaoke', parts: [['노래', null, 'una canción (puramente coreana)'], ['방', null, '房, un cuarto']], note: 'También 찜질방, baños de vapor y sauna, y PC방, un local de computadoras para jugar.' },
  '스페인어': { en: 'el español (el idioma)', parts: [['스페인', null, 'España (del inglés Spain)'], ['어', null, '語, un idioma']], note: 'El país y 어, un idioma. Corea del Sur también conoce a España con un nombre más antiguo, hecho con caracteres chinos: 서반아.' },
  '공항버스': { en: 'el autobús del aeropuerto', parts: [['공', null, '空, el cielo'], ['항', null, '港, un puerto'], ['버스', null, 'un autobús (del inglés)']] },
  '여권': { en: 'un pasaporte', parts: [['여', null, '旅, viajar'], ['권', null, '券, un boleto']], note: 'Un boleto de viaje. 여행, un viaje, lleva la misma 여.' },
  '여행': { en: 'un viaje, viajar', parts: [['여', null, '旅, viajar'], ['행', null, '行, ir']] },
  '운동해요': { en: 'hago ejercicio', parts: [['운', null, '運, mover'], ['동', null, '動, movimiento'], ['해요', null, 'hago']] },
  '등산해요': { en: 'voy a la montaña', parts: [['등', null, '登, subir'], ['산', null, '山, una montaña'], ['해요', null, 'hago']] },
  '출근해요': { en: 'voy al trabajo', parts: [['출', null, '出, salir'], ['근', null, '勤, trabajo'], ['해요', null, 'hago']], note: 'Salir a trabajar. 퇴근, salir del trabajo, es retirarse del trabajo; 야근, trabajar de noche.' },
  '퇴근해요': { en: 'salgo del trabajo', parts: [['퇴', null, '退, retirarse'], ['근', null, '勤, trabajo'], ['해요', null, 'hago']] },
  '야근해요': { en: 'trabajo hasta tarde', parts: [['야', null, '夜, la noche'], ['근', null, '勤, trabajo'], ['해요', null, 'hago']] },
  '감기에': { en: 'un resfriado', parts: [['감', null, '感, sentir, contagiarse'], ['기', null, '氣, el aire'], ['에', null, 'a, en']], note: 'Contagiarse de algo del aire. 감기에 걸렸어요: me agarró un resfriado.' },
  '구급차': { en: 'una ambulancia', parts: [['구', null, '救, rescatar'], ['급', null, '急, urgente'], ['차', null, '車, un carro']], note: '차, un carro, está en 기차, un tren, y 자동차, un automóvil: el carro que se mueve solo.' },
  '전화': { en: 'un teléfono, una llamada', parts: [['전', null, '電, eléctrico'], ['화', null, '話, plática']], note: 'Plática eléctrica. 전화번호, un número de teléfono; 전기, la electricidad.' },
  '전화번호가': { en: 'el número de teléfono', parts: [['전화', null, 'un teléfono'], ['번호', null, '番號, un número'], ['가', null, '(el sujeto)']] },
  '시장': { en: 'un mercado', parts: [['시', null, '市, un mercado, una ciudad'], ['장', null, '場, un lugar']] },
  '축하해요': { en: 'felicidades', parts: [['축', null, '祝, bendecir'], ['하', null, '賀, felicitar'], ['해요', null, 'hago']] },
  '최고예요': { en: 'es lo mejor', parts: [['최', null, '最, lo más'], ['고', null, '高, alto'], ['예요', null, 'es']] },
  '중요해요': { en: 'es importante', parts: [['중', null, '重, pesado'], ['요', null, '要, necesario'], ['해요', null, 'es']] },
  '위험해요': { en: 'es peligroso', parts: [['위', null, '危, peligro'], ['험', null, '險, empinado'], ['해요', null, 'es']] },
  '도착했어요': { en: 'ya llegué', parts: [['도', null, '到, alcanzar'], ['착', null, '着, llegar'], ['했어요', null, 'hice']] },
  '예약했어요': { en: 'hice una reservación', parts: [['예', null, '豫, de antemano'], ['약', null, '約, una promesa'], ['했어요', null, 'hice']], note: 'Una promesa hecha de antemano. 약속, una promesa, lleva la misma 약.' },
  '약속해요': { en: 'lo prometo', parts: [['약', null, '約, comprometerse'], ['속', null, '束, atar'], ['해요', null, 'hago']] },
  '김치': { en: 'kimchi', parts: [['침채', null, '沈菜, verduras remojadas']], note: 'Una palabra antigua para verduras remojadas en agua con sal, que con los siglos se gastó hasta quedar en 김치.' },
  '비빔밥': { en: 'bibimbap', parts: [['비빔', null, 'mezclar (puramente coreana, de 비비다, mezclar)'], ['밥', null, 'arroz cocido, una comida']] },
  '수고하셨습니다': { en: 'gracias por su trabajo', parts: [['수', null, '受, recibir'], ['고', null, '苦, dificultad'], ['하셨습니다', null, 'usted hizo (con respeto, formal)']], note: 'Usted cargó con lo difícil. Se dice al final del día, y a quien te hizo un trabajo.' },
  '화이팅': { en: '¡ánimo! ¡tú puedes!', parts: [['fighting', 'fighting', 'inglés']], note: 'Del inglés fighting, pelear: una porra para un equipo, un examen, un día difícil.' },
  '핸드폰을': { en: 'un teléfono celular', parts: [['핸드', null, 'mano (del inglés hand)'], ['폰', null, 'teléfono (del inglés phone)'], ['을', null, '(el objeto)']], note: 'Una palabra inglesa hecha en Corea: un teléfono de mano.' },
};

// Familias de palabras que comparten una sílaba del chino: si la conoces, puedes adivinar la palabra.
window.ROOTS = [
  { root: '국 (國)', en: 'un país', words: [['한국', null, 'Corea'], ['미국', null, 'Estados Unidos: el país hermoso'], ['중국', null, 'China: el país de en medio'], ['영국', null, 'Inglaterra'], ['외국', null, 'el extranjero: un país de afuera']] },
  { root: '어 (語)', en: 'un idioma', words: [['한국어', null, 'el coreano'], ['영어', null, 'el inglés'], ['중국어', null, 'el chino'], ['일본어', null, 'el japonés'], ['외국어', null, 'un idioma extranjero']] },
  { root: '학 (學)', en: 'aprender', words: [['학교', null, 'una escuela'], ['학생', null, 'un estudiante'], ['대학교', null, 'una universidad: la escuela grande'], ['방학', null, 'las vacaciones de la escuela: soltar el estudio']] },
  { root: '일 (日)', en: 'un día; el sol', words: [['매일', null, 'todos los días'], ['내일', null, 'mañana: el día que viene'], ['생일', null, 'un cumpleaños'], ['일요일', null, 'domingo: el día del sol']] },
  { root: '실 (室)', en: 'un cuarto', words: [['화장실', null, 'el baño: el cuarto del maquillaje'], ['욕실', null, 'el cuarto de la regadera'], ['교실', null, 'un salón de clases'], ['사무실', null, 'una oficina: el cuarto de los asuntos']] },
  { root: '차 (車)', en: 'un carro, un vehículo', words: [['자동차', null, 'un automóvil: se mueve solo'], ['기차', null, 'un tren: un carro de vapor'], ['구급차', null, 'una ambulancia'], ['주차장', null, 'un estacionamiento']] },
  { root: '근 (勤)', en: 'trabajo', words: [['출근', null, 'ir al trabajo'], ['퇴근', null, 'salir del trabajo'], ['야근', null, 'trabajar hasta tarde: trabajo de noche']] },
  { root: '점 (店)', en: 'una tienda', words: [['편의점', null, 'una tienda de conveniencia'], ['서점', null, 'una librería'], ['백화점', null, 'una tienda departamental'], ['본점', null, 'la tienda principal']] },
  { root: '인 (人)', en: 'una persona', words: [['한국인', null, 'una persona coreana'], ['외국인', null, 'una persona extranjera'], ['미국인', null, 'una persona de Estados Unidos'], ['인기', null, 'la popularidad: el ánimo de la gente']] },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
