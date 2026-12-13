# MGI website

Starter Next.js site for MGI, plus a Chrome extension that collects content from MGI's Instagram.

## 1. Collect Instagram content (Chrome extension)

1. In Chrome open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `instagram-collector/` folder.
2. Sign in to instagram.com and open MGI's profile page.
3. Click the extension icon, then:
   1. **Collect profile + posts**: scrolls the grid, then opens each post for its full caption, date and every carousel image. Leave the tab alone while it runs; **Stop** keeps what it has so far.
   2. **Download data (JSON)**: saves `Downloads/MGI-instagram/instagram.json`.
   3. **Download all images**: saves `Downloads/MGI-instagram/images/`.

It waits a few seconds between posts so Instagram isn't flooded. Videos and reels are saved as their cover image only.

## 2. Import into the site

```bash
npm install
npm run import-instagram -- ~/Downloads/MGI-instagram
npm run dev
```
