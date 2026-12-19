# Shubh SEO Services website (Phase 1)

Astro + Tailwind CSS static site. Pages: Home, About, Services (5), Blog (3 sample posts), Contact, Thank-you, 404.
Contact form uses Netlify Forms (no backend). Everything is free to run.

## Run locally (VS Code)
1. Install Node.js 22 or newer: https://nodejs.org
2. Open this folder in VS Code (File > Open Folder). Accept the recommended extensions.
3. In the VS Code terminal:
   ```
   npm install
   npm run dev
   ```
4. Open http://localhost:4321

## Edit your content
| What | File |
|---|---|
| Phone, email, address, WhatsApp, Google Analytics ID, social links | `src/config/site.ts` |
| Service list and service page text | `src/data/services.ts` |
| Blog posts (add a new `.md` file) | `src/content/blog/` |
| Colours (orchid theme) and fonts | `src/styles/global.css` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |
| Home page sections | `src/pages/index.astro` |

Search the project for `[PHONE]`, `[EMAIL]`, `[CITY` and `91XXXXXXXXXX` and replace them.

## Deploy free on Netlify
1. Create a GitHub repository and push this folder:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. On netlify.com choose Add new site > Import an existing project > GitHub > pick the repo.
   Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
3. After the first deploy, open Site configuration > Forms and make sure form detection is on, then
   add an email notification under Form notifications.
4. Test the contact form on the live `*.netlify.app` address.

## When you buy a domain
Add it in Netlify (Domain management), then update the Sitemap line in `public/robots.txt`.
The site URL is read from Netlify automatically; to force one, set an environment variable `SITE_URL`.
