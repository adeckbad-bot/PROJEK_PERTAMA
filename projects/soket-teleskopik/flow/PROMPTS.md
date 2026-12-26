# Flow prompts: Soket Teleskopik

Make 4 clips in Google Flow. Settings for all of them: **9:16 (portrait)**, **8 seconds**, **Fast** mode (cheaper on credits).
Download each one, rename it exactly as shown, and put it in `projects/soket-teleskopik/clips/`.
The next `python -m autoedit render projects/soket-teleskopik` switches to the Flow clips automatically.

Generate 2 takes of each and keep the best one. Reject a take if hands, faces or the socket look distorted.
**Download at 720p (original) or 1080p (upscaled).** A 360p download looks blurry once it's stretched to full screen.

---

## Clips 1–2: starting frames first (Nano Banana 3 in Flow)

For each clip: **(1)** make the image in Flow with **Nano Banana 3, 9:16** →
**(2)** paste it to Claude to check (UK 3-pin socket, natural hands, no text) →
**(3)** Frames to Video with that image and the motion prompt below.

Socket wording used everywhere: *white UK-style three-pin (BS 1363) wall socket with a rocker switch*,
so it never comes out as an American or Chinese socket.

## 1. `flow_01_masalah.mp4` (0–8s, hook + problem): pick A, B or C

### A. Bed
**Image prompt (Nano Banana 3, 9:16):**
```
Photorealistic vertical 9:16 photo inside a Malaysian bedroom at night. Side view of a wooden bed pushed tight against a plain light-grey wall. Low on the wall near the floor, deep in the narrow dark gap behind the headboard, a white UK-style three-pin (BS 1363) wall socket with a rocker switch is partly visible. A young Malaysian man in a plain grey t-shirt kneels on the mattress and leans over the top of the headboard, one arm reaching straight down into the gap holding a white phone charger plug; his hand is still clearly far above the socket. Warm dim bedside lamp light, realistic textures, natural hands with five fingers, the socket and the gap clearly readable in the lower half of the frame. No text, no logos, no watermark.
```
**Motion prompt (Frames to Video):**
```
The man pushes his arm a little further down into the gap, straining, but the plug still cannot reach the low socket. He gives up and pulls his arm back up with a small, natural annoyed sigh. Static camera. Keep the room, the bed and the socket exactly as they are. No text.
```

### B. Sofa (dropped: in both takes the hand could reach the socket)
**Image prompt (Nano Banana 3, 9:16):**
```
Photorealistic vertical 9:16 photo of a Malaysian living room in the evening. Side view of a fabric sofa pushed against a plain beige wall. Low on the wall near the floor, hidden in the narrow gap behind the sofa, a white UK-style three-pin (BS 1363) wall socket with a rocker switch is partly visible. A hand and forearm reach over the sofa backrest and down into the gap holding a white phone charger plug; the hand is still well above the socket. Soft warm evening light, realistic textures, natural hand with five fingers, the gap and the socket clearly readable in the lower half of the frame. No text, no logos, no watermark.
```
**Motion prompt (Frames to Video), v2.** The first take failed: the plug went right down next to the socket, so it looked easy to plug in.
```
The hand moves down only a little, stops at the level of the sofa seat cushion, and cannot go any lower because the sofa arm blocks the elbow. The plug never goes below the sofa cushion and never comes near the socket; the socket stays far below, out of reach, near the floor. The fingers wiggle the plug in frustration for two seconds, then the hand lifts back up. The plug keeps its three rectangular UK pins. Static camera. Keep the sofa, the wall and the socket exactly as they are. No text.
```
Old motion prompt (do not use):
```
The hand stretches further down along the narrow gap beside the sofa toward the low wall socket, fingers straining, but the sofa arm stops the arm from going any lower and the plug stays far above the socket. The hand gives up and lifts back up. Static camera. Keep the sofa, the wall and the socket exactly as they are. No text.
```

