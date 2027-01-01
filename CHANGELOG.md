# Changelog

All notable changes to Toolzary are documented here.

## [0.2.0] - 2027-01-01

### Added
- Data-driven shared header and footer generated from `src/data/site.json`.
- Website version display in the generated footer.
- Shared UI stylesheet for focus, disabled, hover, and reduced-motion states.
- Detailed guides for adding tools and categories.
- A project check script for JavaScript syntax, JSON validity, and version consistency.

### Changed
- Desktop and mobile navigation now use the same JSON navigation data.
- Footer sections now use site configuration and existing tool/category catalogues.
- Reduced excessive hover movement on shared buttons and cards.
- Corrected favicon paths to match the existing assets directory.
- Corrected the web app manifest icon path and size metadata.
- Updated README and contribution workflow documentation.

### Removed
- Runtime footer injection from the page loading workflow. The footer is now present in generated HTML.

## [0.1.0] - 2026-12-30

Initial release of the refreshed Toolzary repository.

### Added
- A focused collection of five browser-based tools.
- Calculators, Study Tools, and PDF Tools categories.
- Project documentation and contribution guidelines.
- MIT license.
- Privacy, cookie, terms, and disclaimer pages.
- Updated sitemap for the curated tool collection.

### Changed
- Simplified the directory to focus on a smaller set of useful tools.
- Retained the existing responsive layout, navigation, search, and theme behavior.

### Removed
- Older tools outside the initial focused collection.
- The Google Search Console verification HTML file.
- Unused category landing pages.

### Preserved
- Existing SVG, PNG, logo, favicon, and Open Graph assets without modification.
