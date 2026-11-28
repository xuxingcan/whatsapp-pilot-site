'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');

async function prepareSite() {
  let html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  await fs.mkdir(output, { recursive: true });

  // Each resource gets a content version, including configuration edited on GitHub.
  // Query strings preserve the same file paths for local previews and Pages subpaths.
  const versions = {};
  for (const filename of ['styles.css', 'site-config.js', 'app.js']) {
    const content = await fs.readFile(path.join(root, filename));
    const version = createHash('sha256').update(content).digest('hex').slice(0, 16);
    const escapedName = filename.replace(/\./g, '\\.');
    const reference = new RegExp(`((?:href|src)=["'])\\./${escapedName}(?:\\?[^"']*)?(["'])`, 'g');
    let matches = 0;
    html = html.replace(reference, (_match, prefix, suffix) => {
      matches += 1;
      return `${prefix}./${filename}?v=${version}${suffix}`;
    });
    if (matches !== 1) throw new Error(`Expected exactly one HTML reference to ${filename}, found ${matches}`);
    await fs.writeFile(path.join(output, filename), content);
    versions[filename] = version;
  }

  await fs.cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
  await fs.copyFile(path.join(root, '.nojekyll'), path.join(output, '.nojekyll'));
  await fs.writeFile(path.join(output, 'index.html'), html, 'utf8');
  console.log(`Prepared GitHub Pages files in ${output}`);
  console.log(JSON.stringify(versions));
}

prepareSite().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
