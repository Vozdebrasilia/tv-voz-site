(() => {
  const end = Date.parse('2026-12-27T00:00:00-03:00');
  if (Date.now() < Date.parse('2026-12-11T00:00:00-03:00') || Date.now() >= end || document.querySelector('[data-campaign="333919"]')) return;
  const ad = document.createElement('aside');
  ad.dataset.campaign = '333919';
  ad.setAttribute('aria-label', 'Publicidade do Governo do Distrito Federal');
  ad.style.cssText = 'display:block;width:100%;box-sizing:border-box;padding:8px;text-align:center;grid-column:1/-1';
  const link = document.createElement('a');
  link.href = 'https://agenciabrasilia.df.gov.br/w/servicos-publicos-e-investimentos-ampliam-atendimento-a-populacao-do-distrito-federal?redirect=%2Fnoticias';
  link.target = '_blank';
  link.rel = 'sponsored noopener noreferrer';
  const image = document.createElement('img');
  image.src = '/gdf-entregas-333919.gif';
  image.alt = 'GDF — Entregas 2026: praças reformadas e iluminadas';
  image.width = 728;
  image.height = 90;
  image.style.cssText = 'display:block;width:100%;max-width:728px;height:auto;margin:auto';
  link.append(image);
  ad.append(link);
  document.body.prepend(ad);
  const timer = setInterval(() => {
    if (Date.now() >= end) { ad.remove(); clearInterval(timer); }
  }, 60000);
})();