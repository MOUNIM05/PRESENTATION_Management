import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
const packages = lock.packages;
assert.ok(packages, 'Le lockfile doit utiliser le format npm moderne.');

for (const [name, entry] of Object.entries(packages)) {
  if (!name || entry.link) continue;
  assert.ok(typeof entry.version === 'string' && entry.version.length > 0,
    `Lockfile incomplet : ${name} ne possede pas de version. Regenerer le lockfile avant de publier.`);
}

// Vercel compile sous Linux. Un lockfile Windows doit aussi decrire ces binaires.
const linuxBindings = [
  ['esbuild', '@esbuild/linux-x64'],
  ['rollup', '@rollup/rollup-linux-x64-gnu'],
  ['lightningcss', 'lightningcss-linux-x64-gnu'],
  ['@tailwindcss/oxide', '@tailwindcss/oxide-linux-x64-gnu'],
];

for (const [parent, binding] of linuxBindings) {
  const parentKey = `node_modules/${parent}`;
  const entry = packages[`${parentKey}/node_modules/${binding}`] ?? packages[`node_modules/${binding}`];
  assert.ok(entry, `Binaire Linux absent du lockfile : ${binding}.`);
  assert.equal(entry.version, packages[parentKey].optionalDependencies[binding],
    `Version du binaire Linux incoherente : ${binding}.`);
  assert.ok(entry.integrity && entry.resolved, `Metadonnees npm incompletes : ${binding}.`);
}

console.log('Lockfile valide : versions completes et quatre binaires Linux decrits.');
