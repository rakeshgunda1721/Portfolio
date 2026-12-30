# Gunda Rakesh — Civil Engineering Portfolio

A static, responsive portfolio with an editorial architectural design and eight standalone project case-study pages. All original images and the two open-source font families are included locally. No npm, framework, build process, API key, Google Fonts connection, or server is needed to display the site.

## Deploy on GitHub Pages

1. Extract the ZIP.
2. Create a GitHub repository (for example, `portfolio`).
3. Upload **the contents of this folder** to its `main` branch: `index.html`, `assets/`, `projects/`, `.nojekyll` and this README. Do not put these files inside another folder.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, then choose **main** and **/(root)**. Save.
6. GitHub will show the published URL after deployment. For a repository named `portfolio`, it usually looks like `https://YOUR-USERNAME.github.io/portfolio/`. A repository called `YOUR-USERNAME.github.io` is served at the account's root address.

Official GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Before making the site public

- Review the portrait, personal email address, phone number, internship dates and academic claims. These were retained from the supplied portfolio. GitHub Pages makes the published files public.
- The existing Formspree endpoint (`https://formspree.io/f/xjyrlnkw`) has been preserved. Verify that it belongs to your account, is active, has the correct recipient and is permitted for your GitHub Pages site; then send one test enquiry from the deployed URL.
- The site is static. The contact form uses Formspree; if that service cannot confirm a submission, it preserves the message and offers a direct email fallback. The email and telephone links do not depend on Formspree.
- No canonical URL or Open Graph image URL is hardcoded, because the final GitHub account and repository URL were not supplied. Add these absolute URLs once the domain is known.

## Preview locally

Open `index.html` directly, or run a local server inside this folder:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. For a more realistic test of GitHub project hosting, serve the parent folder and visit the portfolio's subdirectory.

## Structure

```text
index.html                Home page
assets/
  site.css                Responsive layout and styling
  site.js                 Menu, study filtering, contact enhancement
  images/                 Original supplied photographs and project images
  fonts/                  Local typefaces and OFL licenses
projects/                 Eight static project detail pages
.nojekyll                 Serve as plain static files
README.md                 Deployment and maintenance notes
```

Edit the HTML to update profile details or project descriptions. Update shared styles in `assets/site.css` and interactive functionality in `assets/site.js`. No compilation is required.

The research studies are described by scope, not by unsupported measured performance claims; concept projects are identified as proposals. Project links work independently of JavaScript.
