// Canciones para la pestaña Canción. Solo palabras de uso libre: un canto de sonidos escrito para esta app,
// y dos canciones tradicionales que todos conocen en Corea: Arirang, la canción popular de todo el país, y
// 곰 세 마리 (Tres osos), la primera que aprenden los niños.
//   sections: líneas de th (coreano), en (significado), gloss: pares [español, coreano] en el orden del
//             español, para que el significado se ilumine palabra por palabra. rom sale de app/lang.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'sounds',
    title: '달, 탈, 딸',
    titleEn: 'El canto de los tres sonidos',
    artist: 'Un canto de sonidos · escrito para esta app',
    source: '',
    video: '',
    about: 'El coreano tiene tres clases de k, t, p y ch: normal, con soplo de aire, y tensa. Con ellas se hacen palabras distintas: 달, la luna; 탈, una máscara; 딸, una hija. La tensa es la más parecida al español. Di cada verso despacio, con una mano enfrente de la boca: solo sientes el aire en la palabra de en medio.',
    sections: [
      { name: 'Canto', lines: [
        { th: '달, 탈, 딸', en: 'la luna, una máscara, una hija', gloss: [['la luna', '달'], ['una máscara', '탈'], ['una hija', '딸']] },
        { th: '불, 풀, 뿔', en: 'el fuego, el pasto, un cuerno', gloss: [['el fuego', '불'], ['el pasto', '풀'], ['un cuerno', '뿔']] },
        { th: '자요, 차요, 짜요', en: 'duermo, está frío, está salado', gloss: [['duermo', '자요'], ['está frío', '차요'], ['está salado', '짜요']] },
        { th: '방에서 빵 먹어요', en: 'como pan en mi cuarto', gloss: [['como', '먹어요'], ['pan', '빵'], ['en mi cuarto', '방에서']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'la luna', th: '달' },
      { id: 'song-mask', en: 'una máscara', th: '탈' },
      { id: 'song-fire', en: 'el fuego; una luz', th: '불' },
    ],
    more: [
      { id: 'song-bread', en: 'el pan', th: '빵' },
    ],
  },
  {
    id: 'arirang',
    title: '아리랑',
    titleEn: 'Arirang',
    artist: 'Una canción popular coreana · tradicional',
    source: '',
    video: '',
    about: 'La canción más conocida de Corea, del Norte y del Sur: se canta en bodas y en partidos de futbol, y la cantaron juntos los dos equipos coreanos cuando desfilaron en los Juegos Olímpicos. Hay cientos de Arirangs; esta es la de cerca de Seúl. Alguien se va por el paso de Arirang, y quien se queda canta: antes de caminar diez li, unos kilómetros, te van a doler los pies. Nadie se pone de acuerdo en qué quiere decir Arirang.',
    sections: [
      { name: 'Verso', lines: [
        { th: '아리랑 아리랑 아라리요', en: 'Arirang, Arirang, arariyo', gloss: [['Arirang, Arirang', '아리랑 아리랑'], ['arariyo', '아라리요']] },
        { th: '아리랑 고개로 넘어간다', en: 'cruzas el paso de Arirang', gloss: [['cruzas', '넘어간다'], ['el paso de Arirang', '아리랑 고개로']] },
        { th: '나를 버리고 가시는 님은', en: 'mi amor, que se va y me deja', gloss: [['mi amor', '님은'], ['que se va', '가시는'], ['y me deja', '나를 버리고']] },
        { th: '십 리도 못 가서 발병 난다', en: 'no llegas a diez li y ya te duelen los pies', gloss: [['no llegas', '못 가서'], ['a diez li', '십 리도'], ['y ya te duelen los pies', '발병 난다']] },
      ] },
    ],
    words: [
      { id: 'song-pass', en: 'un paso entre montañas', th: '고개' },
      { id: 'song-leave', en: 'dejándome', th: '나를 버리고' },
      { id: 'song-foot-sore', en: 'me duelen los pies', th: '발병 난다' },
    ],
  },
  {
    id: 'bears',
    title: '곰 세 마리',
    titleEn: 'Los tres osos',
    artist: 'Una canción infantil coreana · tradicional',
    source: '',
    video: '',
    about: 'La primera canción que aprenden casi todos los niños coreanos, con un bailecito para cada oso. Tres osos viven en una casa: papá oso es gordo, mamá osa es delgada, y el osito bebé es muy lindo. 마리 es la palabra para contar animales.',
    sections: [
      { name: 'Canción', lines: [
        { th: '곰 세 마리가 한 집에 있어', en: 'tres osos están en una casa', gloss: [['tres', '세 마리가'], ['osos', '곰'], ['están', '있어'], ['en una casa', '한 집에']] },
        { th: '아빠 곰, 엄마 곰, 애기 곰', en: 'papá oso, mamá osa, osito bebé', gloss: [['papá oso', '아빠 곰'], ['mamá osa', '엄마 곰'], ['osito bebé', '애기 곰']] },
        { th: '아빠 곰은 뚱뚱해', en: 'papá oso es gordo', gloss: [['papá oso', '아빠 곰은'], ['es gordo', '뚱뚱해']] },
        { th: '엄마 곰은 날씬해', en: 'mamá osa es delgada', gloss: [['mamá osa', '엄마 곰은'], ['es delgada', '날씬해']] },
        { th: '애기 곰은 너무 귀여워', en: 'el osito bebé es muy lindo', gloss: [['el osito bebé', '애기 곰은'], ['es muy lindo', '너무 귀여워']] },
        { th: '으쓱 으쓱 잘한다', en: 'hombros arriba, hombros arriba, ¡muy bien!', gloss: [['hombros arriba, hombros arriba', '으쓱 으쓱'], ['muy bien', '잘한다']] },
      ] },
    ],
    words: [
      { id: 'song-bear', en: 'un oso', th: '곰' },
      { id: 'song-three-animals', en: 'tres (animales)', th: '세 마리' },
      { id: 'song-fat', en: 'gordo (a un amigo)', th: '뚱뚱해' },
      { id: 'song-slim', en: 'delgado (a un amigo)', th: '날씬해' },
    ],
    more: [
      { id: 'song-cute', en: 'muy lindo (a un amigo)', th: '너무 귀여워' },
    ],
  },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción forman una unidad de Palabras, con repetición espaciada como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
