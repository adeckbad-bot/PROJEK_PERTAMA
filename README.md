# PROJEK_PERTAMA — Zulaikha Pulang ke Rumah / Zulaikha's Journey Home

An educational story game for children aged 4–6, in **Bahasa Melayu and English**.

Based on the series **"Zulaikha: The Journey Between Worlds"**. After her adventures with
Gebu and the Blue Fairy (Pari-Pari Biru), Zulaikha travels back home through the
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
  Tap 🔊 to hear it again. In BM every sentence uses a recorded Malaysian voice (made with
  ElevenLabs). English uses the device's built-in voice.
- **No losing:** a wrong answer just says "Cuba lagi!" / "Try again!".
- **New questions every time** you play.
- **Saves progress** on the device, so children can continue later.
- Works on tablets, phones and computers. No internet needed after it loads.

## How to play
Open `index.html` in a web browser (Chrome, Safari or Edge).

## How to change the story
All the words are in **`js/story.js`**:
- `CREATURE` — the creature's name: **Gebu** ("soft and fluffy").
- `style` on each place — which art style Zulaikha has there (`3d`, `anime` or `storybook`), like the series.
- `PROLOGUE` — the opening story.
- `WORLDS` — each place: its name, story lines and question type.
- `EPILOGUE` — the ending at home.

The pictures in `images/` are cut out from the series: the Blue Fairy and Gebu from the
character sheets, and Zulaikha in three styles (3D, anime, storybook) from frames of the videos.
The paths are set in `IMAGES` at the top of `js/art.js`.

## Story videos
Each story line can play a short video clip from the series (see `SKRIP_VIDEO.md`).
Clips go in the `videos/` folder, named like `01-pembukaan-1.mp4` (video 1, clip 1).
A clip only plays once its name is added to `VIDEOS_READY` in `js/story.js`; until then
that line shows the drawn scene. The line's text is shown under the video as a subtitle in
BM or EN, and children can tap **Tonton lagi / Watch again**.

## Recorded Malay voice
Every sentence the game reads aloud in BM has a recording in `audio/ms/`. The list of
sentences and their files is in `js/voice.js`. If you change a sentence in `js/story.js`,
that sentence has no recording any more and the game uses the device's own voice for it,
until a new recording is made and added to `js/voice.js`.

## Files
- `index.html` — the page
- `css/style.css` — colours and layout
- `js/story.js` — story text and questions
- `js/art.js` — drawings of the characters and shapes
- `js/game.js` — how the game works
- `videos/` — story video clips
- `audio/ms/` and `js/voice.js` — recorded Malay voice
- `SKRIP_VIDEO.md` — video scripts and Google Flow prompts
