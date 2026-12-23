# Database and hosting plan

Status: shared access codes are built with Supabase on the fork branch (see "If the site stays on GitHub Pages" below). The Netlify option is not built. Hosting, DNS, and server code still need Karl's approval (AGENTS.md: deploy config and scripts are 1-tap changes).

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

## If the site stays on GitHub Pages (update, 2026-12-15)

The current plan is to keep hosting on GitHub Pages after the fork merges into `karllange/physioworks-hep`. GitHub Pages only serves files: it cannot run a database or server code. To share access codes across devices and still host on GitHub Pages, use **Supabase** (a hosted Postgres database the browser can call directly). Netlify, above, is still the option to pick if Karl also wants a preview link for every pull request.

Do you need a database at all? Only for one thing today: typing an access code on a phone that never opened the QR code or link. The QR code and share link already carry the whole program. If patients always scan the QR or tap the link, you can skip this.

### Status (2026-12-15)

Built on the fork branch. The Supabase project exists, and its URL and publishable key are in `scripts/cloud-sync.js`. Both are meant to be public. The builder saves a program online when the clinician prints it or opens Patient view, after the safety checks pass. The patient page looks a code up online when it is not on the phone yet. New codes are 6 characters. Old 4-character codes still open from links and QR codes.

### The one step left: create the table (about 2 minutes)

1. Open the project at supabase.com.
2. In the left sidebar, click **SQL Editor** (the icon that looks like a page with `>_` on it).
3. Click **New query** (or the **+** button). A blank text box opens.
4. Open `docs/supabase_setup.sql` in this repo on GitHub, click the **Copy raw file** button, and paste it into the box.
5. Click **Run** (bottom right, or Ctrl+Enter / Cmd+Enter). It should say **Success. No rows returned**.
6. Test: in the builder, print a program (or open Patient view), and look for **Saved online** next to the access code. Then type that code on a phone that has never opened it.

Running the file again is safe. Never share the `service_role` key or the database password.

### Review list table (second SQL step)

The builder's "Flag for review" button and Review list store notes in a `review_flags` table. Run `docs/supabase_review_flags.sql` once in the SQL Editor, the same way as the first file. It also adds the three exercises the December 2026 audit left for review. Until it is run, Review list says it is not set up yet.

### Weekly review email

`docs/weekly-review-email.gs` is a Google Apps Script that runs in the clinic's Google account. Every Monday morning it emails clinic.director@physioworks.clinic the open review flags (new ones listed) and a link to the table. Setup steps are at the top of the file.

### Keeping the free project awake

Free Supabase projects pause after about a week with no activity. Until the clinic uses it daily, an outside monitor can call the database on a schedule. This address runs one small lookup and returns `null` (tested 2026-12-15, HTTP 200):

```
https://tqxlzokoraybawwkstyy.supabase.co/rest/v1/rpc/get_program?p_code=PW-KEEPAL&apikey=sb_publishable_DrAYfDoW8mop-G8Mzgs51w_QBE9wjjc
```

UptimeRobot: Add New Monitor, type HTTP(s), paste the address, and pick any interval (once a day is plenty). The monitor should show Up. This is a workaround: Supabase does not promise that pings count as activity, so check the project is not paused now and then. The paid plan never pauses.

### What to know before you do it

- **Zero PHI still applies.** Store only what the share link already carries (it is scrubbed). Supabase's free plan comes with no BAA, so it must never hold patient names, dates of birth, or anything identifying. The therapist notes box is free text; the scrubber catches common patterns, but clinicians still need to keep names out of it.
- **Anyone with the public key can save a new program.** Without patient data that is a nuisance risk, not a privacy one. They cannot change an existing code: the computer that first saved a code keeps a secret edit token, and only that token can update it. A code opened on another computer shows "Code in use elsewhere" when shared; tap Generate New Code there.
- **Free projects pause when idle.** As of this writing, Supabase pauses free projects after about a week with no activity, and the first visit after that fails until someone resumes it in the dashboard. A clinic using it daily will not hit this. Check the current plan limits on Supabase's pricing page when you set it up.
- **Programs never expire on their own.** Add a monthly cleanup (delete rows older than 12 months) once it is running.

## How it would work (Netlify option)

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
