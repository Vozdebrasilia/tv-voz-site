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
      if (!html.includes(tag) && /<body\b[^>]*>/i.test(html)) fs.writeFileSync(file, html.replace(/<body\b[^>]*>/i, body => body + tag));
    }
  }
}
visit('.');
