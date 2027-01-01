import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pagesRoot = path.join(projectRoot, 'src', 'pages');
const componentsRoot = path.join(projectRoot, 'src', 'components');
const includePattern = /<!-- @include: (headers|footers)\/([a-z0-9-]+\.html) -->/g;

async function listHtmlFiles(directory) {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

async function build() {
  const pageFiles = await listHtmlFiles(pagesRoot);
  if (pageFiles.length === 0) {
    throw new Error('No HTML source pages were found in src/pages.');
  }

  let includeCount = 0;

  for (const sourcePath of pageFiles) {
    const relativePath = path.relative(pagesRoot, sourcePath);
    let html = await readFile(sourcePath, 'utf8');
    const matches = [...html.matchAll(includePattern)];

    for (const match of matches) {
      const [, componentType, fileName] = match;
      const componentPath = path.join(componentsRoot, componentType, fileName);
      const componentRoot = path.resolve(componentsRoot, componentType);
      const resolvedComponent = path.resolve(componentPath);

      if (!resolvedComponent.startsWith(`${componentRoot}${path.sep}`)) {
        throw new Error(`Invalid component path in ${relativePath}: ${fileName}`);
      }

      let component;
      try {
        component = await readFile(resolvedComponent, 'utf8');
      } catch {
        throw new Error(`Missing component ${componentType}/${fileName} used by ${relativePath}`);
      }

      html = html.replace(match[0], component);
      includeCount += 1;
    }

    if (html.includes('<!-- @include:')) {
      throw new Error(`An unresolved component include remains in ${relativePath}`);
    }

    const outputPath = path.join(projectRoot, relativePath);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
  }

  console.log(`Built ${pageFiles.length} HTML pages with ${includeCount} component includes.`);
  console.log('Generated pages in the project root; assets and data files were not modified.');
}

build().catch((error) => {
  console.error(`Build failed: ${error.message}`);
  process.exitCode = 1;
});
