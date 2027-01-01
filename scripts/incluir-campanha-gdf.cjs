const fs = require('node:fs');
const path = require('node:path');
const tag = '<script src="/gdf-entregas-333919.js" defer></script>';
const photoCreditStyle = "<style id=\"voz-creditos-discretos\">/* Crédito de fotografia: discreto, na base direita, sem tarja. */\nfigure:has(> figcaption[style*=\"vertical-rl\"]),#edicao-2026-12-03 figure,#boletim-3011-agendas figure,#voz-edicao-3011 figure{display:block!important;grid-template-columns:none!important}\nfigcaption[style*=\"vertical-rl\"],#vn-edicao-2012 figcaption,#vn-edicao-1912 figcaption,#voz-edicao-1912 figcaption,#edicao-2026-12-03 figcaption,#boletim-3011-agendas figcaption,#voz-edicao-3011 figcaption,main>figure>figcaption{position:static!important;display:block!important;writing-mode:horizontal-tb!important;max-width:100%;max-height:none!important;background:transparent!important;color:#64748b!important;text-align:right!important;font:10px/1.25 Arial,sans-serif!important;padding:3px 7px!important;overflow-wrap:anywhere;border:0!important;border-radius:0!important}\n#edicao-2026-12-03 figcaption,#boletim-3011-agendas figcaption,#voz-edicao-3011 figcaption{color:#b4c0ce!important}\n</style>";
function visit(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    if (item.name.startsWith('.') || item.name === 'node_modules') continue;
    const file = path.join(dir, item.name);
    if (item.isDirectory()) visit(file);
    else if (item.isFile() && /\.html?$/i.test(item.name)) {
      const html = fs.readFileSync(file, 'utf8');
      const clean = html.replace(/<script\b[^>]*\bsrc=["'](?:\/|\.\/)?leite-materno-2026\.js(?:\?[^"']*)?["'][^>]*>\s*<\/script>/gi, '');
      let output = clean.includes(tag) ? clean : clean.replace(/<body\b[^>]*>/i, body => body + tag);
      if (/<figcaption\b/i.test(output) && !output.includes('id="voz-creditos-discretos"')) output = output.replace(/<\/head>/i, end => photoCreditStyle + end);
      if (output !== html) fs.writeFileSync(file, output);
    }
  }
}
require('./verticais-capa.cjs');
require('./edicao-2026-12-20.cjs');

// Preserva o acesso à série infantil mesmo quando a capa da vertical é recomposta.
(function preservarAbaNina(){
 const files=['index.html','energia/index.html','moveis-decoracao/index.html','poder-justica-cidadania/index.html','justica-seguranca-cidadania/index.html','mobilidade/index.html','tecnologia-ia-midia/index.html','saude-beleza/index.html','economia-negocios-consumo/index.html','gastronomia/index.html','educacao-carreiras-cultura/index.html','estilo-esporte-experiencias/index.html'];
 const href='/nina-turma-da-natureza.html';
 const link='<nav aria-label="Série infantil" style="max-width:1230px;margin:10px auto;padding:0 16px"><a href="'+href+'" style="display:inline-block;background:#174936;color:white;padding:10px 16px;border:1px solid #b7d67c;border-radius:8px;font:700 14px Arial,sans-serif;text-decoration:none">Nina — Turma da Natureza</a></nav>';
 for(const file of files){
   if(!fs.existsSync(file))continue;
   let html=fs.readFileSync(file,'utf8');
   if(html.includes('href="'+href+'"'))continue;
   if(/<\/header>/i.test(html))html=html.replace(/<\/header>/i,m=>m+link);
   else html=html.replace(/<body\b[^>]*>/i,m=>m+link);
   fs.writeFileSync(file,html);
 }
})();

visit('.');



