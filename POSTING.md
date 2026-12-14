# Auto-post runbook (for Claude)

Run this after `python -m autoedit render-all`. Claude does the uploading and
scheduling through the Google Drive and Metricool connectors.

## Steps

1. `python -m autoedit queue` → shows the posts in `posting/queue.json`.
2. For each entry (oldest first):
   1. **Host the video.** Upload `entry.video` to Google Drive (`create_file`,
      `contentMimeType: video/mp4`, `disableConversionToGoogleType: true`),
      then `share_file` with `permissionId: anyoneWithLink`, `role: reader`.
      Media URL = `https://drive.google.com/uc?export=download&id=<fileId>`.
      The Drive connector accepts about **7.5 MB** per upload. If the video is bigger, set
      `crf = 28`–`30` in that product's `[video]` and render again, or switch to R2.
   2. `python -m autoedit payload <id> --media-url <URL>` → the `info` JSON.
   3. Metricool `createScheduledPost` with `blogId = entry.brand_id`,
      `date = entry.date`, `info = <payload>`.
   4. `python -m autoedit mark <id> --metricool-id <data.id> --media-url <URL>`.
3. Commit `posting/ledger.json` so the next session knows what has been posted.

## Rules (account health)

- Never post the same video to more than one account. One product maps to one account (`[posting] akaun`).
- Keep `isAiGenerated` / `isAigc` on. The payload does this automatically.
- If an entry has a `warning` (caption over 500 characters for Threads), shorten
  `[caption]` and render again before posting.
- Use `--draft` while testing. Drafts don't publish on their own.
