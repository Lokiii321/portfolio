# Joel Ian Villa portfolio
Static HTML, CSS and JavaScript. No build step or backend.

## Preview locally
Open a terminal in this folder and run `python3 -m http.server 8000`
(Windows: `py -m http.server 8000`), then visit http://localhost:8000.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `portfolio` (public on a free plan).
2. Choose **Add file > Upload files** and drag in the *contents* of this folder, so `index.html` is at the top level. Commit.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. After a few minutes the address appears there: `https://USERNAME.github.io/portfolio/`.

`.nojekyll` is a hidden file and may be skipped by drag and drop. The site works without it.

## Portrait
The photo is `assets/portrait.jpg` (445 x 410). To replace it, keep the same file name and update `width` and `height` in `index.html`. A version about 900 px wide would look sharper on high-resolution screens.

## After publishing
Add these inside `<head>`, using your real address:

    <meta property="og:url" content="https://USERNAME.github.io/portfolio/">
    <meta property="og:image" content="https://USERNAME.github.io/portfolio/assets/portrait.jpg">

## Still to confirm
- Exact Circle certificate title, and the Xero certificate title.
- Dates: two roles both show 2025–2026. Confirm they overlapped and whether either is current.
- Source for the "reported 15–20%" conversion figure, and permission to publish it and the employer names.
- That the email and phone number should be public.
- The LinkedIn address opens the right profile.
- The one-line Expertise descriptions, tool groupings and workflow Purpose, Role, Skills and Value text, which were written from the blueprint.

## Test checklist
- [ ] Phone, tablet and desktop widths: no sideways scrolling
- [ ] Every navigation link reaches its section
- [ ] Mobile menu opens, closes, and closes with Escape
- [ ] Keyboard only: Tab order is logical and focus is visible
- [ ] All four case studies open and close
- [ ] Email, phone and LinkedIn links work
- [ ] Portrait is not stretched
- [ ] Chrome, Safari or Firefox, and a real phone
Portfolio deployment refresh.
