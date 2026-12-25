# Flow prompts: Soket Teleskopik

Make 3 clips in Google Flow. Settings for all of them: **9:16 (portrait)**, **8 seconds**, **Fast** mode (cheaper on credits).
Download each one, rename it exactly as shown, and put it in `projects/soket-teleskopik/clips/`.
The next `python -m autoedit render projects/soket-teleskopik` switches to the Flow clips automatically.

Generate 2 takes of each and keep the best one. Reject a take if hands, faces or the socket look distorted.

---

## 1. `flow_01_masalah.mp4` (0–8s, hook + problem)
**Mode:** Text to Video

```
Vertical 9:16 video. A young Malaysian man in a t-shirt kneels on a bedroom floor at night and stretches his arm into the narrow gap behind a heavy wooden bed frame, trying to reach a wall socket hidden behind it. He holds a phone and a white charging cable in his other hand and sighs in frustration. Warm dim bedside lamp light, realistic home setting, handheld camera, slight push-in. Photorealistic, natural movement. No text, no captions, no logos.
```

## 2. `flow_02_wayar.mp4` (10–16s, messy cables)
**Mode:** Text to Video

```
Vertical 9:16 video. Close-up of a cluttered bedside table covered in tangled white charging cables, several phone chargers and adapters plugged into a crowded power strip. A hand digs through the knot of cables looking for the right charger and pulls one out, dragging the others with it. Soft evening lamp light, slightly desaturated, realistic, slow top-down camera drift. No text, no captions, no logos, no brand names.
```

## 3. `flow_03_kemas.mp4` (36–40s, the tidy result + CTA)
**Mode:** Frames to Video. Upload **`flow/frame_kemas.jpg`** as the starting frame.

```
Slow, smooth camera push-in toward the white wall-mounted socket strip. The phone on the desk lights up as it charges, soft afternoon sunlight moves gently across the wall. Calm, tidy, cosy room. Keep the socket strip, cables, tablet and desk exactly as they are, do not change their shape. Photorealistic. No text, no logos.
```

---

## Rules
- Clips 1–2 must not show the product. The real product only appears in the real photos.
- Clip 3 is only allowed to move the camera and the light. If Veo changes the socket's shape or adds sockets, reject that take.
- Veo's own audio is removed automatically, so it doesn't matter what it sounds like.
