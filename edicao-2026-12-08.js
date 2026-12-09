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

(() => {
  const stories = [
  {
    "slug": "energia",
    "category": "Energia",
    "title": "Teto de R$ 48,7 bilhões limita subsídios na conta de luz a partir de 2027",
    "date": "08/12",
    "source": "Ministério de Minas e Energia",
    "lead": "O Ministério de Minas e Energia informou que a reforma do setor elétrico estabelece um teto de R$ 48,7 bilhões para subsídios repassados à conta de luz a partir de 2027.",
    "context": "O teto limita o repasse dos subsídios. O valor final da fatura também depende de outros componentes da tarifa.",
    "image": "https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/com-alta-competitividade-leilao-de-baterias-contrata-3-gw-e-garante-r-20-bilhoes-em-investimentos/banner-portal-6.png/@@images/cf2a151d-a724-4718-865a-599bb86741c0.png"
  },
  {
    "slug": "moveis-decoracao",
    "category": "Casa, Móveis e Decoração",
    "title": "Indicação na CLDF propõe destinar terreno a campus da UnB no Paranoá Parque",
    "date": "09/12",
    "source": "Diário da Câmara Legislativa do DF",
    "lead": "Uma indicação publicada nesta quarta-feira sugere que o GDF, em articulação com a UnB, destine uma área no Paranoá Parque à construção de um campus.",
    "context": "A indicação registra uma proposta. A destinação do terreno, o projeto e o cronograma dependem de decisões posteriores dos órgãos envolvidos.",
    "image": "/assets/verticais-2026-10/casa.jpg"
  },
  {
    "slug": "poder-justica-cidadania",
    "category": "Poder, Justiça e Cidadania",
    "title": "Projeto sobre o BRB abre discussão sobre quem poderá assumir o controle do banco",
    "date": "09/12",
    "source": "Radioagência Nacional",
    "lead": "A proposta enviada pelo GDF à Câmara Legislativa abre a possibilidade de transferir o controle do BRB à União ou de privatizar o banco. A iniciativa ocorre após as perdas associadas às operações com o Banco Master.",
    "context": "A tramitação do texto é a próxima etapa. A autorização legislativa e as condições de uma eventual transferência são decisões distintas.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "mobilidade",
    "category": "Mobilidade, Aviação e Transportes",
    "title": "Aeroporto de Brasília tem leilão de repactuação previsto para 17 de dezembro",
    "date": "Agenda · 17/12",
    "source": "Ministério de Portos e Aeroportos",
    "lead": "O calendário divulgado pelo Ministério de Portos e Aeroportos prevê para 17 de dezembro o leilão de repactuação da concessão do Aeroporto Internacional de Brasília.",
    "context": "O edital estima R$ 1,2 bilhão em investimentos, com previsão de novo terminal internacional, edifício-garagem e via de acesso.",
    "image": "/assets/verticais-2026-10-v2/mobilidade.jpg"
  },
  {
    "slug": "tecnologia-ia-midia",
    "category": "Tecnologia, IA e Mídia",
    "title": "Assaí abre encontro de ciência, tecnologia e inovação municipal",
    "date": "09/12",
    "source": "Prefeitura de Assaí",
    "lead": "A Innovation Week de Assaí começa nesta quarta-feira no Paraná. A programação de dois dias reúne universidades, empresas e gestores para discutir aplicações de tecnologia nas cidades.",
    "context": "A abertura é no Centro de Eventos Toyosaburo Ikeda. Na quinta-feira, a programação segue no Castelo Japonês. A entrada é gratuita.",
    "image": "/assets/verticais-2026-10-v2/tecnologia.jpg"
  },
  {
    "slug": "saude-beleza",
    "category": "Saúde e Bem-Estar",
    "title": "Conselho Nacional de Saúde debate financiamento do SUS em Brasília",
    "date": "09/12",
    "source": "Conselho Nacional de Saúde",
    "lead": "A última reunião ordinária do ano do Conselho Nacional de Saúde começa nesta quarta-feira em Brasília e segue até sexta. A agenda inclui o financiamento do SUS e os preparativos para a 18ª Conferência Nacional de Saúde.",
    "context": "O conselho também incluiu na pauta o complexo industrial da saúde, direitos humanos e o enfrentamento ao HIV e à aids.",
    "image": "/assets/verticais-2026-10-v2/saude.jpg"
  },
  {
    "slug": "economia-negocios-consumo",
    "category": "Economia, Negócios e Consumo",
    "title": "IBGE agenda para esta quarta a divulgação da indústria regional",
    "date": "Agenda · 09/12",
    "source": "Calendário do IBGE",
    "lead": "O calendário oficial do IBGE prevê para esta quarta-feira a divulgação da Pesquisa Industrial Mensal por recorte regional.",
    "context": "O levantamento permite comparar as trajetórias da produção nos locais pesquisados. A pauta se refere à divulgação prevista no calendário, sem antecipar o resultado.",
    "image": "/assets/verticais-2026-10/economia.jpg"
  },
  {
    "slug": "gastronomia",
    "category": "Turismo, Hotelaria e Gastronomia",
    "title": "Dados sobre o turismo dos brasileiros entram na agenda do IBGE desta quinta",
    "date": "Agenda · 10/12",
    "source": "IBGE",
    "lead": "O IBGE agendou para 10 de dezembro a divulgação do módulo Turismo 2025 da Pesquisa Nacional por Amostra de Domicílios Contínua.",
    "context": "A pesquisa oferece informações sobre as viagens dos moradores do país e ajuda o setor a entender o comportamento dos viajantes.",
    "image": "/assets/verticais-2026-10/turismo.jpg"
  },
  {
    "slug": "educacao-carreiras-cultura",
    "category": "Educação, Carreiras e Cultura",
    "title": "Atlas Milton Santos ganha segunda edição na agenda de divulgações do IBGE",
    "date": "08/12",
    "source": "IBGE",
    "lead": "O IBGE marcou para 8 de dezembro a divulgação da segunda edição do Atlas Nacional do Brasil Milton Santos.",
    "context": "O atlas é uma referência para o trabalho em sala de aula com mapas e dados territoriais. A leitura conjunta de mapas e indicadores permite comparar diferentes regiões do país.",
    "image": "/assets/verticais-2026-10-v2/educacao.jpg"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "category": "Estilo, Esporte e Experiências",
    "title": "Palmeiras tem estreia contra o Toluca na agenda da Copa Intercontinental",
    "date": "Agenda · 09/12",
    "source": "Agência Brasil",
    "lead": "O Palmeiras entra na Copa Intercontinental da FIFA diante do Toluca, do México. A partida está marcada para esta quarta-feira em Doha, no Catar, segundo a programação publicada pela Agência Brasil.",
    "context": "O clube brasileiro chega ao torneio após conquistar a Copa do Brasil. O duelo internacional é disputado em jogo eliminatório.",
    "image": "/assets/verticais-2026-10-v2/estilo.jpg"
  },
  {
    "slug": "agenda-brasilia",
    "category": "Brasília",
    "title": "Brasília recebe segundo dia de seminário sobre participação social",
    "date": "09/12",
    "source": "Secretaria-Geral da Presidência da República",
    "lead": "O seminário Governo do Povo chega ao segundo dia nesta quarta-feira, no Centro Internacional de Convenções do Brasil. A programação reúne representantes do governo federal e da sociedade civil em Brasília.",
    "context": "A agenda discute mecanismos para a participação de cidadãos e organizações na formulação de políticas públicas.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  }
];
  const route = location.pathname.replace(/^\/+|\/+$/g, '');
  const isHome = ['', 'index.html'].includes(route);
  const selected = isHome ? [stories[2],stories[5],stories[10],...stories.filter((_,i)=>![2,5,10].includes(i))] : stories.filter(item => item.slug === route.replace(/\/index\.html$/, ''));
  if (!selected.length || document.getElementById('voznews-edicao-20261209')) return;
  const section = document.createElement('section');
  section.id = 'voznews-edicao-20261209';
  section.setAttribute('aria-labelledby','voznews-title-20261209');
  const node = (tag, value) => {
    const element = document.createElement(tag);
    if (value !== undefined) element.textContent = value;
    return element;
  };
  const frame = node('div');
  frame.className = 'ed9-frame';
  const heading = node('h2', isHome ? 'Edição de 9 de dezembro de 2026' : 'Edição de 9 de dezembro');
  heading.id = 'voznews-title-20261209';
  frame.append(heading);
  const grid = node('div');
  grid.className = 'ed9-grid';
  for (const story of selected) {
    const article = node('article');
    const photo = node('img');
    photo.src = story.image;
    photo.alt = 'Imagem ilustrativa da editoria ' + story.category;
    photo.loading = 'lazy';
    photo.addEventListener('error', () => { photo.src = '/logo-voznews-oficial.png'; }, { once: true });
    const body = node('div');
    body.className = 'ed9-copy';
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
    #voznews-edicao-20261209{background:#f2f6fa;color:#11283d;padding:24px 4%;font:16px/1.55 Arial,sans-serif}
    #voznews-edicao-20261209 .ed9-frame{max-width:1280px;margin:auto}
    #voznews-edicao-20261209 h2{margin:0 0 16px;font-size:clamp(23px,3vw,33px);color:#11283d}
    #voznews-edicao-20261209 .ed9-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,295px),1fr));gap:16px}
    #voznews-edicao-20261209 article{background:white;border:1px solid #d4dfe9;border-radius:12px;overflow:hidden}
    #voznews-edicao-20261209 img{display:block;width:100%;height:155px;object-fit:cover}
    #voznews-edicao-20261209 .ed9-copy{padding:14px 17px}
    #voznews-edicao-20261209 h3{font-size:21px;line-height:1.2;color:#11283d;margin:5px 0 8px}
    #voznews-edicao-20261209 small{color:#455d73;font-size:12px}
    #voznews-edicao-20261209 p{color:#20374c;margin:0 0 10px}
    #voznews-edicao-20261209 summary{cursor:pointer;color:#1d567c;font-weight:bold}
    #voznews-edicao-20261209 details p{margin-top:8px}
  `);
  section.prepend(css);
  const anchor = route.startsWith('moveis-decoracao')
    ? document.getElementById('voznews-layout-piloto')
    : document.querySelector('header');
  if (anchor) anchor.after(section);
  else document.body.prepend(section);
})();