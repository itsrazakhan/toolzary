import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsRoots = [path.join(root, 'scripts'), path.join(root, 'assets', 'js')];
const jsonFiles = [
  path.join(root, 'package.json'),
  path.join(root, 'src', 'data', 'site.json'),
  path.join(root, 'data', 'tools.json'),
  path.join(root, 'data', 'categories.json')
];

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else if (entry.isFile() && target.endsWith('.js') || entry.isFile() && target.endsWith('.mjs')) files.push(target);
  }
  return files;
}

let errors = 0;
let checkedScripts = 0;
for (const directory of jsRoots) {
  for (const file of await walk(directory)) {
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    checkedScripts += 1;
    if (result.status !== 0) {
      errors += 1;
      console.error(`Syntax error: ${path.relative(root, file)}`);
      if (result.stderr) console.error(result.stderr.trim());
    }
  }
}

for (const file of jsonFiles) {
  try {
    JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    errors += 1;
    console.error(`Invalid JSON: ${path.relative(root, file)} — ${error.message}`);
  }
}

const version = (await readFile(path.join(root, 'VERSION'), 'utf8')).trim();
const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
if (packageJson.version !== version) {
  errors += 1;
  console.error('VERSION and package.json do not match.');
}

console.log(`Checked ${checkedScripts} JavaScript files and ${jsonFiles.length} JSON files.`);
console.log(`Project version: ${version}`);
if (errors) {
  console.error(`${errors} check(s) failed.`);
  process.exitCode = 1;
} else {
  console.log('All checks passed.');
}
