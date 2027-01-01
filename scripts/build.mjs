import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'src', 'pages');
const componentsRoot = path.join(root, 'src', 'components');
const dataRoot = path.join(root, 'src', 'data');
const version = (await readFile(path.join(root, 'VERSION'), 'utf8')).trim();
const site = JSON.parse(await readFile(path.join(dataRoot, 'site.json'), 'utf8'));
const tools = JSON.parse(await readFile(path.join(root, 'data', 'tools.json'), 'utf8'));
const categories = JSON.parse(await readFile(path.join(root, 'data', 'categories.json'), 'utf8'));

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

async function listHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listHtmlFiles(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) files.push(fullPath);
  }
  return files.sort();
}

function renderSearch(className = '') {
  const search = site.header.search;
  const id = className.includes('mobile') ? 'mobileToolSearch' : 'toolSearch';
  return `<form class="search-wrapper ${className}" action="${escapeHtml(search.action)}" method="get" role="search">
    <label for="${id}" class="sr-only">Search tools</label>
    <div class="search-wrapper-box">
      <svg class="search-icon" aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input id="${id}" class="toolSearch" name="${escapeHtml(search.inputName)}" type="search" placeholder="${escapeHtml(search.placeholder)}" autocomplete="off" enterkeyhint="search" spellcheck="false" required>
      <button class="search-button-small" type="submit" aria-label="${escapeHtml(search.buttonLabel)}">${escapeHtml(search.buttonLabel)}</button>
    </div>
  </form>`;
}

function headerHtml(searchEnabled) {
  const brandName = escapeHtml(site.brand.name);
  const desktopNavigation = site.header.navigation.map((item) => `<a href="${escapeHtml(item.url)}">${escapeHtml(item.label)}</a>`).join('\n    ');
  const mobileNavigation = site.header.navigation.map((item) => `<a href="${escapeHtml(item.url)}"><span>${escapeHtml(item.label)}</span><img src="/assets/icons/others/chevron-down.svg" alt=""></a>`).join('\n        ');
  let template = '';
  return readFile(path.join(componentsRoot, 'header.html'), 'utf8').then((source) => {
    template = source
      .replaceAll('{{brandName}}', brandName)
      .replaceAll('{{logo}}', escapeHtml(site.header.logo))
      .replaceAll('{{mobileTagline}}', escapeHtml(site.brand.mobileTagline))
      .replace('{{desktopNavigation}}', desktopNavigation)
      .replace('{{mobileNavigation}}', mobileNavigation)
      .replace('{{desktopSearch}}', searchEnabled ? renderSearch('') : '')
      .replace('{{mobileSearch}}', searchEnabled ? renderSearch('mobile-search') : '');
    return template;
  });
}

function socialIcon(type) {
  const paths = {
    github: '<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>',
    x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    youtube: '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>'
  };
  return `<a href="${escapeHtml(type.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(type.label)}"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paths[type.icon] || ''}</svg></a>`;
}

function getSectionLinks(section) {
  if (section.source === 'featured-tools') {
    return tools.filter((tool) => tool.featured).slice(0, section.limit || 6).map((tool) => ({ label: tool.name, url: tool.link }));
  }
  if (section.source === 'featured-categories') {
    return Object.entries(categories).filter(([, category]) => category.showOnHomepage).slice(0, section.limit || 6).map(([id, category]) => ({ label: category.name, url: `/tools/categories/${id}/` }));
  }
  return section.links || [];
}

function footerHtml() {
  const sections = site.footer.sections.map((section) => {
    const links = getSectionLinks(section).map((link) => `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`).join('\n      ');
    return `<section class="footer-section"><h4>${escapeHtml(section.title)}</h4>${links}</section>`;
  }).join('\n    ');
  const socialLinks = site.footer.social.map(socialIcon).join('\n        ');
  return readFile(path.join(componentsRoot, 'footer.html'), 'utf8').then((source) => source
    .replaceAll('{{brandName}}', escapeHtml(site.brand.name))
    .replaceAll('{{tagline}}', escapeHtml(site.brand.tagline))
    .replace('{{socialLinks}}', socialLinks)
    .replace('{{footerSections}}', sections)
    .replace('{{year}}', String(new Date().getFullYear()))
    .replace('{{copyrightText}}', escapeHtml(site.footer.copyrightText))
    .replace('{{version}}', escapeHtml(version)));
}

