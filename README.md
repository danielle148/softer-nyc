# SOFTER NYC × DFOS app

Pages:
- `/` the flashcards (name, 3 cards, opt-in, thank you)
- `/projector.html` the live screen for the projector (answers shown without names)

To change any wording or options, edit **questions.js** only.

## Setup (about 15 minutes)

### 1. Google Sheet + Apps Script
1. Make a new Google Sheet, e.g. "SOFTER NYC Dec 1 responses".
2. Extensions > Apps Script. Delete what's there, paste in `apps-script.gs`, save.
3. Deploy > New deployment > type: Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy, approve access.
4. Copy the Web app URL (ends in `/exec`).

Two tabs get created on the first submission: **Shares** (card answers) and **Get involved** (opt-ins and emails).
To hide an answer from the projector, set its "Show on screen" cell to FALSE.

### 2. Paste the URL
Open `config.js` and paste the URL between the quotes:
`window.ENDPOINT = "https://script.google.com/macros/s/.../exec";`

### 3. Put it on Vercel
1. Make a new GitHub repo and upload all the files in this folder.
2. On vercel.com: Add New > Project > import the repo > Deploy (no settings needed).
3. Your app is at `https://<project>.vercel.app` and the projector at `/projector.html`.

### 4. Test
Fill in the cards on your phone, check rows appear in the Sheet, and open `/projector.html` to see them.
Before the event, delete your test rows.

Preview without setup: open `projector.html?demo` to see it with sample answers.
