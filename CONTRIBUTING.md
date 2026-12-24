# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday polite Korean (*-요*), as in Seoul.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Korean, note in Spanish, parts)`. Korean inside a
  note goes in [square brackets], and the Korean voice says it.
- **Gender:** in the Spanish, `{m|f}` changes with the learner, `{>m|f}` with the person they talk to. In the
  Korean only the names change.
- **The pronunciation guide** is not typed by hand: `app/lang.js` makes it from the spelling (Revised
  Romanization, spelling what is said). Fix a wrong one in its `SAID` table.
- **Check your work:** `node tools/check_course.js` catches duplicates and words without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
