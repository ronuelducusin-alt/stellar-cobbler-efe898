# Mosquito Zapper: Decimal Defense — Supabase + Netlify

## INCLUDED

- Latest game build, including the 2-minute timer, zapper pause/resume, portrait guidance, landscape direction fix, and subtle blue zapper glow.
- One **Global Top 10** shared by Levels 1, 2, and 3.
- Ranking: **highest score first**; if scores tie, **fastest average answer time** ranks higher.
- One best saved result per normalized learner name across all levels.
- If that learner later earns a higher score, or the same score with a faster average answer time, the new result replaces the old result and the old video is deleted.
- If the new attempt is not better, its newly uploaded video is deleted automatically.
- Camera video and microphone audio are recorded together in the learner's saved game attempt.
- No camera preview is displayed.
- The recording bucket is private.
- The Supabase secret key stays in Netlify Functions, never in the browser HTML.


## VIDEO COMPRESSION SETTINGS

The learner-camera recording is intentionally lightweight:

- target resolution: about **320×240**
- target frame rate: about **10 fps**
- target video bitrate: about **140 kbps**
- target audio bitrate: about **24 kbps**, mono
- microphone audio: **on, mono, compressed**

A full 2-minute camera + microphone recording is typically around **2.5–3.5 MB**, although the exact size depends on the learner's browser and device. This is much smaller than the earlier build while remaining clear enough for basic classroom monitoring.

## CAMERA / STUDENT PRIVACY

Because this is intended for learners, this build does not make camera recording covert.

Before gameplay, the learner sees a short recording disclosure and must tap **ALLOW CAMERA & START**. The browser then shows its normal camera permission prompt. During gameplay, a small **CAMERA + MIC** recording indicator remains visible. There is no live camera preview.

Use classroom recording only after obtaining any school/guardian consent required by your school, local policy, and applicable privacy rules.

## 1. CREATE THE SUPABASE PROJECT

1. Create or open a Supabase project.
2. Open **SQL Editor**.
3. Open `supabase/setup.sql` from this package.
4. Run the whole SQL file.
5. Confirm these exist:
   - `public.game_results`
   - private Storage bucket `game-recordings`

The normalized typed learner name is the identity. Use unique classroom names such as `FirstName-Section-Number`.

Example: `Mia-Rizal-12`

Two learners who enter exactly the same normalized name will be treated as the same person.

## 2. GET THE SUPABASE BACKEND VALUES

From the Supabase project, copy:

- Project URL → `SUPABASE_URL`
- Current server-side Secret key (`sb_secret_...`) → `SUPABASE_SECRET_KEY`

Do **not** paste the secret key into `index.html`.

## 3. DEPLOY THE WHOLE FOLDER TO NETLIFY

Best method: put the extracted project folder in a GitHub repository and import that repository into Netlify.

The included `netlify.toml` already sets:

- publish directory: `public` (generated automatically)
- functions directory: `netlify/functions`

Node 24 is pinned with `.nvmrc`.

## 4. ADD NETLIFY ENVIRONMENT VARIABLES

In the Netlify project settings, add:

- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`

Make sure the variables are available to **Functions**, then redeploy.

## 5. TEST BEFORE SHARING

1. Open the Netlify HTTPS site.
2. Enter a unique learner name.
3. Choose any level.
4. Tap Start.
5. Read the recording disclosure.
6. Tap **ALLOW CAMERA & START**.
7. Allow the browser camera permission.
8. Finish a round.
9. Check the Global Top 10.
10. In Supabase, inspect Table Editor → `game_results` and Storage → `game-recordings`.

## HOW THE BEST-GAME RULE WORKS

A new attempt is better when:

- its score is higher; OR
- its score is tied and its average answer time is faster.

If better, the database row is updated, the new recording is kept, and the previous recording is deleted.

If not better, the database row stays unchanged and the new recording is deleted.

## TEACHER MONITORING

The videos are private. In Supabase:

1. Open Table Editor → `game_results`.
2. Find the learner.
3. Read the `recording_path`.
4. Open Storage → `game-recordings`.
5. Open the matching recording.

## FILES INCLUDED

- `index.html` — complete game
- `site/_headers` — Netlify camera/security headers
- `supabase/setup.sql` — database, best-result function, and private Storage bucket
- `netlify/functions/leaderboard.mjs` — Global Top 10
- `netlify/functions/create-upload.mjs` — signed private video-upload preparation
- `netlify/functions/finalize-game.mjs` — best-attempt comparison + automatic video cleanup
- `netlify/functions/_shared.mjs` — Supabase server helper
- `netlify.toml` — Netlify configuration
- `package.json` — Supabase JS dependency
- `.nvmrc` — Node 24
- `.env.example` — environment variable names
- `README_SETUP.md` — this guide
