# Flow prompts: Soket Teleskopik

Make 3 clips in Google Flow. Settings for all of them: **9:16 (portrait)**, **8 seconds**, **Fast** mode (cheaper on credits).
Download each one, rename it exactly as shown, and put it in `projects/soket-teleskopik/clips/`.
The next `python -m autoedit render projects/soket-teleskopik` switches to the Flow clips automatically.

Generate 2 takes of each and keep the best one. Reject a take if hands, faces or the socket look distorted.
**Download at 720p (original) or 1080p (upscaled).** A 360p download looks blurry once it's stretched to full screen.

---

## 1. `flow_01_masalah.mp4` (0–8s, hook + problem)
**Mode:** Text to Video. Try option A first.

**Option A: close-up (recommended, more reliable).** No face, so there's no overacting, and the socket is the focus.
```
Vertical 9:16 video. Static camera at floor level, looking into the narrow dark gap between the side of a wooden bed frame and a bedroom wall. A white British-style three-pin wall socket with a switch is mounted low on the wall, deep inside the gap behind the bed. A man's arm reaches into the gap from the right side of the frame, holding a white phone charger plug, and stretches toward the socket. The plug stops a few centimetres short and cannot reach the socket. His fingers strain for a moment, then the arm slowly pulls back out of the gap. Dim warm lamp light, a little dust on the floor, photorealistic, natural hand anatomy. No text, no captions, no logos.
```

**Option B: wide shot with the person.**
```
Vertical 9:16 video. Static camera beside the bed, looking along the gap between the wooden headboard and the bedroom wall. A young Malaysian man in a plain grey t-shirt lies on his stomach on the bed and hangs one arm down into the gap behind the headboard, holding a white phone charger, trying to reach a white three-pin wall socket low on the wall behind the bed. He cannot reach it. He lifts his head and looks mildly annoyed, a small natural sigh, not exaggerated. Warm dim bedside lamp light, photorealistic. No text, no captions, no logos.
```

Why the first version failed: it asked for too many actions at once (kneel, stretch, hold phone, sigh), so Veo dropped
"behind the bed", left the socket out, and overacted the emotion. Keep each clip to **one action, a fixed camera, and the key object in view**.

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
