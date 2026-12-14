# autoedit: pipeline edit video affiliate automatik

Masukkan klip dan skrip, dan pipeline ni keluarkan video 9:16 yang siap untuk TikTok, Reels atau Shorts:

- **Suara**: ElevenLabs (dengan timestamp setiap perkataan) atau fail suara sendiri
- **Potongan laju**: klip video/gambar dipotong setiap ~2 saat dan diputar bergilir. Gambar diberi zoom perlahan (Ken Burns).
- **Sarikata gaya TikTok**: 3 perkataan setiap kali, perkataan yang sedang disebut jadi kuning
- **Hook** di atas (2.5 saat pertama), **lencana harga**, dan **CTA** yang berdenyut di hujung
- **Muzik** auto-duck (perlahan bila ada suara)
- **Label "Kandungan dijana AI"** dan caption dengan `#affiliate`, supaya akaun kekal sihat
- Banyak **variasi hook/skrip** untuk satu produk, semuanya di-render sekali gus

Keperluan: Python 3.11+ dan `ffmpeg` (dengan libass). Tiada pakej pip wajib.

## Cara guna

```bash
# 1. buat folder produk
python -m autoedit new botol-air-pintar

# 2. isi projects/botol-air-pintar/config.toml (hook, skrip, harga, voice_id)
#    letak klip AI (Veo/Seedance/Flow) + gambar/video produk sebenar dalam clips/

# 3. suara: pilih SATU
export ELEVENLABS_API_KEY=xxxx          # jana automatik
#   atau letak voice_v1.mp3, voice_v2.mp3 dalam folder produk

# 4. render
python -m autoedit render projects/botol-air-pintar        # semua variasi
python -m autoedit render projects/botol-air-pintar -v v2  # satu variasi
python -m autoedit render-all                              # semua produk
```

Hasil dalam `projects/<produk>/output/`:

| Fail | Isi |
|---|---|
| `<produk>_v1.mp4` | video siap 1080x1920 |
| `<produk>_v1.txt` | caption + hashtag + disclosure, sedia untuk tampal / auto-post |
| `<produk>_v1.json` | metadata (untuk langkah auto-posting nanti) |

## Nota

- **Kredit ElevenLabs tak dibazir.** Suara disimpan dalam `build/` dan hanya dijana semula bila skrip atau tetapan suara berubah.
- Teks dalam `[kurungan]` dalam skrip ialah nota untuk diri sendiri. Ia tak akan dibaca oleh suara.
- Kalau guna fail suara sendiri, sarikata disusun ikut panjang perkataan. Untuk timing yang tepat, `pip install faster-whisper` dan ia akan diguna secara automatik.
- **Font:** letak fail `.ttf` (cth. Montserrat ExtraBold) dalam `assets/fonts/` dan set `font = "Montserrat ExtraBold"` dalam config. Elak emoji dalam teks.
- **Muzik:** guna yang bebas royalti / berlesen sahaja. Untuk TikTok, lebih selamat tambah muzik trending dalam app semasa upload.
- Campurkan footage produk **sebenar** dengan klip AI. Video yang 100% AI biasanya kurang convert.
- Masa upload ke TikTok, hidupkan juga toggle **"AI-generated content"**.

## Struktur

```
autoedit/        kod pipeline (config, tts, captions, media, pipeline, CLI)
templates/produk config.toml contoh
assets/fonts     font tambahan
assets/music     muzik latar
projects/        satu folder untuk setiap produk
```

## Script factory

Fill in the product facts in `[produk]` (pain points, benefits, proof). Then:

```bash
python -m autoedit brief projects/<product> -n 8     # brief -> Claude writes the scripts as JSON
python -m autoedit add-scripts projects/<product> scripts.json
```

Every script is checked before it's saved: medical, income or guaranteed-result claims, fake scarcity, emoji, length (20–45s), and duplicate hooks.
Full steps are in [SCRIPTS.md](SCRIPTS.md).

## Auto-post (Metricool)

1. Copy `accounts.example.toml` to `accounts.toml` and fill in one account per Metricool brand (brand_id, networks, posting times).
2. In each product's `config.toml`, set `[posting] akaun = "<account name>"` and `link = "<affiliate link>"`.
3. `python -m autoedit queue` → posting schedule. After that, Claude uploads and schedules by following [POSTING.md](POSTING.md).
