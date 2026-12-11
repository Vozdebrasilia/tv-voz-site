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
visit('.');

// Destaque editorial Sebrae na capa e em todas as páginas com a edição de 11/12.
const sebrae = "<article id=\"sebrae-decio-1112\" style=\"grid-column:1/-1;background:#15334f;border:1px solid #d4af37;border-radius:14px;overflow:hidden;margin:16px 0\"><figure style=\"margin:0\"><img src=\"https://agenciasebrae.com.br/wp-content/uploads/2026/12/BR_NASB_EVCB_Plenaria_do_Conselhao_20281210-6667-scaled.jpg\" alt=\"Décio Lima, à direita, durante a plenária do Conselhão\" style=\"width:100%;height:auto;max-height:650px;object-fit:contain\" loading=\"eager\"><figcaption>Foto: Larissa Carvalho Moreira / Agência Sebrae de Notícias</figcaption></figure><div style=\"padding:24px\"><small>SEBRAE NACIONAL · EDIÇÃO DE 11/12/2026 · FATO DE 10/12/2026</small><h3 style=\"font-size:clamp(24px,3vw,38px)\">Décio Lima destaca internacionalização dos pequenos negócios brasileiros</h3><p>Na reunião do Conselhão em Brasília, realizada na quinta-feira (10), o presidente do Sebrae Nacional destacou a importância de abrir mercados internacionais às micro e pequenas empresas.</p><p>A parceria com a ApexBrasil ampliou a presença desse segmento em missões internacionais. O programa de qualificação para exportação atua em 17 estados e registrou aproximadamente 2,8 mil atendimentos em 2026, segundo a Agência Sebrae de Notícias.</p><p>O acesso a novos mercados exige preparação empresarial, inovação, planejamento comercial e capacidade de atender às exigências dos compradores. A iniciativa interessa aos empreendedores de diferentes setores da economia.</p><p><small>Redação Voz News Brasil · Apuração: Agência Sebrae de Notícias, 10/12/2026, 18h01.</small></p></div></article>";
function destacar(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name.startsWith('.')||entry.name==='node_modules')continue;const f=path.join(dir,entry.name);if(entry.isDirectory())destacar(f);else if(entry.name==='index.html'){const h=fs.readFileSync(f,'utf8');if(h.includes('id="voz-edicao-1112"')&&!h.includes('id="sebrae-decio-1112"')){const start=h.indexOf('id="voz-edicao-1112"');const grid=h.indexOf('<div class="v1112-grid">',start);if(grid>=0){const at=grid+'<div class="v1112-grid">'.length;fs.writeFileSync(f,h.slice(0,at)+sebrae+h.slice(at));}}}}}
destacar('.');
