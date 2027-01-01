# Contributing to Toolzary

Thank you for taking the time to improve Toolzary.

## Before you start

- Check existing issues and pull requests so work is not duplicated.
- For a new feature, open an issue first and describe the user problem it solves.
- Keep changes focused. Toolzary aims to remain a small collection of useful tools rather than an unrelated bundle of utilities.

## Development workflow

1. Fork the repository.
2. Clone your fork.
3. Create a focused branch, such as `feat/improve-attendance-results` or `fix/pdf-file-validation`.
4. Make the smallest complete change.
5. Test the affected pages on desktop and mobile-sized screens.
6. Open a pull request with a clear summary and testing notes.

## Project conventions

- Keep the site static and use HTML, CSS, and vanilla JavaScript.
- The existing Node.js build script only expands reusable HTML components; it adds no framework or third-party dependency.
- Edit page templates in `src/pages/`; root-level HTML files are generated output and should not be edited directly.
- Reuse shared fragments in `src/components/headers/` and `src/components/footers/` instead of duplicating header/footer markup.
- Run `npm run build` after changing a page template or shared component.
- Keep tool metadata in `data/tools.json` and category metadata in `data/categories.json`.
- Reuse existing design language and icons where practical.
- Give form controls visible labels and make actions keyboard accessible.
- Validate user input and show clear, helpful error messages.
- Do not add uploads, analytics, or tracking without documenting the change and updating the privacy pages.
- Do not overwrite, recompress, or replace brand assets without a specific reason.

## Adding a tool

A new tool should include a dedicated page template under `src/pages/tools/<tool-id>/`, any necessary tool-specific CSS and JavaScript under `assets/`, an entry in `data/tools.json`, an appropriate category, and an updated sitemap entry. Add matching visual assets when available. Run `npm run build` to generate its root-level page before testing or committing.

## Pull request checklist

- [ ] The change solves a clearly stated problem.
- [ ] The affected page loads without console errors.
- [ ] Inputs, validation, results, reset, and download actions work as applicable.
- [ ] Keyboard navigation and labels remain usable.
- [ ] Layout works on mobile and desktop.
- [ ] Documentation and legal pages are updated when behavior or data handling changes.
- [ ] No unrelated files or visual assets were changed.

Please be respectful, constructive, and specific in issues and reviews.
