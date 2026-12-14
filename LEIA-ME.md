# Fala, Professor!

Jogo de gerenciamento de futebol para navegador. Você assume um clube, monta o elenco e a tática, negocia, treina e comanda partidas em 2D com os 22 jogadores simulados em campo.

## Como jogar

| Jeito | O que fazer | O que funciona |
|---|---|---|
| Sozinho, sem instalar nada | Abra `index.html` | Carreira, amistoso e desafio por código |
| Com amigos na mesma rede | Abra `JOGAR-ONLINE.bat` (precisa do [Node.js](https://nodejs.org) 18 ou mais novo) e passe o endereço "Na mesma rede" que aparece na janela | Tudo, com salas ao vivo |
| Com amigos pela internet | Hospede a pasta em um serviço que rode Node ou Docker (veja abaixo) | Tudo, com salas ao vivo |

Na primeira vez o Windows pode perguntar se o Node pode usar a rede. Para os amigos entrarem, permita em redes privadas.

## O que tem no jogo

- **Conta do técnico:** o jogo abre no cadastro (nome, usuário, e-mail opcional, time do coração e senha). Cada conta tem as próprias carreiras. As contas ficam guardadas no navegador do aparelho; a senha separa os perfis de quem divide o mesmo computador e não vale em outro aparelho.
- **Página inicial:** de um lado o Jogar (continuar, nova carreira, amistoso, online), do outro as Novidades do jogo.
- **Mundo:** 188 clubes reais e cerca de 5.300 jogadores, 9 ligas (Séries A, B e C do Brasil, Inglaterra, Espanha, Itália, Alemanha, Portugal e Argentina), copas nacionais, torneios continentais, Mundial, acesso e rebaixamento.
- **Jogadores:** 30 atributos, posições alternativas, características, moral, ritmo, forma, lesões, suspensões, camisa do clube com nome e número, histórico e álbum de figurinhas.
- **Tática:** 12 formações, posição livre com arrastar e soltar, funções por posição, 8 instruções de time, bola parada, capitão e entrosamento.
- **Dia de jogo:** preleção, clima, melhores momentos ou jogo completo, modo Rodada (sem o 2D, com todos os jogos em lista, placar ao vivo e os acontecimentos ao lado), substituições, prancheta ao vivo (o campo com os onze para arrastar, inverter e trocar funções com a bola rolando), mudança de tática e de esquema, gritos à beira do campo, conversa no intervalo, disputa por pênaltis nos mata-matas, lista de lances importantes, mapa de finalizações, gols esperados, pressão, notas e a aba Leitura, que explica o que está acontecendo em campo e o que mudou depois da sua última mexida.
- **Mercado:** negociação com clube e empresário, luvas, empréstimos, propostas por seus atletas, olheiros e garimpo. As janelas seguem o país de quem compra.
- **Regulamentos:** cada um dos 19 campeonatos tem regra própria de inscrição (lista, jovens, estrangeiros, prazo, troca de clube). Fica em Mercado, aba Inscrições.
- **Clube:** finanças, banco, patrocínio, ingresso, ampliação do estádio, cinco instalações, comissão técnica, base e peneira.
- **História:** jornal, torcida comentando, entrevistas, eventos de vestiário, diretoria, demissão, convites, formação e cursos do treinador, troféus, recordes e prêmios do ano.
- **Online:** salas de 2 a 8 técnicos. Com dois é duelo; com mais gente é liga, todos contra todos, com tabela e conversa. Dá para levar o time da sua carreira. A partida roda no servidor, então ninguém altera o placar pelo navegador.

## Como uma partida é decidida

Nenhum placar é sorteado ou combinado antes. O resultado é a soma dos lances, e cada lance é um duelo entre jogadores.

- **O que entra na conta:** os atributos dos dois envolvidos, cansaço, confiança, ritmo de jogo, entrosamento, adaptação à posição, tática, função e formação. Há sorte em cada chute e dividida, então zebra existe.
- **Durante o jogo:** gol sofrido abala, e determinação e liderança seguram o time. Quem corre mais cansa mais. Com um a menos, todos cobrem mais campo.
- **Suas falas:** preleção, intervalo e gritos mexem com cada jogador conforme a personalidade dele.
- **Sem dificuldade:** o jogo é um só. O seu time e os adversários usam as mesmas regras, sem bônus para ninguém.
- **Outros jogos da rodada:** correm ao mesmo tempo que o seu, jogada a jogada, em um motor mais leve (`js/lance.js`) com as mesmas regras de rendimento.

Para conferir: `node tools/efeitos.js` coloca dois times idênticos em campo, muda uma coisa por vez e mede a diferença.

## Jogadas do 2D

Além de passe, condução, chute e cruzamento, o motor conhece: tabela, virada de jogo, bola enfiada, lançamento, pivô, ultrapassagem do lateral, apoio do centroavante, diagonal do ponta, cruzamento na primeira ou na segunda trave, cruzamento antecipado, bola rolada para trás da linha de fundo, domínio orientado, domínio ruim, toque de primeira, voleio, cobertura, carrinho, antecipação e os nomes dos dribles. Na bola parada há escanteio na primeira trave, na segunda, curto e rolado para a entrada da área, barreira nas faltas e lateral jogado na área. As jogadas ensaiadas se escolhem em Tática, Bola parada. Cada jogada depende dos atributos de quem participa.

## Novidades

As notícias da página inicial ficam em `js/novidades.js`. Na cópia do projeto (não no site publicado) a página inicial mostra "Escrever novidade": o texto aparece na hora nessa cópia e o botão "Baixar novidades.js" gera o arquivo para colocar no lugar do antigo antes de publicar.

## Inscrições e contratações

As regras valem para o seu time e para os rivais e ficam em `js/regras.js`, no bloco `D.REG`. Cada campeonato mostra na tela de onde a regra veio: texto oficial, imprensa ou adaptação do jogo.

- **Brasil:** lista de 30 mais 20 sub-23 e 8 estrangeiros por súmula em 2027, com os cortes já aprovados até 2030. A Série C usa a regra da Série A por adaptação.
- **Inglaterra:** quem vem de fora precisa de 15 pontos para o visto, pela tabela 2026/27. Minutos, nível da liga, torneio continental e posição do clube contam. A convocação para a seleção é aproximada pela força do jogador.
- **Espanha, Itália, Alemanha, Portugal e Argentina:** cotas de extracomunitários, de formados no país e de estrangeiros sob contrato.
- **Fifa:** três registros e dois clubes em campo por ano, e nenhum menor de 18 anos em transferência internacional, salvo a exceção europeia.
- **Estimativas:** a base não traz segundo passaporte nem clube formador. Quem passaria da cota no primeiro dia é tratado como regular, e a cidadania sai com o tempo de residência.
- **Padrão de compra:** cada clube tem um perfil (`X.prof`) e cada liga tem os mercados onde costuma comprar (`D.MKT`). Da América do Sul, a Europa leva jovens; das Séries B e C, só promessa ou quem já sobra. Esses pesos são estimativas do jogo.

## Formação do treinador

Você começa com uma de cinco formações: nacional (CBF), sul-americana (Conmebol), internacional (UEFA), ex-jogador ou acadêmica. Ela não dá bônus em campo. Decide quais mercados conhecem você e, com a sua reputação, quem manda convite quando você fica sem clube. Clubes maiores exigem licença maior. Subir de nível dá pontos de estudo, que pagam cursos ao longo da carreira.

## Dados reais

- **Elencos, técnicos e divisões:** Wikipédia, dezembro de 2026 (texto sob CC BY-SA). As Séries A, B e C já são as de 2027.
- **Valor de mercado, posição, pé e contrato:** Transfermarkt, pelo conjunto aberto [transfermarkt-datasets](https://github.com/dcaribou/transfermarkt-datasets) (CC0), com valores até junho de 2026.
- **Estatísticas reais:** gols (e como saíram), assistências, cartões, minutos e vezes como capitão de 2.863 jogadores, de julho de 2024 a junho de 2026, do mesmo conjunto aberto. Cobre bem a Série A, a Argentina e as ligas europeias (de 61% a 84% dos jogadores), um quinto da Série B e quase nada da Série C. `python tools/estatisticas.py PASTA` refaz a coluna em `js/reais.js`.
- **O que é estimativa:** a força (geral), o potencial e os 30 atributos. Quando há estatísticas, cada taxa por 90 minutos é comparada com a de jogadores da mesma posição e nível e muda a distribuição dos atributos, sem mudar a força. A força sai do valor de mercado corrigido pela idade. Quem não tem valor publicado recebe uma força compatível com o clube.
- **O que é inventado:** os elencos de Anápolis e Gama, parte do Figueirense e de outros elencos curtos, os jogadores sem clube, os da base e os que surgem a cada ano.
- **Diferenças da vida real:** a Série C tem 20 dos 24 clubes e a Argentina 20 dos 30. Todas as ligas correm de janeiro a dezembro.
- **Escudos:** são desenhos próprios nas cores de cada clube, não os oficiais.

Jogo de fã, sem vínculo com clubes, jogadores, ligas ou Transfermarkt. As falas e os acontecimentos da carreira são ficção.

## Hospedar na internet

O servidor não usa nenhuma dependência. O comando é `node server.js` e a porta vem da variável `PORT` (padrão 8080). O `Dockerfile` já está pronto. As salas ficam na memória: se o servidor reiniciar, elas somem. Rode uma única instância.

A versão sem servidor (carreira, amistoso e desafio por código) fica em `site/index.html`, gerada por `node build.js`, e o GitHub a publica sozinho a cada envio: https://almend3616.github.io/fala-professor/

## Estrutura

- `js/engine.js` motor da partida, usado no navegador e no servidor
- `js/lance.js` motor dos jogos que você não assiste
- `js/game.js` carreira, calendário, mercado e finanças
- `js/regras.js` janelas, regulamentos, inscrições, visto e padrão de contratação
- `js/story.js` imprensa, eventos e narração
- `js/editor.js` editor de jogadores, com as edições guardadas por conta
- `js/reais.js` elencos reais, um jogador por linha, pode editar à mão
- `js/data.js`, `js/gen.js`, `js/art.js` clubes, geração de jogadores e desenhos
- `js/pitch.js` campo em canvas e som
- `js/app.js`, `js/views.js`, `js/matchui.js`, `js/online.js` telas
- `js/conta.js` conta do técnico e página inicial; `js/novidades.js` textos das novidades
- `server.js` arquivos e salas online
- `build.js` gera `dist/index.html`, a versão de um arquivo só, e `site/index.html`, a do GitHub Pages
- `tools/` testes e calibragem do motor: `bateria.js` (regras da carreira), `mercado.js` (quem compra de quem em N temporadas), `efeitos.js` (peso de cada fator), `estilos.js` (compara os estilos de jogo entre times iguais), `aplicar-contratos.js` (passa a lista contratos.csv para js/reais.js), `calibra.js` (médias de uma temporada), `ataque-online.js` (servidor) e `macaco.js` (cliques ao acaso na tela)
