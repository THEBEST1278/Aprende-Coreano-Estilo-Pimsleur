// El hangul, el alfabeto coreano, para la pestaña Letras. Lo hizo en 1443 el rey Sejong para que todos
// pudieran aprender a leer en unos días. Tiene 14 consonantes y 10 vocales básicas, escritas en bloques,
// uno por sílaba: la primera consonante a la izquierda o arriba, la vocal a su lado o abajo, y la
// consonante final al fondo: ㅎ + ㅏ + ㄴ = 한, ㄱ + ㅡ + ㄹ = 글, 한글, hangul.
// Una sílaba que empieza con vocal se escribe con ㅇ, que al principio no suena: 아 es a.
//   th      – la letra, grande en la pantalla (una letra final se muestra en un bloque: 악)
//   name    – lo que dice la voz: el nombre de una consonante (기역), el sonido de una vocal (아)
//   rom     – el nombre en la guía (de app/lang.js)
//   kind    – 'vowel', 'cons', 'puff', 'tense' o 'final' (base: la letra final sola)
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido
//   example – una palabra con ella {th, en}
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letras 1 · Las primeras vocales',
        items: [
          S('vowel', 'ㅏ', '아', 'a', 'ㅏ es la a de casa. Una raya larga con una corta que apunta a la derecha. Una vocal nunca va sola: al empezar una sílaba lleva la ㅇ muda, así que se escribe 아', ex('아이', 'un niño')),
          S('vowel', 'ㅓ', '어', 'eo', 'ㅓ es una sola vocal, no dos: di o con la boca bien abierta y los labios sueltos, sin redondear. La guía la escribe eo. Es la ㅏ volteada hacia la izquierda', ex('어디', 'dónde')),
          S('vowel', 'ㅗ', '오', 'o', 'ㅗ es la o de todo, con los labios redondos. La raya corta apunta hacia arriba', ex('오이', 'un pepino')),
          S('vowel', 'ㅜ', '우', 'u', 'ㅜ es la u de luna. La raya corta apunta hacia abajo', ex('우리', 'nosotros, nuestro')),
          S('vowel', 'ㅡ', '으', 'eu', 'ㅡ es un sonido que el español no tiene: di u, y sin mover la lengua estira los labios como si sonrieras. La guía la escribe eu, pero es una sola vocal. Es una raya plana, como los labios planos', ex('이름', 'un nombre')),
          S('vowel', 'ㅣ', '이', 'i', 'ㅣ es la i de sí. Una raya de pie', ex('이', 'dos; un diente')),
          S('cons', 'ㅇ', '이응', '–', 'ㅇ, el círculo, no suena al empezar una sílaba: solo guarda el lugar de una consonante, así que 아 es nada más a. Al final de una sílaba es ng, la n de tango: 앙 es ang', ex('아이', 'un niño')),
        ],
      },
      {
        key: 'cons1', title: 'Letras 2 · Las primeras consonantes',
        items: [
          S('cons', 'ㄱ', '기역', 'g', 'ㄱ está entre la k y la g: una k suave al empezar una palabra, la g de gato entre vocales. Se llama giyeok', ex('가방', 'una bolsa')),
          S('cons', 'ㄴ', '니은', 'n', 'ㄴ es la n de nada. Dibuja la lengua que toca arriba en la boca. Se llama nieun', ex('나무', 'un árbol')),
          S('cons', 'ㄷ', '디귿', 'd', 'ㄷ está entre la t y la d: una t suave al empezar una palabra, la d de día entre vocales. Es la ㄴ con tapa. Se llama digeut', ex('다리', 'una pierna; un puente')),
          S('cons', 'ㄹ', '리을', 'r / l', 'ㄹ entre vocales es la r de cara, igualita: la guía escribe r. Al final de una sílaba es l. Se llama rieul', ex('우리', 'nosotros, nuestro')),
          S('cons', 'ㅁ', '미음', 'm', 'ㅁ es la m de mamá: un cuadro, como los labios cerrados. Se llama mieum', ex('머리', 'la cabeza; el pelo')),
        ],
      },
      {
        key: 'cons2', title: 'Letras 3 · Más consonantes',
        items: [
          S('cons', 'ㅂ', '비읍', 'b', 'ㅂ está entre la p y la b: una p suave al empezar una palabra, la b de barco entre vocales. Se llama bieup', ex('바다', 'el mar')),
          S('cons', 'ㅅ', '시옷', 's', 'ㅅ es la s de sol; antes de ㅣ y de las vocales con y suena sh, como al pedir silencio: 시 es shi. Se llama shiot', ex('사람', 'una persona')),
          S('cons', 'ㅈ', '지읒', 'j', 'ㅈ no es la jota del español: es una ch suave al empezar una palabra, y entre vocales la y fuerte de yo. La guía la escribe j. Se llama jieut', ex('지도', 'un mapa')),
          S('cons', 'ㅎ', '히읗', 'h', 'ㅎ sí suena: es una jota muy suave, como un suspiro. Entre vocales es muy ligera, y muchas veces casi no se dice. Se llama hieut', ex('하나', 'uno')),
        ],
      },
      {
        key: 'yvowels', title: 'Letras 4 · Las vocales con y',
        items: [
          S('vowel', 'ㅑ', '야', 'ya', 'ㅑ es ya: la ㅏ con otra raya corta. La segunda raya agrega una y, la i de hielo', ex('야구', 'el béisbol')),
          S('vowel', 'ㅕ', '여', 'yeo', 'ㅕ es yeo: una y, y luego la ㅓ, la o abierta', ex('여자', 'una mujer')),
          S('vowel', 'ㅛ', '요', 'yo', 'ㅛ es yo, como la io de radio', ex('요리', 'la cocina, cocinar')),
          S('vowel', 'ㅠ', '유', 'yu', 'ㅠ es yu, como la iu de ciudad', ex('우유', 'la leche')),
        ],
      },
      {
        key: 'puff', title: 'Letras 5 · Con soplo de aire',
        items: [
          S('puff', 'ㅋ', '키읔', 'k', 'ㅋ es una k con un soplo fuerte de aire, que el español no tiene: pon la mano enfrente de la boca y siéntelo. Es la ㄱ con una raya más', ex('커피', 'el café')),
          S('puff', 'ㅌ', '티읕', 't', 'ㅌ es una t con un soplo fuerte de aire. Es la ㄷ con una raya más', ex('토마토', 'un tomate')),
          S('puff', 'ㅍ', '피읖', 'p', 'ㅍ es una p con un soplo fuerte de aire', ex('포도', 'las uvas')),
          S('puff', 'ㅊ', '치읓', 'ch', 'ㅊ es una ch con un soplo fuerte de aire. Es la ㅈ con una raya arriba', ex('차', 'el té; un carro')),
        ],
      },
      {
        key: 'tense', title: 'Letras 6 · Dobles: las tensas',
        items: [
          S('tense', 'ㄲ', '쌍기역', 'kk', 'ㄲ, la ㄱ doble, es una k tensa sin nada de aire: es casi la c de casa, con la garganta más apretada. La guía escribe kk', ex('까치', 'una urraca')),
          S('tense', 'ㄸ', '쌍디귿', 'tt', 'ㄸ es una t tensa sin aire: casi la t de tú, más apretada', ex('딸', 'una hija')),
          S('tense', 'ㅃ', '쌍비읍', 'pp', 'ㅃ es una p tensa sin aire: casi la p de pan, más apretada', ex('빵', 'el pan')),
          S('tense', 'ㅆ', '쌍시옷', 'ss', 'ㅆ es una s tensa y fuerte, con la garganta apretada', ex('싸다', 'ser barato')),
          S('tense', 'ㅉ', '쌍지읒', 'jj', 'ㅉ es una ch tensa sin aire: casi la ch de mucho, más apretada', ex('짜다', 'estar salado')),
        ],
      },
      {
        key: 'vowels2', title: 'Letras 7 · ae y e',
        items: [
          S('vowel', 'ㅐ', '애', 'ae', 'ㅐ es la e de mesa, un poco más abierta. La guía la escribe ae, pero es una sola vocal', ex('개', 'un perro')),
          S('vowel', 'ㅔ', '에', 'e', 'ㅔ es la e de mesa. Hoy casi todos los coreanos dicen ㅐ y ㅔ igual: las distingues por la palabra', ex('네', 'sí')),
          S('vowel', 'ㅒ', '얘', 'yae', 'ㅒ es yae, la ie de cielo', ex('얘기', 'una plática, una historia')),
          S('vowel', 'ㅖ', '예', 'ye', 'ㅖ es ye, la ie de cielo. Después de una consonante muchas veces se dice solo e: 시계 es 시게, un reloj', ex('예', 'sí (cortés)')),
        ],
      },
      {
        key: 'vowels3', title: 'Letras 8 · Las vocales con w',
        items: [
          S('vowel', 'ㅘ', '와', 'wa', 'ㅘ es ㅗ y ㅏ juntas: wa, la ua de cuando', ex('사과', 'una manzana; una disculpa')),
          S('vowel', 'ㅝ', '워', 'wo', 'ㅝ es ㅜ y ㅓ juntas: wo, la uo de cuota, con la o abierta', ex('뭐', 'qué')),
          S('vowel', 'ㅙ', '왜', 'wae', 'ㅙ es ㅗ y ㅐ juntas: wae, la ue de bueno', ex('왜', 'por qué')),
          S('vowel', 'ㅞ', '웨', 'we', 'ㅞ es ㅜ y ㅔ juntas: we, la ue de bueno. Suena igual que ㅙ', ex('스웨터', 'un suéter')),
          S('vowel', 'ㅚ', '외', 'oe', 'ㅚ, ㅗ y ㅣ, hoy se dice we, como ㅙ: 회사 es hwe-sa. La guía escribe oe', ex('회사', 'una empresa, la oficina')),
          S('vowel', 'ㅟ', '위', 'wi', 'ㅟ es ㅜ y ㅣ juntas: wi, la ui de cuidado', ex('귀', 'una oreja')),
          S('vowel', 'ㅢ', '의', 'ui', 'ㅢ es ㅡ y ㅣ juntas, eu-i dicho rápido. Después de una consonante es solo i, y como la palabra de, es e', ex('의사', 'un doctor')),
        ],
      },
      {
        key: 'finals', title: 'Letras 9 · Las letras del final',
        items: [
          S('final', '악', '악', 'k', 'Una consonante abajo del bloque termina la sílaba. ㄱ, ㄲ y ㅋ al final son todas una k que se corta sin soltar el aire', ex('책', 'un libro'), { base: 'ㄱ' }),
          S('final', '안', '안', 'n', 'ㄴ al final es n', ex('산', 'una montaña'), { base: 'ㄴ' }),
          S('final', '앋', '앋', 't', 'ㄷ al final es una t que se corta sin soltar el aire. ㅌ, ㅅ, ㅆ, ㅈ, ㅊ y ㅎ al final se dicen igual', ex('듣다', 'escuchar, oír'), { base: 'ㄷ' }),
          S('final', '앗', '앗', 't', 'ㅅ al final no es s, sino la misma t cortada de ㄷ: 맛 es mat', ex('맛', 'un sabor'), { base: 'ㅅ' }),
          S('final', '알', '알', 'l', 'ㄹ al final es l, con la lengua arriba', ex('물', 'el agua'), { base: 'ㄹ' }),
          S('final', '암', '암', 'm', 'ㅁ al final es m, con los labios bien cerrados', ex('밤', 'la noche; una castaña'), { base: 'ㅁ' }),
          S('final', '압', '압', 'p', 'ㅂ y ㅍ al final son una p que se corta con los labios cerrados, sin soltar el aire', ex('밥', 'el arroz cocido, una comida'), { base: 'ㅂ' }),
          S('final', '앙', '앙', 'ng', 'ㅇ al final es ng, la n de tango. Al principio era muda', ex('강', 'un río'), { base: 'ㅇ' }),
        ],
      },
    ],
  };

  // La guía de los nombres y los ejemplos sale de app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
