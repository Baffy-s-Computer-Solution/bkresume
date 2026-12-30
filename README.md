# Bafokeng Khoali — Professional Portfolio

An accessible, responsive, static portfolio for Bafokeng Khoali, an Information Technology graduate based in Maseru, Lesotho. The site is deployed on Vercel at [bkresume.vercel.app](https://bkresume.vercel.app/).

## Project structure

- `index.html` contains the semantic, search-indexable portfolio sections and project case studies.
- `css/portfolio.css` contains the responsive visual system, accessible focus styles and reduced-motion rules.
- `js/site.js` contains small progressive enhancements for the document link, current year and mobile navigation.
- `js/site-config.js` holds the central CV file path and download name.
- `img/` contains the supplied profile photograph, brand mark and social preview image.
- `vercel.json` redirects older portfolio URLs to the corresponding section on the new home page.
- `sitemap.xml` and `robots.txt` describe the canonical public site.

The site uses plain HTML, CSS and JavaScript. It has no build step, runtime framework, third-party form service or required environment variables.

## Local preview and checks

Open `index.html` directly in a browser, or serve the repository root with any static HTTP server. For example:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173/`. The production deployment is served as static files by Vercel; no npm build command is required.

## Updating portfolio content

- **Projects:** edit the project `<article>` entries under `#projects` in `index.html`. Keep the project status visible and describe only features and technologies supported by project records.
- **CV:** replace `docs/Bafokeng_Khoali_CV new.pdf` with the approved public CV, or update `cv.path` in `js/site-config.js` and the document reference in `index.html`. Keep the configured download filename current.
- **Certificates and reports:** add a document card under `#documents` only after confirming the document is approved for public sharing. Never add private identity records, credentials or confidential assessment material.
- **Experience, education and awards:** update the corresponding sections in `index.html` and retain the supplied dates, names and academic results accurately.
- **Contact and social links:** update the matching links in the contact section and the `Person.sameAs` structured data in the document head together.
- **Images:** replace files in `img/` while keeping their filenames, dimensions and meaningful alternative text in `index.html` consistent.

The project does not configure a contact form because no server-side or email integration is configured. The contact section provides direct email and telephone links instead.

## Deployment

The repository is configured for static deployment to Vercel. Connect the repository and deploy the project root without a build command. The custom domain and Vercel project settings remain managed in the existing Vercel account; no deployment credentials are stored in the source tree.
