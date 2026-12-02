# Pinnacle Catamaran Charters — website

Static website for **www.pinnaclepalau.com**. Plain HTML, CSS and a little JavaScript: no frameworks, no database, no monthly fees.

## What's in the folder

Everything sits in one folder (no subfolders), so it can be uploaded from a phone in one go.

- `index.html` (Home), `experiences.html`, `catamaran.html`, `gallery.html`, `about.html`, `book.html`, `contact.html`, `404.html`: the pages
- `styles.css`: all styling. Brand colours and fonts are at the top
- `main.js`: menu, fade-ins, video sound button, gallery viewer, enquiry form
- `*.webp`, `*.jpg`, `*.png`, `reel-720.mp4`: photos, logo, icons and the reel
- `robots.txt`, `sitemap.xml`: search-engine files

## Things still to fill in (search the files for these)

- **Facebook link**: replace `https://www.facebook.com/` with the exact page URL (in every page's footer and in `contact.html`).
- **WhatsApp**: in `contact.html`, replace "Coming soon" with `<a href="https://wa.me/680XXXXXXX">Chat on WhatsApp</a>` (international number, digits only).
- **Experiences and prices**: defined once in the `EXP` list at the top of the experiences section; public brochure prices only. Never add partner/trade rates to the website.
- **Vessel specifications**: the "To be confirmed" rows in `catamaran.html`.
- **Bókun**: in `book.html`, paste the embed code Bókun gives you inside `<div id="booking-widget"></div>`.

## Editing photos

Each photo exists twice: a 1600 px version and an 800 px `-sm` version (WebP). To add a photo, export both sizes with the same naming and copy an existing `<img>` tag.

## Deploying (free, HTTPS) — GitHub Pages

Cost: $0. You only pay for the domain you already own.

1. Create a free account at github.com (use the company Google account email).
2. Create a new **public** repository, e.g. `pinnacle-website`.
3. Click **Add file → Upload files**, drag in *the contents* of this folder (not the folder itself), and **Commit**.
4. Go to **Settings → Pages**. Under *Source* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
5. On the same page, under *Custom domain*, enter `www.pinnaclepalau.com` and save. Recommended: first verify the domain under your GitHub profile **Settings → Pages → Add a domain** (it gives you one TXT record named `_github-pages-challenge-…`; adding it does not affect email).
6. In **GoDaddy → My Products → pinnaclepalau.com → DNS**, change **only** these records:
   - `CNAME` record, name `www` → value `YOURUSERNAME.github.io`
   - `A` records, name `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (delete GoDaddy's default "Parked" `A` record for `@`, if there is one)
   - **Do not touch** any `MX`, `TXT` (SPF, DMARC), or `CNAME` records used by Zoho (DKIM, `zmail` etc.).
7. Wait 15 min – a few hours, return to **Settings → Pages**, and tick **Enforce HTTPS** when it becomes available.

Updating the site later: open the file on github.com, click the pencil icon, edit, **Commit**. The site updates in about a minute.

## After launch

- Add the site to **Google Search Console** and submit `sitemap.xml`.
- Link the website from Google Business Profile, Instagram and Facebook.
