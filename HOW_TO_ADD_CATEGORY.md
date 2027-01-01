# How to Add a New Category

Categories group related Toolzary tools. Category data is stored centrally, while the category page provides the public landing page for that group.

## 1. Choose a category ID

Use a unique, lowercase, URL-safe ID with hyphens if needed. Examples:

- `calculators`
- `education-tools`
- `pdf-tools`

Do not use spaces or reuse an existing key.

## 2. Add the category to `data/categories.json`

Add a property using your new ID:

```json
{
  "image-tools": {
    "name": "Image Tools",
    "desc": "Simple tools for common image tasks.",
    "icon": "/assets/icons/category-icons/image.svg",
    "featured": false,
    "showOnHomepage": false,
    "publishDate": "YYYY-MM-DD"
  }
}
```

Use the actual publication date. The `icon` path must point to an existing SVG file.

## 3. Add a category icon

Create the SVG at the path specified in the category object, for example:

```text
assets/icons/category-icons/image.svg
```

Keep the icon visually consistent with the current category icon set.

## 4. Create the category page

Create the source page at:

```text
src/pages/tools/categories/image-tools/index.html
```

Use an existing category detail page as the structural reference. Preserve the site's metadata, shared CSS, page-specific layout, and tool-card container conventions.

Include one header and footer placeholder:

```html
<!-- @header -->

<main>
  <!-- Category heading, description and tool listing. -->
</main>

<!-- @footer -->
```

The generated public page will be written to:

```text
tools/categories/image-tools/index.html
```

## 5. Assign tools to the category

For every tool that belongs in the new category, add the category ID to its `cat` array in `data/tools.json`.

Example:

```json
"cat": ["image-tools"]
```

A tool may belong to more than one category:

```json
"cat": ["image-tools", "education-tools"]
```

The category ID must match the key in `data/categories.json` exactly.

## 6. Homepage and footer visibility

Set these properties in `data/categories.json`:

- `featured`: controls whether the category is treated as featured by category rendering.
- `showOnHomepage`: controls whether it appears in homepage and generated footer featured-category sections.

The footer reads featured categories from this data automatically. You do not need to add a separate footer link.

## 7. Build and test

Run:

```bash
npm run check
npm run build
```

Test the generated category route and verify:

- The category name and description are correct.
- The icon loads.
- The correct tools appear.
- Tool links open the expected pages.
- The page works on mobile and desktop.
- Light and dark themes remain readable.
- The category appears in the footer only if `showOnHomepage` is `true`.

## Final checklist

- [ ] Unique category ID.
- [ ] Category object added to `data/categories.json`.
- [ ] Icon file exists.
- [ ] Category source page created under `src/pages/tools/categories/`.
- [ ] Relevant tools reference the category ID in `data/tools.json`.
- [ ] Category page has one header and footer placeholder.
- [ ] Build and syntax checks pass.
- [ ] Category route and tool listings tested.
