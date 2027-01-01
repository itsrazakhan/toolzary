# Page composition

Toolzary pages keep their page-specific HTML in `src/pages/`.

The shared site chrome is generated from one header template, one footer template, and central JSON settings:

- `src/components/header.html` — shared header markup.
- `src/components/footer.html` — shared footer markup.
- `src/data/site.json` — brand settings, navigation, search-enabled pages, social links, and footer sections.

Every source page contains these markers:

```html
<!-- @header -->
<!-- @footer -->
```

`scripts/build.mjs` replaces the markers with static HTML. The browser does not need to inject the shared header or footer at runtime. Generated pages are written to their existing root-level routes so root-relative URLs continue to work.