// Static Portuguese narration: open-weight Kokoro, no metered TTS API.
(async function healthVoice(){
 const file='saude-beleza/index.html',asset='saude-beleza/viva-saude-20261215-flori.wav';
 const url='https://www.voznewsbrasil.com.br/'+asset;
 if(!fs.existsSync(file))return;
 let html=fs.readFileSync(file,'utf8');
 const section=html.match(/<section id="vn-health-presentation"[\s\S]*?<\/section>/);
 if(!section){console.log('VIVA Saúde: apresentação ausente');return}
 const spoken=section[0].match(/<p>([\s\S]*?)<\/p>/)?.[1];
 if(!spoken)return;
 const text=spoken.replace(/Flory\b/g,'Florí').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\b2026\b/g,'dois mil e vinte e seis').replace(/\b2027\b/g,'dois mil e vinte e sete');
 const valid=b=>b.length>1000000&&b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WAVE';
 let bytes=null;
 try{const old=await fetch(url,{signal:AbortSignal.timeout(8000)});if(old.ok&&/^audio\//i.test(old.headers.get('content-type')||'')){const b=Buffer.from(await old.arrayBuffer());if(valid(b))bytes=b}}catch{}
 if(!bytes){
  if(process.env.VERCEL_ENV!=='production'||!String(process.env.VERCEL_GIT_COMMIT_MESSAGE||'').startsWith('Saúde: corrigir pronúncia de Florí')){console.log('VIVA Saúde: sem gravação armazenada');return}
  const os=require('node:os'),{spawnSync}=require('node:child_process');
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'viva-saude-'));
  const env={PATH:process.env.PATH,HOME:tmp,TMPDIR:tmp,LANG:'C.UTF-8',PYTHONUTF8:'1',OMP_NUM_THREADS:'2',OPENBLAS_NUM_THREADS:'2',MKL_NUM_THREADS:'2'};
  const run=(cmd,args,timeout)=>{const a=spawnSync(cmd,args,{cwd:tmp,env,timeout,encoding:'utf8',maxBuffer:2000000});if(a.status!==0){console.log('VIVA Saúde: etapa '+cmd.split('/').pop()+' falhou: '+String(a.stderr||a.error?.message||'').split('\n').slice(-5).join(' ').slice(0,500));throw Error('Etapa de voz não concluída')}};
  try{
   run('python3',['-m','venv',path.join(tmp,'venv')],30000);
   const python=path.join(tmp,'venv','bin','python');
   run(python,['-m','pip','install','--disable-pip-version-check','--quiet','--only-binary=:all:','kokoro-onnx==0.6.1'],120000);
   fs.writeFileSync(path.join(tmp,'texto.txt'),text);
   fs.writeFileSync(path.join(tmp,'gerar.py'),[
    'import urllib.request, pathlib, wave, numpy as np',
    'from kokoro_onnx import Kokoro',
    'root = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/"',
    'for name in ["kokoro-v1.0.int8.onnx", "voices-v1.0.bin"]:',
    '    urllib.request.urlretrieve(root + name, name)',
    'tts = Kokoro("kokoro-v1.0.int8.onnx", "voices-v1.0.bin")',
    'text = pathlib.Path("texto.txt").read_text(encoding="utf8")',
    'samples, rate = tts.create(text, voice="pf_dora", speed=0.96, lang="pt-br")',
    'samples = np.asarray(samples).reshape(-1)',
    'assert len(samples) / rate > 35, "Narração incompleta"',
    'pcm = (np.clip(samples, -1, 1)*32767).astype("<i2")',
    'with wave.open("viva.wav", "wb") as f:',
    '    f.setnchannels(1); f.setsampwidth(2); f.setframerate(rate); f.writeframes(pcm.tobytes())'
   ].join('\n'));
   console.log('VIVA Saúde: gerando gravação neural brasileira sem API paga');
   run(python,['gerar.py'],180000);
   const b=fs.readFileSync(path.join(tmp,'viva.wav'));if(!valid(b))throw Error('Áudio inválido');bytes=b;
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 }
 fs.writeFileSync(asset,bytes);
 const updated=section[0].replace(/<p>([\s\S]*?)<\/p>/,'<p hidden style="display:none!important">$1</p>').replace('<h2>Saúde e Bem-Estar</h2>','<h2>Saúde e Bem-Estar</h2><audio id="vn-health-narracao" controls preload="metadata" src="/'+asset+'" style="width:100%;margin:8px 0" aria-label="Narração completa da VIVA"></audio>');
 html=html.replace(section[0],updated);
 html=html.replace(/<button type="button" class="viva-trigger"[\s\S]*?<\/button>/,m=>m.replace('Apresentação','▶ Ouvir a VIVA'));
 const player="<script>(()=>{const a=document.getElementById('vn-health-narracao'),p=document.getElementById('vn-health-presentation'),b=document.querySelector('#vn-viva .viva-trigger'),close=p.querySelector('button');b.addEventListener('click',()=>{if(p.hidden)a.pause();else a.play().catch(()=>{})});close.addEventListener('click',()=>a.pause());})();</script>";
 html=html.replace(/<\/body>/i,m=>player+m);fs.writeFileSync(file,html);console.log('VIVA Saúde: WAV completo instalado ('+bytes.length+' bytes)');
})().catch(()=>console.log('VIVA Saúde: gravação não concluída; portal preservado'));
