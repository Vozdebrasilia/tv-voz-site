(() => {
  const stories = [
  {
    "slug": "energia",
    "category": "Energia",
    "title": "Leilão de baterias contrata 3 GW para o sistema elétrico",
    "date": "04/12",
    "source": "Ministério de Minas e Energia",
    "lead": "O primeiro leilão brasileiro voltado a baterias selecionou 93 empreendimentos, segundo o Ministério de Minas e Energia. A contratação soma 3 GW de potência, com investimentos previstos superiores a R$ 20 bilhões.",
    "context": "O armazenamento permite deslocar eletricidade de horários com oferta abundante para períodos de maior demanda. Para acompanhar o resultado, importa distinguir potência contratada de capacidade de armazenamento e observar o cronograma dos projetos.",
    "image": "https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/com-alta-competitividade-leilao-de-baterias-contrata-3-gw-e-garante-r-20-bilhoes-em-investimentos/banner-portal-6.png/@@images/cf2a151d-a724-4718-865a-599bb86741c0.png"
  },
  {
    "slug": "moveis-decoracao",
    "category": "Casa, Móveis e Decoração",
    "title": "Financiamento verde entra na conta de quem fabrica móveis",
    "date": "03/12",
    "source": "Ministério do Desenvolvimento, Indústria, Comércio e Serviços",
    "lead": "O MDIC reuniu representantes da indústria e de instituições financeiras para discutir crédito voltado à descarbonização industrial. O encontro integrou a agenda da Nova Indústria Brasil.",
    "context": "Para fabricantes de móveis, a discussão aponta para investimentos em equipamentos mais eficientes, redução de desperdício e medição do consumo de energia. O desafio é mostrar ao financiador quanto a mudança economiza e em quanto tempo se paga.",
    "image": "/assets/verticais-2026-10/casa.jpg"
  },
  {
    "slug": "poder-justica-cidadania",
    "category": "Poder, Justiça e Cidadania",
    "title": "GDF envia à Câmara Legislativa proposta sobre o controle do BRB",
    "date": "08/12",
    "source": "UOL, com confirmação da assessoria do GDF",
    "lead": "O Governo do Distrito Federal encaminhou à Câmara Legislativa uma proposta que autoriza a transferência do controle do Banco de Brasília. Segundo o UOL, a redação prioriza a transferência a um ente público federal e admite negociar uma venda.",
    "context": "O protocolo abre uma etapa legislativa. A análise dos distritais e as condições de uma eventual transação são os próximos pontos a acompanhar.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "mobilidade",
    "category": "Mobilidade, Aviação e Transportes",
    "title": "Parceria mira qualificação de mil trabalhadores em eletromobilidade",
    "date": "02/12",
    "source": "Ministério do Trabalho e Emprego",
    "lead": "O Ministério do Trabalho e Emprego e a Universidade Federal do ABC anunciaram parceria para qualificar mil trabalhadores do Grande ABC em eletromobilidade.",
    "context": "A formação acompanha mudanças no setor de transporte, que passa a demandar profissionais preparados para tecnologias elétricas. O alcance da iniciativa dependerá da oferta de turmas e da conexão com as vagas da região.",
    "image": "/assets/verticais-2026-10-v2/mobilidade.jpg"
  },
  {
    "slug": "tecnologia-ia-midia",
    "category": "Tecnologia, IA e Mídia",
    "title": "Polícia Federal pauta estratégia de inteligência artificial para esta terça",
    "date": "02/12 · agenda de 08/12",
    "source": "Polícia Federal",
    "lead": "A Polícia Federal informou que levaria sua estratégia de inteligência artificial à deliberação do Comitê de Governança nesta terça-feira, 8 de dezembro. A pauta seguiu reuniões com representantes da Interpol e das Nações Unidas.",
    "context": "Uma estratégia institucional ajuda a definir responsabilidades pelo uso da tecnologia e critérios de supervisão e auditoria. O anúncio da pauta antecede a divulgação de eventual decisão do comitê.",
    "image": "/assets/verticais-2026-10-v2/tecnologia.jpg"
  },
  {
    "slug": "saude-beleza",
    "category": "Saúde e Bem-Estar",
    "title": "Celina Leão apresenta ao MPDFT propostas para reorganizar a saúde do DF",
    "date": "08/12 · reunião em 07/12",
    "source": "Portal do Callado",
    "lead": "A governadora Celina Leão apresentou a representantes do Ministério Público do DF e Territórios as linhas de uma reorganização da rede pública de saúde. A reunião ocorreu no Palácio do Buriti, na segunda-feira.",
    "context": "Entre os pontos divulgados estão a redução de entraves administrativos, o monitoramento da rede e a elaboração de um diagnóstico. Os prazos, as metas e os efeitos sobre o atendimento serão centrais para avaliar a proposta.",
    "image": "/assets/verticais-2026-10-v2/saude.jpg"
  },
  {
    "slug": "economia-negocios-consumo",
    "category": "Economia, Negócios e Consumo",
    "title": "Mutirão do Procon-DF para dívidas com o BRB vai até sexta-feira",
    "date": "27/11 · serviço até 11/12",
    "source": "Agência Brasília",
    "lead": "O Procon-DF mantém até 11 de dezembro o mutirão de renegociação de dívidas ligado ao BRB. O atendimento presencial atende clientes do BRBCard e do banco, e a Financeira BRB dispõe de canal pelo WhatsApp.",
    "context": "Antes de fechar acordo, o consumidor pode comparar o desconto à vista com o custo total do parcelamento e confirmar por escrito as condições oferecidas.",
    "image": "/assets/verticais-2026-10/economia.jpg"
  },
  {
    "slug": "gastronomia",
    "category": "Turismo, Hotelaria e Gastronomia",
    "title": "Decreto regulamenta a Lei Geral do Turismo",
    "date": "07/12",
    "source": "Secretaria de Comunicação Social da Presidência da República",
    "lead": "O Decreto nº 13.197, publicado no Diário Oficial na segunda-feira, regulamenta a Lei Geral do Turismo. O texto detalha regras da política nacional do setor.",
    "context": "A regulamentação interessa a meios de hospedagem, agências e prestadores de serviços turísticos. Para o setor, o próximo passo é acompanhar como as regras serão aplicadas no cadastro e na operação dos serviços.",
    "image": "/assets/verticais-2026-10/turismo.jpg"
  },
  {
    "slug": "educacao-carreiras-cultura",
    "category": "Educação, Carreiras e Cultura",
    "title": "MEC recebe inscrições para comissões nacionais até quinta-feira",
    "date": "04/12 · inscrições até 10/12",
    "source": "Ministério da Educação",
    "lead": "O Ministério da Educação abriu chamadas públicas para organizações da sociedade civil que queiram integrar comissões nacionais ligadas à Secretaria de Educação Continuada, Alfabetização de Jovens e Adultos, Diversidade e Inclusão.",
    "context": "As inscrições seguem até 10 de dezembro. Cada edital define os requisitos de participação e os documentos que a organização deve apresentar.",
    "image": "/assets/verticais-2026-10-v2/educacao.jpg"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "category": "Estilo, Esporte e Experiências",
    "title": "Zanara é apresentada como mascote da Copa do Mundo Feminina de 2027",
    "date": "07/12 · apresentação em 06/12",
    "source": "Ministério do Esporte",
    "lead": "Zanara, arara inspirada na biodiversidade brasileira, foi apresentada como mascote da Copa do Mundo Feminina da FIFA de 2027. Marta participou da apresentação, realizada na CCXP, em São Paulo.",
    "context": "A escolha associa o torneio à fauna brasileira e oferece um símbolo para as ações de divulgação da competição que será sediada no país.",
    "image": "/assets/verticais-2026-10-v2/estilo.jpg"
  },
  {
    "slug": "agenda-brasilia",
    "category": "Brasília",
    "title": "Brasília recebe seminário federal de participação social nos dias 8 e 9",
    "date": "07/12 · evento em 08 e 09/12",
    "source": "Secretaria-Geral da Presidência da República",
    "lead": "A Secretaria-Geral da Presidência realiza nesta terça e quarta o seminário Governo do Povo, no Centro Internacional de Convenções do Brasil, em Brasília.",
    "context": "A programação reúne gestores e representantes da sociedade civil para discutir mecanismos de participação social e encaminhar propostas ao governo federal.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  }
];
  const route = location.pathname.replace(/^\/+|\/+$/g, '');
  const isHome = ['', 'index.html'].includes(route);
  const selected = isHome ? [stories[2],stories[5],stories[10],...stories.filter((_,i)=>![2,5,10].includes(i))] : stories.filter(item => item.slug === route.replace(/\/index\.html$/, ''));
  if (!selected.length || document.getElementById('voznews-edicao-20261208')) return;
  const section = document.createElement('section');
  section.id = 'voznews-edicao-20261208';
  section.setAttribute('aria-labelledby','voznews-title-20261208');
  const node = (tag, value) => {
    const element = document.createElement(tag);
    if (value !== undefined) element.textContent = value;
    return element;
  };
  const frame = node('div');
  frame.className = 'ed8-frame';
  const heading = node('h2', isHome ? 'Edição de 8 de dezembro de 2026' : 'Edição de 8 de dezembro');
  heading.id = 'voznews-title-20261208';
  frame.append(heading);
  const grid = node('div');
  grid.className = 'ed8-grid';
  for (const story of selected) {
    const article = node('article');
    const photo = node('img');
    photo.src = story.image;
    photo.alt = 'Imagem ilustrativa da editoria ' + story.category;
    photo.loading = 'lazy';
    photo.addEventListener('error', () => { photo.src = '/logo-voznews-oficial.png'; }, { once: true });
    const body = node('div');
    body.className = 'ed8-copy';
    body.append(node('small', story.category + ' · ' + story.date));
    body.append(node('h3', story.title), node('p', story.lead));
    const details = node('details');
    details.append(node('summary','Leia mais'),node('p',story.context),node('small','Apuração: '+story.source+'. Imagem ilustrativa.'));
    body.append(details);
    article.append(photo,body);
    grid.append(article);
  }
  frame.append(grid);
  section.append(frame);
  const css = node('style',`
    #voznews-edicao-20261208{background:#f2f6fa;color:#11283d;padding:24px 4%;font:16px/1.55 Arial,sans-serif}
    #voznews-edicao-20261208 .ed8-frame{max-width:1280px;margin:auto}
    #voznews-edicao-20261208 h2{margin:0 0 16px;font-size:clamp(23px,3vw,33px);color:#11283d}
    #voznews-edicao-20261208 .ed8-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,295px),1fr));gap:16px}
    #voznews-edicao-20261208 article{background:white;border:1px solid #d4dfe9;border-radius:12px;overflow:hidden}
    #voznews-edicao-20261208 img{display:block;width:100%;height:155px;object-fit:cover}
    #voznews-edicao-20261208 .ed8-copy{padding:14px 17px}
    #voznews-edicao-20261208 h3{font-size:21px;line-height:1.2;color:#11283d;margin:5px 0 8px}
    #voznews-edicao-20261208 small{color:#455d73;font-size:12px}
    #voznews-edicao-20261208 p{color:#20374c;margin:0 0 10px}
    #voznews-edicao-20261208 summary{cursor:pointer;color:#1d567c;font-weight:bold}
    #voznews-edicao-20261208 details p{margin-top:8px}
  `);
  section.prepend(css);
  const anchor = route.startsWith('moveis-decoracao')
    ? document.getElementById('voznews-layout-piloto')
    : document.querySelector('header');
  if (anchor) anchor.after(section);
  else document.body.prepend(section);
})();