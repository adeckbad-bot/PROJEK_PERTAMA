# Script factory runbook (for Claude)

1. Fill in the product facts in `projects/<product>/config.toml` under `[produk]`:
   `nama`, `harga`, `sasaran`, `masalah`, `kelebihan`, `bukti`. Only use true facts.
   Claude only writes from these, so a wrong fact turns into a wrong claim.
2. `python -m autoedit brief projects/<product> -n 8` prints the writing brief.
3. Claude writes the scripts exactly as the brief asks (a JSON array), and saves them to a file.
4. `python -m autoedit add-scripts projects/<product> scripts.json`
   - Any RALAT (error) means nothing is saved. Rewrite only the failing scripts and run it again.
     Don't use `--force` to get around a claims error.
   - Amaran (warnings) are saved, but review them (missing CTA, price mismatch).
5. Saved scripts go to `skrip.toml` as v1, v2, ... Adding more later continues the numbering
   and refuses repeated hooks. `--replace` starts fresh.
6. `python -m autoedit render projects/<product>` → then follow POSTING.md.

After 1–2 weeks, check which angle (`sudut`) gets the most views in Metricool.
Ask for more scripts in that angle, and drop the ones that don't work.
