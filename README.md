# Gunda Rakesh — Civil Engineering Portfolio

A static, responsive portfolio with an editorial architectural design and eight standalone project case-study pages. All original images and the two open-source font families are included locally. No npm, framework, build process, API key, Google Fonts connection, or server is needed to display the site.

## Deploy on GitHub Pages using GitHub Actions

1. Extract the ZIP.
2. Create a GitHub repository (for example, `portfolio`) with the default branch named `main`.
3. Upload **everything inside the extracted folder**, including the hidden `.github/workflows/deploy.yml` folder, `index.html`, `assets/` and `projects/`, to the repository root. Do not upload the ZIP itself.
4. Open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions** as the source.
5. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main` for the first deployment. Subsequent pushes to `main` deploy automatically.
6. Find the live URL in the successful deployment or **Settings → Pages**.

The workflow validates the JavaScript and stages only public website files. No build dependencies or custom secrets are required. If your default branch has a different name, update both the push trigger and deploy job condition in `.github/workflows/deploy.yml`. If a run fails, inspect its logs and verify the repository's Pages source and environment permissions.

An alternative is **Deploy from a branch → main → /(root)**. Use one publishing method, not both.

Official GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Before making the site public

- Review the portrait, personal email address, phone number, LinkedIn profile, internship dates and academic claims. These were retained from the supplied portfolio. GitHub Pages makes the published files public.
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
.github/workflows/deploy.yml  Automated GitHub Pages deployment
.nojekyll                 Serve as plain static files
README.md                 Deployment and maintenance notes
```

Edit the HTML to update profile details or project descriptions. Update shared styles in `assets/site.css` and interactive functionality in `assets/site.js`. No compilation is required.

The research studies are described by scope, not by unsupported measured performance claims; concept projects are identified as proposals. Project links work independently of JavaScript.
