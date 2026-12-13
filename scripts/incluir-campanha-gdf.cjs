const fs = require('node:fs');
const path = require('node:path');
const tag = '<script src="/gdf-entregas-333919.js" defer></script>';
function visit(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    if (item.name.startsWith('.') || item.name === 'node_modules') continue;
    const file = path.join(dir, item.name);
    if (item.isDirectory()) visit(file);
    else if (item.isFile() && /\.html?$/i.test(item.name)) {
      const html = fs.readFileSync(file, 'utf8');
      const clean = html.replace(/<script\b[^>]*\bsrc=["'](?:\/|\.\/)?leite-materno-2026\.js(?:\?[^"']*)?["'][^>]*>\s*<\/script>/gi, '');
      const output = clean.includes(tag) ? clean : clean.replace(/<body\b[^>]*>/i, body => body + tag);
      if (output !== html) fs.writeFileSync(file, output);
    }
  }
}
require('./verticais-capa.cjs');
visit('.');

