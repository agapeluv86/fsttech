# FST-tech Group Website

A responsive, single-page company website built with HTML, CSS and vanilla JavaScript. It is suitable for free hosting on GitHub Pages.

## Files
- `index.html` — website content and page structure
- `css/style.css` — responsive layout, colours, animations and hover states
- `js/script.js` — mobile navigation, active navigation state and contact form email handoff

## Preview locally
Open `index.html` in a browser. For a local development server, use the VS Code Live Server extension.

## Publish free with GitHub Pages
1. Create a GitHub repository, for example `fst-tech-group`.
2. Upload `index.html`, the `css` folder and the `js` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. Your public address will look like `https://YOUR-USERNAME.github.io/fst-tech-group/`.

## Important before publishing
- Replace `hello@fsttechgroup.com` in `index.html` and `js/script.js` with the company's real email address.
- Update the location if needed.
- The three product names and previews are illustrative placeholders. Replace them with the company's real product names, descriptions, screenshots and links.
- Add the company's real logo and favicon in an `assets` folder, or remove the favicon line in the page head if you do not have one yet.
- Add real phone, social media and office details if the company wants them displayed.

The contact form uses a `mailto:` link, so it opens the visitor's default email application. It does not store submissions. A backend or third-party form service would be needed to receive submissions directly on the website.
