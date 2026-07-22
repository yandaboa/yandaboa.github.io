# Yanda Bao — personal website

A single static page served through GitHub Pages. No build step, no framework,
no dependencies. Everything the browser needs is in three files.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page — content, styles, structure. **Edit this to change text.** |
| `life.js` | The Game-of-Life canvas background + the dagger easter egg. |
| `favicon.svg` | The "YB" browser-tab icon. |
| `.nojekyll` | Tells GitHub Pages to serve files as-is (skip Jekyll processing). |
| `design-source/` | The original Claude Design export, kept for reference only. Not served. |

## Editing

Everything you'd normally want to change lives in `index.html`:

- **Bio** — the two `<p>` paragraphs in the `.card`.
- **Links** — the three `<a>` tags in `.socials` (GitHub, X, email).
- **Research** — the `<li>` items in the `.research` list. Copy an existing one
  to add a paper.
- **Colors / fonts** — the `:root` variables and font `<link>` at the top of the
  `<style>` block.

To preview locally, just open `index.html` in a browser, or run a tiny server
(so relative paths behave exactly like production):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a repo and push these files:

   ```sh
   git init
   git add .
   git commit -m "Personal website"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Build and deployment**, set **Source** to
   *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.

3. The site publishes at `https://<you>.github.io/<repo>/` within a minute.

### Want it at the bare `https://<you>.github.io`?

Name the repo exactly `<your-username>.github.io` — GitHub serves that repo's
root as your top-level user site automatically.

### Custom domain

Add a file named `CNAME` containing just your domain (e.g. `yandabao.com`),
push, then point your DNS at GitHub Pages per their docs.

## Analytics

Visit tracking uses [GoatCounter](https://www.goatcounter.com) — free for
personal use, no cookies, no consent banner. The snippet lives just before
`</body>` in `index.html`.

One-time setup:

1. Sign up at <https://www.goatcounter.com/signup> and pick the site code
   `yandabao` (so it matches the snippet). If that code is taken, choose
   another and update the `data-goatcounter` URL in `index.html` to match.
2. Push. Once the site is live, your stats dashboard is at
   `https://yandabao.goatcounter.com` (login required by default).

Notes:
- It counts real page loads, so you won't see numbers until the site is
  deployed and someone (including you) visits.
- Your own visits are included by default. To exclude them, add
  `#toggle-goatcounter` to the site URL once in each browser you use, or filter
  by IP in the dashboard settings.
