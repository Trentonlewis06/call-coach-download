# Call Coach download site

Static pages in this folder. There is no build step and no server to run in production. Open `index.html`, or serve the folder with any static file host.

`config.js` is the only place that sets the product name and the download links. The page reads it in the browser. Do not put API keys, settings, transcripts, or playbooks here. The Advance playbook (`playbooks/nepq-insurance.json`) does not belong in this folder.

## Rename the product

Change `productName` in `config.js`. The title, headings, and the Mac Terminal command all use that name.

## Point the buttons at the installers

The buttons stay on placeholders until `windowsUrl` and `macUrl` are real `https://` links:

```js
window.CALL_COACH_SITE = {
  productName: "Call Coach",
  windowsUrl: "https://downloads.example.com/Call-Coach-win-x64-setup.exe",
  macUrl: "https://downloads.example.com/Call-Coach-arm64.dmg"
};
```

`WINDOWS_URL` and `MAC_URL` are placeholders because hosting is not chosen yet. A value is used as a download link only when it starts with `http://` or `https://`.

The installers are large: about **510 MB** for Windows and about **270 MB** for Mac. Keep those files out of git. Host them beside the site, then paste the public file URLs into `config.js`.

## Free hosting options

Nothing below is set up. Leave this app repository private. Publish the site from a separate copy of the `site/` folder only.

### GitHub Pages, from a separate public repository

1. Create a new **public** repository that holds only this website.
2. Copy the files in `site/` into that repository. Do not copy keys, settings, transcripts, or `playbooks/nepq-insurance.json`.
3. In that repository, turn on GitHub Pages for the branch that contains `index.html`.
4. GitHub Pages is a poor place for the installers. A single file this large does not belong in the site repository. Upload the Windows and Mac files somewhere else (for example the R2 option below) and set `windowsUrl` and `macUrl` to those file URLs.

### Cloudflare Pages for the site, R2 for the installers

1. Create a Cloudflare Pages project from a repository that contains only this `site/` folder. Pages will serve `index.html`.
2. Create an R2 bucket for the installers. Upload the Windows file (~510 MB) and the Mac file (~270 MB).
3. Give those two objects a public URL (R2 public access or a custom domain on the bucket).
4. Paste those two URLs into `windowsUrl` and `macUrl` in `config.js`, then redeploy the Pages project so the buttons pick them up.

## Preview on your computer

From the repository root:

```bash
python3 -m http.server 8080 --directory site
```

Then open `http://127.0.0.1:8080`.
