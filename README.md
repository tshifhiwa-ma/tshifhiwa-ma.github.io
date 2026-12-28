# Personal portfolio

This is a static portfolio site hosted on GitHub Pages. The main pages are Home, About, Services and Contact; the PC repairs price-list page is also available directly.

## Run locally

Serve the repository directory with any static HTTP server. For example, with Python installed:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. No build step is required. GitHub Pages publishes the HTML, CSS and JavaScript files directly.

## Maintaining the site

- Edit the HTML pages directly to update the portfolio and contact information.
- `css/modern.css` contains the portfolio refresh and is loaded after the original template styles. The older Sass and template assets are retained for the standalone and legacy pages.
- The contact form submits to FormSubmit and redirects to `thankyou.html` on the published site. Submissions depend on that external service and its configuration; test the live form after changing it.
- The resume and PC repairs price list are hosted externally. Verify those links and personal details periodically.
