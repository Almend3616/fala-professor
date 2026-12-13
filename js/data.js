/* Dados do mundo: ligas, clubes (elencos em reais.js), nomes, formações, funções */
(function (root) {
  const FP = root.FP, D = FP.D = {};

  /* ---------- atributos ---------- */
  D.ATTR = {
    fin: 'Finalização', lon: 'Chute de longe', pas: 'Passe', cru: 'Cruzamento', dri: 'Drible', tec: 'Técnica', des: 'Desarme', mar: 'Marcação', cab: 'Cabeceio', bpa: 'Bola parada',
    vis: 'Visão de jogo', dec: 'Decisão', pos: 'Posicionamento', ant: 'Antecipação', com: 'Frieza', agr: 'Agressividade', tra: 'Trabalho em equipe', lid: 'Liderança', det: 'Determinação',
    vel: 'Velocidade', ace: 'Aceleração', res: 'Resistência', for: 'Força', agi: 'Agilidade', imp: 'Impulsão',
    ref: 'Reflexos', man: 'Firmeza nas mãos', aer: 'Bola aérea', sai: 'Saída do gol', rep: 'Reposição'
  };
  D.AK = Object.keys(D.ATTR);
  D.GROUPS = {
    'Técnica': ['fin', 'lon', 'pas', 'cru', 'dri', 'tec', 'des', 'mar', 'cab', 'bpa'],
    'Mental': ['vis', 'dec', 'pos', 'ant', 'com', 'agr', 'tra', 'lid', 'det'],
    'Físico': ['vel', 'ace', 'res', 'for', 'agi', 'imp'],
    'Goleiro': ['ref', 'man', 'aer', 'sai', 'rep']
  };
  D.POS = ['GOL', 'ZAG', 'LD', 'LE', 'VOL', 'MC', 'MEI', 'PD', 'PE', 'ATA'];
  D.POSN = { GOL: 'Goleiro', ZAG: 'Zagueiro', LD: 'Lateral-direito', LE: 'Lateral-esquerdo', VOL: 'Volante', MC: 'Meio-campista', MEI: 'Meia-atacante', PD: 'Ponta-direita', PE: 'Ponta-esquerda', ATA: 'Atacante' };
  D.LINE = { GOL: 0, ZAG: 1, LD: 1, LE: 1, VOL: 2, MC: 2, MEI: 2, PD: 3, PE: 3, ATA: 3 };
  const lat = { des: 3, mar: 2, cru: 3, vel: 3, ace: 2, res: 3, pos: 2, pas: 2, ant: 2, dec: 1, dri: 1, tra: 1 };
  const pon = { dri: 4, vel: 4, ace: 3, cru: 3, tec: 2, fin: 2, agi: 2, pas: 2, dec: 1, com: 1, res: 1 };
  D.W = {
    GOL: { ref: 5, man: 3, aer: 3, sai: 3, pos: 2, com: 1, dec: 2, agi: 2, rep: 1, ant: 1 },
    ZAG: { mar: 4, des: 4, cab: 3, pos: 4, for: 3, ant: 3, imp: 2, dec: 2, com: 1, vel: 2, pas: 1 },
    LD: lat, LE: lat,
    VOL: { des: 4, mar: 2, pos: 3, pas: 3, ant: 3, dec: 3, tra: 2, res: 2, for: 2, com: 1 },
    MC: { pas: 4, vis: 3, dec: 3, tec: 3, res: 3, tra: 2, pos: 1, des: 1, com: 2, lon: 1, ant: 1 },
    MEI: { pas: 4, vis: 4, tec: 4, dri: 3, dec: 3, com: 2, lon: 2, fin: 2, agi: 1, ace: 1 },
    PD: pon, PE: pon,
    ATA: { fin: 5, com: 3, ant: 3, cab: 2, ace: 2, vel: 2, tec: 2, for: 2, dri: 1, dec: 2, pos: 1 }
  };
  D.NEAR = { GOL: [], ZAG: ['VOL', 'LD', 'LE'], LD: ['PD', 'ZAG', 'LE'], LE: ['PE', 'ZAG', 'LD'], VOL: ['MC', 'ZAG'], MC: ['VOL', 'MEI'], MEI: ['MC', 'PD', 'PE', 'ATA'], PD: ['PE', 'MEI', 'ATA', 'LD'], PE: ['PD', 'MEI', 'ATA', 'LE'], ATA: ['PD', 'PE', 'MEI'] };

  /* ---------- funções táticas: [nome, descrição, modificadores do motor] ---------- */
  D.ROLES = {
    GOL: { gol: ['Goleiro', 'Fica na linha e joga seguro.', {}], lib: ['Goleiro-líbero', 'Sai da área, cobre a zaga e joga com os pés.', { sweep: 1, pass: .1 }] },
    ZAG: { zag: ['Zagueiro', 'Marca, cobre e entrega simples.', {}], con: ['Zagueiro construtor', 'Sai jogando e arrisca lançamento.', { pass: .25, fwd: .1 }], xer: ['Xerife', 'Bola pro mato que o jogo é de campeonato.', { press: .3, clear: .5, pass: -.2 }] },
    LAT: { lat: ['Lateral', 'Equilíbrio entre apoio e defesa.', { fwd: .3, cross: .1 }], ala: ['Ala ofensivo', 'Vive na linha de fundo.', { fwd: .9, cross: .35, wide: .2 }], def: ['Lateral defensivo', 'Fecha a casinha e não sobe.', { fwd: -.3, press: .1 }], inv: ['Lateral invertido', 'Vem por dentro e vira volante com a bola.', { fwd: .25, wide: -.7, pass: .2 }] },
    VOL: { vol: ['Volante', 'Protege a zaga.', { fwd: -.1 }], cao: ['Cão de guarda', 'Morde o meia adversário o jogo todo.', { press: .5, fwd: -.2, pass: -.1 }], reg: ['Maestro recuado', 'Dita o ritmo de trás.', { pass: .4, fwd: -.05 }] },
    MC: { mc: ['Meio-campista', 'Faz um pouco de tudo.', {}], mot: ['Motorzinho', 'De área a área, sem parar.', { fwd: .5, press: .2, shoot: .1, run: .3 }], arm: ['Armador', 'Pede a bola e distribui.', { pass: .4, shoot: -.05 }], inf: ['Meia infiltrador', 'Chega na área como surpresa.', { fwd: .6, run: .5, shoot: .15, press: -.1 }] },
    MEI: { dez: ['Camisa 10', 'Liberdade total para criar.', { pass: .4, drib: .15, press: -.4 }], mei: ['Meia-atacante', 'Cria e finaliza de média distância.', { shoot: .15, fwd: .2, pass: .1 }], seg: ['Segundo atacante', 'Encosta no centroavante.', { fwd: .6, run: .5, shoot: .2 }] },
    PON: { pon: ['Ponta', 'Abre o campo e cruza.', { wide: .25, cross: .3, drib: .2 }], inv: ['Ponta invertido', 'Corta para dentro e bate.', { wide: -.5, shoot: .25, drib: .2, run: .2 }], def: ['Ponta operário', 'Ataca e volta marcando o lateral.', { press: .4, fwd: -.2 }] },
    ATA: { mat: ['Matador', 'Na área, tocou, é gol.', { shoot: .3, run: .3, fwd: .2 }], piv: ['Pivô', 'Segura o zagueiro e escora.', { hold: .5, pass: .15, air: .3 }], fal: ['Falso 9', 'Recua e confunde a marcação.', { fwd: -.6, pass: .3, drib: .1 }], mov: ['Atacante móvel', 'Cai pelos lados e ataca o espaço.', { run: .6, drib: .15, wide: .3 }], pre: ['Primeiro marcador', 'Pressiona a saída de bola.', { press: .7, run: .1 }] }
  };
  D.roleGroup = pos => pos === 'LD' || pos === 'LE' ? 'LAT' : pos === 'PD' || pos === 'PE' ? 'PON' : pos;
  D.rolesFor = pos => D.ROLES[D.roleGroup(pos)];
  // zona do campo -> posição (x: 0 esquerda..1 direita, y: 0 próprio gol..1 ataque)
  D.zone = (x, y) => {
    if (y < .08) return 'GOL';
    if (y < .34) return x < .23 ? 'LE' : x > .77 ? 'LD' : 'ZAG';
    if (y < .47) return x < .17 ? 'LE' : x > .83 ? 'LD' : 'VOL';
    if (y < .63) return x < .17 ? 'PE' : x > .83 ? 'PD' : 'MC';
    if (y < .78) return x < .27 ? 'PE' : x > .73 ? 'PD' : 'MEI';
    return x < .25 ? 'PE' : x > .75 ? 'PD' : 'ATA';
  };

  /* ---------- formações [x,y,função] ---------- */
  const g = [.5, .03, 'gol'], L4 = [[.12, .24, 'lat'], [.37, .18, 'zag'], [.63, .18, 'zag'], [.88, .24, 'lat']], L3 = [[.28, .18, 'zag'], [.5, .16, 'zag'], [.72, .18, 'zag']];
  D.FORM = {
    '4-3-3': [g, ...L4, [.5, .41, 'vol'], [.32, .53, 'mot'], [.68, .53, 'arm'], [.14, .8, 'inv'], [.5, .88, 'mat'], [.86, .8, 'pon']],
    '4-2-3-1': [g, ...L4, [.38, .42, 'vol'], [.62, .42, 'reg'], [.15, .71, 'inv'], [.5, .69, 'dez'], [.85, .71, 'pon'], [.5, .89, 'mat']],
    '4-4-2': [g, ...L4, [.12, .56, 'pon'], [.38, .5, 'mc'], [.62, .5, 'mot'], [.88, .56, 'pon'], [.38, .86, 'piv'], [.62, .88, 'mat']],
    '4-4-2 losango': [g, ...L4, [.5, .4, 'vol'], [.3, .53, 'mot'], [.7, .53, 'mc'], [.5, .7, 'dez'], [.38, .88, 'mov'], [.62, .88, 'mat']],
    '4-2-2-2': [g, ...L4, [.38, .42, 'vol'], [.62, .42, 'vol'], [.32, .69, 'mei'], [.68, .69, 'dez'], [.38, .88, 'mov'], [.62, .88, 'mat']],
    '4-1-4-1': [g, ...L4, [.5, .39, 'cao'], [.13, .58, 'def'], [.37, .55, 'mot'], [.63, .55, 'arm'], [.87, .58, 'pon'], [.5, .88, 'piv']],
    '4-5-1': [g, ...L4, [.12, .56, 'def'], [.32, .5, 'mc'], [.5, .43, 'vol'], [.68, .5, 'mot'], [.88, .56, 'pon'], [.5, .88, 'piv']],
    '4-2-4': [g, ...L4, [.38, .46, 'vol'], [.62, .5, 'arm'], [.12, .82, 'pon'], [.39, .89, 'mat'], [.61, .87, 'mov'], [.88, .82, 'pon']],
    '3-5-2': [g, ...L3, [.08, .5, 'pon'], [.5, .41, 'vol'], [.33, .54, 'mot'], [.67, .54, 'arm'], [.92, .5, 'pon'], [.38, .88, 'mov'], [.62, .88, 'mat']],
    '3-4-3': [g, ...L3, [.09, .5, 'pon'], [.38, .46, 'vol'], [.62, .5, 'mot'], [.91, .5, 'pon'], [.17, .82, 'inv'], [.5, .89, 'mat'], [.83, .82, 'inv']],
    '5-3-2': [g, [.09, .31, 'ala'], [.29, .18, 'zag'], [.5, .15, 'xer'], [.71, .18, 'zag'], [.91, .31, 'ala'], [.5, .42, 'vol'], [.32, .54, 'mc'], [.68, .54, 'mot'], [.39, .87, 'piv'], [.61, .88, 'mat']],
    '5-4-1': [g, [.09, .28, 'def'], [.29, .17, 'zag'], [.5, .15, 'xer'], [.71, .17, 'zag'], [.91, .28, 'def'], [.15, .6, 'def'], [.38, .48, 'mc'], [.62, .48, 'mot'], [.85, .6, 'pon'], [.5, .88, 'pre']]
  };
  D.TAC = {
    men: ['Mentalidade', ['Retranca', 'Cautelosa', 'Equilibrada', 'Ofensiva', 'Pra cima deles']],
    tem: ['Ritmo', ['Cadenciado', 'Calmo', 'Normal', 'Acelerado', 'Frenético']],
    wid: ['Largura', ['Por dentro', 'Estreita', 'Normal', 'Aberta', 'Colada na linha']],
    pre: ['Pressão', ['Espera', 'Baixa', 'Média', 'Alta', 'Sufoco total']],
    lin: ['Linha defensiva', ['Na área', 'Recuada', 'Normal', 'Adiantada', 'No meio-campo']],
    dir: ['Estilo de passe', ['Toque curto', 'Curto', 'Misto', 'Direto', 'Chutão']],
    tac: ['Divididas', ['Na bola', 'Cuidado', 'Normal', 'Firme', 'Chega junto']],
    foc: ['Lado do ataque', ['Esquerda', 'Centro', 'Livre', 'Direita']]
  };
  /* Estilos de jogo: as instruções de cada um e a ficha (família, formação típica, ideia, referência, o que pede e o risco).
     As instruções são a tradução do estilo para os controles deste jogo. */
  D.STYLES = {
    'Tiki-taka': { men: 2, tem: 1, wid: 2, pre: 4, lin: 3, dir: 0, tac: 1, foc: 2 },
    'Jogo de posição': { men: 2, tem: 1, wid: 3, pre: 3, lin: 4, dir: 1, tac: 1, foc: 2 },
    'Tiki-taka vertical': { men: 3, tem: 3, wid: 1, pre: 3, lin: 3, dir: 1, tac: 2, foc: 2 },
    'Jogo funcional': { men: 3, tem: 2, wid: 0, pre: 3, lin: 3, dir: 0, tac: 1, foc: 2 },
    'Gegenpress': { men: 3, tem: 4, wid: 2, pre: 4, lin: 4, dir: 2, tac: 3, foc: 2 },
    'Vertical Red Bull': { men: 3, tem: 4, wid: 0, pre: 4, lin: 3, dir: 3, tac: 3, foc: 2 },
    'Zona-pressão': { men: 2, tem: 3, wid: 1, pre: 3, lin: 4, dir: 2, tac: 2, foc: 2 },
    'Homem a homem': { men: 3, tem: 3, wid: 3, pre: 4, lin: 2, dir: 2, tac: 4, foc: 2 },
    'Futebol total': { men: 4, tem: 3, wid: 3, pre: 4, lin: 4, dir: 1, tac: 2, foc: 2 },
    'Contra-ataque': { men: 1, tem: 4, wid: 2, pre: 1, lin: 1, dir: 3, tac: 2, foc: 2 },
    'Jogo pelas pontas': { men: 3, tem: 3, wid: 4, pre: 2, lin: 2, dir: 3, tac: 2, foc: 2 },
    'Jogo direto': { men: 2, tem: 3, wid: 2, pre: 2, lin: 1, dir: 4, tac: 3, foc: 2 },
    'Cholismo': { men: 1, tem: 3, wid: 0, pre: 2, lin: 1, dir: 2, tac: 4, foc: 2 },
    'Catenaccio': { men: 0, tem: 3, wid: 1, pre: 1, lin: 0, dir: 3, tac: 3, foc: 2 },
    'Retranca': { men: 0, tem: 2, wid: 0, pre: 0, lin: 0, dir: 4, tac: 2, foc: 2 }
  };
  D.STYINF = {
    'Tiki-taka': { g: 'Posse', form: '4-3-3', t: 'Passe curto, triângulos e paciência até o adversário abrir. Perdeu a bola, pressiona na hora.', ex: 'Barcelona de Guardiola e Espanha de 2008 a 2012', pede: 'passe, técnica e decisão', risco: 'posse sem profundidade contra defesa fechada' },
    'Jogo de posição': { g: 'Posse', form: '4-3-3', t: 'Cada um guarda a sua zona, os pontas abrem o campo e a bola procura o homem livre entre as linhas.', ex: 'Escola de Cruyff e Guardiola', pede: 'visão, passe e zagueiros que saem jogando', risco: 'espaço nas costas da linha alta' },
    'Tiki-taka vertical': { g: 'Posse', form: '4-3-3', t: 'Toques rápidos de primeira, mas sempre para a frente e por dentro. É o Sarriball.', ex: 'Napoli de Maurizio Sarri', pede: 'técnica, aceleração e entrosamento', risco: 'pouca amplitude se o meio estiver congestionado' },
    'Jogo funcional': { g: 'Posse', form: '4-2-3-1', t: 'Os jogadores se aproximam da bola, tabelam e trocam de lugar. A relação entre eles vale mais que a posição. Também chamado de relacionismo.', ex: 'Fluminense de Fernando Diniz, campeão da Libertadores de 2023', pede: 'drible, técnica e visão', risco: 'o lado oposto fica vazio' },
    'Gegenpress': { g: 'Pressão', form: '4-2-3-1', t: 'Contrapressão: perdeu a bola, todos atacam para recuperar em segundos e finalizar com o rival desarrumado.', ex: 'Borussia Dortmund e Liverpool de Jürgen Klopp', pede: 'resistência, trabalho em equipe e velocidade', risco: 'cansaço no segundo tempo' },
    'Vertical Red Bull': { g: 'Pressão', form: '4-2-2-2', t: 'Time estreito, pressão por dentro e passe vertical assim que rouba a bola. Posse longa não interessa.', ex: 'Leipzig e Salzburg na linha de Ralf Rangnick', pede: 'aceleração, desarme e resistência', risco: 'inversões de jogo e muito desgaste' },
    'Zona-pressão': { g: 'Pressão', form: '4-4-2', t: 'Marcação por zona, linhas muito próximas, defesa adiantada e linha de impedimento.', ex: 'Milan de Arrigo Sacchi', pede: 'posicionamento, antecipação e entrosamento', risco: 'bola nas costas da zaga' },
    'Homem a homem': { g: 'Pressão', form: '3-4-3', t: 'Cada um persegue o seu marcador no campo todo, e os alas chegam à área.', ex: 'Atalanta de Gian Piero Gasperini', pede: 'marcação, força e resistência', risco: 'quem perde o duelo abre um buraco' },
    'Futebol total': { g: 'Pressão', form: '4-3-3', t: 'Todos atacam, todos defendem e trocam de posição o tempo inteiro.', ex: 'Ajax de Rinus Michels e Holanda de 1974', pede: 'jogadores versáteis e muito fôlego', risco: 'time aberto quando erra' },
    'Contra-ataque': { g: 'Transição', form: '4-4-2', t: 'Atrai o adversário, rouba e sai em velocidade no espaço que ele deixou.', ex: 'Leicester campeão inglês em 2016', pede: 'velocidade e frieza na frente', risco: 'pouca bola contra quem também espera' },
    'Jogo pelas pontas': { g: 'Transição', form: '4-4-2', t: 'Bola aberta, lateral ultrapassando e cruzamento para quem chega na área.', ex: 'Manchester United de Alex Ferguson', pede: 'cruzamento, velocidade e cabeceio', risco: 'meio-campo com menos gente' },
    'Jogo direto': { g: 'Transição', form: '4-4-2', t: 'Bola longa para o centroavante, briga pela segunda bola e bola parada. É o route one inglês.', ex: 'Wimbledon dos anos 80 e Stoke de Tony Pulis', pede: 'força, impulsão e cabeceio', risco: 'devolve muito a bola' },
    'Cholismo': { g: 'Defesa', form: '4-4-2', t: 'Bloco compacto e estreito, meio fechado, armadilha nas pontas e disputa de cada bola.', ex: 'Atlético de Madrid de Diego Simeone', pede: 'determinação, marcação e trabalho em equipe', risco: 'cria pouco quando sai atrás' },
    'Catenaccio': { g: 'Defesa', form: '5-3-2', t: 'O ferrolho: marcação dura, um homem na sobra e contra-ataque com poucos.', ex: 'Inter de Milão de Helenio Herrera, nos anos 60', pede: 'marcação, posicionamento e desarme', risco: 'passa o jogo sem a bola' },
    'Retranca': { g: 'Defesa', form: '5-4-1', t: 'Ônibus na frente do gol: todos atrás da linha da bola para segurar o resultado.', ex: 'Recurso de fim de jogo ou contra time muito superior', pede: 'concentração, cabeceio e um bom goleiro', risco: 'quase não ataca' }
  };
  D.STYGRP = ['Posse', 'Pressão', 'Transição', 'Defesa'];
  D.styleOf = ins => Object.keys(D.STYLES).find(k => Object.keys(D.STYLES[k]).every(i => D.STYLES[k][i] === ins[i])) || '';
  // nomes usados antes, para carreiras salvas
  D.STYOLD = { 'Joga bonito': 'Jogo funcional', 'Sufoco': 'Gegenpress', 'Retranca e contra-ataque': 'Contra-ataque', 'Chuveirinho': 'Jogo direto', 'Posse paciente': 'Tiki-taka', 'Futebol de resultado': 'Cholismo' };
  // escola de cada país (peso) e técnicos com estilo conhecido; são estimativas deste jogo
  D.STYNAT = {
    BRA: { 'Jogo funcional': 3, 'Contra-ataque': 2, 'Jogo pelas pontas': 2, 'Jogo de posição': 1.5 }, ARG: { 'Cholismo': 2, 'Jogo funcional': 1.5, 'Homem a homem': 1.5, 'Contra-ataque': 1.5 }, ING: { 'Jogo pelas pontas': 2, 'Jogo direto': 2, 'Gegenpress': 2, 'Jogo de posição': 2 },
    ESP: { 'Tiki-taka': 3, 'Jogo de posição': 3, 'Cholismo': 2 }, ITA: { 'Catenaccio': 2, 'Homem a homem': 3, 'Zona-pressão': 2, 'Tiki-taka vertical': 2 }, ALE: { 'Gegenpress': 4, 'Vertical Red Bull': 3 }, POR: { 'Contra-ataque': 2.5, 'Zona-pressão': 2, 'Jogo de posição': 1.5 }
  };
  D.STYTEC = { 'Diego Simeone': 'Cholismo', 'Gian Piero Gasperini': 'Homem a homem', 'Raffaele Palladino': 'Homem a homem', 'Maurizio Sarri': 'Tiki-taka vertical', 'Roberto De Zerbi': 'Jogo de posição', 'Mikel Arteta': 'Jogo de posição', 'Enzo Maresca': 'Jogo de posição', 'Xabi Alonso': 'Jogo de posição', 'Hansi Flick': 'Gegenpress', 'Andoni Iraola': 'Gegenpress', 'Marco Rose': 'Vertical Red Bull', 'Oliver Glasner': 'Contra-ataque', 'José Mourinho': 'Contra-ataque', 'Abel Ferreira': 'Contra-ataque', 'José Bordalás': 'Jogo direto', 'Fernando Diniz': 'Jogo funcional' };
  D.defaultTac = () => ({ men: 2, tem: 2, wid: 2, pre: 2, lin: 2, dir: 2, tac: 2, foc: 2 });

  /* ---------- treino: [nome, descrição, atributos, carga] ---------- */
  D.TRAIN = {
    desc: ['Folga', 'Recupera o físico', [], -2], reg: ['Regenerativo', 'Recupera e previne lesão', ['res'], -1],
    fis: ['Físico', 'Resistência, força e velocidade', ['res', 'for', 'vel', 'ace', 'imp', 'agi'], 2], tat: ['Tático', 'Entrosamento e posicionamento', ['pos', 'ant', 'dec', 'tra'], 1],
    pos: ['Posse', 'Passe, técnica e visão', ['pas', 'tec', 'vis', 'dec'], 1], ata: ['Ataque', 'Finalização, drible e cruzamento', ['fin', 'dri', 'cru', 'com', 'lon'], 1],
    def: ['Defesa', 'Desarme, marcação e cabeceio', ['des', 'mar', 'cab', 'pos'], 1], bol: ['Bola parada', 'Faltas e escanteios ensaiados', ['bpa', 'cab', 'cru'], 0],
    rac: ['Rachão', 'Descontrai e levanta o moral', ['tec'], 0]
  };

  /* ---------- ligas e clubes ---------- Nome|SGL|Cidade|cor1|cor2|padrão|reputação|Estádio|capacidade(mil)|mascote */
  D.PAT = ['liso', 'listras', 'faixas', 'faixa', 'metade', 'mangas', 'xadrez', 'banda', 'ombro'];
  const C = s => s.trim().split('\n').map(l => { const a = l.trim().split('|'); return { name: a[0], ab: a[1], city: a[2], c1: a[3], c2: a[4], pat: a[5], rep: +a[6], stad: a[7], cap: +a[8] * 1000, mas: a[9] || '' }; });
  D.LEAGUES = [
    { id: 'BRA1', nat: 'BRA', name: 'Brasileirão Série A', short: 'Série A', tier: 1, up: 0, down: 4, clubs: C(`
Athletico-PR|CAP|Curitiba|#c8102e|#111111|listras|74|Arena da Baixada|42.372|Furacão
Atlético-MG|CAM|Belo Horizonte|#111111|#ffffff|listras|80|Arena MRV|46|Galo
Bahia|BAH|Salvador|#ffffff|#1560bd|mangas|78|Arena Fonte Nova|50.025|Super-Homem
Coritiba|CFC|Curitiba|#ffffff|#00544d|faixas|70|Couto Pereira|40.502|Vovô Coxa
Cruzeiro|CRU|Belo Horizonte|#0a3fa8|#ffffff|liso|80|Mineirão|62|Raposa
Fortaleza|FOR|Fortaleza|#12429b|#d81e2c|faixas|70|Castelão|63.903|Leão do Pici
Grêmio|GRE|Porto Alegre|#0d80bf|#111111|listras|77|Arena do Grêmio|55.662|Mosqueteiro
Juventude|JUV|Caxias do Sul|#0b7a3b|#ffffff|listras|64|Alfredo Jaconi|19.924|Papagaio
Mirassol|MIR|Mirassol|#ffe100|#0a7a3c|liso|70|Maião|15|Leão
Novorizontino|NOV|Novo Horizonte|#ffd500|#111111|listras|65|Jorjão|16|Tigre do Vale
Red Bull Bragantino|RBB|Bragança Paulista|#ffffff|#d2003c|ombro|75|Cícero de Souza Marques|12|Touro
Santos|SAN|Santos|#ffffff|#111111|liso|76|Vila Belmiro|16.068|Baleia
Vila Nova|VIL|Goiânia|#d8141e|#ffffff|liso|62|Onésio Brasileiro Alvarenga|11.788|Tigre
Vitória|VIT|Salvador|#d81e2c|#111111|faixas|70|Barradão|35.618|Leão da Barra
Flamengo|FLA|Rio de Janeiro|#c3141e|#111111|faixas|86|Maracanã|78.838|Urubu
Fluminense|FLU|Rio de Janeiro|#7d1430|#00693c|listras|79|Maracanã|78.838|Guerreiro
Vasco da Gama|VAS|Rio de Janeiro|#111111|#ffffff|banda|76|São Januário|21.880|Almirante
Palmeiras|PAL|São Paulo|#035f30|#ffffff|liso|86|Nubank Parque|43.713|Porco
São Paulo|SPA|São Paulo|#ffffff|#e01a22|faixa|79|Morumbis|72.039|Santo Paulo
Corinthians|COR|São Paulo|#ffffff|#111111|liso|79|Neo Química Arena|48.205|Mosqueteiro`) },
    { id: 'BRA2', nat: 'BRA', name: 'Brasileirão Série B', short: 'Série B', tier: 2, up: 4, down: 4, clubs: C(`
Athletic Club|ATC|São João del-Rei|#111111|#ffffff|listras|55|Joaquim Portugal|4.655|Esquadrão
Atlético-GO|ACG|Goiânia|#d8141e|#111111|faixas|61|Antônio Accioly|12.5|Dragão
Botafogo|BOT|Rio de Janeiro|#111111|#ffffff|listras|74|Nilton Santos|46.831|Biriba
Botafogo-SP|BSP|Ribeirão Preto|#ffffff|#d2122e|faixa|56|Santa Cruz|29.292|Pantera
Ceará|CEA|Fortaleza|#111111|#ffffff|listras|66|Castelão|63.908|Vovô
Chapecoense|CHA|Chapecó|#007744|#ffffff|liso|62|Arena Condá|20.089|Índio Condá
CRB|CRB|Maceió|#ffffff|#e2001a|faixa|58|Rei Pelé|19.105|Galo da Praia
Criciúma|CRI|Criciúma|#fbc500|#111111|listras|62|Heriberto Hülse|19.3|Tigre
Cuiabá|CUI|Cuiabá|#007a3d|#ffe100|liso|62|Arena Pantanal|42.968|Dourado
Ferroviária|AFE|Araraquara|#7a1331|#ffffff|liso|54|Fonte Luminosa|25|Locomotiva
Goiás|GOI|Goiânia|#007a3d|#ffffff|liso|62|Serrinha|14.45|Periquito
Inter de Limeira|ILI|Limeira|#111111|#ffffff|listras|51|Limeirão|23.475|Leão
Internacional|INT|Porto Alegre|#e30613|#ffffff|liso|76|Beira-Rio|50.128|Saci
Maringá|MAR|Maringá|#111111|#ffffff|listras|51|Willie Davids|16.226|Dogão
Náutico|NAU|Recife|#e2001a|#ffffff|listras|57|Aflitos|22.856|Timbu
Operário-PR|OPE|Ponta Grossa|#111111|#ffffff|listras|57|Germano Krüger|10.632|Fantasma
Remo|REM|Belém|#111533|#ffffff|liso|63|Mangueirão|53|Leão Azul
São Bernardo|SBE|São Bernardo do Campo|#ffe600|#111111|liso|55|Primeiro de Maio|12.578|Tigre
Santa Cruz|STA|Recife|#111111|#e2001a|faixas|54|Arruda|60.044|Cobra Coral
Sport|SPO|Recife|#d8141e|#111111|faixas|66|Ilha do Retiro|27.325|Leão da Ilha`) },
    { id: 'BRA3', nat: 'BRA', name: 'Brasileirão Série C', short: 'Série C', tier: 3, up: 4, down: 0, clubs: C(`
ABC|ABC|Natal|#ffffff|#111111|listras|49|Frasqueirão|18|Elefante
Amazonas|AMA|Manaus|#ffdd00|#111111|liso|52|Carlos Zamith|10|Onça-pintada
América-MG|AME|Belo Horizonte|#111111|#00843d|listras|58|Independência|23.018|Coelho
Anápolis|ANA|Anápolis|#e2001a|#1d3f94|listras|47|Jonas Duarte|14.4|Galo
ASA|ASA|Arapiraca|#111111|#ffffff|listras|47|Coaracy da Mata Fonseca|15.332|Fantasma Alvinegro
Avaí|AVA|Florianópolis|#0072bc|#ffffff|listras|58|Ressacada|17.8|Leão da Ilha
Botafogo-PB|BPB|João Pessoa|#111111|#ffffff|listras|51|Almeidão|25.77|Belo
Brusque|BRU|Brusque|#ffd500|#d8141e|metade|51|Augusto Bauer|5|Marreco
Caxias|CAX|Caxias do Sul|#800020|#1a3a8f|listras|50|Centenário|22.132|Falcão Grená
Figueirense|FIG|Florianópolis|#111111|#ffffff|listras|50|Orlando Scarpelli|19.584|Furacão do Estreito
Barra-SC|BSC|Balneário Camboriú|#1250b0|#ffffff|liso|48|Arena Barra FC|5.5|Pescador
Gama|GAM|Brasília|#016637|#ffffff|liso|47|Bezerrão|20.31|Periquito
Guarani|GUA|Campinas|#016d39|#ffffff|liso|54|Brinco de Ouro|29.13|Bugre
Ituano|ITU|Itu|#d8141e|#111111|listras|51|Novelli Júnior|18.56|Galo de Itu
Londrina|LON|Londrina|#3ea0ff|#ffffff|listras|56|Estádio do Café|30|Tubarão
Maranhão|MAC|São Luís|#0000b8|#d8141e|faixa|47|Castelão de São Luís|40.149|Bode Gregório
Paysandu|PAY|Belém|#69b3e7|#ffffff|listras|56|Curuzu|16.882|Papão da Curuzu
Ponte Preta|PON|Campinas|#ffffff|#111111|banda|56|Moisés Lucarelli|19.722|Macaca
Volta Redonda|VRE|Volta Redonda|#ffe600|#111111|liso|53|Raulino de Oliveira|20.255|Voltaço
Ypiranga-RS|YPI|Erechim|#ffd700|#0b6b3a|liso|50|Colosso da Lagoa|22|Canarinho`) },
    { id: 'ING1', nat: 'ING', name: 'Premier League', short: 'Inglaterra', tier: 1, up: 0, down: 0, clubs: C(`
Aston Villa|AVL|Birmingham|#69091c|#95bfe5|mangas|86|Villa Park|43.205|
Bournemouth|BOU|Bournemouth|#d71920|#111111|listras|82|Vitality Stadium|12.357|
Brighton|BHA|Brighton|#1144dd|#ffffff|listras|82|Amex Stadium|32.176|
Coventry City|COV|Coventry|#62b5e5|#ffffff|liso|72|Coventry Building Society Arena|32.609|
Everton|EVE|Liverpool|#0a3a9c|#ffffff|liso|80|Hill Dickinson Stadium|52.769|
Hull City|HUL|Hull|#f5a12d|#111111|listras|70|MKM Stadium|24.983|
Ipswich Town|IPS|Ipswich|#0333a0|#ffffff|mangas|72|Portman Road|30.056|
Leeds United|LEE|Leeds|#ffffff|#1d428a|ombro|77|Elland Road|37.633|
Liverpool|LIV|Liverpool|#b5121f|#ffffff|liso|92|Anfield|61.276|
Manchester City|MCI|Manchester|#98c6eb|#ffffff|liso|94|Etihad Stadium|61.038|
Manchester United|MUN|Manchester|#da1a20|#111111|liso|88|Old Trafford|74.158|
Newcastle|NEW|Newcastle|#111111|#ffffff|listras|86|St James' Park|52.729|
Nottingham Forest|NFO|Nottingham|#d70926|#ffffff|liso|82|City Ground|31.212|
Sunderland|SUN|Sunderland|#eb172b|#ffffff|listras|79|Stadium of Light|48.095|
Arsenal|ARS|Londres|#e0000f|#ffffff|mangas|93|Emirates Stadium|60.704|
Brentford|BRE|Londres|#e30613|#ffffff|listras|81|Gtech Community Stadium|17.25|
Chelsea|CHE|Londres|#14349b|#ffffff|liso|90|Stamford Bridge|40.044|
Crystal Palace|CRY|Londres|#1b458f|#c4122e|listras|82|Selhurst Park|25.194|
Fulham|FUL|Londres|#ffffff|#111111|liso|80|Craven Cottage|28.107|
Tottenham|TOT|Londres|#ffffff|#132257|liso|86|Tottenham Hotspur Stadium|62.85|`) },
    { id: 'ESP1', nat: 'ESP', name: 'La Liga', short: 'Espanha', tier: 1, up: 0, down: 0, clubs: C(`
Athletic Bilbao|ATH|Bilbao|#ee2523|#ffffff|listras|84|San Mamés|53.289|
Alavés|ALA|Vitória-Gasteiz|#0761af|#ffffff|listras|74|Mendizorrotza|19.84|
Barcelona|BAR|Barcelona|#a50044|#004d98|listras|94|Spotify Camp Nou|62.652|
Celta de Vigo|CEL|Vigo|#8ac3ee|#ffffff|liso|78|Balaídos|24.87|
Deportivo La Coruña|DEP|La Coruña|#0a5cc4|#ffffff|listras|70|Riazor|32.49|
Elche|ELC|Elche|#ffffff|#05642c|faixa|73|Martínez Valero|33.732|
Espanyol|ESP|Barcelona|#007fc8|#ffffff|listras|75|RCDE Stadium|40|
Levante|LEV|Valência|#a6193c|#1a2f6b|listras|73|Ciutat de València|26.354|
Málaga|MLG|Málaga|#5bb3e6|#ffffff|listras|69|La Rosaleda|30.044|
Osasuna|OSA|Pamplona|#d91a21|#0a346f|mangas|77|El Sadar|23.516|
Racing Santander|RSA|Santander|#ffffff|#0a7a3c|liso|70|El Sardinero|22.222|
Real Betis|BET|Sevilha|#00954c|#ffffff|listras|82|La Cartuja|70|
Real Sociedad|RSO|San Sebastián|#0067b1|#ffffff|listras|82|Anoeta|40|
Sevilla|SEV|Sevilha|#ffffff|#d4021d|mangas|78|Ramón Sánchez-Pizjuán|42.714|
Valencia|VAL|Valência|#ffffff|#111111|liso|78|Mestalla|49.43|
Villarreal|VLR|Vila-real|#ffe667|#005187|liso|83|La Cerámica|23.008|
Atlético de Madrid|ATM|Madri|#cb3524|#ffffff|listras|89|Metropolitano|70.813|
Getafe|GET|Getafe|#005999|#ffffff|liso|75|Coliseum|16.5|
Rayo Vallecano|RAY|Madri|#ffffff|#e53027|banda|76|Vallecas|14.708|
Real Madrid|RMA|Madri|#ffffff|#febe10|liso|95|Santiago Bernabéu|83.186|`) },
    { id: 'ITA1', nat: 'ITA', name: 'Serie A italiana', short: 'Itália', tier: 1, up: 0, down: 0, clubs: C(`
Atalanta|ATA|Bérgamo|#1e71b8|#111111|listras|84|Gewiss Stadium|23.439|
Bologna|BOL|Bolonha|#a21c26|#1a2f48|listras|82|Renato Dall'Ara|36.532|
Cagliari|CAG|Cagliari|#a11d33|#002350|metade|74|Unipol Domus|16.416|
Como|COM|Como|#1c5cab|#ffffff|liso|82|Giuseppe Sinigaglia|13.602|
Fiorentina|FIO|Florença|#552a79|#ffffff|liso|80|Artemio Franchi|43.147|
Frosinone|FRO|Frosinone|#f5d300|#0a4da2|liso|68|Benito Stirpe|16.227|
Genoa|GEN|Gênova|#a6192e|#0a2240|metade|76|Luigi Ferraris|33.205|
Inter de Milão|INM|Milão|#0b63b0|#111111|listras|91|San Siro|75.817|
Juventus|JUT|Turim|#ffffff|#111111|listras|88|Allianz Stadium|41.507|
Lazio|LAZ|Roma|#88bff7|#ffffff|liso|81|Stadio Olimpico|70.634|
Lecce|LEC|Lecce|#ffe500|#dc143c|listras|72|Via del Mare|31.533|
Milan|MIL|Milão|#e0070b|#111111|listras|88|San Siro|75.817|
Monza|MON|Monza|#e4002b|#ffffff|liso|71|U-Power Stadium|17.102|
Roma|ROM|Roma|#8e1f2f|#f0bc42|liso|85|Stadio Olimpico|70.634|
Napoli|NAP|Nápoles|#12a0d7|#ffffff|liso|88|Diego Armando Maradona|54.732|
Parma|PAR|Parma|#ffffff|#111111|faixa|75|Ennio Tardini|27.906|
Sassuolo|SAS|Sassuolo|#00a746|#111111|listras|76|Mapei Stadium|21.584|
Torino|TOR|Turim|#8a1e03|#ffffff|liso|76|Olimpico Grande Torino|27.958|
Udinese|UDI|Údine|#ffffff|#111111|listras|76|Bluenergy Stadium|25.132|
Venezia|VEN|Veneza|#111111|#f07d00|mangas|71|Pier Luigi Penzo|12.048|`) },
    { id: 'ALE1', nat: 'ALE', name: 'Bundesliga', short: 'Alemanha', tier: 1, up: 0, down: 0, clubs: C(`
Augsburg|AUG|Augsburg|#ffffff|#ba3733|liso|76|WWK Arena|30.66|
Union Berlin|UNB|Berlim|#eb1923|#ffffff|liso|76|An der Alten Försterei|22.012|
Werder Bremen|SVW|Bremen|#1d9053|#ffffff|liso|77|Weserstadion|42.1|
Borussia Dortmund|BVB|Dortmund|#ffe300|#111111|liso|87|Signal Iduna Park|81.365|
Elversberg|ELV|Spiesen-Elversberg|#111111|#ffffff|listras|67|Ursapharm-Arena|10|
Eintracht Frankfurt|SGE|Frankfurt|#111111|#e1000f|listras|83|Deutsche Bank Park|60.1|
Freiburg|SCF|Friburgo|#e2001a|#111111|liso|80|Europa-Park Stadion|34.7|
Borussia M'gladbach|BMG|Mönchengladbach|#ffffff|#1d9053|liso|78|Borussia-Park|54.057|
Hamburgo|HSV|Hamburgo|#ffffff|#0a3f86|liso|77|Volksparkstadion|57|
Hoffenheim|TSG|Sinsheim|#1c63b7|#ffffff|liso|80|PreZero Arena|30.15|
Colônia|KOE|Colônia|#ffffff|#ed1c24|liso|76|RheinEnergieStadion|50|
RB Leipzig|RBL|Leipzig|#ffffff|#dd0741|ombro|86|Red Bull Arena|47.8|
Bayer Leverkusen|B04|Leverkusen|#e32221|#111111|metade|87|BayArena|30.21|
Mainz 05|M05|Mainz|#c3141e|#ffffff|liso|77|Mewa Arena|33.305|
Bayern de Munique|FCB|Munique|#dc052d|#ffffff|liso|95|Allianz Arena|75.024|
Paderborn|SCP|Paderborn|#0a4da2|#111111|listras|67|Home Deluxe Arena|15|
Schalke 04|S04|Gelsenkirchen|#0a4fa8|#ffffff|liso|72|Veltins-Arena|62.273|
Stuttgart|VFB|Stuttgart|#ffffff|#e32219|faixa|84|MHPArena|60.449|`) },
    { id: 'POR1', nat: 'POR', name: 'Liga Portugal', short: 'Portugal', tier: 1, up: 0, down: 0, clubs: C(`
Arouca|ARO|Arouca|#f6d400|#1b3f8b|liso|67|Municipal de Arouca|5.6|
Vitória de Guimarães|VSC|Guimarães|#ffffff|#111111|liso|73|D. Afonso Henriques|30.029|
Moreirense|MOR|Moreira de Cónegos|#0b7a3d|#ffffff|xadrez|67|Joaquim de Almeida Freitas|6.15|
Braga|SCB|Braga|#d90e1e|#ffffff|mangas|79|Municipal de Braga|30.286|
Famalicão|FAM|Famalicão|#ffffff|#0b4da2|liso|71|Municipal de Famalicão|5.186|
Porto|FCP|Porto|#0122b4|#ffffff|listras|85|Estádio do Dragão|50.033|
Gil Vicente|GIL|Barcelos|#d60000|#12317d|liso|68|Cidade de Barcelos|12.046|
Rio Ave|RIO|Vila do Conde|#16803c|#ffffff|listras|68|Estádio dos Arcos|5.3|
Alverca|ALV|Alverca do Ribatejo|#c8102e|#1250b0|metade|66|Complexo do FC Alverca|6.932|
Casa Pia|CPI|Lisboa|#111111|#ffffff|liso|66|Municipal de Rio Maior|6|
Estoril Praia|EST|Estoril|#ffe000|#0c3c8c|liso|69|António Coimbra da Mota|5.094|
Académico de Viseu|AVI|Viseu|#111111|#ffffff|liso|62|Estádio do Fontelo|6.912|
Sporting|SPT|Lisboa|#00803c|#ffffff|faixas|87|José Alvalade|52.095|
Benfica|BEN|Lisboa|#e2001a|#ffffff|liso|86|Estádio da Luz|68.1|
Estrela da Amadora|EAM|Amadora|#c8102e|#0a7a3c|listras|66|José Gomes|9.288|
Marítimo|MTM|Funchal|#c8102e|#0a7a3c|listras|65|Estádio do Marítimo|10.6|
Nacional da Madeira|CDN|Funchal|#111111|#ffffff|listras|66|Estádio da Madeira|5.2|
Santa Clara|SCL|Ponta Delgada|#d11f2d|#ffffff|liso|67|São Miguel|12.5|`) },
    { id: 'ARG1', nat: 'ARG', name: 'Liga Profesional Argentina', short: 'Argentina', tier: 1, up: 0, down: 0, clubs: C(`
River Plate|RIV|Buenos Aires|#ffffff|#e2001a|banda|81|Monumental|85.018|Millonario
Boca Juniors|BOC|Buenos Aires|#0c2c6b|#f9c80e|faixa|80|La Bombonera|57.2|Xeneize
Racing|RAC|Avellaneda|#7fc4ea|#ffffff|listras|76|El Cilindro|55.88|La Academia
Independiente|IND|Avellaneda|#d5162a|#ffffff|liso|73|Libertadores de América|43.187|Diablo Rojo
San Lorenzo|SLO|Buenos Aires|#1b2e5c|#b5122b|listras|71|Nuevo Gasómetro|47.964|Ciclón
Estudiantes|EDL|La Plata|#ffffff|#d3121f|listras|74|Jorge Luis Hirschi|32.53|Pincharrata
Vélez Sarsfield|VEL|Buenos Aires|#ffffff|#1e3f9b|ombro|74|José Amalfitani|49.54|Fortín
Lanús|LAN|Lanús|#7c1230|#ffffff|liso|73|La Fortaleza|47.027|Granate
Talleres|TAL|Córdoba|#13294b|#ffffff|listras|73|Mario Alberto Kempes|57|La T
Rosario Central|ROS|Rosario|#0a2f73|#f6cf00|listras|74|Gigante de Arroyito|46.955|Canalla
Newell's Old Boys|NOB|Rosario|#d01022|#111111|metade|69|Marcelo Bielsa|49|Lepra
Huracán|HUR|Buenos Aires|#ffffff|#e3192b|liso|70|Tomás Adolfo Ducó|48.34|Globo
Argentinos Juniors|ARJ|Buenos Aires|#d5162a|#ffffff|liso|72|Diego Armando Maradona|26|Bicho
Belgrano|BEL|Córdoba|#5bbcf0|#111111|liso|70|Gigante de Alberdi|38|Pirata
Defensa y Justicia|DYJ|Florencio Varela|#f4cf0c|#0f7a44|liso|70|Norberto Tomaghello|20|Halcón
Tigre|TIG|Victoria|#12388f|#d5162a|faixa|70|José Dellagiovanna|26.282|Matador
Unión de Santa Fe|UNI|Santa Fe|#d5162a|#ffffff|listras|70|15 de Abril|29|Tatengue
Platense|PLA|Vicente López|#ffffff|#5a2d1a|faixa|69|Ciudad de Vicente López|28.53|Calamar
Independiente Rivadavia|IRI|Mendoza|#12388f|#ffffff|liso|69|Bautista Gargantini|24|Lepra Azul
Gimnasia La Plata|GEL|La Plata|#ffffff|#14306e|faixa|68|El Bosque|30.973|Lobo`) }
  ];
  D.EXTRA = C(`
Peñarol|PEN|Montevidéu|#f7d70a|#111111|listras|73|Campeón del Siglo|40|
Nacional|NAC|Montevidéu|#ffffff|#0a3ea1|liso|72|Gran Parque Central|38|
Olimpia|OLI|Assunção|#ffffff|#111111|faixa|69|Osvaldo Domínguez Dibb|32|
Cerro Porteño|CER|Assunção|#0a2f8a|#c8102e|listras|70|La Nueva Olla|45|
Colo-Colo|CCO|Santiago|#ffffff|#111111|liso|70|Monumental David Arellano|47.347|
Universidad de Chile|UCH|Santiago|#12409a|#ffffff|liso|70|Estadio Nacional|48.665|
Atlético Nacional|ANL|Medellín|#0c8f4a|#ffffff|listras|72|Atanasio Girardot|44.863|
Millonarios|MLL|Bogotá|#1b4fa5|#ffffff|liso|69|El Campín|39.512|
LDU Quito|LDU|Quito|#ffffff|#d5162a|liso|72|Rodrigo Paz Delgado|41.575|
Independiente del Valle|IDV|Quito|#12306e|#111111|listras|72|Banco Guayaquil|12|
Universitario|UDD|Lima|#f4ecd2|#8c1d2f|liso|69|Monumental de Lima|80|
Junior Barranquilla|JNR|Barranquilla|#d5162a|#ffffff|listras|70|Metropolitano Roberto Meléndez|46|`);
  D.EXTRANAT = ['URU', 'URU', 'PAR', 'PAR', 'CHI', 'CHI', 'COL', 'COL', 'EQU', 'EQU', 'PER', 'COL'];
  D.RIVALS = [['FLA', 'FLU'], ['FLA', 'VAS'], ['FLA', 'BOT'], ['BOT', 'FLU'], ['VAS', 'BOT'], ['VAS', 'FLU'], ['PAL', 'COR'], ['PAL', 'SPA'], ['COR', 'SPA'], ['COR', 'SAN'], ['SAN', 'SPA'], ['SAN', 'PAL'], ['CAM', 'CRU'], ['CAM', 'AME'], ['CRU', 'AME'], ['GRE', 'INT'], ['JUV', 'CAX'], ['BAH', 'VIT'], ['CAP', 'CFC'], ['FOR', 'CEA'], ['SPO', 'STA'], ['SPO', 'NAU'], ['STA', 'NAU'], ['GOI', 'VIL'], ['GOI', 'ACG'], ['VIL', 'ACG'], ['AVA', 'FIG'], ['AVA', 'CHA'], ['FIG', 'CRI'], ['CHA', 'CRI'], ['REM', 'PAY'], ['GUA', 'PON'], ['MIR', 'NOV'], ['LON', 'MAR'], ['CRB', 'ASA'], ['BRU', 'BSC'], ['BSP', 'AFE'], ['ANA', 'VIL'], ['ITU', 'RBB'], ['ARS', 'TOT'], ['ARS', 'CHE'], ['CHE', 'TOT'], ['LIV', 'EVE'], ['LIV', 'MUN'], ['MUN', 'MCI'], ['MUN', 'LEE'], ['NEW', 'SUN'], ['BHA', 'CRY'], ['FUL', 'CHE'], ['BRE', 'FUL'], ['AVL', 'COV'], ['RMA', 'BAR'], ['RMA', 'ATM'], ['BAR', 'ESP'], ['SEV', 'BET'], ['ATH', 'RSO'], ['VAL', 'LEV'], ['CEL', 'DEP'], ['VLR', 'VAL'], ['ATH', 'ALA'], ['GET', 'RAY'], ['OSA', 'ATH'], ['INM', 'MIL'], ['INM', 'JUT'], ['JUT', 'TOR'], ['ROM', 'LAZ'], ['NAP', 'ROM'], ['ATA', 'BOL'], ['FIO', 'JUT'], ['PAR', 'BOL'], ['BVB', 'S04'], ['BVB', 'FCB'], ['FCB', 'AUG'], ['KOE', 'BMG'], ['KOE', 'B04'], ['HSV', 'SVW'], ['SGE', 'M05'], ['SCF', 'VFB'], ['TSG', 'VFB'], ['BEN', 'SPT'], ['BEN', 'FCP'], ['SPT', 'FCP'], ['SCB', 'VSC'], ['MTM', 'CDN'], ['MOR', 'VSC'], ['RIV', 'BOC'], ['RAC', 'IND'], ['SLO', 'HUR'], ['ROS', 'NOB'], ['TAL', 'BEL'], ['EDL', 'GEL'], ['LAN', 'TIG'], ['TIG', 'PLA'], ['ARJ', 'PLA'], ['VEL', 'ARJ'], ['PEN', 'NAC'], ['OLI', 'CER'], ['CCO', 'UCH'], ['LDU', 'IDV'], ['ANL', 'MLL']];
  D.NAT = {BRA:['Brasil','#009b3a','#fedf00'],ARG:['Argentina','#74acdf','#ffffff','h:#74acdf,#ffffff,#74acdf'],URU:['Uruguai','#ffffff','#4a8fd3','h:#ffffff,#4a8fd3,#ffffff,#4a8fd3,#ffffff'],PAR:['Paraguai','#d52b1e','#ffffff','h:#d52b1e,#ffffff,#0038a8'],CHI:['Chile','#ffffff','#d52b1e','h:#ffffff,#d52b1e'],COL:['Colômbia','#fcd116','#fcd116','h:#fcd116,#fcd116,#003893,#ce1126'],EQU:['Equador','#ffdd00','#ffdd00','h:#ffdd00,#ffdd00,#034ea2,#ed1c24'],PER:['Peru','#d91023','#ffffff','v:#d91023,#ffffff,#d91023'],BOL:['Bolívia','#d52b1e','#f9e300','h:#d52b1e,#f9e300,#007934'],VEN:['Venezuela','#fcdd09','#00247d','h:#fcdd09,#00247d,#cf142b'],ING:['Inglaterra','#ffffff','#ce1124'],ESP:['Espanha','#c60b1e','#ffc400','h:#c60b1e,#ffc400,#ffc400,#c60b1e'],ITA:['Itália','#009246','#ce2b37'],ALE:['Alemanha','#111111','#ffce00'],POR:['Portugal','#006600','#ff0000'],FRA:['França','#0055a4','#ef4135'],HOL:['Holanda','#ff6a00','#21468b'],JAP:['Japão','#ffffff','#bc002d'],NIG:['Nigéria','#008751','#ffffff','v:#008751,#ffffff,#008751'],SEN:['Senegal','#00853f','#fdef42','v:#00853f,#fdef42,#e31b23'],BEL:['Bélgica','#111111','#fdda24','v:#111111,#fdda24,#ef3340'],CRO:['Croácia','#ff0000','#ffffff','h:#ff0000,#ffffff,#171796'],MAR:['Marrocos','#c1272d','#006233','d:#c1272d,#006233'],DIN:['Dinamarca','#c8102e','#ffffff','c:#c8102e,#ffffff'],SUE:['Suécia','#006aa7','#fecc02','c:#006aa7,#fecc02'],NOR:['Noruega','#ba0c2f','#00205b','c:#ba0c2f,#00205b'],FIN:['Finlândia','#ffffff','#003580','c:#ffffff,#003580'],ISL:['Islândia','#02529c','#dc1e35','c:#02529c,#dc1e35'],SUI:['Suíça','#da291c','#ffffff','d:#da291c,#ffffff'],AUT:['Áustria','#ed2939','#ffffff','h:#ed2939,#ffffff,#ed2939'],CMF:['Costa do Marfim','#f77f00','#ffffff','v:#f77f00,#ffffff,#009e60'],EUA:['Estados Unidos','#b22234','#ffffff','h:#b22234,#ffffff,#b22234,#ffffff,#b22234'],POL:['Polônia','#ffffff','#dc143c','h:#ffffff,#dc143c'],SER:['Sérvia','#c6363c','#0c4076','h:#c6363c,#0c4076,#ffffff'],TUR:['Turquia','#e30a17','#ffffff','d:#e30a17,#ffffff'],ESC:['Escócia','#005eb8','#ffffff','h:#005eb8,#ffffff,#005eb8'],GRE:['Grécia','#0d5eaf','#ffffff','h:#0d5eaf,#ffffff,#0d5eaf,#ffffff,#0d5eaf'],GAN:['Gana','#ce1126','#fcd116','h:#ce1126,#fcd116,#006b3f'],BOS:['Bósnia','#002395','#fecb00','v:#002395,#fecb00,#002395'],GAL:['País de Gales','#ffffff','#00b140','h:#ffffff,#00b140'],IRL:['Irlanda','#169b62','#ffffff','v:#169b62,#ffffff,#ff883e'],COR:['Coreia do Sul','#ffffff','#c60c30','d:#ffffff,#c60c30'],HUN:['Hungria','#cd2a3e','#ffffff','h:#cd2a3e,#ffffff,#436f4d'],AGL:['Argélia','#006233','#ffffff','v:#006233,#ffffff'],UCR:['Ucrânia','#0057b7','#ffd700','h:#0057b7,#ffd700'],CAM:['Camarões','#007a5e','#ce1126','v:#007a5e,#ce1126,#fcd116'],TCH:['Tchéquia','#ffffff','#d7141a','h:#ffffff,#d7141a'],GNB:['Guiné-Bissau','#fcd116','#009e49','h:#fcd116,#009e49'],CAN:['Canadá','#d52b1e','#ffffff','v:#d52b1e,#ffffff,#d52b1e'],ALB:['Albânia','#e41e20','#111111','d:#e41e20,#111111'],GEO:['Geórgia','#ffffff','#ff0000','e:#ffffff,#ff0000'],ANG:['Angola','#cc092f','#111111','h:#cc092f,#111111'],RDC:['RD Congo','#007fff','#f7d618','h:#007fff,#f7d618,#ce1021'],SVK:['Eslováquia','#ffffff','#0b4ea2','h:#ffffff,#0b4ea2,#ee1c25'],ROM:['Romênia','#002b7f','#fcd116','v:#002b7f,#fcd116,#ce1126'],CPV:['Cabo Verde','#003893','#ffffff','h:#003893,#ffffff,#cf2027,#003893'],GUI:['Guiné','#ce1126','#fcd116','v:#ce1126,#fcd116,#009460'],SVN:['Eslovênia','#ffffff','#005da4','h:#ffffff,#005da4,#ed1c24'],BUL:['Bulgária','#ffffff','#00966e','h:#ffffff,#00966e,#d62612'],MLI:['Mali','#14b53a','#fcd116','v:#14b53a,#fcd116,#ce1126'],MEX:['México','#006847','#ffffff','v:#006847,#ffffff,#ce1126'],IRN:['Irlanda do Norte','#ffffff','#c8102e','e:#ffffff,#c8102e'],KOS:['Kosovo','#244aa5','#d0a650','d:#244aa5,#d0a650'],GAM:['Gâmbia','#ce1126','#0c1c8c','h:#ce1126,#0c1c8c,#3a7728'],AUS:['Austrália','#00008b','#ffffff','d:#00008b,#ffffff'],MNE:['Montenegro','#c40308','#d3ae3b','d:#c40308,#d3ae3b'],JAM:['Jamaica','#009b3a','#fed100','h:#009b3a,#fed100,#111111'],CRC:['Costa Rica','#002b7f','#ffffff','h:#002b7f,#ffffff,#ce1126,#ffffff,#002b7f'],EGI:['Egito','#ce1126','#ffffff','h:#ce1126,#ffffff,#111111'],BFA:['Burkina Faso','#ef2b2d','#009e49','h:#ef2b2d,#009e49'],TOG:['Togo','#006a4e','#ffce00','h:#006a4e,#ffce00,#006a4e,#ffce00,#006a4e'],MOC:['Moçambique','#007168','#111111','h:#007168,#111111,#fce100'],HAI:['Haiti','#00209f','#d21034','h:#00209f,#d21034'],MTN:['Mauritânia','#006233','#ffc400','d:#006233,#ffc400'],ISR:['Israel','#ffffff','#0038b8','h:#ffffff,#0038b8,#ffffff,#0038b8,#ffffff'],DOM:['Rep. Dominicana','#002d62','#ffffff','e:#002d62,#ffffff'],IDN:['Indonésia','#ff0000','#ffffff','h:#ff0000,#ffffff'],ZAM:['Zâmbia','#198a00','#ef7d00','d:#198a00,#ef7d00'],SUR:['Suriname','#377e3f','#b40a2d','h:#377e3f,#b40a2d,#377e3f'],TUN:['Tunísia','#e70013','#ffffff','d:#e70013,#ffffff'],PAN:['Panamá','#ffffff','#d21034','h:#ffffff,#d21034'],GAB:['Gabão','#009e60','#fcd116','h:#009e60,#fcd116,#3a75c4'],RUS:['Rússia','#ffffff','#0039a6','h:#ffffff,#0039a6,#d52b1e'],MKD:['Macedônia do Norte','#d20000','#ffe600','d:#d20000,#ffe600'],LTU:['Lituânia','#fdb913','#006a44','h:#fdb913,#006a44,#c1272d'],ARM:['Armênia','#d90012','#0033a0','h:#d90012,#0033a0,#f2a800'],LUX:['Luxemburgo','#ed2939','#ffffff','h:#ed2939,#ffffff,#00a1de'],CHP:['Chipre','#ffffff','#d57800','d:#ffffff,#d57800'],SIR:['Síria','#007a3d','#ffffff','h:#007a3d,#ffffff,#111111'],UZB:['Uzbequistão','#0099b5','#ffffff','h:#0099b5,#ffffff,#1eb53a'],NZL:['Nova Zelândia','#00247d','#cc142b','d:#00247d,#cc142b'],QUE:['Quênia','#111111','#bb0000','h:#111111,#bb0000,#006600'],GLP:['Guadalupe','#d21034','#009639','h:#d21034,#009639'],LET:['Letônia','#9e3039','#ffffff','h:#9e3039,#ffffff,#9e3039'],GEQ:['Guiné Equatorial','#3e9a00','#ffffff','h:#3e9a00,#ffffff,#e32118'],BNI:['Benim','#fcd116','#e8112d','h:#fcd116,#e8112d'],SLE:['Serra Leoa','#1eb53a','#ffffff','h:#1eb53a,#ffffff,#0072c6'],ETN:['Estônia','#0072ce','#111111','h:#0072ce,#111111,#ffffff'],TAI:['Tailândia','#a51931','#ffffff','h:#a51931,#ffffff,#2d2a4a,#ffffff,#a51931'],COM:['Comores','#ffc61e','#ffffff','h:#ffc61e,#ffffff,#ce1126,#3a75c4'],FIL:['Filipinas','#0038a8','#ce1126','h:#0038a8,#ce1126'],MTQ:['Martinica','#006b3f','#111111','h:#006b3f,#111111'],HON:['Honduras','#00bce4','#ffffff','h:#00bce4,#ffffff,#00bce4'],LIB:['Líbano','#ee161f','#ffffff','h:#ee161f,#ffffff,#ee161f'],RSA:['África do Sul','#e03c31','#007749','h:#e03c31,#007749,#001489'],CAF:['Rep. Centro-Africana','#003082','#ffffff','h:#003082,#ffffff,#289728,#ffce00'],PUR:['Porto Rico','#ed0000','#ffffff','h:#ed0000,#ffffff,#ed0000,#ffffff,#ed0000'],CGO:['Congo','#009543','#fbde4a','v:#009543,#fbde4a,#dc241f']};

  /* ---------- nomes ---------- */
  const S = s => s.trim().split(/\s*,\s*/);
  const esL = S('González, Rodríguez, Fernández, López, Martínez, Pérez, Romero, Sosa, Torres, Álvarez, Ruiz, Ramírez, Flores, Benítez, Acosta, Medina, Herrera, Aguirre, Giménez, Gutiérrez, Pereyra, Rojas, Molina, Castro, Ortiz, Silva, Núñez, Luna, Cabrera, Ríos, Morales, Godoy, Moreno, Ferreyra, Domínguez, Carrizo, Peralta, Castillo, Ledesma, Quiroga, Vega, Vera, Muñoz, Ojeda, Ponce, Villalba, Cardozo, Navarro, Coronel, Vázquez, Ramos, Vargas, Cáceres, Arias, Figueroa, Maldonado, Paz, Méndez, Bustos, Valdez, Barrios, Escobar, Ibáñez, Zárate');
  const esF = S('Juan, Lucas, Matías, Nicolás, Franco, Facundo, Gonzalo, Santiago, Agustín, Tomás, Joaquín, Emiliano, Enzo, Thiago, Lautaro, Julián, Maximiliano, Ezequiel, Leandro, Cristian, Diego, Sebastián, Federico, Rodrigo, Ignacio, Bruno, Marcos, Iván, Luciano, Alan, Braian, Gastón, Hernán, Ramiro, Valentín, Exequiel, Nahuel, Germán');
  D.NAMES = {
    BRA: [S('João, Pedro, Lucas, Gabriel, Matheus, Rafael, Bruno, Felipe, Gustavo, Thiago, Diego, Rodrigo, André, Marcos, Vinícius, Caio, Igor, Leandro, Renan, Wesley, Everton, Anderson, Wellington, Danilo, Douglas, Fábio, Henrique, Jean, Luan, Murilo, Nathan, Patrick, Ramon, Samuel, Victor, Yuri, Alan, Breno, Cauã, Davi, Emerson, Fernando, Guilherme, Hugo, Ítalo, Jefferson, Kaique, Léo, Maicon, Natanael, Otávio, Paulo, Rômulo, Sidney, Tales, Washington, Alex, Jadson, Edson, Robson, Cléber, Adriano, Juan, Arthur, Enzo, Nicolas, Ruan, Erick, Marlon, Luiz, Carlos, Ronaldo, Reginaldo, Geovane, Kauê'),
      S('Silva, Santos, Oliveira, Souza, Rodrigues, Ferreira, Alves, Pereira, Lima, Gomes, Costa, Ribeiro, Martins, Carvalho, Almeida, Lopes, Soares, Fernandes, Vieira, Barbosa, Rocha, Dias, Nascimento, Andrade, Moreira, Nunes, Marques, Machado, Mendes, Freitas, Cardoso, Ramos, Gonçalves, Santana, Teixeira, Araújo, Moura, Batista, Correia, Cavalcante, Monteiro, Pinheiro, Campos, Borges, Farias, Barros, Melo, Rezende, Queiroz, Aguiar, Peixoto, Sales, Bezerra, Coutinho, Duarte, Macedo, Pacheco, Brandão, Tavares, Siqueira, Xavier, Toledo, Viana, Guimarães, Dantas, Prado')],
    ARG: [esF, esL.concat(S('Di Pietro, Bianchi, Rossetti, Ferrari, Colombo, Mancuso, Batistini, Palacini'))],
    ESP: [S('Álvaro, Pablo, Sergio, Javier, Carlos, Dani, Iker, Jorge, Raúl, Marcos, Adrián, Rubén, Óscar, Víctor, Aitor, Mikel, Unai, Gerard, Marc, Pau, Pol, Sergi, Jordi, Hugo, Mario, Diego, Alejandro, Ander, Gorka, Borja'), S('García, Martín, Sánchez, Jiménez, Gómez, Hernández, Díaz, Moreno, Alonso, Navarro, Ramos, Gil, Serrano, Blanco, Molina, Ortega, Delgado, Iglesias, Garrido, Cortés, Lozano, Cano, Prieto, Calvo, Gallego, Vidal, Pascual, Herrero, Etxeberria, Zubiaurre, Arrieta, Puig, Ferrer, Soler, Roig, Campos, Nieto, Merino')],
    ING: [S('Jack, Harry, Oliver, George, James, Charlie, Thomas, William, Jacob, Alfie, Ben, Callum, Kyle, Luke, Jordan, Declan, Reece, Mason, Ollie, Conor, Marcus, Tyrone, Aaron, Nathan, Curtis, Ashley, Danny, Lewis, Ryan, Dominic, Trent, Cole'), S('Smith, Jones, Taylor, Brown, Wilson, Evans, Walker, Wright, Robinson, Thompson, White, Hughes, Edwards, Green, Hall, Wood, Harris, Clarke, Jackson, Turner, Hill, Cooper, Ward, Morris, Baker, Carter, Mitchell, Parker, Shaw, Bennett, Foster, Barnes, Knight, Chapman, Marshall, Webb, Dixon, Ellis, Booth, Barker, Holt, Pearce')],
    ITA: [S('Lorenzo, Francesco, Alessandro, Matteo, Andrea, Luca, Marco, Davide, Simone, Federico, Riccardo, Giovanni, Stefano, Nicolò, Giacomo, Daniele, Antonio, Gianluca, Emanuele, Leonardo, Filippo, Tommaso, Samuele, Mattia, Sandro, Pietro'), S('Rossi, Russo, Ferrari, Esposito, Bianchi, Romano, Colombo, Ricci, Marino, Greco, Bruno, Gallo, Conti, De Luca, Mancini, Costa, Giordano, Rizzo, Lombardi, Moretti, Barbieri, Fontana, Santoro, Mariani, Rinaldi, Caruso, Ferrara, Galli, Martini, Leone, Longo, Gentile, Martinelli, Vitale, Serra, Coppola, De Santis, Marchetti, Parisi, Villa, Ferraro, Fabbri, Bianco, Testa')],
    ALE: [S('Lukas, Leon, Jonas, Felix, Maximilian, Niklas, Tim, Julian, Florian, Jan, Tobias, Marcel, Philipp, Kevin, Dennis, Robin, Timo, Joshua, Kai, Nico, Moritz, Sebastian, Marvin, Dominik, Benjamin, Emre, Mert, Serdar'), S('Müller, Schmidt, Schneider, Fischer, Weber, Meyer, Wagner, Becker, Schulz, Hoffmann, Schäfer, Koch, Bauer, Richter, Klein, Wolf, Schröder, Neumann, Schwarz, Zimmermann, Braun, Krüger, Hofmann, Hartmann, Lange, Werner, Krause, Lehmann, Köhler, Herrmann, König, Walter, Mayer, Huber, Kaiser, Fuchs, Peters, Lang, Scholz, Möller, Weiß, Jung, Yilmaz, Demir')],
    POR: [S('João, Rui, Tiago, Diogo, Gonçalo, Bernardo, Rúben, Nuno, Pedro, André, Ricardo, Francisco, Miguel, Duarte, Martim, Rodrigo, Tomás, Fábio, Hélder, Sérgio, Renato, Vítor, Bruno, Afonso, Nélson, Hugo'), S('Silva, Santos, Ferreira, Pereira, Costa, Rodrigues, Martins, Sousa, Fernandes, Gonçalves, Gomes, Lopes, Marques, Alves, Almeida, Ribeiro, Pinto, Carvalho, Teixeira, Moreira, Correia, Mendes, Nunes, Soares, Vieira, Monteiro, Cardoso, Rocha, Coelho, Cruz, Cunha, Pires, Reis, Antunes, Matos, Fonseca, Faria, Leite, Tavares, Varela')],
    FRA: [S('Antoine, Hugo, Théo, Lucas, Moussa, Karim, Adrien, Jules, Mattéo, Youssouf, Ibrahim, Bradley, Corentin, Maxime, Baptiste, Aurélien'), S('Martin, Bernard, Dubois, Moreau, Laurent, Lefebvre, Leroy, Roux, Fournier, Girard, Mercier, Diallo, Traoré, Koné, Camara, Diarra, Fofana, Touré, Sissoko, Benali')],
    NIG: [S('Victor, Samuel, Wilfred, Kelechi, Taiwo, Emeka, Chidi, Musa, Joe, Calvin, Alex, Sunday'), S('Okafor, Adeyemi, Eze, Obi, Balogun, Nwosu, Okonkwo, Onyeka, Bassey, Musa, Etebo')],
    SEN: [S('Idrissa, Cheikh, Pape, Ismaïla, Boulaye, Habib, Moussa, Lamine, Iliman'), S('Diop, Ndiaye, Sarr, Gueye, Diallo, Seck, Faye, Cissé, Sabaly, Niane, Ba')],
    HOL: [S('Daan, Sem, Jurriën, Matthijs, Donny, Teun, Steven, Joey, Xander, Ruben, Bas, Koen'), S('de Vries, Bakker, Visser, Smit, de Boer, Mulder, de Groot, Bos, Vos, Peters, Hendriks, van Leeuwen, Dekker, Kuipers')],
    JAP: [S('Takumi, Daichi, Wataru, Takehiro, Junya, Ao, Hidemasa, Keito, Yuto, Sota'), S('Tanaka, Sato, Suzuki, Ito, Nakamura, Kobayashi, Yoshida, Endo, Ueda, Maeda, Mori')]
  };
  ['URU', 'PAR', 'CHI', 'COL', 'EQU', 'PER'].forEach(n => D.NAMES[n] = [esF, esL]);
  D.NICK = S('Juninho, Dedé, Vitinho, Pelézinho, Fininho, Bolacha, Tchê, Biro, Cafuné, Pipoca, Marreta, Foguinho, Careca, Tuta, Grafitinho, Baiano, Mineiro, Paraíba, Ceará, Gaúcho, Carioca, Maranhão, Pará, Alemão, Ratinho, Pintado, Formiga, Canhoto, Tonhão, Dudu, Nenê, Magrão, Cebola, Tiquinho, Bolão, Feijão, Caju, Buiú, Catatau, Tico, Xodó, Russo, Pitbull, Gambeta, Maestro, Chulapa, Cabelinho, Mococa, Vovô, Queixada, Torresmo, Guerreiro, Capeta, Cascão, Trovão, Mosquito, Beto Bala, Zé Love, Curió, Rapadura, Farofa, Motorzinho, Batata, Sabiá, Tanque, Sururu, Muriçoca, Cazuza, Garnizé');
  D.COACHF = S('Abelardo, Vanderlei, Mano, Renato, Dorival, Rogério, Fernando, Odair, Argel, Geninho, Jair, Enderson, Claudinei, Marquinhos, Gilson, Umberto, Vagner, Roger, Thiago, Hélio, Guto, Sandra, Emília, Tatiele, Rosana, Pia');

  /* ---------- traços ---------- */
  D.TRAITS = {
    decisivo: ['Decisivo', 'Cresce em jogo grande.'], pipoqueiro: ['Pipoqueiro', 'Some em jogo grande.'], vidro: ['Canela de vidro', 'Machuca com facilidade.'], ferro: ['De ferro', 'Quase nunca se machuca.'],
    baladeiro: ['Baladeiro', 'Noite adentro, rendimento afora.'], profissional: ['Exemplo no CT', 'Evolui mais no treino.'], fominha: ['Fominha', 'Chuta de qualquer lugar.'], garcom: ['Garçom', 'Prefere servir a marcar.'],
    cascudo: ['Cascudo', 'Catimba e malandragem.'], esquentado: ['Pavio curto', 'Coleciona cartões.'], lider: ['Voz do vestiário', 'Segura o moral do elenco.'], raiz: ['Cria fiel', 'Dificilmente pede para sair.'],
    mercenario: ['Olho no bolso', 'Pede salário alto.'], cobrador: ['Cobrador', 'Batida de falta com veneno.'], foguete: ['Foguete', 'Arranca e ninguém pega.'], muralha: ['Muralha', 'Ganha quase toda dividida.']
  };

  /* ---------- formação do treinador ----------
     lic: nível da licença (1 a 3). mk: quanto cada mercado valoriza o diploma (0 a 1). Nada aqui mexe na partida. */
  D.EDU = {
    nac_a: { n: 'Nacional: Licença A da CBF', s: 1, lic: 2, t: 'Feita no Brasil, de olho no Brasil. É a referência para os clubes das três séries, mas pouco conhecida lá fora.', mk: { BRA: 1, ARG: .25, POR: .22, ESP: .05, ITA: .05, ALE: .03, ING: .03 } },
    sul_p: { n: 'Sul-americana: Licença Pro da Conmebol', s: 1, lic: 3, t: 'Escola argentina e uruguaia. Abre a Argentina, é respeitada no Brasil e desperta curiosidade na Espanha, na Itália e em Portugal.', mk: { BRA: .7, ARG: 1, POR: .4, ESP: .4, ITA: .35, ALE: .12, ING: .12 } },
    eur_p: { n: 'Internacional: Licença Pro da UEFA', s: 1, lic: 3, t: 'O diploma mais aceito da Europa. No Brasil interessa aos grandes; clubes menores acham que você é caro e vai embora logo.', mk: { BRA: .5, ARG: .35, POR: 1, ESP: .85, ITA: .85, ALE: .8, ING: .8 }, small: .35 },
    exj: { n: 'Ex-jogador, com Licença B', s: 1, lic: 1, t: 'O nome e o vestiário abrem portas no Brasil e na Argentina. Sem licença maior, os clubes grandes hesitam.', mk: { BRA: .9, ARG: .55, POR: .35, ESP: .12, ITA: .12, ALE: .05, ING: .08 } },
    aca: { n: 'Acadêmica: Educação Física e análise de desempenho', s: 1, lic: 2, t: 'Veio da universidade e dos dados. Agrada a projetos modernos na Alemanha, em Portugal e na Inglaterra; parte do Brasil desconfia.', mk: { BRA: .6, ARG: .25, POR: .65, ESP: .35, ITA: .2, ALE: .7, ING: .5 } },
    nac_p: { n: 'Licença Pro da CBF', lic: 3, c: 1, d: 120, req: ['nac_a', 'exj', 'aca'], t: 'O degrau mais alto da formação nacional. Os grandes do país passam a levar você a sério.', mk: { BRA: 1, ARG: .5, POR: .4, ESP: .12, ITA: .12, ALE: .06, ING: .06 } },
    sul_c: { n: 'Licença Pro da Conmebol', lic: 3, c: 1, d: 150, not: 'sul_p', t: 'Curso em Buenos Aires e Montevidéu, com portas abertas na Argentina.', mk: { BRA: .8, ARG: 1, POR: .45, ESP: .4, ITA: .35, ALE: .12, ING: .12 } },
    eur_a: { n: 'Licença A da UEFA', lic: 2, c: 1, d: 180, not: 'eur_p', t: 'Primeiro passo na Europa. Portugal começa a olhar para você.', mk: { BRA: .6, ARG: .35, POR: .8, ESP: .5, ITA: .45, ALE: .4, ING: .35 } },
    eur_c: { n: 'Licença Pro da UEFA', lic: 3, c: 2, d: 270, req: ['eur_a'], t: 'Completa a formação internacional e libera os gigantes europeus.', mk: { BRA: .6, ARG: .4, POR: 1, ESP: .9, ITA: .9, ALE: .85, ING: .85 } },
    idi: { n: 'Idiomas: inglês e espanhol', lic: 0, c: 1, d: 90, t: 'Conversa sem intérprete. Soma pontos em todo mercado fora do Brasil.', mk: {}, plus: .15 },
    ana: { n: 'Análise de desempenho', lic: 0, c: 1, d: 60, not: 'aca', t: 'Linguagem de dados. Clubes da Alemanha, da Inglaterra e de Portugal valorizam.', mk: { ALE: .35, ING: .3, POR: .4 } }
  };
  D.NATN = { BRA: 'Brasil', ARG: 'Argentina', POR: 'Portugal', ESP: 'Espanha', ITA: 'Itália', ALE: 'Alemanha', ING: 'Inglaterra' };
  if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
