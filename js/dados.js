/* ------------------------------------------------------------------
   TUDO O QUE MUDA NO SITE FICA NESTE ARQUIVO.
   Trocar textos, contatos, ordem e projetos não exige mexer em outro.
   A ordem dos projetos na lista é a ordem em que aparecem no site.
   Campo vazio não aparece na página.
------------------------------------------------------------------- */
window.PORTFOLIO = {
  contato: [
    { nome: 'E-mail', valor: 'joaovteixeira2014@gmail.com', link: 'mailto:joaovteixeira2014@gmail.com' },
    { nome: 'WhatsApp', valor: '(12) 98865-6894', link: 'https://wa.me/5512988656894' },
    { nome: 'LinkedIn', valor: 'João Teixeira', link: 'https://www.linkedin.com/in/jo%C3%A3o-teixeira-8a2422347/' },
    { nome: 'Instagram', valor: '@ojaomission_', link: 'https://www.instagram.com/ojaomission_/' }
  ],

  /* quando: período, se quiser mostrar; vazio não aparece */
  trajetoria: [
    { quando: '', onde: 'Agência Maria Fumaça', o: 'Designer. Campanhas, social media e endomarketing para clientes da casa.' },
    { quando: '', onde: 'Agência Pop-Up', o: 'Designer.' },
    { quando: '', onde: 'Freelancer', o: 'Identidade visual, UI/UX, eventos, impressos e vídeo.' }
  ],

  metodo: [
    { nome: 'Entender', texto: 'Levantamento de objetivos, público e contexto, com alinhamento do briefing antes do início da criação.' },
    { nome: 'Conceituar', texto: 'Definição da ideia central que orienta forma, cor, texto e imagem ao longo de todo o projeto.' },
    { nome: 'Desenhar', texto: 'Desenvolvimento e refinamento das peças, com avaliação nos formatos reais de aplicação.' },
    { nome: 'Entregar', texto: 'Arquivos finais organizados para impressão, publicação ou desenvolvimento, com orientações de uso.' }
  ],

  /* galeria da página inicial, na ordem em que passa. formato: largura / altura */
  galeria: [
    { projeto: 'grt-experience', src: 'img/grt-palco25.jpg', formato: '818 / 596' },
    { projeto: 'grace-tulipe', src: 'img/grace-capa.jpg', formato: '2 / 3' },
    { projeto: 'maria-fumaca', src: 'img/mafu-muse.jpg', formato: '3 / 4' },
    { projeto: 'marcus-vinicius', src: 'img/vit-marcus.jpg', formato: '1000 / 720' },
    { projeto: 'ekoa', src: 'img/vit-ekoa.jpg', formato: '1000 / 720' },
    { projeto: 'enzzo-botter', src: 'img/enzzo-1.jpg', formato: '4 / 5' },
    { projeto: 'grt-experience', src: 'img/grt-copos25.jpg', formato: '1112 / 720' },
    { projeto: 'cadu-detail-garage', src: 'img/cadu-capa.jpg', formato: '4 / 5' },
    { projeto: 'maria-fumaca', src: 'img/mafu-cuidado.jpg', formato: '3 / 4' },
    { projeto: 'grace-tulipe', src: 'img/vit-grace.jpg', formato: '1000 / 720' },
    { projeto: 'enzzo-botter', src: 'img/enzzo-3.jpg', formato: '4 / 5' },
    { projeto: 'maria-fumaca', src: 'img/mafu-calendario.jpg', formato: '4 / 5' }
  ],

  servicos: [
    { nome: 'Identidade visual', texto: 'Símbolo, tipografia, paleta e diretrizes de uso para todas as aplicações.' },
    { nome: 'UI/UX design', texto: 'Arquitetura de informação, interfaces e protótipos para sites e aplicativos.' },
    { nome: 'Eventos', texto: 'Sistema visual completo, da divulgação à sinalização e ao palco.' },
    { nome: 'Social media', texto: 'Direção visual, planejamento de conteúdo e desenvolvimento de peças.' },
    { nome: 'Vídeo para redes', texto: 'Conceito, produção e edição de vídeos curtos.' },
    { nome: 'Campanhas', texto: 'Conceito único, desdobrado com consistência em diferentes formatos.' },
    { nome: 'Capas e impressos', texto: 'Projetos editoriais e materiais gráficos com fechamento de arquivo.' },
    { nome: 'Direção de arte', texto: 'Coerência entre fotografia, tipografia, cor e conceito.' }
  ],

  /* Cada projeto:
     tom        fundo da seção: claro, cinza ou escuro
     lugar      como aparece na página inicial: grande, lado ou largo
     inicio     'capa' mostra a imagem colada; 'vivo' mostra a peça interativa
     topo       o que abre o case: 'capa' ou 'vivo'
     vitrine    imagem que aparece ao passar o mouse na lista
     resumo     frase de destaque; explica: parágrafo da página inicial
     vivo       a peça interativa (tipos em js/pecas.js)
     textos     blocos do case, na ordem
     galeria    tam: grande (linha toda), medio (metade) ou pequeno (um terço)
     instagram  perfis do cliente, sem o @ */
  projetos: [
    {
      paleta: ['#2B1031', '#4A1F59', '#BA2A72', '#FFFFFF'], /* cores da marca */
      slug: 'grt-experience', nome: 'GRT Experience', cliente: 'Bernhoeft', ano: '2025 e 2026', categoria: 'Identidade de evento',
      autoria: 'integral', papel: 'Desenvolvimento dos materiais do evento, com foco na edição de 2025.',
      tom: 'claro', lugar: 'grande', inicio: 'capa', topo: 'capa', proporcao: '16 / 9', vitrine: 'img/vit-grt.jpg',
      capa: { src: 'img/grt-kv25.jpg', alt: 'Peça do GRT Experience 2025: seis palestrantes recortados sobre traços de neon rosa', inteira: true },
      resumo: 'Identidade visual para o principal encontro da Bernhoeft sobre gestão de terceiros.',
      explica: 'Desenvolvi o sistema visual do GRT Experience 2025, congresso que reuniu mais de 600 profissionais no Teatro Frei Caneca, em São Paulo. O projeto abrange divulgação, sinalização, credenciais, brindes e conteúdo de palco, com unidade entre todos os pontos de contato.',
      vivo: { tipo: 'edicoes', dica: 'Arraste para comparar as edições de 2025 e 2026', inicio: 74,
        a: { nome: '2025', src: 'img/grt-banner25.jpg', alt: 'Peça de 2025: roxo, rosa e fotos do público' },
        b: { nome: '2026', src: 'img/grt-banner26.jpg', alt: 'Peça de 2026: save the date em preto com fitas em degradê' } },
      textos: [
        { titulo: 'Contexto', texto: 'O GRT Experience é o congresso da Bernhoeft dedicado à gestão de terceiros e fornecedores. A edição de 2025 foi realizada nos dias 20 e 21 de maio, no Teatro Frei Caneca, em São Paulo, com público formado por profissionais de grandes empresas.' },
        { titulo: 'Desafio', texto: 'Apresentar um tema técnico, ligado a contratos, riscos e conformidade, com presença visual compatível com o porte do evento. A linguagem precisava manter a credibilidade institucional e funcionar em escalas muito distintas, do anúncio digital ao telão.' },
        { titulo: 'Conceito', texto: 'A comunicação valoriza as pessoas que conduzem o debate. Os palestrantes assumem o protagonismo da composição, sobre fundo roxo profundo e contornados por linhas em neon rosa, em referência à iluminação de palco.' },
        { titulo: 'Sistema visual', texto: 'A paleta organiza a hierarquia: roxo como base, rosa para destaque e branco para informação. A marca do ano em contorno acompanha o traço das linhas e assegura reconhecimento imediato em cada material.' },
        { titulo: 'Aplicações', texto: 'Peças de divulgação, página de inscrição, telão, letreiro, credenciais, cordões e copos. A consistência entre os itens acompanha o participante da inscrição ao encerramento.' },
        { titulo: 'Edição de 2026', texto: 'Na edição seguinte, realizada na Amcham, o sistema evoluiu. As linhas deram lugar a faixas em degradê, do rosa ao azul, presentes na divulgação, no telão e na cenografia de entrada.' }
      ],
      galeria: [
        { src: 'img/grt-copos25.jpg', alt: 'Participantes brindam com copos roxos do GRT Experience e crachás no pescoço', legenda: '2025, copos e crachás', tam: 'grande' },
        { src: 'img/grt-palco25.jpg', alt: 'Debate no palco do Teatro Frei Caneca, com telão roxo e letreiro iluminado', legenda: '2025, telão e letreiro no palco', tam: 'medio' },
        { src: 'img/grt-publico25.jpg', alt: 'Duas participantes acompanham a palestra, com cordão rosa do evento', legenda: '2025, plateia', tam: 'medio' },
        { src: 'img/grt-portal.jpg', alt: 'Portal de entrada do GRT Experience 2026 com logotipo iluminado', legenda: '2026, portal', tam: 'pequeno' },
        { src: 'img/grt-letreiro.jpg', alt: 'Letreiro GRT Experience diante de painéis em roxo e azul', legenda: '2026, letreiro', tam: 'pequeno' },
        { src: 'img/grt-trofeus.jpg', alt: 'Fileiras de troféus de acrílico com a frase We love GRT', legenda: '2026, troféus', tam: 'pequeno' }
      ],
      creditos: 'Fotos: divulgação Bernhoeft', instagram: ['bernhoeft.grt', 'bernhoeftconsultoria']
    },
    {
      paleta: ['#FEC205', '#0D0C10', '#FFFFFF'], /* cores da marca */
      slug: 'maria-fumaca', nome: 'Maria Fumaça', cliente: 'Agência Maria Fumaça (MAFU)', ano: '', categoria: 'Agência de publicidade',
      autoria: 'equipe', papel: 'Design e criação para a agência e seus clientes, em conjunto com a equipe.',
      tom: 'cinza', lugar: 'largo', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-mafu.jpg',
      capa: { src: 'img/mafu-equipe.jpg', alt: 'Equipe da Maria Fumaça em frente ao muro da agência' },
      resumo: 'Criação para marcas de varejo, saúde, educação, indústria e turismo.',
      explica: 'A Maria Fumaça é uma agência de publicidade de São José dos Campos com atuação em campanhas, digital, endomarketing e ações promocionais. Integrei a equipe de criação, com participação em projetos dos clientes e na comunicação da própria agência.',
      vivo: { tipo: 'feed', dica: 'Clique para ampliar e abrir no Instagram', curto: 3, posts: [
        { id: 'Dejl4gdleoe', src: 'img/mafu-equipe.jpg', alt: 'Equipe reunida em frente ao muro pintado da Maria Fumaça', legenda: 'Equipe na sede da agência, em São José dos Campos.', largo: true },
        { id: 'DgqURE8hPxU', src: 'img/mafu-muse.jpg', alt: 'Personagem de pelúcia com fones trabalha em um notebook', legenda: 'Conteúdo informativo sobre inteligência artificial.' },
        { id: 'DdpOcH2CRBR', src: 'img/mafu-cuidado.jpg', alt: 'Mão gigante aperta uma frase minúscula sob a palavra Cuidado', legenda: 'Posicionamento de marca: a importância da segmentação.' },
        { id: 'DewW6vEjMeJ', src: 'img/mafu-calendario.jpg', alt: 'Bilhete amarelo colado em um calendário', legenda: 'Endomarketing: planejamento além das datas comemorativas.' },
        { id: 'DeMhlfngXii', src: 'img/mafu-parceira.jpg', alt: 'Montagem com fotos da equipe e a frase Precisa de uma parceira', legenda: 'Apresentação institucional da agência.' },
        { id: 'DehTOtEFaR7', src: 'img/mafu-sala.jpg', alt: 'Equipe reunida na recepção da agência', legenda: 'Equipe na recepção da agência.', largo: true },
        { id: 'DhBOMKwhc9b', src: 'img/mafu-encontro.jpg', alt: 'Equipe reunida em um jantar', legenda: 'Confraternização da equipe.', largo: true },
        { id: 'DgLchOWu-v-', src: 'img/mafu-black.jpg', alt: 'Mulher sorri com sacolas de compras', legenda: 'Black Friday: estratégia de marca em período promocional.' },
        { id: 'Df22KlwKM3Z', src: 'img/mafu-colab.jpg', alt: 'Dois colegas se cumprimentam no escritório', legenda: 'Comunicação interna: relacionamento com colaboradores.' }
      ] },
      clientes: { titulo: 'Marcas que atendi pela Maria Fumaça', marcas: [
        { nome: 'CenterVale Shopping', src: 'img/cli-centervale.webp', instagram: 'centervaleshopping', destaque: true },
        { nome: 'Simpatia Supermercados', src: 'img/cli-simpatia.webp', instagram: '', destaque: true },
        { nome: 'Instituto ReUrbi', src: 'img/cli-reurbi.webp', instagram: 'institutoreurbi', destaque: true },
        { nome: 'AGC Vidros', src: 'img/cli-agc.webp', instagram: 'agcvidrosbrasil', destaque: true },
        { nome: 'Aparecida Resort', src: 'img/cli-aparecida.webp', instagram: 'aparecidaresortoficial', destaque: true },
        { nome: 'Hospital Vale Paraibano', src: 'img/cli-hvp.webp', instagram: 'hospitalvaleparaibano', destaque: true },
        { nome: 'Grupo PandySec', src: 'img/cli-pandysec.webp', instagram: 'grupopandysec', destaque: true },
        { nome: 'Villarreal Supermercados', src: 'img/cli-villarreal.webp', instagram: 'villarrealsupermercados' },
        { nome: 'Poliedro Educação', src: 'img/cli-poliedro.webp', instagram: 'poliedroeducacao' },
        { nome: 'Uniodonto São José dos Campos', src: 'img/cli-uniodonto.webp', instagram: 'uniodontosjc' },
        { nome: 'Parque Três Pescadores', src: 'img/cli-pescadores.webp', instagram: 'parquetrespescadores' },
        { nome: 'ACI São José dos Campos', src: 'img/cli-aci.webp', instagram: 'acisjc' },
        { nome: 'Ribeira Empreendimentos', src: 'img/cli-ribeira.webp', instagram: 'ribeiraempreendimentos' },
        { nome: 'Supera Santos', src: 'img/cli-supera.webp', instagram: 'supera.santos' },
        { nome: 'Fabinject', src: 'img/cli-fabinject.webp', instagram: 'fabinject' }
      ] },
      textos: [
        { titulo: 'Contexto', texto: 'A Maria Fumaça atende empresas de diferentes portes e segmentos no Vale do Paraíba, do planejamento à execução das peças. A atuação integrada exige do design clareza estratégica e regularidade de entrega.' },
        { titulo: 'Atuação', texto: 'Participei do desenvolvimento de campanhas, conteúdo para redes sociais e materiais de comunicação interna. Cada conta demanda um posicionamento próprio: agilidade comercial no varejo, confiança na saúde, proximidade nos espaços de convivência.' },
        { titulo: 'Comunicação da agência', texto: 'No perfil institucional, a identidade se apoia no amarelo, no preto e em títulos de grande peso. Cada publicação apresenta um único argumento, sustentado por uma imagem que traduz o conceito com objetividade.' },
        { titulo: 'Direção editorial', texto: 'O conteúdo alterna peças autorais e registros da equipe. Essa combinação apresenta a competência técnica da agência e, ao mesmo tempo, as pessoas responsáveis pelo trabalho.' }
      ],
      galeria: [], creditos: 'Criação: equipe Maria Fumaça', instagram: ['agenciamariafumaca']
    },
    {
      paleta: ['#231F20', '#EA1E2A', '#F6A21E', '#FFFFFF'], /* cores da marca */
      slug: 'cadu-detail-garage', nome: 'Cadu Detail Garage', cliente: 'Cadu Detail Garage', ano: '', categoria: 'Marca e vídeos',
      autoria: 'integral', papel: 'Identidade visual, impressos e produção de vídeos para o Instagram.',
      tom: 'escuro', lugar: 'largo', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-cadu.jpg',
      capa: { src: 'img/cadu-capa.jpg', alt: 'Logotipo Cadu Detail Garage em branco sobre preto, com listras vermelha e laranja' },
      resumo: 'Identidade visual e produção audiovisual para uma empresa de estética automotiva.',
      explica: 'Desenvolvi a marca e os materiais gráficos da Cadu, empresa de estética automotiva de Taubaté, e sou responsável pela produção dos vídeos publicados no Instagram. O trabalho une identidade e conteúdo em uma mesma linguagem.',
      vivo: { tipo: 'filmes', dica: 'Passe o mouse para visualizar as cenas. Clique para assistir no Instagram', marca: 'img/cadu-logo.webp', alt: 'Logotipo Cadu Detail Garage', videos: [
        { id: 'DaDGZgYxcKA', tira: 'img/cadu-v-citroen.jpg', titulo: 'Citroën Traction Avant 1940', nota: 'Mais de 2 mil visualizações' },
        { id: 'DZnThr9RfwC', tira: 'img/cadu-v-espera.jpg', titulo: 'O mecânico está esperando seu carro quebrar', nota: 'Mais de 1.600 visualizações' },
        { id: 'DbeRcMOxyvm', tira: 'img/cadu-v-dicas.jpg', titulo: 'Dicas do Cadu: caixa de roda', nota: 'Mais de 1.100 visualizações' },
        { id: 'DZNL73Rxke3', tira: 'img/cadu-v-casa.jpg', titulo: 'De casa nova', nota: 'Mais de mil visualizações' },
        { id: 'DY2z-l4yh9n', tira: 'img/cadu-v-clientes.jpg', titulo: 'Como os clientes me veem', nota: 'Quase mil visualizações' }
      ] },
      textos: [
        { titulo: 'Contexto', texto: 'A Cadu oferece serviços de polimento, higienização e vitrificação em Taubaté, no interior de São Paulo.' },
        { titulo: 'Desafio', texto: 'O segmento costuma se comunicar apenas por imagens de resultado. O objetivo foi construir uma presença própria, que transmitisse cuidado técnico e aproximasse o público do profissional responsável pelo serviço.' },
        { titulo: 'Marca', texto: 'O logotipo utiliza letras largas e de baixa altura, em referência às proporções dos automóveis rebaixados. As curvas contínuas remetem à lataria, e as três faixas em vermelho, laranja e cinza introduzem a noção de movimento.' },
        { titulo: 'Produção de vídeo', texto: 'Os vídeos apresentam o próprio Cadu e se organizam em linhas editoriais: veículos clássicos, orientações técnicas e situações do cotidiano da oficina. O roteiro prioriza a apresentação do tema nos primeiros segundos.' },
        { titulo: 'Linguagem audiovisual', texto: 'Planos aproximados evidenciam acabamento e textura. As legendas garantem a compreensão sem áudio, e as faixas da marca identificam a abertura das séries.' },
        { titulo: 'Impressos', texto: 'O sistema se estende ao cartão de visita e a uma lona de cinco metros, com hierarquia definida entre marca, contato e código de acesso para leitura à distância.' }
      ],
      galeria: [
        { src: 'img/cadu-cartao.jpg', alt: 'Frente do cartão de visita: logotipo branco em fundo preto, com listras na base', legenda: 'Cartão de visita, frente', tam: 'grande', max: '1060px' }
      ],
      creditos: '', instagram: ['caduugarage']
    },
    {
      paleta: ['#FFE6D0', '#50392F', '#BA5A42', '#5A8A96'], /* cores da marca */
      slug: 'grace-tulipe', nome: 'Grace Tulipe', cliente: 'Grace Tulipe', ano: '', categoria: 'Marca e capa de livro',
      autoria: 'integral', papel: 'Marca, capa, lombada e contracapa.',
      tom: 'claro', lugar: 'lado', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-grace.jpg',
      capa: { src: 'img/grace-capa.jpg', alt: 'Capa do livro Quando meu marido não obedece ao Senhor' },
      resumo: 'Marca autoral e projeto de capa para publicação voltada a mulheres cristãs.',
      explica: 'O projeto compreende a marca da autora Grace Tulipe e a capa completa do livro “Quando meu marido não obedece ao Senhor”. A ilustração e a tipografia conduzem um tema sensível com respeito, delicadeza e clareza.',
      vivo: { tipo: 'livro', dica: 'Arraste para girar o livro', frente: 'img/grace-capa.jpg', verso: 'img/grace-verso.jpg', lombada: 'img/grace-lombada.jpg', alt: 'Livro Quando meu marido não obedece ao Senhor, em três dimensões.' },
      textos: [
        { titulo: 'Contexto', texto: '“Quando meu marido não obedece ao Senhor” é dirigido a esposas de homens cristãos que não vivem como Cristo. A obra propõe uma reflexão sobre o casamento à luz das Escrituras.' },
        { titulo: 'Desafio', texto: 'Representar um conflito conjugal sem exposição ou julgamento. A capa deveria comunicar a seriedade do assunto e, ao mesmo tempo, transmitir acolhimento à leitora.' },
        { titulo: 'Ilustração', texto: 'A cena apresenta a noiva de costas, diante de uma ferrovia por onde se aproxima um trem. O noivo aparece parcialmente fora do enquadramento. A composição sugere distância e decisão, sem recorrer a elementos dramáticos.' },
        { titulo: 'Tipografia e cor', texto: 'O título distingue os dois polos da narrativa: “marido” em azul e “Senhor” em terracota, ligados por uma linha em letra cursiva. O contraste cromático orienta a leitura e reforça o argumento central do livro.' },
        { titulo: 'Marca', texto: 'O símbolo parte da tulipa, presente no nome da autora, com pétalas que formam um coração. A flor retorna em traço fino na contracapa e estabelece unidade entre a marca e a publicação.' },
        { titulo: 'Produção gráfica', texto: 'Capa aberta para formato de 6 por 9 polegadas e 200 páginas, com cálculo de lombada, sangria e margens de segurança conforme o gabarito de impressão.' }
      ],
      galeria: [{ src: 'img/grace-logo.webp', alt: 'Marca Grace Tulipe em marrom', legenda: 'A marca da autora', tam: 'grande', fundo: '#FEE6D2' }],
      creditos: '', instagram: ['gracetullipe']
    },
    {
      paleta: ['#FB7E50', '#009F83', '#69709A', '#FFC548', '#CE1A19', '#F9EDDD'], /* cores da marca */
      slug: 'ekoa', nome: 'Ekoa', cliente: 'Ekoa', ano: '', categoria: 'Identidade visual',
      autoria: 'integral', papel: 'Marca, paleta cromática e sistema de elementos gráficos.',
      tom: 'cinza', lugar: 'grande', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-ekoa.jpg',
      capa: { src: 'img/vit-ekoa.jpg', alt: 'Logotipo Ekoa em verde sobre fundo creme' },
      resumo: 'Identidade visual que traduz cuidado, acolhimento e crescimento.',
      explica: 'Desenvolvi a identidade da Ekoa, projeto que tem como assinatura “Por amor de muitos”. O sistema reúne um logotipo de formas orgânicas, uma paleta de seis cores e um conjunto de elementos gráficos com ampla possibilidade de composição.',
      vivo: { tipo: 'formas', dica: 'Arraste as formas. Clique para girar', logo: 'img/ekoa-logo.webp', alt: 'Ekoa, por amor de muitos', fundo: '#EFE3CD', formas: [
        { src: 'img/ekoa-f4.webp', x: 23, y: 17, r: 10, w: '10%' }, { src: 'img/ekoa-f1.webp', x: 85, y: 16, r: 0, w: '7.5%' }, { src: 'img/ekoa-f6.webp', x: 10, y: 37, r: 80, w: '6.5%' },
        { src: 'img/ekoa-f3.webp', x: 88, y: 63, r: -8, w: '10%' }, { src: 'img/ekoa-f5.webp', x: 20, y: 80, r: -60, w: '9%' }, { src: 'img/ekoa-f2.webp', x: 76, y: 84, r: 12, w: '8%' } ] },
      textos: [
        { titulo: 'Contexto', texto: 'A Ekoa adota a assinatura “Por amor de muitos” e tem como referência o texto de Mateus 24:12. A identidade expressa afeto e responsabilidade, valores centrais da proposta.' },
        { titulo: 'Desafio', texto: 'Estabelecer uma linguagem próxima do universo infantil sem comprometer a seriedade institucional. A marca precisava dialogar com crianças, famílias e apoiadores.' },
        { titulo: 'Conceito', texto: 'A ideia de crescimento orienta o projeto. Uma folha nasce da primeira letra do logotipo e se torna o símbolo da marca, com autonomia para aplicações em espaços reduzidos.' },
        { titulo: 'Logotipo', texto: 'As letras apresentam volumes generosos e contornos suaves, com pequenas variações que remetem ao desenho manual. O resultado combina boa legibilidade e personalidade própria.' },
        { titulo: 'Paleta', texto: 'Coral, verde, lilás, amarelo, vermelho e creme formam seis tons de uso combinado. A variação cromática do símbolo amplia o repertório da marca sem prejudicar o reconhecimento.' },
        { titulo: 'Elementos gráficos', texto: 'Flores, estrelas, traços e formas geométricas compõem fundos, molduras e padrões. O conjunto oferece flexibilidade para novas peças e preserva a coerência visual.' }
      ],
      galeria: [
        { src: 'img/ekoa-folhas.jpg', alt: 'A folha da marca em seis combinações de cor', legenda: 'A folha em seis combinações', tam: 'medio' },
        { src: 'img/ekoa-criancas.jpg', alt: 'Frase Por amor de muitos ao lado de crianças ilustradas', legenda: 'Por amor de muitos', tam: 'medio' },
        { src: 'img/ekoa-foto.jpg', alt: 'Crianças brincam de roda em um gramado, com o contorno da marca sobre a foto', legenda: 'A marca em contorno, sobre foto', tam: 'grande' }
      ],
      creditos: '', instagram: []
    },
    {
      paleta: ['#FF0152', '#590249', '#0E021C', '#FFFFFF'], /* cores da marca */
      slug: 'enzzo-botter', nome: 'Enzzo Botter', cliente: 'Enzzo Botter', ano: '', categoria: 'Identidade visual',
      autoria: 'integral', papel: 'Marca, símbolo e paleta cromática.',
      tom: 'escuro', lugar: 'lado', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-enzzo.jpg',
      capa: { src: 'img/enzzo-1.jpg', alt: 'Logotipo Enzzo Botter em branco sobre preto, com luz rosa no canto' },
      resumo: 'Identidade visual para um profissional de vídeo e social media.',
      explica: 'O projeto estabelece uma marca pessoal para Enzzo Botter, com atuação em vídeo e redes sociais. A solução parte da letra Z duplicada no nome e resulta em um símbolo autônomo, adequado a ambientes digitais.',
      vivo: { tipo: 'cores', dica: 'Troque o fundo e a versão. Na luz, o degradê segue o movimento', alt: 'Marca Enzzo Botter',
        marcas: [
          { nome: 'Nome', branco: 'img/enzzo-logo.webp', rosa: 'img/enzzo-logo-rosa.webp', roxo: 'img/enzzo-logo-roxo.webp' },
          { nome: 'Símbolo', branco: 'img/enzzo-zz.webp', rosa: 'img/enzzo-zz-rosa.webp', roxo: 'img/enzzo-zz-roxo.webp' } ],
        fundos: [
          { nome: 'Luz', amostra: 'linear-gradient(135deg,#050010 30%,#ff0152)', luz: ['#ff0152', '#21035a', '#04000c'], tinta: 'branco' },
          { nome: 'Rosa', amostra: '#ff0152', cor: '#ff0152', tinta: 'roxo' },
          { nome: 'Preto', amostra: '#000', cor: '#000', tinta: 'rosa' } ] },
      textos: [
        { titulo: 'Contexto', texto: 'Enzzo Botter atua na produção de vídeo e de conteúdo para redes sociais. A marca pessoal é parte essencial da apresentação do trabalho a clientes e parceiros.' },
        { titulo: 'Desafio', texto: 'Garantir reconhecimento em formatos reduzidos e em movimento, como assinaturas de vídeo, fotos de perfil e aberturas de apresentação, sem perda de legibilidade.' },
        { titulo: 'Conceito', texto: 'A repetição da letra Z é o traço mais distintivo do nome. A ligação entre as duas letras, com inclinação para a direita, forma um símbolo que transmite continuidade e ritmo, atributos próprios da edição.' },
        { titulo: 'Logotipo', texto: 'O contraste de pesos entre “Enzzo” e “Botter” define a hierarquia da leitura. A composição em duas linhas mantém a marca compacta e estável em diferentes proporções.' },
        { titulo: 'Paleta', texto: 'Preto, roxo, rosa e ciano remetem à luz emitida pelas telas. O degradê é indicado para aplicações de destaque, e as versões em cor sólida asseguram a reprodução em qualquer suporte.' },
        { titulo: 'Diretrizes de uso', texto: 'A versão completa é destinada a apresentações, e o símbolo, a assinaturas e perfis. O conjunto de fundos e versões atende às principais necessidades de publicação.' }
      ],
      galeria: [
        { src: 'img/enzzo-2.jpg', alt: 'Símbolo ZZ em branco sobre preto com luz rosa', legenda: 'O símbolo', tam: 'pequeno' },
        { src: 'img/enzzo-3.jpg', alt: 'Logotipo em roxo sobre rosa', legenda: 'Roxo no rosa', tam: 'pequeno' },
        { src: 'img/enzzo-4.jpg', alt: 'Logotipo em rosa sobre preto', legenda: 'Rosa no preto', tam: 'pequeno' }
      ],
      creditos: '', instagram: []
    },
    {
      paleta: ['#00212A', '#06967E', '#8FBEA9', '#FFFFFF'], /* cores da marca */
      slug: 'marcus-vinicius', nome: 'Marcus Vinicius', cliente: 'Marcus Vinicius, cirurgião-dentista', ano: '', categoria: 'Identidade visual',
      autoria: 'integral', papel: 'Marca, paleta cromática e definição tipográfica.',
      tom: 'claro', lugar: 'grande', inicio: 'vivo', topo: 'vivo', vitrine: 'img/vit-marcus.jpg',
      capa: { src: 'img/marcus-capa.jpg', alt: 'Marca Marcus Vinicius bordada no bolso de um jaleco branco' },
      resumo: 'Identidade visual para cirurgião-dentista, com foco em confiança e acolhimento.',
      explica: 'Desenvolvi a identidade de Marcus Vinicius, cirurgião-dentista. O símbolo integra a forma do dente à inicial do nome, e a paleta em tons de verde transmite segurança e tranquilidade.',
      vivo: { tipo: 'lupa', dica: 'Passe a lente para ver de perto', src: 'img/marcus-jaleco.jpg', x: .57, y: .42, alt: 'Marca bordada no bolso de um jaleco branco' },
      textos: [
        { titulo: 'Contexto', texto: 'Na área da saúde, a identidade visual participa da construção de confiança desde o primeiro contato. O projeto contempla aplicações em uniforme, papelaria e meios digitais.' },
        { titulo: 'Desafio', texto: 'O dente é o signo mais recorrente da odontologia. O objetivo foi preservar o reconhecimento imediato da especialidade e, ao mesmo tempo, conferir à marca um elemento exclusivo.' },
        { titulo: 'Conceito', texto: 'O contorno do dente incorpora, em sua área interna, a letra M. A solução reúne profissão e nome em um único símbolo, de leitura simples e memorável.' },
        { titulo: 'Desenho', texto: 'Traços espessos e cantos arredondados conferem suavidade à forma. A construção favorece a reprodução em bordado, impressão e tamanhos reduzidos.' },
        { titulo: 'Paleta', texto: 'O verde-azulado escuro expressa estabilidade, o turquesa remete à saúde e ao bem-estar, e o verde suave acrescenta leveza. A combinação distingue a marca no segmento.' },
        { titulo: 'Tipografia', texto: 'A família Quache é utilizada no nome, por sua forma arredondada e contemporânea. A Gotham atende aos textos complementares, com clareza e uniformidade.' }
      ],
      galeria: [
        { src: 'img/marcus-cores.jpg', alt: 'Símbolo em quatro versões de cor', legenda: 'O símbolo em quatro versões', tam: 'grande' },
        { src: 'img/marcus-logo.jpg', alt: 'Logotipo Marcus Vinicius, cirurgião dentista, em fundo branco', legenda: 'Versão principal', tam: 'medio' },
        { src: 'img/marcus-tipo.jpg', alt: 'Página do manual com as famílias tipográficas da marca', legenda: 'Tipografia', tam: 'medio' }
      ],
      creditos: '', instagram: []
    }
  ]
};
