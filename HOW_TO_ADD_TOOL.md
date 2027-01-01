# How to Add a New Tool

This guide explains how to add a tool to Toolzary without changing unrelated pages.

## 1. Plan the tool

Before coding, decide:

- Tool name and short description.
- Unique URL-safe ID (for example, `unit-converter`).
- Category or categories it belongs to.
- Whether it should be featured.
- Icon asset path.
- Any related tools.
- Inputs, validation rules, output states, and error messages.

Use a short lowercase ID with hyphens. Do not reuse an existing ID.

## 2. Create the tool folder

Create this structure, replacing `tool-id` with your ID:

```text
tools/
└── tool-id/
    └── index.html

src/pages/
└── tools/
    └── tool-id/
        └── index.html

assets/css/tools/
└── tool-id.css

assets/js/tools/
└── tool-id.js

assets/icons/tool-icons/
└── tool-id.svg
```

Create the page source at `src/pages/tools/tool-id/index.html`. Do not edit only the generated file under the root `tools/` directory.

## 3. Build the HTML page

Use the existing tool pages as references for the established page structure, metadata, header/footer placeholders, stylesheet links, and script loading order.

Your source page must contain exactly one shared header placeholder and one shared footer placeholder:

```html
<!-- @header -->

<main>
  <!-- Tool interface goes here. -->
</main>

<!-- @footer -->
```

Link the shared stylesheet and your dedicated stylesheet. Load your tool script with `defer` so the document is parsed before the script runs.

Keep semantic HTML and accessible labels. Every input needs a visible or programmatic label. Buttons must have the correct `type` attribute. Provide useful validation and error feedback.

## 4. Create the tool CSS

Create `assets/css/tools/tool-id.css`.

Guidelines:

- Use the existing design tokens from `assets/css/variables.css` where applicable.
- Respect both light and dark themes.
- Use the shared button/card conventions in `assets/css/components.css`.
- Add responsive layouts for narrow screens.
- Include visible keyboard focus states.
- Avoid global selectors that unexpectedly change other pages.
- Support `prefers-reduced-motion` if the tool uses animation.

## 5. Create the tool JavaScript

Create `assets/js/tools/tool-id.js`.

Guidelines:

- Keep tool logic inside the tool's own file.
- Avoid polluting the global scope; use an IIFE or module pattern consistent with the page's script setup.
- Validate inputs before calculating or processing.
- Handle empty, invalid, and boundary values.
- Do not use `eval` for user input.
- Keep the interface usable with keyboard controls.
- For file-processing tools, explain whether files are processed locally or uploaded. Do not claim local processing unless the implementation actually does it.

## 6. Add the icon

Add an SVG icon at `assets/icons/tool-icons/tool-id.svg`. Use a clean, simple icon that matches the existing icon set. Keep SVG markup lightweight and include a suitable `viewBox`.

## 7. Register the tool in `data/tools.json`

Add a new object to the array. Example:

```json
{
  "id": "unit-converter",
  "name": "Unit Converter",
  "desc": "Convert common units with clear results.",
  "link": "/tools/unit-converter/",
  "icon": "/assets/icons/tool-icons/unit-converter.svg",
  "cat": ["calculators"],
  "featured": false,
  "publishDate": "YYYY-MM-DD",
  "related": []
}
```

Replace the example date with the actual publication date. Every category ID in `cat` must exist in `data/categories.json`. Every related tool ID must exist in the catalogue.

## 8. Build and test

Run:

```bash
npm run check
npm run build
```

Then test the generated route, for example `/tools/unit-converter/`.

Test at minimum:

- Desktop and mobile layout.
- Light and dark themes.
- Valid and invalid inputs.
- Keyboard navigation and focus visibility.
- Empty and boundary values.
- Related tool links and footer links.
- Browser console for errors.

## 9. Update documentation

Update the tool catalogue or project README only when the change affects the documented feature list or setup. Include the tool in the changelog for the next release.

## Final checklist

- [ ] Unique tool ID and URL.
- [ ] Source HTML page created under `src/pages/tools/`.
- [ ] Dedicated CSS and JavaScript files created.
- [ ] Icon created and path checked.
- [ ] Tool added to `data/tools.json`.
- [ ] All category and related-tool IDs are valid.
- [ ] Light and dark themes tested.
- [ ] Mobile and keyboard interactions tested.
- [ ] Build and syntax checks pass.
