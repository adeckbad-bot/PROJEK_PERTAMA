# PROJEK_PERTAMA — Zulaikha Pulang ke Rumah / Zulaikha's Journey Home

An educational story game for children aged 4–6, in **Bahasa Melayu and English**.

Based on the series **"Zulaikha: The Journey Between Worlds"**. After her adventures with the
Mystery Creature and the Blue Fairy (Pari-Pari Biru), Zulaikha travels back home through the
places from the series. At each place the child answers 3 easy questions, and every correct
answer moves Zulaikha closer to home.

| Place | What the child learns |
|---|---|
| 🌬️ Pulau Angin | Counting 1–5 |
| 🗺️ Kampung Langit / Sky Village | Shapes (the ancient map) |
| 🌉 Dunia Pulau Terapung / Floating Island World | Adding up to 5 (rebuild the bridge) |
| 🌳 Pokok Purba / The Ancient Tree | First letter of a word (the engraving) |
| 🦋 Hutan Ajaib / The Enchanted Forest | Colours (lights for the golden butterfly and Lumi) |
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
- `CREATURE` — the creature's name (it has no name in the series yet, so it is "Makhluk Misteri").
- `PROLOGUE` — the opening story.
- `WORLDS` — each place: its name, story lines and question type.
- `EPILOGUE` — the ending at home.

The Blue Fairy and the creature pictures in `images/` are cut out from the series character sheets.
Zulaikha is drawn in her series outfit. To use a picture of Zulaikha from the series instead,
put it in `images/` and set its path in `IMAGES` at the top of `js/art.js`.

## Files
- `index.html` — the page
- `css/style.css` — colours and layout
- `js/story.js` — story text and questions
- `js/art.js` — drawings of the characters and shapes
- `js/game.js` — how the game works
