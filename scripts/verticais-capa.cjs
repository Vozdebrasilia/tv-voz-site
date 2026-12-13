const fs=require('node:fs'),path=require('node:path');
const verticals=[
['energia','Energia','energia'],['moveis-decoracao','Casa, Móveis e Decoração','casa'],['poder-justica-cidadania','Poder, Justiça e Cidadania','poder'],['mobilidade','Mobilidade, Aviação e Transportes','mobilidade'],['tecnologia-ia-midia','Tecnologia, IA e Mídia','tecnologia'],['saude-beleza','Saúde e Bem-Estar','saude'],['economia-negocios-consumo','Economia, Negócios e Consumo','economia'],['gastronomia','Turismo, Hotelaria e Gastronomia','turismo'],['educacao-carreiras-cultura','Educação, Carreiras e Cultura','educacao'],['estilo-esporte-experiencias','Estilo, Esporte e Experiências','estilo']];
const aliases={'justica-seguranca-cidadania':'poder-justica-cidadania'};
const valid=new Set(verticals.map(v=>v[0]).concat(Object.keys(aliases)));
const esc=s=>String(s||'').replace(/&(?!(amp|lt|gt|quot|#\d+);)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const plain=s=>String(s||'').replace(/<[^>]*>/g,'').trim();
const get=(h,re)=>h.match(re)?.[1]||'';
const home=fs.readFileSync('index.html','utf8');
const old=fs.readFileSync('edicao-2026-12-08.js','utf8');
const records=[];
const groups=[...old.matchAll(/const stories = (\[[\s\S]*?\]);/g)].map(m=>JSON.parse(m[1]));
for(const group of groups)for(const s of group)if(valid.has(s.slug)) records.push({...s,day:s.date.includes('17/12')?9:Number((s.date.match(/(\d{2})\/12/)||[])[1]||0),credit:'Imagem de arquivo ou ilustrativa · acervo editorial'});
const fresh=JSON.parse(get(old,/const data=(\[\[.*?\]\]);/));
for(const s of fresh)records.push({slug:s[0],category:s[1],title:s[2],date:s[3]+'/2026 · Fato: '+s[4],day:Number(s[3].slice(0,2)),source:s[5],lead:s[6],context:s[7]+' '+s[8],image:s[9],credit:s[10]});
const sec=get(home,/(<section id="voz-edicao-1112"[\s\S]*?<\/section>)/);
for(const m of sec.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)){
 const h=m[0],slug=get(h,/href="\/([^/"#]+)\/#voz1112-\d+"/);
 if(!valid.has(slug))continue;
 const p=[...h.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(x=>plain(x[1])).filter(x=>!x.startsWith('Apuração:')&&!x.startsWith('Abrir vertical'));
 records.push({slug,title:plain(get(h,/<h3[^>]*>(.*?)<\/h3>/)),date:'11/12/2026',day:11,source:plain(get(h,/<small>Apuração:([\s\S]*?)<\/small>/)),lead:p[0],context:p.slice(1).join(' '),image:get(h,/<img[^>]*src="([^"]+)"/),credit:plain(get(h,/<figcaption>(.*?)<\/figcaption>/))});
}
const existing=[
['poder-justica-cidadania','roubos-veiculos-df-13-12-2026',13,1043],['mobilidade','ciclovia-rota-de-fuga-df-13-12-2026',13,1021],['tecnologia-ia-midia','funttel-inovacao-telecomunicacoes-13-12-2026',13,930],['gastronomia','natal-palacio-alvorada-13-12-2026',13,800],['tecnologia-ia-midia','anatel-concurso-fotos-videos-13-12-2026',13,1201],['educacao-carreiras-cultura','dia-nacional-forro-mapeamento-rio-13-12-2026',13,1100],['economia-negocios-consumo','brinquedos-seguros-natal-13-12-2026',13,940]];
for(const [slug,name,day,time] of existing){const f='noticias/'+name+'.html';if(!fs.existsSync(f))continue;const h=fs.readFileSync(f,'utf8'), title=plain(get(h,/<h1[^>]*>(.*?)<\/h1>/)), fig=get(h,/(<figure>[\s\S]*?<\/figure>)/);const after=h.slice(h.indexOf(fig)+fig.length);const lead=plain(get(after,/<p>(.*?)<\/p>/));records.push({slug,title,day,time,date:'13/12/2026',lead,image:get(fig,/<img[^>]*src="([^"]+)"/),credit:plain(get(fig,/<figcaption>(.*?)<\/figcaption>/)),href:'/'+f,source:'Agência Brasil / Agência Brasília'});}
const equivalent=(a,b)=>{const x=a.title.toLowerCase(),y=b.title.toLowerCase();return (x.includes('ciclovia')&&y.includes('ciclovia'))||(x.includes('alvorada')&&y.includes('alvorada'))||((x.includes('funttel')||x.includes('1,43 bilhão'))&&(y.includes('funttel')||y.includes('1,43 bilhão')))||x===y};
function openVerticalLinks(html){return html.replace(/<a\b[^>]*>/gi,t=>{const href=get(t,/\bhref=["']([^"']+)["']/i);const route=href.replace(/^https?:\/\/(?:www\.)?voznewsbrasil\.com\.br/i,'').replace(/^\/+|\/+$/g,'');if(!valid.has(route))return t;return t.replace(/\s+target=["'][^"']*["']/gi,'').replace(/\s+rel=["'][^"']*["']/gi,'').replace(/>$/,' target="_blank" rel="noopener noreferrer">');});}
function articlePage(s,slug,i){
 if(s.href&&fs.existsSync(s.href.replace(/^\//,'')))return s.href;
 const file='noticias/vertical-'+slug+'-'+String(s.day).padStart(2,'0')+'12-2026-'+i+'.html';
 const photo=s.image||'/assets/verticais-2026-10/'+verticals.find(v=>v[0]===slug)[2]+'.jpg';
 const html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(s.title)+' | Voz News Brasil</title><style>body{margin:0;font:18px/1.65 Arial,sans-serif;color:#102b45;background:#f4f6f8}header{background:#071728;padding:16px 5%;border-bottom:3px solid #d4af37}header img{width:130px;vertical-align:middle}header a{color:white;margin-right:20px}main{max-width:900px;margin:20px auto;background:white;padding:26px}h1{font-size:clamp(28px,4vw,46px);line-height:1.12}figure{margin:20px 0}figure img{width:100%;max-height:520px;object-fit:contain}small,figcaption{font-size:12px;color:#45576b}p{text-align:justify}footer{border-top:1px solid #ddd;padding-top:16px}</style></head><body><header><a href="/"><img src="/logo-voznews-oficial.png" alt="Voz News Brasil"></a><a href="/'+slug+'/">Voltar à vertical</a></header><main><article><small>'+esc(s.date)+'</small><h1>'+esc(s.title)+'</h1><p><strong>Redação Voz News Brasil</strong></p><figure><img src="'+esc(photo)+'" alt="'+esc(s.title)+'"><figcaption>'+esc(s.credit||'Imagem ilustrativa · acervo editorial')+'</figcaption></figure><p>'+esc(s.lead)+'</p><p>'+esc(s.context||'')+'</p><footer>Apuração: '+esc(s.source||'Acervo editorial Voz News Brasil')+'</footer></article></main></body></html>';
 fs.mkdirSync('noticias',{recursive:true});fs.writeFileSync(file,html);return '/'+file;
}
const css='<style>#voznews-edicao-20261213{display:none!important}#vn-vertical-front{box-sizing:border-box;width:min(1230px,96%);margin:20px auto;background:#0b2139;border:1px solid #d4af37;border-radius:14px;padding:16px;font:16px/1.5 Arial,sans-serif;color:white}#vn-vertical-front *{box-sizing:border-box}#vn-vertical-front h1{font-size:clamp(23px,3.2vw,34px);line-height:1.18;color:white;margin:4px 0 14px}#vn-vertical-front .vn-date{color:#f2d47d;font-size:12px;font-weight:bold}#vn-vertical-front .vn-front-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}#vn-vertical-front article{background:#15334f;border:1px solid #9d8756;border-radius:10px;overflow:hidden;min-width:0}#vn-vertical-front figure{margin:0}#vn-vertical-front article img{display:block;width:100%;height:180px;object-fit:cover;animation:none!important;transform:none!important}#vn-vertical-front figcaption{font-size:10px;padding:4px 8px;color:#d6e2f0}#vn-vertical-front .vn-copy{padding:12px}#vn-vertical-front h3{font-size:19px;line-height:1.25;margin:7px 0;color:white}#vn-vertical-front p{font-size:14px;line-height:1.5;color:#edf3fa;margin:8px 0;text-align:justify}#vn-vertical-front a{color:inherit;text-decoration:none}#vn-vertical-front a:hover{text-decoration:underline}#vn-vertical-front .vn-read{font-size:13px;color:#f5d477;font-weight:bold}#vn-other-verticals{box-sizing:border-box;width:min(1230px,96%);margin:16px auto 24px;padding:14px;background:#0b2139;border:1px solid #496079;border-radius:12px;color:white;font:14px Arial,sans-serif}#vn-other-verticals h2{font-size:18px;color:#f2d47d;margin:0 0 10px}#vn-other-verticals .vn-other-grid{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:7px}#vn-other-verticals a{display:flex;flex-direction:column;background:#15334f;border:1px solid #496079;border-radius:7px;overflow:hidden;text-decoration:none;color:white;text-align:center}#vn-other-verticals img{display:block;width:100%;height:78px;object-fit:cover}#vn-other-verticals span{display:flex;align-items:center;justify-content:center;padding:6px;font-size:11px;font-weight:bold;min-height:45px;flex:1}#vn-other-verticals a:hover{border-color:#d4af37}@media(max-width:1000px){#vn-vertical-front .vn-front-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#vn-other-verticals .vn-other-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:520px){#vn-vertical-front .vn-front-grid{grid-template-columns:1fr}#vn-vertical-front article img{height:210px}#vn-other-verticals .vn-other-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}</style>';
let count=0;
for(const [slug,label,asset] of verticals){
 const sorted=records.filter(s=>s.slug===slug&&s.title&&s.lead).sort((a,b)=>b.day-a.day||(b.time||0)-(a.time||0)||Number(!!b.href)-Number(!!a.href));
 const selected=[];for(const s of sorted){if(selected.some(t=>equivalent(t,s)))continue;selected.push(s);if(selected.length===4)break;}
 if(selected.length!==4)throw new Error('Quatro notícias não encontradas: '+slug+' ('+selected.length+')');
 const used=new Set();const cards=selected.map((s,i)=>{const href=articlePage(s,slug,i);let img=s.image||'/assets/verticais-2026-10/'+asset+'.jpg';if(used.has(img)){const alternative='/assets/verticais-2026-10-v2/'+asset+'.jpg';if(fs.existsSync(alternative.slice(1))&&!used.has(alternative))img=alternative;}used.add(img);const credit=img===s.image?s.credit:'Imagem ilustrativa · acervo editorial';return '<article><figure><a href="'+esc(href)+'"><img src="'+esc(img)+'" alt="'+esc(s.title)+'" loading="eager" decoding="async"></a><figcaption>'+esc(credit||'Imagem de arquivo · acervo editorial')+'</figcaption></figure><div class="vn-copy"><small class="vn-date">'+esc(s.date)+'</small><h3><a href="'+esc(href)+'">'+esc(s.title)+'</a></h3><p>'+esc(s.lead)+'</p><a class="vn-read" href="'+esc(href)+'">Leia a reportagem →</a></div></article>';}).join('');
 const other=verticals.filter(v=>v[0]!==slug).map(v=>'<a href="/'+v[0]+'/" target="_blank" rel="noopener noreferrer"><img src="/assets/verticais-2026-10/'+v[2]+'.jpg" alt="" loading="lazy"><span>'+esc(v[1])+'</span></a>').join('');
 const insert='<section id="vn-vertical-front">'+css+'<div class="vn-date">VOZ NEWS BRASIL</div><h1>'+esc(label)+'</h1><div class="vn-front-grid">'+cards+'</div></section><nav id="vn-other-verticals" aria-label="Outras nove verticais"><h2>Conheça também as outras verticais</h2><div class="vn-other-grid">'+other+'</div></nav>';
 for(const route of [slug,...Object.keys(aliases).filter(k=>aliases[k]===slug)]){const f=route+'/index.html';if(!fs.existsSync(f))continue;let h=fs.readFileSync(f,'utf8');if(!h.includes('id="vn-vertical-front"')){
 h=h.replace(/<nav\b[^>]*class="v1112-nav"[\s\S]*?<\/nav>/g,'');
 h=h.replace(/<nav\b[^>]*class="vnl-nav"[^>]*>[\s\S]*?<\/nav>/gi,'');
 h=h.replace(/— edição de hoje/g,'— edição de 11 de dezembro');
 const bodyEnd=h.search(/<body\b[^>]*>/i);
 const headStart=h.search(/<header\b/i);
 let archived='';
 if(bodyEnd>=0&&headStart>bodyEnd){const end=h.indexOf('>',bodyEnd)+1;let before=h.slice(end,headStart);before=before.replace(/<section\b[^>]*>[\s\S]*?<\/section>/gi,m=>{archived+=m;return '';});h=h.slice(0,end)+before+h.slice(headStart);}

 h=h.replace(/<article\b[^>]*id="sebrae-decio-1112"[\s\S]*?<\/article>/gi,'');
 if(!/<\/header>/i.test(h))throw new Error('Cabeçalho ausente: '+f);
 h=h.replace(/<\/header>/i,'</header>'+insert+archived);}
 fs.writeFileSync(f,openVerticalLinks(h));count++;}
 console.log(label+': '+selected.length+' matérias e '+(verticals.length-1)+' verticais relacionadas');
}
fs.writeFileSync('index.html',openVerticalLinks(home));
console.log('Capas de verticais atualizadas: '+count);
