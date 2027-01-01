# Toolzary v0.2.0

**Release type:** Minor release  
**Focus:** Data-driven site chrome, documentation, and shared UI consistency.

## Highlights

### Data-driven header

- Added a shared header template.
- Navigation links and labels are managed in `src/data/site.json`.
- Desktop and mobile navigation are generated from the same navigation data.
- Search visibility is controlled by the build configuration for individual tool pages.

### Data-driven footer

- Added a shared footer template rendered during the build.
- Brand text, social links, quick links, legal links, and section settings are managed in `src/data/site.json`.
- Featured tools are read from `data/tools.json`.
- Featured categories are read from `data/categories.json`.
- The website version is displayed in the footer from `VERSION`.
- Footer content is included in generated HTML and does not require a runtime footer injection script.

### Shared UI improvements

- Added `assets/css/components.css` for shared interaction states.
- Standardised focus-visible outlines and disabled states across common controls.
- Reduced excessive hover movement on shared buttons and cards.
- Added reduced-motion support for shared UI effects.
- Preserved existing component colours and page-specific layouts.

### Documentation

- Expanded the project README with architecture, setup, build, data, and release guidance.
- Added `HOW_TO_ADD_TOOL.md`.
- Added `HOW_TO_ADD_CATEGORY.md`.
- Updated `CONTRIBUTING.md`.

## Upgrade notes

- Edit page source in `src/pages/`, not generated root-level HTML.
- Edit shared navigation and footer data in `src/data/site.json`.
- Run `npm run build` after source or data changes.
- No third-party npm packages are required.

## Validation

Run `npm run check` and `npm run build`, then test the generated website in a browser. Check desktop/mobile navigation, search, cards, tool interactions, themes, and footer links.
