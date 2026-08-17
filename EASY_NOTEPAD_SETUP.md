# EASY NOTEPAD SETUP

## 1. RUN THE SUPABASE SQL

Open:

`supabase/setup.sql`

Copy everything and paste it into the Supabase **SQL Editor**, then click **Run**.

A fresh database starts with **No scores yet.**

---

## 2. CONNECT SUPABASE TO THE HTML USING NOTEPAD

Open:

`index.html`

in **Notepad**.

Press **Ctrl + F** and search:

`SUPABASE SETUP`

You will find:

```js
const SUPABASE_PUBLIC_CONFIG = {
  url: "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE",
  publishableKey: "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE"
};
```

Paste your real public values.

Example:

```js
const SUPABASE_PUBLIC_CONFIG = {
  url: "https://abcdefghijk.supabase.co",
  publishableKey: "sb_publishable_xxxxxxxxxxxxxxxxx"
};
```

Save the HTML.

The HTML now reads the Global Top 10 directly from Supabase.

### NEVER paste this into HTML:

```text
sb_secret_...
```

That key has private backend power.

---

## 3. ADD THE PRIVATE BACKEND VALUES TO NETLIFY

The private recording system needs the server secret so it can save, replace, and delete private recordings.

In **Netlify → Environment variables**, add:

```text
SUPABASE_URL
```

Value = the same Supabase Project URL.

Then add:

```text
SUPABASE_SECRET_KEY
```

Value = your `sb_secret_...` key.

Redeploy the site after adding the variables.

---

## 4. GITHUB

Upload the ENTIRE extracted folder contents to one GitHub repository.

Keep:

```text
index.html
_headers
build.mjs
netlify/
supabase/
netlify.toml
package.json
.nvmrc
README.md
EASY_NOTEPAD_SETUP.md
```

Connect that GitHub repository to Netlify.

`netlify.toml` already tells Netlify what to publish and where the backend Functions are.

---

## 5. STUDENT FLOW

```text
Enter name
   ↓
SIGN IN & CONTINUE
   ↓
Allow camera recording for school monitoring of this activity?
   ↓
YES → browser asks for camera + microphone
   ↓
ALLOW → game starts
```

If they press **NO**, or deny the browser permission:

```text
You cannot play the game if camera recording is not allowed.
```

They cannot begin the game until camera + microphone access is allowed.

---

## 6. SAVING

- One Global Top 10 for Levels 1, 2, and 3.
- Higher score ranks first.
- If score is tied, faster average answer time ranks higher.
- Only one best result is stored per normalized learner name.
- Better attempt replaces the previous best result/video.
- Weaker attempt video is deleted.
- There is no learner reset feature.

Use unique names such as:

`Mia-Rizal-12`

## IMPORTANT NETLIFY CAMERA + MICROPHONE FIX

The included `site/_headers` file already contains:

```text
Permissions-Policy: camera=(self), microphone=(self)
```

Do not remove this line. The game requests both camera and microphone permission.
