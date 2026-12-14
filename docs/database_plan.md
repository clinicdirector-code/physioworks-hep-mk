# Database and hosting plan

Status: proposal. Nothing here is built yet. Hosting, DNS, and any server code need Karl's approval (AGENTS.md: deploy config and scripts are 1-tap changes).

## The problem it solves

1. **Access codes only work in one browser.** A program is saved in the browser that created it (localStorage). A patient who types the code on their own phone gets "not found" unless they scanned the QR first. A clinician cannot open a code made on another computer.
2. **Testing changes is awkward.** There is no preview link for a branch or pull request, so every change has to be merged before anyone can click through it.
3. **Editing the exercise library needs code.** Cues, phases, and tags live in `exercises.json`, so a clinician cannot fix wording without a developer.

## Recommendation

**Host the site on Netlify, connected to the GitHub repo, and store programs in Netlify Blobs behind two small Netlify Functions.** Keep `exercises.json` and `protocols.json` in GitHub as the source of truth.

Why this over the alternatives:

| Option | Shared codes | Preview link per PR | Keys in the browser | Notes |
|---|---|---|---|---|
| **Netlify + Functions + Blobs** (recommended) | Yes | Yes, automatic | None (the function holds the access) | One service for hosting and storage. Connects to GitHub in a few clicks. |
| Supabase (Postgres) | Yes | No (still need a host) | Public anon key, safe only with row-level security set up correctly | Good if you later want a full database with a table editor. Free projects pause when idle. |
| Cloudflare Pages + Workers KV | Yes | Yes | None | Similar to Netlify; fine choice if the clinic already uses Cloudflare. |
| GitHub as the database | No | No | Would need a write token | Programs would be committed to a public repo. Not suitable. |
| Stay on GitHub Pages only | No | No | None | What we have now. |

## How it would work

- **Saving a program.** The builder sends the same compact payload the share link already uses (exercise ids, doses, edited instructions, phase, next-step text, scrubbed notes) to `POST /api/programs`. The function scrubs it again with `scripts/phi-scrubber.js` rules, rejects anything that still looks like a name, date of birth, phone number, or record number, and stores it under the access code.
- **Opening a code.** The patient page calls `GET /api/programs/PW-XXXXXX` when the code is not on the phone yet. The builder's Open box does the same.
- **Codes.** Move from 4 to 6 characters (about 887 million combinations instead of about 924 thousand) so codes cannot be guessed by trying them in order, and rate-limit lookups in the function.
- **Retention.** Programs expire after 12 months unless reopened.
- **No PHI.** The stored record has no patient fields. The 0-PHI rules in AGENTS.md still apply; if the clinic ever wants to store identifiable data, that is a different project with a BAA, and the PHI lockout gate in AGENTS.md applies first.

## Connected to GitHub

- Every push to `main` deploys the live site.
- Every pull request gets its own preview URL, posted on the PR. Reviewers click through the change before it is merged.
- Later (optional): a simple admin page for the exercise library that saves edits as a pull request, so a clinician can change cues, phases, or tags and Karl approves the PR. An open-source editor such as Decap CMS can do this with GitHub sign-in, so no custom backend is needed.

## Steps

1. Karl creates a Netlify site from `karllange/physioworks-hep` (Netlify: Add new site, Import from GitHub). Build command: none. Publish directory: the repo root.
2. Point `hep.physioworks.clinic` at Netlify (DNS change in the domain registrar) and remove the `CNAME` file from the repo.
3. Add `netlify/functions/programs.js` (save and load) and `netlify.toml` (routes `/api/programs/*` to the function). Code PR, Karl's 1-tap.
4. Builder: save to the API on every auto-save; fall back to localStorage when offline. Patient page: look up the code online when it is not on the phone.
5. Raise codes to 6 characters; old 4-character codes keep working from localStorage and share links.
6. Test on the PR's preview link, then merge.

## Cost

The current site, function calls, and storage for a clinic's programs fit within Netlify's free plan as of this writing. Check the plan limits when the site is created.
