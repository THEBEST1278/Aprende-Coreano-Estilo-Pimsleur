# Aprende coreano de oído

*귀로 배우는 한국어*

Un curso de **coreano** (el de Seúl) gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan coreano. Los
hispanohablantes empiezan con ventaja: **la ㄹ es la r de *cara*, y las tensas ㄲ, ㄸ, ㅃ se parecen a la c, la t y
la p del español**. Por eso el curso dedica el oído a lo que cambia: las consonantes con soplo de aire (*달*, la
luna; *탈*, una máscara; *딸*, una hija), dos vocales nuevas (ㅓ y ㅡ), y el **hangul**, que se aprende en unos días.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Letras.** El hangul, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación** que escribe lo que se dice, sílaba por sílaba: 감사합니다 es *gam-sa-ham-ni-da*.
- **Letras:** el hangul completo, con cada sonido comparado con el español.
- **Letras › Cambios:** cómo cambian las letras cuando se juntan las sílabas: 한국어 se dice *han-gu-geo*.
- **Escuchar › Sonidos difíciles:** 달, 탈 o 딸; ㅓ u ㅗ; n o ng.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta muestra cómo se dice, qué significa y de
  dónde viene.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (coreano → español, entrena el oído) y *¿Cómo se dice…?* (español → coreano, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Minjun y Seoyeon ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto de sonidos hecho para el curso, *Arirang* y *Tres osos*.
- **Familias de palabras:** las que comparten una sílaba del chino: 학교, 학생, 대학교.

### Las voces

Las voces son las voces neuronales de Microsoft, InJoon (aquí Minjun) y SunHi (Seoyeon), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **40 unidades (A1 y A2)**: 559 frases, 37 conversaciones, frases nuevas para escuchar, 3 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del coreano
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          el hangul, para la pestaña Letras
app/tones.js            la página Cambios, y las palabras de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        de dónde viene cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'un té, por favor', '차 주세요.', '[차], el té; también un carro.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
