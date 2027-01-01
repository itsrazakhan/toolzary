# Contributing to Toolzary

Thank you for considering a contribution. Keep changes focused, preserve the existing design language, and make sure the generated static website works before submitting a pull request.

## Before you start

1. Check existing issues and pull requests to avoid duplicate work.
2. For a substantial change, open an issue first to discuss the scope.
3. Keep each pull request focused on one feature, fix, or documentation improvement.
4. Do not commit generated or unrelated changes unless the task specifically requires them.

## Project workflow

The source of truth is organised as follows:

- Page templates: `src/pages/`
- Shared header/footer templates: `src/components/`
- Shared site settings: `src/data/site.json`
- Tool catalogue: `data/tools.json`
- Category catalogue: `data/categories.json`
- CSS and JavaScript: `assets/`
- Build script: `scripts/build.mjs`

Root-level HTML pages are generated output. Edit the matching source template under `src/pages/` and run the build instead of editing generated HTML directly.

## Development setup

Requirements: Node.js 18 or newer. No dependency installation is needed for the current build.

```bash
npm run check
npm run build
```

Use a local static server to test the site. Some pages fetch JSON data, so opening them directly with `file://` may not work correctly.

## Coding guidelines

### HTML

- Use semantic elements and accessible labels.
- Keep one `<!-- @header -->` and one `<!-- @footer -->` placeholder per page.
- Keep links and paths consistent with the existing root-relative URL convention.
- Add meaningful page titles, descriptions, and metadata.
- Set button types explicitly (`button`, `submit`, or `reset`).

### CSS

- Use existing design tokens where practical.
- Preserve the established indigo/purple visual identity.
- Prefer reusable classes over broad element selectors.
- Test light and dark themes.
- Test responsive layouts at narrow and wide widths.
- Provide visible keyboard focus states.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary animation, large hover movement, and expensive effects.

### JavaScript

- Keep code readable and scoped to the feature.
- Validate user input and handle error states.
- Avoid unnecessary dependencies.
- Avoid `eval` and unsafe HTML insertion of untrusted values.
- Do not log personal or sensitive user data.
- Check the browser console during testing.

### Data

- Keep JSON valid; do not add comments or trailing commas.
- Use unique tool and category IDs.
- Ensure tool category and related-tool references resolve.
- Use accurate descriptions and existing asset paths.

## Adding a tool or category

Follow the project guides:

- [How to Add a Tool](HOW_TO_ADD_TOOL.md)
- [How to Add a Category](HOW_TO_ADD_CATEGORY.md)

## Pull request checklist

Before opening a pull request:

- [ ] The change is focused and explained.
- [ ] Source files are edited in the correct locations.
- [ ] `npm run check` passes.
- [ ] `npm run build` passes.
- [ ] The generated page has been tested locally.
- [ ] Desktop and mobile layouts have been checked.
- [ ] Light and dark themes have been checked where relevant.
- [ ] Keyboard focus and basic accessibility have been checked.
- [ ] Documentation and changelog are updated when needed.
- [ ] No unrelated generated files, secrets, or temporary files are included.

## Commit message suggestions

Use clear, descriptive commit messages. Conventional Commit prefixes are welcome:

- `feat: add unit converter`
- `fix: correct category navigation link`
- `docs: explain tool registration`
- `style: refine shared card interactions`
- `refactor: render shared footer from site data`

## Releases

Toolzary uses semantic versioning. Keep `VERSION` and `package.json` in sync, update `CHANGELOG.md`, and add a `RELEASE_NOTES_vX.Y.Z.md` file for each release.
