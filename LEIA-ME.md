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

- **Mundo:** 188 clubes reais e cerca de 5.300 jogadores, 9 ligas (Séries A, B e C do Brasil, Inglaterra, Espanha, Itália, Alemanha, Portugal e Argentina), copas nacionais, torneios continentais, Mundial, acesso e rebaixamento.
- **Jogadores:** 30 atributos, posições alternativas, características, moral, ritmo, forma, lesões, suspensões, camisa do clube com nome e número, histórico e álbum de figurinhas.
- **Tática:** 12 formações, posição livre com arrastar e soltar, funções por posição, 8 instruções de time, bola parada, capitão e entrosamento.
- **Dia de jogo:** preleção, clima, melhores momentos ou jogo completo, substituições, mudança de tática e de esquema, gritos à beira do campo, conversa no intervalo, disputa por pênaltis nos mata-matas, narração escrita e falada, mapa de finalizações, gols esperados, pressão, notas e a aba Leitura, que explica o que está acontecendo em campo e o que mudou depois da sua última mexida.
- **Mercado:** negociação com clube e empresário, luvas, empréstimos, propostas por seus atletas, olheiros e garimpo.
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

## Formação do treinador

Você começa com uma de cinco formações: nacional (CBF), sul-americana (Conmebol), internacional (UEFA), ex-jogador ou acadêmica. Ela não dá bônus em campo. Decide quais mercados conhecem você e, com a sua reputação, quem manda convite quando você fica sem clube. Clubes maiores exigem licença maior. Subir de nível dá pontos de estudo, que pagam cursos ao longo da carreira.

## Dados reais

- **Elencos, técnicos e divisões:** Wikipédia, dezembro de 2026 (texto sob CC BY-SA). As Séries A, B e C já são as de 2027.
- **Valor de mercado, posição, pé e contrato:** Transfermarkt, pelo conjunto aberto [transfermarkt-datasets](https://github.com/dcaribou/transfermarkt-datasets) (CC0), com valores até junho de 2026.
- **O que é estimativa:** a força (geral), o potencial e os 30 atributos. A força sai do valor de mercado corrigido pela idade. Quem não tem valor publicado recebe uma força compatível com o clube.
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
- `js/story.js` imprensa, eventos e narração
- `js/reais.js` elencos reais, um jogador por linha, pode editar à mão
- `js/data.js`, `js/gen.js`, `js/art.js` clubes, geração de jogadores e desenhos
- `js/pitch.js` campo em canvas e som
- `js/app.js`, `js/views.js`, `js/matchui.js`, `js/online.js` telas
- `server.js` arquivos e salas online
- `build.js` gera `dist/index.html`, a versão de um arquivo só, e `site/index.html`, a do GitHub Pages
- `tools/` testes e calibragem do motor: `bateria.js` (regras da carreira), `efeitos.js` (peso de cada fator), `calibra.js` (médias de uma temporada), `ataque-online.js` (servidor) e `macaco.js` (cliques ao acaso na tela)
