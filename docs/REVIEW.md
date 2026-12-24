# Checking the Korean (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Korean is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-Korean-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would people in Korea actually say it this way?** The course teaches everyday spoken Korean in the *-요*
   style, with the formal *-ㅂ니다* only in set phrases.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide** under each phrase (*감사합니다*, *gam-sa-ham-ni-da*). It is made by rules in
   [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there, spelled the way it
   is said (`'경찰서': '경찰써'`).
4. **The computer voice.** Listen in the app: if a voice says a word wrong, note it. Your recording (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look: the letters in [app/letters.js](../app/letters.js) and how each sound is compared with
Spanish, the sound changes and sound sets in [app/tones.js](../app/tones.js), the new sentences in
[app/drills.js](../app/drills.js), the word stories in [app/etymology.js](../app/etymology.js), the songs in
[app/songs.js](../app/songs.js) and the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `sir`, `auntie` | 사장님! and 이모! to call a shopkeeper or a woman serving: still what people say, and polite enough for a foreigner? |
| `honorific` | 말 편하게 하세요: natural for "please speak casually"? Or 말 놓으세요? |
| `first-meet` | 잘 부탁드립니다: right for a first meeting at work, as the note says? |
| `hang-up` | 네, 들어가세요 to end a phone call: natural? |
| `pour` | 제가 따라 드릴게요: what a younger person says when pouring for an older one? |
| `good-luck` | 화이팅! (spelled 파이팅 in the dictionary): which spelling should the course teach? |
| `depends` | 경우에 따라 달라요: or just 그때그때 달라요 in speech? |
| `discount` | 좀 깎아 주세요: fine at a market, and rude in a shop? |
| `arirang` (song) | The first verse as most people sing it? |
| `bears` (song) | 곰 세 마리: the words as children sing them? |
| `sounds` (song) | 달, 탈, 딸: a chant written for this course. Natural? |
| the guide | ㅅ before *i* or *y* written *sh* (*shi-gan*), tense consonants doubled (*hak-kkyo*), and the particle 의 as *e*: is that how you would teach it? |
| the guide | Tensing that isn't written: any word where the guide says a plain consonant that people say tense (like *문법* *mun-ppeop*)? |
