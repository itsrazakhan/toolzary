# Toolzary

**Simple, useful tools for everyday work and study.**

Toolzary is a lightweight collection of browser-based tools. It focuses on a small set of practical utilities with clear interfaces, no account requirement, and a mobile-friendly experience.

> **Current version: v0.1.0** — the initial release of this refreshed repository.

## Available tools

| Tool | Category | What it does |
|---|---|---|
| [Age Calculator](tools/age-calculator/) | Calculators | Calculates the time between two dates in years, months, and days. |
| [Attendance Calculator](tools/attendance-calculator/) | Study Tools | Calculates attendance percentage and attendance targets. |
| [Grade Calculator](tools/grade-calculator/) | Study Tools | Calculates grades, weighted scores, and GPA using its available modes. |
| [Exam Countdown](tools/exam-countdown/) | Study Tools | Shows a live countdown to a selected exam date. |
| [PDF Merger](tools/pdf-merger/) | PDF Tools | Combines selected PDF files in the browser. |

## Principles

- **Useful over numerous:** keep the collection focused and maintainable.
- **Browser-first:** calculations and PDF merging run in the browser.
- **Privacy-conscious:** tool inputs are not intentionally sent to a Toolzary application server.
- **Responsive:** pages are designed for desktop and mobile screens.
- **Accessible:** use semantic HTML, labels, keyboard-friendly controls, and clear result messages.

## Categories

- **Calculators** — date and everyday calculations.
- **Study Tools** — grades, attendance, and exam planning.
- **PDF Tools** — PDF document utilities.

## Getting started

Toolzary remains a static HTML, CSS, and vanilla JavaScript website. A small Node.js build script assembles reusable header and footer fragments into the root-level HTML pages. It has no third-party dependencies.

1. Download or clone the repository.
2. Install Node.js if it is not already available.
3. Run `npm run build` from the project root whenever you change a page template or shared header/footer.
4. Start the site from the project root using a local static server, such as the VS Code Live Server extension.
5. Open the local URL provided by the server.

The generated pages stay at their original root-level paths, and assets/data keep their existing paths. This preserves root-relative URLs such as `/assets/...`. The generated HTML is committed so static hosting can continue to serve the project root.

## Project structure

```text
toolzary/
├── src/
│   ├── components/
│   │   ├── headers/       # Reusable header variants
│   │   └── footers/       # Reusable footer variants
│   ├── layouts/           # Page composition notes
│   └── pages/             # HTML source templates, matching the site routes
├── scripts/
│   └── build.mjs          # Expands component includes into static HTML
├── assets/
│   ├── css/  favicons/  icons/  images/  js/  logos/
├── data/
│   ├── categories.json
│   └── tools.json
├── about/  contact/  cookies/  disclaimer/  privacy/  terms/
├── lab/
├── search/  tools/
├── package.json
├── CONTRIBUTING.md
├── LICENSE
├── CHANGELOG.md
├── VERSION
├── 404.html               # Generated not-found page
├── index.html             # Generated home page
├── manifest.json
├── robots.txt
└── sitemap.xml
```

## Technology

- HTML5, CSS3, and vanilla JavaScript
- JSON for tool and category metadata
- [pdf-lib 1.17.1](https://pdf-lib.js.org/) for in-browser PDF merging, loaded from jsDelivr

## Privacy notes

Most tools calculate results locally in the browser. The PDF merger uses pdf-lib and processes selected PDFs in the browser; the merger code does not upload files to a Toolzary backend. The library is loaded from a third-party CDN, so the browser requests that library when the PDF page opens.

Do not use any online tool for confidential material unless you have reviewed its implementation and are comfortable with its data flow. Read the [Privacy Policy](privacy/), [Cookie Policy](cookies/), [Terms](terms/), and [Disclaimer](disclaimer/).

## Contributing

Focused bug reports and improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## License

This project is released under the MIT License. See [LICENSE](LICENSE) for details.
