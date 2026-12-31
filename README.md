# Bafokeng Khoali — Professional Portfolio

A static, responsive multi-page portfolio for Bafokeng Khoali, built with semantic HTML and Tailwind CSS.

## Pages

- `/` — Home
- `/about.html` — About and education
- `/skills.html` — Skills and professional interests
- `/projects.html` — Selected project work
- `/documents.html` — Public CV and project documents
- `/contact.html` — Direct contact and social links

## Public documents

All public files in the document library are stored in `docs/`:

- `Bafokeng_Khoali_CV new.pdf`
- `career connect documentation.docx`
- `API and AI Models documentation.docx`
- `CAREER CONNECT LESOTHO pen test .docx`
- `SEO_IMPLEMENTATION.md`

The security assessment report is available at `Security_Assessment___Remediation_Report.pdf`.

## Development

Install dependencies and rebuild the Tailwind stylesheet after changing page markup:

```powershell
yarn install
yarn build
```

Preview locally with:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173/`.

## Deployment

The repository is deployed as static files on Vercel. The six public pages are kept as real routes; no route redirects replace the pages with homepage anchors.
