# For Karl: December 2026 clinical review branch

From Michael (clinic director, PT). Branch `claude/wizardly-ptolemy-dyx4fx` on `clinicdirector-code/physioworks-hep-mk`, already merged with your `main` at `1a48902` (Cloudflare KV codes, Antigravity workflow, GEO metadata). Conflicts were resolved so both your work and this branch keep working.

This touches gated files (`index.html`, `patient.html`, `hep-safety.js`, `scripts/`, `tests/`), so it needs your 1-tap per AGENTS.md. The branch name predates the new `antigravity/*` and `feat/*` rule; rename it on your side if you want.

## What is in it

**Exercise library (289 to 647 active exercises)**
- Every exercise has a COMEBACK phase (1 to 7, color coded) with a phase range, set from Dr. Carson's protocols where they use it. Patient-facing K ("Keep it up") follows phase 7 on the patient page only.
- The December 22 staff clinical audit applied: 574 exercises corrected (stages, joint motions, weight-bearing, chain, doses, names, cues, tags), 70 added (hand therapy, OT, work rehab, push-up progression, running), 31 duplicates retired but kept in the file so old links and saved programs still open. Decisions on staff vs AI disagreements are in `docs/audit-decisions-2026-12.md`.
- Exercise types (Passive, Assisted, Active ROM, Stretch, Resistance, Balance, Plyometric and agility, Gait and cardio, Vestibular, Functional) and contraction (isometric, concentric, eccentric).
- Clinician-only precautions on 164 exercises (never on handouts).
- Spanish, Russian, and Ukrainian for all new text (needs a fluent clinician's review).

**Builder**
- Exercises and Protocols tabs; protocols grouped by body part; filters for area, phase (that phase and easier, or only that phase), type, contraction, and more.
- Folding program setup (precautions, patient instructions, phase and goals).
- Plain-language patient goals for every Dr. Carson protocol phase; phase badge and goals follow the phase picker.
- "Flag for review" on every exercise and a Review list (open count, mark done, CSV).

**Patient page**
- COMEBACK card: C-O-M-E-B-A-C-K tracker, the patient's goals to reach the next phase, and "Learn what COMEBACK means".
- Check-off animation, all-done celebration, and day streak (stored on the phone only).

## Safety engine changes (`hep-safety.js`), signed off by Michael (PT)

1. Abduction and adduction restrictions also cover horizontal abduction and adduction, which the audit's corrected tags use (push-ups, pull-aparts). Can only block more.
2. Under a non-weight-bearing order, a weight-bearing open-chain exercise (standing hip or hamstring work with the working leg free) gets a caution, "only if the patient stands on the other leg, with support", instead of a block. 13 exercises.
3. A multi-direction isometric (doorway isometrics) gets a caution naming the direction to skip when a restriction names only some of its directions.

Tests cover all three. `node tests/run.js`: 38/38. `node scripts/check_protocol_conflicts.js`: 0 blocked, 50 caution.

## Decisions for you

1. **Shared access codes: Supabase or Cloudflare KV.** This branch saves programs to Supabase (`scripts/cloud-sync.js`, `docs/supabase_setup.sql`) when a program is printed or opened in Patient view, after the safety check, with a per-code edit token. Your `functions/api` saves to Cloudflare KV on every autosave. After the merge both run: the patient page and builder Open box try this browser, then Supabase, then `/api/hep`. Pick one and remove the other. The Review list and the weekly review email need Supabase either way.
2. **Hosting.** `functions/api` only runs on Cloudflare Pages; `CNAME` still points GitHub Pages at hep.physioworks.clinic. On GitHub Pages, `/api/hep` returns 404 (harmless, caught).
3. **Drawings.** 388 drawings are still needed (placeholders show until then). `docs/drawing-brief.md` lists them in priority order with prompts. Your Grok/xAI lockout applies, so they need another image tool.
4. **Gemini review.** `/home/box/tools/gemini_review.py` was not available in the environment that built this branch, so that step did not run.

## Test change

`tests/browser.js` now ignores a 404 from `/api/hep` on a plain local server, since that endpoint only exists on Cloudflare Pages. Your `main` failed this test the same way (11/13). With the change the suite is 12/13; the remaining failure is the QR test, which cannot load its library in a sandbox without CDN access.

## Outside the repo

- Supabase project `tqxlzokoraybawwkstyy` (free plan): `programs` and `review_flags` tables are live. The publishable key in `scripts/cloud-sync.js` is public by design; the tables have row level security with no policies and are reached only through functions.
- `docs/weekly-review-email.gs`: a Google Apps Script Michael runs in the clinic Google account to email himself the open review flags every Monday.
