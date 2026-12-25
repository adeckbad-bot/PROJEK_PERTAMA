# Flow prompts: Soket Teleskopik

Make 4 clips in Google Flow. Settings for all of them: **9:16 (portrait)**, **8 seconds**, **Fast** mode (cheaper on credits).
Download each one, rename it exactly as shown, and put it in `projects/soket-teleskopik/clips/`.
The next `python -m autoedit render projects/soket-teleskopik` switches to the Flow clips automatically.

Generate 2 takes of each and keep the best one. Reject a take if hands, faces or the socket look distorted.
**Download at 720p (original) or 1080p (upscaled).** A 360p download looks blurry once it's stretched to full screen.

---

## 1. `flow_01_masalah.mp4` (0–8s, hook + problem)
**Mode:** Text to Video

The story: **the wall socket is low, near the floor, hidden behind furniture, and the plug can't reach it.**
Keep the camera static, show the furniture and the gap behind it, and make sure the hand clearly doesn't reach.
Pick one furniture version. Each one can also be its own video with its own hook (see the note at the bottom).

**A. Bed (matches the current hook "Soket tersorok belakang katil?")**
```
Vertical 9:16 video. Static camera, side view of a wooden bed pushed tight against a bedroom wall. A white British-style three-pin wall socket with a switch sits low on the wall near the floor, hidden behind the headboard, barely visible in the dark gap. A man kneels on the mattress, leans over the top of the headboard and reaches one arm straight down into the narrow gap holding a white phone charger plug. His hand stops far above the socket and cannot reach it. He pulls his arm back up. Dim warm bedside lamp light, photorealistic, natural hands. No text, no captions, no logos.
```

**B. Sofa**
```
Vertical 9:16 video. Static camera, side view of a fabric sofa pushed against a living room wall. A white British-style three-pin wall socket with a switch sits low on the wall near the floor, hidden behind the sofa. A hand reaches over the sofa backrest and down into the narrow gap behind it holding a white phone charger plug, feeling blindly for the socket. The hand cannot reach it and slowly pulls back out. Soft evening light, photorealistic, natural hands. No text, no captions, no logos.
```

**C. Cabinet / TV console**
```
Vertical 9:16 video. Static camera, low angle, side view of a heavy wooden TV cabinet pushed against a living room wall. A white British-style three-pin wall socket with a switch sits low on the wall near the floor, hidden behind the cabinet. A hand tries to squeeze a white charger plug into the narrow gap between the cabinet and the wall. The plug gets stuck in the gap and cannot reach the socket. The hand pulls back. Soft daylight, photorealistic, natural hands. No text, no captions, no logos.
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

## 4. `flow_04_atas_katil.mp4` (28–30s, "sampai paras atas katil")
**Mode:** Frames to Video. Upload **`flow/frame_atas_katil.jpg`** as the starting frame.

```
Slow, smooth camera push-in toward the white socket strip mounted on the wall above the bedside table, next to the headboard. Gentle morning sunlight slowly brightens the wall. Calm, tidy bedroom. Keep the socket strip, the bedside table, the lamp and the headboard exactly as they are, do not change their shape or add anything. Photorealistic. No text, no logos.
```

---

## Rules
- Clips 1–2 must not show the product. The real product only appears in the real photos.
- Clips 3 and 4 are only allowed to move the camera and the light. If Veo changes the socket's shape or adds sockets, reject that take.
- Veo's own audio is removed automatically, so it doesn't matter what it sounds like.

## More videos from the same clips
Each furniture version of clip 1 can become its own video. Same voice structure, new hook:
- A (bed): "Soket tersorok belakang katil?"
- B (sofa): "Soket tersorok belakang sofa?"
- C (cabinet): "Soket tersorok belakang kabinet TV?"

Clips 2–4 and the product photos are shared, so each extra video only needs one new Flow clip.
