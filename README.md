# Personal portfolio

This is a static portfolio site hosted on GitHub Pages. The main pages are Home, About, Services and Contact; the PC repairs price-list page is also available directly.

## Run locally

Serve the repository directory with any static HTTP server. For example, with Python installed:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. No build step is required. GitHub Pages publishes the HTML, CSS and JavaScript files directly.

## Maintaining the site

- Edit the HTML pages directly to update the portfolio and contact information. The header and footer are repeated on the pages that use them, so apply changes to each.
- All styling is in `css/site.css`; the colours for the light and dark themes are variables at the top of that file.
- `js/site.js` handles the theme toggle, mobile menu and scroll animations. The site has no library dependencies.
- The pages load resized WebP copies of the photos and a self-hosted font. If you replace a photo, regenerate its WebP copies in `images/`.
- The contact form submits to FormSubmit and redirects to `thankyou.html` on the published site. Submissions depend on that external service and its configuration; test the live form after changing it.
- The résumé is `files/Tshifhiwa_Mavhunga_CV.pdf`; replace that file to update it. The PC repairs price list is hosted on Google Drive.
