# Munal Mind — Version 3

A multi-page, responsive, dependency-free static financial learning website.

## Pages
- Home (`index.html`)
- Learn (`learn.html`)
- Research (`research.html`) and The Risk Journal (`risk-journal.html`)
- Markets (`markets.html`)
- Nepal Finance (`nepal-finance.html`)
- Practice (`practice.html`)
- Tools & Calculators (`tools.html`)
- About (`about.html`)

## Run locally
Open `index.html` in a browser. No build step, package manager, API key or server is required.

## Publish
Upload the contents of this folder to any static host (Cloudflare Pages, GitHub Pages or Netlify). Keep the `assets` folder alongside the HTML files.

## Important
This is a functional foundation with working page navigation, a sample quiz and two calculators. Educational content is introductory and should be reviewed and expanded before being treated as a comprehensive course or professional reference. Time-sensitive legal, regulatory and market information should be checked against primary sources.


## Visitor counter setup
1. Create a free account at https://counterapi.dev/ and create/use a workspace.
2. Generate an API key in the dashboard.
3. Add the workspace name and key to `config.js` (`counterWorkspace`, `counterToken`).
4. The shared counter increments page visits through CounterAPI v2. Keep the API key restricted to the intended public counter if the provider offers scoped keys.

## Article comments setup (Giscus)
1. Create a **public** GitHub repository for Munal Mind and enable Discussions in repository settings.
2. Install the Giscus GitHub App for that repository.
3. Visit https://giscus.app/, enter the repository, select a category, and copy the generated repository ID, category name and category ID.
4. Add those four values to `config.js` (`giscusRepo`, `giscusRepoId`, `giscusCategory`, `giscusCategoryId`).
5. Comments will then load on Research & Insights and The Risk Journal, mapped separately by page URL. Visitors need a GitHub account to post; comments can be moderated in GitHub Discussions.

The visitor counter and shared comments require these free third-party service setup steps; they are not simulated local-only features. Until configured, the site labels the counter as setup pending and explains that comments are not yet connected.
