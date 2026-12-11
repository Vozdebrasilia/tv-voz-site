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
  const selected = isHome ? [stories[19],stories[17],...stories.slice(11).filter(item => item !== stories[19] && item !== stories[17]),...stories.slice(0,11).filter(item => item !== stories[6])] : [...stories.slice(11),...stories.slice(0,11).filter(item => item !== stories[6])].filter(item => item.slug === route.replace(/\/index\.html$/, ''));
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
    photo.alt = story.href === '/noticias/concerto-bandolins-brasilia-sesi-lab.html' ? 'Orquestra de Bandolins de Brasília, por Gabriel Migão' : 'Imagem ilustrativa da editoria ' + story.category;
    photo.loading = 'lazy';
    photo.addEventListener('error', () => { photo.src = '/logo-voznews-oficial.png'; }, { once: true });
    const body = node('div');
    body.className = 'ed8-copy';
    body.append(node('small', story.category + ' · ' + story.date));
    body.append(node('h3', story.title), node('p', story.lead));
    const details = node('details');
    details.append(node('summary','Leia mais'),node('p',story.context),node('small','Apuração: '+story.source+'. Imagem ilustrativa.'));
    if (story.href) {
      const link = node('a',story.href === '/noticias/concerto-bandolins-brasilia-sesi-lab.html' ? 'Leia a reportagem e veja o serviço' : 'Leia a matéria');
      link.href = story.href;
      body.append(link);
    } else body.append(details);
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
  const anchor = document.getElementById('voz-edicao-1112') || (route.startsWith('moveis-decoracao')
    ? document.getElementById('voznews-layout-piloto')
    : document.querySelector('header'));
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
  },
  {
    "slug": "energia",
    "category": "Energia",
    "title": "Dezembro tem bandeira verde na conta de luz",
    "date": "27/11",
    "source": "ANEEL",
    "lead": "As contas de energia de dezembro de 2026 ficam sem cobrança adicional de bandeira tarifária. A ANEEL anunciou a decisão em 27 de novembro, diante das condições de geração no país.",
    "context": "A bandeira vale para o mês de consumo. O valor final da fatura continua a depender de quantos quilowatts-hora foram usados, da tarifa da distribuidora e dos tributos.",
    "image": "https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/com-alta-competitividade-leilao-de-baterias-contrata-3-gw-e-garante-r-20-bilhoes-em-investimentos/banner-portal-6.png/@@images/cf2a151d-a724-4718-865a-599bb86741c0.png",
    "url": "https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/dezembro-tera-bandeira-tarifaria-verde",
    "href": "/noticias/09-12-2026-energia.html"
  },
  {
    "slug": "moveis-decoracao",
    "category": "Casa, Móveis e Decoração",
    "title": "Botucatu encerra nesta quarta as inscrições para 63 apartamentos",
    "date": "08/12",
    "source": "Prefeitura de Botucatu",
    "lead": "Famílias de baixa renda têm até esta quarta-feira, 9 de dezembro, para se inscrever na seleção do Residencial Haway, no bairro Recreio do Havaí. As 63 unidades integram a Faixa 1 do Minha Casa, Minha Vida.",
    "context": "O cadastro é gratuito e deve ser feito pelo Censo Habitacional no portal da prefeitura, com a conta Gov.br. A prefeitura anunciou que o sistema será suspenso temporariamente a partir de quinta-feira.",
    "image": "/assets/verticais-2026-10/casa.jpg",
    "url": "https://botucatu.sp.gov.br/noticia/5660/inscricoes-para-63-novas-moradias-terminam-amanha-9-prefeitura-reforca-importancia-de-manter-o-censo-habitacional-atualizado/",
    "href": "/noticias/09-12-2026-moveis-decoracao.html"
  },
  {
    "slug": "poder-justica-cidadania",
    "category": "Poder, Justiça e Cidadania",
    "title": "Medida provisória separa Justiça e Segurança Pública",
    "date": "04/12",
    "source": "Casa Civil",
    "lead": "A medida provisória publicada em 4 de dezembro reorganiza a estrutura do Executivo federal. O novo Ministério da Segurança Pública passa a concentrar a coordenação das políticas federais da área.",
    "context": "Com a divisão, a pasta que reunia as duas áreas passa a se chamar Ministério da Justiça. A mudança interessa a quem acompanha a atribuição de cada órgão na execução das políticas públicas.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg",
    "url": "https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/dezembro",
    "href": "/noticias/09-12-2026-poder-justica-cidadania.html"
  },
  {
    "slug": "mobilidade",
    "category": "Mobilidade, Aviação e Transportes",
    "title": "Concessão de Guarulhos passa a reunir 12 aeroportos regionais",
    "date": "07/12",
    "source": "Ministério de Portos e Aeroportos",
    "lead": "A GRU Airport apresentou em Guarulhos os 12 aeroportos regionais incorporados à sua concessão pelo programa AmpliAR. O ministro de Portos e Aeroportos participou do encontro de segunda-feira, 7 de dezembro.",
    "context": "A incorporação foi formalizada em abril pelo Termo Aditivo 12/2026. A apresentação de dezembro trata da nova rede administrada pela concessionária.",
    "image": "/assets/verticais-2026-10-v2/mobilidade.jpg",
    "url": "https://www.gov.br/portos-e-aeroportos/pt-br/assuntos/noticias/2026/12/tome-franca-participa-de-apresentacao-dos-12-aeroportos-regionais-incorporados-a-concessao-da-gru",
    "href": "/noticias/09-12-2026-mobilidade.html"
  },
  {
    "slug": "tecnologia-ia-midia",
    "category": "Tecnologia, IA e Mídia",
    "title": "Webinário debate como identificar racismo algorítmico no SUS",
    "date": "08/12",
    "source": "Ministério da Saúde",
    "lead": "O projeto Saúde Digital sem Racismo será lançado em webinário nesta quinta-feira, 10 de dezembro, às 17h. A iniciativa aproxima gestores, pesquisadores e sociedade civil para discutir desigualdades nas tecnologias usadas na saúde.",
    "context": "O encontro põe em discussão como dados e sistemas digitais podem reproduzir desigualdades raciais e quais estratégias podem orientar quem desenvolve e utiliza essas ferramentas.",
    "image": "/assets/verticais-2026-10-v2/tecnologia.jpg",
    "url": "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/",
    "href": "/noticias/09-12-2026-tecnologia-ia-midia.html"
  },
  {
    "slug": "saude-beleza",
    "category": "Saúde e Bem-Estar",
    "title": "Conselho de Saúde homenageia dirigente da luta contra a hanseníase",
    "date": "08/12",
    "source": "Conselho Nacional de Saúde",
    "lead": "O Conselho Nacional de Saúde marcou para esta quarta, dia 9, às 17h30, em Brasília, a entrega da Comenda Zilda Arns a Artur Custódio Moreira de Sousa, dirigente do movimento Morhan.",
    "context": "A homenagem integra a última reunião ordinária do ano. Os trabalhos seguem até sexta-feira no Ministério da Saúde, com transmissão pelo canal do conselho no YouTube.",
    "image": "/assets/verticais-2026-10-v2/saude.jpg",
    "url": "https://www.gov.br/conselho-nacional-de-saude/pt-br/assuntos/noticias/2026/dezembro/cns-debate-complexo-industrial-da-saude-direitos-humanos-e-enfrentamento-ao-hiv-aids",
    "href": "/noticias/09-12-2026-saude-beleza.html"
  },
  {
    "slug": "economia-negocios-consumo",
    "category": "Economia, Negócios e Consumo",
    "title": "Produção industrial cai em nove dos 15 locais pesquisados em outubro",
    "date": "09/12",
    "source": "IBGE, com dados divulgados pelo Estadão Conteúdo",
    "lead": "A indústria perdeu ritmo em nove dos 15 locais acompanhados pelo IBGE na comparação entre outubro e setembro. O resultado regional foi divulgado nesta quarta-feira, 9 de dezembro.",
    "context": "Na média nacional, a produção caiu 0,2% no mesmo intervalo. A comparação mensal mostra como o desempenho do setor se distribuiu pelo país.",
    "image": "/assets/verticais-2026-10/economia.jpg",
    "url": "https://economia.uol.com.br/noticias/estadao-conteudo/2026/12/09/ibge-producao-industrial-recua-em-9-dos-15-locais-pesquisados-em-outubro-ante-setembro.htm",
    "href": "/noticias/09-12-2026-economia-negocios-consumo.html"
  },
  {
    "slug": "gastronomia",
    "category": "Turismo, Hotelaria e Gastronomia",
    "title": "Em Curitiba, 21 endereços servem receitas especiais de Natal",
    "date": "08/12",
    "source": "Prefeitura de Curitiba",
    "lead": "Restaurantes, bares e confeitarias de Curitiba participam até 30 de dezembro da segunda edição do Sabores de Natal. O circuito reúne 21 estabelecimentos, com pratos e sobremesas criados para a temporada.",
    "context": "Entre as opções divulgadas pela prefeitura estão pavlova com amarena e pizza de panetone. A lista oficial reúne os endereços participantes para quem quiser combinar uma refeição com os passeios de fim de ano.",
    "image": "/assets/verticais-2026-10/turismo.jpg",
    "url": "https://www.curitiba.pr.gov.br/noticias/curitiba-recebe-a-2-edicao-do-sabores-de-natal-com-receitas-especiais-da-epoca/86342",
    "href": "/noticias/09-12-2026-gastronomia.html"
  },
  {
    "slug": "educacao-carreiras-cultura",
    "category": "Educação, Carreiras e Cultura",
    "title": "Orquestra de Bandolins de Brasília celebra dois séculos do instrumento no Brasil",
    "date": "09/12",
    "source": "Assessoria da Orquestra de Bandolins de Brasília",
    "lead": "Vivaldi, Ernesto Nazareth e Jacob do Bandolim entram no mesmo programa neste domingo, 13 de dezembro. Às 17h, a Orquestra de Bandolins de Brasília apresenta o concerto gratuito “200 Anos do Bandolim no Brasil” no SESI Lab, na capital federal.",
    "context": "Fernando Duarte assina a direção musical, os arranjos e a regência. Os 20 músicos distribuem-se entre bandolins de oito e dez cordas e bandolas. O repertório passa também por Mozart e Hamilton de Holanda.",
    "image": "/assets/orquestra-bandolins-gabriel-migao.webp",
    "url": "",
    "href": "/noticias/concerto-bandolins-brasilia-sesi-lab.html"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "category": "Estilo, Esporte e Experiências",
    "title": "Cuiabá adia início dos Jogos dos Servidores para 14 de dezembro",
    "date": "07/12",
    "source": "Prefeitura de Cuiabá",
    "lead": "A abertura das competições municipais, inicialmente prevista para o dia 7, passou para segunda-feira, 14 de dezembro. A prefeitura anunciou a alteração depois de receber pedidos das equipes e de seus dirigentes.",
    "context": "A mudança levou em conta o feriado de Nossa Senhora da Conceição, em 8 de dezembro. Para quem vai participar ou acompanhar os jogos, a nova referência para o início da competição é o dia 14.",
    "image": "/assets/verticais-2026-10-v2/estilo.jpg",
    "url": "https://cuiaba.mt.gov.br/noticias/jogos-dos-servidores-sao-adiados-e-comecam-no-dia-14-de-dezembro",
    "href": "/noticias/09-12-2026-estilo-esporte-experiencias.html"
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
  const anchor = document.getElementById('voz-edicao-1112') || (route.startsWith('moveis-decoracao')
    ? document.getElementById('voznews-layout-piloto')
    : document.querySelector('header'));
  if (anchor) anchor.after(section);
  else document.body.prepend(section);
})();