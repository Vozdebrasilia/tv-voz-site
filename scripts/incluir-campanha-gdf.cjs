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


// Health only. Reuse the completed recording, never charge on page views.
// Generation is limited to an explicitly requested production commit and included quota.
(async function healthVoice(){
 const file='saude-beleza/index.html', asset='saude-beleza/viva-saude-20261215.mp3';
 const url='https://www.voznewsbrasil.com.br/'+asset;
 if(!fs.existsSync(file))return;
 let html=fs.readFileSync(file,'utf8');
 const section=html.match(/<section id="vn-health-presentation"[\s\S]*?<\/section>/);
 if(!section){console.log('VIVA Saúde: apresentação ausente');return}
 const spoken=section[0].match(/<p>([\s\S]*?)<\/p>/)?.[1];
 if(!spoken)return;
 const text=spoken.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
 const isAudio=(type,bytes)=>/^audio\/(?:mpeg|mp3)/i.test(type||'')&&bytes.length>20000;
 let bytes=null;
 try{const old=await fetch(url,{signal:AbortSignal.timeout(8000)});if(old.ok&&/^audio\//i.test(old.headers.get('content-type')||'')){const b=Buffer.from(await old.arrayBuffer());if(isAudio(old.headers.get('content-type'),b))bytes=b}}catch{}
 if(!bytes){
  if(process.env.VERCEL_ENV!=='production'||!String(process.env.VERCEL_GIT_COMMIT_MESSAGE||'').startsWith('Saúde: narração natural com franquia existente, sem excedentes')){console.log('VIVA Saúde: sem áudio armazenado; geração não autorizada neste build');return}
  const key=process.env.ELEVENLABS_API_KEY;if(!key){console.log('VIVA Saúde: integração indisponível');return}
  const headers={'xi-api-key':key};
  const sub=await fetch('https://api.elevenlabs.io/v1/user/subscription',{headers,signal:AbortSignal.timeout(10000)});
  if(!sub.ok){console.log('VIVA Saúde: não foi possível verificar franquia; nenhuma geração');return}
  const s=await sub.json();
  const remaining=Number(s.character_limit)-Number(s.character_count);
  if(!['starter','creator','pro','scale','business','enterprise'].includes(String(s.tier).toLowerCase())||s.status!=='active'||!Number.isFinite(remaining)||remaining<text.length*2+100||s.can_extend_character_limit!==false){console.log('VIVA Saúde: franquia comercial sem excedentes não confirmada; nenhuma geração');return}
  const voices=await fetch('https://api.elevenlabs.io/v2/voices?category=premade&page_size=100',{headers,signal:AbortSignal.timeout(10000)});
  if(!voices.ok){console.log('VIVA Saúde: catálogo indisponível');return}
  const v=(await voices.json()).voices||[];
  const female=v.filter(x=>String(x.labels?.gender).toLowerCase()==='female'&&x.category==='premade');
  const voice=female.find(x=>/brazil|brasil|portuguese/i.test(JSON.stringify(x.labels)))||female.find(x=>/narrat|convers|warm/i.test(JSON.stringify(x.labels)))||female[0];
  if(!voice?.voice_id){console.log('VIVA Saúde: voz feminina indisponível');return}
  const audio=await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+encodeURIComponent(voice.voice_id)+'?output_format=mp3_44100_128',{method:'POST',headers:{...headers,'content-type':'application/json',accept:'audio/mpeg'},body:JSON.stringify({text,model_id:'eleven_multilingual_v2',language_code:'pt',voice_settings:{stability:0.55,similarity_boost:0.75,style:0.2,use_speaker_boost:true}}),signal:AbortSignal.timeout(50000)});
  if(!audio.ok){console.log('VIVA Saúde: geração recusada ('+audio.status+')');return}
  const b=Buffer.from(await audio.arrayBuffer());if(!isAudio(audio.headers.get('content-type'),b)){console.log('VIVA Saúde: resposta não é áudio válido');return}bytes=b;
 }
 fs.writeFileSync(asset,bytes);
 const updated=section[0].replace('<h2>Saúde e Bem-Estar</h2>','<h2>Saúde e Bem-Estar</h2><audio id="vn-health-narracao" controls preload="metadata" src="/'+asset+'" style="width:100%;margin:8px 0" aria-label="Narração completa da VIVA"></audio>');
 html=html.replace(section[0],updated);
 html=html.replace(/<button type="button" class="viva-trigger"[\s\S]*?<\/button>/,m=>m.replace('Apresentação','▶ Ouvir a VIVA'));
 const player="<script>(()=>{const a=document.getElementById('vn-health-narracao'),p=document.getElementById('vn-health-presentation'),b=document.querySelector('#vn-viva .viva-trigger'),close=p.querySelector('button');b.addEventListener('click',()=>{if(p.hidden)a.pause();else a.play().catch(()=>{})});close.addEventListener('click',()=>a.pause());})();</script>";
 html=html.replace(/<\/body>/i,m=>player+m);fs.writeFileSync(file,html);console.log('VIVA Saúde: MP3 completo instalado ('+bytes.length+' bytes)');
})().catch(()=>console.log('VIVA Saúde: integração indisponível; portal preservado'));
