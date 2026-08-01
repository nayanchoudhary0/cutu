# Your Friendship Site — How to Edit It

## 1. Add your real photos
- Drop your images into `assets/photos/` (any name, e.g. `beach-day.jpg`).
- Open `assets/photos/photos.json` — it's a plain list, not code:
  ```json
  [
    "photo1.jpg",
    "photo2.jpg",
    "beach-day.jpg"
  ]
  ```
- Add or remove filenames from that list. The gallery updates automatically —
  no HTML/JS editing needed. (I've put 3 soft placeholder gradients in there
  so you can preview the site before adding real photos — just replace them.)

> Note: browsers can't scan a folder on their own for security reasons, so
> this JSON list is the closest thing to "just drop files in" without a
> real backend/server.

## 2. Add background music
- Put an MP3 file at `assets/music/background.mp3` (must be that exact name).
- It's silent by default — no file is included. The mute button in the top
  right lets visitors turn it on/off; autoplay starts on their first click
  anywhere on the page (browsers block silent autoplay otherwise).

## 3. Edit all the text (name, letter, memories, reasons, quiz)
Open `script.js` and look at the very top — there's a clearly marked
`CONFIG` object. Everything you'd want to personalize lives there:

- `recipientName` — the name on the welcome screen
- `letter` — the full letter text (typewriter animation)
- `memories` — title/description/image for each memory card
- `quiz` — the quiz questions
- `reasons` — the "reasons you're amazing" cards
- `thankYouMessage` — the closing line

You don't need to touch anything below that block for basic edits.

## 4. Preview it locally
Because the gallery loads `photos.json` via `fetch`, some browsers block
that when you just double-click `index.html` (the `file://` protocol).
Easiest fix — run a tiny local server from this folder:

```
python3 -m http.server 8000
```
then open `http://localhost:8000` in your browser.

(If you're deploying it — Netlify, Vercel, GitHub Pages, etc. — this isn't
an issue at all, it only affects opening the raw file directly.)

## File structure
```
index.html      → structure of all 9 screens
style.css       → glassmorphism design system, colors, animations
script.js       → CONFIG (edit here!) + navigation + all interactivity
assets/photos/  → your images + photos.json list
assets/music/   → background.mp3 goes here
```
