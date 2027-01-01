# Toolzary

> Free, simple browser-based tools.

**Current version: `0.2.0`**  
Toolzary is a static website containing small online tools. Pages are authored as HTML source templates, shared site chrome is generated from JSON data, and the build writes deployable HTML files into the project root.

## Contents

- [Project overview](#project-overview)
- [Requirements](#requirements)
- [Run locally](#run-locally)
- [Build the website](#build-the-website)
- [How the data-driven header and footer work](#how-the-data-driven-header-and-footer-work)
- [Project structure](#project-structure)
- [Data files](#data-files)
- [Adding content](#adding-content)
- [Versioning and release](#versioning-and-release)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## Project overview

Toolzary uses plain HTML, CSS, and JavaScript. There is no frontend framework and no runtime template engine. The build is a small Node.js script with no third-party dependencies.

The build process generates static HTML before deployment. This means the browser receives complete header and footer markup without needing JavaScript to inject those elements after page load.

## Requirements

- Node.js 18 or newer (Node.js 20 LTS is recommended).
- npm, included with Node.js.
- A modern browser for local testing.

No `npm install` is required for the current build because it uses only Node.js built-in modules.

## Run locally

1. Open the project folder in VS Code.
2. Open a terminal in the project root.
3. Build the site:

   ```bash
   npm run build
   ```

4. Open `index.html` in a local static server. For example, use the VS Code Live Server extension, or run a local server of your choice.

   Avoid relying on `file://` when testing features that fetch JSON, because browser security rules may block those requests.

## Build the website

```bash
npm run build
```

The build script:

1. Reads the version from `VERSION`.
2. Reads global site settings from `src/data/site.json`.
3. Reads the tool and category catalogues from `data/tools.json` and `data/categories.json`.
4. Reads each page template from `src/pages/`.
5. Replaces `<!-- @header -->` and `<!-- @footer -->` with generated markup.
6. Adds the shared component stylesheet to pages.
7. Writes each generated page to the matching path in the project root.

Example: `src/pages/tools/age-calculator/index.html` becomes `tools/age-calculator/index.html`.

The root-level HTML files are generated output. Make page edits in `src/pages/`, not in the generated root copies. Run the build again after changing a source template.

## How the data-driven header and footer work

The shared header and footer are controlled by `src/data/site.json`.

### Header navigation

Edit the `header.navigation` array to add, remove, rename, or reorder navigation links:

```json
{
  "label": "Tools",
  "url": "/tools/"
}
```

The build uses the same array to generate both desktop and mobile navigation. You do not need to edit multiple page headers.

### Search in the header

The search form settings are in `header.search`. The current build enables the header search on individual tool pages. The setting controls the search action, query parameter name, placeholder, and button label.

To change which pages show the search form, edit the `header.searchPages` array in `src/data/site.json`. Entries are source-page paths relative to `src/pages/`. Keep the desktop and mobile search IDs unique (`toolSearch` and `mobileToolSearch`).

### Footer sections

Edit `footer.sections` in `src/data/site.json`.

A normal section contains a title and links:

```json
{
  "title": "Helpful Links",
  "links": [
    { "label": "About", "url": "/about/" },
    { "label": "Contact", "url": "/contact/" }
  ]
}
```

Two sections are generated from existing catalogues:

- `"source": "featured-tools"` reads featured entries from `data/tools.json`.
- `"source": "featured-categories"` reads categories with `showOnHomepage: true` from `data/categories.json`.

The `limit` property controls the maximum number of links shown.

### Brand and social links

Update `brand.name`, `brand.tagline`, `brand.mobileTagline`, and `footer.social` in `src/data/site.json`. Social links include a label, URL, and icon key (`github`, `x`, or `youtube`).

### Website version

The footer displays the value in the root `VERSION` file. Update that file when preparing a release, then run the build. The footer version is generated as static HTML and is visible without JavaScript.

## Project structure

```text
.
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── variables.css
│   │   ├── components.css
│   │   ├── tool-page.css
│   │   └── tools/
│   ├── icons/
│   ├── images/
│   ├── js/
│   │   └── tools/
│   └── logos/
├── data/
│   ├── tools.json
│   └── categories.json
├── scripts/
│   └── build.mjs
├── src/
│   ├── components/
│   │   ├── header.html
│   │   └── footer.html
│   ├── data/
│   │   └── site.json
│   └── pages/
│       └── ... source HTML pages ...
├── tools/
│   └── ... generated tool pages ...
├── VERSION
├── CHANGELOG.md
├── CONTRIBUTING.md
├── HOW_TO_ADD_TOOL.md
├── HOW_TO_ADD_CATEGORY.md
└── README.md
```

### Source versus generated files

| Location | Purpose | Edit directly? |
|---|---|---|
| `src/pages/` | Page HTML source templates | Yes |
| `src/components/` | Shared header/footer templates | Yes, when changing markup |
| `src/data/site.json` | Global navigation, brand, social and footer content | Yes |
| `data/tools.json` | Tool catalogue used by cards, search and footer | Yes |
| `data/categories.json` | Category catalogue | Yes |
| `assets/` | CSS, JavaScript, icons, images and logos | Yes |
| Root-level page folders | Generated static HTML | No; regenerate with the build |

## Data files

### `data/tools.json`

Each tool object contains:

- `id`: unique URL-safe identifier.
- `name`: visible tool name.
- `desc`: short description.
- `link`: public URL path.
- `icon`: icon asset path.
- `cat`: array of category IDs.
- `featured`: whether it appears in featured sections.
- `publishDate`: publication date in `YYYY-MM-DD` format.
- `related`: array of related tool IDs.

### `data/categories.json`

Each property key is the category ID. Its value contains:

- `name`: visible category name.
- `desc`: short category description.
- `icon`: category icon path.
- `featured`: whether it is featured.
- `showOnHomepage`: whether it appears in homepage/footer featured categories.
- `publishDate`: publication date in `YYYY-MM-DD` format.

## Adding content

Use the detailed guides:

- [How to add a tool](HOW_TO_ADD_TOOL.md)
- [How to add a category](HOW_TO_ADD_CATEGORY.md)

## Versioning and release

Toolzary follows semantic versioning: `MAJOR.MINOR.PATCH`.

- **MAJOR**: incompatible structural or behavioural changes.
- **MINOR**: new backwards-compatible features or significant improvements.
- **PATCH**: backwards-compatible fixes.

The version must match in `VERSION` and `package.json`. The build reads `VERSION` and writes it into the website footer.

For a release:

1. Update `VERSION` and `package.json` to the same version.
2. Update `CHANGELOG.md`.
3. Add release notes named `RELEASE_NOTES_vX.Y.Z.md`.
4. Run `npm run check` and `npm run build`.
5. Test the generated website locally, including mobile navigation, search, cards, tool interactions, and footer links.
6. Commit the changes and create a Git tag such as `v0.2.0`.
7. Publish the matching release notes on GitHub when you are ready to release publicly.

## Troubleshooting

**The website footer is missing or outdated**  
Run `npm run build`. The footer is generated from `src/data/site.json` and the tool/category catalogues.

**A navigation link is wrong**  
Edit `header.navigation` in `src/data/site.json`, then rebuild.

**A tool card does not appear**  
Check the tool object in `data/tools.json`, its `featured` value, category IDs, icon path, and public `link`.

**A page change disappears after building**  
The root-level page is generated output. Make the change in its matching file under `src/pages/`, then rebuild.

**A JSON error stops the build**  
Validate commas, quotes, brackets, and property names in the edited JSON file. JSON does not allow comments or trailing commas.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Keep changes focused, preserve accessibility, and test the generated static site.
