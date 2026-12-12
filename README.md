# PROJEK_PERTAMA — Zulaikha Pulang ke Rumah / Zulaikha's Journey Home

An educational story game for children aged 4–6, in **Bahasa Melayu and English**.

Zulaikha has saved a mysterious creature in a faraway magical world. Now she must travel
back home through five magical places. At each place the child answers 3 easy questions,
and every correct answer moves Zulaikha closer to home.

| Place | What the child learns |
|---|---|
| 🍄 Hutan Cendawan / Mushroom Forest | Counting 1–5 |
| 🌈 Sungai Pelangi / Rainbow River | Colours |
| ⛰️ Gunung Bentuk / Shape Mountain | Shapes |
| 🌻 Taman Huruf / Letter Garden | First letter of a word |
| ⭐ Jambatan Bintang / Star Bridge | Simple adding (up to 5) |
| 🏠 Rumah / Home | Happy ending! |

## Features
- **Two languages:** tap the **BM / EN** button at any time.
- **Reads aloud:** story and questions are spoken, so children who can't read yet can play.
  Tap 🔊 to hear it again. (Uses the device's built-in voice. Malay voice depends on the device.)
- **No losing:** a wrong answer just says "Cuba lagi!" / "Try again!".
- **New questions every time** you play.
- **Saves progress** on the device, so children can continue later.
- Works on tablets, phones and computers. No internet needed after it loads.

## How to play
Open `index.html` in a web browser (Chrome, Safari or Edge).

## How to change the story
All the words are in **`js/story.js`**:
- `CREATURE_NAME` — the mysterious creature's name (currently "Lumi").
- `PROLOGUE` — the opening story.
- `WORLDS` — each place: its name, story lines and question type.
- `EPILOGUE` — the ending at home.

To use your own pictures of Zulaikha and the creature (for example from your Google Flow
series), put them in an `images` folder and set the paths in `IMAGES` at the top of `js/art.js`.

## Files
- `index.html` — the page
- `css/style.css` — colours and layout
- `js/story.js` — story text and questions
- `js/art.js` — drawings of the characters and shapes
- `js/game.js` — how the game works
