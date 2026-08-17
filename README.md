# Mosquito Zapper: Decimal Defense

## SIGN-IN FIX

This build restores the missing `LEVELS` and `renderLevelCards()` JavaScript block.

The previous build stopped during page initialization at `renderLevelCards()`, which prevented the **SIGN IN & CONTINUE** button from receiving its click handler.

Use this corrected build for Netlify deployment.


## IMPORTANT — THE HTML IS IN THE ROOT

Open **`index.html`** directly in Notepad. There is only one game HTML file in this package.

Netlify automatically copies this root `index.html` into a clean `public/` folder during deployment, so your SQL and backend files are not published as static files.

## NOTEPAD SUPABASE CONNECTION

Open `index.html` in Notepad and search for **SUPABASE SETUP**. Paste your Supabase Project URL and **Publishable** key there. See `EASY_NOTEPAD_SETUP.md` for the exact steps.


A classroom decimal game ready for **GitHub → Netlify → Supabase** deployment.

## What this build does

- Learner enters a name to sign in.
- A consent popup asks:

  **Allow camera recording for school monitoring of this activity?**

- If the learner chooses **YES**, the browser asks for camera + microphone permission.
- If permission is granted, the game starts.
- If the learner chooses **NO**, or blocks the browser permission, a second notice appears:

  **You cannot play the game if camera recording is not allowed.**

- Camera preview is not displayed.
- Camera + microphone are recorded during the game.
- Recording is compressed to reduce Supabase Storage usage.
- One **Global Top 10** covers Levels 1, 2, and 3.
- Ranking:
  1. highest score;
  2. if tied, fastest average answer time.
- Only the best game for each learner name is retained.
- A better result replaces the older saved result and deletes the older recording.
- A weaker new attempt is deleted automatically.
- There is **no leaderboard reset button** in the learner interface.
- A new Supabase setup starts with **No scores yet.**

> Because this collects video and microphone audio from learners, obtain any required school/guardian consent before classroom use.

---

# FASTEST SETUP

## 1. Create Supabase

1. Create a free Supabase project.
2. Open **SQL Editor**.
3. Open `supabase/setup.sql` from this repository.
4. Copy all of it into SQL Editor.
5. Click **Run**.

This creates:
- `game_results`
- private `game-recordings` bucket
- server function for keeping only the best result

## 2. Copy your Supabase server values

You need:

```text
SUPABASE_URL
SUPABASE_SECRET_KEY
```

Never put the secret key in `index.html`.

## 3. Put this project on GitHub

Create a new GitHub repository and upload the **contents of this folder**.

The repository root must look like:

```text
site/
netlify/
supabase/
netlify.toml
package.json
.nvmrc
README.md
```

## 4. Connect GitHub to Netlify

In Netlify:

1. **Add new project**
2. **Import an existing project**
3. Choose **GitHub**
4. Select this repository

`netlify.toml` already configures:

```text
Publish directory: site
Functions directory: netlify/functions
```

Do not move those folders.

## 5. Add Netlify environment variables

In Netlify project settings, add:

```text
SUPABASE_URL = your Supabase project URL
SUPABASE_SECRET_KEY = your Supabase secret key
```

Make them available to Functions.

Then redeploy.

## 6. Test

Open your Netlify `.netlify.app` link.

Use a test learner name.

Expected flow:

```text
Name
  ↓
SIGN IN & CONTINUE
  ↓
Camera-monitoring consent popup
  ↓
YES → browser camera + microphone permission
  ↓
Permission allowed
  ↓
Game starts
  ↓
Game ends
  ↓
Best result + recording saved to Supabase
```

If NO/blocked:

```text
You cannot play the game if camera recording is not allowed.
```

## 7. Where to see results

### Scores
Supabase → Table Editor → `game_results`

### Recordings
Supabase → Storage → `game-recordings`

The video files are private.

---

## Important learner-name rule

The typed learner name is used to identify the learner's best result.

Use a unique format such as:

```text
FirstName-Section-Number
```

Example:

```text
Mia-Rizal-12
```

That prevents two learners with the same first name from replacing each other's results.
