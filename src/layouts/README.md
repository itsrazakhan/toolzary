# Page composition

Toolzary pages keep their existing page-specific HTML in `src/pages/`.

Repeated site chrome is stored as exact reusable fragments:

- `src/components/headers/` contains the 11 header variants used by the current pages.
- `src/components/footers/` contains the 9 footer variants used by the current pages.

A page template includes a component with a marker such as:

```html
<!-- @include: headers/site-default.html -->
```

The build script expands these markers into static HTML. It does not inject content in the browser, add a framework, or change the page's CSS/JavaScript behavior. The generated HTML files remain in their original root-level paths so existing root-relative URLs continue to work.