function normalizeHeadAssets(html) {
  const sharedAssets = [
    '    <!-- Shared Toolzary favicon and app icon configuration -->',
    '    <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicons/favicon-16x16.png">',
    '    <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicons/favicon-32x32.png">',
    '    <link rel="icon" type="image/png" sizes="48x48" href="/assets/favicons/favicon-48x48.png">',
    '    <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicons/favicon-192x192.png">',
    '    <link rel="icon" type="image/png" sizes="512x512" href="/assets/favicons/favicon-512x512.png">',
    '    <link rel="icon" type="image/svg+xml" href="/assets/favicons/favicon-512x512.svg" sizes="any">',
    '    <link rel="manifest" href="/manifest.json">'
  ].join('\n');
  const withoutOldAssets = html.replace(
    /<link\b(?=[^>]*\brel\s*=\s*["'](?:icon|shortcut icon|apple-touch-icon|manifest)["'])[^>]*>\s*/gi,
    ''
  );
  if (!/<head\b[^>]*>/i.test(withoutOldAssets)) {
    throw new Error('Cannot add favicon links: HTML document has no head element.');
  }
  return withoutOldAssets.replace(/<\/head>/i, '\n' + sharedAssets + '\n</head>');
}

async function build() {
  const pageFiles = await listHtmlFiles(sourceRoot);
  if (!pageFiles.length) throw new Error('No HTML source pages found in src/pages.');
  const footer = await footerHtml();
  let headerCount = 0;
  let footerCount = 0;
  let stylesheetCount = 0;

  for (const sourcePath of pageFiles) {
    const relativePath = path.relative(sourceRoot, sourcePath);
    let html = await readFile(sourcePath, 'utf8');
    const oldHeaderPattern = /<!--\s*@header\s*-->/g;
    const oldFooterPattern = /<!--\s*@footer\s*-->/g;
    const searchEnabled = site.header.searchPages.includes(relativePath.split(path.sep).join('/'));
    const header = await headerHtml(searchEnabled);
    if (!html.match(oldHeaderPattern)) throw new Error(`Missing header include in ${relativePath}`);
    if (!html.match(oldFooterPattern)) throw new Error(`Missing footer include in ${relativePath}`);
    html = html.replace(oldHeaderPattern, header).replace(oldFooterPattern, footer);
    html = normalizeHeadAssets(html);
    html = html.replace(/\s*<script\b[^>]*src=["']\/assets\/js\/footer\.js["'][^>]*><\/script>/gi, '');
    if (!html.includes('/assets/css/components.css')) {
      const stylesheetLinks = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi)];
      const last = stylesheetLinks.at(-1);
      const componentLink = '\n    <link rel="stylesheet" href="/assets/css/components.css">';
      if (last) {
        const position = last.index + last[0].length;
        html = `${html.slice(0, position)}${componentLink}${html.slice(position)}`;
      } else {
        html = html.replace('</head>', `${componentLink}\n</head>`);
      }
      stylesheetCount += 1;
    }
    const outputPath = path.join(root, relativePath);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
    headerCount += 1;
    footerCount += 1;
  }

  console.log(`Built ${pageFiles.length} pages.`);
  console.log(`Rendered ${headerCount} data-driven headers and ${footerCount} data-driven footers.`);
  console.log(`Added shared component styles to ${stylesheetCount} pages.`);
  console.log(`Website version: ${version}`);
}

build().catch((error) => {
  console.error(`Build failed: ${error.message}`);
  process.exitCode = 1;
});
