# Computer Vision Review

My interactive review notes for the *Vision par ordinateur* course (S0: image formation onward).
Each lesson is explained with examples and live demos, followed by a quiz and LeetCode problems that I track as solved or not.

## Lessons

| # | Lesson | Status |
|---|--------|--------|
| 1 | What is an image (pixels, bit depth, RGB, shape H × W × C, indexing) | Done |
| 2 | Colour spaces (luma, luminance, HSV, YCbCr) | Coming |
| 3 | Pinhole camera (K, [R \| t]) | Coming |
| 4 | Sampling and aliasing | Coming |
| 5 | Histograms and point operations | Coming |

## Project structure

```
index.html          the site (one page, one section per concept)
css/style.css       all styles (light and dark mode)
js/lesson1.js       demos and quiz for lesson 1
js/leetcode.js      LeetCode tracker (solved / not solved, progress, export)
data/leetcode.js    the problem list AND my progress  <- edit this to mark problems solved
solutions/          my own solutions to the LeetCode problems
```

No build step, no dependencies. It is plain HTML, CSS and JavaScript.

## Tracking LeetCode progress

Every problem card has a **Solved** checkbox.

- Ticking it saves the status in your browser right away (localStorage), with today's date.
- Browser storage is per device. To make progress permanent and visible everywhere,
  click **Export progress**. It downloads (and shows) a new `data/leetcode.js`.
  Replace the file in the repo, then commit and push.
- You can also edit `data/leetcode.js` by hand: set `"solved": true` and `"solvedOn": "2026-12-05"`.
- To link your own code, put it in `solutions/` and set `"solution": "solutions/0867-transpose-matrix.java"`.
  A **My solution** link then appears on the card.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Host on GitHub Pages

```bash
git init
git add .
git commit -m "Lesson 1 + LeetCode tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/cv-review.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
choose `main` and `/ (root)`, and save. After a minute the site is live at
`https://<your-username>.github.io/cv-review/`.

## Adding a lesson

1. Add a section to `index.html` and its demos in `js/lessonN.js`.
2. Add its problems to `data/leetcode.js` with `"lesson": N`.
3. Add `<section data-leetcode-lesson="N">` (copy the lesson 1 LeetCode section) and the tracker renders it.
# computer-vision