### C. TV cabinet (v3: top-down view, hand only)
Earlier tries failed because the socket was out in the open, and Veo kept "finishing" the reach.
This version makes reaching physically impossible: the camera looks down into a gap too narrow for the hand,
and the socket sits far below at the bottom. Only a hand is shown, no person.

**Image prompt (Nano Banana 3, 9:16):**
```
Photorealistic vertical 9:16 photo in a Malaysian living room. The camera looks straight down from above into the narrow gap between the back of a low dark wooden TV cabinet and a plain white wall. The gap is only about five centimetres wide. At the very bottom of the gap, about sixty centimetres down near the floor, a white UK-style three-pin (BS 1363) wall socket with a rocker switch is visible on the wall, small and far below. At the top of the gap only a hand is visible, no person and no arm above the wrist: its fingertips hold a white UK three-pin charger plug (three rectangular pins) at the opening of the gap, and the hand is clearly too wide to fit in. A few dusty cables run down the gap. Soft daylight from above, the bottom of the gap slightly darker. Natural hand with five fingers. No text, no logos, no watermark, no TV screen visible.
```
**Motion prompt (Frames to Video):**
```
The fingers push the plug down into the narrow gap; it slips in only a few centimetres before the knuckles hit the cabinet and the wall. The plug hangs there, still far above the socket at the bottom of the gap. The hand wiggles it twice, then pulls it back out. The hand never goes into the gap past the knuckles and the plug never reaches the socket. Static camera looking straight down. Keep the cabinet, the wall, the gap width and the socket exactly as they are. No text.
```

**Approved frame:** `frame_masalah_tv.jpg` (side view, hand only, socket low near the floor).
**Motion prompt for this frame:**
```
The hand lowers the plug only a few centimetres into the gap between the cabinet and the wall, then stops: the wrist is jammed between the cabinet edge and the wall and cannot go any deeper. The plug stays high in the gap, far above the socket near the floor. The fingers wiggle the plug twice in frustration, then the hand lifts it back up and out of the gap. The hand never moves lower than the top half of the cabinet and the plug never comes near the socket. Static camera. Keep the cabinet, the wall, the gap width, the cables and the socket exactly as they are. No text.
```

## 2. `flow_02_wayar.mp4` (10–16s, messy cables)
**Image prompt (Nano Banana 3, 9:16):**
```
Photorealistic vertical 9:16 close-up photo of a cluttered wooden bedside table in a Malaysian bedroom in the evening. A messy knot of tangled white and black charging cables, three phone chargers and adapters, and a crowded white UK three-pin power strip with every outlet used. A phone lies half-buried in the cables. Soft warm lamp light, realistic textures, slightly desaturated colours, shot from slightly above. No text, no logos, no brand names, no watermark.
```
**Motion prompt (Frames to Video):**
```
A hand enters the frame from the bottom and grabs the white cable plugged into the phone, pulls it up, and the whole knot of black and white cables gets dragged along with it, sliding over the phone. The hand stops, the cables still tangled. Static camera, the camera never tilts up to the wall and the wall socket stays out of frame. Keep the power strip, the chargers, the table and everything else exactly as they are. No text.
```

Take 1 used: 0.2–4.6s, slowed to 5.7s (after 4.8s the camera tilted up and showed a non-UK wall socket).

## 3. `flow_03_kemas.mp4` (36–40s, the tidy result + CTA)
**Mode:** Frames to Video. Upload **`flow/frame_kemas.jpg`** as the starting frame.

```
Slow, smooth camera push-in toward the white wall-mounted socket strip. The phone on the desk lights up as it charges, soft afternoon sunlight moves gently across the wall. Calm, tidy, cosy room. Keep the socket strip, cables, tablet and desk exactly as they are, do not change their shape. Photorealistic. No text, no logos.
```

## 4. `flow_04_atas_katil.mp4` (SKIPPED: Veo erased the telescopic pole and turned the product into a flat wall socket; the real photo img9 is used instead) (28–30s, "sampai paras atas katil")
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
