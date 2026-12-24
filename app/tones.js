// Los sonidos del coreano, para Letras › Sonidos que cambian y Escuchar › Sonidos difíciles.
//
// El coreano no tiene tonos ni una sílaba fuerte, así que las herramientas de tonos del motor (del curso de
// tailandés) quedan apagadas: check() nunca encuentra uno. Lo que se usa aquí:
//   CHANGES      cómo una letra se dice distinto de como se escribe cuando empieza la sílaba siguiente
//                (한국어 se dice 한구거): una tarjeta cada una en Sonidos que cambian
//   SOUNDS       pares y tríos de palabras a un sonido de distancia, para Escuchar › Sonidos difíciles:
//                sobre todo las tres clases de k, t, p, ch y s (normal 달, con aire 탈, tensa 딸), y
//                ㅓ u ㅗ, ㅡ o ㅜ, n o ng al final
//   KINDS        sus etiquetas en la página Escuchar
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];

  // Lo que no se dice letra por letra. Cada tarjeta: la regla, y palabras para oírla.
  const CHANGES = [
    { key: 'link', title: 'Una letra del final se pasa a la vocal', note: 'Cuando la sílaba que sigue empieza con ㅇ (muda), la última letra de la anterior se pasa y la empieza: 한국어 se dice 한구거, han-gu-geo; 음악 es 으막, eu-mak. El español hace lo mismo en los amigos: lo-sa-mi-gos.',
      words: [W('한국어', 'el coreano (el idioma)'), W('음악', 'la música'), W('이름이', 'el nombre (como sujeto)'), W('읽어요', 'leo')] },
    { key: 'seven', title: 'Solo siete sonidos al final', note: 'Al final de una palabra, o antes de otra consonante, una letra se corta y se dice como uno de siete sonidos: k, n, t, l, m, p o ng. Así que ㅅ, ㅈ, ㅊ, ㅌ y ㅎ terminan todas en una t que casi no se oye: 옷 ot, 꽃 kkot, 낮 nat. Los labios o la lengua cierran y paran, sin soltar el sonido.',
      words: [W('옷', 'la ropa'), W('꽃', 'una flor'), W('밖', 'afuera'), W('앞', 'el frente'), W('낮', 'el día (cuando hay luz)')] },
    { key: 'nasal', title: 'k, t, p antes de n o m se vuelven ng, n, m', note: 'Una k, t o p al final de una sílaba se vuelve ng, n o m cuando la siguiente empieza con n o m: 합니다 se dice 함니다, ham-ni-da; 작년 장년, jang-nyeon; 끝나요 끈나요, kkeun-na-yo.',
      words: [W('감사합니다', 'gracias'), W('작년', 'el año pasado'), W('끝나요', 'se acaba'), W('십만', 'cien mil')] },
    { key: 'tense', title: 'Después de k, t, p: un sonido tenso', note: 'Después de k, t o p, la ㄱ ㄷ ㅂ ㅅ ㅈ que sigue se dice tensa, como si se escribiera ㄲ ㄸ ㅃ ㅆ ㅉ: 학교 se dice 학꾜, hak-kkyo; 식당 식땅, shik-ttang. La guía dobla la letra.',
      words: [W('학교', 'una escuela'), W('식당', 'un restaurante'), W('있습니다', 'hay (formal)'), W('먹고', 'come y…')] },
    { key: 'h', title: 'ㅎ: un soplo, o nada', note: 'Junto a una ㄱ, ㄷ, ㅂ o ㅈ, la ㅎ se junta en un solo sonido con aire: 좋다 se dice 조타, jo-ta; 축하해요 추카해요, chu-ka-hae-yo. Antes de una vocal, una ㅎ final no se dice: 좋아요 es 조아요, jo-a-yo; 괜찮아요 괜차나요.',
      words: [W('좋아요', 'es bueno; me gusta'), W('괜찮아요', 'está bien'), W('축하해요', 'felicidades'), W('따뜻해요', 'está templado')] },
    { key: 'l', title: 'n y l', note: 'ㄴ y ㄹ juntas se dicen las dos l: 연락 se dice 열락, yeol-lak, una llamada; 설날 설랄, seol-lal, el Año Nuevo. Después de m o ng, una ㄹ se dice n: 음료 음뇨, eum-nyo, una bebida.',
      words: [W('연락', 'un contacto, una llamada'), W('설날', 'el Año Nuevo lunar'), W('음료', 'una bebida'), W('몰라요', 'no sé')] },
    { key: 'chi', title: 'ㄷ, ㅌ antes de 이: j, ch', note: 'Una ㄷ o ㅌ final antes de 이 se dice ㅈ o ㅊ: 같이, juntos, se dice 가치, ga-chi; 끝이 끄치.',
      words: [W('같이', 'juntos'), W('굳이', 'a propósito, sin necesidad'), W('해돋이', 'el amanecer')] },
    { key: 'ui', title: 'Los tres sonidos de 의', note: '의 al principio de una palabra es ui, un eu-i rápido: 의사, un doctor. Después de una consonante, o dentro de una palabra, es solo i: 희망 히망, la esperanza; 회의 회이, una reunión. Como la palabra de, después de un sustantivo, se dice 에, e: 저의 저에, mi.',
      words: [W('의사', 'un doctor'), W('희망', 'la esperanza'), W('회의', 'una reunión'), W('저의', 'mi (formal)')] },
  ];

  // Palabras a un sonido de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'dal', kind: 'three', title: '달, 탈 o 딸', words: [W('달', 'la luna'), W('탈', 'una máscara'), W('딸', 'una hija')] },
    { key: 'bul', kind: 'three', title: '불, 풀 o 뿔', words: [W('불', 'el fuego'), W('풀', 'el pasto; el pegamento'), W('뿔', 'un cuerno')] },
    { key: 'jada', kind: 'three', title: '자다, 차다 o 짜다', words: [W('자다', 'dormir'), W('차다', 'patear; estar frío'), W('짜다', 'estar salado')] },
    { key: 'gong', kind: 'puff', title: '공 o 콩', words: [W('공', 'una pelota'), W('콩', 'un frijol')] },
    { key: 'bi', kind: 'puff', title: '비 o 피', words: [W('비', 'la lluvia'), W('피', 'la sangre')] },
    { key: 'gae', kind: 'tense', title: '개 o 깨', words: [W('개', 'un perro'), W('깨', 'el ajonjolí')] },
    { key: 'gul', kind: 'tense', title: '굴 o 꿀', words: [W('굴', 'una ostra; una cueva'), W('꿀', 'la miel')] },
    { key: 'bang', kind: 'tense', title: '방 o 빵', words: [W('방', 'un cuarto'), W('빵', 'el pan')] },
    { key: 'sal', kind: 'tense', title: '살 o 쌀', words: [W('살', 'la carne del cuerpo; años de edad'), W('쌀', 'el arroz crudo')] },
    { key: 'sada', kind: 'tense', title: '사다 o 싸다', words: [W('사다', 'comprar'), W('싸다', 'ser barato')] },
    { key: 'geogi', kind: 'vowel', title: '거기 o 고기', words: [W('거기', 'ahí'), W('고기', 'la carne')] },
    { key: 'seom', kind: 'vowel', title: '섬 o 솜', words: [W('섬', 'una isla'), W('솜', 'el algodón')] },
    { key: 'geul', kind: 'vowel', title: '글 o 굴', words: [W('글', 'la escritura'), W('굴', 'una ostra')] },
    { key: 'deul', kind: 'vowel', title: '들 o 둘', words: [W('들', 'un campo'), W('둘', 'dos')] },
    { key: 'ban', kind: 'final', title: '반 o 방', words: [W('반', 'la mitad; una clase'), W('방', 'un cuarto')] },
    { key: 'san', kind: 'final', title: '산 o 상', words: [W('산', 'una montaña'), W('상', 'una mesa; un premio')] },
    { key: 'gang', kind: 'final', title: '강 o 간', words: [W('강', 'un río'), W('간', 'el hígado; lo salado')] },
    { key: 'bap', kind: 'final', title: '밥 o 박', words: [W('밥', 'el arroz, una comida'), W('박', 'una calabaza')] },
  ];
  const KINDS = { three: 'normal, con aire o tensa', puff: 'normal o con aire', tense: 'normal o tensa', vowel: 'eo u o, eu o u', final: 'el último sonido' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
