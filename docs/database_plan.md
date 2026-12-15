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

## If the site stays on GitHub Pages (update, 2026-12-15)

The current plan is to keep hosting on GitHub Pages after the fork merges into `karllange/physioworks-hep`. GitHub Pages only serves files: it cannot run a database or server code. To share access codes across devices and still host on GitHub Pages, use **Supabase** (a hosted Postgres database the browser can call directly). Netlify, above, is still the option to pick if Karl also wants a preview link for every pull request.

Do you need a database at all? Only for one thing today: typing an access code on a phone that never opened the QR code or link. The QR code and share link already carry the whole program. If patients always scan the QR or tap the link, you can skip this.

### Setup steps (about 20 minutes, done by Karl or whoever owns the clinic accounts)

1. Go to supabase.com and sign up with a clinic account (not a personal one), then create an organization named PhysioWorks.
2. New project: name it `physioworks-hep`, pick a US West region, and set a strong database password. Save that password in the clinic password manager. It never goes in the repo or in chat.
3. Open **SQL Editor**, paste the SQL below, and click Run.
4. Open **Project Settings > API** and copy two values: the **Project URL** and the **anon public key**. The anon key is meant to be public; it can only call the two functions below. Do not share the `service_role` key or the database password with anyone, including AI agents.
5. Send the Project URL and anon key to whoever builds the code change (step 6). They can go in the repo.
6. Code change (Karl's 1-tap, since it touches `index.html` and `patient.html`): the builder saves each shared program with `save_program`; the patient page calls `get_program` when a code is not on the phone yet. Codes move from 4 to 6 characters so they cannot be guessed by trying them in order. Old codes keep working from links and QR codes.
7. Test on a phone that has never opened the program: type the code, and the program should load.

```sql
-- Programs keyed by access code. Same scrubbed payload as the share link: no patient fields.
create table public.programs (
  code text primary key check (code ~ '^PW-[A-Z0-9]{4,8}$'),
  payload text not null check (length(payload) < 20000),
  created_at timestamptz not null default now()
);

-- Row level security on, and no policies: the browser cannot list or read the table directly.
alter table public.programs enable row level security;

-- Read one program by its exact code.
create or replace function public.get_program(p_code text)
returns text language sql stable security definer set search_path = public as $$
  select payload from public.programs where code = upper(p_code);
$$;

-- Save a new program. An existing code is never overwritten.
create or replace function public.save_program(p_code text, p_payload text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  insert into public.programs (code, payload) values (upper(p_code), p_payload)
  on conflict (code) do nothing;
  return found;
end;
$$;

revoke all on function public.get_program(text) from public;
revoke all on function public.save_program(text, text) from public;
grant execute on function public.get_program(text) to anon;
grant execute on function public.save_program(text, text) to anon;
```

### What to know before you do it

- **Zero PHI still applies.** Store only what the share link already carries (it is scrubbed). Supabase's free plan comes with no BAA, so it must never hold patient names, dates of birth, or anything identifying. The therapist notes box is free text; the scrubber catches common patterns, but clinicians still need to keep names out of it.
- **Anyone with the anon key can save a program.** Without patient data that is a nuisance risk, not a privacy one. Add a daily cap or sign-in later if it is ever abused.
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
