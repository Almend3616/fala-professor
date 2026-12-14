/* Elencos reais. Cada linha de jogador: apelido~nome completo~país~posição~outras posições~nascimento~altura~pé~força~potencial~camisa~fim do contrato~estatísticas reais~dono do emprestado
   Fontes: valores de mercado do Transfermarkt (conjunto aberto dcaribou/transfermarkt-datasets, CC0, junho de 2026) e elencos da Wikipédia (CC BY-SA, dezembro de 2026).
   Estatísticas reais (julho de 2024 a junho de 2026, todas as competições da base): gravadas por tools/estatisticas.py, na ordem minutos,jogos,gols,
   de pênalti,de cabeça,de fora da área,de falta,em contra-ataque,assistências,de cruzamento,de bola parada,amarelos,vermelhos,vezes capitão.
   Fim do contrato e empréstimos: Transfermarkt, consultado em 13 de dezembro de 2026 (gravados por tools/aplicar-contratos.js).
   Dono do emprestado: sigla do clube ou, com = na frente, o nome de um clube que não existe no jogo.
   A força é uma estimativa deste jogo. Pode editar à mão. */
(function (root) {
  const D = root.FP.D, R = D.REAL = {};
  const T = (ab, rep, coach, s) => { R[ab] = { rep, coach, p: s.trim().split('\n').filter(Boolean).map(l => { const a = l.split('~'); return { nm: a[0], full: a[1] || a[0], nat: a[2], pos: a[3], alt: a[4] ? a[4].split(',') : [], b: a[5].split('-').map(Number), h: +a[6] || 0, foot: a[7], o: +a[8], pa: +a[9], n: +a[10] || 0, end: +a[11] || 0, st: a[12] ? a[12].split(',').map(Number) : 0, ow: a[13] || '' }; }) }; };
T('CAP', 73, 'Odair Hellmann', `
Kevin Viveros~Kevin Stiven Viveros Rodallega~COL~ATA~PD~2000-4-26~180~D~76~77~9~2028~1520,17,11,2,0,0,0,0,1,0,0,3
Lucas Esquivel~Lucas Ángel Esquivel~ARG~LE~~2001-10-14~183~E~74~74~37~2029~1121,14,1,0,0,0,1,0,3,2,0,1,1
Gilberto Moraes~Gilberto Moraes Júnior~BRA~LD~~1993-3-7~181~D~73~73~12~2027~2271,30,1,0,1,0,0,0,1,0,0,6
Gastón Benavídez~Gastón Américo Benavídez~ARG~LD~~1995-10-23~175~D~73~74~29~2028~1696,20,2,0,0,0,0,1,6,3,0,4
Bruno Zapelli~~ARG~MEI~~2002-5-16~181~D~72~73~10~2028~684,15,0,0,0,0,0,0,1,0,0,4,1
Juan Portilla~Juan Camilo Portilla Orozco~COL~MC~~1998-9-12~183~D~72~73~27~2028~1016,19,0,0,0,0,0,0,0,0,0,6
Kerwin Vargas~Kerwin Andrés Calderón Vargas~COL~PD~~2002-1-2~180~D~70~71~18~2030~2026,38,8,0,0,0,0,0,7,2,0,4
Dudu Kogitzki~Eduardo Kogitzki Anastacio~BRA~MEI~~2006-1-1~177~E~70~75~53~2029~632,13,1,0,0,0,0,0,1
Santos~Aderbar Melo dos Santos Neto~BRA~GOL~~1990-3-17~188~D~69~70~23~2027~1620,18,0,0,0,0,0,0,0,0,0,2,0,18~FOR
Mycael~Mycael Pontes Moreira~BRA~GOL~~2004-3-12~191~E~68~70~1~2028
Jadson~Jadson Alves dos Santos~BRA~MC~VOL~1993-8-30~171~D~68~69~16~2027~3547,47,0,0,0,0,0,0,3,0,0,13,0,17
Jorge Rivaldo~Jorge Luis Rivaldo Pinto~COL~ATA~~2003-9-28~189~D~67~67~19~2030~453,11,5,0,2,0,0,0,1,0,0,3
Carlos Terán~Carlos Terán Díaz~COL~ZAG~~2000-9-24~188~D~67~68~22~2026~1142,18,1,0,1,0,0,0,0,0,0,2
Juan Felipe Aguirre~Juan Felipe Aguirre Tabares~COL~ZAG~~1996-8-29~186~D~67~67~33~2027~1161,14,1,0,1,0,0,0,0,0,0,1
Léo Pelé~Leonardo Pinheiro Conceição~BRA~ZAG~~1996-3-6~183~E~66~66~3~2028
Léo Derik~Leonardo Derik Dias Gonçalves~BRA~LE~~2005-7-24~166~E~66~71~6~2029~503,10
Stiven Mendoza~John Stiven Mendoza Valencia~COL~PE~PD~1992-6-27~171~E~66~67~7~2027~2185,26,7,0,1,0,0,1,1,1,0,2
Arthur Dias~Arthur dos Santos Barbosa Dias~BRA~ZAG~~2007-4-10~187~E~65~73~4~2028~1494,17,0,0,0,0,0,0,0,0,0,5
Gilberto dos Santos~Gilberto Junior Leite dos Santos~BRA~LD~~2005-3-27~165~D~65~71~2~2027~~PAL
Dantas~João Vitor Silva Dantas de Oliveira~BRA~ZAG~VOL~2004-7-25~189~D~65~71~25~2027~~NOV
Renan Peixoto~Renan Peixoto Nepomuceno~BRA~ATA~PE~2000-2-21~185~D~65~67~70~2028
João Cruz~João Victor Machado Cruz~BRA~MC~MEI~2006-5-12~170~D~64~73~8~2028
Claudinho~Claudio Henrique de Jesus Passos~BRA~LE~~2005-10-27~~~64~72~26~
Matheus Soares~~BRA~GOL~~2005-1-10~190~E~63~71~42~2029
Felipinho~Antonio Feliphe Costa Silva~BRA~MC~VOL~2001-10-18~183~E~63~63~5~2027
Luiz Gustavo~Luiz Gustavo Dias~BRA~VOL~~1987-7-23~186~E~62~62~14~2026~1781,25,3,0,2,0,0,0,0,0,0,3
Riquelme~Diogo Riquelme Rivas do Nascimento~BRA~MC~~2005-4-23~181~~62~69~63~2028
Alejandro García~Alejandro García Castillo~COL~MC~VOL~2001-2-28~180~D~61~61~17~2028
Leozinho~Leonardo Caetano Silva~BRA~PD~PE~1998-12-5~173~E~61~63~21~2028
Felipe Chiqueti~Felipe Chiqueti Bandeira~BRA~ZAG~~2005-2-9~176~E~61~68~47~`);
T('CAM', 78, 'Eduardo Domínguez', `
Renan Lodi~Renan Augusto Lodi dos Santos~BRA~LE~~1998-4-8~173~E~77~78~6~2030~3901,46,3,0,0,0,0,0,9,4,0,7,1
Fred~Frederico Rodrigues de Paula Santos~BRA~MC~VOL~1993-3-5~169~D~77~77~7~2029~5663,83,9,0,0,2,0,3,10,0,0,21,0,3
Mateo Cassierra~Zander Mateo Cassierra Cabezas~COL~ATA~PD~1997-4-13~186~D~76~77~9~2029~3827,69,21,3,4,0,0,0,8,0,0,1
Gustavo Scarpa~Gustavo Henrique Furtado Scarpa~BRA~MEI~PE~1994-1-5~177~E~75~76~10~2027~2624,46,3,0,0,0,1,0,3,2,0,3
Alexsander~Alexsander Cristhian Gomes da Costa~BRA~VOL~MC~2003-10-8~178~E~73~75~5~2029~1432,28,1,0,0,0,0,0,1,0,0,4
Everson~Everson Felipe Marques Pires~BRA~GOL~~1990-7-22~193~D~73~74~22~2027~4860,54,0,0,0,0,0,0,1,0,0,8,0,6
Tomás Cuello~Tomás Esteban Cuello~ARG~PE~PD~2000-3-5~176~D~73~74~28~2028~2420,33,3,0,1,0,0,0,2,0,0,4,1
Victor Hugo~Victor Hugo Gomes Silva~BRA~MC~VOL~2004-5-11~182~E~73~76~30~2030~2636,54,5,0,0,0,0,1,1,0,0,1
Natanael~Natanael Moreira Milouski~BRA~LD~~2002-1-5~172~D~72~72~2~2028~3020,45,1,0,0,0,0,0,1,0,0,2,1
Lyanco~Lyanco Evangelista Silveira Neves Vojnovic~BRA~ZAG~~1997-2-1~187~D~72~72~13~2029~1867,24,0,0,0,0,0,0,0,0,0,11,3,6
Kevin Castaño~Kevin Duván Castaño Gil~COL~VOL~~2000-9-29~177~D~72~73~15~2027~1327,34,1,0,0,0,0,0,4,0,0,8,1~RIV
Alan Franco~Alan Steven Franco Palma~EQU~MC~MEI~1998-8-21~175~D~72~73~21~2027~4323,50,1,0,0,0,0,1,1,0,0,8
Ruan Tressoldi~Ruan Tressoldi Netto~BRA~ZAG~~1999-6-7~187~D~71~72~4~2030~2500,31,2,0,2,0,0,0,0,0,0,11
Léo Duarte~Leonardo Campos Duarte da Silva~BRA~ZAG~~1996-7-17~183~D~70~71~3~2030~6079,71,2,0,1,0,0,0,2,0,0,6,0,21
Thiago Borbas~Thiago Nicolás Borbas Silva~URU~ATA~PE~2002-4-7~181~D~70~71~18~2027~739,31,1,0,0,0,0,0,1,0,0,5~RBB
Ángelo Preciado~Ángelo Smit Preciado Quiñónez~EQU~LD~~1998-2-18~174~D~70~71~23~2029~3056,47,1,0,0,0,0,0,7,2,0,11
Alan Minda~Alan Steve Minda García~EQU~PD~PE~2003-5-14~171~D~69~71~27~2030~3215,65,8,0,0,0,0,0,8,3,0,1
Maycon~Maycon de Andrade Barberan~BRA~MC~~1997-7-15~171~E~68~68~8~2028~2349,35,5,3,0,0,0,0,0,0,0,4,0,14
Igor Gomes~Igor Silveira Gomes~BRA~MEI~~1999-3-17~183~D~68~69~17~2026~2056,39,5,0,1,0,1,0,2,1,0,4,1,1
Tomás Pérez~~ARG~VOL~~2005-8-26~182~D~68~73~25~2027~777,18,0,0,0,0,0,0,0,0,0,4~FCP
Dudu~Eduardo Pereira Rodrigues~BRA~PE~MEI~1992-1-7~166~D~68~69~92~2027~1576,35,6,0,0,0,0,0,2,1,0,1
Reinier~Reinier Jesus Carvalho~BRA~MEI~~2002-1-19~185~D~67~68~19~2029~1038,28,1,0,0,0,0,1,1,0,0,4
Vitor Hugo~Vitor Hugo Franchescoli de Souza~BRA~ZAG~~1991-5-20~187~E~66~67~14~2028~2113,29,4,0,3,0,0,0,0,0,0,4,1
Bernard~Bernard Anício Caldeira Duarte~BRA~PE~MEI~1992-9-8~164~D~66~67~11~2027~1949,45,2,0,0,0,0,0,3,0,2,4
Robert~~BRA~GOL~~2005-2-3~191~D~62~68~31~2029
Mamady Cissé~~GUI~MC~~2007-1-1~184~D~60~67~39~2030
Pedro Cobra~~BRA~GOL~~2006-5-15~193~D~59~65~46~2030
Índio~~BRA~MC~~2008-4-3~180~D~57~69~38~2030
Vitão~Vitor Fernandes Chaves Teixeira~BRA~ZAG~~2008-3-4~194~D~57~69~40~2028
Kauã Pascini~Kauã Pascini Resende~BRA~LE~~2008-3-5~172~E~53~66~36~2030`);
T('BAH', 76, 'Rogério Ceni', `
Jean Lucas~Jean Lucas de Souza Oliveira~BRA~MC~VOL~1998-6-22~181~D~78~78~6~2028~3884,49,5,0,0,0,0,0,3,0,0,5,2,5
Luciano Juba~Luciano Batista da Silva Júnior~BRA~LE~PE~1999-8-29~176~E~78~79~46~2029~4200,50,13,2,0,0,1,0,5,2,0,5,0,4
Erick Pulga~Erick da Costa Farias~BRA~PE~ATA~2000-10-2~169~D~77~77~16~2029~2875,41,3,0,3,0,0,0,4,2,0,6
Caio Alexandre~Caio Alexandre Souza e Silva~BRA~VOL~MC~1999-2-24~174~D~74~75~8~2028~1818,32,0,0,0,0,0,0,1,0,0,5,0,3
Rodrigo Nestor~Rodrigo Nestor Bertalia~BRA~MC~VOL~2000-8-9~175~E~74~75~11~2030~1240,32,5,0,0,0,1,0,0,0,0,8
Guido Herrera~Guido Gabriel Herrera~ARG~GOL~~1992-2-29~187~E~74~74~17~2027~1890,21,0,0,0,0,0,0,0,0,0,3,0,21
Nicolás Acevedo~Nicolás Brian Acevedo Tabárez~URU~VOL~MC~1999-4-14~173~D~73~74~5~2031~2990,47,0,0,0,0,0,0,1,0,0,12
Kike Olivera~Cristian Gonzalo Olivera Ibarra~URU~PD~~2002-4-17~170~D~72~73~99~2027~2389,41,3,0,0,0,0,0,1,0,0,4~GRE
Erick~Erick Luis Conrado Carvalho~BRA~VOL~~1997-11-14~178~D~72~72~14~2029~1517,30,3,0,1,0,0,0,0,0,0,7
Ronaldo~Ronaldo de Oliveira Straza~BRA~GOL~~1996-8-22~194~D~71~71~1~2029~3124,36,0,0,0,0,0,0,1,0,0,3
Alejo Véliz~~ARG~ATA~~2003-9-19~186~D~71~72~9~2031~2313,43,8,0,1,0,0,1,0,0,0,4
Éverton Ribeiro~Éverton Augusto de Barros Ribeiro~BRA~MEI~PD~1989-4-10~171~E~71~72~10~2026~2897,44,2,1,0,0,0,0,8,1,2,5,1,36
Willian José~Willian José da Silva~BRA~ATA~~1991-11-23~189~D~71~72~12~2026~3416,62,15,4,3,0,1,1,7,0,1,4,0,4
Kanu~Victor Hugo Soares dos Santos~BRA~ZAG~~1997-3-7~186~D~70~71~4~2027~753,10,0,0,0,0,0,0,0,0,0,2,1,1
Michel Araújo~Michel Daryl Araújo Villar~URU~PD~MEI~1996-9-28~178~E~70~70~15~2028~1078,36,4,0,0,0,0,0,1,0,0,4,1
Ruan Pablo~Ruan Pablo Barbosa Sousa~BRA~PE~ATA~2008-7-23~183~D~70~80~77~2030
David Duarte~David de Duarte Macedo~BRA~ZAG~~1995-1-24~192~D~68~69~33~2027~3197,36,3,0,2,0,0,0,1,0,0,6
Ademir~Ademir da Silva Santos Júnior~BRA~PD~~1995-2-16~172~E~67~68~7~2026~2557,47,2,0,0,0,0,2,7,1,1,9
Mateo Sanabria~~ARG~PE~PD~2004-3-31~178~D~66~69~23~2030~885,22,3,0,0,0,0,0,0,0,0,3,1
Léo Vieira~Leonardo da Silva Vieira~BRA~GOL~~1990-9-22~193~D~70~70~22~2026~1395,16
Román Gómez~Román Agustín Gómez~ARG~LD~~2004-7-14~181~D~64~68~31~2030
Everaldo~Everaldo Stum~BRA~ATA~~1991-7-5~181~D~64~65~27~2027~2163,49,6,0,4,0,0,0,0,0,0,4~FLU
Marco Moreno~Marco Moreno Ojeda~ESP~ZAG~~2001-7-31~191~D~61~61~3~2031
Marcos Victor~Marcos Victor Ferreira da Silva~BRA~ZAG~~2001-12-26~184~D~58~59~44~2029~1345,16,0,0,0,0,0,0,1,1
Lautaro López~~ARG~VOL~~2005-3-30~185~~58~63~18~2027~~=Montevideo City Torque
Luiz Gustavo~Luiz Gustavo Marinho Ribeiro dos Santos~BRA~ZAG~~2006-4-12~188~E~57~65~43~2030
Zé Guilherme~José Guilherme de Lima Costa~BRA~LE~~2005-3-16~181~E~56~62~66~2029
David Martins~David Martins Almeida de Lira~BRA~MEI~~2007-9-15~~E~52~60~63~
Kauê Furquim~Kauê Junior Furquim da Silva~BRA~PD~~2009-2-27~173~E~47~58~57~2028`);
T('CFC', 71, '', `
Pedro Morisco~Pedro Luccas Morisco da Silva~BRA~GOL~~2004-1-10~191~D~73~75~1~2027
Lucas Ronier~Lucas Ronier Vieira Pires~BRA~PD~PE~2004-11-26~163~E~72~76~11~2027~1220,15,1,0,1,0,0,0,2,0,0,3
Breno Lopes~Breno Henrique Vasconcelos Lopes~BRA~PE~ATA~1996-1-24~178~D~74~74~77~2029~3280,47,14,0,0,0,0,5,4,1,1,8
Nicolás Fonseca~~URU~VOL~~1998-10-19~181~D~69~70~5~2027~1636,27,0,0,0,0,0,0,0,0,0,8~=Club León
Fabricio Bustos~Fabricio Tomás Bustos Sein~ARG~LD~~1996-4-28~167~D~69~69~14~2026
Pedro Rocha~Pedro Rocha Neves~BRA~ATA~PE~1994-10-1~178~D~69~70~32~2027~1427,18,4,0,1,0,0,1,1,0,0,1,1
Jacy Maranhão~Jacy Maranhão Oliveira~BRA~ZAG~VOL~1997-7-11~192~D~69~69~55~2028~1104,15,1,0,1,0,0,0,0,0,0,2,1
Joaquín Lavega~Joaquín Lavega Colzada~URU~PE~PD~2005-2-3~172~E~69~75~7~2027~906,19,5,0,0,0,0,0,1,0,0,3~FLU
Sebastián Gómez~Sebastián Gómez Londoño~COL~MC~~1996-6-3~178~E~68~69~19~2028~1203,15,0,0,0,0,0,0,0,0,0,3,0,15
Felipe Jonatan~Felipe Jonatan Rocha Andrade~BRA~LE~~1998-2-15~176~E~67~67~6~2027~981,18,0,0,0,0,0,0,1
Josué Pesqueira~Josué Filipe Soares Pesqueira~POR~MEI~~1990-9-17~174~E~65~66~10~2026~1274,17,1,1,0,0,0,0,7,2,1,2,1
Pedro Rangel~Pedro Felipe de Faria Rangel~BRA~GOL~~2000-6-29~192~D~69~69~22~2028~1294,15,0,0,0,0,0,0,0,0,0,1
Tiago Cóser~~BRA~ZAG~~2004-1-16~187~D~64~66~23~2027~909,15,1,0,0,0,0,0,0,0,0,1,1
Keno~Marcos da Silva França~BRA~PE~~1989-9-10~179~D~64~65~20~2027~670,25,2,0,2,0,0,0,2,0,0,2~FLU
Tinga~Guilherme de Jesus da Silva~BRA~LD~~1993-9-1~179~D~63~64~2~2026~1613,22,1,0,1,0,0,0,2,1,0,1,0,8
Keiller~Keiller da Silva Nunes~BRA~GOL~~1996-10-29~193~D~63~64~13~2027~~INT
Alejandro Ararat~~COL~MC~~2002-6-6~~~63~63~15~2027
Richard~Richard Candido Coelho~BRA~VOL~~1994-2-18~191~D~63~64~25~2026~2920,39,1,0,0,0,0,0,3,0,0,12
Renato Marques~Renato Marques de Oliveira Junior~BRA~ATA~PD~2003-12-9~180~D~63~65~78~2027~~MIR
Fabinho~Fabio Augusto Luciano da Silva~BRA~PD~ATA~1999-11-18~180~E~63~64~28~2027
Vini Paulista~Vinicius Romualdo dos Santos~BRA~VOL~~2001-3-22~180~D~63~64~36~2027~700,18,0,0,0,0,0,0,0,0,0,2
Brian Ocampo~Brian Alexis Ocampo Ferreira~URU~PE~~1999-6-25~172~D~62~64~17~2029
Bruno Melo~Bruno Ferreira Melo~BRA~LE~~1992-10-26~183~E~61~62~26~2026~1287,16,1,0,1,0,0,0,1,0,0,1,1
Rodrigo Gelado~Rodrigo Silva Nascimento~BRA~LE~~2003-9-28~182~~60~62~66~2027
Rodrigo Rodrigues~Rodrigo Rodrigues Silva~BRA~ATA~~1996-6-18~189~D~60~61~99~2027
Gustavo Silva~Gustavo Silva de Oliveira~BRA~MEI~~2002-9-11~178~D~59~59~39~2028
Maicon~Maicon Pereira Roque~BRA~ZAG~~1988-9-14~190~D~58~59~3~2026~1023,13,0,0,0,0,0,0,0,0,0,0,1,3
Rodrigo Moledo~Rodrigo Modesto da Silva Moledo~BRA~ZAG~~1987-10-27~188~D~58~58~4~2026
Thiago Santos~Thiago dos Santos~BRA~ZAG~VOL~1989-9-5~181~D~58~59~21~2026~799,25,0,0,0,0,0,0,0,0,0,6
Paulo Roberto~Paulo Roberto da Silva Souza~BRA~ATA~~2005-5-20~185~~57~62~18~2027`);
T('CRU', 79, 'Artur Jorge', `
Kaio Jorge~Kaio Jorge Pinto Ramos~BRA~ATA~~2002-1-24~182~D~82~82~19~2030~3529,45,25,4,3,0,0,5,8,0,0,4,1
Gerson~Gerson Santos da Silva~BRA~MC~~1997-5-20~184~E~80~81~8~2030~3221,44,3,0,0,1,0,0,3,0,0,5,1,12
Matheus Pereira~Matheus Fellipe Costa Pereira~BRA~MEI~PD~1996-5-5~175~E~82~82~10~2028~4217,50,10,0,0,0,2,2,9,2,1,15,0,3
Fabrício Bruno~Fabrício Bruno Soares de Faria~BRA~ZAG~~1996-2-12~192~D~79~80~15~2030~4474,50,3,0,3,0,0,0,0,0,0,14,1
Luis Sinisterra~Luis Fernando Sinisterra Lucumí~COL~PE~~1999-6-17~172~D~77~77~17~2028~883,34,4,0,2,0,0,0,2,1
Luciano Rodríguez~Luciano Rodríguez Rosales~URU~ATA~PE~2003-7-16~179~D~76~78~97~2027~3126,48,8,0,1,0,0,1,1,0,0,1,1~=NEOM SC
Jonathan Jesus~Jonathan de Jesus Alves~BRA~ZAG~~2004-5-27~187~D~74~79~34~2029~1598,23,0,0,0,0,0,0,1,0,0,1,1
Gabriel Pec~Gabriel Fortes Chaves~BRA~PD~MEI~2001-2-11~174~E~74~74~77~2031~3174,37,12,1,0,0,0,0,8,1,0,12,1
Keny Arroyo~Keny Alexander Arroyo Alvarado~EQU~PD~PE~2006-2-14~176~E~74~81~99~2029~1836,41,5,0,0,0,0,2,3,0,0,8,1
Wanderson~Wanderson Maciel Sousa Campos~BEL~PE~PD~1994-10-7~176~D~73~74~94~2027~2182,41,1,0,0,0,0,1,2,0,1,2
Matheus Henrique~Matheus Henrique de Souza~BRA~MC~~1997-12-19~173~D~72~72~7~2029~1479,34,0,0,0,0,0,0,0,0,0,4
William~William de Asevedo Furtado~BRA~LD~~1995-4-3~171~D~72~72~12~2027~2819,38,0,0,0,0,0,0,6,3,1,5,2,1
Gabriel Rojas~Gabriel Hernán Rojas~ARG~LE~~1997-6-22~178~E~72~73~27~2029~1800,20,1,0,0,0,0,0,3,2,1,2
Lucas Romero~Lucas Daniel Romero~ARG~VOL~~1994-4-18~169~D~72~72~29~2027~3671,45,2,0,0,0,0,0,6,0,0,15,0,13
Matías Viña~Matías Nicolás Viña Susperreguy~URU~LE~~1997-11-9~175~E~71~72~6~2027~917,21,0,0,0,0,0,0,0,0,0,7,1~FLA
Marcelo Eráclito~~BRA~GOL~~2001-7-15~~~70~70~24~
Lucas Villalba~Lucas Hernán Villalba~ARG~ZAG~LE~1994-8-19~181~E~70~71~25~2026~3517,41,1,0,0,0,0,0,0,0,0,11
Léo Aragão~Leonardo de Aragão Carvalho~BRA~GOL~~2002-4-19~192~D~70~71~41~2027
João Marcelo~João Marcelo Messias Ferreira~BRA~ZAG~~2000-6-13~189~D~69~70~43~2028~518,9,0,0,0,0,0,0,0,0,0,0,0,1
Wesley~Wesley Gassova Ribeiro Teixeira~BRA~PE~PD~2005-3-5~180~D~69~74~20~2027~883,24,1,0,0,0,0,0,2,0,0,2~=Al-Nassr FC
Néiser Villarreal~Néiser David Villarreal Quiñones~COL~ATA~PE~2005-4-24~186~D~69~75~22~2030~542,11,3,0,0,0,0,0,1
Marquinhos~Marcus Vinicius Oliveira Alencar~BRA~PD~~2003-4-7~175~E~68~69~11~2028
Kaique Kenji~Kaique Kenji Takamura Correa~BRA~PE~~2006-1-30~179~D~67~75~70~2028
Cássio~Cássio Roberto Ramos~BRA~GOL~~1987-6-6~195~E~66~67~1~2027~3509,40,0,0,0,0,0,0,0,0,0,5
João Costa~João Gabriel e Costa Cesco~POR~PD~PE~2005-3-28~178~E~66~73~67~2027~2701,42,4,0,0,0,0,0,4,2,0,10~=Al-Ettifaq FC
Chico da Costa~Francisco da Costa Aragão~BRA~ATA~~1995-5-5~185~D~66~66~~2027~1378,27,6,0,0,0,0,0,1,0,0,2
Bruno Rodrigues~Bruno Rafael Rodrigues do Nascimento~BRA~PE~~1997-3-7~177~D~65~66~9~2027~560,20,2,0,1,0,0,0,1~PAL
Rodriguinho~Rodrigo Henrique Santos de Souza~BRA~PE~~2003-6-5~170~E~65~67~~
Kauã Moraes~Kauã Moraes Silva~BRA~LD~~2006-9-29~174~D~64~71~2~2030~637,14,2,0,0,0,0,0,1,1,0,2
Lucas Silva~Lucas Silva Borges~BRA~VOL~MC~1993-2-16~182~D~63~64~16~2027~3331,47,2,0,0,0,0,0,2,0,0,12,0,38`);
T('FOR', 70, 'Juan Pablo Vojvoda', `
Pedro Henrique~Pedro Henrique Konzen Medina da Silva~BRA~PD~PE~1990-6-16~181~D~74~76~16~2027~1386,28,4,0,0,0,0,0,3,1,0,9
Vinícius Silvestre~Vinícius Silvestre da Costa~BRA~GOL~~1994-3-28~195~D~70~71~25~2026
Lucas Sasha~Lucas Pacheco Affini~BRA~VOL~~1990-3-1~177~D~70~71~88~2026~2619,31,1,0,0,0,0,0,0,0,0,3,0,2
Bastos~Bartolomeu Jacinto Quissanga~ANG~ZAG~~1991-3-27~184~D~67~68~34~~521,6,0,0,0,0,0,0,0,0,0,1
Lucas Gazal~Lucas Xavier Gazal~BRA~ZAG~~1999-8-6~187~D~66~67~3~2028~545,7,0,0,0,0,0,0,1,0,0,2
Luan Freitas~Luan de Freitas Molarinho Chagas~BRA~ZAG~~2001-1-20~184~D~66~66~4~2027~1124,14,0,0,0,0,0,0,1
Pierre~Pierre Wagner Oliveira dos Santos~BRA~MC~~2002-3-12~181~E~66~67~5~2029~845,13,0,0,0,0,0,0,0,0,0,2
Ronald~Ronald Cardoso Falkoski~BRA~VOL~~2003-2-11~186~D~66~70~8~2027~~GRE
Gabriel Fuentes~Gabriel Rafael Fuentes Gómez~COL~LE~~1997-2-9~180~E~66~67~18~2027~1003,13,0,0,0,0,0,0,1,0,0,3~FLU
Tomás Cardona~Tomás Cardona Bernaschina~ARG~ZAG~~1995-10-10~188~E~65~65~6~2026
Nathan Fogaça~Nathan Uiliam Fogaça~BRA~ATA~~1999-6-9~178~D~65~66~17~2027
Maílton~Maílton dos Santos de Sá~BRA~LD~~1998-5-31~169~D~65~65~22~2027~~SPA
Ryan~Ryan Gustavo de Lima~BRA~VOL~~2003-7-15~173~E~65~69~37~2027~519,16,0,0,0,0,0,0,0,0,0,1~COR
João Ricardo~João Ricardo Riedi~BRA~GOL~~1988-9-6~188~D~64~64~1~2027~1260,14,0,0,0,0,0,0,0,0,0,1
Luiz Fernando~Luiz Fernando Moraes dos Santos~BRA~PE~~1996-10-16~178~~64~65~32~2027
Kauã Rocha~~BRA~LD~~1999-9-23~~~64~65~33~
Juan Miritello~Juan Bautista Miritello~ARG~ATA~~1999-2-8~182~D~63~64~9~2027~797,15,5,0,3,0,0,0,0,0,0,1,1~DYJ
Lucas Crispim~Lucas de Figueiredo Crispim~BRA~MEI~PD~1994-6-19~178~D~63~63~10~2026
Vitinho~Vitor Samuel Ferreira Arantes~BRA~PD~~2001-4-23~169~E~63~63~11~2027~581,7,2,0,0,0,0,0,1,0,0,1~=Club Tijuana
Lucca Prior~Lucca Prior Pimenta~BRA~MEI~~2004-2-12~173~E~63~70~38~2027~656,12,2,0,1,0,0,0,0,0,0,2
Rodrigo Santos~Rodrigo Oliveira dos Santos~BRA~VOL~~2000-9-18~178~D~62~63~29~2028
Neris~Hueglo dos Santos Neris~BRA~ZAG~~1992-6-17~192~D~60~61~23~2027~714,14,0,0,0,0,0,0,0,0,0,1,1
Kaio Henrique~Kaio Henrique Diogo Domingos~BRA~LE~~2006-3-22~174~~59~68~12~2028
Maurício Mucuri~~BRA~ZAG~~2004-2-4~~~59~62~13~2027
Juan Cantillo~~COL~VOL~~2004-3-21~~~59~63~21~
Magrão~Audenirton Soares da Silva~BRA~GOL~~2000-5-15~197~D~58~58~15~2026
Paulinho~Paulo Ricardo de Souza Babilônia~BRA~LD~~2005-5-23~175~D~58~63~28~2030
Bruninho~Bruno César Pereira Silva~BRA~MC~VOL~2005-6-11~177~D~57~62~35~
Lucas Emanoel~~BRA~MEI~~2006-7-14~~E~57~65~19~2029`);
T('GRE', 75, 'Renato Portaluppi', `
Juan Nardoni~Juan Ignacio Martín Nardoni~ARG~MC~~2002-7-14~179~D~76~76~5~2029~1522,21,2,0,0,0,0,0,1,0,0,4
Francis Amuzu~Francis Apelete Amuzu~GAN~PE~~1999-8-23~170~D~76~77~9~2026~3178,63,9,0,0,0,0,2,7,3,0,5
Tetê~Mateus Cardoso Lemos Martins~BRA~PD~~2000-2-15~175~E~76~77~11~2029~5596,84,15,0,1,0,0,1,10,0,3,10
Weverton~Weverton Pereira da Silva~BRA~GOL~~1987-12-13~189~D~77~77~1~2028~4320,48,0,0,0,0,0,0,1,0,0,4,0,2
Erick Noriega~Erick Carlos Noriega Loret de Mola~PER~VOL~ZAG~2001-10-22~180~D~72~73~8~2028~2136,27,1,0,1,0,0,0,1,0,0,5
Mathías Villasanti~Mathías Adalberto Villasanti Rolón~PAR~VOL~MC~1997-1-24~178~D~72~72~20~2029~1228,17,0,0,0,0,0,0,1,0,0,5,0,3
Marlon~Marlon Rodrigues Xavier~BRA~LE~~1997-5-20~173~E~72~72~23~2028~3297,38,2,0,0,0,0,1,3,1,2,9,0,3
Gustavo Martins~Gustavo Martins de Souza Santos~BRA~ZAG~~2002-8-11~191~D~71~71~6~2027~2210,30,2,0,2,0,0,0,2,0,0,7
Fabián Balbuena~Fabián Cornelio Balbuena González~PAR~ZAG~~1991-8-23~188~D~70~71~2~2027~2970,35,3,0,2,0,0,0,2,1,0,2,0,27
Martin Braithwaite~Martin Christensen Braithwaite~DIN~ATA~PD~1991-6-5~180~D~70~71~22~2027~1797,29,6,4,0,0,0,0,1,0,0,3
Wagner Leonardo~Wagner Leonardo Calbelo de Souza~BRA~ZAG~~1999-7-23~186~E~69~70~3~2028~3051,38,0,0,0,0,0,0,2,0,0,5,1,3
Danilo Barbosa~Danilo Barbosa da Silva~BRA~VOL~~1996-2-28~183~D~69~69~15~2028
José Enamorado~José David Enamorado Gómez~COL~PD~~1999-1-13~167~D~69~70~99~2028~1925,34,5,0,1,0,1,1,4,2,0,11
Filip Krovinović~~CRO~VOL~~1995-8-29~175~D~68~69~10~2028~4296,60,5,0,1,0,0,0,2,2,0,1,0,12
Gabriel Grando~Gabriel Hamester Grando~BRA~GOL~~2000-3-29~192~D~67~68~12~2029~540,6,0,0,0,0,0,0,0,0,0,1,1
João Pedro~João Pedro Maturano dos Santos~BRA~LD~~1996-11-15~179~D~67~68~18~2027~714,12
Thiago Beltrame~Thiago Beltrame Stallbaum~BRA~GOL~~2003-7-2~201~D~67~70~24~2027
Matheus Nascimento~Matheus Nascimento de Paula~BRA~ATA~~2004-3-3~182~D~66~71~30~2030~1038,25,4,0,0,0,0,0,2,0,0,1
Athos~~BRA~ZAG~~2002-5-19~~~65~65~42~
Diego Caito~Diego Caito Barcellos Oliveira dos Santos~BRA~LD~~2004-6-7~180~~64~69~27~~~GOI
Riquelme~Riquelme Freitas dos Santos~BRA~MEI~MC~2006-8-13~177~D~64~71~65~2027
Walter Kannemann~~ARG~ZAG~~1991-3-14~184~E~64~66~4~2027~1723,20,0,0,0,0,0,0,0,0,0,8,1,19
Pedro Gabriel~Pedro Gabriel Crisostomo Pinheiro~BRA~LE~~2007-6-6~~E~63~73~54~2028~707,9,0,0,0,0,0,0,1,0,1,3
Jovane Cabral~Jovane Eduardo Borges Cabral~CPV~PE~PD~1998-6-14~174~D~63~64~77~2027~2887,54,9,1,2,0,1,0,2,0,0,9,0,12
Wallace~Wallace Gomes da Silva Santos~BRA~ZAG~~2004-12-6~190~~60~63~82~2031
Tiago~Tiago Augusto Gonçalves~BRA~MC~~2008-2-2~176~~52~63~39~2027
Roger~Roger Dias Fernandes~BRA~PD~MEI~2008-4-29~~E~52~65~47~2028
Luis Eduardo~Luis Eduardo Guedes de Souza~BRA~ZAG~~2008-1-16~188~D~51~62~43~2028`);
T('JUV', 65, 'Maurício Barbieri', `
Aderlan~Aderlan de Lima Silva~BRA~LD~~1990-8-18~180~D~70~70~13~2027~1008,16,0,0,0,0,0,0,0,0,0,5
Jandrei~Jandrei Chitolina Carniel~BRA~GOL~~1993-3-1~187~D~68~69~93~2027~1710,19,0,0,0,0,0,0,0,0,0,3~SPA
Alan Kardec~Alan Kardec de Souza Pereira Júnior~BRA~ATA~~1989-1-12~187~D~67~69~9~2027
Nathan Santos~Nathan Santos de Araújo~BRA~LD~~2001-9-5~183~D~67~68~22~2027~~SAN
Messias~Messias Rodrigues da Silva Júnior~BRA~ZAG~~1994-11-3~190~D~66~67~4~2027
Lucas Mineiro~Lucas da Silva Izidoro~BRA~VOL~~1996-2-24~188~E~66~66~8~2027~~CUI
Alisson Safira~Alisson Pelegrini Safira~BRA~ATA~PD~1995-3-17~185~D~64~65~25~2027~1469,22,3,1,0,0,0,0,5,0,0,10
Pablo Roberto~Pablo Roberto dos Santos Barbosa~BRA~MC~VOL~1999-11-14~183~D~63~63~7~2027~1226,28,0,0,0,0,0,0,0,0,0,4,1~FOR
Gabriel Pires~Gabriel Appelt Pires~BRA~VOL~MC~1993-9-18~187~E~63~64~29~2028~744,15,1,0,1,0,0,0,1,0,1,3,0,5
Titi~Cristian Chagas Tarouco~BRA~ZAG~~1988-3-12~189~E~62~62~3~2027
Fábio Lima~Fábio de Lima Costa~BRA~PE~~1996-12-22~176~~62~62~11~
Rodrigo Sam~Rodrigo Eduardo da Silva~BRA~ZAG~~1995-7-24~185~D~62~63~34~2027~1455,18,1,0,1,0,0,0,0,0,0,8,0,2
Raí Ramos~Raí dos Reis Ramos~BRA~LD~~1994-5-6~179~~62~63~2~2027
Luis Amarilla~Luis Antonio Amarilla Lencina~PAR~ATA~PE~1995-8-25~182~D~62~63~18~2027~~CER
Iba Ly~~SEN~VOL~~2003-1-22~175~~62~67~26~2027~~SPA
Luan Martins~~BRA~MC~~2001-6-28~~~61~62~5~2027
Diogo Barbosa~Diogo Barbosa Mendanha~BRA~LE~~1992-8-17~179~E~61~61~16~2027~1236,19,1,0,0,0,0,0,0,0,0,2
Alan Ruschel~Alan Luciano Ruschel~BRA~LE~~1989-8-23~174~E~61~62~28~2026~1230,21,0,0,0,0,0,0,0,0,0,6,1,13
Marcos Paulo Lima~Marcos Paulo Lima Batista Silva~BRA~ZAG~LE~2003-1-18~183~E~60~65~47~2028~1370,19,0,0,0,0,0,0,0,0,0,7,1
Luis Mandaca~Luis Gustavo da Silva Machado Duarte~BRA~MC~~2001-10-2~178~D~60~61~44~2026~2461,32,2,0,2,0,0,0,1,0,0,6,1
Gabriel Pinheiro~Gabriel Barbosa Pinheiro~BRA~ZAG~~1997-4-19~187~~60~61~97~2027~~VRE
Pedro Rocha~Pedro Henrique Rocha da Silva~BRA~GOL~~1998-6-1~194~~59~59~12~2027
Manuel Castro~Luis Manuel Castro Cáceres~URU~PD~~1995-9-27~172~D~59~59~17~2026
Ruan Carneiro~Eudes Ruan de Souza Carneiro~BRA~GOL~~1990-3-28~195~D~58~58~21~2027
Marcos Paulo Costa~Marcos Paulo Costa do Nascimento~POR~PE~PD,ATA~2001-2-1~186~D~58~59~10~2027
Allanzinho~Allan Victor Oliveira Mota~BRA~PE~ATA~2000-4-4~178~D~58~58~20~2027~~FOR
Patryck Lanza~Patryck Lanza dos Reis~BRA~LE~~2003-1-18~181~E~58~61~30~2027~~SPA
Juan Christian~Juan Christian Pereira Coelho~BRA~PD~ATA~2001-3-10~177~D~58~59~73~2027~~=Riga FC
Lucas Alves~~BRA~MEI~~2002-3-27~~~56~56~72~
Raí Silva~Raí da Silva Pessanha~BRA~VOL~~2002-4-21~174~~56~56~75~2027`);
T('MIR', 70, '', `
Willian Machado~Willian Estefani Machado~BRA~ZAG~~1996-11-13~186~E~69~69~3~2028~4570,51,1,0,1,0,0,0,2,0,0,10,0,8
Negueba~Luiz Henrique Soares Firmino~BRA~PD~ATA~1999-12-3~160~D~69~69~11~2027~2957,42,9,0,0,0,0,0,3,1,0,6
Neto Moura~Antônio Francisco Moura Neto~BRA~VOL~~1996-8-6~176~D~69~69~25~2026~3176,46,1,0,0,0,0,0,0,0,0,13,0,1
Eduardo~Carlos Eduardo de Oliveira Alves~BRA~MEI~~1989-10-17~184~D~68~69~33~2026~1446,40,3,0,1,0,0,0,0,0,0,2,2
Alesson~Alesson dos Santos Batista~BRA~PE~MEI,ATA~1999-2-16~173~D~68~69~77~2028~2601,43,6,0,2,0,0,1,9,4,0,3
André Luis~André Luis Silva de Aguiar~BRA~ATA~PE~1994-3-9~184~D~67~68~9~2026
Denilson~Denilson Alves Borges~BRA~MC~VOL~2001-3-23~180~D~67~67~27~2028~495,10,1,0,0,0,0,0,0,0,0,1
Igor Formiga~Igor Marques Paciência Cardoso~BRA~LD~~1999-1-8~177~D~67~67~32~2027~2534,33,5,0,2,0,0,0,2,0,0,2,1
João Victor~João Victor Carroll Santana~BRA~ZAG~~1997-9-2~188~D~66~67~34~2027~4590,51,2,0,1,0,0,0,2,0,0,9,1,10
Edson Carioca~Edson Guilherme Mendes dos Santos~BRA~ATA~MEI~1997-6-4~178~D~66~66~95~2028~1652,32,5,0,1,0,0,0,2,0,0,5
Lucas Oliveira~Lucas da Cruz Oliveira~BRA~ZAG~~1996-2-2~187~D~65~65~2~2026~674,15,1,0,0,0,0,0,0,0,0,3
Reinaldo~Reinaldo Manoel da Silva~BRA~LE~~1989-9-28~178~E~65~66~6~2026~4045,48,13,6,1,0,2,0,7,3,2,11,0,5
Elias~Elias Lira Nogueira Júnior~BRA~LD~~1999-7-16~181~D~65~65~18~2027~~VIL
José Aldo~José Aldo Soares de Oliveira Filho~BRA~MC~VOL~1998-7-25~174~D~65~66~21~2027~2449,45,0,0,0,0,0,0,2,0,0,13
Thomazella~Carlos Eduardo Lecciolle Thomazella~BRA~GOL~~1990-8-18~191~D~65~65~90~
Fernandinho~Fernando José Marques Maciel~BRA~PE~~1997-7-19~174~D~65~65~17~2026~994,22,0,0,0,0,0,0,1,1,0,3
Gustavo Silva~Gustavo Henric da Silva~BRA~PD~PE~1997-9-7~168~D~65~66~19~2027~482,10,0,0,0,0,0,0,2,0,1
Shaylon~Shaylon Kallyson Cardozo~BRA~MEI~~1997-4-27~178~E~64~64~7~2026~1273,27,1,0,0,0,0,0,1,0,0,1
Chico Kim~Francisco Hyun-sol Kim~BRA~MEI~~1993-5-17~175~~64~64~10~
Walter~Walter Leandro Capeloza Artune~BRA~GOL~~1987-11-18~188~D~63~63~22~2027~4320,48,0,0,0,0,0,0,0,0,0,7
Wallisson~Wallisson Luiz Alves Máximo~BRA~VOL~~1997-9-23~184~D~63~63~80~2027
Japa~João Wellington Gadelha Melo de Oliveira~BRA~MC~MEI~2004-1-2~186~E~63~66~5~2027~~CRU
Zé Roberto~José Roberto Assunção de Araújo Filho~BRA~ATA~PE~1993-9-14~180~D~63~64~99~2026
Gabriel Knesowitsch~~BRA~ZAG~~2003-10-18~185~D~62~65~44~2027~~CUI
Bruno Santos~Bruno Santos de Oliveira~BRA~ATA~~1996-11-18~185~~62~62~30~2028
Victor Luis~Victor Luís Chuab Zamblauskas~BRA~LE~~1993-6-23~177~E~61~62~12~~597,14,0,0,0,0,0,0,0,0,0,2
Daniel Borges~Daniel Fortunato Borges~BRA~LD~~1993-3-23~174~D~61~62~20~2026~1264,21,2,0,0,0,0,0,2,0,1,3
Gustavo Cazonatti~~BRA~VOL~~1996-7-3~178~~61~61~55~2028
Carlos Eduardo~Carlos Eduardo Ferreira de Souza~BRA~PD~~1996-10-10~173~D~60~61~96~2026~1268,36,3,2,0,0,0,1,6,4,0,3
Alex Muralha~Alex Roberto Santana Rafael~BRA~GOL~~1989-11-10~188~D~59~60~23~2026~630,7,0,0,0,0,0,0,0,0,0,5`);
T('NOV', 64, 'Enderson Moreira', `
Jordi~Jordi Martins Almeida~BRA~GOL~~1993-9-3~192~D~68~69~93~2027
Lucas Ribeiro~~BRA~GOL~~1997-11-1~~~62~63~1~
Madson~Madson Ferreira dos Santos~BRA~LD~~1992-1-13~182~~61~62~2~2027
Ronald Barcellos~Ronald Barcellos Arantes~BRA~PD~~2002-3-2~174~~61~62~7~2027
Eduardo Brock~Eduardo Schroder Brock~BRA~ZAG~~1991-5-6~186~~61~61~14~2027
Matheus Bianqui~Matheus Henrique Bianqui~BRA~MC~MEI~1998-1-31~187~D~61~62~17~2027~~CFC
Marlon~Marlon Adriano Prezotti~BRA~MEI~~1990-2-26~175~~61~61~28~
César Augusto~César Augusto Soares dos Reis Ribela~BRA~GOL~~1995-2-16~192~~61~62~31~2027
Renato Palm~Renato Palm da Silveira~BRA~ZAG~~1991-10-14~190~~61~62~33~
Hector~~BRA~MEI~~1997-12-27~~~61~62~35~
Patrick~Patrick Marcos de Sousa Freitas~BRA~ZAG~~1999-4-9~183~~60~61~4~2027
Sander~Sander Henrique Bortolotto~BRA~LE~~1990-10-3~177~~60~60~5~2027
Luís Oyama~Luís Felipe Oyama~BRA~VOL~~1997-1-30~171~~60~60~6~2027
Carlão~Carlos Henrique de Moura Brito~BRA~ATA~~1992-7-3~186~~60~60~9~
Miguel Contiero~~BRA~MC~~1999-9-7~~~60~61~36~
Tití Ortiz~Christian Jonatan Ortiz~ARG~MEI~PD~1992-8-20~169~D~60~60~8~
Carlinhos~Carlos Adalberto de Oliveira Junior~BRA~ZAG~~1995-6-16~190~~59~59~3~2027~~=EC Noroeste
Jhilmar Lora~Carlos Jhilmar Lora Saavedra~PER~LD~~2000-10-24~176~~59~59~24~2026
Hélio Borges~Hélio Cunha Borges~BRA~PE~~2000-5-15~174~~59~59~77~2027
Rômulo~Rômulo Azevedo Simão~BRA~MEI~ATA~2001-10-7~177~D~59~59~10~2027~~PAL
Iván Alvariño~Alexis Iván Alvariño~ARG~ZAG~~2001-2-1~184~~59~59~22~2027~~REM
Robson~Robson dos Santos Fernandes~BRA~ATA~~1991-5-30~179~~58~58~11~2026
Vinícius Paiva~Vinícius dos Santos de Oliveira Paiva~BRA~PD~~2001-3-1~170~~58~58~16~2026
Gabriel Bahia~Gabriel Henrique Feitosa da Silva~BRA~ZAG~~1998-11-24~190~D~58~58~26~2027~~VRE
Léo Naldi~Leonardo Naldi de Matos~BRA~VOL~~2001-8-18~177~D~57~57~18~2027~~VIT
Diego Mathias~Diego Mathias de Almeida~BRA~ATA~MEI~1999-6-12~182~~57~57~27~2027~~=EC Noroeste
Arthur Barbosa~~BRA~ZAG~~2001-6-15~~~57~58~78~
Tavinho~Luiz Otávio Maria~BRA~MEI~~2004-7-19~172~~56~61~15~2028
Diego Galo~Diego Henrique Galo da Silva~BRA~MC~~2005-9-4~178~~56~63~19~
Maykon Jesus~Maykon Kesley de Jesus Ramalho~BRA~LE~~2005-12-7~181~E~51~56~66~2027~765,9,0,0,0,0,0,0,0,0,0,1~CAM`);
T('RBB', 75, 'Vagner Mancini', `
Juninho Capixaba~Luis Antônio da Rocha Júnior~BRA~LE~~1997-7-6~176~E~76~76~29~2028~3402,40,4,0,1,0,2,0,3,0,0,13,0,3
Cleiton~Cleiton Schwengber~BRA~GOL~~1997-8-19~190~D~75~77~1~2027~3690,41,0,0,0,0,0,0,0,0,0,7,0,29
Isidro Pitta~Isidro Miguel Pitta Saldivar~PAR~ATA~~1999-8-14~183~D~75~75~9~2028~2273,42,12,0,2,0,0,0,4,0,0,8
Tiago Volpi~Tiago Luis Volpi~BRA~GOL~~1990-12-19~188~D~77~77~18~2026~4050,45,4,4,0,0,0,0,0,0,0,2,0,1
Lucas Barbosa~Lucas Henrique Barbosa~BRA~PD~MEI~2001-2-22~193~E~73~74~21~2029~3787,50,8,0,1,0,0,1,5,0,0,13,1,2
Fabinho~Fábio Silva de Freitas~BRA~VOL~~2002-4-9~178~D~72~73~5~2029~1489,33,0,0,0,0,0,0,1,0,0,4,1
Nacho Sosa~Ignacio Sosa Ospital~URU~MC~~2003-8-31~175~D~72~74~15~2030
Gustavo Marques~Gustavo Marques Alves dos Santos~BRA~ZAG~~2001-10-9~189~D~72~74~16~2030~2251,30,1,0,1,0,0,0,0,0,0,4,0,1
Rodriguinho~Rodrigo Huendra Almeida Mendonça~BRA~MEI~~2004-3-16~186~D~72~76~20~2030~1036,27,2,0,0,0,0,0,0,0,0,8
Agustín Sant'Anna~Ariel Agustín Sant’Anna Quintero~URU~LD~~1997-9-27~170~D~71~72~23~2027~912,18,0,0,0,0,0,0,1,0,1,4
Guzmán Rodríguez~Guzmán Rodríguez Ferrari~URU~ZAG~~2000-2-8~185~D~70~71~2~2029~2052,23,1,0,1,0,0,0,0,0,0,5
Eric Ramires~Eric dos Santos Rodrigues~BRA~MC~VOL~2000-8-10~172~D~70~71~7~2028~2109,42,2,0,0,0,0,0,1,0,0,4,0,1
Henry Mosquera~Henry David Mosquera Sánchez~COL~PE~~2001-11-15~175~D~70~72~30~2027~1840,31,0,0,0,0,0,0,3,0,1,3
Wallace Yan~Wallace Yan de Souza Barreto~BRA~ATA~~2005-2-8~182~D~70~75~47~2031~513,26,3,0,0,0,0,0,2,0,0,5,1
Alix Vinicius~Alix Vinicius de Souza Sampaio~BRA~ZAG~~1999-11-6~195~D~69~71~4~2028~2017,26,0,0,0,0,0,0,0,0,0,9,1,4
Vanderlan~Vanderlan Barbosa da Silva~BRA~LE~~2002-9-7~183~E~69~71~12~2030~1366,20,0,0,0,0,0,0,1,1,0,4
Andrés Hurtado~José Andrés Hurtado Cheme~EQU~LD~~2001-12-23~178~D~69~70~34~2027~2796,41,2,0,0,0,0,0,0,0,0,4,1
Vinicinho~Vinicius Mendonça Pereira~BRA~PE~~2004-2-20~174~D~69~74~17~2029~1323,31,0,0,0,0,0,0,3,1,0,2
Gustavo Neves~Gustavo Ribeiro Neves~BRA~MC~MEI~2004-4-23~176~D~69~73~22~2029~1378,31,1,0,0,0,0,0,1,0,0,3
Eduardo Sasha~Eduardo Colcenti Antunes~BRA~ATA~~1992-2-24~173~D~68~68~8~2027~3012,47,8,3,0,0,0,1,3,0,0,8,1,7
José María Herrera~José María Herrera Ares~ARG~PD~PE~2003-4-16~172~E~68~71~32~2029~2338,42,5,0,2,0,0,0,4,1,0,8
Fernando~Fernando dos Santos Pedro~BRA~ATA~PE~1999-3-1~176~D~65~67~11~2028~484,22,2,0,0,0,0,1,1,1
Bruno Gonçalves~Bruno Gonçalves de Jesus~BRA~PD~~2003-3-14~174~~65~69~19~2027
Patrick~Patrick Roberto da Silva Campos~BRA~VOL~~2004-3-19~187~E~64~69~28~2027~~CAM
Matheus Fernandes~Matheus Fernandes Siqueira~BRA~VOL~MC~1998-6-30~183~D~63~64~35~2027~1313,31,1,0,0,0,0,1,1,0,0,5,0,1
Eduardo Santos~Eduardo Gonzaga Mendes Santos~BRA~ZAG~~1997-11-28~196~D~62~63~3~2028
Gustavo Reis~~BRA~GOL~~2005-6-10~190~D~59~67~56~2028
Marcelinho Braz~Marcelo Braz da Silva~BRA~MEI~ATA~2004-8-16~178~E~57~59~57~2028
Davi Gomes~Davi Gomes de Alvarenga~BRA~PE~ATA~2005-6-6~172~D~56~60~27~2030
Cauê Nascimento~Cauê Nascimento Santos~BRA~LE~~2006-12-13~~E~56~64~51~2029`);
T('SAN', 77, 'Cuca', `
Neymar~Neymar da Silva Santos Júnior~BRA~MEI~ATA~1992-2-5~175~D~81~82~10~2026~2232,29,12,3,0,0,0,6,3,0,1,11,1,25
Philippe Coutinho~Philippe Coutinho Correia~BRA~MEI~~1992-6-12~172~D~81~81~11~2026~2684,33,6,0,2,0,1,0,3,0,1,3,1,11
Gabriel Brazão~Gabriel Nascimento Resende Brazão~BRA~GOL~~2000-10-5~192~D~79~80~77~2028~4838,54,0,0,0,0,0,0,0,0,0,6
Everton Cebolinha~Everton Sousa Soares~BRA~PE~PD,ATA~1996-3-22~174~D~76~76~7~2026~1295,34,2,0,0,0,0,0,4,0,0,2
Benjamín Rollheiser~~ARG~PD~MEI~2000-3-24~175~E~76~76~32~2028~2888,65,6,3,0,0,0,0,4,1,0,9
Lucas Veríssimo~Lucas Veríssimo da Silva~BRA~ZAG~~1995-7-7~188~D~74~75~4~2028
Gabriel Bontempo~Gabriel Morais Silva Bontempo~BRA~MC~MEI~2005-1-16~181~D~74~78~8~2030~2056,41,2,0,0,0,0,0,3,0,0,3
Gabriel Menino~Gabriel Vinicius Menino~BRA~MC~~2000-9-29~176~D~74~75~25~2027~1311,31,2,0,0,0,0,1,1,0,1,3~CAM
Rony~Ronielson da Silva Barbosa~BRA~ATA~~1995-5-11~167~D~74~74~33~2029~3391,49,6,0,2,1,0,1,5,1,0,7,1
Álvaro Barreal~Álvaro Martín Barreal~ARG~PE~PD~2000-8-17~170~E~74~75~22~2028~3198,49,12,1,0,0,0,2,1,0,1,5,1
Arthur~Arthur Henrique Ramos de Oliveira Melo~BRA~MC~VOL~1996-8-12~171~D~73~73~6~2026~2837,38,0,0,0,0,0,0,0,0,0,6,1,11
João Paulo~João Paulo Silva Martins~BRA~GOL~~1995-6-29~189~D~72~73~34~2027
Gabriel Barbosa~Gabriel Barbosa Almeida~BRA~ATA~~1996-8-30~176~E~71~72~9~2027~1884,42,13,3,1,0,0,1,4,0,0,12,1,2~CRU
Moisés~Moisés Vieira da Veiga~BRA~PE~~1996-9-2~175~D~69~69~21~2028~750,25,2,0,0,0,0,2,2,0,0,1
Lima~Vinícius Moreira de Lima~BRA~MEI~~1996-6-11~181~D~69~69~45~2027~1512,44,3,0,0,0,0,0,2,0,0,4,1~FLU
Willian Arão~Willian Souza Arão da Silva~BRA~VOL~~1992-3-12~181~D~68~69~15~2027~4201,62,1,0,0,0,0,0,0,0,0,7,0,1
Igor Vinícius~Igor Vinícius de Souza~BRA~LD~~1997-4-1~173~D~68~68~18~2028~2637,36,0,0,0,0,0,0,3,0,0,9
Rodinei~Rodinei Marcelo de Almeida~BRA~LD~~1992-1-29~177~D~68~68~23~2027~5139,69,5,2,0,0,1,0,17,6,2,9,0,17
Vinicius Lira~Vinicius Rodrigues Lira~BRA~LE~~2007-10-12~187~E~67~76~3~2027
João Schmidt~João Felipe Schmidt Urbano~BRA~VOL~~1993-5-19~183~E~66~67~5~2027~2780,41,2,0,2,0,0,0,2,0,0,9,0,4
Thaciano~Thaciano Mickael da Silva~BRA~MEI~MC,PD~1995-5-12~182~D~66~67~16~2028~1138,30,5,0,1,0,0,0,0,0,0,3
Christian Oliva~Christian Gabriel Oliva Giménez~URU~VOL~~1996-6-1~178~D~66~67~28~2028~793,12,0,0,0,0,0,0,2
Luan Peres~Luan Peres Petroni~BRA~ZAG~LE~1994-7-19~190~E~65~66~14~2027~3183,39,0,0,0,0,0,0,0,0,0,9,1
Gustavo Caballero~~PAR~PE~~2001-9-21~189~D~63~63~17~2028
Miguel Terceros~Miguel Ángel Terceros Acuña~BOL~MEI~PE~2004-4-25~177~~63~68~30~2029
Gonzalo Escobar~Gonzalo Daniel Escobar~ARG~LE~~1997-3-16~171~E~62~62~31~2027~3059,42,0,0,0,0,0,0,1,0,0,11,1
Gustavo Henrique~Gustavo Henrique Pereira~BRA~VOL~~2005-4-7~172~~59~66~48~2028
Rodrigo Falcão~Rodrigo Plazezwski Falcão~BRA~GOL~~2005-3-23~191~D~57~64~67~2029
João Ananias~João Paulo Ananias Bento~BRA~ZAG~~2007-2-12~188~E~55~65~26~2030
João Alencar~João Alencar Santos Paes da Costa~BRA~ZAG~~2007-6-25~187~D~51~60~42~2030`);
T('VIL', 63, 'Guto Ferreira', `
Helton Leite~Helton Brant Aleixo Leite~BRA~GOL~~1990-11-2~196~D~74~74~1~2028
Higor Meritão~Higor Matheus Meritão~BRA~VOL~~1994-6-23~184~E~66~66~21~2027~616,11,1,0,0,0,0,0,0,0,0,1
Dellatorre~Guilherme Augusto Alves Dellatorre~BRA~ATA~~1992-5-1~182~D~66~66~49~2027
Everton Galdino~Everton Galdino Moreira~BRA~PD~MEI~1997-3-17~177~E~64~64~17~2027~~=FC Tokyo
Anderson Jesus~Anderson de Jesus Santos~BRA~ZAG~~1995-3-2~185~D~63~63~14~
Hayner~Hayner William Monjardim Cordeiro~BRA~LD~~1995-10-2~178~D~63~64~22~2027~~SAN
Tiago Pagnussat~~BRA~ZAG~~1990-6-17~191~~62~63~3~2026
Marquinhos Gabriel~Marcos Gabriel do Nascimento~BRA~MEI~PE~1990-7-21~174~~61~62~10~2027
Willian Maranhão~Willian Marlon Ferreira Moraes~BRA~VOL~~1995-12-14~179~~60~61~8~2027
André Luis~André Luis da Costa Alfredo~BRA~PD~~1997-4-21~179~~60~61~7~
Dudu~Eduardo dos Santos~BRA~MC~~2001-12-3~184~~59~60~15~2029
Igor Cariús~Igor Aquino da Silva~BRA~LE~~1993-5-1~182~E~59~59~16~2027~1768,29,1,0,1,0,0,0,0,0,0,3~MIR
Enzo~~BRA~MC~~1999-9-1~~~59~60~18~
Samuel Lucas~~BRA~LE~~1997-12-15~~~59~60~~
Dodô~Raphael Guimarães de Paula~BRA~MEI~~1994-9-5~171~~59~60~31~2027~~REM
Lincoln~Lincoln Corrêa dos Santos~BRA~ATA~PD~2000-12-16~180~D~58~58~9~~1059,18,4,0,1,0,0,0,1,0,0,1
Jonathan Costa~Jonathan Aparecido de Oliveira da Costa~BRA~ZAG~~1995-4-19~186~~58~59~23~2027
João Vieira~João Pedro Vieira~BRA~VOL~~1997-11-8~171~~58~58~5~2027
Willian Formiga~Willian Prado Camargo~BRA~LE~~1995-1-22~185~~58~59~13~2027
Douglas Mendes~Douglas Mendes Moreira~BRA~ZAG~~2004-6-13~189~D~57~62~4~2028
Dalberson~Dalberson Ferreira do Amaral~BRA~GOL~~1997-1-13~191~E~57~57~29~2027~~GUA
Gabriel Átila~~BRA~GOL~~2003-1-22~193~D~57~59~30~2027
Gustavo Puskas~~BRA~ATA~~2001-6-24~~~57~57~~
Higor Luiz~Higor Luiz de Souza~BRA~LE~~2004-12-27~178~~56~60~6~2027
Emerson Urso~Emerson Lima Freitas~BRA~ATA~~2001-5-13~169~~56~57~70~2027
Janderson~Janderson Santos de Souza~BRA~ATA~~1999-2-26~169~~56~57~99~2027
Breno Bora~~BRA~ZAG~~2002-5-22~~~56~56~~2027
Ryan~~BRA~ATA~~2004-2-8~~~55~59~11~
Nathan Camargo~Nathan Camargo dos Santos~BRA~MC~~2005-7-25~177~~55~62~20~2027
Bruno Xavier~Bruno Cesar Xavier Sislo~BRA~MEI~~1996-11-27~177~E~47~47~33~`);
T('VIT', 70, 'Rafael Lacerda', `
Lucas Arcanjo~Lucas Willians Assis Arcanjo~BRA~GOL~~1998-8-8~189~D~71~71~1~2028~3716,42,0,0,0,0,0,0,0,0,0,4,0,2
Walace~Walace Souza Silva~BRA~VOL~~1995-4-4~188~D~71~71~15~2027~~CRU
Matheuzinho~Matheus Martins Fogaça de Paula~BRA~MEI~PE~1997-10-18~165~E~70~71~10~2029~2801,45,6,3,0,0,0,2,2,0,1,8,1
Erick~Erick de Arruda Serafim~BRA~PD~ATA~1997-12-10~173~E~69~70~33~2028~3240,47,5,1,0,0,0,1,9,2,2,9
Luan Cândido~Luan Cândido de Almeida~BRA~LE~~2001-2-2~184~E~69~70~36~2027~2094,26,1,0,0,0,0,0,2,1,0,3~RBB
Gabriel Baralhas~Gabriel Baralhas dos Santos~BRA~VOL~MC~1998-10-10~178~D~68~70~44~2028~3475,42,4,0,0,0,0,0,4,0,0,14,0,16
Emmanuel Martínez~Leandro Emmanuel Martínez~ARG~MEI~MC~1994-6-4~169~D~68~69~6~2027~1848,28,1,0,0,0,0,1,1,1,0,11
Diego Tarzia~~ARG~PE~PD~2003-4-26~174~E~67~68~12~~836,21,2,0,0,0,0,0,1,1,0,3~IND
Ramon~Ramon Ramos Limas~BRA~LE~~2001-3-13~179~E~67~68~13~~3148,37,2,0,0,0,0,1,0,0,0,8~INT
Alex Bruno~Alex Bruno da Costa Lima~BRA~PE~~1999-1-7~190~~66~67~9~2027~~ASA
Kauan Coutinho~~BRA~LE~~1997-12-20~~~66~67~18~
Darlan~Darlan Silva Dutra~BRA~ZAG~~2003-7-3~190~~65~70~3~2027~~=Grêmio Anápolis
Cacá~Carlos de Menezes Júnior~BRA~ZAG~~1999-4-25~187~D~65~66~25~2027~2473,30,3,0,2,0,0,0,0,0,0,7~COR
Nathan Mendes~Nathan Gabriel de Souza Mendes~BRA~LD~~2002-8-19~181~D~65~66~45~2027~2218,32,0,0,0,0,0,0,2,0,0,6~RBB
Fabiano~Fabiano Josué de Souza Silva~BRA~LD~~2000-3-14~175~D~65~66~70~2027~4211,53,0,0,0,0,0,0,1,1,0,13~MOR
Renato Kayzer~Renato Kayzer de Souza~BRA~ATA~PD~1996-2-17~178~D~65~65~79~2027~2744,42,12,2,2,0,1,2,1,0,0,6
Tomás Pochettino~~ARG~MEI~MC~1996-2-1~180~D~65~66~8~2027~1543,26,3,0,0,0,0,2,4,2,1,3~FOR
Ignacio Laquintana~Ignacio Jesús Laquintana Marsico~URU~PD~MEI~1999-2-1~173~D~65~67~77~2027~1019,23,4,0,1,0,0,1,3,0,0,1~RBB
Emanuel Brítez~~ARG~ZAG~LD~1992-3-26~178~D~64~64~2~2028~1598,18,0,0,0,0,0,0,1,0,0,10,0,8
Rúben Ismael~Rúben Ismael Valente Ramos~POR~VOL~~1999-3-25~184~D~64~65~16~2028~2095,31,1,0,0,0,0,0,1,0,0,6
Renê~Carlos Renê de Sousa Ferreira~BRA~PE~ATA~2003-10-7~183~D~63~64~91~2029~682,10,5,0,2,0,0,0,1,0,0,2
Fabrí~Fabrício do Rosário dos Santos~BRA~ATA~PE~2000-10-8~189~D~62~64~23~2026~652,26,0,0,0,0,0,0,3
Edu Ribeiro~Lucas Eduardo Ribeiro de Souza~BRA~ZAG~~2000-6-16~188~D~62~62~43~2028~1142,21,0,0,0,0,0,0,0,0,0,2
Marinho~Mário Sérgio Santos Costa~BRA~PD~ATA~1990-5-29~169~E~62~63~7~2026~861,24,1,0,0,0,0,0,2,0,0,3,1
Jamerson~Jamerson Santos de Jesus~BRA~LE~~1998-9-9~177~E~62~62~83~2027~1340,18,0,0,0,0,0,0,2,2,0,1~CFC
Caíque Gonçalves~Caíque de Jesus Gonçalves~BRA~VOL~~1995-10-10~178~D~62~63~95~2027~3206,43,0,0,0,0,0,0,1,0,0,13
Mateus Silva~Mateus da Silva Duarte~BRA~LD~~1998-10-7~175~D~62~63~98~2028
Zé Vitor~José Vitor Silva Neves~BRA~MC~VOL~2000-5-2~194~D~59~59~88~2027~604,11,1,0,0,0,1,0,0,0,0,4~MAR
Fintelman~~BRA~GOL~~2001-7-20~195~D~51~52~35~2027
Yuri Sena~Yuri Sena dos Reis Batista~BRA~GOL~~2001-1-3~190~D~47~48~71~2026`);
T('FLA', 83, 'Joaquín Papa', `
Lucas Paquetá~Lucas Tolentino Coelho de Lima~BRA~MEI~~1997-8-27~183~E~84~84~11~2030~5255,71,13,4,1,0,0,0,2,0,0,18,1
Giorgian de Arrascaeta~Giorgian Daniel de Arrascaeta Benedetti~URU~MEI~~1994-6-1~174~D~84~84~10~2028~3476,50,22,3,3,0,1,0,16,4,1,4,0,21
Agustín Rossi~Agustín Daniel Rossi~ARG~GOL~~1995-8-21~193~D~81~82~1~2027~5220,58,0,0,0,0,0,0,0,0,0,2
Pedro~Pedro Guilherme Abreu dos Santos~BRA~ATA~~1997-6-20~185~D~81~82~9~2027~2548,41,22,1,2,0,0,1,10,0,0,4
Léo Ortiz~Leonardo Rech Ortiz~BRA~ZAG~~1996-1-3~186~D~80~81~3~2028~3830,46,2,0,2,0,0,0,3,0,0,4
Léo Pereira~Leonardo Pereira~BRA~ZAG~~1996-1-31~189~E~79~80~4~2027~4458,51,5,0,2,0,1,0,0,0,0,11,0,7
Samuel Lino~Samuel Dias Lino~BRA~PE~LE~1999-12-23~177~D~81~81~16~2029~4688,85,12,0,1,0,0,0,19,4,0,6
Jorginho~Jorge Luiz Frello Filho~ITA~VOL~~1991-12-20~180~D~78~79~21~2028~3621,55,7,7,0,0,0,0,3,0,0,13,1,7
Jorge Carrascal~Jorge Andrés Carrascal Guardo~COL~MEI~~1998-5-25~180~D~78~79~15~2029~3774,67,12,4,0,0,0,0,11,3,1,10,3
Luiz Araújo~Luiz de Araújo Guimarães Neto~BRA~PD~PE~1996-6-2~175~E~76~77~7~2027~2454,50,9,0,0,0,0,0,5,2,0,4
Nicolás de la Cruz~Diego Nicolás de la Cruz Arcosa~URU~MC~~1997-6-1~167~D~76~76~18~2028~1572,36,0,0,0,0,0,0,0,0,0,8
Vitão~Vitor Eduardo da Silva Matos~BRA~ZAG~~2000-2-2~186~D~76~77~44~2029~3021,37,0,0,0,0,0,0,2,1,0,6,0,2
Evertton Araújo~~BRA~VOL~~2003-2-28~184~D~76~77~52~2028~1908,32,1,0,0,0,0,0,1,0,0,6,2
Gonzalo Plata~Gonzalo Jordy Plata Jiménez~EQU~PD~~2000-11-1~178~E~76~77~19~2029~2382,44,7,0,1,0,0,0,5,0,0,4,1
Erick Pulgar~Erick Antonio Pulgar Farfán~CHI~VOL~~1994-1-15~187~D~75~76~5~2029~2116,28,2,0,1,0,0,1,0,0,0,13,1
Danilo~Danilo Luiz da Silva~BRA~ZAG~LD~1991-7-16~184~D~77~77~13~
Andrew~Andrew da Silva Ventura~BRA~GOL~~2001-7-1~189~D~74~74~42~2029~4466,50,0,0,0,0,0,0,0,0,0,4,1
Ayrton Lucas~Ayrton Lucas Dantas de Medeiros~BRA~LE~~1997-6-19~180~E~72~72~6~2027~1842,30,2,0,0,0,0,0,1,0,0,5
Emerson Royal~Emerson Aparecido Leite de Souza Junior~BRA~LD~ZAG~1999-1-14~183~D~72~73~22~2028~3612,49,1,0,1,0,0,0,2,1,0,7
Alex Sandro~Alex Sandro Lobo Silva~BRA~LE~~1991-1-26~180~E~70~71~26~2027~2787,36,0,0,0,0,0,0,0,0,0,7
Bruno Henrique~Bruno Henrique Pinto~BRA~ATA~PD~1990-12-30~183~D~70~70~27~2027~2272,48,9,1,1,0,0,0,2,0,0,11,0,17
Guillermo Varela~Guillermo Varela Olivera~URU~LD~~1993-3-24~173~D~68~68~2~2027~2892,42,0,0,0,0,0,0,7,4,0,6,1
Saúl Ñíguez~Saúl Ñíguez Esclápez~ESP~MC~VOL~1994-11-21~184~E~67~67~8~2028~2957,48,1,0,0,0,0,0,9,1,0,11,1,7
Anthony Valencia~Anthony Lenín Valencia Bajaña~EQU~PD~~2003-7-21~176~E~66~68~14~2031~2200,49,6,0,0,0,0,0,4,0,0,6
Joaquín Freitas~~ARG~ATA~~2006-12-2~177~D~60~66~30~2031
João Victor~João Victor de Souza Cunha~BRA~ZAG~~2007-1-1~187~D~59~66~61~2029
Dyogo Alves~Francisco Dyogo Bento Alves~BRA~GOL~~2004-1-9~188~D~58~61~49~2026`);
T('FLU', 77, 'Marcão', `
Matheus Martinelli~Matheus Martinelli Lima~BRA~VOL~~2001-10-5~177~D~79~79~8~2030~3999,50,4,0,0,0,0,1,3,0,0,11,0,1
Hércules~Hércules Pereira do Nascimento~BRA~MC~~2000-10-20~178~D~79~79~35~2029~3497,56,8,0,1,0,0,0,1,0,0,2
Jefferson Savarino~Jefferson David Savarino Quintero~VEN~MEI~PD~1996-11-11~171~D~77~77~11~2029~3235,47,7,1,0,0,0,0,6,0,2,4
John Kennedy~John Kennedy Batista de Souza~BRA~ATA~PD~2002-5-18~173~D~76~77~9~2027~2359,44,19,1,1,0,0,2,2,0,0,4
Lucho Acosta~Luciano Federico Acosta~ARG~MEI~~1994-5-31~160~D~76~76~32~2029~3313,44,11,1,2,0,0,0,7,0,0,17,0,13
Agustín Canobbio~Agustín Canobbio Graviz~URU~PD~MEI,PE~1998-10-1~175~D~75~76~17~2028~3373,48,9,1,1,0,0,2,3,1,0,9,2
Guilherme Arana~Guilherme Antonio Arana Lopes~BRA~LE~~1997-4-14~176~E~74~75~13~2029~2641,39,2,0,0,0,0,0,2,0,1,9,0,3
Rodrigo Castillo~Rodrigo Sebastián Castillo~ARG~ATA~~1999-2-26~187~D~73~74~19~2030~1301,22,5,0,2,0,0,0,4,0,0,2
Kevin Serna~Kevin Steven Serna Jaramillo~COL~PD~PE~1997-12-17~182~D~73~74~90~2028~3166,53,8,0,1,0,0,2,6,0,0,4
Juan Pablo Freytes~~ARG~ZAG~~2000-1-11~186~E~72~73~22~2028~4726,53,1,0,0,0,0,0,0,0,0,13,1
Yeferson Soteldo~Yeferson Julio Soteldo Martínez~VEN~PE~PD,MEI~1997-6-30~157~D~71~71~30~2028~1466,37,2,0,0,0,0,0,2,1,0,2
Hulk~Givanildo Vieira de Sousa~BRA~ATA~~1986-7-25~180~E~71~72~7~2027~3355,45,9,1,0,0,4,0,9,1,1,11,0,28
Julián Millán~Julián Camilo Millán Díaz~COL~ZAG~~1998-3-27~187~E~70~71~29~2029
Ignácio~Ignácio da Silva Oliveira~BRA~ZAG~~1996-12-1~190~D~69~69~4~2028~2046,30,0,0,0,0,0,0,1,0,0,2,1
Jemmes~Jemmes Bruno Ribeiro da Silva~BRA~ZAG~~2000-4-9~187~D~69~71~44~2030~4402,51,2,0,0,0,0,0,1,0,0,6,0,1
Riquelme~Riquelme Felipe Silva de Almeida~BRA~PD~~2007-3-13~175~E~69~79~28~2030
Otávio~Otávio Henrique Passos Santos~BRA~VOL~~1994-5-4~173~D~68~69~94~2027
Igor Rabello~Igor Rabello da Costa~BRA~ZAG~~1995-4-28~191~D~68~68~21~2027
Nonato~Gustavo Nonato Santana~BRA~MC~MEI~1998-3-3~175~D~67~68~16~2028~1689,32,4,0,0,0,0,1,2,0,0,9
Guga~Cláudio Rodrigues Gomes~BRA~LD~~1998-8-29~173~D~67~69~23~2029~1839,31,1,0,0,0,0,0,3,2,0,2,0,1
Thiago Silva~Thiago Emiliano da Silva~BRA~ZAG~~1984-9-22~181~D~67~68~3~2027~3544,42,2,0,1,0,0,0,0,0,0,3,0,29
Germán Cano~Germán Ezequiel Cano Recalde~ARG~ATA~~1988-1-2~177~D~67~69~14~2027~1948,32,7,1,3,0,0,0,1,0,0,2,0,2
Alisson~Alisson Euler de Freitas Castro~BRA~MC~MEI~1993-6-25~174~D~67~68~25~2027~2213,39,0,0,0,0,0,0,2,0,0,9,0,1~SPA
Renê~Renê Rodrigues Martins~BRA~LE~~1992-9-14~174~E~64~64~6~2027~3562,43,2,0,0,0,1,0,2,0,0,6
Ganso~Paulo Henrique Chagas de Lima~BRA~MEI~~1989-10-12~184~E~64~66~10~2026~1018,30,1,0,0,0,0,0,0,0,0,3,0,6
Samuel Xavier~Samuel Xavier Brito~BRA~LD~~1990-6-6~167~D~62~62~2~2027~3716,46,4,0,0,0,0,0,2,0,0,8,0,15
Vitor Eudes~Vitor Eudes de Souza Costa~BRA~GOL~~1998-10-21~194~D~60~61~98~2027
Marcelo Pitaluga~Marcelo de Araújo Pitaluga Filho~BRA~GOL~~2002-12-20~193~D~55~56~27~2028
Júlio Fidelis~Júlio César Lima Fidelis~BRA~LD~~2006-11-6~179~D~53~62~46~2031
Fábio~Fábio Deivson Lopes Maciel Bento~BRA~GOL~~2005-1-11~189~D~48~50~1~2027`);
T('VAS', 78, 'Pedro Emanuel', `
Léo Jardim~Leonardo César Jardim~BRA~GOL~~1995-3-20~188~D~79~80~1~2030~4856,54,0,0,0,0,0,0,0,0,0,2,1,3
Andrés Gómez~Carlos Andrés Gómez Hinestroza~COL~PE~PD~2002-9-12~171~D~77~78~11~2031~2724,50,7,0,0,0,0,0,6,1,2,8
Robert Renan~Robert Renan Alves Barbosa~BRA~ZAG~~2003-10-11~186~E~76~79~30~~5621,64,1,0,1,0,0,0,3,1,0,10~=Zenit São Petersburgo
Cuiabano~Luis Eduardo Soares da Silva~BRA~LE~~2003-2-16~179~E~76~79~66~2027~2389,45,7,0,0,0,0,2,5,2,1,7~NFO
Santiago Sosa~Santiago Leonel Sosa~ARG~VOL~~1999-5-3~182~D~75~75~5~2029~2090,24,0,0,0,0,0,0,2,0,0,7,0,18
Alan Lescano~Alan Hernán Lescano~ARG~MEI~MC~2001-11-11~182~E~75~75~22~2029~2155,26,4,1,0,0,0,0,2,0,0,4,0,16
Carlos Cuesta~Carlos Eccehomo Cuesta Figueroa~COL~ZAG~~1999-3-9~179~D~75~76~46~2027~3290,42,2,0,1,0,0,0,1,1,0,10,1~=Galatasaray
Paulo Henrique~Paulo Henrique de Oliveira Alves~BRA~LD~~1996-7-25~175~D~75~76~96~2027~3275,40,1,0,0,0,0,0,10,3,0,13,1
Nuno Moreira~Nuno Gonçalo Rocha Moreira~POR~PD~PE~1999-6-16~175~D~74~75~17~2027~4875,72,13,0,2,0,0,1,11,1,4,8,1
Lucas Piton~Lucas Piton Crivellaro~BRA~LE~~2000-10-9~175~E~73~74~6~2028~3370,43,1,0,1,0,0,0,7,7,0,5
Bruno Duarte~Bruno Duarte da Silva~BRA~ATA~PD~1996-3-24~182~D~73~73~19~2028~3780,70,26,5,7,0,0,1,10,2,0,1,1
Gabriel Pereira~Gabriel Pereira Magalhães dos Santos~BRA~ZAG~~2000-5-7~188~D~73~74~55~2027~6169,73,6,0,5,0,0,0,1,0,0,11,0,6~=FC Copenhague
Facundo Colidio~~ARG~ATA~PE~2000-1-4~182~D~72~74~9~2029~1381,21,7,0,3,0,0,2,1,0,0,2,1
Marino Hinestroza~Marino Hinestroza Angulo~COL~PD~~2002-7-8~170~D~72~72~18~2029~1423,24,2,0,0,0,0,0,4,2,0,2
Thiago Mendes~Thiago Henrique Mendes Ribeiro~BRA~VOL~MC~1992-3-15~177~D~71~71~23~2027~1643,24,3,0,1,0,0,0,1,0,0,7,0,12
Johan Rojas~Johan Rojas Echevarría~COL~MEI~PD~2002-9-20~176~D~71~71~10~2027~1151,24,1,0,0,0,0,0,2,0,2,3~=CF Monterrey
Brenner~Brenner Souza da Silva~BRA~ATA~~2000-1-16~175~D~71~71~20~2029~1461,29,7,0,0,0,0,1,4,0,1,3
Cauan Barros~Cauan Lucas Barros da Luz~BRA~VOL~~2004-5-6~183~D~71~73~88~2027~2472,32,4,0,2,0,0,0,0,0,0,9,1
Claudio Spinelli~Claudio Paul Spinelli~ARG~ATA~~1997-1-21~180~D~70~70~77~2028~488,12,1,0,1
Tchê Tchê~Danilo das Neves Pinheiro~BRA~MC~VOL~1992-8-30~175~D~68~68~3~2026~2794,41,2,0,0,0,0,0,0,0,0,5
David~David Corrêa da Fonseca~BRA~PE~PD~1995-10-17~179~D~68~69~7~2027~1501,39,4,0,0,0,0,0,5,0,0,3,1
Adson~Adson Ferreira Soares~BRA~PD~MEI,PE~2000-10-6~171~E~68~69~28~2027~597,18
Puma Rodríguez~José Luis Rodríguez Bebanz~URU~LD~LE~1997-3-14~183~D~66~67~2~2027~2297,37,4,1,2,0,0,0,6,2,0,3
Daniel Fuzato~Daniel Cerântula Fuzato~BRA~GOL~~1997-7-4~190~D~65~66~13~2026
Alan Saldivia~Alan Gabriel Saldivia Vázquez~URU~ZAG~~2002-4-6~180~D~64~64~4~2028~900,10,0,0,0,0,0,0,0,0,0,3
Loide Augusto~Loide Antônio Augusto~ANG~PD~~2000-2-26~180~D~64~64~45~2027~2839,49,5,0,0,0,0,2,7,1,0,11,1
Mateus Carvalho~Mateus Carvalho dos Santos~BRA~VOL~MC~2002-3-18~174~E~64~65~85~2027~583,19,0,0,0,0,0,0,0,0,0,1
Lucas Freitas~Lucas de Freitas Molarinho Chagas~BRA~ZAG~~2001-1-20~184~E~63~64~43~2027~1561,23,1,0,0,0,0,0,0,0,0,3
Paulinho~Paulo Ricardo Alves Ibelli~BRA~LE~~2004-6-29~183~E~62~67~29~2029
Pablo~~BRA~GOL~~2003-2-11~188~D~47~48~37~2026`);
T('PAL', 82, 'Abel Ferreira', `
Vitor Roque~Vitor Hugo Roque Ferreira~BRA~ATA~PD~2005-2-28~172~D~82~88~9~2029~4419,78,26,3,4,0,0,5,3,0,0,9,1
José Manuel López~José Manuel Alberto López~ARG~ATA~~2000-12-6~190~E~82~82~42~2030
Andreas Pereira~Andreas Hugo Hoelgebaum Pereira~BRA~MC~VOL~1996-1-1~178~D~81~81~8~2028~4738,71,5,0,0,0,0,0,14,3,4,15,1,1
Jhon Arias~Jhon Adolfo Arias Andrade~COL~PD~MEI~1997-9-21~170~D~79~80~11~2029~4553,64,7,1,0,0,1,0,6,3,0,7,0,1
Maurício~Maurício Magalhães Prado~PAR~MEI~~2001-6-22~175~E~79~80~18~2028~2896,51,6,0,1,0,0,0,9,3,2,2
Carlos Miguel~Carlos Miguel dos Santos Pereira~BRA~GOL~~1998-10-9~204~E~77~77~1~2030~2579,29,0,0,0,0,0,0,0,0,0,4
Joaquín Piquerez~Joaquín Piquerez Moreira~URU~LE~~1998-8-24~185~E~77~78~22~2030~3281,40,3,2,0,0,0,0,2,0,1,4,2
Marlon Freitas~Marlon Rodrigues de Freitas~BRA~VOL~~1995-3-27~185~D~77~77~17~2028~4771,56,3,0,1,0,0,0,5,0,0,11,0,36
Paulinho~Paulo Henrique Sampaio Filho~BRA~ATA~MEI,PD~2000-7-15~177~D~76~77~10~2029
Ramón Sosa~Ramón Sosa Acosta~PAR~ATA~MEI,PD~1999-8-31~178~D~76~77~19~2030~2170,63,9,0,1,0,1,0,5,4,0,5
Alexander Barboza~Alexander Nahuel Barboza Ullúa~ARG~ZAG~~1995-3-16~192~E~75~76~2~2028~3543,40,1,0,1,0,0,0,2,1,0,21,1,1
Agustín Giay~~ARG~LD~~2004-1-16~180~D~75~78~4~2030~3339,48,0,0,0,0,0,0,0,0,0,5,1
Gustavo Gómez~Gustavo Raúl Gómez Portillo~PAR~ZAG~~1993-5-6~185~D~75~76~15~2030~4371,50,5,0,2,0,0,0,1,0,0,10,1,49
Lucas Evangelista~Lucas Evangelista Santana de Oliveira~BRA~MC~~1995-2-6~183~E~74~75~30~2027~1500,37,2,0,1,0,0,0,2,0,0,3
Emiliano Martínez~Emiliano Martínez Toranza~URU~VOL~~1999-8-17~184~D~74~74~32~2029~3995,61,1,0,0,0,0,0,1,1,0,8,0,1
Khellven~Khellven Douglas Silva Oliveira~BRA~LD~~2001-2-25~176~D~73~74~12~2030~3741,58,4,0,0,0,0,1,6,4,0,8
Murilo~Murilo Cerqueira Paim~BRA~ZAG~~1997-3-27~188~D~73~74~26~2029~3169,38,2,0,2,0,0,0,2,0,0,8,1,3
Bruno Fuchs~Bruno de Lara Fuchs~BRA~ZAG~~1999-4-1~190~D~71~72~3~2029~2476,37,2,0,1,0,0,1,1,1,0,5
Jefté~Jefté Vital da Silva Dias~BRA~LE~~2003-12-21~183~E~71~73~6~2030~4815,67,0,0,0,0,0,0,7,1,0,12,1
Felipe Anderson~Felipe Anderson Pereira Gomes~BRA~PE~MEI~1993-4-15~175~D~70~72~7~2027~2218,45,5,0,0,0,0,2,3,0,0,2
Luiz Benedetti~Luiz Gustavo Roncholeta Benedetti~BRA~ZAG~~2006-6-7~198~E~68~76~43~2029
Arthur Gabriel~Arthur Gabriel Santana Marcolino~BRA~LE~~2005-9-4~176~E~68~72~56~2030~802,13
Marcelo Lomba~Marcelo Lomba do Nascimento~BRA~GOL~~1986-12-18~189~D~59~60~14~2026
Bruno Bertinato~Bruno Oliveira Bertinato~BRA~GOL~~1998-5-31~195~E~56~56~21~2026
Larson~Larson Torna Ferreira dos Santos~BRA~MC~~2005-7-10~183~D~56~61~48~2030`);
T('SPA', 76, 'Dorival Júnior', `
Marcos Antônio~Marcos Antônio Silva Santos~BRA~MC~VOL~2000-6-13~166~D~77~78~8~2030~2790,40,0,0,0,0,0,0,6,1,0,5
Artur~Artur Victor Guimarães~BRA~PD~~1998-2-15~163~E~75~76~37~2027~4158,65,11,0,0,0,0,4,10,1,2,7,0,1~BOT
Damián Bobadilla~Damián Josué Bobadilla Benítez~PAR~MC~VOL~2001-7-11~180~D~73~74~16~2027~3340,49,4,0,0,0,0,0,4,0,0,9
Lucas Moura~Lucas Rodrigues Moura da Silva~BRA~PD~PE,MEI~1992-8-13~172~D~73~74~7~2026~767,19,3,2,1,0,0,0,1,1
Ferreira~Aldemir dos Santos Ferreira~BRA~PE~~1997-12-31~175~~72~73~11~2027
Enzo Díaz~Enzo Hernán Díaz~ARG~LE~~1995-12-7~175~E~72~73~13~2028~2804,40,0,0,0,0,0,0,6,3,2,17
Pablo Maia~Pablo Gonçalves Maia Fortunato~BRA~VOL~~2002-1-10~178~D~72~73~29~2029~1986,35,1,0,0,0,0,0,0,0,0,5
Cauly~Cauly Oliveira Souza~BRA~MEI~MC~1995-9-15~175~D~72~73~80~2027~1461,41,2,1,0,0,0,0,3,0,0,2~BAH
Victor Sá~João Victor Santos Sá~BRA~PE~~1994-3-27~178~D~72~73~27~2029~4068,60,9,0,2,0,0,0,6,0,0,5
Iago Borduchi~Iago Amaral Borduchi~BRA~LE~~1997-3-23~181~E~71~71~12~2027~748,18,1,0,0,0,0,1,0,0,0,2~BAH
Rafael Tolói~~ITA~ZAG~~1990-10-10~185~D~70~71~2~2026~1783,29,0,0,0,0,0,0,1,0,0,6,1,6
Jonathan Calleri~~ARG~ATA~~1993-9-23~182~D~70~71~9~2028~1475,19,6,1,2,0,0,1,1,1,0,2,1,17
Luciano~Luciano da Rocha Neves~BRA~ATA~~1993-5-18~181~E~70~70~10~2028~3094,46,15,1,3,0,0,1,5,1,1,13,0,2
André Silva~André Oliveira Silva~BRA~ATA~PD~1997-6-3~181~E~70~70~17~2027~1674,30,5,1,1,0,0,0,2,0,0,8
Wendell~Wendell Nascimento Borges~BRA~LE~~1993-7-20~176~E~70~71~18~2027~1717,30,0,0,0,0,0,0,4,1,0,3
Rafael~Rafael Pires Monteiro~BRA~GOL~~1989-6-23~190~E~69~69~23~2027~4770,53,0,0,0,0,0,0,0,0,0,4,0,33
Newton~Newton Araújo da Costa Júnior~BRA~VOL~~2000-3-12~188~D~69~70~28~2029~1943,35,1,0,0,0,0,0,0,0,0,8
Carlos Coronel~Carlos Miguel Coronel~PAR~GOL~~1996-12-29~192~D~69~70~31~2028~1980,22,0,0,0,0,0,0,0,0,0,0,0,1
Ryan Francisco~Ryan Francisco Rodrigues dos Santos Silva~BRA~ATA~PE~2006-11-21~178~E~69~77~49~2029
Aurélio Buta~Aurélio Gabriel Ulineia Buta~POR~LD~~1997-2-10~172~D~68~69~20~2027~2584,38,0,0,0,0,0,0,1,1,0,7
Pedro Lima~Pedro Henrique Cardoso de Lima~BRA~LD~~2006-7-1~178~D~68~76~32~2027~~=Wolverhampton Wanderers
Danielzinho~Daniel de Oliveira Sertanejo~BRA~MC~MEI~1994-11-4~166~D~67~68~94~2027~4552,53,1,0,0,0,0,0,3,0,0,5,0,36
Cédric Soares~Cédric Ricardo Alves Soares~POR~LD~~1991-8-31~172~D~66~66~21~2027~2159,33,0,0,0,0,0,0,3,1,1,3
Robert Arboleda~Robert Abel Arboleda Escobar~EQU~ZAG~~1991-10-22~189~D~65~66~5~2027~2371,30,3,0,3,0,0,0,0,0,0,4
Sabino~José Sabino Chagas Monteiro~BRA~ZAG~~1996-10-25~185~E~65~65~35~2028~3555,45,3,0,1,0,0,0,1,0,0,4
Lucas Ramon~Lucas Ramon Batista Silva~BRA~LD~~1994-3-7~178~D~65~65~19~2027~3594,43,2,0,2,0,0,0,4,3,0,8,1
Lucca Marques~Lucca Marques Alencar~BRA~PE~~2007-6-14~172~D~65~75~45~2028
Domingos Duarte~Domingos de Sousa Coutinho Meneses Duarte~POR~ZAG~~1995-3-10~192~D~64~65~22~2028~5283,62,2,0,2,0,0,0,1,0,0,16,2,1
Gustavo Santana~Gustavo Domingos Santana~BRA~PD~~2005-9-20~183~~61~68~43~
João Pedro~~BRA~GOL~~2006-4-10~191~D~60~69~41~2028`);
T('COR', 78, 'Clarence Seedorf', `
Yuri Alberto~Yuri Alberto Monteiro da Silva~BRA~ATA~~2001-3-18~182~D~81~81~9~2030~3223,40,11,2,2,0,0,2,4,0,0,5
Hugo Souza~Hugo de Souza Nogueira~BRA~GOL~~1999-1-31~196~D~79~81~1~2030~3780,42,0,0,0,0,0,0,0,0,0,5,0,1
Breno Bidon~Breno de Souza Bidon~BRA~MC~~2005-2-20~178~E~79~83~7~2029~3683,49,3,0,0,0,0,0,1,1,0,10,1
Memphis Depay~~HOL~ATA~~1994-2-13~178~D~78~78~10~2028~2062,34,7,1,0,0,0,2,5,1,1,5
Rodrigo Garro~~ARG~MEI~~1998-1-4~174~E~77~78~8~2028~2644,37,2,0,0,0,0,0,9,0,5,9,0,20
André~André Luiz Santos Dias~BRA~MC~VOL~2006-6-20~181~D~76~84~49~2029~1143,23,5,0,0,0,0,0,0,0,0,1,2
Matheuzinho~Matheus França Silva~BRA~LD~~2000-9-8~171~D~75~76~2~2028~3794,45,3,0,0,0,2,0,4,2,1,15,1
Matheus Bidu~Matheus Lima Beltrão Oliveira~BRA~LE~~1999-5-4~172~E~74~76~21~2027~3267,41,2,0,0,0,0,0,3,1,0,13
Raniele~Raniele Almeida Melo~BRA~VOL~~1996-12-31~184~D~73~73~14~2028~3253,46,3,0,2,0,0,0,1,0,0,11,0,1
Jesse Lingard~Jesse Ellis Lingard~ING~MEI~PD~1992-12-15~175~D~73~73~77~2026~1274,21,4,1,0,0,0,0,3,0,1,5,0,10
João Pedro~João Pedro de Sousa Rodrigues~BRA~ZAG~~2003-12-31~192~~71~75~4~2030
Kaio César~Kaio César Andrade Lima~BRA~PD~~2004-2-15~168~E~70~73~37~2027~3508,61,7,1,0,0,0,0,13,1,0,8~=Al-Hilal SFC
Pedro Raul~Pedro Raul Garay da Silva~BRA~ATA~~1996-11-5~193~D~70~70~18~2028~3071,42,11,1,4,0,0,0,1,0,0,7
Gui Negão~Guilherme William Silva Inácio~BRA~ATA~~2007-2-6~189~D~70~79~56~2030~1058,27,3,0,1,0,0,0,1,0,0,3
Allan~Allan Rodrigues de Souza~BRA~VOL~~1997-3-3~172~E~69~69~29~2027~1378,29,0,0,0,0,0,0,0,0,0,6,1~FLA
André Carrillo~André Martín Carrillo Díaz~PER~MC~MEI~1991-6-14~182~D~69~70~19~2026~1996,37,1,0,0,0,0,0,1,0,0,6
André Ramalho~André Ramalho Silva~BRA~ZAG~~1992-2-16~182~D~68~69~5~2026~2247,27,0,0,0,0,0,0,0,0,0,7,0,2
Matheus Pereira~Matheus Pereira da Silva~BRA~MC~MEI~1998-2-25~183~E~68~69~23~2027~1741,30,1,0,0,0,1,0,3,0,1,5,1~FOR
Gabriel Paulista~Gabriel Armando de Abreu~BRA~ZAG~~1990-11-26~187~D~67~68~3~2027~4727,56,2,0,2,0,0,0,3,0,0,7
Vitinho~Victor Vinícius Coelho dos Santos~BRA~PE~ATA,MEI~1993-10-9~180~D~67~68~11~2026~2817,51,6,2,0,0,0,0,10,4,0,3
Dieguinho~Diego da Cruz Lopes~BRA~PD~PE~2007-9-16~170~E~67~77~61~2029~573,21,1,0,0,0,0,0,1
Gustavo Henrique~Gustavo Henrique Vernes~BRA~ZAG~~1993-3-24~196~D~66~66~13~2027~3420,38,3,0,2,0,0,0,0,0,0,8,0,7
Alex Santana~Alex Paulo Menezes Santana~BRA~MC~MEI~1995-5-13~184~D~66~67~80~2027~501,12,0,0,0,0,0,0,0,0,0,5
Pedro Milans~Pedro Milans Carámbula~URU~LD~~2002-3-24~171~D~65~65~20~2029
Kayke~Kayke Ferrari Guimarães~BRA~PE~~2004-4-28~176~D~64~69~31~2027~588,14,0,0,0,0,0,0,1
Charles~Charles Rigon Matos~BRA~VOL~~1996-6-19~187~D~64~65~35~2028~762,21,1,0,1,0,0,0,0,0,0,3,1
Zakaria Labyad~~MAR~MEI~PD~1993-3-9~175~D~63~64~52~2027
Fabrizio Angileri~Fabrizio Germán Angileri~ARG~LE~~1994-3-15~179~E~62~62~26~2026~1957,34,0,0,0,0,0,0,0,0,0,6
Felipe Longo~Felipe Longo Fernandes da Silva~BRA~GOL~~2005-3-5~189~D~59~63~40~2029~540,6
Kauê~Kauê Vinicius de Souza Camargo~BRA~GOL~~2004-2-8~192~D~57~59~51~2029`);
T('ATC', 55, '', `
Philipe Sampaio~Philipe Sampaio Azevedo~BRA~ZAG~~1994-11-11~191~D~63~63~~
Carlinhos~Carlos Moisés de Lima~BRA~ATA~PE~1997-2-12~195~D~63~64~~2027~~FLA
Felipe Negrucci~Felipe Negrucci Berdague~BRA~VOL~~2004-5-14~180~D~62~65~~2027~~SPA
Fabrício Isidoro~Fabrício Isidoro Fonseca de Jesus~BRA~MC~~1992-1-28~172~D~62~63~~
Ronaldo Tavares~Ronaldo Rodrigues Tavares~POR~ATA~~1997-7-22~192~D~58~59~~2028
Wilinton Aponzá~Wilinton Aponzá Carabali~COL~ATA~~2000-3-29~193~D~57~57~~
Tony Batista~Antonio Eduardo Furquim de Freitas Batista~BRA~GOL~~1992-9-25~194~~52~53~~
Enzo Santos~Enzo Henrique dos Santos~BRA~LE~~2002-7-18~180~E~52~53~~2027~~=CSA
João Miguel~~BRA~MEI~~1998-11-17~~~52~53~~2027
Bruninho~~BRA~PE~~1998-11-12~~~52~53~~2027
Pedro Oliveira~Pedro Henrique Oliveira~BRA~MEI~~1998-7-11~176~~52~53~~2027
Eduardo Freire~~BRA~GOL~~2001-7-7~~~51~51~~
Glauco~~BRA~GOL~~2000-8-7~~~51~52~~
Jhonatan Silva~~BRA~LD~~2000-8-10~~~51~52~~
Jhan Pool Torres~Jhan Pool Torres Cañete~COL~ZAG~~2001-4-15~186~~51~52~~2027
Lucas Belezi~Lucas Belezi Barbosa~BRA~ZAG~~2003-5-8~186~~51~55~~2028
Sidimar~Sidimar Fernando Cigolini~BRA~ZAG~~1992-7-9~186~~51~52~~2026
Gustavinho~Gustavo César Mendonça Gravino~BRA~MC~~2001-10-29~174~~51~52~~
Dixon Vera~~EQU~PD~~2001-7-10~~~51~51~~
Max~Maswel Ananias Silva~BRA~PD~~2002-6-28~184~~51~51~~
Douglas Pelé~Douglas da Silva Santos~BRA~LD~~1999-8-25~171~~50~51~~2027
Marcelo Henrique~~BRA~ZAG~~2002-5-23~~~50~50~~2027
Kauan Lindes~Kauan Gabriel Cordeiro Lindes~BRA~MEI~~2003-11-28~180~D~49~51~~2027
Diogo Batista~Diogo Batista de Souza~BRA~LD~~2003-8-29~~~48~50~~
Kauan Rodrigues~Kauan Rodrigues da Silva~BRA~MEI~~2005-4-16~172~~48~56~~2027~~FOR
Alexandre Pena~~BRA~VOL~~2004-3-24~~~47~50~~2027
Yago Santos~Yago Santos de Andrade~BRA~VOL~~2004-2-10~184~~46~50~~
Assis~~BRA~VOL~~2004-2-17~~~46~50~~2027
Gian Cabezas~~COL~VOL~~2004-2-8~~~46~50~~
Jota~~BRA~VOL~~2004-2-5~~~46~50~~`);
T('ACG', 61, 'Roger Silva', `
Guilherme Marques~Guilherme Costa Marques~BRA~MEI~~1991-5-21~174~E~71~72~~~539,12,2,0,0,0,0,0,0,0,0,2
David Terans~Miguel David Terans Pérez~URU~MEI~ATA~1994-8-11~170~E~67~67~~2027~~FLU
Paulo Vítor~Paulo Vítor Fagundes dos Anjos~BRA~GOL~~1988-11-21~195~D~65~65~~~2837,32,0,0,0,0,0,0,0,0,0,4,1
Matheusinho~Matheus Leonardo Sales Cardoso~BRA~MEI~PE~1998-2-11~164~D~65~67~~~1777,34,2,0,0,0,0,0,4,2,0,2,1
João Pedro~João Pedro Sousa Silva~GNB~ATA~PD~1996-11-13~185~D~63~64~~2027
Marrony~Marrony da Silva Liberato~BRA~PD~~1999-2-5~184~E~61~62~~2027~~REM
Léo Rosa~~BRA~GOL~~1997-11-4~~~58~59~~
Yuri~~BRA~GOL~~1998-11-18~~~58~58~~
Gustavo Daniel~~BRA~LE~~1997-11-1~~~58~59~~
Jampierre~~BRA~LE~~1997-11-4~~~58~59~~
Cristiano~Cristiano Claudinei Nogueira~BRA~MC~~2000-2-20~175~~58~59~~2027
Leandro Vilela~Leandro Vilela Sales Teixeira~BRA~VOL~~1995-6-29~178~D~58~58~~
Brenno~~BRA~PE~~1997-12-20~~~58~59~~
Natã Felipe~Natã Felipe de Amorim Santos~BRA~ZAG~~2001-6-5~182~D~57~57~~2027~~JUV
Warley~Warley Leandro da Silva~BRA~LD~~1999-9-17~172~~57~57~~2027
Geovane~Geovane Batista de Faria~BRA~MC~~1989-2-20~179~~57~57~~
Netinho~José Domingos de Moraes Neto~BRA~VOL~~1997-12-18~180~~57~58~~2027
Kauã Henrique~~BRA~LE~~1998-10-1~~~57~58~~
Yuri Silva~Yuri Antonio Costa da Silva~BRA~LE~~1996-1-8~173~~57~58~~
Gustavo Maia~Gustavo Maia da Silva~BRA~PE~~2001-1-22~168~D~57~57~~2027
Gustavo Coutinho~Gustavo Coutinho Silva Lopes~BRA~ATA~PD~1999-1-19~182~D~56~57~~2027~~SPO
Daniel Peixoto~Daniel Nascimento Peixoto dos Santos~BRA~VOL~MC~1997-6-30~181~D~56~57~~2027~733,13,1,0,1,0,0,0,0,0,0,1
Junior Barreto~~PAR~ZAG~~2003-4-9~~~55~58~~2027
Matheus Bebeto~~BRA~ZAG~~2002-5-16~~~55~55~~
Tito~~BRA~ZAG~~2003-4-3~~~55~58~~
Henrique Freitas~~BRA~MC~~2003-4-28~~~55~57~~
Ewerthon~Ewerthon Diógenes da Silva~BRA~LD~~2000-11-10~171~D~54~54~~2026~1153,18,1,0,0,0,0,0,0,0,0,2
Adriano Martins~Adriano Martins da Fonseca~BRA~ZAG~~1997-4-1~192~D~54~54~~2026
Guilherme Lopes~Guilherme Lopes de Almeida~BRA~LE~~2002-2-14~177~E~54~55~~2027~639,11,1,0,0,0,0,0,1,0,1,2~RBB
Bruno José~Bruno José de Souza~BRA~ATA~~1998-3-31~173~~54~54~~`);
T('BOT', 77, '', `
Danilo Santos~Danilo dos Santos de Oliveira~BRA~MC~MEI~2001-4-29~176~E~83~84~8~2029~2426,40,8,0,1,0,0,0,5,0,1,3
Vitinho~Victor Alexander da Silva~BRA~LD~~1999-7-23~175~D~76~76~2~2029~4347,55,1,0,0,0,0,0,5,3,0,6
Cristian Medina~Cristian Nicolás Medina~ARG~MC~~2002-6-1~178~D~76~77~6~2029~1745,23,1,0,0,0,0,1,2,0,0,6,1
Arthur Cabral~Arthur Mendonça Cabral~BRA~ATA~PE~1998-4-25~186~D~76~77~19~2028~3221,67,14,0,3,1,0,0,3,0,0,5,1
Alex Telles~Alex Nicolao Telles~BRA~LE~~1992-12-15~181~E~75~75~13~2028~3312,48,7,6,0,0,0,0,7,2,2,7,0,17
Gabriel Batista~Gabriel Batista de Souza~BRA~GOL~~1998-6-3~190~D~74~75~12~2029~6660,74,0,0,0,0,0,0,1,0,0,5,0,74
Hakim Ziyech~~MAR~PD~MEI~1993-3-19~180~E~74~75~22~2028
Matheus Martins~Matheus Martins Silva dos Santos~BRA~PE~~2003-7-16~178~D~73~76~11~2028~1470,30,5,0,0,0,0,2,0,0,0,4
Júnior Santos~José Antonio dos Santos Júnior~BRA~PD~ATA~1994-10-11~188~D~73~74~7~2027~758,25,3,0,0,0,0,1,0,0,0,3~CAM
Arthur Chaves~Arthur Largura Chaves~BRA~ZAG~~2001-1-29~187~D~72~74~3~2027~3860,50,4,0,2,0,0,0,0,0,0,12~TSG
Nahuel Ferraresi~Nahuel Adolfo Ferraresi Hernández~VEN~ZAG~LD~1998-11-19~190~D~72~72~5~2029~2822,39,1,0,1,0,0,0,3,0,0,5
Álvaro Montoro~~ARG~PE~MEI~2007-4-17~170~D~72~82~10~2030~2225,39,3,0,0,0,0,1,6,0,0,8
Warleson~Warleson Steillon Lisboa Oliveira~BRA~GOL~~1996-8-31~191~D~71~72~17~2029~2945,36,0,0,0,0,0,0,0,0,0,3,1,1
Allan~Allan Marques Loureiro~BRA~VOL~~1991-1-8~174~D~70~72~25~2026~1637,34,0,0,0,0,0,0,0,0,0,11
Tiquinho Soares~Francisco das Chagas Soares dos Santos~BRA~ATA~~1991-1-17~187~D~69~71~9~2026~1619,34,2,2,0,0,0,0,3,0,0,4,0,1
Kaio Pantaleão~Kaio Fernando da Silva Pantaleão~BRA~ZAG~~1995-9-8~186~~68~68~31~
Mateo Ponte~Mateo Ponte Costa~URU~LD~~2003-5-24~183~D~67~69~4~2028~1258,30,2,0,0,0,0,1,1,0,0,6
Jordan Barrera~Jordan Andrés Barrera Herrera~COL~MEI~MC~2006-4-11~172~D~65~72~14~2029~674,17,2,0,0,0,0,0,0,0,0,1
Domingos Andrade~Domingos Paulo Andrade~ANG~VOL~~2003-5-7~183~D~65~69~91~2029
Lucas Villalba~Lucas Martín Villalba Jaume~URU~PD~PE~2001-5-11~182~D~65~66~77~2029
Danilo Pereira~Danilo Pereira da Silva~BRA~ATA~~1999-4-7~174~D~65~67~90~2027~2209,58,10,0,1,0,0,1,7~=Rangers FC
Kadir Barría~José Kadir Barría Rose~PAN~ATA~~2007-7-18~183~D~63~71~37~2029
Edenilson~Edenilson Andrade dos Santos~BRA~MC~~1989-12-18~175~D~63~64~88~2026~2540,46,7,0,2,0,0,0,4,0,0,7,0,6
Marçal~Fernando Marçal de Oliveira~BRA~LE~~1989-2-19~178~E~62~62~21~2026~1148,19,5,0,4,0,0,0,0,0,0,6,0,4
Kauan Toledo~Kauan Almeida Toledo~BRA~PD~PE~2006-4-15~177~D~61~71~59~2029
Lucas Monzón~Lucas Gabriel Monzón Lemos~URU~ZAG~~2001-9-29~184~E~60~61~33~2029
Kadu~Carlos Eduardo da Silva Santos~BRA~LD~~2005-8-16~177~D~60~66~42~2027~~REM
Gabriel Justino~Gabriel Pereira Justino~BRA~ZAG~VOL~2006-4-16~184~D~59~65~34~2028
Lucas Emanuel~Lucas Emanuel Jales do Nascimento~BRA~PD~~2009-6-3~185~~56~69~79~2030
Anthony~Anthony Wesley Ciriano Oliveira~BRA~ZAG~~2005-7-12~192~E~54~58~26~2030`);
T('BSP', 56, 'Cláudio Tencati', `
Wallace~Wallace Fortuna dos Santos~BRA~ZAG~~1994-10-14~191~D~69~69~13~
Rafael Gava~Rafael Gustavo Meneghel Gava~BRA~MC~~1993-5-20~178~D~66~67~10~
Gustavo Vilar~Gustavo Vilar do Santos~BRA~ZAG~~2000-4-18~189~~57~58~4~2029
Ericson~Ericson da Silva~BRA~ZAG~~1999-5-11~184~~56~56~3~
Kelvin~Kelvin Giacobe Alves dos Santos~BRA~PD~PE~1997-8-18~174~D~56~57~7~
Hygor~Hygor Cléber Garcia Silva~BRA~PE~~1992-8-13~187~~56~57~9~
Jonathan~Jonathan Francisco Lemos~BRA~LD~~1992-8-25~178~~55~56~2~
Everton Morelli~Everton Morelli Casimiro~BRA~MC~~1997-11-4~185~~55~56~8~2028
Matheus Sales~Matheus de Sales Cabral~BRA~VOL~~1995-5-13~178~D~55~56~16~
Thiaguinho~~BRA~MEI~~1997-12-27~~~55~56~29~
Pedrinho~~BRA~LE~~1997-12-7~~~55~56~31~
Carlos Eduardo~Carlos Eduardo da Silva Santos~BRA~ZAG~~2001-3-12~186~~54~54~14~2028
Zé Hugo~José Hugo Sousa dos Santos~BRA~PD~~1999-10-17~177~~54~55~30~2027~~=Azuriz FC
Jordan~Jordan Esteves da Costa Daniel~BRA~GOL~~1998-2-26~190~~53~53~12~
Gui Mariano~~BRA~ZAG~~2002-6-10~~~53~53~15~2027
Guilherme Queiróz~Guilherme de Queiróz Gonçalves~BRA~PD~~1990-5-23~179~~53~53~17~2026
Yuri Felipe~~BRA~MC~~2001-6-23~~~53~53~20~
Marco Antônio~~BRA~MC~~2001-6-16~~~53~53~28~2027
Gabriel Inocêncio~Gabriel de Souza Inocêncio~BRA~LD~~1994-8-20~175~~52~53~22~
Arthur Caíke~Arthur Caíke do Nascimento Cruz~BRA~PD~ATA~1992-6-15~174~~52~52~18~
Victor Souza~~BRA~GOL~~2004-2-12~~~50~54~1~
Jadson~Jadson Alves de Lima~BRA~PE~~2005-8-10~178~~50~58~21~2028
Iván Alvariño~Alexis Iván Alvariño~ARG~ZAG~~2001-2-1~184~~50~50~~
Wesley Santos~~BRA~ATA~~2004-3-27~~~49~53~23~
Erik Rebello~~BRA~VOL~~2004-2-11~~~49~52~33~
Darlan~~BRA~ZAG~~2005-1-18~~~47~52~27~
Badaró~~BRA~ZAG~~2005-1-4~~~47~51~34~`);
T('CEA', 65, 'Alex', `
Wendel Silva~Wendel da Silva Costa~BRA~ATA~PE~2000-8-2~180~D~67~68~9~2027~1422,25,4,1,0,0,0,0,2,1,0,4~SCL
Vinicius Zanocelo~Vinicius Nelson de Souza Zanocelo~BRA~VOL~~2001-1-30~185~D~67~68~25~2028~3163,45,3,0,1,0,0,1,0,0,0,10
Rafael Ramos~Rafael António Figueiredo Ramos~POR~LD~~1995-1-9~174~D~64~65~2~2026~897,20,0,0,0,0,0,0,0,0,0,3
Renzo López~Renzo López Patrón~URU~ATA~~1994-4-16~192~D~64~65~94~2027~3235,58,9,0,3,0,0,2,1,0,0,10,1
Matheus Araújo~Matheus de Araújo Andrade~BRA~MEI~~2002-5-22~176~D~63~64~8~2027
Lenny Lobato~Lenny Ivo Lobato Romanelli~BRA~PE~PD~2001-2-3~174~E~62~62~77~2027~733,14,0,0,0,0,0,0,0,0,0,1~=Panetolikos
Rodrigo Ferreira~Rodrigo Ferreira da Silva~BRA~LD~~1995-3-29~178~~61~62~~
Vina~Vinícius Goes Barbosa de Souza~BRA~MEI~~1991-4-15~177~D~61~62~29~2026~561,16,0,0,0,0,0,0,1,0,0,3,1
Richard~Richard de Oliveira Costa~BRA~GOL~~1991-3-1~186~D~60~61~1~2026
Luizão~Luiz Otávio da Silva Santos~BRA~ZAG~~1992-10-9~194~D~60~60~4~2026
Richardson~Richardson Fernandes dos Santos~BRA~VOL~MC~1991-8-17~172~D~60~61~26~2026~794,16,0,0,0,0,0,0,0,0,0,4,0,9
Éder~Éder Ferreira Graminho~BRA~ZAG~~1995-4-5~184~D~60~60~33~2026
Miranda~~BRA~LE~~1997-12-12~~~60~61~~
Lucas Mugni~Lucas Andrés Mugni~ARG~MEI~MC~1992-1-12~182~E~60~61~10~2027~1725,33,2,0,0,0,0,0,6,0,3,5
Nicolás Ferreira~Michael Nicolás Ferreira Berrondo~URU~PE~PD~2002-2-7~173~D~60~61~11~2027~~=Montevideo Wanderers
Júlio César~Júlio César Alves Gonçalves~BRA~ZAG~~2003-9-28~186~~59~62~18~2027
Saulo Mineiro~Saulo Rodrigues da Silva~BRA~PD~~1997-6-17~180~~59~60~73~
João Gabriel~~BRA~MC~~1999-9-5~~~59~60~81~
Bryan Borges~Bryan Borges Mascarenhas~BRA~LD~~1996-8-3~176~~59~60~31~2027
Enzo Lodovico~~BRA~LD~~2000-8-12~~~59~60~60~
Lucca~Lucca Holanda Sampaio Tavares~BRA~ATA~PD~2003-4-2~180~D~59~64~99~2027
Thalisson~Thalisson Gabriel Pereira Moreira~BRA~ZAG~~2002-1-20~190~D~58~59~3~2027~~CFC
Giovanni Pavani~Giovanni Fernando Confreste Pavani~BRA~MC~MEI~1996-11-22~178~D~58~60~7~2027
Sanchez~Sanchez José Vale Costa~BRA~LE~~1995-9-28~178~~58~58~12~
Pedro Gilmar~~BRA~ZAG~~2002-5-20~~~58~58~63~
Luiz Otávio~Luiz Otávio Anacleto Leandro~BRA~ZAG~~1988-9-14~190~D~57~57~13~2026
Melk~Melquisedeque Costa de Oliveira~BRA~PE~~2006-7-28~169~~57~67~40~2028
Kauã Ziegler~~BRA~ATA~~2003-4-20~~~57~60~90~
Sávio~Sávio Antônio Alves~BRA~LE~~1995-5-26~173~E~56~57~6~
Stanley Boateng~~GAN~ZAG~~2005-3-22~~D~55~60~19~2026`);
T('CHA', 64, 'Vinícius Bergantin', `
Rafael Carvalheira~Rafael dos Santos Carvalheira Natividade~BRA~VOL~~1999-5-26~176~E~68~69~99~~896,14,2,0,0,0,0,0,0,0,0,2
Camilo~Camilo Reijers de Oliveira~BRA~VOL~~1999-2-23~178~D~67~68~27~2027~3494,51,0,0,0,0,0,0,1,0,0,12,0,5~GRE
Franco Rossi~Franco Andrés Rossi Donazar~URU~ATA~PE~2002-6-26~178~D~65~67~29~2027~~=Deportivo Toluca
Eduardo Doma~Eduardo Vinicius Domachowski~BRA~ZAG~~1998-8-29~187~D~64~64~3~2027~1283,15,1,0,1,0,0,0,0,0,0,3,1
Heitor~Heitor Rodrigues da Fonseca~BRA~LD~~2000-11-5~174~D~64~65~5~2028
Robert Santos~Robert dos Santos Conceição~BRA~MEI~~2003-7-20~180~E~63~65~8~2027~~CAM
Maurício Garcez~Maurício Garcez de Jesus~BRA~PE~~1997-3-16~183~D~62~63~31~2028~489,11
Bruno Pacheco~Bruno de Jesus Pacheco~BRA~LE~~1991-12-8~175~E~62~64~91~2026~1985,24,1,0,0,0,0,0,4,3,0,6,0,2
Kevin Ramírez~Kevin Federik Ramírez Dutra~URU~PE~PD~1994-4-1~180~E~62~62~94~2027~~ACG
Victor Caetano~Victor Henrique Carvalho Caetano~BRA~ZAG~~1997-10-19~186~D~61~62~25~2027~650,8,0,0,0,0,0,0,0,0,0,2
Anderson~Anderson Silva da Paixão~BRA~GOL~~1998-3-5~190~E~61~62~98~2027~540,6
Rafael Thyere~Rafael Thyere de Albuquerque Marques~BRA~ZAG~~1993-5-17~190~D~60~61~15~2026~2214,26,1,0,1,0,0,0,0,0,0,2,0,24
Bruno Tubarão~Bruno Nunes de Barros~BRA~PD~LD~1995-3-5~180~D~60~61~20~2026
Giovanni Augusto~Giovanni Augusto Oliveira Cardoso~BRA~MEI~~1989-9-5~177~D~60~61~10~2027
Max Alves~Max Alves da Silva~BRA~MEI~~2001-5-12~175~E~60~60~22~2027~~CUI
Mancha~Gianluca Piola Minozzo~BRA~LE~~2001-2-13~178~E~59~60~6~2026
Gabriel Werner~~BRA~GOL~~2003-7-14~191~~59~63~14~2027
Bruno Matias~Bruno Matias dos Santos~BRA~MC~~1999-2-24~172~D~59~60~16~2026
Everton~Everton Souza da Cruz~BRA~LD~~1995-4-10~181~D~59~60~26~2026~957,14,0,0,0,0,0,0,1,1,0,5,1
Rosivan~Rosivan Macedo Soares~BRA~MC~~2000-3-20~175~~58~59~55~2027
Fernando~Fernando Augusto Pereira Bueno Júnior~BRA~LE~~1999-9-14~181~~58~58~12~2029
Vinicius Balieiro~Vinicius Balieiro Lourenço de Carvalho~BRA~VOL~~1999-5-28~177~D~58~58~17~2026
Kauan Faria~Kauan Faria Gomes~BRA~ZAG~~2003-4-7~191~D~56~57~21~2026
Matheus Aurélio~Matheus Aurélio Palhares Guimarães~BRA~GOL~~1999-6-23~184~D~56~57~30~2027~~=Tombense FC
Túlio Eduardo~Túlio Eduardo Silva de Oliveira~BRA~ATA~~2004-10-27~187~~55~58~9~2029
Miguel Carvalho~Miguel Carvalho Vianna~ESP~MEI~~2005-3-9~183~E~55~59~80~2028~520,18,0,0,0,0,0,0,1,1
David Antunes~David Antunes da Silva~BRA~MC~VOL~2005-8-17~178~D~52~56~19~2028
Vinicius Eduardo~Vinicius Eduardo de Almeida Gomes da Silva~BRA~ZAG~~2005-2-18~~D~52~57~35~2026`);
T('CRB', 58, 'Eduardo Barroca', `
Luiz Phellype~Luiz Phellype Luciano Silva~BRA~ATA~~1993-9-27~188~D~68~68~19~
Dadá Belmonte~Adailson Freire Pereira da Silva~BRA~PD~PE~1997-2-8~166~D~61~62~97~
Bressan~Matheus Simonete Bressaneli~BRA~ZAG~~1993-1-15~185~D~60~61~22~2027~960,13,1,0,1,0,0,0,0,0,0,2,1
Lucas Lovat~~BRA~LE~~1997-1-15~184~E~60~61~36~2026~622,13,2,1,0,0,1,0,0,0,0,2
Guilherme Pato~Guilherme Nunes Rodrigues~BRA~PE~~2001-2-17~164~D~59~60~11~
Kevin~Kevin Peterson dos Santos Silva~BRA~LD~~1997-9-7~174~~57~58~2~2027
Reverson~Reverson Valuarth Paiva Silva~BRA~LE~~1997-2-2~175~~57~57~6~
Douglas Baggio~Douglas Baggio de Oliveira Costa~BRA~ATA~~1995-2-2~172~~57~58~7~
Matheus Albino~Matheus Albino Carneiro~BRA~GOL~~1995-2-4~192~~57~58~12~2028
Thiaguinho~Thiago Fernandes Rodrigues~BRA~PD~PE~2001-3-13~170~E~57~58~17~2027
Crystopher~~BRA~MC~~2001-7-5~~~56~57~8~2027
Pedro Castro~Pedro Henrique de Castro Silva~BRA~MC~~1993-2-5~183~~56~56~21~
Fábio Alemão~Fábio Augusto Schirmann~BRA~ZAG~~1996-10-8~184~~56~57~27~
Luizão~Luiz Gustavo Novaes Palhares~BRA~VOL~~1998-2-20~184~D~56~57~50~~650,10,0,0,0,0,0,0,0,0,0,2
Mikael~Mikael Filipe Viana de Sousa~BRA~ATA~PE~1999-5-28~184~E~56~57~28~2027
Saymom~~BRA~PE~~1997-12-22~~~56~57~99~
Danielzinho~Daniel Sampaio Simões~BRA~VOL~~1996-1-11~173~~55~55~10~2026
Estêvão~Estêvão Barreto de Oliveira~BRA~MEI~MC~2002-2-3~176~E~55~55~26~
Henri~Henri Marinho dos Santos~BRA~ZAG~~2002-2-19~191~~55~56~44~2027
Cândido~~BRA~GOL~~1999-10-20~~~55~55~~
Patrick de Lucca~Patrick de Lucca Chaves de Oliveira~BRA~VOL~~2000-3-2~180~D~55~56~45~
Fábio Henrique~~BRA~GOL~~2001-6-14~~~54~55~23~
Hereda~Diogo Hereda da Silva~BRA~LD~~1998-9-20~178~D~54~55~32~2026~850,11,0,0,0,0,0,0,1,1,0,1
João Neto~João Batista da Cruz Santos Neto~BRA~ATA~~2003-7-10~181~E~54~56~9~2027~~FLU
Vinícius Nunes~~BRA~ATA~~2003-4-8~~~54~57~20~
Léo Campos~~BRA~LD~~2000-8-7~~~54~54~77~
Anderson Dias~~BRA~MC~~1999-9-26~~~54~55~~
Geovane~Geovane da Silva de Souza~BRA~MC~VOL~1999-3-2~170~E~53~53~18~2027~523,9,1~=Epitsentr Kamyanets-Podilskyi
Ygor Catatau~Ygor de Oliveira Ferreira~BRA~PD~MEI~1995-7-1~183~~53~54~95~2027
Lyncon~Lyncon Correa Gonçalves~BRA~ZAG~~2005-5-7~186~D~51~58~33~2027~~VAS`);
T('CRI', 62, 'Umberto Louzer', `
César Martins~César Henrique Martins~BRA~ZAG~~1992-12-28~190~D~68~68~37~
Jhonata Robert~Jhonata Robert Alves da Silva~BRA~PD~PE,MEI~1999-10-26~179~D~63~64~10~2027
Diego Gonçalves~~BRA~PE~~1994-9-22~183~D~63~64~77~2026
Fellipe Mateus~Fellipe Mateus de Sena Araújo~BRA~MEI~~1991-2-12~178~~62~62~7~2026
Jean Irmer~Jean Carlos de Souza Irmer~BRA~VOL~~1994-9-26~183~D~62~62~41~2026
Rodrigo~Rodrigo Fagundes de Freitas~BRA~ZAG~~1987-3-10~187~~61~62~3~2027
Luciano Castán~Luciano Castán da Silva~BRA~ZAG~~1989-9-13~187~~61~62~4~2026
Ronald~Ronald dos Santos Lopes~BRA~VOL~~1997-6-18~171~D~61~62~14~2027~2017,36,0,0,0,0,0,0,2,1,0,8~VIT
Marcelo Hermes~~BRA~LE~~1995-2-1~177~E~61~61~22~2026~1858,22,2,0,0,0,0,0,5,3,1,3
Cauê~Cauê Vinícius dos Santos~BRA~ATA~~2002-11-16~184~D~61~61~88~2028~1011,27,2,0,0,0,0,0,0,0,0,5,1
Romarinho~José Romário Silva de Souza~BRA~PD~PE~1994-3-1~168~D~61~62~11~~897,26,2,0,0,0,0,0,1,1
Bruno Alves~Bruno Fabiano Alves~BRA~ZAG~~1991-4-16~185~~60~61~34~2027
Eduardo~Eduardo Jacinto de Biasi~BRA~VOL~~1997-1-9~178~D~60~61~5~
Nicolas~Nicolas Godinho Johann~BRA~PD~~1989-10-4~180~~60~61~9~2026
Thales~~BRA~PE~~1997-12-16~~~60~61~19~
Alisson~Alisson Machado dos Santos~BRA~GOL~~1995-6-8~188~~59~60~1~2026
Yuri Tanque~Yuri Jonathan Vitor Coelho~BRA~ATA~PD~1998-6-12~185~D~59~60~33~2026~875,14,8,1,5,0,0,0,0,0,0,4
Marcinho~Márcio Almeida de Oliveira~BRA~LD~~1996-5-16~178~~58~58~6~2027
Octávio Henrique~~BRA~ZAG~~2003-4-26~~~57~60~30~
Rômulo Júnior~Rômulo Helberte Pereira Júnior~BRA~ZAG~~2004-1-31~183~D~57~64~47~2027~~CAM
Airton~Airton Moraes Michellon~BRA~GOL~~1994-5-29~188~~56~56~32~
Thiaguinho~~BRA~MC~~2002-5-26~~~56~56~50~
Pedro Santos~~BRA~GOL~~2002-6-6~~~56~57~70~
Gui Lobo~~BRA~VOL~~2004-3-19~~~56~59~8~
Waguininho~Wagner da Silva Souza~BRA~ATA~~1990-1-30~178~~56~57~13~
João Carlos~João Carlos Barros Lopes~BRA~ATA~~2001-6-21~168~~56~56~21~2026
Rómulo Otero~Rómulo Otero Vásquez~VEN~MEI~~1992-11-9~166~~56~56~91~2027~~NAC
Willean Lepo~Willean Bernardo Willemen~BRA~LD~VOL~1997-1-16~182~~55~56~97~2027~~VIT
Ruan Carvalho~~BRA~ZAG~~2003-4-21~~~55~58~43~
Hiago Alves~~BRA~ZAG~~2004-2-11~~~54~57~31~`);
T('CUI', 62, 'Eduardo Barros', `
João Basso~João Othavio Basso~BRA~ZAG~~1997-1-13~187~D~68~69~13~~565,8,1,0,0,0,0,0,0,0,0,2
Marcelo Carné~Marcelo Henrique Passos Carné~BRA~GOL~~1990-2-6~189~D~68~69~31~
Pedro Henrique~Pedro Henrique Alves de Almeida~BRA~ATA~~1996-11-8~188~E~67~67~96~
Pepê~João Pedro Vilardi Pinto~BRA~MC~MEI~1998-1-6~183~D~66~68~8~2027~649,14,0,0,0,0,0,0,0,0,0,3,1~VIT
Ramon~~BRA~PE~~1997-12-18~~~62~63~7~2027
Fábio Gomes~Fábio Roberto Gomes Netto~BRA~ATA~~1997-5-25~192~D~61~62~90~
Eliel~Eliel Chrystian Pereira Silva~BRA~PE~~2003-1-26~175~~61~66~11~2027
Gustavo Busatto~~BRA~GOL~~1990-10-23~190~~60~60~12~
Raul~Raul Lô Gonçalves~BRA~MC~~1996-7-11~180~~60~61~30~2027~~CAP
Raylan~Raylan Reis Ferreira~BRA~LD~~2000-3-10~185~~60~61~37~2027
Marcos Júnior~Marcos Júnior Lima dos Santos~BRA~MEI~PE~1993-1-19~167~~59~59~23~
Tarcísio~~BRA~LE~~1997-11-27~~~59~59~59~
Kauan Cristtyan~~BRA~PE~~1997-12-8~~~59~60~41~
Vitor Mendes~Vitor Mendes Alves~BRA~ZAG~~1999-2-13~186~~58~58~4~
Calebe~~BRA~VOL~~2003-3-7~~~58~61~5~
Rodrigo Rodrigues~Rodrigo Antônio Rodrigues~BRA~ATA~~2000-4-21~174~~58~58~27~2027~~MIR
Jean Dias~Jean Dias da Costa~BRA~PE~~1990-10-22~170~~58~59~77~
João Carlos~João Carlos Heidemann~BRA~GOL~~1988-4-6~190~~57~58~1~2026
Igor Inocêncio~Igor Inocêncio de Oliveira~BRA~LD~~1998-4-20~181~~57~57~2~
Eric Melo~Eric Almeida de Melo~BRA~LE~~2000-8-7~180~E~57~58~14~
Lorenzo~~BRA~ZAG~~2003-4-7~~~57~60~36~
Vinícius Peixoto~~BRA~ATA~~2002-5-12~~~57~58~29~
Luiz Otávio~Luiz Otávio Alves Marcolino~BRA~VOL~~1997-3-18~174~~56~56~97~
Wesley Dias~Wesley Dias Claudino~BRA~VOL~~1995-6-22~181~D~55~55~70~
Luis Soares~~BRA~ZAG~~2004-3-1~~~53~57~91~
Weverson~~BRA~VOL~~2004-2-15~~~52~56~53~
David Miguel~David Miguel de Souza Arcanjo~BRA~MEI~~2007-3-11~181~~49~57~20~2028`);
T('AFE', 54, 'Rogério Corrêa', `
Felipe Rodrigues~Felipe Rodrigues dos Santos~BRA~LD~~1995-10-31~183~D~60~62~22~2026
Pedro Vitor~Pedro Vitor Ferreira da Silva~BRA~PE~MEI~1998-3-20~177~E~57~58~~
Guilherme Ferreira~~BRA~ZAG~~1999-12-2~194~D~55~56~4~2027
Ricardinho~Ricardo Ribeiro de Lima~BRA~VOL~~1989-3-27~174~~54~54~5~2026
Fábio Rampi~Fábio José Rampi~BRA~GOL~~1989-1-23~184~~53~54~12~
Erik~~BRA~ZAG~~2002-5-27~~~52~53~3~
Rhuan~Rhuan Ferreira Ramos~BRA~LE~~2000-10-18~177~~52~53~6~
David Souza~~BRA~MC~~2000-7-20~~~52~52~20~
Denilson~~BRA~PD~~1999-9-5~~~52~53~28~
Eduardo Oliveira~~BRA~LD~~1999-9-12~~~52~53~29~
Raoni~~BRA~MC~~2000-7-21~~~52~52~30~
Alencar~Rodrigo Souza Santos~BRA~VOL~~2002-8-7~178~~51~51~8~2027
Albano~Albano Sehn Neto~BRA~MEI~~1997-6-9~178~~51~51~10~2027
Vitor Barreto~Vitor Prado Barreto~BRA~ATA~~2000-4-1~182~~51~51~11~2027
Gustavo Medina~Gustavo dos Santos Silva Medina~BRA~ZAG~~2001-7-9~184~~51~52~13~2026
Thiago Montelo~~BRA~ATA~~2001-6-18~~~51~52~19~
Vinicius Kauê~Vinicius Kauê Ribeiro Ferreira~BRA~LE~~2003-3-1~~~51~55~26~
Zé Vitor~José Vitor Geminiano Cavalieri~BRA~ZAG~~2002-6-10~192~~51~51~40~2029
Alan Stence~Alan Matheus Stence~BRA~MEI~~2002-7-3~184~~51~51~21~
Pedro Estevam~~BRA~ATA~~2002-5-27~~~51~51~33~
Denis Júnior~Denis de Oliveira Aguiar Júnior~BRA~GOL~~1998-8-10~189~D~50~50~31~
Jhonatan Garcia~Jhonatan Garcia da Silva~BRA~MEI~~2004-2-14~177~~50~55~14~
Igor Henrique~Igor Henrique Martins Machado~BRA~VOL~~1991-12-20~183~~50~50~27~
Douglas Skilo~~BRA~ATA~~2003-4-27~~~50~53~36~
Gadu~~BRA~ZAG~~2002-5-14~~~50~51~39~
Lucas Rodrigues~~BRA~ZAG~~2004-3-2~~~49~53~2~
Fábio Soares~Fábio Soares dos Santos~BRA~PE~ATA~2004-12-3~178~D~49~53~7~2027
Juninho~Eduardo José Barbosa da Silva Júnior~BRA~MEI~~1995-9-3~175~~49~49~77~
Maranhão~Guilherme da Silva Barbosa~BRA~ATA~~1996-4-1~183~~49~49~99~2027~~GUA
Igor~~BRA~GOL~~2004-2-10~~~47~51~24~`);
T('GOI', 62, 'Mozart', `
Rodrigo Soares~Rodrigo Alves Soares~BRA~LD~~1992-12-26~176~D~70~72~2~
Lucas Ribeiro~Lucas Ribeiro dos Santos~BRA~ZAG~~1999-1-19~190~D~64~64~14~2026
Djalma Silva~Djalma Antônio da Silva Filho~BRA~LE~~1994-9-19~180~E~63~63~54~2026~1858,23,1,0,0,0,0,0,3,1,0,3
Thiago Rodrigues~Thiago Rodrigues de Oliveira Nogueira~BRA~GOL~~1988-10-20~190~~62~63~1~
Felipe Clemente~~BRA~PE~~1998-10-27~~~61~62~11~2027
Anselmo Ramon~Anselmo Ramon Alves Herculano~BRA~ATA~~1988-6-23~182~~60~60~9~
Kadu Sousa~Carlos Eduardo de Sousa Leopoldino~BRA~PE~~2002-3-3~181~~60~61~40~2029
Luiz Felipe~Luiz Felipe do Nascimento dos Santos~BRA~ZAG~~1993-10-9~187~~59~59~3~
Juninho~Adilson dos Anjos Oliveira~BRA~VOL~~1987-10-23~171~~59~59~8~2026
Lucas Lima~Lucas Rafael Araújo Lima~BRA~MEI~~1990-7-9~175~E~59~60~10~~2563,33,4,1,0,0,0,0,6,2,3,11,0,11
Esli García~Esli Samuel García Cordero~VEN~PD~~2000-7-14~165~~59~59~15~2026
Lourenço~João Paulo Ferreira Lourenço~BRA~MC~~1997-9-7~169~D~59~60~97~~1382,33,2,0,1,0,0,0,1,0,1,4
Halerrandrio~~BRA~PE~~1998-11-23~~~59~59~77~
Ramon Menezes~Ramon Menezes Roma~BRA~ZAG~~1995-5-3~186~D~58~59~4~2027~1878,23,1,0,1,0,0,0,0,0,0,5,1~SPO
Filipe Machado~Luiz Filipe da Rosa Machado~BRA~MC~~1996-1-20~174~~58~58~5~2026
Nicolas Vichiatto~Nicolas Vicchiato da Silva~BRA~LE~~1997-2-24~175~E~58~58~6~~590,13,0,0,0,0,0,0,0,0,0,1
Luisão~Luís Fellipe Campos Dória~BRA~ZAG~~2003-9-9~192~D~58~62~25~2027~~SAN
Marcos Vinícius~Marcos Vinícius da Silva Santos~BRA~LD~~1997-3-26~176~D~58~59~63~~516,9,0,0,0,0,0,0,1,1,0,2
Murilo Câmara~~BRA~ZAG~~2001-6-13~~~58~58~29~
Danilo Cunha~~BRA~LE~~1998-10-1~~~58~59~66~
Ezequiel Ribeiro~~BRA~GOL~~2000-7-19~~~57~58~41~
Tadeu~Tadeu Antônio Ferreira~BRA~GOL~~1992-2-4~184~~62~62~23~2029
Jean Carlos~Jean Carlos Alves Ferreira~BRA~MEI~~2005-5-8~175~~56~64~21~2028
Wellington Rato~Wellington Soares da Silva~BRA~MEI~~1992-6-28~172~~56~56~27~2027
Gegê~Geirton Marques Aires~BRA~MEI~~1994-1-28~175~~56~56~28~~~CRB
Pedrinho~Pedro Junqueira de Oliveira~BRA~ATA~~2004-3-23~175~~55~59~17~2027
Baldória~~BRA~VOL~~2003-3-13~~~55~58~55~
Cadu~Carlos Eduardo Amaral Pereira de Castro~BRA~ATA~~2004-5-24~179~D~55~59~18~2027~~CAM
Lucas Rodrigues~Lucas Rodrigues Moreira Costa~BRA~VOL~~2007-10-29~180~~50~59~35~2029
Brayann~~BRA~VOL~~2005-1-8~~~50~55~88~`);
T('ILI', 51, 'Dyego Coelho', `
Miguel Bianconi~Miguel Antônio Bianconi Kohl~BRA~ATA~~1992-5-14~191~D~61~62~9~
Alef~Alef dos Santos Saldanha~BRA~VOL~MC~1995-1-28~186~D~59~60~~
Gustavo Bochecha~Gustavo Costa da Silva Machado~BRA~MEI~~1996-6-8~173~~52~53~11~
Ronaldo Henrique~Ronaldo Henrique Ferreira da Silva~BRA~VOL~~1994-6-27~177~~51~51~5~
Vitor Leque~Vitor Benedito Leque da Silva~BRA~PE~~2001-1-19~174~~51~52~19~
Lucas Buchecha~~BRA~MEI~~1997-12-7~~~51~52~25~
Marco Antônio~Marco Antônio Rosa Furtado Júnior~BRA~MEI~~1997-10-1~172~~51~52~26~
Gabriel Santiago~Gabriel Santiago Oliveira~BRA~PE~~2000-2-5~170~~51~51~27~
Saulo~Saulo Squarsone Rodrigues dos Santos~BRA~GOL~~1985-8-10~191~~50~51~1~
Yan Silva~~BRA~LD~~2001-7-10~~~50~51~2~
Lucas Santos~~BRA~LD~~2001-7-1~~~50~51~4~
Juan Tavares~Juan Pablo Vilela Tavares~BRA~LE~~2002-4-25~179~~50~51~22~
Gabriel Dias~Gabriel Dias de Oliveira~BRA~LD~VOL~1994-5-10~179~~50~50~21~
Emerson Santos~Emerson Gustavo Pinto dos Santos~BRA~VOL~~1992-2-27~178~~50~50~31~
João Victor~João Victor da Silva Oliveira~BRA~LE~~2002-4-6~~~49~49~6~2027
Pedro Nagel~~BRA~GOL~~2000-7-18~~~49~50~12~
Romarinho~~BRA~MC~~2000-8-11~~~49~50~35~
Rafael Oller~Rafael Oller Pereira~BRA~MEI~~1995-2-24~178~~49~49~7~
Nassom~~BRA~LD~~2000-8-18~~~49~50~14~
Claudinho~Cláudio Henrique Paiva Porfirio~BRA~ATA~~2000-11-18~167~~48~48~10~
Renan~Renan Silva Bragança~BRA~GOL~~1997-11-14~186~~48~48~24~2027
Robson~Robson Ernandes da Silva Junior~BRA~ZAG~~1993-4-6~185~~48~48~30~
Robinho~Robson José Brilhante Martins~BRA~ATA~~1998-10-20~176~~47~48~16~
Cristiano Vidal~Cristiano da Silva Vidal~BRA~LD~~1996-8-23~174~~47~48~28~
César Morais~~BRA~ZAG~~2003-3-8~~~46~48~~
Léo Paraíso~~BRA~ZAG~~2004-3-24~~~45~48~34~
Alemão~Fagner Ironi Daponte~BRA~ZAG~LD~1990-10-18~186~~45~45~44~2027
Richard~~BRA~ATA~~2004-3-4~~~45~49~32~
Felipe Saraiva~Felipe Saraiva de Souza Silva~BRA~ATA~~1998-3-9~172~~45~45~98~
Getúlio~Getúlio Wandelly Silva Timoteo~BRA~ATA~~1997-6-10~186~~45~45~99~2027`);
T('INT', 75, '', `
Alexandro Bernabei~Alexandro Ezequiel Bernabei~ARG~LE~~2000-9-24~169~E~75~76~26~2028~3868,45,4,0,0,0,0,2,5,2,0,14,2
Sergio Rochet~Sergio Ramón Rochet Álvarez~URU~GOL~~1993-3-23~189~D~74~75~1~2026~2700,31,0,0,0,0,0,0,0,0,0,1
Alan Patrick~Alan Patrick Lourenço~BRA~MEI~MC~1991-5-13~177~D~74~75~10~2027~3486,44,14,7,0,0,0,1,7,0,3,7,0,41
Johan Carbonero~Johan Stiven Carbonero Balanta~COL~PE~~1999-7-20~170~D~73~74~7~2029~2589,40,9,1,0,0,0,4,5,0,0,9,1
Bruno Gomes~Bruno Gomes da Silva Clevelário~BRA~LD~VOL~2001-4-4~175~D~73~74~15~2027~2423,32,0,0,0,0,0,0,2,0,0,4
Kayky~Kayky da Silva Chagas~BRA~PD~PE~2003-6-11~175~E~72~75~11~2027~1092,39,1,0,0,0,0,0,2,0,0,2~BAH
Niclas Eliasson~Per Niclas Eliasson Santana~SUE~PD~PE~1995-12-7~178~E~72~73~17~2027~2521,50,5,0,0,0,0,1,9,4,2,3~=AEK Atenas
Vitinho~Vitor Hugo Naum dos Santos~BRA~PE~~1999-4-1~180~D~72~74~28~2030~2876,44,5,0,0,0,0,2,4,1,0,8
Guillermo Maripán~Guillermo Alfonso Maripán Loayza~CHI~ZAG~~1994-5-6~193~D~71~72~3~2028~4626,58,3,0,2,0,0,0,1,0,0,10,1,2
Anthoni~Anthoni Spier Souza~BRA~GOL~~2002-1-23~193~D~71~72~12~2029~2158,25
Matheus Cunha~Matheus Cunha Queiroz~BRA~GOL~~2001-5-24~193~D~71~72~23~2027~748,9,0,0,0,0,0,0,1,0,0,1~CRU
Victor Gabriel~Victor Gabriel da Conceição Ribeiro~BRA~ZAG~~2004-4-28~185~E~71~74~41~2029~2285,29,2,0,2,0,0,0,0,0,0,7
Rodrigo Villagra~Rodrigo Román Villagra~ARG~VOL~MC~2001-2-14~178~D~70~71~5~~1614,24,0,0,0,0,0,0,0,0,0,3~=CSKA Moscou
Matheus Bahia~Matheus Bahia Santos~BRA~LE~~1999-8-11~181~E~69~71~6~2027~3159,38,0,0,0,0,0,0,1,0,0,8
Alerrandro~Alerrandro Barra Mansa Realino de Souza~BRA~ATA~~2000-1-12~176~D~69~70~9~2027~1900,45,5,0,0,0,0,1,4,0,0,3~=CSKA Moscou
Ronaldo~Ronaldo da Silva Souza~BRA~VOL~~1996-10-23~179~D~69~70~16~2026~1102,23,1,0,0,0,0,0,0,0,0,5,1
Thiago Maia~Thiago Maia Alencar~BRA~VOL~MC~1997-3-23~180~E~69~70~29~2026~2130,41,2,0,0,0,0,0,1,0,0,3,0,2
Antonio Sanabria~Arnaldo Antonio Sanabria Ayala~PAR~ATA~PE~1996-3-4~182~D~68~69~19~2029~2388,53,3,0,2,0,0,0,2,0,1,4,0,3
Braian Aguirre~Braian Nahuel Aguirre~ARG~LD~~2000-7-28~175~D~68~69~35~2028~2863,42,2,0,0,0,0,0,1,1,0,5
Calebe~Calebe Gonçalves Ferreira da Silva~BRA~MEI~~2000-4-30~172~E~66~67~30~2027~1119,28,1,0,1,0,0,0,0,0,0,5~FOR
Félix Torres~Félix Eduardo Torres Caicedo~EQU~ZAG~~1997-1-11~187~D~64~65~4~2027~1780,25,1,0,0,0,0,0,0,0,0,4~COR
Bruno Henrique~Bruno Henrique Corsini~BRA~MC~~1989-10-21~180~D~64~66~8~2026~2322,44,2,0,0,0,0,0,1,0,0,2,1,4
Juninho~José Carlos Ferreira Júnior~BRA~ZAG~~1995-2-1~187~E~64~64~18~2027~2481,39,1,0,0,0,0,0,1,1,0,6
Paulinho~Paulo Lucas Santos Paula~BRA~MC~VOL~1997-1-8~173~D~64~64~27~2027~1010,24,0,0,0,0,0,0,0,0,0,6
Gabriel Mercado~Gabriel Iván Mercado~ARG~ZAG~~1987-3-18~181~D~58~60~25~2026~2176,25,2,0,2,0,0,0,0,0,0,8,0,5`);
T('MAR', 51, 'Rodrigo Chipp', `
Guilherme Pira~Guilherme Henrique Silva Gonçalves~BRA~PE~~2000-7-7~177~~52~53~10~
Danielzinho~~BRA~MEI~~1997-12-9~~~52~53~11~
Gabriel Affonso~Gabriel Affonso de Jesus~BRA~GOL~~1998-11-15~195~~51~52~1~2027
Neto~~BRA~GOL~~1998-11-25~~~51~51~25~
Edison Negueba~Edison Custódio dos Santos~BRA~PE~PD~2000-10-24~167~D~51~52~7~2029
Julio Rodrigues~~BRA~PE~~1997-12-8~~~51~52~19~
Kelvi Gomes~~BRA~VOL~~2002-10-17~182~D~50~50~5~
Adeílson Maranhão~~BRA~MC~~2002-5-22~~~50~50~8~
Jonathan~~BRA~LE~~1998-11-11~~~50~51~18~
Ronald Camarão~~BRA~PE~~1998-10-8~~~50~51~21~
Pedrinho~~BRA~PE~~1999-10-20~~~50~51~35~
Gabriel Souza~~BRA~LD~~2002-12-25~182~D~49~50~2~2027~~=Cianorte FC
Giovane Gomes~Giovane Gomes da Silva~BRA~ATA~~1995-3-20~188~~49~50~9~
Romário~~BRA~GOL~~2000-8-6~~~49~50~12~
Rian Patric~~BRA~PD~~2001-7-9~~~49~49~16~
Paulinho~~BRA~MC~~2001-7-1~~~49~49~23~
Ronald Carvalho~~BRA~LD~~2000-8-12~~~49~50~30~
Jesiel~Jesiel Cardoso Miranda~BRA~ZAG~~1994-3-5~186~D~49~50~44~
Keven~~BRA~ZAG~~2003-4-7~~~48~51~13~
Felipe~~BRA~ZAG~~2003-4-26~~~48~50~14~
Lucas Bonifácio~~BRA~MC~~2001-6-15~~~48~49~28~
Serginho~Sérgio Ricardo dos Santos Júnior~BRA~MEI~ATA~1990-12-3~166~~47~48~37~2027
Thiago Rosa~~BRA~ZAG~~2004-3-23~~~46~50~6~
Rafinha~~BRA~MEI~~2002-11-18~173~D~46~47~77~2027
Caíque~Caíque Calito Fernandes Costa~BRA~ATA~~2000-7-3~189~~45~46~99~2027~~=Tombense FC
Bruno Cheron~~BRA~VOL~~2004-2-11~~~44~48~20~
Gabriel Santos~~BRA~ZAG~~2005-1-7~~~44~48~3~
Wendel Lomar~~BRA~ZAG~~2005-2-27~~~44~49~4~2027
Iago Santana~~BRA~ATA~~2004-2-10~~~44~48~17~
Raí Natalino~~BRA~ATA~~2005-2-27~~~43~48~29~`);
T('NAU', 57, 'Bruno Pivetti', `
Vinícius~Vinícius Santos Silva~BRA~PE~~1993-8-3~180~D~69~70~7~2027
Muriel~Muriel Gustavo Becker~BRA~GOL~~1987-2-14~190~E~66~66~1~
Auremir~Auremir Evangelista dos Santos~BRA~LD~VOL~1991-9-10~174~D~63~65~5~
Jean Carlos~Jean Carlos Vicente~BRA~MEI~MC~1992-2-15~178~E~63~64~10~2027~850,24,2,0,0,0,1,1,2,0,1,2
Ryan Carlos~Ryan Carlos Santos de Sousa~BRA~LE~~2002-5-14~172~E~58~59~6~~844,15,0,0,0,0,0,0,0,0,0,2
Arnaldo~Arnaldo Manoel de Almeida~BRA~LD~~1992-4-15~173~~57~58~2~
Victor Andrade~Victor Andrade Santos~BRA~PE~PD~1995-9-30~171~D~56~57~11~
Paulo Sérgio~Paulo Sérgio Luiz de Souza~BRA~ATA~~1989-6-11~181~~55~55~9~
Luiz Claudio~~BRA~PD~~1999-9-7~~~55~56~16~
Igor Fernandes~Igor Fernandes da Silva Araújo~BRA~LE~~1992-6-6~183~~55~56~23~
Índio~~BRA~LD~~1999-9-20~~~55~55~13~
Felipe Redaelli~~BRA~MEI~~1998-10-4~~~55~56~21~
Léo Oliveira~~BRA~MC~~2000-8-27~~~54~55~15~
Patricio Núñez~~ARG~MC~~2001-7-4~~~54~54~22~
Benjamín Borasi~Benjamín Manuel Borasi~ARG~ATA~~1997-11-11~170~~54~54~24~2027~~=CA Sarmiento (Junín)
Júnior Todinho~Geremias Ribeiro Junior~BRA~ATA~~1993-12-13~182~~54~54~29~
Gustavo Henrique~~BRA~LD~~1999-9-12~~~54~54~46~2027
Reginaldo~Reginaldo Lopes de Jesus~BRA~LD~~1993-2-22~174~D~54~55~93~~1482,22,0,0,0,0,0,0,3,2,0,1
Wenderson~Wenderson da Silva Costa Ferreira~BRA~VOL~~1998-6-7~177~~53~53~8~
Mateus Silva~Mateus Ferreira da Silva~BRA~ZAG~~1995-7-3~192~~53~53~25~
Gastón Guruceaga~Gastón Guruceaga Fagúndez~URU~GOL~~1995-3-15~194~E~53~53~55~
Léo Honorio~~BRA~GOL~~2000-8-19~~~53~54~~
Derek~Derek Freitas Ribeiro~BRA~PD~~1997-12-2~185~~53~54~72~2027~~ACG
Wanderson~Wanderson Camelo Viana~BRA~ZAG~~1994-10-24~187~~52~52~34~
Luiz Paulo~~BRA~ZAG~~2002-5-19~~~52~52~60~
Betão~~BRA~ZAG~~2004-3-26~~~51~55~3~
Matheus Ribeiro~Matheus Antunes Ribeiro~BRA~LD~~1993-10-23~178~~51~51~14~
Luiz Felipe~~BRA~VOL~~2005-1-23~~~48~53~27~
Kauã Maranhão~~BRA~ATA~~2005-2-24~~~48~53~19~
Samuel~~BRA~VOL~~2004-3-2~~~48~52~41~`);
T('OPE', 57, 'Luizinho Lopes', `
Gabriel Boschilia~~BRA~MEI~MC~1996-3-5~172~E~68~68~10~2027
William Klaus~~BRA~ZAG~~1994-1-11~187~D~63~63~4~2027
Vinícius Mingotti~Vinicius Alessandro Mingotti~BRA~ATA~~2000-1-7~184~D~60~61~9~2026
Aylon~Aylon Darwin Tavella~BRA~ATA~PE~1992-4-7~180~D~57~57~11~~787,23,2,0,0,0,0,0,0,0,0,4
Vagner~Vagner da Silva~BRA~GOL~~1986-6-6~185~D~57~58~33~
Índio~~BRA~MC~~1999-9-19~~~56~57~5~
Edwin Torres~~COL~PD~~1997-11-29~183~D~56~57~29~~1119,18,5,0,1,0,0,0,3,0,0,5
Renan Gustavo~~BRA~LE~~1997-12-24~~~56~57~34~
Dudu Mosconi~~BRA~MEI~~1998-11-19~~~56~57~28~
Elias Curzel~Elias Martello Curzel~BRA~GOL~~1995-7-12~186~~55~55~1~
Mikael Doka~Antonio Mikael Rodrigues Brito~BRA~LD~PD~2000-1-24~170~D~55~55~2~2027~2271,26,3,1,0,0,1,1,7,2,3,2
Moraes Júnior~Onitlasi Júnior de Moraes Rodrigues~BRA~LE~~1997-10-3~170~~55~55~6~2027
Talles~~BRA~GOL~~1998-10-3~~~55~56~12~
Matheus Trindade~Matheus Trindade Gonçalves~BRA~MC~~1996-3-6~181~~55~55~39~
Ángel Torres~Ángel Yesid Torres Quiñones~BRA~PD~PE~2000-4-6~182~E~55~56~7~2027~601,13,0,0,0,0,0,0,1~=Dinamo de Kiev
Juan Zuluaga~Juan Pablo Zuluaga Estrada~COL~VOL~LD~1993-6-15~176~~54~54~8~2027
José Cuenú~~COL~ZAG~~1995-2-17~192~D~54~55~22~
João Gabriel~~BRA~ZAG~~2001-6-18~~~54~54~23~
Charles Raphael~Charles Raphael de Almeida~BRA~VOL~ZAG~1995-4-10~184~~54~55~32~
Maxwell~Emaxwell Souza de Lima~BRA~PE~~1995-2-11~178~~54~55~77~
Pablo~Pablo Felipe Teixeira~BRA~ATA~PD~1992-6-23~185~D~54~54~92~~1056,21,3,0,1,0,0,0,1,0,0,1
Gabriel Feliciano~~BRA~ZAG~~2002-5-27~~~53~54~27~
Maguinho~Magno José da Silva~BRA~LD~~1993-1-6~169~~52~52~26~
Vinícius Diniz~~BRA~VOL~~2003-3-9~~~52~55~20~
Pedro Vilhena~Pedro Veronez Vilhena~BRA~MEI~~2002-2-18~174~~52~52~30~
Joseph~~BRA~LD~~2001-7-4~~~52~53~43~
Caio Dantas~Caio Henrique da Silva Dantas~BRA~ATA~~1993-2-19~177~~52~52~99~
Neto Paraíba~~BRA~VOL~~2004-2-9~~~48~52~88~`);
T('REM', 65, 'Eduardo Baptista', `
Antonio Galeano~Antonio Javier Galeano Ferreira~PAR~PD~ATA~2000-3-22~170~D~70~71~21~2029~3438,49,7,0,2,0,0,2,3,1,0,3
Leonel Picco~Leonel Marcelo Picco~ARG~VOL~MC~1998-10-22~192~D~69~70~14~2028~1458,24,1,0,0,0,0,0,1,0,0,6
Gabriel Taliari~Gabriel Pereira Taliari~BRA~ATA~~1997-4-13~176~D~67~68~19~2028~2749,40,11,0,1,1,0,1,4,1,0,7
Zé Welison~José Welison da Silva~BRA~VOL~~1995-3-11~177~D~66~66~28~2026~1303,24,0,0,0,0,0,0,0,0,0,6
Ivan~Ivan Quaresma da Silva~BRA~GOL~~1997-2-7~196~D~66~67~97~
Yago Pikachu~Glaybson Yago Souza Lisboa~BRA~PD~PE,LD~1992-6-5~169~D~66~68~22~2026~2307,48,4,2,0,0,0,1,2,0,0,3,1,9
João Lucas~João Lucas de Almeida Carvalho~BRA~LD~~1998-3-9~181~D~65~65~2~2027~986,16,0,0,0,0,0,0,0,0,0,4~GRE
Alan Empereur~Alan Pereira Empereur~BRA~ZAG~~1994-3-10~186~E~65~66~~
Alexandre~~BRA~GOL~~1998-10-23~~~62~63~1~
Jajá~Jandir Breno Souza Silva~BRA~PE~PD~1998-11-12~175~D~62~62~7~2028~892,14,4,0,0,0,0,1,1,1,0,1,1
Marlon~Marlon Matheus Lopes do Nascimento~BRA~LE~~1994-2-13~177~~61~62~6~2026
David Braga~David Francisco Trindade Braga~BRA~VOL~~2001-12-11~186~E~61~61~26~2027
Marcelinho~Marcelo Rodrigues Souza~BRA~LD~~1998-7-20~174~D~60~61~79~2026~1206,15,2,0,1,0,0,0,0,0,0,2
Mayk~Mayksilvan da Silva Ferreira~BRA~LE~~1999-8-31~172~E~59~59~77~2027~894,10
Ítalo Carvalho~Ítalo de Carvalho Rocha Lima~BRA~PE~~1996-11-7~183~~59~60~~
Matheus Felipe~Matheus Felipe Santos Nascimento~BRA~ZAG~~1998-11-9~186~~58~58~4~2027
João Victor~~BRA~GOL~~2003-4-2~~~58~61~30~
Tico~Paulo Sérgio da Costa Evangelista Júnior~BRA~PD~PE~2006-9-21~163~E~54~64~61~2028`);
T('SBE', 56, 'Cauan de Almeida', `
Jemerson~Jemerson de Jesus Nascimento~BRA~ZAG~~1992-8-24~184~D~72~73~35~~770,9,1,0,0,0,0,0,0,0,0,3
Léo Jabá~Leonardo Rodrigues Lima~BRA~PD~ATA~1998-8-2~178~D~67~67~98~
Lucas Fernandes~Lucas Fernandes da Silva~BRA~MEI~MC~1997-9-20~175~D~65~65~31~~897,15,0,0,0,0,0,0,0,0,0,1
Pará~Anderson Ferreira da Silva~BRA~LE~~1995-8-23~167~~56~57~6~2027
Hélder Maciel~Hélder Gomes Maciel~BRA~ZAG~~1990-5-24~188~~55~56~3~
Foguinho~Guilherme Seefeldt Krolow~BRA~MC~~1992-6-15~180~~54~55~8~2027
Felipe Garcia~Felipe Garcia Gonçalves~BRA~PE~MEI~1990-11-6~185~~54~55~9~
Lucas Lima~Lucas Eduardo Lima da Silva~BRA~VOL~~2000-7-4~180~D~54~55~14~
Jota~~BRA~LE~~1997-12-22~~~54~55~16~
Lucas Rian~Lucas Rian Santos Oliveira~BRA~PD~~2000-6-3~180~~54~55~7~
Alex Alves~Alex Alves de Lima~BRA~GOL~~1986-11-8~189~~53~54~1~
Romisson~~BRA~MC~~2000-8-26~~~53~53~17~
Léo Lang~~BRA~GOL~~1999-10-21~~~53~54~22~
Fabrício Daniel~Fabrício Daniel de Souza~BRA~PD~ATA~1997-7-23~182~E~53~54~10~
Galdino~~BRA~MC~~2000-8-12~~~53~53~36~
Daniel Davi~~BRA~PE~~1999-10-20~~~53~54~37~2027
Daniel Amorim~Daniel Amorim Dias da Silva~BRA~PE~~1989-9-15~191~~53~53~89~
Matheus Salustiano~Matheus Salustiano Pires~BRA~ZAG~~1993-4-19~182~~52~52~5~2027
Júnior Oliveira~~BRA~GOL~~2002-5-27~~~52~52~12~
Hugo Sanches~Hugo Sanches Nogueira Ribeiro Magalhães~BRA~LD~~1994-7-9~167~~52~53~21~2027
Marcão~Marcos Antonio Almeida Silva~BRA~VOL~~1991-1-14~185~~52~53~77~
Felipe Rodrigues~~BRA~PD~~2000-7-19~~~52~53~20~
Wellington Manzoli~Wellington Gonzaga de Assis Filho~BRA~ZAG~LE~2001-6-5~194~~51~52~25~
Dudu Miraíma~Eduardo da Silva Albuquerque~BRA~VOL~~2000-6-15~173~~51~51~26~2027
Hyoran~Hyoran Kauê Dalmoro~BRA~MEI~~1993-5-25~175~D~51~52~42~2027
Augusto~Augusto de Souza Silva~BRA~ZAG~~1997-4-16~186~~51~51~97~
Echaporã~Luis Otávio de Oliveira~BRA~ATA~~2000-2-17~169~~50~51~27~
Lucas Reis~Lucas dos Santos Reis~BRA~ATA~~2001-6-14~190~~50~50~70~
Rodrigo Andrade~José Rodrigo Andrade Ramos~BRA~VOL~~1997-2-3~174~~50~50~32~
Breno Melo~~BRA~VOL~~2004-2-9~~~48~51~30~2027`);
T('STA', 54, 'Zé Ricardo', `
William Alves~William Augusto Alves Conserva~BRA~ZAG~~1987-4-29~188~D~67~69~4~
Fabinho~Fábio Gonçalves~BRA~VOL~~1986-11-19~180~~55~55~7~
Eurico~Eurico Nicolau de Lima Neto~BRA~VOL~~1994-4-16~182~~54~55~3~
Cassiano Bouzon~~BRA~PE~~1999-10-22~~~54~55~10~
Arilson~Arilson Carlos Alves Baptista~BRA~VOL~~1993-11-30~180~~54~54~8~
Thiago Coelho~Thiago Rodrigues Coelho~BRA~GOL~~1995-5-26~186~~53~54~1~
Pedro Favela~~BRA~MC~~2000-7-17~~~53~54~5~
Matheus Cadorini~Matheus Alfredo Cadorini da Silva~BRA~PD~~2002-9-1~192~~53~53~9~2027
Rokenedy~Rokenedy dos Santos~BRA~GOL~~2002-8-16~190~~53~54~12~
Andrey~Andrey Ramos do Nascimento~BRA~MC~~1998-2-15~175~~53~54~15~
Gabriel Souza~~BRA~GOL~~1997-11-28~~~53~54~25~
Zé Mário~José Mário de Bona~BRA~LE~~1992-2-20~175~~53~54~31~
Tiago Marques~Tiago Marques Rezende~BRA~PE~~1988-3-3~192~~53~53~23~
Renato~José Renato da Silva Júnior~BRA~PD~LD~1990-1-19~175~~52~53~19~
Silva~Adniellyson da Silva Oliveira~BRA~MC~~1995-9-7~177~~52~53~26~
Thiago Ennes~Thiago Ennes Moreira~BRA~LD~~1996-3-5~178~~51~51~2~2027
Matheus Vinícius~~BRA~ZAG~~2001-6-17~~~51~51~13~
Eron~Eronildo dos Santos Rocha~BRA~ATA~~1998-7-16~175~~51~52~28~
Patrick Allan~~BRA~MC~~2002-5-17~~~51~51~20~
João Pedro~~BRA~MC~~2001-6-13~~~51~51~32~
Alex Ruan~Alex Ruan Vasconcelos Ferreira~BRA~LE~~1993-2-5~175~~50~50~6~
Ronald~Ronald Santanna Rodrigues~BRA~PD~~1997-2-5~162~~50~51~17~
Willian Júnior~~BRA~MC~~2003-4-3~~~50~53~18~2027
Alex Sandro~Alex Sandro de Oliveira~BRA~ATA~~1995-8-20~175~~49~49~29~
Matheus Melo~~BRA~VOL~~2004-3-26~~~49~53~11~
Everaldo~Everaldo Silva do Nascimento~BRA~PD~~1994-5-28~172~~49~49~37~
Rodrigues~~BRA~ZAG~~2005-1-20~~~44~48~60~`);
T('SPO', 66, 'Mariano Soso', `
Fernando Sobral~Fernando Pereira do Nascimento~BRA~MC~~1994-12-17~178~D~69~70~88~2028~1548,33,1,0,0,0,0,0,0,0,0,8,0,1
Patrick de Paula~Patrick de Paula Carreiro~BRA~VOL~MC~1999-9-8~180~E~68~69~7~~1164,21,1,0,0,0,0,0,2,0,0,8
Claudinho~Claudio Coelho Salvático~BRA~LD~~2000-9-24~180~D~66~66~27~2027~1013,17,0,0,0,0,0,0,0,0,0,5~VIT
Denis~Denis César de Matos~BRA~GOL~~1987-4-14~188~E~65~65~12~2026
Diego Hernández~Diego Manuel Hernández González~URU~PE~MEI~2000-6-22~175~E~65~66~20~2027
Biel~Luiz Gabriel de Oliveira Fonseca~BRA~MEI~~2002-3-19~182~~64~65~6~2027
Marcelo Benevenuto~Marcelo da Conceição Benevenuto Malaquias~BRA~ZAG~~1996-1-7~180~D~62~62~5~
Habraão~Habraão Lincon do Nascimento Saraiva~BRA~ZAG~~2001-6-26~184~D~62~62~28~2027~~CAP
Neto Pessoa~Altemir Cordeiro Pessôa Neto~BRA~ATA~~1994-5-16~178~E~61~61~19~2027
Willian Oliveira~Willian Osmar de Oliveira Silva~BRA~VOL~~1993-5-16~184~D~61~62~29~2027~1888,30,1,0,1,0,0,0,0,0,0,8,0,3
Chrystian Barletta~Chrystian Amaral Barletta de Almeida~BRA~PD~PE~2001-7-5~178~E~61~62~30~2029~1498,34,2,0,0,0,0,0,0,0,0,2
Edson Lucas~~BRA~LE~~1997-12-22~~~61~62~96~2027
Brenno~Brenno Oliveira Fraga Costa~BRA~GOL~~1999-4-1~188~D~60~61~21~2027~1350,15,0,0,0,0,0,0,0,0,0,2,1
Thiago Couto~Thiago Couto Wenceslau~BRA~GOL~~1999-3-26~188~D~60~61~26~2027~784,9
Kayky Almeida~Kayky Henrique Almeida Brandão~BRA~ZAG~~2005-5-1~185~E~60~64~33~2027~485,7,0,0,0,0,0,0,0,0,0,1~FLU
Raí Lopes~~BRA~LE~~1998-10-2~~~60~61~76~
Marcelo Ajul~~BRA~ZAG~~2002-8-26~187~D~59~59~3~2028
Fábio Matheus~~BRA~MC~~1999-9-20~~~59~60~47~
Augusto Pucci~~BRA~LD~~1999-9-1~~~59~60~68~
Juan Alano~Juan Matheus Alano Nascimento~BRA~PD~~1996-9-2~172~~59~59~8~2027
Felipinho~André Felipe Almeida Santos~BRA~LE~~1997-1-13~177~E~59~60~60~2027
Marlon Douglas~Marlon Douglas de Sales Silva~BRA~PE~~1997-9-15~176~D~57~58~31~
Murilo Rhikman~Murilo Rhikman Alves Pimentel~BRA~VOL~MC~2006-3-13~184~D~56~64~15~2027~~CRU
Patrick~~BRA~ZAG~~2005-2-27~187~D~55~63~63~2027
Rafinha~Rafael Lima da Silva~BRA~ZAG~LE~2006-4-17~180~E~54~63~66~
Kervin Andrade~Kervin Mario Andrade Navarro~VEN~MEI~ATA~2005-4-13~183~D~53~58~80~2027~570,16,0,0,0,0,0,0,2,0,0,4~=Maccabi Tel Aviv
Adriel~Adriel Gomes do Nascimento~BRA~VOL~~2006-7-12~~D~51~58~54~2027`);
T('ABC', 49, 'Rodrigo Santana', `
Thallyson~Thallyson Augusto Tavares Dias~BRA~LE~~1991-12-1~175~E~63~64~~
Rikelmi~Rikelmi Valentim dos Santos~BRA~PD~ATA~2001-8-14~163~D~55~55~~
Darlan~~BRA~LE~~1997-12-22~~~48~49~~
Dudu Mandai~~BRA~LD~~1999-9-14~~~47~47~~
Régis Potiguar~~BRA~MEI~~1998-11-16~~~47~48~~
Ramires~~BRA~MC~~1999-9-9~~~47~47~~2027
Wallyson~Wallyson Ricardo Maciel Monteiro~BRA~PE~~1988-10-17~179~~47~48~~2026
Fabão~~BRA~LE~~1998-10-22~~~47~48~~
João Victor~~BRA~LE~~1997-11-27~~~47~48~~
Wellington Reis~~BRA~MC~~2000-8-27~~~46~46~~
Lima~Guilherme Natan de Lima~BRA~MC~~1999-5-9~173~~46~47~~
Fábio~~BRA~PD~~2000-7-21~~~46~46~~
Lucas Souza~Lucas do Carmo Souza~BRA~ZAG~~1998-1-6~187~~45~46~~2027
Lucas Marques~~BRA~ZAG~~2002-5-25~~~45~45~~
Matheus Alves~~BRA~GOL~~2003-4-4~~~44~47~~
Wellington Carvalho~Wellington Carvalho dos Santos~BRA~ZAG~~1993-2-15~185~~44~44~~
Cayo Tenório~Cayo Henrique Nascimento Ferreira~BRA~LD~~1999-2-22~172~~44~45~~
Edson~Edson Felipe da Cruz~BRA~VOL~ZAG~1991-7-1~183~~44~44~~
Mateus Bernardo~~BRA~VOL~~2003-3-13~~~44~47~~
Vitor Luiz~~BRA~GOL~~2004-3-27~~~42~45~~
Davi~~BRA~ZAG~~2004-2-8~~~41~45~~
Geilson~~BRA~VOL~~2004-3-22~~~41~45~~
Rodolfo Castro~~BRA~GOL~~2005-2-27~~~39~44~~
Emanuel~~BRA~ATA~~2005-1-16~~~39~44~~`);
T('AMA', 52, 'Aderbal Lana', `
Diego Ivo~Diego Ivo Pires~BRA~ZAG~~1989-4-6~188~D~63~64~~
Bruno Ramires~Bruno Edgar Silva Almeida~BRA~MC~~1994-3-18~190~D~61~62~~
Jhonny Lucas~Jhonny Lucas Flora Barbosa~BRA~MC~MEI~2000-2-21~170~D~58~59~~
Rafael Furlan~Rafael Furlan Soares~BRA~LE~~1994-9-20~177~E~56~57~~
João Lopes~João Vitor Lopes da Silva~BRA~GOL~~1996-1-16~188~D~54~54~~2026
Guga~~BRA~MEI~~1997-12-27~~~51~51~~
Victor Lube~~BRA~GOL~~1998-11-23~~~50~51~~
Joílson~Joílson de Jesus Cardoso~BRA~ZAG~~1991-5-25~188~~50~51~~
Ítalo Silva~~BRA~LE~~1997-12-22~~~50~51~~
Cicinho~Neuciano de Jesus Gusmão~BRA~LD~~1988-12-26~168~~50~51~~
Phillipe Guimarães~Philippe Guimarães~BRA~VOL~~1991-3-18~178~~50~51~~
Ronaldo~Ronaldo Henrique Silva~BRA~PE~~1991-4-10~185~~50~51~~
Júlio Simas~~BRA~MEI~~1997-11-3~~~50~51~~
Iury~~BRA~LD~~1999-9-23~~~49~50~~
Ronan~~BRA~PD~~1999-9-27~~~49~50~~
Iverton~~BRA~LD~~1999-9-8~~~49~50~~
Guilherme Brito~~BRA~MC~~1999-9-3~~~49~50~~
Bernardo Daciolo~~BRA~PD~~2000-8-28~~~49~49~~
Bryan~~BRA~ZAG~~2001-6-23~~~48~48~~
Geuvânio~Geuvânio Santos Silva~BRA~ATA~~1992-4-5~175~~48~48~~
Ezequiel~~BRA~ATA~~2001-6-14~~~48~48~~
Alyson~Alyson Vinícius Almeida Neves~BRA~LE~~1996-4-5~182~~48~48~~
Riquelme~~BRA~MC~~2002-6-10~~~48~48~~
Fabinho~~BRA~MC~~2001-6-28~~~48~49~~
Pablo~~BRA~MC~~2001-7-5~~~48~49~~
Yaider Mena~~COL~MC~~2001-7-9~~~48~49~~
Kauê Fernandes~~BRA~PD~~2001-7-11~~~48~49~~
Renan~Renan dos Santos~BRA~GOL~~1989-5-18~190~~47~48~~2027
Marcondes~Marcondes de Jesus Santos Junior~BRA~ZAG~~1993-3-3~184~~46~46~~
Tonhão~~BRA~VOL~~2004-2-13~~~44~47~~`);
T('AME', 59, 'Roger', `
Matías Segovia~Matías Emanuel Segovia Torales~PAR~PD~~2003-1-4~165~E~69~70~77~2027~~BOT
Manoel~Manoel Messias Silva Carvalho~BRA~ZAG~~1990-2-26~181~D~65~67~26~
Willian Bigode~Willian Gomes de Siqueira~BRA~ATA~PD~1986-11-19~170~D~64~66~9~
Bruno Brígido~Bruno Brígido de Oliveira~BRA~GOL~~1991-3-9~188~D~60~60~91~~1576,18
Rafa Barcelos~~BRA~LE~~1997-12-24~~~59~60~4~
Gustavo Barreto~~BRA~VOL~~1995-12-10~181~D~59~59~88~
Val Soares~~BRA~VOL~~1997-3-12~178~D~58~59~97~
Emerson Santos~Emerson Raymundo Santos~BRA~ZAG~~1995-4-5~184~~57~58~2~
Guilherme Parede~Guilherme Parede Pinheiro~BRA~PE~PD~1995-9-19~176~~57~57~7~2027
Heitor~~BRA~LE~~1997-11-1~~~57~58~13~
Eduardo Person~Eduardo Luiz Person~BRA~MEI~~1997-1-24~174~~57~58~21~
Fábio~~BRA~LE~~1997-12-14~~~57~58~31~
Fernando Elizari~Fernando Gastón Elizari~ARG~MC~~1991-4-5~173~~56~57~5~
Felipe Amaral~Felipe Amaral Casarin Damasceno~BRA~VOL~~2003-7-8~174~~56~59~8~2027
Gustavo~Luiz Gustavo de Almeida Pinto~BRA~GOL~~1993-3-10~187~D~55~56~1~2027~856,10,0,0,0,0,0,0,0,0,0,1
Luca Sosa~Luca Alexander Sosa~ARG~ZAG~~1994-6-11~186~E~55~55~3~2027
Gonzalo Mastriani~Gonzalo Mathías Mastriani Borges~URU~ATA~PD~1993-4-28~180~E~55~56~17~2027~~CAP
William~~BRA~GOL~~2001-6-28~~~55~55~19~
Alê~Alexandre Egea~BRA~VOL~~1990-6-6~184~~55~55~16~
Tobias Ostchega~~ARG~LE~~1998-8-26~176~E~55~56~25~~1020,15,0,0,0,0,0,0,1,0,0,6
Alex Silva~Alex da Silva~BRA~LD~~1994-5-15~184~~54~54~15~2027
Paulo Victor~~BRA~ATA~~2002-5-10~~~54~54~20~2027
Thallyson~~BRA~ZAG~~2001-6-17~~~53~53~44~
Jorge Jiménez~~PAR~MC~~2003-4-17~~~52~55~93~
Ricardo Silva~Ricardo César Dantas da Silva~BRA~ZAG~~1992-8-13~190~~51~51~45~
Gabriel Domingos~~BRA~VOL~~2005-2-1~~~50~55~6~
Otávio Gonçalves~~BRA~VOL~~2004-2-5~~~49~52~55~
Marcelo Maçola~~BRA~ATA~~2004-2-14~~~49~53~99~`);
T('ANA', 46, 'Alan George', `
`);
T('ASA', 47, 'Léo Goiano', `
Paulinho~~BRA~LE~~1995-1-3~178~E~62~63~~~1544,30,3,0,0,0,0,0,1,1,0,1
Michel Douglas~Michel Douglas Guedes~BRA~ATA~~1992-1-16~186~D~56~56~~
Ailton~Ailton Ferreira Silva~BRA~LE~~1995-3-16~181~E~55~55~~
Renato~~BRA~GOL~~1997-12-19~~~46~47~~
Jailson~Edjailson Nascimento da Silva~BRA~MEI~~1992-10-9~182~~46~47~~
Wandson~~BRA~PE~~1998-10-4~~~45~46~~
Jackson~~BRA~LE~~1998-10-7~~~45~46~~
Yohan Miranda~~BRA~MEI~~1998-10-25~~~45~46~~
João Paulo~~BRA~GOL~~2000-8-25~~~44~45~~
Léo Príncipe~Leonardo Peixoto Príncipe~BRA~LD~~1996-8-13~173~~44~45~~
Sammuel~~BRA~MC~~2000-8-2~~~44~45~~
Ytallo Lima~~BRA~MC~~2001-7-8~~~44~44~~
Arthurzinho~~BRA~ZAG~~2002-5-13~~~43~43~~
Mbappé da Shopee~~BRA~ATA~~2002-5-4~~~43~44~~
Léo Bahia~~BRA~MC~~2003-4-10~~~43~46~~
Pedro Colina~~BRA~MC~~2003-4-24~~~43~45~~
Dida~~BRA~GOL~~2003-3-10~~~42~45~~
Fábio Aguiar~Fábio Aguiar da Silva~BRA~ZAG~~1989-2-28~186~~42~43~~
Allef~~BRA~VOL~~2003-3-14~~~42~45~~
Ferreira~João Gabriel Ferreira Gomes~BRA~VOL~~1996-3-20~174~~42~43~~
Marquinhos Brazion~Marcos Paulo Brazion~BRA~PD~~2000-7-8~181~~42~43~~
Higor Leite~Higor Barbosa Rodrigues Leite~BRA~VOL~~1993-6-2~177~~42~42~~
Richard Franco~Richard Darío Franco Escobar~PAR~VOL~~1992-7-16~184~~42~42~~
Jonata~Jonata de Oliveira Bastos~BRA~ATA~~1997-11-26~188~~42~42~~
Gustavo Ramos~Gustavo Ramos Vasconcelos de Oliveira~BRA~ATA~~1996-7-2~175~~41~41~~
Roni Lobo~~BRA~ZAG~~2004-3-4~~~40~44~~
Jan Pieter~~BRA~ZAG~~2004-2-13~~~40~43~~
Mattheus Silva~~BRA~ZAG~~2005-1-23~~~38~42~~
Natan Nunes~~BRA~VOL~~2005-1-13~~~37~42~~`);
T('AVA', 58, 'Marquinhos', `
Reynaldo~Reynaldo Cesar Moraes~BRA~ZAG~~1997-1-3~186~E~65~65~40~
Daniel Penha~Daniel dos Santos Penha~BRA~MEI~~1998-10-17~170~E~61~62~14~2027~1578,31,4,0,1,0,0,0,1,0,1,2~CAM
Rildo~Rildo Gonçalves de Amorim Filho~BRA~MEI~PD~2000-1-21~178~D~61~61~37~2027~~SCL
Allyson~Allyson Aires dos Santos~BRA~ZAG~~1990-10-23~185~D~59~61~3~
Felipe Vizeu~Felipe dos Reis Pereira Vizeu do Carmo~BRA~ATA~~1997-3-12~184~D~59~61~11~2027
Mateus Quaresma~Mateus Quaresma Correia~BRA~LE~~1996-8-22~181~E~59~60~66~
Igor Bohn~Igor José Bohn~BRA~GOL~~1996-5-2~193~~58~59~1~
Pedro Cuiabá~~BRA~MEI~~1997-12-12~~~57~58~27~
Juan Rocha~~BRA~PD~~1999-9-12~~~56~57~17~2027
Douglas Teixeira~Douglas da Silva Teixeira~BRA~LE~~2001-3-29~181~~56~56~36~2027
Jefferson Maciel~~BRA~LD~~1999-9-10~~~56~57~38~
Jean Lucas~Jean Lucas Figueiredo~BRA~MEI~~1995-3-21~174~~56~57~10~2026
Wallison~Wallison Nunes Silva~BRA~LD~~2001-6-24~177~~55~55~2~
Romildo Del Piage~Romildo Del Piage de Souza~BRA~MC~~2000-4-12~181~D~55~56~5~
Luiz Henrique~Luiz Henrique Araújo Silva~BRA~VOL~~1999-3-18~172~~55~55~8~
Guilherme Aquino~~BRA~LD~~2000-7-22~~~55~56~15~2027
João Vitor~João Vitor Cardoso de Souza~BRA~LD~~2002-7-25~174~~55~56~22~2027
Léo Chú~Leonardo Alves Chú Franco~BRA~PE~PD~2000-4-6~178~E~54~54~7~2027~~ALV
Léo Gamalho~Leonardo Gamalho de Souza~BRA~ATA~~1986-1-30~188~D~54~54~9~
Zé Ricardo~José Ricardo Barbosa Ribeiro Drumond~BRA~VOL~~1996-3-9~176~~54~55~77~2026
Gabriel Cipriano~~BRA~ATA~~2002-6-7~~~54~55~23~
William~~BRA~LD~~1999-9-28~~~54~55~56~
Otávio Passos~~BRA~GOL~~2003-3-14~~~53~56~21~
Pedrão~Pedro Henrique Franklim da Silva~BRA~ZAG~~2004-1-6~186~D~53~58~35~2027
Wenderson~Wenderson Oliveira do Nascimento~BRA~MC~~1999-4-24~174~D~53~54~95~2027
Hyan~Hyan Carvalho Machado Silva~BRA~MC~~2004-3-24~184~D~52~57~18~2027~~SAN
Kevin~~BRA~ATA~~2003-4-18~~~52~55~90~
Gabriel Simples~Gabriel Pereira Simples~BRA~ZAG~LD~2005-1-18~190~~51~57~4~2027
Paulo Vitor~Paulo Vitor Monteiro~BRA~VOL~ZAG~2004-8-26~185~D~50~53~25~2027~~CAM
Isaías~~BRA~ATA~~2005-2-4~~~49~54~20~`);
T('BPB', 51, 'Marcelo Fernandes', `
Max Walef~Max Walef Araújo da Silva~BRA~GOL~~1993-10-23~185~D~66~68~23~
Jonas Toró~Jonas Gabriel da Silva Nunes~BRA~PE~PD~1999-5-30~177~D~60~61~17~2027
Nenê~Anderson Luiz de Carvalho~BRA~MEI~~2002-5-23~181~E~54~54~10~
Yan Souto~Yan da Cruz Souto~BRA~ZAG~~2001-10-5~188~~52~52~3~
Jhonata Varela~Jhonata Varela da Silva~BRA~VOL~~2000-7-4~175~~52~53~5~
Diogo Mateus~Diogo Mateus de Almeida Maciel~BRA~LD~~1993-2-13~173~~51~52~2~
Lucas Cândido~Lucas Cândido Silva~BRA~VOL~~1993-12-25~186~~51~52~28~
Saimon Tormen~Saimon Pains Tormen~BRA~ZAG~~1991-3-3~183~~50~51~4~
Patric Calmon~Itaro Patric Cardoso Calmon~BRA~LE~~1994-7-5~181~~50~50~6~
Igor Maduro~~BRA~MC~~2001-7-12~~~50~51~8~
Bull~~BRA~LE~~1998-10-26~~~50~51~16~
Luiz Daniel~~BRA~GOL~~1999-9-1~~~50~50~27~
Giovanni Piccolomo~~BRA~MEI~PE~1994-4-4~173~~50~51~18~
Diego Tavares~Diego Barbosa Tavares~BRA~ATA~~1991-7-6~175~~49~49~11~
Igor Morais~~BRA~LD~~2000-7-16~~~49~49~14~
Thallyson~Thallyson Gabriel Lobo Seabra~BRA~MC~~1996-3-24~181~~49~49~20~
Leandro Nink~Leandro Mathias Silva Bueno~BRA~GOL~~2004-11-14~187~E~49~55~21~2027
Ed Carlos~Ed Carlos de Arruda Amorim~BRA~MEI~~2001-3-19~186~~49~49~37~
Dudu Hatamoto~Eduardo Barbosa Hatamoto~BRA~ATA~~2003-8-6~160~~48~50~7~
Rodolfo~Rodolfo José da Silva Bardella~BRA~PD~~1992-5-21~182~~48~49~77~
Kayon~~BRA~ATA~~2003-4-9~~~48~51~15~2027
Gustavo~Gustavo Silva Souza~BRA~MC~~2002-1-3~176~~48~49~32~
Gustavo Balotelli~Gustavo Santos Costa~BRA~ATA~~1996-6-25~177~D~47~47~19~2027
Felipe Azevedo~Felipe Azevedo dos Santos~BRA~PD~ATA~1987-1-10~174~~47~47~~
Júlio Vaz~Júlio César Vaz de Andrade~BRA~ZAG~~1997-7-28~187~~46~46~33~
Caio Garcia~~BRA~VOL~~2004-4-3~175~D~46~52~25~
Riquelmo~Riquelmo Alves Lima~BRA~ATA~~2002-3-19~170~~46~46~47~
Dhônata~~BRA~ZAG~~2004-2-10~~~44~48~35~
Léo Pereira~~BRA~ZAG~~2005-1-8~~~42~47~22~2027
Lucas Matheus~~BRA~ATA~~2005-1-16~~~42~47~30~`);
T('BRU', 51, 'Filipe Gouveia', `
Petterson Novaes~Petterson Novaes Reis~BRA~ATA~~2004-1-4~181~D~61~61~11~2027
Jonatan Lucca~~BRA~MC~VOL~1994-6-2~184~D~56~56~8~
Gazão~~BRA~MC~~1999-9-8~~~51~52~7~
Renan Henrique~~BRA~PE~~1997-12-16~~~51~52~13~
Matheus Nogueira~Matheus Nogueira da Silva~BRA~GOL~~1986-8-8~190~~50~51~1~
Jeferson~Jeferson de Araújo de Carvalho~BRA~LD~~1996-6-22~170~~50~50~2~
Cipriano~João Luiz da Silva Cipriano~BRA~ZAG~~2002-11-9~197~E~50~50~4~2027
Marlyson~Marlyson Conceição Oliveira~BRA~ATA~~1999-1-13~178~~50~50~9~
João Pedro~João Pedro Costa Contreiras Martins~BRA~PD~~2000-4-20~170~~50~51~10~
Davi Gabriel~~BRA~LE~~1998-11-19~~~50~51~16~
Ariel Palácio~Ariel Felipe Gomes da Rosa~BRA~MEI~~1998-7-4~178~~50~51~20~
José Vinicius~~BRA~GOL~~1999-9-9~~~50~51~25~
Udeh Clinton~Udeh Arinze Clinton~NIG~PD~PE~2002-1-15~174~D~50~51~21~2027
Pedro Medeiros~~BRA~MEI~~1999-10-15~~~50~51~22~
João Maistro~~BRA~ZAG~~2003-4-2~~~49~52~3~2027
Raimar~Raimar Rodrigues Lopes~BRA~LE~~2002-5-27~175~~49~49~6~
Paulo Gianezini~~BRA~GOL~~2000-7-23~~~49~50~12~
Rafael Milhorim~~BRA~LD~~2001-7-10~~~49~49~15~
Leonardo~~BRA~MEI~~1997-11-1~~~49~50~~
Bernardo Lemes~Bernardo Marcos Lemes~BRA~VOL~~2002-1-8~186~~48~48~5~
Ryan Santos~~BRA~ZAG~~2002-5-11~~~48~48~14~
Adrianinho~Adriano Silveira Borges Filho~BRA~PE~~2004-6-14~175~~48~54~17~
João Vithor~~BRA~MC~~1999-9-24~~~48~49~~
Alisson Cassiano~Alisson Dias Tavares Cassiano~BRA~ZAG~~1994-5-28~187~~47~47~~
Álvaro~Álvaro Vieira de Oliveira~BRA~ATA~~1997-9-9~185~~47~48~18~
Rafa Fonseca~~BRA~MC~~2003-4-5~~~46~49~~
Alex Paulino~~BRA~VOL~~2004-3-1~~~45~49~24~
Macário~~BRA~ATA~~2004-3-5~~~45~49~19~
Italo Lucas~~BRA~ZAG~~2004-3-4~~~45~49~23~2027
Leonardo Ataíde~Leonardo Ataíde de Oliveira Siqueira~BRA~VOL~LD~2004-1-19~175~E~45~49~26~2027~~CUI`);
T('CAX', 50, 'Júnior Rocha', `
Ravanelli~Ravanelli Ferreira dos Santos~BRA~MEI~~1997-8-29~180~D~55~56~20~2027
Vitor Feijão~Vitor Correia da Silva~BRA~PE~~1996-8-1~169~D~51~51~11~~681,18,1,0,1,0,0,0,1,0,0,3
Dentinho~Lucas Baptista Félix~BRA~PD~~1997-5-7~183~~50~50~7~
Windson~~BRA~LE~~1998-11-16~~~50~50~13~
Diego Quirino~Diego de Souza Quirino~BRA~PD~~1993-10-14~179~~50~51~9~
Ianson~Ianson Acosta Soares~BRA~ZAG~~1995-7-15~187~~49~50~3~2027
Matheus Anjos~Matheus Aleksander dos Anjos~BRA~VOL~~1998-12-21~181~~49~49~10~2027
Maurício~~BRA~LD~~1999-9-24~~~49~49~14~
João Lucas~~BRA~PD~~1999-9-2~~~49~50~25~2027
Marcelo Dal Soler~~BRA~GOL~~2002-5-10~~~48~49~1~
Roberto~Roberto Heuchayer Santos de Araújo~BRA~LE~~1990-12-4~176~~48~49~6~
Marcelo Freitas~Marcelo de Freitas Costa~BRA~VOL~~1994-6-1~183~~48~49~8~2027
Matheus Nunes~Matheus Nunes da Silva~BRA~MC~~2003-5-5~181~~48~51~22~2027
Gaspar~Luis Eduardo Gaspar Coelho~BRA~ATA~~2002-7-31~180~~47~48~16~2027
Felipe Albuquerque~Felipe Albuquerque Felippi~BRA~LD~~1999-9-27~174~~47~47~17~
Salatiel~Salatiel de Oliveira Gabriel Júnior~BRA~ATA~~1992-9-20~187~~47~47~18~2027
Breno Santos~~BRA~MC~~2005-4-29~~D~46~54~5~2027
Vitor Gabriel~~BRA~ZAG~~2004-3-20~~~45~49~2~2027
André~~BRA~ZAG~~2004-3-3~~~44~48~23~2027
Vitinho~~BRA~ZAG~~2004-3-27~~~44~48~24~
Grígor~~BRA~VOL~~2004-2-13~~~44~47~15~2027
Mancha~~BRA~ZAG~~2005-2-24~~~43~48~4~2027
Gabriel Toebe~~BRA~GOL~~2005-1-22~~~42~46~12~
Calyson~~BRA~ATA~~2005-1-16~~~42~46~21~
Jhonatan Ribeiro~~BRA~ATA~~2005-1-3~~~41~46~19~`);
T('FIG', 49, 'Raul Cabral', `
Jhonnathan~Jhonnathan Espedito Coco Wagner~BRA~ZAG~~2001-3-4~185~~47~47~~
Thyerry~~BRA~PD~~1999-9-21~~~47~48~~
Nicolas Porto~~BRA~MC~~2001-7-10~~~46~47~~
Vinícius Barreta~Vinícius Teodoro Barreta Melo~BRA~GOL~~1999-4-16~188~~45~45~~
Igo Gabriel~~BRA~GOL~~2003-4-28~~~45~48~~
Zé Luiz~~BRA~ZAG~~2003-4-27~~~45~48~~
Léo Renz~~BRA~MC~~2003-4-3~~~45~48~~
Wesley Costa~~BRA~LE~~2004-2-4~181~E~43~48~~
Pedro Melo~~BRA~VOL~~2005-1-20~~~40~45~~`);
T('BSC', 48, 'Evaristo Piza', `
Guilherme Lazaroni~Guilherme Henrique dos Reis Lazaroni~BRA~LE~~1992-11-18~179~E~56~57~~
Jackson~~BRA~LE~~1997-12-22~~~47~48~~
Barba~João Pedro de Giuli~BRA~VOL~~1999-1-29~177~~47~48~~
Pedro Peçanha~~BRA~MEI~~1997-12-8~~~47~48~~2027
Giovani Albuquerque~~BRA~PE~~1997-11-1~~~47~47~~
Vinícius Popó~Vinicius Santana da Silva~BRA~ATA~~2001-2-25~179~~47~48~~2027
Gabriel Jesus~~BRA~LE~~1997-11-2~~~47~48~~
Vitão~~BRA~LE~~1997-12-26~~~47~48~~
Esquerdinha~~BRA~MEI~~1997-12-19~~~47~48~~
Matheus Keyser~~BRA~GOL~~1998-11-17~~~46~47~~2027
Luiz Fabiano~~BRA~GOL~~1998-11-17~~~46~47~~
Elvinho~~BRA~MC~~1999-9-5~~~46~46~~
Matheuzinho~~BRA~PD~~1999-9-4~~~46~46~~2027
João Vinícius~~BRA~LE~~1998-10-25~~~46~47~~2027
Marquinho~Marco Antonio Marsulo Junior~BRA~MEI~~2002-4-5~181~~46~47~~
Gaudencio~~BRA~MEI~~1998-10-8~~~46~47~~
Renan Bernabé~~BRA~PE~~1998-10-25~~~46~47~~
Nicolas~~BRA~PE~~1998-10-1~~~46~47~~
Fabian Volpi~Fabian Harry Volpi~BRA~GOL~~1997-7-11~186~~45~46~~
Éverton Alemão~Éverton Paulo Strieder~BRA~ZAG~~1993-6-1~185~~45~45~~
Da Rocha~~BRA~LD~~2000-8-26~~~45~46~~
Vavá~~BRA~ZAG~~2001-6-25~~~45~45~~
Augusto Potiguar~~BRA~LD~~1999-9-19~~~45~46~~
Gabriel Silva~~BRA~PD~~2000-8-28~~~45~46~~
Jean Pierre~~BRA~ZAG~~2003-4-4~~~44~46~~
Matheus Barbosa~Matheus Barbosa Teixeira~BRA~MC~~1994-8-18~183~~44~44~~
Betinho~~BRA~ATA~~2001-6-15~~~44~45~~2027
Léo Duarte~Leonardo da Silva Cruz Duarte~BRA~LD~~1999-3-23~186~~44~44~~
Rick~~BRA~VOL~~2004-3-27~~~41~44~~
Kayque~~BRA~ZAG~~2005-1-11~~~38~43~~`);
T('GAM', 46, 'Luiz Carlos Souza', `
`);
T('GUA', 54, 'Anderson Gomes', `
Maurício Antônio~Maurício de Carvalho Antônio~BRA~ZAG~~1992-2-6~183~D~64~64~~
Rafael Donato~Rafael Ferreira Donato~BRA~ATA~~1989-3-17~193~D~54~55~~
Carlos Eduardo~~BRA~MEI~~1997-11-1~~~52~53~~2027
João Paulo~João Paulo da Silva Alves~BRA~MEI~~1990-6-4~169~~52~53~~
Mateus Claus~Mateus Eduardo Claus~BRA~GOL~~1994-8-3~194~~51~52~~2026
Rian~~BRA~LE~~1999-10-18~~~51~52~~2027
Yan Henrique~~BRA~LD~~1999-9-21~~~51~51~~
Ynaiã~Ynaiã Kairê Alves Cardoso~BRA~LD~~1999-6-21~177~~51~52~~
Lucca~Lucca Borges de Brito~BRA~PD~PE~1990-2-14~178~~51~51~~
Neto Costa~Arnaldo Francisco da Costa Neto~BRA~PE~~1997-1-12~184~~51~52~~2027
Matheus Guilherme~~BRA~PD~~1999-9-2~~~51~51~~
Edson Rogério~~BRA~ZAG~~2001-6-19~~~50~50~~
Willian Farias~Willian Roberto de Farias~BRA~VOL~~1989-6-6~178~~50~50~~
Éverton Brito~~BRA~PD~~2000-7-21~~~50~51~~
Fred Conte~~BRA~GOL~~2003-4-16~~~49~51~~
Diego Torres~Diego Fabián Torres~ARG~VOL~~1990-11-6~174~~49~50~~
Kauã Jesus~Kauã Jesus Tenório~BRA~MEI~~2003-9-2~170~~49~52~~2027~~SBE
Andrey Ventura~Andrey da Silva Ventura~BRA~GOL~~1993-7-17~190~~48~48~~
Igor Pereira~~BRA~VOL~~2003-3-10~~~48~51~~
Isaque~Isaque Elias Brito~BRA~MEI~~1997-4-22~179~~48~48~~2026
Kewen~Kewen Andrade Campos~BRA~PE~~2005-1-7~179~~47~55~~
Nathan Melo~~BRA~VOL~~2004-2-18~~~46~49~~
Rafael Freitas~Rafael da Silva Freitas~BRA~ATA~~2005-8-18~176~~45~50~~2027`);
T('ITU', 51, 'Alberto Valentim', `
Fernando Canesin~Fernando Canesin Matos~BRA~MEI~~1992-2-27~176~D~65~66~~
Bruno Mezenga~Bruno Ferreira Mombra Rosa~BRA~ATA~PE~1988-8-8~185~E~64~66~~
Marthã~Marthã Fernando Gonçalves Pimenta~BRA~VOL~~1997-6-20~181~D~57~58~~
Marlinho~~BRA~PE~~1997-12-26~~~50~51~~
Guilherme Xavier~~BRA~MEI~~1997-12-23~~~50~51~~
Leandro Sergipe~~BRA~LE~~1998-10-3~~~49~50~~
Lipe~~BRA~MEI~~1997-12-14~~~49~50~~
Luan~~BRA~PE~~1999-10-22~~~49~49~~
Lucas Wingert~Lucas Leandro Wingert~BRA~GOL~~1999-5-4~200~~48~49~~
Wesley~~BRA~GOL~~2000-8-6~~~48~48~~
Lucas Dias~~BRA~LD~~2000-8-3~~~48~48~~
Guilherme Dal Pian~~BRA~LD~~2000-8-7~~~48~48~~
Léo Passos~Leonardo da Silva Passos~BRA~PD~~1999-3-13~183~~48~48~~
Neto Berola~Sosthenes José Santos Salles~BRA~PD~~1987-11-18~172~~48~49~~
Lucas Stefanello~~BRA~MC~~2002-5-4~~~47~47~~
Bruno Alves~Bruno Alves de Souza~BRA~ATA~~1992-9-13~178~~47~47~~
Gabriel Razera~~BRA~PD~~2000-7-17~~~47~48~~
Saulo~Saulo Ferreira Silva~BRA~GOL~~1995-4-20~190~~46~46~~2026
Richard~~BRA~ZAG~~2003-4-8~~~46~49~~
Victor Silva~~BRA~MC~~2003-4-18~~~46~49~~
Felipe Muranga~~BRA~MC~~2002-5-12~~~46~47~~
Matheus Mancini~~BRA~ZAG~~1994-9-14~190~~45~45~~
Nelsinho~~BRA~VOL~~2004-3-3~~~43~47~~
Léo Coltro~~BRA~ZAG~~2005-1-8~~~41~45~~
Thassio~~BRA~ZAG~~2005-1-19~~~41~46~~
Lucas Mota~~BRA~ZAG~~2005-1-23~~~41~46~~
Alason Carioca~~BRA~ATA~~2005-1-18~~~41~46~~`);
T('LON', 57, 'Allan Aal', `
Gilberto~Gilberto Oliveira Souza Júnior~BRA~ATA~~1989-6-5~178~D~69~70~9~~1106,23,2,0,1,0,0,0,2,0,0,5
Artur~Artur Sérgio Batista de Souza~BRA~LE~~1994-8-5~178~E~63~64~22~2027
João Vitor~João Vitor de Souza Martins~BRA~MC~MEI~1998-3-31~177~D~62~64~20~2027~598,11,0,0,0,0,0,0,0,0,0,1~=CSP
Wallace~Wallace Reis da Silva~BRA~ZAG~~1987-12-26~183~D~60~61~4~2026
André Dhominique~André Dhominique Queiroz Santiago da Silva~BRA~LD~~2003-10-7~178~D~60~61~13~2027
Heron~Heron Crespo da Silva~BRA~ZAG~~2000-8-17~186~E~58~58~34~
Pablo Dyego~Pablo Dyego da Silva Rosa~BRA~PE~~1994-3-8~174~~57~58~11~
Lucas Marques~Lucas Marques de Oliveira~BRA~MC~VOL~1995-5-24~178~D~56~56~8~2026
Gabriel Lacerda~Gabriel Santos Cordeiro Lacerda~BRA~ZAG~~1999-8-29~190~D~55~56~15~2026
João Tavares~~BRA~MEI~~1997-12-7~~~55~56~32~
Kevyn Lucas~Kevyn Lucas Ramos da Costa~BRA~LE~~1997-12-28~178~~55~56~33~
William Pottker~William de Oliveira Pottker~BRA~PE~~1993-2-22~180~~55~56~23~
Geovane Meurer~~BRA~MC~~2002-5-25~174~E~55~56~38~2027~~CFC
Nino Paraíba~Severino do Ramo Clementino da Silva~BRA~LD~~1986-1-10~168~~54~55~2~
Vitinho Mota~Victor Hugo de Faria Mota~BRA~PD~ATA~2003-7-27~174~E~54~57~7~2027~~RBB
André Cardoso~~BRA~VOL~~2003-5-17~188~D~54~58~17~2027~~RBB
Maurício Kozlinski~~BRA~GOL~~1991-6-18~190~~54~55~30~2028
Juninho~~BRA~MC~~2000-8-18~~~54~54~18~
Raí Nascimento~Raí Nascimento de Oliveira~BRA~PD~~1998-5-18~172~~54~54~~
Caio~~BRA~LE~~1997-11-5~~~54~54~44~
Luan Ribeiro~Luan Fernandes Ribeiro~BRA~GOL~~1997-6-10~190~~53~53~1~
Zanella~~BRA~GOL~~2001-6-17~~~53~53~12~
Fellipinho~~BRA~ATA~~2001-6-17~~~53~53~21~2027
Chumbinho~Willian da Silva Santos~BRA~VOL~~2003-9-22~189~D~53~58~55~
Rafael Monteiro~~BRA~LE~~2004-2-14~173~E~53~59~6~2027
Herbert~~BRA~PD~~2001-7-4~~~53~54~29~
Thalis~Thalis Henrique Cantanhede~BRA~MEI~PE~1996-3-19~175~~53~54~96~
Tárik~Tárik Michel Kedes Boschetti~BRA~VOL~~1993-2-18~183~~52~52~5~
Fabiano~~BRA~MC~~2001-7-15~~~52~52~~
Victor Feitosa~~BRA~VOL~~2004-3-6~~~51~55~3~2027`);
T('MAC', 47, 'Marcinho Guerreiro', `
Iran~Iran Sidny Freitas de Almeida~BRA~ZAG~~1995-11-29~184~~48~49~4~
Railson~~BRA~MC~~2000-8-19~~~48~48~5~
Jean~~BRA~GOL~~2001-7-6~~~47~47~1~
Jorge Rocha~~BRA~MC~~2001-6-21~~~47~47~10~
Ronald Makalysten~~BRA~PE~~1998-10-3~~~47~48~24~2027
Maurício Maranhão~~BRA~LE~~1998-10-2~~~47~48~25~
Almeida~~BRA~LD~~2000-8-27~~~46~46~15~
Pimentinha~Anderson Wanderllan de Moraes Rodrigues~BRA~PE~~1987-9-13~165~~46~46~11~
Vagalume~~BRA~MC~~1999-9-21~~~46~47~20~
Pedro Lucas~~BRA~MC~~1999-9-24~~~46~47~21~
Rodrigo Negueba~~BRA~ZAG~~2002-5-1~~~45~45~18~
Felipe Cruz~Felipe Ferreira da Cruz~BRA~ATA~~2000-4-23~185~~45~46~29~2027
Peu~~BRA~MC~~2002-5-17~~~45~45~27~
Kleberson~~BRA~ATA~~2002-5-10~~~44~45~17~
Cauê~~BRA~GOL~~2003-3-10~~~44~46~23~
Victor Guilherme~~BRA~GOL~~2001-7-13~~~44~44~~
Ball~~BRA~ZAG~~2004-3-22~~~43~46~2~
Edson Fernando~~BRA~ZAG~~2004-3-25~~~43~47~3~
Rodrigo~Rodrigo Vasconcelos Oliveira~BRA~VOL~~1994-2-11~176~~43~43~22~
Lucas Santos~~BRA~ZAG~~2004-2-17~~~43~46~6~
Felipe Sales~~BRA~ATA~~2004-3-3~~~43~47~7~2027
Erverson~~BRA~ATA~~2004-3-1~~~43~47~9~
Luis Gustavo~~BRA~LD~~2006-3-24~174~D~42~51~26~2027
André Radija~~BRA~ZAG~~2004-3-22~~~41~45~16~
Lucão~~BRA~ZAG~~2005-1-6~~~39~43~13~
Rafael Texieira~~BRA~ATA~~2005-1-3~~~39~43~19~`);
T('PAY', 56, 'Ignácio Neto', `
Matheus Vargas~Matheus de Vargas~BRA~MC~~1996-6-18~181~D~67~67~~
Nicolás Schiappacasse~Nicolás Javier Schiappacasse Oliva~URU~PE~PD~1999-1-12~182~D~61~62~~
Rafael Santos~Rafael de Carvalho Santos~BRA~GOL~~1989-3-14~191~D~59~59~~
Matheus Nogueira~Matheus Vinícius Matos Nogueira~BRA~GOL~~1997-9-20~191~D~57~58~~2028
Caio Mello~~BRA~MEI~~1997-12-23~~~54~55~~
Marcinho~Márcio Barbosa Vieira Junior~BRA~MEI~~1995-7-28~174~~54~55~~
Libonati~~BRA~LE~~1998-11-12~~~53~54~~
Eduardo Biazus~Eduardo Henrique Biazus~BRA~ZAG~~2001-3-13~186~~53~54~~2027
Iarley~~BRA~LE~~1997-11-26~~~53~54~~
Raphael Borges~Raphael Rodrigues Borges~BRA~ZAG~~1999-1-19~183~~53~54~~
Brian~~BRA~MEI~~1998-10-2~~~53~54~~
Henrico~~BRA~MEI~~1998-10-1~~~53~54~~
Alex Silva~~BRA~PE~~1999-10-17~~~53~54~~
Juninho~~BRA~PE~~1998-10-6~~~53~54~~
Castro~Luiz Felipe Castro Neto~BRA~ZAG~~1995-2-13~191~~52~52~~
Edílson~Edílson José da Silva Júnior~BRA~LD~~1995-4-13~170~~52~52~~2027
Natan Costa~~BRA~MC~~1999-9-27~~~52~53~~
Igor Torres~Igor Torres da Silva~BRA~PD~PE~2000-3-11~183~~52~53~~
Marcão~~BRA~GOL~~2001-6-14~~~51~52~~
Lucas Mila~Lucas Eduardo Müller~BRA~VOL~~2003-1-28~176~D~51~54~~
Renan Castro~Renan Santos de Castro~BRA~LE~~1995-9-8~175~~51~52~~
Thalyson~~BRA~ATA~~2003-3-13~~~50~53~~
Riquelmy~~BRA~VOL~~2005-1-20~~~45~50~~`);
T('PON', 56, 'Gilson Kleina', `
Lucas Cunha~Lucas de Souza Cunha~BRA~ZAG~~1997-1-23~186~D~69~69~3~2027~~RBB
Jonathan Cafú~Jonathan Renato Barbosa~BRA~PD~PE~1991-7-10~173~D~66~67~19~
André Lima~André da Silva Lima~BRA~VOL~~2000-4-7~179~~57~58~8~
Emanuell Ferreira~~BRA~PE~~1997-11-26~~~56~57~7~
Élvis~Élvis Vieira Araújo~BRA~MEI~~1990-9-9~175~~56~57~10~
Guilherme Viana~~BRA~GOL~~2001-7-9~~~55~55~1~
Júlio~~BRA~LD~~2000-8-9~~~55~56~2~
Jota~~BRA~LD~~2000-8-27~~~55~56~6~
Brandão~~BRA~PD~~1999-9-24~~~55~56~9~2027
Miguel Morais~~BRA~MC~~2000-8-8~~~54~54~17~
Danilo Barcelos~Danilo Carvalho Barcelos~BRA~LE~~1991-8-17~186~~53~54~14~
José Luiz~~BRA~GOL~~1998-10-2~~~53~54~~
Guilherme Martins~~BRA~LE~~1998-10-6~~~53~54~~
Vitor Ribeiro~~BRA~ATA~~2003-3-11~~~52~54~21~
Vinicius Ferrari~~BRA~GOL~~2003-4-22~~~52~54~30~
Gustavo Almeida~~BRA~LD~~2001-7-9~~~52~52~44~
Danilo Peu~~BRA~PD~~2000-8-18~~~52~53~~
Sergio Palacios~Sergio Stevan Palacios Zapata~COL~ZAG~~2005-2-14~195~D~50~57~23~2027~~RBB
Murilo Cavalcante~~BRA~VOL~~2004-2-10~~~49~52~20~
Kevyson~Kevyson Costa e Silva~BRA~LE~~2004-3-29~174~E~49~53~32~2027~~SAN
Diego Leão~~BRA~ZAG~~2005-1-6~~~48~53~4~
Gustavo Telles~Gustavo Lopes Telles~BRA~VOL~~2005-4-28~178~~47~52~35~2028`);
T('VRE', 53, 'Neto Colucci', `
Dener~Dener Gomes Clemente~BRA~MC~VOL~1992-3-13~185~D~64~64~8~
Jean Victor~~BRA~LE~~1998-11-20~~~54~55~6~
Marquinhos~~BRA~PE~~1998-11-22~~~54~55~7~
Yamilo Zuniga~~COL~PE~~1997-12-5~~~54~55~9~
Fabrício~Fabrício Silva Dornellas~BRA~ZAG~~1990-2-20~186~~53~54~4~
Bernardo Carvalho~~BRA~MEI~~1998-10-4~~~53~54~11~
Du Fernandes~Eduardo Fernandes Gomes Júnior~BRA~MEI~~2001-6-11~179~~53~53~16~
Wagninho~~BRA~MEI~~1997-12-21~~~53~54~17~
Juliano Fabro~~BRA~MEI~~1997-12-20~~~53~54~25~
Avelino~~BRA~GOL~~2001-7-7~~~52~53~1~
Wellington Silva~Wellington Nascimento Silva~BRA~LD~~1988-3-6~177~~52~52~2~
Alan Ferreira~~BRA~LD~~1999-9-12~~~52~52~13~
Rafael Furtado~Rafael Victor de Oliveira Furtado~BRA~PE~~1999-12-9~180~~52~53~28~
Caetano~~BRA~MEI~~1997-12-7~~~52~53~29~
Heitor Silva~~BRA~GOL~~2000-8-9~~~51~52~12~
Lucas Rocha~Lucas da Silva Rocha~BRA~ZAG~~1995-6-19~185~~51~51~15~
Andrey~~BRA~PD~~1999-9-27~~~51~52~19~2027
Deivity~~BRA~GOL~~1998-11-17~~~51~52~45~
Bruno Barra~Bruno Sérgio Jaime~BRA~VOL~~1986-4-11~179~~50~50~5~
Henrique Silva~~BRA~MC~~2001-6-20~~~50~51~21~
Juninho Ramos~~BRA~MC~~2001-7-3~~~50~51~30~
Wendel~~BRA~ATA~~2003-4-6~~~49~52~23~
Lucas Adell~~BRA~ZAG~~2004-3-5~~~48~52~3~
Luciano Naninho~~BRA~VOL~~2004-3-1~~~48~52~10~
Levi~~BRA~ATA~~2005-1-23~~~44~49~22~2027`);
T('YPI', 50, 'Luizinho Vieira', `
Henrique~Henrique Roberto Rafael~BRA~PE~PD,MEI~1993-8-23~178~D~59~59~17~
Marcelinho~Marcelo Antônio de Oliveira~BRA~PE~PD~1996-7-17~176~E~58~59~80~
Cleiton~~BRA~LE~~1997-12-13~~~52~52~2~
Léo Rafael~Leonardo Rafael dos Santos~BRA~MC~~2001-4-25~181~D~50~51~10~2027~~=Nova Iguaçu FC
Allison~~BRA~MC~~1999-9-9~~~50~51~11~
Edu Araújo~~BRA~GOL~~1997-12-23~~~50~51~12~
Lucas Ramos~Lucas de Ramos Silveira~BRA~MEI~~2001-1-3~173~~50~51~16~2026
Dionísio~Dionísio Pereira de Souza Neto~BRA~MC~MEI~1994-4-17~172~D~50~51~27~2026
Pedro Lucas~~BRA~PD~~2000-8-8~~~48~49~15~
Léo Gobo~~BRA~LD~~2000-8-4~~~48~49~21~
Adilson Júnior~~BRA~LE~~1998-10-10~~~48~49~41~
Robson Lopes~~BRA~MC~~2003-4-23~~~48~51~5~2027
Nathan Zamith~~BRA~MEI~~1999-10-16~~~48~48~79~
Wesllen~~BRA~LD~~2000-7-18~~~47~47~44~
Felipe Ferreira~Felipe de Figueiredo Ferreira~BRA~PD~~1994-4-25~186~~47~47~7~
Dudu~~BRA~MC~~2002-5-27~~~47~48~20~
Walce~Walce da Silva Costa Filho~BRA~ZAG~~1999-2-2~188~~46~46~22~
Zé Carlos~José Carlos dos Anjos Sávio~BRA~GOL~~1985-9-9~185~~46~47~35~
Willian Gomes~~BRA~ZAG~~2004-3-3~~~45~49~3~
Vinicius Charopem~~BRA~ATA~~2004-2-9~~~45~49~9~
Kauan Bruno~~BRA~VOL~~2004-2-7~~~44~47~40~
Ramon Vinicius~Ramon Vinicius dos Santos~BRA~VOL~~2000-5-13~178~~44~44~43~
Reinaldo~~BRA~ZAG~~2005-1-24~~~43~48~4~
Gustavo Simões~~BRA~ATA~~2005-2-26~~~42~47~28~`);
T('AVL', 87, 'Unai Emery', `
Amadou Onana~Amadou Ba Zeund Georges Mvom Onana~BEL~VOL~~2001-8-16~195~D~85~86~24~2031~4670,72,7,0,2,0,0,0,0,0,0,8
Boubacar Kamara~Boubacar Bernard Kamara~FRA~VOL~~1999-11-23~184~D~84~86~8~2030~4460,66,2,0,0,0,0,0,4,0,0,10
Nicolas Jackson~~SEN~ATA~~2001-6-20~187~D~84~85~11~2031~4446,79,26,0,2,0,0,6,11,0,0,11,3
João Gomes~João Victor Gomes da Silva~BRA~MC~~2001-2-12~176~D~84~85~35~2031~6587,82,5,0,0,0,0,0,5,0,0,25,1,1
Johan Manzambi~Johan Kula Manzambi~SUI~MC~VOL~2005-10-14~182~D~84~88~44~2031~3933,60,12,0,2,0,0,0,9,3,0,8,2
Ian Maatsen~Ian Ethan Maatsen~HOL~LE~PE~2002-3-10~178~E~83~84~22~2032~4036,86,3,0,0,0,0,0,4,2,0,6
Zion Suzuki~~JAP~GOL~~2002-8-21~190~D~82~82~1~2031~5565,62,0,0,0,0,0,0,0,0,0,2,1
Matteo Ruggeri~~ITA~LE~~2002-7-11~187~E~82~82~13~2031~5677,85,0,0,0,0,0,0,10,5,1,9
John McGinn~~ESC~MC~~1994-10-18~178~E~82~82~7~2028~6428,94,15,0,0,0,1,2,12,0,3,15,0,75
Matty Cash~Matthew Stuart Cash~POL~LD~~1997-8-7~185~D~81~82~2~2029~6766,86,4,0,0,0,0,0,6,4,2,19
Emiliano Buendía~Emiliano Buendía Stati~ARG~PE~MEI~1996-12-25~172~D~81~81~10~2027~3345,84,12,1,1,0,1,0,8,0,0,10
Pau Torres~Pau Francisco Torres~ESP~ZAG~~1997-1-16~191~E~81~82~14~2028~5668,69,0,0,0,0,0,0,2,0,0,4
Alejandro Garnacho~Alejandro Garnacho Ferreyra~ARG~PE~~2004-7-1~180~D~81~86~17~2027~5465,97,16,1,0,0,0,3,11,3,0,8~CHE
Taylor Harwood-Bellis~Taylor Jay Harwood-Bellis~ING~ZAG~~2002-1-30~188~D~80~81~4~2031~3341,40,1,0,1,0,0,0,0,0,0,11,0,5
Tammy Abraham~Kevin Oghenetega Tamaraebi Bakumo-Abraham~ING~ATA~~1997-10-2~194~D~80~81~18~2030~3918,85,25,4,2,0,0,2,9,0,0,5
Leon Goretzka~Leon Christoph Goretzka~ALE~MC~~1995-2-6~189~D~80~81~27~2028~4759,92,11,0,2,0,1,0,7,0,0,12,0,1
Aaron Wan-Bissaka~~RDC~LD~~1997-11-26~183~D~79~80~29~2027~6044,71,2,0,0,0,0,0,7,1,0,7~=West Ham United
Lamare Bogarde~Lamare Trenton Chansey Bogarde~HOL~VOL~LD~2004-1-5~183~D~79~83~26~2028~2854,58,0,0,0,0,0,0,0,0,0,9
Ibrahim Mbaye~~SEN~PD~ATA~2008-1-24~185~D~77~88~19~2031~1722,49,6,0,0,0,0,2,5,0,0,1
Victor Lindelöf~Victor Jörgen Nilsson Lindelöf~SUE~ZAG~~1994-7-17~187~D~76~77~3~2028~3045,53,0,0,0,0,0,0,1,0,0,3,0,4
Ross Barkley~~ING~MC~VOL~1993-12-5~189~D~76~76~6~2027~1652,51,7,0,3,0,0,0,2,0,0,5
Marco Bizot~Marco Remon Bizot~HOL~GOL~~1991-3-10~193~D~75~75~40~2027~4859,55,0,0,0,0,0,0,0,0,0,6,1
Tyrone Mings~Tyrone Deon Mings~ING~ZAG~~1993-3-13~196~E~74~76~5~2027~3207,41,1,0,1,0,0,0,1,0,0,3,0,6
Alysson~Alysson Edward Franco da Rocha dos Santos~BRA~PD~~2006-5-5~182~E~74~80~47~2031~1774,34,1,0,0,0,0,1,2,0,0,6
Modou Kéba Cissé~~SEN~ZAG~~2005-8-4~191~~72~77~48~2029~2705,32,3,0,2,0,0,0,3,0,0,9
Brian Madjo~Brian Djomeni Madjo~ING~ATA~~2009-1-12~193~D~70~84~39~2032
George Hemmings~George Lawrence Hemmings~ING~MC~MEI~2007-3-4~~D~63~74~53~2031
James Wright~James Thomas Wright~ING~GOL~~2004-12-2~188~D~54~56~42~2029`);
T('BOU', 86, 'Marco Rose', `
Alex Scott~Alex Jay Scott~ING~MC~VOL~2003-8-21~178~D~86~87~8~2028~3975,62,4,0,0,0,0,0,1,0,0,11
Đorđe Petrović~~SER~GOL~~1999-10-8~194~D~85~86~1~2030~6390,71,0,0,0,0,0,0,0,0,0,6
Eli Junior Kroupi~Eli Junior Éric Anatole Rainha Kroupi~FRA~ATA~PE~2006-6-23~179~D~85~93~22~2030~1840,35,13,2,1,0,0,3,0,0,0,5
Evanilson~Francisco Evanilson de Lima Barbosa~BRA~ATA~~1999-10-6~183~D~84~85~9~2029~5377,74,18,0,3,0,0,1,3,0,0,4,1
Rayan~Rayan Vitor Simplício Rocha~BRA~PD~PE~2006-8-3~187~E~84~92~37~2031~4095,51,19,2,4,0,0,5,4,1,0,5
Adrien Truffert~Adrien Lilian Gaëtan Truffert~FRA~LE~~2001-11-20~176~E~83~84~3~2030~6143,72,3,0,0,0,0,0,7,1,1,8,0,18
Tyler Adams~Tyler Shaan Adams~EUA~VOL~~1999-2-14~175~D~82~82~12~2028~4388,61,2,0,0,1,0,0,5,0,1,18
António Silva~~POR~ZAG~~2003-10-30~187~D~82~83~14~2031~6142,76,2,0,2,0,0,0,4,1,0,14,0,5
Marcus Tavernier~Marcus Joseph Tavernier~ING~MEI~MC,PE~1999-3-22~177~E~82~83~16~2029~4937,67,11,2,0,0,1,1,10,3,1,13,0,3
Bafodé Diakité~~FRA~ZAG~~2001-1-6~185~D~82~82~18~2030~5394,65,4,0,2,0,0,0,1,0,0,10,1,2
Justin Kluivert~Justin Dean Kluivert~HOL~MEI~PE~1999-5-5~173~D~82~83~19~2028~3622,61,15,6,0,0,0,1,8,2,0,15
James Hill~James Clayton Hill~ING~ZAG~~2002-1-10~184~D~81~82~5~2029~3035,45,0,0,0,0,0,0,4,0,0,7
Amine Adli~~MAR~PE~MEI,PD~2000-5-10~174~E~80~80~21~2030~2476,62,5,0,1,0,0,0,4,2,0,7
Michele Di Gregorio~~ITA~GOL~~1997-7-27~185~D~79~79~20~2027~7483,84,0,0,0,0,0,0,0,0,0,2,1~JUT
Ryan Christie~~ESC~MC~MEI~1995-2-22~178~E~78~78~10~2029~3537,62,4,0,0,0,0,0,3,2,0,14,1,7
David Brooks~David Robert Brooks~GAL~PD~PE,MEI~1997-7-8~173~E~78~79~7~2029~2455,66,4,0,0,0,0,1,5,1,0,11,0,9
Lewis Cook~Lewis John Cook~ING~MC~VOL~1997-2-3~175~D~77~78~4~2028~4217,59,1,0,1,0,0,0,4,0,0,11,2,26
Ben Gannon-Doak~~ESC~PD~MEI~2005-11-11~173~D~77~83~11~2030
Juanlu Sánchez~Juan Luis Sánchez Velasco~ESP~LD~~2003-8-15~186~D~76~77~24~2031~4137,70,5,0,0,0,0,1,8,3,0,10,2
Veljko Milosavljević~~SER~ZAG~~2007-6-28~192~D~76~85~44~2030~1764,25
Alex Tóth~Alex László Tóth~HUN~MC~VOL~2005-10-23~181~D~76~79~27~2031~1084,25,1,0,0,0,1,0,4,1,1,2
Julián Araujo~Julián Vicente Araujo Zúñiga~MEX~LD~~2001-8-13~176~D~75~76~2~2029~1650,27,1,0,0,0,0,0,0,0,0,8,1
Álvaro Rodríguez~Álvaro Daniel Rodríguez Muñoz~URU~ATA~PD~2004-7-14~193~E~75~79~30~2031~3401,62,10,0,2,0,0,2,6,0,0,10,1
Julio Soler~Julio César Soler Barreto~ARG~LE~~2005-2-16~175~E~73~79~6~2029
Daniel Jebbison~Daniel David Jebbison~CAN~ATA~PE~2003-8-13~190~D~73~76~29~2028
Fraser Forster~Fraser Gerard Forster~ING~GOL~~1988-3-17~201~D~69~69~17~2027~990,11
Max Aarons~Maximillian James Aarons~ING~LD~~2000-1-4~178~D~68~69~28~2029~1993,39,1,0,0,0,0,0,0,0,0,9,1
Adam Smith~Adam James Smith~ING~LD~~1991-4-29~180~D~63~64~15~2027~2874,50,0,0,0,0,0,0,2,0,0,10,0,34`);
T('BHA', 86, 'Fabian Hürzeler', `
Bart Verbruggen~~HOL~GOL~~2002-8-18~193~D~86~86~1~2028~7290,81,0,0,0,0,0,0,1,0,0,8
Yankuba Minteh~~GAM~PD~~2004-7-22~180~E~84~86~11~2029~4612,72,10,0,0,0,0,1,9,4,0,8
Ferdi Kadıoğlu~Ferdi Erenay Kadıoğlu~TUR~LE~~1999-10-7~178~D~84~85~24~2028~4363,55,3,0,0,0,0,0,0,0,0,9
Yasin Ayari~Yasin Abbas Ayari~SUE~MC~MEI~2003-10-6~172~D~84~86~26~2027~4523,73,8,0,0,0,0,0,4,1,0,6
Georginio Rutter~~FRA~ATA~MEI~2002-4-20~182~E~83~83~10~2028~3952,68,11,0,3,0,0,0,7,0,0,5,0,1
Luka Vušković~~CRO~ZAG~~2007-2-24~193~D~83~91~44~2031~5164,59,13,1,7,0,1,0,2,0,0,12,1
Diego Gómez~Diego Alexander Gómez Amarilla~PAR~MC~MEI~2003-3-27~183~D~82~85~25~2031~3285,59,11,0,0,1,0,1,1,0,0,13
Mats Wieffer~Mats Henrik Berne Wieffer~HOL~LD~VOL~1999-11-16~188~D~82~82~27~2029~2958,54,3,0,0,0,0,0,7,1,0,14
Pascal Struijk~Pascal Augustus Struijk~HOL~ZAG~~1999-8-11~190~E~81~81~4~2031~3319,40,0,0,0,0,0,0,1,0,0,7,0,3
Kaoru Mitoma~~JAP~PE~~1997-5-20~178~D~81~82~7~2027~4714,67,14,0,3,0,0,1,5,0,0,6
Maxim De Cuyper~Maxim Peter M. De Cuyper~BEL~LE~PE~2000-12-22~182~E~81~82~29~2030~4986,73,5,1,1,0,0,0,7,4,2,7
Jack Hinshelwood~Jack Luca Hinshelwood~ING~VOL~MC~2005-4-11~181~D~80~86~8~2029~4084,59,9,0,2,0,0,1,5,0,0,5
Matt O'Riley~Matthew Sean O'Riley~DIN~MC~MEI~2000-11-21~187~E~80~80~33~2029~2432,54,4,2,0,0,0,0,6,1,1,4
Promise David~Promise Oluwatobi Emmanuel David Akinpelu~CAN~ATA~~2001-7-3~195~D~79~79~12~2027~3544,62,24,6,3,0,0,0,6,0,0,11~=Union Saint-Gilloise
Chema Andrés~José María Andrés Baixauli~ESP~VOL~~2005-4-25~193~D~79~83~14~2031~1869,41,4,0,2,0,0,1,1,0,0,6
Olivier Boscagli~Olivier Maxime Boscagli~FRA~ZAG~LE~1997-11-18~181~E~79~80~21~2030~4741,60,2,0,0,0,0,0,7,2,0,7,0,6
Evan Ferguson~Evan Joe Ferguson~IRL~ATA~~2004-10-19~183~D~79~82~28~2029~1466,43,6,0,0,0,0,0,2,0,0,1
Lewis Dunk~Lewis Carl Dunk~ING~ZAG~~1991-11-21~192~D~78~79~5~2027~5056,61,1,0,1,0,0,0,0,0,0,16,0,56
Charalampos Kostoulas~~GRE~ATA~PE~2007-5-30~185~D~78~88~19~2030~2398,60,8,0,3,0,0,0,2,0,0,6
Stefanos Tzimas~~GRE~ATA~~2006-1-6~184~D~77~84~9~2030
Pascal Groß~Pascal Alexander Groß~ALE~MC~VOL~1991-6-15~181~D~76~76~13~2028~6362,88,2,0,0,0,0,0,19,9,2,11,1,2
Malick Yalcouyé~Malick Junior Yalcouyé~CMF~MC~~2005-11-18~169~D~76~80~35~2029~2338,32,4,0,0,0,0,0,1,0,0,7
Costinha~João Pedro Loureiro da Costa~POR~LD~~2000-3-26~181~D~74~75~20~2031~4005,63,1,0,1,0,0,0,3,3,0,6,1
Jaouen Hadjam~Jaouen Djimmy Hadjam~AGL~LE~~2003-3-26~184~E~74~76~3~2031~4350,63,4,0,0,0,0,0,6,2,0,16,1
Ibrahim Osman~~GAN~PE~~2004-11-29~178~D~73~78~15~2029~1978,47,4,0,0,0,0,0,5,0,0,5
Femi Azeez~Oluwafemi Javier Azeez~NIG~PE~~2001-6-5~181~~73~74~39~2030
Jason Steele~Jason Sean Steele~ING~GOL~~1990-8-18~188~D~70~71~23~2027~720,8,0,0,0,0,0,0,0,0,0,0,0,2
Michael Svoboda~~AUT~ZAG~~1998-10-15~195~D~62~63~30~2030~1419,18,1,0,1,0,0,0,0,0,0,1
Tom McGill~Thomas Peter Wayne McGill~CAN~GOL~~2000-3-25~185~D~60~61~38~2027
Zadok Yohanna~Zadok Abu Yohanna~NIG~PD~~2007-6-29~181~E~55~64~36~2031~673,11,2,0,1,0,0,0,3,0,0,2`);
T('COV', 79, 'Frank Lampard', `
Carl Rushworth~Carl Andrew Rushworth~ING~GOL~~2001-7-2~188~E~81~82~19~
Yann Gboho~Gnantin Yann-Alexandre Gboho~CMF~PE~MEI~2001-1-14~178~D~80~80~34~~4951,62,13,0,0,0,0,0,7,1,0,3,1
Haji Wright~Haji Amir Wright~EUA~ATA~PD~1998-3-27~193~D~79~79~11~2027
Gustavo Hamer~Gustavo Martin Emilio Hamer~HOL~MC~MEI~1997-6-24~170~D~79~80~38~
Loum Tchaouna~~FRA~PD~PE~2003-9-8~180~E~78~80~17~2031~2827,69,5,0,0,0,0,0,2,0,0,7,1
Matt Grimes~Matthew Jacob Grimes~ING~MC~~1995-7-15~181~E~77~78~6~2028
Jay Dasilva~Jay Rhys Dasilva~GAL~LE~ZAG~1998-4-22~170~E~76~77~3~2027
Taiwo Awoniyi~Taiwo Micheal Awoniyi~NIG~ATA~~1997-8-12~183~D~76~76~14~~1299,50,6,0,1,0,0,2,1,0,0,2
Aurèle Amenda~Aurèle Florian Amenda~SUI~ZAG~~2003-7-31~197~D~76~78~24~2030~2101,42,0,0,0,0,0,0,0,0,0,7
Frank Onyeka~Ogochukwu Franklin Onyeka~NIG~MC~VOL~1998-1-1~183~D~76~76~16~2030~3570,50,0,0,0,0,0,0,4,1,0,9
Ethan Pinnock~Ethan Rupert Pinnock~JAM~ZAG~~1993-5-29~192~E~74~74~2~~2654,31,2,0,2,0,0,0,0,0,0,3
Caleb Yirenkyi~Caleb Marfo Yirenkyi~GAN~MC~~2006-1-15~182~D~74~82~8~~2833,37,4,0,1,0,0,1,5,0,0,10
Ellis Simms~Ellis Reco Simms~ING~ATA~~2001-1-5~191~D~73~74~9~2027
Milan van Ewijk~Milan Fabrizio van Ewijk~HOL~LD~VOL~2000-9-8~177~D~72~72~27~2027
Oliver Dovin~Oliver Lukas Dozae Nnonyelu Dovin~SUE~GOL~~2002-7-11~187~D~69~69~1~2028
Joel Latibeaudiere~Joel Owen Latibeaudiere~JAM~ZAG~LD~2000-1-6~180~D~69~70~22~2027
Dan Bentley~Daniel Ian Bentley~ING~GOL~~1993-7-13~188~~69~70~25~2028~540,6
Kaine Kesler-Hayden~~ING~LD~LE~2002-10-23~178~D~68~68~20~2029
Tatsuhiro Sakamoto~~JAP~PE~~1996-10-22~170~E~68~69~7~2027
Bobby Thomas~Bobby Craig Thomas~ING~ZAG~~2001-1-30~193~D~67~68~4~2029
Josh Eccles~Joshua Elliot Eccles~ING~MEI~~2000-4-6~181~~67~68~28~2028
Luke Woolfenden~Luke Matthew Woolfenden~ING~ZAG~LD~1998-10-21~193~D~67~68~26~2028~1635,20,0,0,0,0,0,0,0,0,0,2,0,2
Jack Rudoni~Jack Edward Rudoni~ING~MC~~2001-6-14~186~~66~67~5~2028
Ephron Mason-Clark~Ephron Jardell Mason-Clark~JAM~PD~ATA~1999-8-25~178~~65~65~10~2028
Jake Bidwell~Jake Brian Bidwell~ING~ZAG~~1993-3-21~183~~65~65~21~2027
Sidiki Cherif~Sidiki Chérif~GUI~ATA~~1998-11-18~188~~65~66~49~
Brandon Thomas-Asante~Solomon Brandon Michael Clarke Thomas-Asante~GAN~ATA~~1998-12-29~180~D~64~65~23~2028~488,8,1,0,0,0,0,0,1
Victor Torp~Victor Torp Overgaard~DIN~MC~VOL~1999-7-30~178~D~64~65~29~
Stephen Mfuni~Stephen-Nevin Mutanda Mfuni~ING~ZAG~LE~2008-2-12~193~E~57~68~12~2027~~MCI`);
T('EVE', 85, 'David Moyes', `
James Garner~James David Garner~ING~VOL~MC~2001-3-13~182~D~85~86~37~2030~5420,64,3,1,0,0,0,0,8,1,3,18
Jordan Pickford~Jordan Lee Pickford~ING~GOL~~1994-3-7~185~E~84~84~1~2029~7380,82,0,0,0,0,0,0,1,0,0,11,0,5
Jarrad Branthwaite~Jarrad Paul Branthwaite~ING~ZAG~~2002-6-27~195~E~84~85~4~2030~3370,42,1,0,1,0,0,0,1,0,0,5
Kiernan Dewsbury-Hall~Kiernan Frank Dewsbury-Hall~ING~MC~MEI~1998-9-6~176~E~84~84~8~2030~4320,66,13,0,0,0,0,0,7,0,2,8
Jack Grealish~Jack Peter Grealish~ING~PE~PD~1995-9-10~180~D~83~83~10~2027~3153,53,5,1,0,0,0,1,10,2,0,8,1~MCI
Thierno Barry~Thierno Mamadou Barry~FRA~ATA~~2002-10-21~195~D~83~83~11~2029~4715,81,24,2,4,0,0,2,4,0,0,9
Brennan Johnson~Brennan Price Johnson~GAL~PD~~2001-5-23~186~D~83~83~22~2030~5400,95,21,0,1,0,0,6,6,2,1,13,1
Vitalii Mykolenko~Vitaliy Serhiyovych Mykolenko~UCR~LE~~1999-5-29~180~E~82~82~16~2029~6414,73,1,0,0,0,0,0,4,2,0,10
Jake O'Brien~Jake Patrick O'Brien~IRL~LD~ZAG~2001-5-15~197~D~80~80~15~2028~5146,63,3,0,3,0,0,0,2,0,0,10,1
Charly Alcaraz~Carlos Jonas Alcaraz Durán~ARG~MC~MEI~2002-11-30~183~D~79~80~24~2027~1602,39,3,0,1,0,0,0,4,1,0,8
Merlin Röhl~~ALE~MEI~PD,MC~2002-7-5~191~D~79~79~34~2029~1806,40,1,0,0,0,0,0,1,1,0,2
James Tarkowski~James Alan Tarkowski~ING~ZAG~~1992-11-19~185~D~78~80~6~2028~6614,74,3,0,1,0,0,0,4,0,0,14,0,69
Tyrique George~Tyrique Aaron Delali Yusuff George~ING~PE~~2006-2-4~185~D~78~85~19~2030~1828,47,6,0,0,0,0,0,6,0,0,4
Ainsley Maitland-Niles~Ainsley Cory Maitland-Niles~ING~LD~~1997-8-29~180~D~77~77~2~2029~5932,81,3,0,0,0,0,0,11,3,0,10,1
Tyler Dibling~Tyler-Jay Robert Dibling~ING~PD~PE~2006-2-17~186~E~77~84~20~2029~2612,53,4,0,0,0,0,0,2,0,0,9
Christian Nørgaard~Christian Thers Barsøe Nørgaard~DIN~VOL~~1994-3-10~186~D~76~76~23~2028~3872,54,5,0,3,0,0,0,6,1,0,11,1,34
Michael Keane~Michael Vincent Keane~ING~ZAG~~1993-1-11~191~D~74~76~5~2027~4002,52,6,0,3,0,0,0,1,0,0,6,1
Harrison Armstrong~Harrison David Armstrong~ING~MC~~2007-1-19~185~D~73~82~45~2028~828,20,0,0,0,0,0,0,3,0,0,1
Mark Travers~Mark John Travers~IRL~GOL~~1999-5-18~191~D~72~73~12~2029~630,7
Hayden Hackney~Hayden Rhys Hackney~ING~MC~~2002-6-26~178~~70~70~30~2031
Tom King~Thomas Lloyd King~GAL~GOL~~1995-3-9~194~D~55~56~31~2027`);
T('HUL', 77, 'Sergej Jakirović', `
Konstantinos Tzolakis~~GRE~GOL~~2002-11-8~193~D~81~82~19~2031~6479,72,0,0,0,0,0,0,0,0,0,1,1,9
Tim Iroegbunam~Timothy Emeka Iroegbunam~ING~MC~VOL~2003-6-30~183~D~80~80~42~2031~2254,51,0,0,0,0,0,0,4,0,0,14
Christos Mouzakitis~~GRE~MC~~2006-12-25~178~E~79~85~36~2031~3920,65,3,1,0,0,0,0,6,0,1,4
Sorba Thomas~Benjamin Sorba William Thomas~GAL~PE~~1999-1-25~185~D~78~79~7~2030~1430,27,1,0,0,0,0,0,3,3,0,3
Brooke Norton-Cuffy~Brooke Dion Nelson Norton-Cuffy~ING~LD~~2004-1-12~181~D~78~82~18~2031~3104,43,2,0,0,0,0,0,1,1,0,4,1
Mohamed-Ali Cho~~FRA~PD~~2004-1-19~181~E~78~81~50~2031~3767,64,9,0,2,0,0,0,8,2,0,3
Hidemasa Morita~~JAP~MC~VOL~1995-5-10~177~D~78~79~5~2028~4385,78,3,0,1,0,0,0,8,0,0,7
Ilyas Ansah~~ALE~ATA~~2004-11-8~194~D~76~80~28~2031~2167,38,5,0,1,0,0,0,2,0,0,2
Robinio Vaz~~FRA~ATA~~2007-2-17~185~D~76~85~47~2027~756,34,5,0,1,0,0,1,3,0,0,3~ROM
Jens Hjertø-Dahl~~NOR~MC~MEI~2005-10-31~193~D~75~81~14~2031~2973,35,10,0,5,0,0,0,6,0,0,4
Joe Gelhardt~Joseph Paul Gelhardt~ING~ATA~MEI~2002-5-4~175~E~74~75~11~2030
Jack Butland~~ING~GOL~~1993-3-10~196~D~73~74~1~2028~7740,86,0,0,0,0,0,0,1,0,0,4,0,8
Lucas Gourna-Douath~~FRA~VOL~~2003-8-5~185~D~73~74~29~2031~2349,41,0,0,0,0,0,0,0,0,0,16
Ryan Giles~Ryan John Giles~ING~LE~~2000-1-26~183~E~72~72~3~2027
Matt Targett~Matthew Robert Targett~ING~LE~~1995-9-18~183~E~72~73~23~2028
Elliot Stroud~Elliot Karl Stroud~SUE~PE~LE~2002-6-22~185~E~72~73~21~2030~2024,26,12,3,1,0,1,1,6,3,1,4
Mohamed Belloumi~Mohamed El Bachir Belloumi~AGL~PD~~2002-6-1~177~E~71~71~10~2029
Regan Slater~Regan Newman Slater~ING~VOL~~1999-9-11~173~D~70~71~27~2029
Oli McBurnie~Oliver Robert McBurnie~ESC~ATA~~1996-6-4~188~D~70~71~9~2029~2093,37,6,0,2,0,0,1,6,0,0,4
John Egan~John Patrick Egan~IRL~ZAG~~1992-10-20~185~D~69~71~15~2028
Matt Crooks~Matt Davidson Rider Crooks~ING~MEI~~1994-1-20~191~D~69~70~25~2028
Paddy McNair~Patrick James Coleman McNair~IRN~ZAG~~1995-4-27~188~D~68~69~17~2027~1045,14
Lucas Herrington~~AUS~ZAG~~2007-9-5~192~D~68~76~22~2031~3745,44,3,0,2,0,0,0,1,0,0,8
Eliot Matazo~~BEL~MC~VOL~2002-2-15~170~D~67~67~8~2028
Lewie Coyle~Lewie Jacob Coyle~ING~LD~LE,ZAG~1995-10-15~173~~66~67~2~2029
Semi Ajayi~Oluwasemilogo Adesewo Ibidapo Ajayi~NIG~ZAG~~1993-11-9~193~D~66~67~6~2027~540,6,1,0,1,0,0,0,0,0,0,1
Darko Gyabi~Darko Boateng Gyabi~ING~MC~~2004-2-18~196~D~66~68~24~2028
Kieran Dowell~Kieran O'Neill Dowell~ING~MEI~~1997-10-10~186~E~66~66~26~2027~764,22,1,0,0,0,0,0,0,0,0,3
Abdülkadir Ömür~~TUR~PD~MEI~1999-6-25~168~E~65~65~33~2027~1625,32,0,0,0,0,0,0,3,0,1,2
Dillon Phillips~~ING~GOL~~1995-6-11~188~D~63~65~12~2028`);
T('IPS', 80, 'Gary O\'Neil', `
Exequiel Palacios~Exequiel Alejandro Palacios~ARG~MC~~1998-10-5~177~D~82~83~25~2030~3803,65,1,0,0,0,0,0,7,0,0,7
Julio Enciso~Julio César Enciso Espínola~PAR~MEI~ATA~2004-1-23~173~D~81~84~10~2031~4244,68,9,1,1,0,0,2,15,4,1,5
Leif Davis~~ING~LE~~1999-12-31~182~E~80~81~3~2029~2793,34,1,0,0,0,0,0,3,2,0,5,1
Jaden Philogene~Jaden Richard Philogene-Bidace~ING~PE~PD~2002-2-8~181~D~80~80~11~2029~1070,26,4,0,0,0,0,0,0,0,0,4,1
Abdul Fatawu~Abdul Fatawu Issahaku~GAN~PD~~2004-3-8~177~E~79~82~7~2031~684,15,0,0,0,0,0,0,2,1
Florentino Luís~Florentino Ibrain Morris Luís~POR~VOL~~1999-8-19~184~D~79~80~12~2031~5408,79,3,0,2,0,0,0,3,0,0,19,1
Jacob Greaves~Jacob John Greaves~ING~ZAG~~2000-9-12~185~E~79~80~24~2029~2432,29,2,0,2,0,0,0,0,0,0,5
Dara O'Shea~Dara Joseph O'Shea~IRL~ZAG~~1999-3-4~185~D~79~79~26~2030~3301,38,0,0,0,0,0,0,2,1,0,6,0,6
Jack Clarke~Jack Raymond Clarke~ING~PE~PD~2000-11-23~181~D~79~79~47~2029~1612,39,3,0,0,0,0,0,6,0,1,2
Saša Lukić~~SER~MC~VOL~1996-8-13~182~D~78~79~23~2030~4495,64,2,0,2,0,0,0,4,0,1,22
Marcelino Núñez~Marcelino Ignacio Núñez Espinoza~CHI~MC~~2000-3-1~173~D~78~79~32~2029
Daizen Maeda~~JAP~PE~PD~1997-10-20~173~D~78~79~38~2029~6935,90,36,0,9,0,0,0,17,0,0,9,1
Azor Matusiwa~Azor Melo Matusiwa~HOL~VOL~~1998-4-28~173~D~77~78~5~2029~2169,30,1,0,0,0,0,0,3,0,0,3
Zian Flemming~~HOL~ATA~PD,MEI~1998-8-1~185~D~77~78~9~2030~1983,34,14,2,3,0,0,0,0,0,0,5
Kjell Scherpen~~HOL~GOL~~2000-1-23~206~D~77~78~37~2030~6076,68,0,0,0,0,0,0,0,0,0,1
Abdoul Ouattara~Abdoul Guemissongui Ouattara~CMF~LD~~2005-10-22~180~~77~82~42~2031~2885,55,5,0,1,0,0,0,1,0,0,3
Issa Diop~Issa Laye Lucas Jean Diop~MAR~ZAG~~1997-1-9~196~D~76~76~6~2030~2893,43,1,0,1,0,0,0,0,0,0,6
Chuba Akpom~Chuba Amechi Akpom~ING~ATA~PD~1995-10-9~183~D~76~77~29~2029~2345,49,11,2,2,0,0,1,2,0,0,2
Kasey McAteer~Kasey Ian Robert McAteer~IRL~PD~MEI~2001-11-22~177~D~76~76~20~2029~1167,24,1,0,0,0,0,0,1,0,0,3
Emersonn~Emersonn Correia de Silva~BRA~ATA~PE~2004-7-16~186~D~74~79~19~2031~2080,44,8,0,2,0,0,3,2,0,0,5,1
Darnell Furlong~Darnell Anthony Furlong~ING~LD~~1995-10-31~183~D~73~74~2~2028
Cédric Kipré~~CMF~ZAG~~1996-12-9~193~D~69~69~4~2028~2416,31,0,0,0,0,0,0,1,0,0,4,2
Jack Taylor~Jack Henry Philip Taylor~IRL~MC~VOL~1998-6-23~185~D~69~71~14~2028~1230,39,2,0,1,0,0,0,0,0,0,4
Christian Walton~Christian Timothy Walton~ING~GOL~~1995-11-9~196~E~67~68~28~2029~810,9
Alex Palmer~Alexander Palmer~ING~GOL~~1996-8-10~191~D~66~66~1~2028~1530,17,0,0,0,0,0,0,0,0,0,2
Anis Mehmeti~~ALB~MEI~PE~2001-1-9~180~D~66~67~33~2029
Sindre Walle Egeli~~NOR~PD~PE~2006-6-21~182~E~52~61~8~2030~2307,32,8,0,2,0,0,1,7,1,0,6`);
T('LEE', 84, 'Daniel Farke', `
James Trafford~James Harrington Trafford~ING~GOL~~2002-10-10~197~D~83~84~1~2031~1440,16
Ethan Ampadu~Ethan Kwame Colm Raymond Ampadu~GAL~VOL~~2000-9-14~182~D~83~83~4~2030~3790,43,1,0,0,0,0,0,1,1,0,12,0,42
Tarik Muharemović~~BOS~ZAG~~2003-2-28~192~E~82~84~5~2031~3276,37,3,0,2,0,0,0,2,0,0,7,1
Harry Wilson~~GAL~PD~~1997-3-22~173~E~82~83~10~2030~4134,67,17,0,3,0,1,2,9,2,3,9
Anton Stach~Anton Levi Stach~ALE~VOL~MC~1998-11-15~193~D~82~82~18~2029~5855,73,7,0,0,0,3,1,5,3,1,13
Noah Okafor~Noah Arinzechukwu Okafor~SUI~PE~ATA~2000-5-24~185~D~82~82~19~2029~2572,55,9,0,0,0,0,2,5,0,0,3
Dominic Calvert-Lewin~Dominic Nathaniel Calvert-Lewin~ING~ATA~~1997-3-16~187~D~81~82~9~2029~4507,65,18,5,4,0,0,0,2,0,0,5
Brenden Aaronson~Brenden Russell Aaronson~EUA~MEI~PD~2000-10-22~177~D~81~81~11~2029~2830,44,4,0,0,0,0,1,5,0,0,3
Gabriel Gudmundsson~Gabriel Johan Gudmundsson~SUE~LE~~1999-4-29~181~E~80~81~3~2029~5781,81,3,0,0,0,0,0,2,0,0,9,1
Joe Rodon~Joseph Peter Rodon~GAL~ZAG~~1997-10-22~193~D~80~82~6~2030~3165,40,2,0,2,0,0,0,0,0,0,3
Jaka Bijol~~SVN~ZAG~VOL~1999-2-5~190~D~80~81~15~2030~5578,68,3,0,1,0,0,1,5,0,0,18,1,14
Jean-Mattéo Bahoya~Jean-Mattéo Bahoya Négoce~FRA~PE~MEI~2005-5-7~180~D~80~86~23~2027~2935,70,7,0,1,0,0,1,8,2,0,6~SGE
Jayden Bogle~Jayden Ian Bogle~ING~LD~~2000-7-27~178~D~79~79~2~2030~3058,40,2,0,0,0,0,0,3,1,0,8
Sean Longstaff~Sean David Longstaff~ING~MC~VOL~1997-10-30~180~D~79~80~8~2029~2272,56,3,0,0,0,0,0,3,0,2,5
Ao Tanaka~~JAP~MC~~1998-9-10~180~D~78~78~22~2029~2015,38,4,0,0,0,0,0,0,0,0,3
James Justin~James Michael Justin~ING~LD~ZAG~1998-2-23~183~D~77~78~24~2029~5311,72,7,0,1,0,0,1,3,0,0,10,0,1
Nico Elvedi~~SUI~ZAG~~1996-9-30~187~D~77~77~30~2029~5645,64,3,0,1,0,0,0,3,0,0,7,0,4
Daniel James~Daniel Owen James~GAL~PD~LD~1997-11-10~171~D~77~77~7~2029~642,22
Ilia Gruev~Ilia Iliev Gruev~BUL~VOL~~2000-5-6~185~E~77~78~44~2027~1516,28,0,0,0,0,0,0,3,0,0,3
Lukas Nmecha~Lukas Okechukwu Nmecha~ALE~ATA~~1998-12-14~185~D~76~76~14~2028~1935,57,10,2,0,0,0,1,3,0,0,3
Michael Zetterer~~ALE~GOL~~1995-7-12~187~D~76~77~16~2029~6025,67,0,0,0,0,0,0,0,0,0,5
Melvin Bard~Melvin Michel Maxence Bard~FRA~LE~~2000-11-6~173~E~76~77~26~2027~5365,66,4,0,0,0,0,0,2,1,0,8,2,14~=OGC Nice
Alex Cairns~Alex Thomas Cairns~ING~GOL~~1993-1-4~183~D~53~54~21~2028
Jayden Lienou~~GAL~LE~ZAG~2008-4-8~178~E~50~60~65~2028`);
T('LIV', 92, 'Andoni Iraola', `
Florian Wirtz~Florian Richard Wirtz~ALE~MEI~PE~2003-5-3~176~D~90~90~7~2030~7117,97,24,4,0,0,0,2,25,3,0,11
Dominik Szoboszlai~~HUN~MEI~~2000-10-25~186~D~90~90~8~2031~7900,99,20,1,0,0,4,2,21,2,8,16,1
Alexander Isak~~SUE~ATA~~1999-9-21~190~D~89~89~9~2031~4257,62,29,5,4,0,0,2,10,0,0,1
Alexis Mac Allister~~ARG~MC~~1998-12-24~176~D~88~88~10~2028~7636,104,12,0,4,0,0,0,13,0,3,22
Hugo Ekitike~Hugo Timothée Ekitike~FRA~ATA~~2002-6-20~190~D~88~88~22~2031~6515,93,39,1,4,0,0,8,18,0,0,5,1
Bradley Barcola~Bradley Jean-Manuel Essolisam Addo Barcola~FRA~PE~ATA~2002-9-2~182~D~88~88~29~2031~6503,107,31,0,4,0,0,3,24,1,0,7
Ryan Gravenberch~Ryan Jiro Gravenberch~HOL~VOL~~2002-5-16~190~D~88~89~38~2032~8316,99,6,0,0,0,0,0,12,1,0,15,1
Alisson~Alisson Ramsés Becker~BRA~GOL~~1992-10-2~193~D~87~88~1~2027~6615,74,0,0,0,0,0,0,0,0,0,1
Cody Gakpo~Cody Mathès Gakpo~HOL~PE~PD~1999-5-7~193~D~87~88~18~2030~6143,98,25,1,5,0,0,1,13,2,1,8
Virgil van Dijk~~HOL~ZAG~~1991-7-8~195~D~86~87~4~2027~9351,104,13,0,13,0,0,0,5,0,0,15,0,104
Jérémy Jacquet~~FRA~ZAG~~2005-7-13~190~D~84~88~5~2031~2602,30,0,0,0,0,0,0,1,0,0,5,1
Milos Kerkez~~HUN~LE~~2003-11-7~180~E~84~84~6~2030~6754,89,4,0,0,0,0,0,7,4,0,12
Giorgi Mamardashvili~~GEO~GOL~~2000-9-29~197~E~84~84~25~2031~4772,54,0,0,0,0,0,0,0,0,0,2
Jeremie Frimpong~Jeremie Agyekum Frimpong~HOL~LD~PD~2000-12-10~171~D~84~84~30~2030~5221,83,7,0,0,0,0,0,13,7,0,8
Víctor Muñoz~Víctor Muñoz Villanueva~ESP~PE~PD~2003-7-13~173~D~83~83~23~2032~2781,40,7,0,2,0,0,0,5,2,0,3
Conor Bradley~~IRN~LD~~2003-7-9~180~D~82~82~12~2029~2267,46,0,0,0,0,0,0,5,0,0,11
Ronald Araújo~Ronald Federico Araújo da Silva~URU~ZAG~LD~1999-3-7~191~D~80~81~33~2027~3239,65,6,0,5,0,0,0,3,0,0,7,1,32~BAR
Giovanni Leoni~~ITA~ZAG~~2006-12-21~196~D~79~86~15~2031~1285,18,1,0,1,0,0,0,0,0,0,3,1
Federico Chiesa~~ITA~PD~ATA~1997-10-25~175~D~78~79~14~2028~1070,47,4,0,0,0,0,1,3,0,0,4
Joe Gomez~Joseph David Gomez~ING~ZAG~~1997-5-23~188~D~78~79~2~2027~2033,47,0,0,0,0,0,0,2,0,0,8,0,1
Rio Ngumoha~Rio Chima Ngumoha~ING~PE~~2008-8-29~170~D~77~89~73~2028~1024,30,2,0,0,0,0,0,1
Wataru Endo~~JAP~VOL~ZAG~1993-2-9~178~D~76~77~3~2027~1016,40,0,0,0,0,0,0,1,0,0,1
Vítězslav Jaroš~~TCH~GOL~~2001-7-23~190~D~74~74~56~2028~2351,27,0,0,0,0,0,0,0,0,0,1
Kostas Tsimikas~Konstantinos Tsimikas~GRE~LE~~1996-5-12~179~E~73~73~21~2027~2510,51,0,0,0,0,0,0,3,1,2,5
Trey Nyoni~Treymaurice Nyoni~ING~MC~~2007-6-30~180~D~71~80~42~2032
Lewis Koumas~Lewis Terence Koumas~GAL~PE~ATA~2005-9-19~182~D~69~74~67~2029~575,7,3,0,0,0,0,0,1,1
James McConnell~James William McConnell~ING~VOL~MC~2004-9-13~175~D~66~70~53~2030
Luke Chambers~~ING~ZAG~LE~2004-6-24~181~E~64~67~44~
Jayden Danns~Jayden Alexander Danns~ING~ATA~~2006-1-16~183~D~59~66~76~`);
T('MCI', 94, 'Enzo Maresca', `
Erling Haaland~Erling Braut Haaland~NOR~ATA~~2000-7-21~195~E~94~94~9~2034~8277,101,76,11,10,0,0,7,13,1,0,4,0,2
Rayan Cherki~Mathis Rayan Cherki~FRA~MEI~PD~2003-8-17~180~D~89~90~10~2030~5896,100,23,0,1,0,0,0,35,4,1,6
Enzo Fernández~Enzo Jeremías Fernández~ARG~MC~VOL~2001-1-17~178~D~89~89~17~2031~8656,110,24,5,5,0,1,3,25,1,5,22,0,55
Elliot Anderson~Elliot Junior Anderson~ING~MC~VOL~2002-11-6~179~D~88~88~5~2031~7417,95,6,1,0,0,0,0,12,0,4,22,1
Marc Guéhi~Addji Keaninkin Marc-Israel Guéhi~ING~ZAG~~2000-7-13~183~D~88~88~6~2031~8276,96,8,0,1,0,0,0,6,2,0,17,1,73
Jérémy Doku~Jérémy Baffour Doku~BEL~PE~PD~2002-5-27~173~D~88~88~11~2031~5168,88,15,1,0,0,0,1,21,3,0,1
Joško Gvardiol~~CRO~ZAG~LE~2002-1-23~185~E~88~89~24~2031~6583,81,8,0,4,0,0,0,6,0,0,5
Antoine Semenyo~Antoine Serlom Semenyo~GAN~PD~~2000-1-7~185~D~88~89~42~2031~7595,92,33,2,0,0,1,6,12,2,0,17,0,1
Phil Foden~Philip Walter Foden~ING~MEI~~2000-5-28~171~E~88~89~47~2030~5871,97,23,0,1,0,0,2,13,0,4,7
Gianluigi Donnarumma~~ITA~GOL~~1999-2-25~196~D~87~88~1~2030~8032,90,0,0,0,0,0,0,0,0,0,11,0,4
Rúben Dias~Rúben dos Santos Gato Alves Dias~POR~ZAG~~1997-5-14~187~D~87~88~3~2029~6196,78,2,0,0,0,0,0,0,0,0,11,0,16
Matheus Nunes~Matheus Luiz Nunes~POR~LD~~1998-8-27~184~D~86~87~27~2028~6659,90,3,1,0,0,0,0,18,7,0,16
Nico O'Reilly~~ING~LE~VOL~2005-3-21~193~E~86~90~33~2030~5335,74,14,0,7,0,0,1,8,2,0,10
Iliman Ndiaye~Iliman Cheikh Baroy Ndiaye~SEN~PD~~2000-3-6~180~D~86~86~7~2031~6014,78,19,5,0,0,0,0,5,0,0,6
Abdukodir Khusanov~Abduqodir Xikmatjon oʻgʻli Xusanov~UZB~ZAG~LD~2004-2-29~186~D~85~89~45~2031~4871,64,1,0,0,0,0,0,0,0,0,12,1
Rayan Aït-Nouri~~AGL~LE~~2001-6-6~180~E~84~85~21~2030~5789,80,5,0,1,0,0,0,12,4,1,12,1
Gerónimo Rulli~~ARG~GOL~~1992-5-20~189~D~82~82~28~2028~6480,72,0,0,0,0,0,0,0,0,0,4
Ayyoub Bouaddi~~MAR~MC~VOL~2007-10-2~185~D~82~90~32~2031~4914,75,0,0,0,0,0,0,3,0,0,12,2
Rico Lewis~Rico Mark Lewis~ING~LD~VOL~2004-11-21~169~D~81~84~82~2030~4085,64,4,0,0,0,0,0,7,0,0,7,2
Mateo Kovačić~~CRO~MC~~1994-5-6~177~D~80~81~8~2027~3189,52,7,0,0,0,0,0,5,0,0,6,1
Vitor Reis~Vitor de Oliveira Nunes dos Reis~BRA~ZAG~~2006-1-12~186~D~80~87~22~2029~3514,42,1,0,1,0,0,0,1,0,0,10,1
Allan~Allan Andrade Elias~BRA~PD~MEI~2004-4-19~176~E~79~82~37~2031~2318,49,6,0,0,0,0,0,6,0,0,3,2
Ryan McAidoo~~ING~PD~PE~2008-6-24~174~E~66~78~56~
Marcus Bettinelli~~ING~GOL~~1992-5-24~194~D~65~66~13~2027
Kaden Braithwaite~Kaden Elliot Braithwaite~ING~ZAG~~2008-2-8~194~~63~73~61~
Floyd Samba~~ALE~MC~~2009-1-15~183~D~63~76~75~`);
T('MUN', 90, 'Mauricio Pochettino', `
Matheus Cunha~Matheus Santos Carneiro da Cunha~BRA~ATA~PD,MEI~1999-5-27~183~D~88~89~10~2030~5635,73,30,0,0,0,0,3,8,1,0,7,1
Bryan Mbeumo~Bryan Tetsadong Marceau Mbeumo~CAM~PD~PE,ATA~1999-8-7~171~E~88~89~19~2030~6519,78,32,5,1,0,0,5,12,4,2,8
Benjamin Šeško~~SVN~ATA~~2003-5-31~195~D~88~91~30~2030~5077,77,33,4,5,0,0,6,7,0,0,4,1
Bruno Fernandes~Bruno Miguel Borges Fernandes~POR~MEI~~1994-9-8~179~D~87~88~8~2027~8107,94,26,11,0,0,3,2,39,11,9,12,3,89
Carlos Baleba~Carlos Noom Quomah Baleba~CAM~VOL~MC~2004-1-3~179~E~86~88~20~2031~5331,79,3,0,0,0,0,0,2,0,0,17,1
Kobbie Mainoo~Kobbie Boateng Mainoo~ING~MC~VOL~2005-4-19~184~D~86~90~37~2031~3810,66,3,0,0,0,0,0,4,1,0,10
Senne Lammens~~BEL~GOL~~2002-7-7~193~D~85~86~1~2030~6030,67
Marcus Rashford~~ING~PE~ATA~1997-10-31~188~D~85~85~9~2028~5047,91,24,2,2,0,2,5,20,5,5,7
Amad Diallo~~CMF~PD~MEI~2002-7-11~173~E~85~85~16~2030~5593,81,16,0,3,0,0,0,11,2,0,9
Lisandro Martínez~~ARG~ZAG~~1998-1-18~175~E~84~85~6~2027~4275,54,3,0,1,0,0,0,2,1,0,9,1,5
Leny Yoro~Leny Jean-Luc Yoro~FRA~ZAG~~2005-11-13~190~D~84~89~15~2029~3746,65,1,0,1,0,0,0,1,0,0,8
Diogo Dalot~José Diogo Dalot Teixeira~POR~LD~~1999-3-18~184~D~83~83~2~2028~6990,87,4,0,0,0,0,0,7,1,0,12,1
Matthijs de Ligt~~HOL~ZAG~~1999-8-12~187~D~83~83~4~2029~4186,54,3,0,2,0,0,0,0,0,0,6
Andrey Santos~Andrey Nascimento dos Santos~BRA~MC~~2004-5-3~180~D~83~87~17~2031~5382,79,13,0,4,0,0,1,8,0,0,16,0,7
Patrick Dorgu~Patrick Chinazaekpere Dorgu~DIN~PE~LE~2004-10-26~185~E~83~87~13~2030~5095,71,7,0,2,0,0,0,5,1,0,11,2
Youri Tielemans~Youri Marion A. Tielemans~BEL~MC~MEI~1997-5-7~176~D~83~84~18~2031~7275,90,6,0,2,0,0,1,17,2,6,7,0,4
Manuel Ugarte~Manuel Ugarte Ribeiro~URU~VOL~MC~2001-4-11~182~D~82~82~25~2029~4179,73,2,0,0,0,0,0,6,0,0,17
Mason Mount~Mason Tony Mount~ING~MEI~~1999-1-10~181~D~82~83~7~2028~2039,52,6,0,0,0,0,0,1,0,1,7
Noussair Mazraoui~~MAR~LD~ZAG~1997-11-14~183~D~80~80~3~2028~6038,84,0,0,0,0,0,0,3,0,0,8
Harry Maguire~Harry Jacob Maguire~ING~ZAG~~1993-3-5~194~D~80~80~5~2027~4406,64,6,0,6,0,0,0,3,0,0,13,1,1
Joshua Zirkzee~Joshua Orobosa Zirkzee~HOL~ATA~PE~2001-5-22~193~D~80~82~11~2029~2696,72,8,0,1,0,0,0,3,0,0,7
Ayden Heaven~Ayden Edford Heaven~ING~ZAG~~2006-9-22~189~E~80~88~26~2029~1249,24,0,0,0,0,0,0,1,0,0,3
Luke Shaw~Luke Paul Hoare Shaw~ING~LE~ZAG~1995-7-12~178~E~78~79~23~2027~3790,50,1,0,0,0,0,0,1,0,0,10,0,1
Harry Amass~Harry John Amass~ING~LE~~2007-3-16~181~E~68~78~41~2027
Karl Darlow~~GAL~GOL~~1990-10-8~190~D~65~65~12~2028~2430,27,0,0,0,0,0,0,0,0,0,1
Shea Lacey~~ING~PD~MEI~2007-4-14~167~E~64~73~31~2029
Tyler Fletcher~Tyler Robert Fletcher~ESC~MC~VOL~2007-3-19~183~D~63~71~39~2028
Tom Heaton~Thomas David Heaton~ING~GOL~~1986-4-15~188~D~61~61~22~2027
Jack Fletcher~Jack Davidson Fletcher~ING~MEI~~2007-3-19~180~E~59~67~38~2027`);
T('NEW', 88, 'Matthias Jaissle', `
Tino Livramento~Valentino Francisco Livramento~ING~LD~LE~2002-11-12~182~D~85~86~2~2028~4858,66,0,0,0,0,0,0,2,1,0,2
Malick Thiaw~Malick Laye Thiaw~ALE~ZAG~~2001-8-8~194~D~85~85~12~2029~7084,86,6,0,4,0,0,0,2,0,0,12
Sven Botman~Sven Adriaan Botman~HOL~ZAG~~2000-1-12~193~E~84~84~4~2030~3247,46,2,0,2,0,0,0,1,0,0,3
Nico González~Nicolás González Iglesias~ESP~VOL~~2002-1-3~188~D~84~85~6~2031~5782,85,11,0,2,0,0,0,5,0,0,23,1
Harvey Barnes~Harvey Lewis Barnes~ING~PE~PD~1997-12-9~180~D~84~84~11~2028~5271,93,25,0,1,0,0,5,10,5,0,2
Jacob Ramsey~Jacob Matthew Decourcey Ramsey~ING~MC~MEI~2001-5-28~180~D~84~84~41~2030~4582,87,6,0,0,0,0,0,8,0,0,8,2
Lewis Hall~Lewis Kieran Hall~ING~LE~VOL~2004-9-8~179~E~83~85~3~2031~5530,75,1,0,0,0,0,0,7,3,2,9
Joelinton~Joelinton Cássio Apolinário de Lira~BRA~MC~VOL~1996-8-14~186~D~83~83~7~2028~5392,74,10,0,3,0,0,0,5,0,0,27
Yoane Wissa~~RDC~ATA~PE~1996-9-3~176~D~83~84~9~2029~4138,68,25,1,5,0,0,1,6,0,0,9
Anthony Elanga~Anthony David Junior Elanga~SUE~PD~ATA~2002-4-27~178~D~83~84~19~2030~4937,95,11,0,0,0,0,3,13,6,1,2
William Osula~William Idemudia Daugaard Osula~DIN~ATA~~2003-8-4~193~D~82~84~10~2029~1535,51,11,0,2,0,0,2,3,0,0,1
Bazoumana Touré~~CMF~PE~~2006-3-2~178~E~82~89~17~2031~3221,50,7,0,1,0,0,2,13,3,0,3
Matias Fernandez-Pardo~~BEL~ATA~MEI,PD~2005-2-3~188~D~82~87~20~2031~4702,79,14,2,0,0,0,0,9,0,0,12
Nick Pope~Nicholas David Pope~ING~GOL~~1992-4-19~198~D~81~82~1~2027~5927,66,0,0,0,0,0,0,1,0,0,4
Lukáš Horníček~~TCH~GOL~~2002-7-13~197~D~81~82~21~2031~6760,76,0,0,0,0,0,0,0,0,0,4
Jacob Murphy~Jacob Kai Murphy~ING~PD~PE~1995-2-24~179~D~80~81~23~2027~4677,83,12,0,0,0,0,1,17,8,0,6,0,2
Amar Dedić~~BOS~LD~~2002-8-18~180~D~79~80~37~2031~5033,69,1,0,0,0,0,0,10,2,0,10,2,5
Lewis Miley~~ING~MC~MEI~2006-5-1~189~D~79~87~67~2032~2662,51,5,0,2,0,0,0,4,1,1
Fabian Schär~Fabian Lukas Schär~SUI~ZAG~~1991-12-20~186~D~78~79~5~2027~4553,58,5,0,3,0,0,0,0,0,0,13,1
Joe Willock~Joseph George Willock~ING~MC~VOL~1999-8-20~179~D~78~79~28~2027~2863,74,4,0,1,0,0,0,5,1,0,11
Aladji Bamba~~FRA~VOL~~2006-7-14~193~D~77~85~8~2031~974,23,0,0,0,0,0,0,2,0,0,2
Dan Burn~Daniel Johnson Burn~ING~ZAG~LE~1992-5-9~201~E~77~77~33~2028~7026,84,3,0,3,0,0,0,6,0,0,24,1,4
Ewen Jaouen~~FRA~GOL~~2005-12-29~197~~69~76~24~2030
Sean Steur~~HOL~MC~~2008-1-11~183~D~69~80~14~2031~1381,24,1,0,0,0,0,0,2,0,0,2`);
T('NFO', 86, 'Oliver Glasner', `
Morgan Gibbs-White~Morgan Anthony Gibbs-White~ING~MEI~~2000-1-27~171~D~88~88~10~2028~7143,91,25,2,5,0,1,2,15,4,1,16,1,62
Murillo~Murillo Santiago Costa dos Santos~BRA~ZAG~~2002-7-4~180~E~86~86~5~2030~6255,78,4,0,1,0,0,0,0,0,0,13
Ousmane Diomande~~CMF~ZAG~~2003-12-4~188~D~85~87~2~2030~5612,73,3,0,3,0,0,0,1,0,0,14,2
Callum Hudson-Odoi~Callum James Hudson-Odoi~ING~PE~~2000-11-7~175~D~83~83~7~2028~5063,79,11,0,0,0,0,0,6,0,0,2
Dan Ndoye~Dan Assane Ndoye~SUI~PD~~2000-10-25~183~D~83~84~14~2030~5184,81,11,2,1,0,0,0,7,0,0,7
Nikola Milenković~~SER~ZAG~~1997-10-12~195~D~83~83~31~2029~8034,93,6,0,2,0,0,0,3,0,0,10
Neco Williams~Neco Shay Williams~GAL~LE~LD~2001-4-13~183~D~82~82~3~2030~6977,92,3,0,0,0,0,0,7,2,1,16,1,1
Igor Jesus~Igor Jesus Maciel da Cruz~BRA~ATA~~2001-2-25~180~D~82~83~11~2029~4477,66,21,2,7,0,0,1,6,1,0,6
Arnaud Kalimuendo~Arnaud Kalimuendo-Muinga~FRA~ATA~~2002-1-20~175~D~82~82~15~2030~4406,66,25,6,1,0,0,2,5,1,0,6
Daniel Muñoz~Daniel Muñoz Mejía~COL~LD~~1996-5-26~180~D~82~82~27~2029~8002,95,14,0,3,0,0,2,11,3,0,20,1
Liam Delap~Liam Rory Delap~ING~ATA~~2003-2-8~187~D~82~83~19~2031~4538,86,15,2,0,0,0,3,6,1,0,21,1
Ibrahim Sangaré~~CMF~VOL~~1997-12-2~191~D~81~82~6~2029~4075,67,2,0,0,0,0,0,7,0,0,11
Ola Aina~Temitayo Olufisayo Olaoluwa Aina~NIG~LD~LE~1996-10-8~184~D~81~83~34~2028~5261,63,2,0,0,0,0,0,2,2,0,8
Chris Wood~Christopher Grant Wood~NZL~ATA~~1991-12-7~191~D~80~80~9~2027~4490,63,25,5,8,0,0,1,5,0,0,1,0,5
James McAtee~James John McAtee~ING~MEI~MC~2002-10-18~180~E~80~81~24~2030~1778,51,8,1,1,0,0,0,2,0,0,5
Nicolás Domínguez~Nicolás Martín Domínguez~ARG~MC~~1998-6-28~179~D~79~79~8~2028~4463,80,2,0,2,0,0,0,2,0,0,16,0,1
Matz Sels~Matz Willy Els Sels~BEL~GOL~~1992-2-26~188~D~79~80~26~2028~7019,80,0,0,0,0,0,0,0,0,0,6,0,1
Nicolò Savona~~ITA~LD~LE,ZAG~2003-3-19~192~D~79~80~37~2030~4018,60,4,0,1,0,0,0,3,1,0,9
Xaver Schlager~~AUT~MC~~1997-9-28~174~E~77~77~21~2028~2460,38,3,0,0,0,0,0,2,0,0,7,0,3
Jair Cunha~Jair Paula da Cunha Filho~BRA~ZAG~~2005-3-7~198~D~77~83~23~2030~2272,30,1,0,1,0,0,0,1,0,0,1
John Victor~John Victor Maciel Furtado~BRA~GOL~~1996-2-13~197~D~76~77~12~2028~2688,30,0,0,0,0,0,0,0,0,0,3
Luca Netz~~ALE~LE~~2003-5-15~184~E~75~75~25~2030~2438,49,1,0,0,0,0,0,4,1,2,4
Ryan Yates~Ryan James Yates~ING~MC~VOL~1997-11-21~190~D~75~75~22~2028~3580,74,6,0,2,0,0,0,4,2,0,17,0,32
Steven Benda~Steven-Andreas Benda~ALE~GOL~~1998-10-1~192~D~66~66~33~2027~540,6`);
T('SUN', 84, 'Régis Le Bris', `
Habib Diarra~Mouhamadou Habib Mbacke Diarra~SEN~MC~~2004-1-3~179~D~84~85~19~2030~4215,58,8,4,0,0,0,0,7,2,0,14,0,27
Robin Roefs~Robin Gerardus Petrus Roefs~HOL~GOL~~2003-1-17~193~E~84~84~22~2031~6210,69,0,0,0,0,0,0,0,0,0,4
Brian Brobbey~Brian Ebenezer Adjei Brobbey~HOL~ATA~~2002-2-1~181~D~83~83~9~2031~4413,79,17,0,3,0,0,0,7,0,0,13
Noah Sadiki~Noah Junior Sadiki~RDC~MC~VOL~2004-12-17~173~D~83~87~27~2030~6960,84,1,0,0,0,0,0,3,0,0,20
Enzo Le Fée~Enzo Jérémy Le Fée~FRA~MC~~2000-2-3~170~D~82~83~28~2031~3756,50,6,3,0,0,0,0,6,0,1,7
Trai Hume~~IRN~LD~~2002-3-18~180~D~81~81~32~2030~3310,41,2,0,0,0,0,0,1,0,0,11,0,5
Granit Xhaka~~SUI~VOL~~1992-9-27~186~E~81~83~34~2028~7424,88,4,1,0,0,0,0,13,1,2,18,0,37
Malick Fofana~Malick Martin Fofana~BEL~PE~PD~2005-3-31~169~D~81~85~39~2031~2991,55,13,0,0,0,0,2,6,1,0,4
Kevin Danso~~AUT~ZAG~~1998-9-19~190~D~80~81~4~2027~4686,66,0,0,0,0,0,0,0,0,0,14~TOT
Dan Ballard~Daniel George Ballard~IRN~ZAG~~1999-9-22~187~D~80~81~5~2029~2257,31,2,0,1,0,0,0,1,0,0,5,1
Chemsdine Talbi~~MAR~PD~PE~2005-5-9~175~D~80~86~7~2030~3276,66,11,0,0,0,0,1,6,2,0,1
Wilson Isidor~~HAI~ATA~~2000-8-27~186~D~80~80~18~2030~1624,44,9,0,2,0,0,2,0,0,0,3
Nordi Mukiele~Nordi Mukiele Mulere~FRA~LD~ZAG~1997-11-1~187~D~80~80~20~2029~4628,59,5,0,1,0,0,0,4,3,0,12,1
Omar Alderete~Omar Federico Alderete Fernández~PAR~ZAG~LE~1996-12-26~188~E~79~80~15~2029~6298,74,2,0,2,0,0,0,1,1,0,15
Nilson Angulo~Nilson David Angulo Ramírez~EQU~PE~~2003-6-19~184~D~79~82~10~2030~3754,66,10,0,1,0,0,0,8,2,1,8,2
Chris Rigg~Christopher John Rigg~ING~MEI~~2007-6-18~177~E~78~88~11~2030~1070,22,1,0,0,0,0,0,1,0,0,2
Dayann Methalie~~FRA~LE~~2006-2-15~188~E~77~85~6~2031~1883,27,2,0,0,0,0,0,1,0,0,9
Reinildo~Reinildo Isnard Mandava~MOC~LE~~1994-1-21~180~E~75~76~17~2027~3755,58,0,0,0,0,0,0,1,0,0,15,1
Romaine Mundle~Romaine Lee Mundle~ING~PE~~2003-4-24~172~D~74~77~14~2030~672,17,0,0,0,0,0,0,0,0,0,1
Thomas Meunier~Thomas André A. Meunier~BEL~LD~~1991-9-12~191~D~73~74~12~2028~5440,78,4,0,0,0,0,0,4,1,0,12
Alan Browne~Alan James Browne~IRL~MC~~1995-4-15~179~~72~73~8~2027
Melker Ellborg~Melker Åke Ellborg~SUE~GOL~~2003-5-22~191~D~71~72~31~2030~1440,16,0,0,0,0,0,0,0,0,0,2
Jocelin Ta Bi~~CMF~PD~~2005-2-9~175~E~66~70~37~2030
Luke O'Nien~Luke Terry O'Nien~ING~ZAG~~1994-11-21~174~D~65~66~13~2027~924,16,0,0,0,0,0,0,1,0,0,2,1,3
Abdoullah Ba~Abdoullah Mustapha Ba~MTN~PD~MEI,PE~2003-7-31~180~D~65~68~46~2027
Timur Tutierov~Timur Volodymyrovych Tutierov~UCR~PE~PD~2005-6-11~183~D~60~67~57~2028
Simon Moore~Simon William Moore~ING~GOL~~1990-5-19~191~D~59~59~21~2027
Jules Ahoka~~RDC~VOL~MC~2006-5-8~191~~53~60~29~2031
Juan Riquelme Angulo~Juan Riquelme Angulo Caicedo~EQU~ATA~~2008-1-12~193~~50~59~50~`);
T('ARS', 94, 'Mikel Arteta', `
Declan Rice~~ING~MC~~1999-1-14~188~D~91~91~41~2031~8354,105,13,0,1,0,2,1,21,4,8,16,1,3
William Saliba~William Alain André Gabriel Saliba~FRA~ZAG~~2001-3-24~192~D~90~90~2~2030~8436,98,3,0,1,0,0,0,1,0,0,6,1
Bukayo Saka~Bukayo Ayoyinka Temidayo Moses Saka~ING~PD~~2001-9-5~178~E~90~91~7~2030~5780,85,24,4,1,0,1,3,21,3,6,8,0,31
David Raya~David Raya Martín~ESP~GOL~~1995-9-15~183~D~88~89~1~2028~9180,102,0,0,0,0,0,0,0,0,0,6
Gabriel Magalhães~Gabriel dos Santos Magalhães~BRA~ZAG~~1997-12-19~190~E~88~89~6~2029~7619,91,9,0,6,0,0,0,6,0,0,11,0,9
Jurriën Timber~Jurriën David Norman Timber~HOL~LD~ZAG~2001-6-17~179~D~88~89~12~2028~6676,87,6,0,5,0,0,0,10,2,0,15
Martín Zubimendi~Martín Zubimendi Ibáñez~ESP~VOL~~1999-2-2~181~D~88~89~36~2030~8194,104,8,0,2,0,0,0,4,1,0,19
Bruno Guimarães~Bruno Guimarães Rodriguez Moura~BRA~MC~~1997-11-16~182~D~88~88~39~2030~7201,88,14,2,4,0,0,1,17,2,2,18,0,75
Martin Ødegaard~~NOR~MEI~~1998-12-17~178~E~87~87~8~2028~5308,79,7,1,0,0,0,0,18,1,3,4,0,60
Viktor Gyökeres~Viktor Einar Gyökeres~SUE~ATA~~1998-6-4~189~D~87~88~14~2030~7420,102,71,20,2,0,3,6,15,0,0,11
Eberechi Eze~Eberechi Oluchi Eze~ING~MEI~~1998-6-29~179~D~87~88~10~2029~6433,95,23,1,0,0,0,2,15,1,0,3
Piero Hincapié~Piero Martín Hincapié Reyna~EQU~ZAG~LE~2002-1-9~184~E~86~87~5~2031~6984,90,4,0,2,0,0,0,4,1,0,14,1
Kai Havertz~Kai Lukas Havertz~ALE~ATA~MEI~1999-6-11~193~E~86~87~29~2028~3737,58,21,2,4,0,0,6,10,0,0,8
Riccardo Calafiori~~ITA~LE~ZAG~2002-5-19~188~E~86~87~33~2029~3679,63,4,0,1,0,0,0,5,1,0,13
Noni Madueke~Chukwunonso Azuka Tristan Madueke~ING~PD~~2002-3-10~182~E~86~86~20~2030~5019,90,19,0,3,0,0,0,7,1,4,4
Ezri Konsa~Ezri Ngoyo Konsa~ING~ZAG~LD~1997-10-23~183~D~85~86~15~2030~8663,100,5,0,1,0,0,0,0,0,0,3,1,11
Christos Tzolis~~GRE~PE~~2002-1-30~179~D~84~85~17~2031~7306,91,31,5,2,0,0,0,36,4,13,12,1
Ben White~Benjamin William White~ING~LD~ZAG~1997-10-8~186~D~83~83~4~2028~3411,56,1,0,1,0,0,0,4,1,1,6,0,1
Cristhian Mosquera~Cristhian Andrey Mosquera Ibargüen~ESP~ZAG~~2004-6-27~191~D~83~86~3~2030~5547,75,1,0,0,0,0,0,0,0,0,10
Mikel Merino~Mikel Merino Zazón~ESP~MC~VOL~1996-6-22~189~E~83~84~23~2028~4485,78,16,0,9,0,0,1,8,0,0,9,1,3
Myles Lewis-Skelly~Myles Anthony Lewis-Skelly~ING~LE~VOL~2006-9-26~178~E~82~88~49~2030~3844,69,1,0,0,0,0,0,6,1,0,11,2
Kepa Arrizabalaga~Kepa Arrizabalaga Revuelta~ESP~GOL~~1994-10-3~189~D~79~80~13~2028~4227,47,0,0,0,0,0,0,0,0,0,6
Illan Meslier~Illan Stéphane Meslier~FRA~GOL~~2000-3-2~197~E~77~78~30~2028`);
T('BRE', 87, 'Keith Andrews', `
Igor Thiago~Igor Thiago Nascimento Rodrigues~BRA~ATA~~2001-6-26~190~D~87~88~9~2031~3638,49,25,9,2,0,0,4,1,0,0,8
Caoimhín Kelleher~Caoimhín Odhrán Kelleher~IRL~GOL~~1998-11-23~188~D~85~85~1~2030~4860,54,0,0,0,0,0,0,0,0,0,1
Kevin Schade~~ALE~PE~~2001-11-27~185~D~84~85~7~2028~5487,79,19,0,7,0,0,3,6,0,0,9,1
Dango Ouattara~Dango Aboubacar Faissal Ouattara~BFA~PD~~2002-2-11~177~E~84~84~11~2030~5114,78,16,0,4,0,0,2,9,1,1,8
Mamadou Sangaré~~MLI~MC~~2002-6-26~181~E~84~85~18~2031~5746,72,5,0,0,0,0,1,5,0,0,18,2
Sepp van den Berg~~HOL~ZAG~LD~2001-12-20~192~D~83~84~4~2029~5930,71,0,0,0,0,0,0,2,0,0,5
Nathan Collins~Nathan Michael Collins~IRL~ZAG~~2001-4-30~195~D~83~84~22~2029~6796,81,4,0,3,0,0,0,6,0,0,12,0,35
Mikkel Damsgaard~Mikkel Krogh Damsgaard~DIN~MEI~MC~2000-7-3~180~D~83~83~24~2030~5431,77,6,0,1,0,0,0,14,3,2,2
Michael Kayode~Michael Olabode Kayode~ITA~LD~~2004-7-10~179~D~83~85~33~2032~4643,68,1,0,1,0,0,0,3,1,0,11
Yehor Yarmolyuk~Yehor Romanovych Yarmolyuk~UCR~MC~~2004-3-1~183~D~82~87~6~2033~4550,75,1,0,0,0,0,0,2,0,0,14
Keane Lewis-Potter~Keane William Lewis-Potter~ING~PE~PD,LE~2001-2-22~170~D~82~82~23~2032~5502,81,7,0,2,0,0,0,7,3,0,9
El Hadji Malick Diouf~~SEN~LE~~2004-12-28~183~E~81~85~25~~6289,77,7,0,0,0,0,0,9,7,1,14
Kristoffer Ajer~Kristoffer Vassbakk Köpp Ajer~NOR~ZAG~LD~1998-4-17~198~D~80~81~20~2030~3755,57,0,0,0,0,0,0,2,0,0,9
Jaidon Anthony~Jaidon Kya Denley Anthony~ING~PE~PD~1999-12-1~183~D~80~81~19~2030~2825,38,9,0,0,0,0,1,2,0,0,4
Aaron Hickey~Aaron Buchanan Hickey~ESC~LD~LE~2002-6-10~185~D~79~80~2~2028~1093,27,1,0,0,0,0,0,0,0,0,2
Vitaly Janelt~~ALE~VOL~~1998-5-10~184~E~79~80~27~2030~4071,63,2,0,1,0,0,0,7,1,1,12,0,6
Mathias Jensen~~DIN~MC~~1996-1-1~180~D~79~80~8~2027~3679,68,5,1,0,0,0,1,5,2,1,5,0,10
Rico Henry~Rico Antonio Henry~JAM~LE~~1997-7-8~170~E~78~80~3~2027~1911,36,0,0,0,0,0,0,0,0,0,2
Callum Wilson~Callum Eddie Graham Wilson~ING~ATA~~1992-2-27~180~D~77~78~13~2027~1750,55,8,0,1,0,0,1,1,0,0,2
Antoni Milambo~Antoni-Djibu Milambo~HOL~MEI~~2005-4-3~179~D~77~82~17~2030~3144,45,7,0,0,0,0,0,7,0,0,3
Fábio Carvalho~Fábio Leandro Freitas Gouveia Carvalho~POR~MEI~PE~2002-8-30~170~D~75~75~14~2029~989,30,5,1,0,0,0,0,2,0,0,2
Kaye Furo~Kaye Furo Tamuno Iyowuna~BEL~ATA~~2007-2-6~190~D~71~79~47~2031
Hákon Valdimarsson~Hákon Rafn Valdimarsson~ISL~GOL~~2001-10-13~193~D~70~71~12~2030~954,11
Jannik Schuster~~AUT~ZAG~~2003-4-20~190~~68~70~44~
Gustavo Nunes~Gustavo Nunes Fernandes Gomes~BRA~PE~~2005-11-20~173~D~66~74~39~2030
Josh Dasilva~Pelenda Joshua Tunga Dasilva~ING~MC~~1998-10-23~184~E~65~66~10~2027
Kim Ji-soo~~COR~ZAG~~2004-12-24~192~D~65~68~36~2027
Ellery Balcombe~Ellery Ronald Balcombe~ING~GOL~~1999-10-15~190~D~60~61~31~2029~3150,35,0,0,0,0,0,0,2,0,0,3
Benjamin Fredrick~Benjamin Chiemela Fredrick~NIG~ZAG~LD~2005-5-28~183~D~58~64~48~2030~862,14,0,0,0,0,0,0,0,0,0,2`);
T('CHE', 91, 'Xabi Alonso', `
Cole Palmer~Cole Jermaine Palmer~ING~MEI~PE~2002-5-6~185~E~90~91~10~2034~6568,85,30,9,0,0,1,3,17,3,0,15,0,1
Moisés Caicedo~Moisés Isaac Caicedo Corozo~EQU~VOL~MC,LD~2001-11-2~178~D~90~90~25~2033~8787,104,7,0,1,0,0,0,5,0,0,33,1,9
Morgan Rogers~Morgan Elliot Rogers~ING~MEI~PD~2002-7-26~187~D~89~89~17~2033~9095,111,27,0,0,0,1,3,23,2,0,21
João Pedro~João Pedro Junqueira de Jesus~BRA~ATA~~2001-9-26~186~D~88~89~9~2034~5816,82,33,5,4,0,0,4,13,1,0,10,2,1
Pedro Neto~Pedro Lomba Neto~POR~PD~~2000-3-9~172~E~87~87~7~2032~7239,104,18,0,1,0,0,1,20,7,0,17,1
Reece James~Reece Lewis James~ING~LD~VOL~1999-12-8~180~D~87~87~24~2032~4572,72,5,0,0,0,3,0,8,0,3,7,0,50
Emiliano Martínez~Damián Emiliano Martínez Romero~ARG~GOL~~1992-9-2~195~D~86~87~1~2029~8958,102,0,0,0,0,0,0,1,0,0,8,1,15
Maxence Lacroix~Maxence Guy Lacroix~FRA~ZAG~~2000-4-6~190~D~86~86~5~2032~8427,96,4,0,3,0,0,0,4,0,0,12,1,2
Levi Colwill~Levi Lamar Samuels Colwill~ING~ZAG~~2003-2-26~187~E~86~86~6~2029~3941,46,2,0,1,0,0,0,2,0,0,12
Malo Gusto~Malo Arthur Gusto~FRA~LD~~2003-5-19~178~D~84~85~27~2030~5942,97,3,0,1,0,0,1,7,0,1,12,1
Estêvão~Estêvão Willian Almeida de Oliveira Gonçalves~BRA~PD~~2007-4-24~178~E~84~92~41~2033~2898,52,9,1,0,0,0,0,6,0,2,12
Valentín Barco~~ARG~MC~~2004-7-23~170~E~83~87~4~2033~4666,63,3,0,0,0,0,0,7,1,0,10,1
Wesley Fofana~Wesley Tidjan Fofana~FRA~ZAG~~2000-12-17~185~D~82~84~3~2029~3810,51,0,0,0,0,0,0,2,1,0,15,2
Jamie Gittens~Jamie Jermaine Bynoe-Gittens~ING~PE~PD~2004-8-8~178~D~82~84~11~2032~3896,76,13,0,1,0,0,1,9,3,0,6
Jorrel Hato~Jorrel Evan Hato~HOL~LE~ZAG~2006-3-7~182~E~82~89~21~2032~6307,85,5,0,1,0,0,0,7,4,0,19
Emmanuel Emegha~Emmanuel Esseh Emegha~HOL~ATA~~2003-2-3~196~D~82~83~22~2033~3139,44,22,0,4,0,0,3,5,0,0,10,0,8
Marco Palestra~~ITA~LD~~2005-3-3~186~D~82~88~2~2033~3481,52,1,0,0,0,0,0,4,2,0,3
Mike Penders~Mike Louis Penders~BEL~GOL~~2005-7-31~200~E~81~84~39~2032~5171,58,0,0,0,0,0,0,0,0,0,5,1,1
Geovany Quenda~Geovany Tcherno Quenda~POR~PD~LD~2007-4-30~172~E~81~91~23~2034~4632,76,9,0,1,0,0,0,13,0,2,5
Roméo Lavia~~BEL~VOL~~2004-1-6~181~D~80~85~45~2030~1831,42,0,0,0,0,0,0,1,0,0,5
Josh Acheampong~Joshua Kofi Acheampong~ING~LD~ZAG~2006-5-5~190~D~79~84~34~2029~2140,42,2,0,1,0,0,0,0,0,0,2
Danny Welbeck~Daniel Nii Tackie Mensah Welbeck~ING~ATA~~1990-11-26~185~D~78~78~18~2028~4765,74,25,2,4,0,2,0,6,0,0,9,0,14
Pep Chavarría~Josep María Chavarría Pérez~ESP~LE~~1998-4-10~174~E~76~77~29~2031~6002,79,1,0,0,0,0,0,4,1,0,10,1
Aarón Anselmino~~ARG~ZAG~~2005-4-29~186~D~75~78~30~2031~602,14,1,0,1,0,0,0,1,0,0,1
Jordan Henderson~Jordan Brian Henderson~ING~VOL~MC~1990-6-17~183~D~72~73~14~2028~5243,80,2,0,1,0,0,0,9,2,1,17,0,35
Gabriel Slonina~Gabriel Pawel Slonina~EUA~GOL~~2004-5-15~193~D~70~71~44~2028
Olutayo Subuloye~Olutayo Peter Gabriel Subuloye~ING~ZAG~~2007-12-18~196~~64~73~37~
Mahdi Nicoll-Jazuli~~ING~MC~~2010-1-6~~~63~78~32~2028
Reggie Watson~~ING~MC~~2010-1-26~~~61~76~31~`);
T('CRY', 86, 'Thomas Frank', `
Adam Wharton~Adam James Wharton~ING~VOL~MC~2004-2-6~182~E~87~91~20~2029~5550,78,1,0,0,0,0,0,10,1,1,10,1
Dean Henderson~Dean Bradley Henderson~ING~GOL~~1997-3-12~188~D~85~86~1~2030~8370,93,0,0,0,0,0,0,0,0,0,9,0,26
Ismaïla Sarr~~SEN~PD~PE~1998-2-25~185~D~84~85~7~2029~7113,96,35,3,3,0,0,3,10,1,0,9
Jørgen Strand Larsen~~NOR~ATA~~2000-2-6~194~D~84~84~22~2030~5785,85,24,1,5,0,0,4,7,1,0,12,0,1
Jean-Philippe Mateta~~FRA~ATA~~1997-6-28~192~D~83~85~14~2027~6379,93,31,8,6,0,0,2,7,0,0,6
Yeremy Pino~Yeremy Jesús Pino Santos~ESP~PD~MEI,PE~2002-10-20~172~D~83~84~10~2030~5313,89,9,0,0,0,1,0,15,4,2,18,0,1
Tyrick Mitchell~Tyrick Kwon Mitchell~ING~LE~~1999-9-1~175~E~82~82~3~2027~7912,96,3,0,0,0,0,0,10,4,0,9
Quinten Timber~Quinten Ryan Crispito Timber~HOL~MC~~2001-6-17~177~D~82~82~23~2031~4985,66,10,3,1,0,0,0,5,0,0,13,0,22
Chris Richards~Christopher Jeffrey Richards~EUA~ZAG~~2000-3-28~188~D~82~83~26~2027~7035,84,3,0,2,0,0,0,1,0,0,13,1
Evann Guessand~Evann Ludovic Vidjannagni Guessand~CMF~PD~PE~2001-7-1~185~D~82~83~29~2027~4982,79,18,0,4,0,0,1,9,1,0,5~AVL
Dwight McNeil~Dwight James Matthew McNeil~ING~PE~MEI~1999-11-22~183~E~80~81~11~2030~2859,47,5,0,0,0,0,0,7,1,1,2
Óscar Mingueza~Óscar Mingueza García~ESP~LD~ZAG~1999-5-13~184~D~80~80~30~2030~5753,83,5,0,0,0,1,0,12,3,1,14
Anan Khalaili~~ISR~PD~LD~2004-9-3~183~D~80~84~25~2031~5987,81,7,0,0,0,0,0,7,3,0,16
Chadi Riad~Chadi Riad Dnanou~MAR~ZAG~~2003-6-17~187~E~79~80~4~2029~1149,17,0,0,0,0,0,0,2,0,0,3
Axel Disasi~Axel Wilson Arthur Disasi Mhakinis Belho~FRA~ZAG~~1998-3-11~191~D~79~80~5~2027~3180,42,3,0,2,0,0,0,2,0,0,6,0,4~CHE
Jaydee Canvot~Jaydee Bruce Hamady Canvot~FRA~ZAG~LD~2006-7-29~188~D~79~86~6~2029~3780,55,0,0,0,0,0,0,0,0,0,9
Walter Benítez~Walter Daniel Benítez~ARG~GOL~~1993-1-19~191~D~79~79~44~2028~4816,54,0,0,0,0,0,0,0,0,0,2
Daichi Kamada~~JAP~MEI~MC~1996-8-5~180~D~78~78~18~2027~5351,88,4,0,0,0,0,0,6,2,0,9,1
Ben Chilwell~Benjamin James Chilwell~ING~LE~~1996-12-21~178~E~78~79~33~~2664,40,1,0,0,0,1,0,3,2,0,7
Darío Osorio~Darío Esteban Osorio Osorio~CHI~PD~PE~2004-1-24~184~E~78~82~24~2027~4531,68,12,0,0,0,0,2,11,2,0,11,1~=FC Midtjylland
Jefferson Lerma~Jefferson Andrés Lerma Solís~COL~VOL~MC,ZAG~1994-10-25~179~D~77~78~8~2027~5641,94,1,0,1,0,0,0,5,2,0,19,0,1
Honest Ahanor~~ITA~ZAG~LE~2008-2-23~184~E~77~89~21~2027~2147,41,1,0,1,0,0,0,0,0,0,3,1~ATA
Eddie Nketiah~Edward Keddar Nketiah~ING~ATA~~1999-5-30~175~D~76~77~9~2029~1924,53,9,0,1,0,0,0,3,0,0,7,1
Cheick Doucouré~Cheick Oumar Doucouré~MLI~VOL~MC~2000-1-8~180~D~76~77~28~2029~517,14,0,0,0,0,0,0,0,0,0,1
Will Hughes~William James Hughes~ING~MC~~1995-4-17~185~E~75~76~19~2027~4653,86,0,0,0,0,0,0,5,0,2,20,0,2
Takehiro Tomiyasu~~JAP~ZAG~LE~1998-11-5~187~D~72~73~17~
Zavier Gozo~Zavier Didier Tapei Gozo~EUA~PD~ATA~2007-3-22~180~D~69~78~12~2031~2147,28,10,0,0,0,0,0,7,3,0,9
Remi Matthews~Remi Luke Matthews~ING~GOL~~1994-2-10~184~D~60~61~31~2027`);
T('FUL', 85, 'Álvaro Arbeloa', `
Bernd Leno~~ALE~GOL~~1992-3-4~189~D~82~82~1~2027~7020,78,0,0,0,0,0,0,1,0,0,8,0,24
Calvin Bassey~Calvin Chinedu Bassey~NIG~ZAG~LE~1999-12-31~185~E~82~83~3~2027~6398,75,3,0,3,0,0,0,0,0,0,15
Joachim Andersen~Joachim Christian Andersen~DIN~ZAG~~1996-5-31~192~D~82~82~5~2029~6067,69,1,0,0,0,0,0,2,0,0,15,2,25
Gonzalo García~Gonzalo García Torres~ESP~ATA~~2004-3-24~182~D~82~85~7~2031~1984,49,13,0,4,0,0,1,5,0,0,2
Kevin~Kevin Santos Lopes de Macedo~BRA~PE~PD~2003-1-4~176~D~82~83~11~2030~4399,71,17,3,0,0,0,1,9,2,1,10
Oscar Bobb~~NOR~PD~~2003-7-12~174~E~82~84~14~2031~1757,40,1,0,0,0,0,0,2,1,0,1
Sander Berge~Sander Gard Bolin Berge~NOR~VOL~~1998-2-14~195~D~82~82~16~2029~5673,76,0,0,0,0,0,0,1,1,0,11
Alex Iwobi~Alexander Chuka Iwobi~NIG~PE~~1996-5-3~180~D~82~82~17~2028~6341,82,13,0,0,0,0,1,11,2,1,4
Hugo Larsson~Hugo Emanuel Larsson~SUE~MC~~2004-6-27~187~D~81~85~15~2027~5923,81,8,0,1,0,0,0,5,0,0,3~SGE
Ryan Sessegnon~Kouassi Ryan Sessegnon~ING~LE~PE~2000-5-18~178~E~81~82~30~2027~2956,52,7,0,1,0,0,0,4,1,0,1
Antonee Robinson~~EUA~LE~~1997-8-8~183~E~81~82~33~2028~5374,67,1,1,0,0,0,0,11,3,0,14,0,20
Rodrigo Muniz~Rodrigo Muniz Carvalho~BRA~ATA~PE~2001-5-4~185~D~80~81~9~2030~2459,60,12,0,0,0,0,1,3,0,0,3
David Affengruber~David Leopold Affengruber~AUT~ZAG~~2001-3-19~185~D~80~81~22~2030~3206,41,2,0,1,0,0,0,2,0,0,7,1,1
Emile Smith Rowe~~ING~MEI~~2000-7-28~182~D~80~81~32~2029~4556,82,11,0,3,0,0,0,3,1,0,4
Shea Charles~Shea Emmanuel Charles~IRN~VOL~~2003-11-5~189~D~79~79~19~2031
Josh King~Joshua David Steven King~ING~MEI~~2007-1-3~172~D~79~85~24~2029~1800,49,2,0,0,0,0,0,2,0,0,5
Kenny Tete~Kenny Joelle Tete~HOL~LD~~1995-10-9~180~D~78~79~2~2028~3665,45,1,0,0,0,0,0,2,0,0,7
Timothy Castagne~~BEL~LD~~1995-12-5~185~D~78~78~21~2027~4632,68,1,0,1,0,0,0,2,0,0,8
Jorge Cuenca~Jorge Cuenca Barreno~ESP~ZAG~LE~1999-11-17~190~E~75~76~4~2028~2145,33,0,0,0,0,0,0,0,0,0,9
César Palacios~César Palacios Pérez~ESP~MEI~~2004-11-11~182~D~74~78~8~2031
Benjamin Lecomte~Benjamin Pascal Lecomte~FRA~GOL~~1991-4-26~187~E~72~72~23~2028~3330,37,0,0,0,0,0,0,0,0,0,0,0,16
Manuel Ángel~Manuel Ángel Morán Ibáñez~ESP~MC~~2004-3-15~170~D~71~75~20~2029
Harrison Reed~Harrison James Reed~ING~MC~VOL~1995-1-27~176~D~70~70~6~2027~879,30,2,0,0,0,0,0,1,0,1,4,0,3
Tom Cairney~Thomas Cairney~ESC~MC~VOL~1991-1-20~186~E~66~67~10~2027~1892,57,4,0,1,0,0,0,1,0,0,6,1,15
Jonah Kusi-Asare~Jonah Daniel Kusi-Asare~SUE~ATA~~2007-7-4~196~D~65~75~18~2031
Alex Borto~~EUA~GOL~~2005-2-1~~~61~65~36~`);
T('TOT', 88, 'Roberto De Zerbi', `
Sandro Tonali~~ITA~VOL~~2000-5-8~181~D~88~89~16~2032~6821,93,7,0,0,0,0,0,8,0,3,12,0,1
Mohammed Kudus~~GAN~PD~MEI~2000-8-2~175~E~86~86~20~2031~4631,60,8,1,2,0,0,0,9,4,0,7,1
Omar Marmoush~Omar Khaled Mohamed Abdelsalam Marmoush~EGI~ATA~PD~1999-2-7~180~D~86~86~22~2027~5733,95,38,4,1,0,3,3,19,0,5,6~MCI
Micky van de Ven~~HOL~ZAG~LE~2001-4-19~193~E~86~87~37~2031~5790,68,7,0,3,0,0,1,3,0,0,18,1,18
Jan Paul van Hecke~~HOL~ZAG~~2000-6-8~189~D~85~85~6~~7002,81,5,0,3,0,0,0,4,1,0,17,1
Mateus Fernandes~Mateus Gonçalo Espanha Fernandes~POR~MC~MEI~2004-7-10~178~D~85~89~18~2031~6466,80,8,0,1,0,0,1,9,1,2,15
Xavi Simons~Xavi Quentin Shay Simons~HOL~MEI~PD~2003-4-21~179~D~84~86~7~2030~5511,76,18,2,0,0,0,2,16,1,2,15,1,1
Pedro Porro~Pedro Antonio Porro Sauceda~ESP~LD~~1999-9-13~173~D~84~84~23~2031~7901,96,6,0,2,0,0,2,14,5,4,21,0,3
Conor Gallagher~Conor John Gallagher~ING~MC~~2000-2-6~182~D~83~84~8~2031~4853,95,8,0,1,0,0,2,8,1,0,8
Destiny Udogie~Iyenoma Destiny Udogie~ITA~LE~~2002-11-28~186~E~83~84~13~2030~4368,62,0,0,0,0,0,0,2,1,0,7
Dominic Solanke~Dominic Ayodele Solanke-Mitchell~ING~ATA~~1997-9-14~187~D~83~84~19~2030~4188,61,20,3,2,0,0,0,7,0,0,1
Marcos Senesi~Marcos Nicolás Senesi Barón~ARG~ZAG~~1997-5-10~185~E~82~83~5~2030~4708,59,0,0,0,0,0,0,5,0,0,13,0,1
Richarlison~Richarlison de Andrade~BRA~ATA~~1997-5-10~184~D~82~82~9~2027~3527,65,17,1,7,1,0,0,7,0,0,12
James Maddison~James Daniel Maddison~ING~MEI~~1996-11-23~175~D~82~82~10~2028~2646,46,12,0,0,0,1,2,10,1,2,6,0,5
Archie Gray~Archie James Francis Gray~ING~VOL~MC,ZAG~2006-3-12~187~D~81~88~14~2030~5028,76,2,0,1,0,0,0,3,1,0,9
Lucas Bergvall~Lucas Erik Holger Bergvall~SUE~MC~~2006-2-2~187~D~81~89~15~2031~3681,77,1,0,1,0,0,0,8,0,0,10
Rodrigo Bentancur~Rodrigo Bentancur Colman~URU~VOL~MC~1997-6-25~187~D~81~81~30~2029~5669,81,4,0,2,0,0,0,1,0,0,23,0,1
Tosin Adarabioyo~~ING~ZAG~~1997-9-24~196~D~80~80~4~2029~4523,69,7,0,4,2,0,0,1,0,0,11,0,2
Mykhailo Mudryk~Mykhailo Petrovych Mudryk~UCR~PE~~2001-1-5~175~D~80~81~27~2027~670,13,3,0,1,0,0,0,3,1~CHE
Antonín Kinský~~TCH~GOL~~2003-3-13~190~D~80~80~31~2031~4157,47,0,0,0,0,0,0,0,0,0,1
Mathys Tel~Mathys Henri Tel~FRA~ATA~~2005-4-27~183~D~79~83~11~2031~3356,71,7,1,0,0,0,1,4,3,0,4
Dejan Kulusevski~~SUE~MEI~PE~2000-4-25~186~E~79~81~21~2028~3039,45,9,0,0,0,0,2,8,4,0,5,0,1
Wilson Odobert~Wilson Serge Eric Odobert~FRA~PE~MEI~2004-11-28~182~D~79~82~28~2029~2596,53,5,0,0,0,0,0,4,1
Andy Robertson~Andrew Henry Robertson~ESC~LE~~1994-3-11~178~E~78~79~3~2030~5237,80,3,0,0,0,0,1,4,2,1,7,1,6
Ben Davies~Benjamin Thomas Davies~GAL~ZAG~LE~1993-4-24~181~E~74~75~33~2027~2215,30,1,0,0,0,0,0,0,0,0,6
Martin Dúbravka~~SVK~GOL~~1989-1-15~190~D~70~71~39~2027~4230,47,0,0,0,0,0,0,0,0,0,1
Sávio~Sávio Moreira de Oliveira~BRA~PD~~2004-4-10~176~~68~71~17~2031
Brandon Austin~Brandon Anthony Austin~EUA~GOL~~1999-1-8~188~D~61~62~40~2029
Jun'ai Byfield~Jun'ai De'Andre Ashlee Byfield~ING~ZAG~~2008-12-6~185~~57~67~67~2027
Luca Williams-Barnett~Luca James Williams-Barnett~ING~MEI~ATA~2008-10-1~179~D~56~66~68~2031`);
T('ATH', 83, 'Edin Terzić', `
Unai Simón~Unai Simón Mendibil~ESP~GOL~~1997-6-11~190~D~84~84~1~2029~6480,72,0,0,0,0,0,0,0,0,0,3,0,4
Nico Williams~Nicholas Williams Arthuer~ESP~PE~PD~2002-7-12~181~D~84~85~10~2035~5186,80,18,1,2,0,0,2,12,3,2,4
Mikel Jauregizar~Mikel Jauregizar Alboniga~ESP~MC~VOL~2003-11-13~177~D~83~83~18~2031~7039,97,6,0,0,0,0,0,4,0,0,19,2
Oihan Sancet~Oihan Sancet Tirapu~ESP~MEI~~2000-4-25~188~D~82~82~8~2032~4516,74,23,7,3,0,0,0,4,0,0,8,1
Dani Vivian~Daniel Vivian Moreno~ESP~ZAG~~1999-7-5~183~D~80~81~3~2032~7036,87,5,0,0,0,0,0,0,0,0,14,2
Beñat Prados~Beñat Prados Díaz~ESP~MC~VOL~2001-2-8~180~D~79~79~6~2031~2486,47,2,0,2,0,0,0,1,0,0,9
Iñaki Williams~Iñaki Williams Arthuer~GAN~PD~PE~1994-6-15~186~D~79~80~9~2028~6592,90,15,1,1,0,0,2,15,5,0,7,0,53
Aymeric Laporte~Aymeric Jean Louis Gérard Alphonse Laporte~ESP~ZAG~~1994-5-27~191~E~79~79~14~2028~4241,53,4,0,2,0,0,0,2,0,0,6
Aitor Paredes~Aitor Paredes Casamichana~ESP~ZAG~~2000-4-29~186~D~75~75~4~2029~5327,66,6,0,5,0,0,0,2,0,0,12,2
Gorka Guruzeta~Gorka Guruzeta Rodríguez~ESP~ATA~~1996-9-12~188~D~74~74~11~2028~6002,99,25,1,4,0,0,2,8,0,0,10,1
Álex Berenguer~Alejandro Berenguer Remiro~ESP~PE~MEI~1995-7-4~175~D~74~75~7~2027~6103,93,8,0,1,0,0,0,13,3,2,12
Aritz Conde~~ESP~PE~~1998-10-7~~~74~75~35~
Robert Navarro~Roberto Navarro Muñoz~ESP~PD~PE~2002-4-12~178~D~73~74~23~2030~3402,69,9,0,0,0,0,0,3,1,0,4
Jesús Areso~Jesús Areso Blanco~ESP~LD~~1999-7-2~182~D~72~73~12~2031~5266,75,0,0,0,0,0,0,5,1,1,15
Iñigo Ruiz de Galarreta~Iñigo Ruiz de Galarreta Etxeberria~ESP~MC~~1993-8-6~175~D~72~73~16~2027~5188,86,1,0,0,0,0,0,7,0,3,21
Alejandro Rego~Alejandro Rego Mora~ESP~MC~VOL~2003-6-11~192~D~72~72~20~2030~2030,41,1,0,0,0,0,0,1,1,0,7
Álvaro Djaló~Álvaro Djaló Dias-Fernandes~GNB~PE~PD~1999-8-16~175~D~72~72~25~2029~975,28,1,0,0,0,0,1,0,0,0,3
Álex Padilla~Alejandro Padilla Pérez~MEX~GOL~~2003-9-1~190~D~71~72~13~2029~1309,16,0,0,0,0,0,0,0,0,0,1,1
Yuri Berchiche~Yuri Berchiche Izeta~ESP~LE~~1990-2-10~181~E~71~72~17~2027~6362,83,1,0,1,0,0,0,9,2,0,15,0,12
Hugo Rincón~Hugo Rincón Lumbreras~ESP~LD~~2003-1-27~183~D~70~72~15~2028~1943,36,1,0,0,0,0,0,1,0,0,4
Beñat Gerenabarrena~Beñat Gerenabarrena Zendoia~ESP~VOL~~2003-3-29~173~~70~72~24~2029
Maroan Sannadi~Maroan Sannadi Harrouch~MAR~ATA~~2001-2-1~192~D~69~70~21~2029~1605,35,2,0,0,0,0,0,1,0,0,6
Peio Canales~Peio Canales Urtasun~ESP~MEI~~2005-1-17~175~D~68~75~28~2029
Yeray Álvarez~Yeray Álvarez López~ESP~ZAG~~1995-1-24~182~D~65~65~5~2028~2920,36,2,0,2,0,0,0,0,0,0,7,1,5
Nico Serrano~Nicolás Serrano Galdeano~ESP~PE~~2003-3-5~176~E~65~67~22~2028~844,34,3,0,0,0,0,1,0,0,0,1
Txus Vizcay~Jesús Vizcay Hurtado~ESP~ATA~~2005-8-5~186~~65~71~34~
Selton Sánchez~Selton Sued Sánchez Camilo~ESP~MC~VOL~2007-2-20~185~D~65~74~44~2029
Unai Egiluz~Unai Egiluz Arroyo~ESP~ZAG~~2002-3-19~186~D~58~58~~2028
Johaneko Louis-Jean~~FRA~LD~~2004-6-28~175~D~57~62~31~2028
Christian Imga~Christian Imga Mitogo~ESP~PE~~2009-2-17~190~~56~70~33~`);
T('ALA', 74, 'Quique Sánchez Flores', `
Antonio Sivera~Antonio Sivera Salvá~ESP~GOL~~1996-8-11~184~D~77~78~1~2030~6322,71,0,0,0,0,0,0,0,0,0,9,1,10
Antonio Blanco~Antonio Blanco Conde~ESP~VOL~~2000-7-23~176~D~76~77~8~2027~6081,76,2,0,0,0,0,0,4,0,0,20,1,36
Toni Martínez~Antonio Martínez López~ESP~ATA~~1997-6-30~187~D~75~76~11~2028~4185,73,22,2,4,0,0,1,3,0,0,3
Lucas Boyé~Lucas Ariel Boyé~ARG~ATA~~1996-2-28~179~D~74~74~15~2029~1997,31,11,3,2,0,1,0,1,0,0,4,1
Miguel Rodríguez~Miguel Rodríguez Vidal~ESP~PD~PE~2003-4-29~175~E~72~74~22~2031~3786,64,15,0,1,1,0,2,4,1,0,9,1
Nahuel Tenaglia~Facundo Nahuel Tenaglia~ARG~LD~~1996-2-21~181~D~71~71~14~2029~6518,74,4,0,1,0,0,0,1,1,0,14,0,7
Jonny Otto~Jonathan Castro Otto~ESP~LD~LE~1994-3-3~175~D~71~73~17~2027~5647,68,0,0,0,0,0,0,3,0,0,12
Pablo Ibáñez~Pablo Ibáñez Lumbreras~ESP~MC~VOL~1998-9-20~179~D~71~72~19~2030~3924,73,2,0,0,0,0,0,2,1,0,13
Nicolás Valentini~~ARG~ZAG~~2001-4-6~187~E~69~70~2~2029~2547,36,0,0,0,0,0,0,0,0,0,11,2
Youssef Enríquez~Youssef Enríquez Lekhedim~MAR~LE~~2005-10-7~170~E~69~74~3~2029~1611,29,0,0,0,0,0,0,1,1,0,9
Ander Guevara~Ander Guevara Lajo~ESP~MC~~1997-7-7~180~D~69~70~6~2027~2983,65,1,0,0,0,0,0,2,0,0,9,1,20
Ángel Pérez~Ángel Pérez Hidalgo~ESP~PD~LD,PE~2002-6-8~183~D~69~70~7~2030~1395,20,3,0,0,0,0,0,4,2,0,4
Carles Aleñá~Carles Aleñá Castillo~ESP~MC~~1998-1-5~180~E~69~70~10~2029~3779,63,0,0,0,0,0,0,6,0,2,7
Abde Rebbach~Abderrahman Rebbach~AGL~PE~~1998-8-11~176~D~68~68~21~2028~2152,43,2,0,0,0,0,0,6,0,2,9
Denis Suárez~Denis Suárez Fernández~ESP~MEI~~1994-1-6~178~D~67~68~4~2027~2272,54,2,0,0,0,0,0,3,0,1,6
Ville Koski~Ville Aleksi Jukanpoika Koski~FIN~ZAG~~2002-1-27~185~D~65~66~16~2031~3462,43,0,0,0,0,0,0,1,0,0,7
Facundo Garcés~Facundo Tomás Garcés~ARG~ZAG~~1999-9-5~191~D~63~63~5~2028~1466,20,0,0,0,0,0,0,0,0,0,5
Carlos Protesoni~Carlos Nahuel Benavídez Protesoni~URU~VOL~MC~1998-3-30~185~D~63~64~23~2028~1185,37,1,0,0,0,0,0,1,0,0,5,1,8
Hugo Novoa~Hugo Novoa Ramos~ESP~LD~PD~2003-1-24~182~D~63~64~12~2029
Xanet Olaiz~Xanet Olaiz Ibarzabal~ESP~ZAG~~2005-7-18~183~~62~69~27~
Mariano Díaz~Mariano Díaz Mejía~DOM~ATA~~1993-8-1~180~D~61~61~9~2027
Aitor Mañas~Aitor Mañas Buenadicha~ESP~ATA~~2003-1-5~181~E~60~61~20~2030
Izei Hernández~~ESP~PE~~2007-2-2~~~60~69~29~2030
Mikel Rodríguez~Mikel Rodríguez Ulacia~ESP~MC~~2002-4-3~175~D~59~60~18~2031
Adrián Rodríguez~Adrián Rodríguez Giménez~ARG~GOL~~2000-12-12~195~D~55~57~13~2028
Selu Diallo~Mamadou Selu Diallo~GUI~MC~MEI~2003-10-1~187~D~54~57~24~2028
Grégoire Świderski~Grégoire Jean Stanislas Świderski~CAN~GOL~~2005-10-5~190~D~52~55~31~2027`);
T('BAR', 93, 'Hansi Flick', `
Pedri~Pedro González López~ESP~MC~~2002-11-25~174~D~92~93~8~2030~7941,105,8,0,0,0,0,2,20,2,0,6,1,10
Fermín López~Fermín López Marín~ESP~MEI~PE~2003-5-11~176~D~90~92~7~2031~5032,94,21,0,1,0,0,1,26,0,0,13,1
Lamine Yamal~Lamine Yamal Nasraoui Ebana~ESP~PD~~2007-7-13~178~E~90~96~10~2031~8335,103,44,6,0,0,0,4,40,7,1,10
Raphinha~Raphael Dias Belloli~BRA~PE~ATA~1996-12-14~176~E~89~90~11~2030~7097,94,56,7,4,0,2,6,29,4,6,12,0,28
Rodri~Rodrigo Hernández Cascante~ESP~VOL~~1996-6-22~190~D~87~88~16~2030~2712,43,2,0,1,0,0,0,1,0,0,8,1,5
Jules Koundé~Jules Olivier Koundé~FRA~LD~ZAG~1998-11-12~181~D~87~88~23~2030~8180,103,7,0,3,0,0,0,12,4,0,13
Anthony Gordon~Anthony Michael Gordon~ING~PE~~2001-2-24~183~D~87~88~17~2031~5580,85,24,11,0,0,0,1,10,5,0,6,2
Dani Olmo~Daniel Olmo Carvajal~ESP~MEI~PD~1998-5-7~182~D~87~87~20~2030~4866,91,22,2,1,0,0,0,17,1,0,6
Joan Garcia~Joan Garcia Pons~ESP~GOL~~2001-5-4~193~D~86~87~1~2031~7462,83,0,0,0,0,0,0,0,0,0,3
Alejandro Balde~Alejandro Balde Martínez~ESP~LE~~2003-10-18~177~E~86~86~3~2028~6300,89,1,0,0,0,0,1,11,4,0,7
Pau Cubarsí~Pau Cubarsí Paredes~ESP~ZAG~~2007-1-22~183~D~84~93~5~2029~8414,107,2,0,2,0,0,0,4,0,0,9,2
Gerard Martín~Gerard Martín Langreo~ESP~ZAG~~2002-2-26~186~E~84~84~18~2028~4992,93,1,0,0,0,0,0,7,2,0,12
Frenkie de Jong~~HOL~MC~VOL~1997-5-12~181~D~84~84~21~2029~5243,87,3,0,0,0,0,0,10,1,1,14,2,31
Eric Garcia~Eric Garcia Martret~ESP~ZAG~VOL~2001-1-8~180~D~84~85~24~2031
Karim Adeyemi~Karim David Adeyemi~ALE~PD~PE~2002-1-18~180~E~84~86~14~2031~4273,80,22,0,1,0,0,5,15,1,0,13
Gavi~Pablo Martín Páez Gavira~ESP~MC~~2004-8-5~174~D~82~85~6~2030~2414,56,3,0,0,0,0,0,3,0,0,11
Gabriel Jesus~Gabriel Fernando de Jesus~BRA~ATA~~1997-4-3~175~D~80~80~9~2029~1890,50,9,0,2,0,0,0,2,1,0,7,0,4
João Cancelo~João Pedro Cavaco Cancelo~POR~LD~LE~1994-5-27~181~D~79~80~2~2029~4018,55,2,0,0,0,0,0,11,5,2,10
Marc Bernal~Marc Bernal Casas~ESP~VOL~~2007-5-26~193~E~79~89~22~2029~1559,36,5,0,0,0,0,0,1,0,0,7
Andreas Christensen~Andreas Bødtker Christensen~DIN~ZAG~~1996-4-10~189~D~77~78~15~2028~801,24,1,0,1,0,0,0,0,0,0,5
Roony Bardghji~~SUE~PD~~2005-11-15~173~E~77~81~19~2029~887,29,2,0,0,0,0,0,4,1
Dominik Livaković~~CRO~GOL~~1995-1-9~188~D~76~77~25~2030~4713,53,0,0,0,0,0,0,1,0,0,0,0,1
Brian Fariñas~Brian Fariñas Pérez~ESP~MC~~2006-2-9~180~~75~84~4~2028
Wojciech Szczęsny~Wojciech Tomasz Szczęsny~POL~GOL~~1990-4-18~195~D~73~74~13~2027~3664,42,0,0,0,0,0,0,0,0,0,1,1
Hamza Abdelkarim~Hamza Mohamed Abdelkarim Elsayed Selim~EGI~ATA~~2008-1-1~182~D~70~80~29~2030
Xavi Espart~Xavier Espart Font~ESP~LD~LE,VOL~2007-5-21~175~D~68~79~12~2030
Jesse Bisiwu~Jesse Eugen Kwabena Bisiwu~BEL~PE~~2008-1-22~185~~67~79~27~2031`);
T('CEL', 80, 'Claudio Giráldez', `
Javi Rodríguez~Javier Rodríguez Galiano~ESP~ZAG~LD~2003-6-26~178~D~80~80~20~2028
Ilaix Moriba~Moriba Kourouma Kourouma~GUI~MC~~2003-1-19~185~D~79~79~6~2029~5719,83,3,0,0,0,0,0,6,0,0,21,1
Miguel Román~Miguel Román González~ESP~MC~~2002-12-26~178~D~79~79~8~2028~2017,30,1,0,0,0,0,0,3,0,1,6
Ionuț Radu~Ionuț Andrei Radu~ROM~GOL~~1997-5-28~188~D~79~79~13~2029~5850,65,0,0,0,0,0,0,0,0,0,5
Williot Swedberg~Williot Theo Swedberg~SUE~PE~MEI~2004-2-1~185~D~79~83~19~2029~3426,76,15,0,1,0,0,1,12,0,0,9
Sergio Carreira~Sergio Carreira Vilariño~ESP~LD~~2000-10-13~170~D~77~77~5~2029~5337,72,2,0,0,0,0,0,5,1,0,3
Ferran Jutglà~Ferran Jutglà Blanch~ESP~PD~~1999-2-1~175~D~76~77~9~2029~4286,84,20,0,2,0,0,1,7,2,0,6
Altay Bayındır~~TUR~GOL~~1998-4-14~198~D~75~75~1~2027~1170,13~MUN
Hugo Álvarez~Hugo Álvarez Antúnez~ESP~PE~~2003-7-2~176~D~75~78~23~2028~3544,66,8,0,0,0,0,0,6,0,0,10
Couhaib Driouech~~MAR~PE~~2002-4-17~175~D~75~75~24~2030~1753,61,12,0,1,0,0,1,10,1,0,6
Carl Starfelt~Carl Anders Theodor Starfelt~SUE~ZAG~~1995-6-1~185~D~74~75~2~2027~4819,62,2,0,2,0,0,0,0,0,0,9,1,11
Borja Iglesias~Borja Iglesias Quintas~ESP~ATA~~1993-1-17~187~D~74~75~7~2027~4741,89,29,4,2,0,0,2,6,0,0,12,1,10
Iago Aspas~Iago Aspas Juncal~ESP~ATA~~1987-8-1~176~E~74~75~10~2027~3789,79,18,7,1,0,0,0,11,1,0,11,1,41
Aleix Febas~Aleix Febas Pérez~ESP~MC~~1996-2-2~172~D~74~74~14~2029~3350,39,2,0,0,0,0,0,2,0,0,11,0,5
Javi Rueda~Javier Rueda García~ESP~LD~~2002-5-8~177~D~73~74~17~2029~2084,38,4,0,0,0,0,1,7,1,0,10
Marcos Alonso~Marcos Alonso Mendoza~ESP~ZAG~~1990-12-28~188~E~72~73~3~2028~6588,76,5,5,0,0,0,0,0,0,0,17,2,4
Sebastián Cáceres~Sebastián Enzo Cáceres Ramos~URU~ZAG~~1999-8-18~180~D~72~72~21~2030~1526,19,0,0,0,0,0,0,1,0,0,2
Jones El-Abdellaoui~~MAR~PD~PE~2006-1-12~184~D~72~81~39~2029~1165,31,3,0,0,0,0,1
Abdoulaye Faye~~SEN~ZAG~~2004-9-22~191~E~71~75~4~2027~1718,21,0,0,0,0,0,0,0,0,0,9~B04
Pablo Durán~Pablo Durán Fernández~ESP~ATA~~2001-5-25~176~D~71~71~11~2028~3472,71,11,0,0,0,0,1,8,2,0,4
Álvaro Núñez~Álvaro Núñez Cobo~ESP~LD~~2000-7-7~177~D~71~72~15~2030~2108,28,0,0,0,0,0,0,2,1,0,2
Javi Galán~Javier Galán Gil~ESP~LE~PE~1994-11-19~172~E~70~71~22~2028~4874,68,0,0,0,0,0,0,7,2,0,14
Yoel Lago~Yoel Lago Amil~ESP~ZAG~VOL~2004-3-25~185~D~70~73~18~2029~1982,29,1,0,0,0,0,0,2,0,0,9
Iván Villar~Iván Villar Martínez~ESP~GOL~~1997-7-9~183~D~65~66~25~2027~1170,13,0,0,0,0,0,0,0,0,0,1,0,5
Hugo González~Hugo González Sotos~ESP~PD~PE~2003-2-7~181~D~56~58~16~2028`);
T('DEP', 74, 'Antonio Hidalgo', `
Marc Casadó~Marc Casadó Torras~ESP~VOL~~2003-9-14~171~D~80~81~6~2027~3847,70,1,0,0,0,0,0,7,0,0,8,1~BAR
José María Giménez~José María Giménez de Vargas~URU~ZAG~~1995-1-20~185~D~78~79~20~2027~4804,68,2,0,2,0,0,0,3,0,0,14,0,5~ATM
Pierre-Emerick Aubameyang~Pierre-Emerick Emiliano François Aubameyang~GAB~ATA~~1989-6-18~187~D~77~77~7~2028~5646,73,31,3,4,0,0,5,12,1,0,3,1,3
Leo Román~Leonardo Román Riquelme~ESP~GOL~~2000-7-6~189~D~75~75~13~2031~3690,41,0,0,0,0,0,0,0,0,0,4
Adama Traoré~Adama Traoré Diarra~ESP~PD~~1996-1-25~178~D~75~75~24~2028~2863,73,2,0,0,0,0,0,9,5,0,4
Angeliño~José Ángel Esmorís Tasende~ESP~LE~~1997-1-4~175~E~72~73~17~2027~4775,60,4,0,0,0,0,0,5,3,0,4~ROM
Álvaro Fernández~Álvaro Fernández Llorente~ESP~GOL~~1998-4-13~185~D~71~72~25~2027~926,11,0,0,0,0,0,0,0,0,0,2
Lucas Noubi~Lucas Dominique Noubi Ngnokam~BEL~ZAG~~2005-1-15~180~D~68~73~4~2029
Jonathan Asp Jensen~~DIN~MEI~~2006-1-14~182~D~68~74~18~2031~2750,33,8,0,0,0,0,1,6,1,2,3
Ximo Navarro~Joaquín Navarro Jiménez~ESP~LD~~1990-1-23~176~D~68~69~23~2027
Adrià Altimira~Adrià Altimira Reynaldos~ESP~LD~PD~2001-3-28~170~D~67~68~2~2029~2255,31,1,0,0,0,0,0,1,1,0,6
Giacomo Quagliata~~ITA~LE~~2000-2-19~180~E~66~67~12~2028
Arnau Comas~Arnau Comas Feixas~ESP~ZAG~~2000-4-11~191~D~65~66~3~2028
Yeremay Hernández~Yeremay Hernández Cubas~ESP~PE~~2002-12-10~169~~65~66~10~2030
Germán Parreño~Germán Parreño Boix~ESP~GOL~~1993-2-16~189~D~64~64~1~2028
Riki Rodríguez~Ricardo Rodríguez Gil Carcedo~ESP~MC~~1997-9-25~175~~64~65~14~2029
Dani Barcia~Daniel Barcia Rama~ESP~ZAG~~2003-1-19~186~~63~65~5~2028
Diego Villares~Diego Villares Yáñez~ESP~VOL~~1996-6-17~189~~63~63~8~2028
Lorenzo Amatucci~~ITA~VOL~MC~2004-2-5~172~D~62~66~16~2028
Mario Soriano~Mario Soriano Carreño~ESP~PE~PD~2002-4-22~163~D~62~62~21~2028
Miguel Loureiro~Miguel Loureiro Ameijenda~ESP~LD~~1996-11-21~175~~61~61~15~2028
Bil Nsongo~Bil Dornol Nsongo Tonfack~CAM~PD~~2004-9-21~182~~61~66~32~2030
David Mella~David Mella Boullón~ESP~PD~~2005-5-23~171~~60~66~11~2029
Luismi Cruz~Luis Miguel Cruz Hernández~ESP~PD~~2001-5-23~166~E~60~60~19~2029
Bright Ede~~POL~ZAG~~2007-2-18~193~E~56~65~22~2031~1037,17,1,0,1,0,0,0,0,0,0,8
Zakaria Eddahchouri~~HOL~ATA~MEI~2000-5-11~187~D~48~48~9~2028`);
T('ELC', 74, 'José Antonio Contreras', `
Facundo Buonanotte~Facundo Valentín Buonanotte~ARG~MEI~PD~2004-12-23~176~E~76~78~10~2027~2205,45,7,0,0,0,0,0,5,2,1,10~BHA
Kevin Lomónaco~Kevin Joel Lomónaco~ARG~ZAG~~2002-1-8~192~D~75~75~15~2030~2024,24,0,0,0,0,0,0,1,1,0,5
Germán Valera~Germán Valera Karabinaite~ESP~PE~PD~2002-3-16~170~E~73~74~11~2027~3249,49,4,0,0,0,0,1,5,1,0,5,1
Roy Revivo~~ISR~LE~~2003-5-22~185~E~72~72~3~2030~1616,20,2,0,0,0,0,0,2,0,0,1,0,1
Ezequiel Ponce~Ezequiel Ponce Martínez~ARG~ATA~~1997-3-29~181~D~72~73~9~2027~3059,39,10,1,4,0,0,1,1,0,0,10
Martim Neto~Martim Carvalho Neto~POR~MC~MEI~2003-1-14~185~D~71~74~16~2028~2880,53,5,0,0,0,0,0,6,0,1,9,1
Marc Aguado~Marc Aguado Pallarés~ESP~VOL~MC~2000-2-22~178~E~70~71~8~2027~2750,41,1,0,0,0,0,0,4,0,0,4
Víctor Chust~Víctor Chust García~ESP~ZAG~~2000-3-5~184~D~70~71~23~2029~2389,34,1,0,0,0,0,0,0,0,0,8,1
Fer Niño~Fernando Niño Rodríguez~ESP~ATA~~2000-10-24~191~D~69~70~14~2030
Thomas Lemar~Thomas Benoît Lemar~FRA~MEI~MC,PE~1995-11-12~171~E~69~70~18~2027~1400,36,3,0,0,0,0,0,2,0,0,4~ATM
Buba Sangaré~Aboubacar Sangaré Traoré~ESP~LD~~2007-8-6~183~D~68~78~2~2031~542,12,0,0,0,0,0,0,0,0,0,3
Federico Redondo~Federico Redondo Solari~ARG~VOL~~2003-1-18~188~D~68~70~5~2030~1251,31,1,0,0,0,0,0,1,0,0,6
Tete Morente~José Antonio Morente Oliva~ESP~PE~PD~1996-12-4~180~D~68~68~20~2028~3971,63,4,0,1,0,0,0,4,1,0,8
Lucas Cepeda~Lucas Antonio Cepeda Barturen~CHI~PE~PD~2002-10-31~177~E~68~69~21~2030
Grady Diangana~Grady George Diangana~RDC~PD~MEI~1998-4-19~180~E~67~68~19~2027~1043,22,1,0,0,0,0,0,0,0,0,3
Gonzalo Villar~Gonzalo Villar del Fraile~ESP~MC~~1998-3-23~181~D~66~67~12~2029~1154,29,2,0,0,1,0,0,1,0,0,5
Alejandro Iturbe~Alejandro Iturbe Encabo~ESP~GOL~~2003-9-2~186~D~66~67~13~2029
Rubén Sánchez~Rubén Sánchez Sáez~ESP~LD~~2001-2-4~185~D~66~68~22~2029~968,23,0,0,0,0,0,0,1,1,0,3
Abiel Osorio~Abiel Alessio Osorio~ARG~ATA~~2002-6-13~182~D~65~66~24~2029~713,14,2,0,0,0,0,0,0,0,0,2
Pedro Bigas~Pedro Bigas Rigo~ESP~ZAG~~1990-5-15~181~E~64~65~6~2027~2211,31,1,0,0,0,0,0,3,0,0,5,1,26
Matía Barzić~Matía Barzic Gutiérrez~CRO~ZAG~~2004-5-31~190~~63~68~26~2030
Yago Santiago~Yago de Santiago Alonso~ESP~PE~PD~2003-4-15~180~D~63~64~7~2027~456,15,0,0,0,0,0,0,0,0,0,1,1
Matías Dituro~Matías Ezequiel Dituro Curto~ARG~GOL~~1987-5-8~191~D~61~62~1~2027~2340,26,0,0,0,0,0,0,0,0,0,2,0,4
Adam Boayar~Adam Boayar Benaisa~MAR~ATA~MEI~2005-10-13~180~D~60~65~32~2027
Ali Houary~Ali Houary Jeddoub~MAR~ATA~MEI,PD~2005-8-5~178~D~59~64~29~2028
Javi Morcillo~Javier Morcillo Rodrigálvarez~ESP~MC~~2006-3-15~183~D~59~67~47~2030
Josan~José Antonio Ferrández Pomares~ESP~PD~~1989-12-3~175~D~58~58~17~2027~841,23,0,0,0,0,0,0,4,1,0,2,0,6
Bambo Diaby~Bambo Diaby Diaby~ESP~ZAG~~1997-12-17~188~D~57~57~4~2027~521,9,0,0,0,0,0,0,0,0,0,1,0,1`);
T('ESP', 77, 'Eder Sarabia', `
Quilindschy Hartman~~HOL~LE~~2001-11-14~185~E~79~80~3~2027~2656,35,0,0,0,0,0,0,6,0,1,1~=FC Burnley
Omar El Hilali~Omar El Hilali Khayat~MAR~LD~~2003-9-12~183~D~79~80~23~2027~6111,74,0,0,0,0,0,0,5,5,0,20
Urko González de Zárate~Urko González de Zárate Quirós~ESP~VOL~ZAG~2001-3-20~189~D~77~78~4~2030~4431,59,0,0,0,0,0,0,3,0,0,9
Roberto Fernández~Roberto Fernández Jaén~ESP~ATA~~2002-7-3~183~D~76~77~9~2031~5000,87,15,1,4,0,0,1,4,0,0,7
Tyrhys Dolan~~ING~PD~PE,ATA~2001-12-28~170~D~76~77~24~2028~2530,41,2,0,0,0,0,0,5,3,0,6,1
Javi Puado~Javier Puado Díaz~ESP~PE~PD~1998-5-25~177~D~75~75~7~2030~3667,45,14,6,3,0,0,0,4,0,0,10,0,39
Bryan Zaragoza~Bryan Zaragoza Martínez~ESP~PE~MEI~2001-9-9~164~D~75~76~15~2027~3484,60,3,1,0,0,0,1,11,3,1,6~FCB
Edu Expósito~Eduardo Expósito Jaén~ESP~MC~~1996-8-1~178~D~74~74~8~2027~3664,57,1,0,0,0,0,0,8,1,4,12,0,1
Pol Lozano~Pol Lozano Vizuete~ESP~MC~~1999-10-6~176~D~73~73~10~2027~4137,64,2,0,0,0,0,0,2,0,0,22,1
Vanja Drkušić~~SVN~ZAG~~1999-10-30~188~D~72~73~16~2027~3502,54,1,0,1,0,0,0,0,0,0,4~=Zenit São Petersburgo
Gabriel Moscardo~Gabriel Silva Moscardo de Salles~BRA~VOL~~2005-9-28~185~D~72~77~20~2027~1434,42,1,0,0,0,0,0,0,0,0,8~=Paris Saint-Germain
Andoni Gorosabel~Andoni Gorosabel Espinosa~ESP~LD~~1996-8-4~174~D~71~71~2~2027~4036,64,0,0,0,0,0,0,4,1,0,11~ATH
Clemens Riedel~~ALE~ZAG~~2003-7-19~186~D~71~71~5~2029~1776,25,0,0,0,0,0,0,2,1,0,5,0,3
Unai Nuñez~Unai Nuñez Gestoso~ESP~ZAG~~1997-1-30~186~D~71~71~14~2027~3262,46,0,0,0,0,0,0,3,0,0,14~CEL
Leandro Cabrera~Leandro Daniel Cabrera Sasía~URU~ZAG~~1991-6-17~190~E~70~70~6~2027~6200,70,7,0,6,0,0,0,2,0,0,8,1,31
Marko Dmitrović~~SER~GOL~~1992-1-24~194~E~70~71~13~2028~6210,69
Kike García~Enrique García Martínez~ESP~ATA~~1989-11-25~186~D~69~70~19~2027~4466,75,25,6,5,0,0,1,1,0,0,7,1,2
Pere Milla~Pere Milla Peña~ESP~PE~PD~1992-9-23~184~E~69~69~11~2027~2530,55,10,0,2,0,0,2,1,0,0,9,1
Jofre Carreras~Jofre Carreras Pagès~ESP~PD~PE~2001-6-17~173~D~69~71~17~2029~3169,65,4,0,0,0,0,3,3,1,0,6
Marcos Fernández~Marcos Fernández Sánchez~ESP~ATA~~2003-5-17~176~D~62~63~18~2028
Javi Hernández~Francisco Javier Hernández Coarasa~ESP~MEI~~2004-1-30~182~E~60~63~28~2028
Rafel Bauzà~Rafel Bauzà Sureda~ESP~MC~MEI~2005-1-31~183~D~60~68~26~2028
Roger Hinojo~Roger Hinojo Estrada~ESP~LE~~2005-2-21~180~E~59~66~21~2030
Ángel Fortuño~Ángel Fortuño Viñas~ESP~GOL~~2001-10-5~183~D~58~59~1~2030
Álex Calatrava~Álex Calatrava Torrado~ESP~PD~~2000-6-22~175~E~54~54~22~2031`);
T('LEV', 73, 'Luís Castro', `
Karl Etta Eyong~Karl Edouard Blaise Etta Eyong~CAM~ATA~~2003-10-14~181~D~79~80~21~2029~1832,42,9,0,5,0,0,0,4,0,0,4
Petar Ratkov~~SER~ATA~~2003-8-18~193~D~76~78~10~2027~2546,60,11,2,2,0,0,0,10,0,0,3,1~LAZ
Mathew Ryan~Mathew David Ryan~AUS~GOL~~1992-4-8~184~D~75~76~13~2027~4590,51,0,0,0,0,0,0,0,0,0,4
Iván Romero~Iván Romero de Ávila Araque~ESP~ATA~~2001-4-10~172~D~75~76~9~2028~2320,34,7,0,0,0,0,2,2,0,0,5,0,1
Manu Sánchez~Manuel Sánchez de la Peña~ESP~LE~~2000-8-24~179~E~73~73~23~2027~5549,67,2,0,1,0,0,0,2,2,0,14,1~CEL
Hugo Sotelo~Hugo Sotelo Gómez~ESP~MC~~2003-12-19~180~D~72~73~5~2027~3034,57,1,1,0,0,0,0,2,0,0,9,1~CEL
Adrián Dela~Adrián de la Fuente Barquilla~ESP~ZAG~~1999-2-26~179~D~71~71~4~2027~2934,36,3,1,1,0,0,0,1,0,0,6,0,6
Jeremy Toljan~Jeremy Isaiah Richard Toljan~ALE~LD~~1994-8-8~182~D~71~72~22~2027~3394,42,1,0,0,0,0,0,4,2,0,8
Thiago Fernández~Thiago Cruz Fernández~ARG~PE~~2004-4-3~175~D~71~75~24~2027~819,16,0,0,0,0,0,0,4,1,0,4~VLR
Aïssa Mandi~~AGL~ZAG~~1991-10-22~184~D~70~71~2~2028~5973,78,1,0,1,0,0,0,0,0,0,15,2,5
Roger Brugué~Roger Brugué Ayguade~ESP~PE~~1996-11-4~173~E~69~69~7~2028~1091,20,1,0,1,0,0,0,2,0,0,1,1,7
Jon Ander Olasagasti~Jon Ander Olasagasti Imizcoz~ESP~MC~VOL~2000-8-16~176~E~68~69~8~2028~3278,70,3,0,0,0,0,0,7,0,4,7,1
Pablo Campos~Pablo Cuñat Campos~ESP~GOL~~2002-4-28~188~D~67~68~1~2027~720,8
Axel Tape~Axel Tape-Kobrissa~FRA~ZAG~~2000-7-17~180~~66~67~16~2027
Víctor García~Víctor García Raja~ESP~PD~LD~1997-9-16~175~D~66~66~17~2027~1399,26,2,0,0,0,0,0,2,1,0,1
Oriol Rey~Oriol Rey Erenas~ESP~VOL~ZAG~1998-2-25~177~E~66~68~20~2027~1454,22,0,0,0,0,0,0,1,0,0,4
Enzo Bardeli~~FRA~VOL~~2001-4-11~172~~65~65~18~2029
Ifeanyi Ndukwe~Ifeanyi Arthur Ndukwe~AUT~ZAG~~2008-3-3~198~D~64~74~3~2027~~LIV
Jorge Cabello~Jorge Cabello Trujillo~ESP~ZAG~~2004-4-25~180~E~64~69~14~2028~633,8,0,0,0,0,0,0,0,0,0,2
Paco Cortés~Francisco Cortés García~ESP~PE~~2007-8-11~178~D~61~71~27~2028~712,15,1,0,0,0,0,0,0,0,0,2
Yanis Musuayi~Yanis Kasonga Musuayi~BEL~PD~~2007-6-26~190~~60~70~11~2030
Dani Requena~Daniel Requena Sánchez~ESP~MC~VOL~2004-2-12~186~D~57~60~6~2027~~VLR
Marc Santos~Marc Santos Gavilán~ESP~LE~~2010-11-9~~~54~66~33~2029
Nacho Pérez~Nacho Pérez Gómez~ESP~LD~~2008-8-29~176~D~51~63~29~2028
Álex Primo~Alejandro Primo Hernández~ESP~GOL~~2004-7-10~187~D~50~51~32~2028`);
T('MLG', 70, '', `
Jens Cajuste~Jens-Lys Michel Cajuste~SUE~VOL~MC~1999-8-10~188~D~75~76~2~2027~2168,34,1,0,0,0,0,0,1,0,0,2~NAP
Adam Aznou~Adam Aznou Ben Cheikh~MAR~LE~~2006-6-2~178~E~71~78~39~2027~905,18,0,0,0,0,0,0,0,0,0,3~EVE
Fernando Calero~Fernando Calero Villa~ESP~ZAG~~1995-9-14~183~D~70~70~20~2027~2943,50,1,0,1,0,0,0,0,0,0,7,0,1
Pablo Martínez~Pablo Martínez Andrés~ESP~MC~VOL~1998-2-22~182~D~69~70~18~2027~1973,30,1,0,0,0,0,0,5,2,1,3,0,22
Juan Cruz~Juan Cruz Díaz Espósito~ESP~PE~~2000-4-25~177~E~69~70~19~2027~2608,39,8,1,0,0,0,0,5,3,1,2~=CD Leganés
Carlos Dotor~Carlos Dotor González~ESP~MC~VOL~2001-3-15~180~D~67~67~8~2027~~CEL
José Salinas~José Salinas Morán~ESP~LE~~2000-9-30~179~E~67~67~12~2027~573,15,1,0,0,0,0,0,0,0,0,4~ESP
Carlos Puga~Carlos Francisco Puga Medina~ESP~LD~~2000-11-26~175~~65~66~3~2029
Julen Lobete~Julen Lobete Cienfuegos~ESP~ATA~PD~2000-9-18~177~D~65~66~24~2027
Juan Berrocal~Juan Berrocal González~ESP~ZAG~~1999-2-5~184~D~65~67~25~2027~2256,36,0,0,0,0,0,0,0,0,0,9,1
Alfonso Herrero~Alfonso Herrero Peinador~ESP~GOL~~1994-4-21~183~~64~65~1~2028
Ramón Enríquez~Ramón Enríquez Rodríguez~ESP~MEI~~2001-4-19~173~~64~64~6~2027
Ángel Recio~Ángel Recio Gutiérrez~ESP~ZAG~~2003-1-5~185~~64~68~15~2029
Haitam Abaida~Haitam Abaida El Achhab~MAR~PD~~2002-6-1~172~~63~63~7~2027
David Larrubia~David Larrubia Romano~ESP~MEI~~2002-4-20~172~~63~63~10~2028
Joaquín Muñoz~Joaquín Muñoz Benavides~ESP~PD~~1999-3-10~173~D~63~64~11~2027
Rafa~Rafael Rodríguez Ruiz~ESP~MC~~2003-7-10~180~~63~67~14~2028
Dani Lorenzo~Daniel Lorenzo Guerrero~ESP~MEI~~2003-4-5~176~~63~68~22~2029
Einar Galilea~Einar Galilea Azaceta~ESP~ZAG~~1994-5-22~184~E~62~62~4~2027
Chupete~Carlos Ruiz Rubio~ESP~ATA~~2004-8-24~185~~61~65~9~2029
Diego Murillo~Diego Murillo Domínguez~ESP~ZAG~~2001-3-14~179~~60~60~16~2029
Eneko Jauregi~Eneko Jauregi Escobar~ESP~ATA~~1996-7-13~184~~60~61~17~2027
Carlos López~Carlos López Nogueras~ESP~GOL~~2004-11-13~183~~59~64~13~2029
Rafita~Rafael Garrido Hierro~ESP~LD~~2004-11-9~170~~58~61~31~2029
Adrián Niño~Adrián Niño Heredia~ESP~ATA~~2004-6-19~185~D~58~60~21~2029
Aarón Ochoa~Aaron Ochoa Moloney~IRL~MEI~~2007-4-18~167~~57~68~35~2029
Álex Pastor~Álex Pastor Carayol~ESP~ZAG~~1999-10-1~185~D~56~57~5~2028
Izan Merino~Izan Merino Rodríguez~ESP~VOL~~2006-4-15~182~~55~62~23~2028`);
T('OSA', 77, 'Jagoba Arrasate', `
Enzo Boyomo~Flavien Enzo Thiédort Boyomo~CAM~ZAG~~2001-10-7~184~D~79~80~22~2029~6254,74,3,0,0,0,0,0,2,0,0,13
Sergio Herrera~Sergio Herrera Pirón~ESP~GOL~~1993-6-5~192~D~76~78~1~2028~6788,76,0,0,0,0,0,0,0,0,0,9,1,48
Ante Budimir~~CRO~ATA~~1991-7-22~190~E~76~78~17~2027~6338,84,44,15,11,0,0,1,4,0,0,9
Romain Del Castillo~~FRA~PD~MEI~1996-3-29~172~E~76~76~20~2028~4221,65,15,9,0,0,0,0,7,2,2,3,1
Aimar Oroz~Aimar Oroz Huarte~ESP~MEI~~2001-11-27~177~D~75~75~10~2029~5408,72,6,1,0,0,0,0,6,0,2,14
Jon Moncayola~Jon Moncayola Tollar~ESP~MC~~1998-5-13~189~D~74~75~7~2031~5481,73,1,0,0,0,0,0,4,1,0,21,0,3
Lucas Torró~Lucas Torró Marset~ESP~VOL~MC~1994-7-19~188~D~72~73~6~2027~5611,76,3,0,1,0,0,0,2,0,0,16,0,1
Alejandro Catena~Alejandro Catena Marugán~ESP~ZAG~~1994-10-28~194~D~72~73~24~2028~6392,75,4,0,4,0,0,0,5,0,0,23,2
Valentin Rosier~Valentin André Henri Rosier~FRA~LD~~1996-8-19~175~D~71~71~19~2028~5418,68,2,0,0,0,0,0,3,2,0,14,1
Rubén García~Rubén García Santos~ESP~PD~~1993-7-14~171~E~71~71~14~2027~5000,79,7,0,0,0,3,0,13,7,3,8,0,20
Jorge Herrando~Jorge Herrando Oroz~ESP~ZAG~~2001-2-28~190~E~70~71~5~2030~3591,55,2,0,1,0,0,0,1,0,0,7
Raúl Moro~Raúl Moro Prescoli~ESP~PE~~2002-12-5~169~D~70~71~18~2031~3902,69,6,0,1,0,0,0,10,2,0,3,0,2
Abel Bretones~Abel Bretones Cruz~ESP~LE~~2000-8-21~188~E~70~70~23~2029~4067,69,3,0,0,0,0,1,2,2,0,8,1
Raúl García~Raúl García de Haro~ESP~ATA~~2000-11-3~192~D~69~70~9~2031~2289,76,21,2,3,0,1,1,3,0,0,4,1
Aitor Fernández~Aitor Fernández Abarisketa~ESP~GOL~~1991-5-3~182~D~69~70~13~2027~862,11,0,0,0,0,0,0,0,0,0,3
Moi Gómez~Moisés Gómez Bordonado~ESP~MEI~~1994-6-23~176~D~69~70~16~2027~2396,57,2,0,0,0,0,0,2,1,0,5
Diego Rico~Diego Rico Salguero~ESP~LE~~1993-2-23~180~E~68~69~15~2027~4932,65,0,0,0,0,0,0,3,1,1,15,2,1
Iker Muñoz~Iker Muñoz Cameros~ESP~VOL~~2002-11-5~179~D~67~68~8~2030
Kike Barja~Enrique Barja Afonso~ESP~PD~PE~1997-4-1~178~D~66~67~11~2028~1078,49,3,0,0,0,0,0,3,2,0,8,0,10
Jonathan Dubasin~~BEL~PD~~2000-2-2~180~~66~66~21~2030
Asier Osambela~Asier Osambela Larraya~ESP~MC~~2004-10-30~186~D~62~66~29~2029~568,21,2,0,1,0,0,0,1,0,0,2,1
Iñigo Arguibide~Iñigo Arguibide Goñi~ESP~LD~~2005-4-19~178~D~60~64~27~2030
Mauro Echegoyen~Mauro Echegoyen Berrozpe~ESP~MC~VOL~2005-3-3~172~~58~63~26~2028
Rockson Yeboah~Afriyie Yeboah Rockson~GAN~ZAG~~2004-8-2~190~D~55~58~48~2031~1070,19,1,0,0,0,0,0,1,0,0,5,2`);
T('RSA', 73, 'José Alberto', `
Julen Agirrezabala~Julen Agirrezabala Astúlez~ESP~GOL~~2000-12-26~187~E~77~78~13~2031~4268,48,0,0,0,0,0,0,0,0,0,3,1
Sergio Canales~Sergio Canales Madrazo~ESP~MEI~~1991-2-16~176~E~77~78~20~2028~1832,23,8,2,2,0,0,1,7,2,3,1,0,10
Jeanuël Belocian~Jeanuël Merick Belocian~FRA~ZAG~~2005-2-17~182~E~76~81~24~2027~1990,34,0,0,0,0,0,0,1,0,0,4~B04
Yassir Zabiri~Mohamed Yassir Zabiri~MAR~ATA~PE~2005-2-23~182~E~74~80~21~2027~756,23,5,0,1,0,0,0,0,0,0,2~=Stade Rennais FC
Aarón Martín~Aarón Martín Caricol~ESP~LE~~1997-4-22~180~E~73~74~3~2027~5575,73,1,0,0,0,1,0,14,5,8,7
Matteo Prati~~ITA~VOL~~2003-12-28~185~D~73~74~18~2027~2776,50,2,0,0,0,0,0,1,0,0,8~CAG
André Almeida~Domingos André Ribeiro Almeida~POR~MEI~MC~2000-5-30~172~D~73~74~8~2027~3305,63,0,0,0,0,0,0,7,0,3,2~VAL
Pablo García~Pablo García Fernández~ESP~PD~PE~2006-6-13~172~E~72~80~15~2030~760,30,2,0,0,0,0,0,1,0,0,2
Iván Martín~Iván Martín Núñez~ESP~MC~~1999-2-14~178~E~72~73~23~2030~4965,77,1,0,0,0,0,0,2,1,0,8,1,8
Asier Villalibre~Asier Villalibre Molina~ESP~ATA~~1997-9-30~184~E~69~70~12~2029~539,20,1,1,0,0,0,0,1,0,0,2
Giorgi Guliashvili~~GEO~ATA~PE~2001-9-5~179~D~68~70~7~2029~522,7,2,0,0,0,0,0,0,0,0,1,0,2
Iñigo Vicente~Iñigo Vicente Elorduy~ESP~PE~PD~1998-1-6~178~D~66~67~10~2030
Íñigo Sainz-Maza~Íñigo Sainz-Maza Serna~ESP~MEI~~1998-6-16~181~~66~67~6~2028
Álvaro Mantilla~Álvaro Mantilla Pérez~ESP~ZAG~~2000-5-9~184~~64~64~2~2028
Pedro Felipe~Pedro Felipe de Jesus Gomes~BRA~ZAG~~2004-5-23~190~D~64~68~22~2030
Andrés Martín~Andrés Martín García~ESP~ATA~PD~1999-7-11~170~E~63~64~11~2028
Maguette Gueye~~SEN~VOL~~2002-12-30~188~~62~62~14~2029
Manu Hernando~José Manuel Hernando Riol~ESP~ZAG~~1998-7-19~183~D~61~61~4~2028~494,6
Facundo González~Facundo González Molino~URU~ZAG~~2003-6-6~193~E~61~63~16~2029
Juan Carlos Arana~Juan Carlos Arana Gómez~ESP~ATA~PE~2000-2-8~178~D~59~60~9~2028
Iker Luque~Iker Luque Sierra~ESP~PD~~2005-6-5~168~D~59~65~19~2030
Pablo Ramón~Pablo Ramón Parra~ESP~ZAG~~2001-6-30~185~D~58~58~5~2029
Simon Eriksson~Simon Olof Eriksson~SUE~GOL~~2006-4-24~195~D~57~64~1~2030~1170,13,0,0,0,0,0,0,0,0,0,2
Jorge Salinas~Jorge Salinas Viadero~ESP~ZAG~LE~2007-4-3~181~~56~66~17~2029`);
T('BET', 82, 'Manuel Pellegrini', `
Antony~Antony Matheus dos Santos~BRA~PD~~2000-2-24~172~E~84~86~7~2030~5862,84,23,0,1,0,1,2,15,4,0,13,2
Abde Ezzalzouli~Abdessamad Ezzalzouli~MAR~PE~~2001-12-17~177~D~84~85~10~2029~6548,99,24,0,2,0,0,3,16,3,0,8
Natan~Natan Bernardo de Souza~BRA~ZAG~~2001-2-6~188~E~82~83~4~2030~7730,97,2,0,2,0,0,0,3,0,0,22,1
Troy Parrott~Troy Daniel Parrott~IRL~ATA~~2002-2-4~185~D~82~83~19~2031~7120,93,51,9,3,0,0,1,14,0,1,9
Cucho Hernández~Juan Camilo Hernández Suárez~COL~ATA~PE~1999-4-20~175~D~80~81~9~2030~4288,56,20,3,4,0,0,3,5,1,0,6
Álvaro Valles~Álvaro Valles Rosa~ESP~GOL~~1997-7-25~192~D~77~78~1~2030~2970,33,0,0,0,0,0,0,0,0,0,1
Pablo Fornals~Pablo Fornals Malla~ESP~MC~MEI~1996-2-22~178~D~77~77~8~2029~6382,89,11,0,1,0,1,1,10,0,0,8,0,2
Valentín Gómez~Diego Valentín Gómez~ARG~ZAG~~2003-6-26~180~E~77~78~16~2030~3094,44,1,0,1,0,0,0,0,0,0,8,0,1
Giovanni Lo Celso~Giovani Lo Celso~ARG~MEI~~1996-4-9~177~E~77~78~20~2028~3850,69,13,2,1,0,3,0,7,0,2,9,1,1
Fran García~Francisco José García Torres~ESP~LE~~1999-8-14~169~E~76~78~11~2030~4669,76,2,0,0,0,0,0,6,1,0,1,1
Nelson Deossa~Nelson Alexander Deossa Suárez~COL~MC~~2000-2-6~185~E~76~77~18~2030~2106,45,2,0,0,1,0,0,1,0,0,6
Isco~Francisco Román Alarcón Suárez~ESP~MEI~PE~1992-4-21~176~D~76~77~22~2028~2540,42,13,6,1,0,0,2,12,0,3,7,0,26
Dani Ceballos~Daniel Ceballos Fernández~ESP~MC~~1996-8-7~179~D~76~77~25~2029~2851,67,0,0,0,0,0,0,2,0,0,7
Álvaro Fidalgo~Álvaro Fidalgo Fernández~MEX~MC~~1997-4-9~174~D~74~75~15~2030~1193,19,4,0,0,0,0,1,2,0,0,0,0,3
Diego Llorente~Diego Javier Llorente Ríos~ESP~ZAG~~1993-8-16~186~D~73~74~3~2028~5540,71,4,0,1,0,0,0,0,0,0,14,1,3
Facundo Bernal~Facundo Bernal Cruz~URU~VOL~~2003-8-21~189~D~73~76~6~2031~1851,37,0,0,0,0,0,0,0,0,0,11
Marc Roca~Marc Roca Junqué~ESP~VOL~~1996-11-26~184~E~73~73~21~2029~3758,57,3,0,0,0,0,0,5,0,0,7
Aitor Ruibal~Aitor Ruibal García~ESP~PD~LD,PE~1996-3-22~180~D~73~74~24~2028~4926,87,7,0,1,0,0,1,10,3,0,19,1,22
Diego Conde~Diego José Conde Alcolado~ESP~GOL~~1998-10-28~188~D~72~72~13~2027~2053,23,0,0,0,0,0,0,1,0,0,2~VLR
Junior Firpo~Héctor Junior Firpo Adames~DOM~LE~~1996-8-22~184~E~72~73~23~2028~1097,19,0,0,0,0,0,0,2,1,0,4
Héctor Bellerín~Héctor Bellerín Moruno~ESP~LD~LE~1995-3-19~178~D~71~72~2~2028~2777,42,2,0,0,0,0,0,5,0,0,3,0,13
Rodrigo Riquelme~Rodrigo Riquelme Reche~ESP~PE~PD,MEI~2000-4-2~174~D~71~71~17~2030~2277,64,8,0,0,0,0,1,2,0,0,2
Marc Bartra~Marc Bartra Aregall~ESP~ZAG~~1991-1-15~184~D~70~71~5~2027~5508,71,4,0,3,0,0,0,1,1,0,7,0,41
Ángel Ortiz~Ángel Ortiz Monterrey~ESP~LD~~2004-7-25~167~D~70~74~12~2029~1734,29,1,0,0,0,0,0,3,1,0,1
Iker Losada~Iker Losada Aragunde~ESP~ATA~MEI~2001-8-1~175~D~66~67~14~2029~2125,53,4,0,0,0,0,0,3,1,1,3`);
T('RSO', 83, 'Pellegrino Matarazzo', `
Jon Gorrotxategi~Jon Gorrotxategi Etxaniz~ESP~VOL~~2002-9-2~177~D~82~82~4~2030
Mikel Oyarzabal~Mikel Oyarzabal Ugarte~ESP~ATA~PE~1997-4-21~181~E~82~84~10~2028~6781,96,39,17,2,0,0,0,13,2,0,13,1,77
Álex Remiro~Alejandro Remiro Gargallo~ESP~GOL~~1995-3-24~192~D~81~81~1~2027~7920,88,0,0,0,0,0,0,0,0,0,1
Ander Barrenetxea~Ander Barrenetxea Muguruza~ESP~PE~~2001-12-27~175~D~80~81~7~2030~4094,81,12,0,2,1,1,1,11,1,0,13,0,2
Takefusa Kubo~~JAP~PD~~2001-6-4~173~E~80~81~14~2029~5234,80,9,0,1,0,0,1,9,0,1,9
Jon Aramburu~Jon Mikel Aramburu Mejías~VEN~LD~~2002-7-23~176~D~79~79~2~2030~6790,93,2,0,1,0,0,0,3,1,0,23,1
Jon Martín~Jon Martín Vicente~ESP~ZAG~~2006-4-23~186~D~79~87~6~2032~4002,49,2,0,2,0,0,0,1,0,0,8
Orri Óskarsson~Orri Steinn Óskarsson~ISL~ATA~~2004-8-29~185~D~79~82~9~2030~3207,74,24,0,5,0,0,4,1,0,0,8
Sergio Gómez~Sergio Gómez Martín~ESP~LE~~2000-9-4~171~E~79~79~17~2030~6475,92,5,0,0,0,2,1,13,7,2,9,1
Mamadou Sarr~~SEN~ZAG~~2005-8-29~194~D~79~85~19~2027~4418,55,0,0,0,0,0,0,1,0,0,10,0,11~CHE
Beñat Turrientes~Beñat Turrientes Imaz~ESP~MC~VOL~2002-1-31~181~D~76~76~8~2030~3271,65,3,0,0,0,0,0,4,0,0,12
Carlos Soler~Carlos Soler Barragán~ESP~MC~VOL~1997-1-2~180~D~76~76~18~2029~4231,72,5,0,1,0,0,0,4,0,1,9,1
Arsen Zakharyan~Arsen Norayrovich Zakharyan~RUS~MEI~~2003-5-26~183~D~76~77~23~2029~746,25,2,0,0,0,0,0,1,1,0,3
Luka Sučić~~CRO~MC~MEI~2002-9-8~185~E~76~78~24~2029~3783,69,7,0,0,0,0,1,5,0,0,6
Héctor Fort~Héctor Fort García~ESP~LD~~2006-8-2~185~D~75~82~22~2031~1209,37,3,0,0,0,0,0,2,0,0,2
Gonçalo Guedes~Gonçalo Manuel Ganchinho Guedes~POR~PE~~1996-11-29~179~D~75~76~11~2028~3501,71,13,0,0,0,0,3,13,3,0,6
Igor Zubeldia~Igor Zubeldia Elorza~ESP~ZAG~VOL~1997-3-30~180~D~74~74~5~2029~5722,70,1,0,0,0,0,0,1,0,0,18,1,6
Pablo Marín~Pablo Marín Tejada~ESP~MEI~MC~2003-7-3~178~D~74~76~15~2029~3929,78,3,0,1,0,0,0,4,1,0,7
Yangel Herrera~Yangel Clemente Herrera Ravelo~VEN~MC~MEI~1998-1-7~184~D~73~75~21~2030~3432,52,4,0,4,0,0,0,4,0,0,14,1,1
Jon Pacheco~Jon Pacheco Dozagarat~ESP~ZAG~~2001-1-8~184~E~72~74~16~2030~3418,47,1,0,1,0,0,0,1,0,0,8,1,1
Job Ochieng~Job Nguono Ochieng~QUE~PD~ATA~2003-1-17~185~D~70~72~12~2030
Aihen Muñoz~Aihen Muñoz Capellán~ESP~LE~PE~1997-8-16~175~E~69~69~3~2027~3318,62,1,0,0,0,0,0,0,0,0,11,1,2
Unai Marrero~Unai Marrero Larrañaga~ESP~GOL~~2001-10-9~189~D~65~66~13~2030~1350,15,0,0,0,0,0,0,0,0,0,1
Álvaro Odriozola~Álvaro Odriozola Arzallus~ESP~LD~~1995-12-14~175~D~64~65~20~2029~813,18,1,0,0,0,0,0,0,0,0,5`);
T('SEV', 80, 'Luis García Plaza', `
Youssouf Fofana~~FRA~VOL~MC~1999-1-10~185~D~81~82~24~2027~6263,88,3,0,1,0,0,0,13,1,0,11~MIL
Lucien Agoumé~Lucien Jefferson Agoumé~FRA~VOL~~2002-2-9~188~D~79~79~6~2028~5097,73,2,0,0,0,0,0,7,1,0,16,1
Kike Salas~Enrique Jesús Salas Valiente~ESP~ZAG~~2002-4-23~185~E~78~79~4~2029~4742,61,6,0,1,0,0,0,2,1,0,7,0,1
Lucas Stassin~Lucas Frédéric Stassin~BEL~ATA~~2004-11-29~184~D~78~80~19~2027~2303,33,14,0,3,0,0,0,7,1,0,5~=AS Saint-Étienne
Rubén Vargas~Rubén Estephan Vargas Martínez~SUI~PE~MEI~1998-8-5~177~D~77~78~11~2029~2813,49,8,1,0,0,0,1,8,1,1,5
José Ángel Carmona~José Ángel Carmona Navarro~ESP~LD~ZAG~2002-1-29~183~D~77~78~22~2028~5688,74,1,0,0,0,0,1,3,2,0,25
Odysseas Vlachodimos~~GRE~GOL~~1994-4-26~188~D~76~76~1~2027~3060,34,0,0,0,0,0,0,0,0,0,1~NEW
Félix Correia~Félix Alexandre Andrade Sanches Correia~POR~PE~~2001-1-22~180~D~76~78~20~2027~5690,79,14,3,0,0,0,1,9,1,1,7~=LOSC Lille
Gabriel Suazo~Gabriel Alonso Suazo Urbina~CHI~LE~~1997-8-9~178~E~74~75~17~2028~4291,60,0,0,0,0,0,0,8,2,2,7,0,8
Andrés Castrín~Andrés López Gallo~ESP~ZAG~~2003-5-26~188~D~73~76~5~2027~1476,22,1,0,0,0,0,0,0,0,0,5
Juan Iglesias~Juan Antonio Iglesias Sánchez~ESP~LD~~1998-7-3~185~D~72~74~2~2030~6453,80,1,0,0,0,0,0,4,2,0,8,0,2
Isaac Romero~Isaac Romero Bernal~ESP~ATA~PE~2000-5-18~183~E~72~74~16~2028~3931,63,10,0,1,0,0,3,2,0,0,17,2
Chidera Ejuke~~NIG~PE~~1998-1-2~176~D~72~72~21~2027~1981,56,3,0,0,0,0,0,2
Giorgi Kochorashvili~~GEO~MC~~1999-6-29~178~D~71~72~8~2030~766,23,0,0,0,0,0,0,2,0,0,2
Marcão~Marcos do Nascimento Teixeira~BRA~ZAG~~1996-6-5~185~E~70~70~23~2028~1716,28,1,0,1,0,0,0,0,0,0,10,2,9
Fran González~Francisco Javier González Pérez~ESP~GOL~~2005-6-24~199~D~69~71~13~2031
Fábio Cardoso~Fábio Rafael Rodrigues Cardoso~POR~ZAG~~1994-4-19~187~D~69~70~15~2028
Jon Guridi~Jon Guridi Aldalur~ESP~MC~MEI~1995-2-28~179~E~69~70~18~2028~3576,67,3,1,0,0,0,1,1,0,0,8
Alfon González~Alfonso González Martínez~ESP~PE~PD~1999-5-4~172~~69~70~7~2028~2418,52,11,0,0,0,0,3,5,0,0,1,1
Peque Fernández~Gerard Fernández Castellano~ESP~ATA~MEI~2002-10-4~172~D~69~70~10~2028~2416,57,4,0,1,0,0,0,3,0,0,8
Robbie Ure~Robert Philip Thomas Ure~ESC~ATA~~2004-2-24~189~D~67~71~9~
Arouna Sangante~~SEN~ZAG~LD~2003-4-4~189~~67~69~12~
Manu Bueno~Manuel Bueno Sebastián~ESP~MC~~2004-7-27~178~E~64~68~14~2027~561,20,1,0,0,0,0,0,2,0,0,2
Julio Díaz~Julio Díaz del Romo~ESP~LE~~2005-1-10~170~E~63~70~3~2031
Miguel Sierra~Miguel Ángel Sierra Ortega~ESP~PD~~2004-7-14~181~E~55~58~30~2029
Rafa Romero~~ESP~GOL~~2003-8-7~190~E~47~48~33~2027`);
T('VAL', 79, 'Javier Aguirre', `
Javi Guerra~Javier Guerra Moreno~ESP~MC~~2003-5-13~188~D~82~84~8~2029~4997,78,7,0,0,0,0,1,9,0,1,8
Harvey Elliott~Harvey Daniel James Elliott~ING~MEI~~2003-4-4~170~E~80~81~10~2027~977,36,5,0,0,0,0,0,2,0,0,3~LIV
Hugo Duro~Hugo Duro Perales~ESP~ATA~~1999-11-10~177~E~77~79~9~2028~4399,73,22,2,6,0,0,1,3,0,0,9,0,1
César Tárrega~César Tárrega Requeni~ESP~ZAG~~2002-2-26~194~D~76~76~5~2030~5947,73,2,0,1,0,0,0,0,0,0,15,0,6
Diego López~Diego López Noguerol~ESP~PD~ATA~2002-5-13~172~D~76~76~16~2029~4853,80,14,0,1,0,0,1,8,1,0,9
Arnau Martínez~Arnau Martínez López~ESP~LD~ZAG~2003-4-25~182~D~76~78~22~2031~5843,75,5,0,2,0,0,0,6,1,0,11,1,51
Stole Dimitrievski~Stole Dimitrievski Столе Димитриевски~MKD~GOL~~1993-12-25~190~D~75~76~1~2028~2970,33,0,0,0,0,0,0,0,0,0,3
Guido Rodríguez~~ARG~VOL~~1994-4-12~185~D~75~75~2~2028~2760,49,4,0,1,0,0,0,1,0,0,11
Pepelu~José Luis García Vayá~ESP~VOL~MC~1998-8-11~185~D~75~76~18~2028~4565,72,5,3,0,0,1,0,3,0,1,11,1,19
Justin de Haas~~HOL~ZAG~LE~2000-2-1~194~E~74~75~12~2030~5256,60,7,2,3,0,1,0,0,0,0,12,0,1
José Gayà~José Luis Gayà Peña~ESP~LE~~1995-5-25~172~E~74~75~14~2027~4273,55,1,0,0,0,0,0,3,2,1,13,1,53
Filip Ugrinić~~SUI~MC~~1999-1-5~184~D~73~74~23~2029~4443,65,4,2,0,0,0,0,7,1,3,13
José Copete~José Manuel Arias Copete~ESP~ZAG~~1999-10-10~192~E~72~74~3~2029~3576,51,0,0,0,0,0,0,0,0,0,13
Umar Sadiq~Umar Sadiq Mesbah~NIG~ATA~~1997-2-2~192~D~72~73~6~2028~2769,59,13,1,4,0,0,1,4,1,0,12
Jesús Vázquez~Jesús Vázquez Alcalde~ESP~LE~~2003-1-2~182~E~71~72~21~2028~2778,53,1,0,0,0,0,0,0,0,0,5
Luis Rioja~Luis Jesús Rioja González~ESP~PD~PE~1993-10-16~176~E~71~72~11~2027~5735,81,9,2,0,0,0,1,9,4,1,7
Arnaut Danjuma~Arnaut Danjuma Groeneveld~HOL~PE~ATA~1997-1-31~178~D~70~70~7~2028~3836,71,9,0,0,0,0,1,5,2,0,4
Pablo Maffeo~Pablo Carmine Maffeo Becerra~ARG~LD~~1997-7-12~172~D~70~70~24~2027~5156,63,1,0,0,0,0,0,4,3,0,18~=Olympiacos Pireu
Aliou Dieng~~MLI~VOL~~1997-10-16~185~D~70~71~15~2028~3030,35,3,0,0,0,0,1,0,0,0,6,0,1
Kayne van Oevelen~~HOL~GOL~~2003-8-7~199~D~69~69~25~2027~3121,35,0,0,0,0,0,0,0,0,0,2~IPS
Sergi Canós~Sergi Canós Tenés~ESP~PE~~1997-2-2~177~D~69~70~~2027~708,22,1,0,0,0,0,0,5,2,0,3
Mouctar Diakhaby~~GUI~ZAG~VOL~1996-12-19~189~D~67~68~4~2027~1305,23,3,0,2,0,0,0,0,0,0,3,0,3
Dani Raba~Daniel Raba Antolín~ESP~ATA~MEI,PE~1995-10-29~184~E~67~68~19~2027~2521,49,11,4,1,0,0,3,6,0,0,7
Dimitri Foulquier~Dimitri Christophe Foulquier~GLP~LD~~1993-3-23~183~D~67~68~20~2027~3856,53,0,0,0,0,0,0,1,0,0,7,0,3
Ryūnosuke Satō~~JAP~PE~MEI~2006-10-16~171~D~64~72~39~2031~1308,17,3,0,0,0,0,0,1,1,0,3
Cristian Rivero~Cristian Rivero Sabater~ESP~GOL~~1998-3-21~188~D~52~53~13~2027`);
T('VLR', 84, 'Iñigo Pérez', `
Alberto Moleiro~Alberto Moleiro González~ESP~PE~MEI~2003-9-30~172~D~86~86~10~2030~5601,81,16,0,1,0,0,3,6,0,0,11,0,2
Pape Gueye~Pape Alassane Gueye~SEN~MC~MEI~1999-1-24~189~E~84~86~18~2028~5789,84,14,1,0,0,0,0,3,0,0,20,2
Georges Mikautadze~~GEO~ATA~PD~2000-10-31~176~D~83~84~9~2031~4943,89,31,3,3,0,0,3,17,0,0,3
Renato Veiga~Renato da Palma Veiga~POR~ZAG~VOL~2003-7-29~190~E~82~82~12~2032~5772,76,3,0,3,0,0,0,2,0,0,14,1
Carlos Romero~Carlos Romero Serrano~ESP~LE~~2001-10-29~174~E~82~83~20~2031~5842,71,8,0,0,0,0,3,4,3,0,11
Santiago Mouriño~Álvaro Santiago Mouriño González~URU~LD~ZAG~2002-2-13~186~D~80~82~15~2030~4943,61,1,0,0,0,0,0,3,0,0,21,1
Luiz Júnior~Luiz Lúcio Reis Júnior~BRA~GOL~~2001-1-14~192~E~79~80~1~2030~4697,53,0,0,0,0,0,0,0,0,0,6
Logan Costa~Logan Evans Costa~CPV~ZAG~~2001-4-1~190~D~79~79~2~2030~2840,37,2,0,2,0,0,0,1,0,0,3
Pau Navarro~Pau Navarro Badenes~ESP~ZAG~~2005-4-25~184~D~77~81~6~2031~3296,46,0,0,0,0,0,0,0,0,0,6
Santi Comesaña~Santiago Comesaña Veiga~ESP~MC~~1996-10-5~184~D~77~77~14~2028~5761,81,9,0,1,0,0,1,8,0,0,14,1,9
Tajon Buchanan~Tajon Trevor Buchanan~CAN~PD~PE~1999-2-8~183~D~77~78~17~2030~3096,66,8,0,0,0,0,3,3,0,0,11
Ayoze Pérez~Ayoze Pérez Gutiérrez~ESP~ATA~MEI,PE~1993-7-29~178~D~77~79~22~2028~3614,65,29,1,5,0,0,1,9,0,0,8
Sergi Cardona~Sergi Cardona Bermúdez~ESP~LE~~1999-7-8~185~D~76~76~23~2027~5643,78,2,0,0,0,0,0,11,6,0,16,0,2
Ilias Akhomach~~MAR~PD~~2004-4-16~175~E~76~80~11~2028~1973,45,3,0,0,0,0,1,3,0,1,8
Nicolas Pépé~~CMF~PD~ATA~1995-5-29~183~E~76~76~19~2028~4829,77,13,1,0,0,0,4,15,0,1,8
Juan Foyth~Juan Marcos Foyth~ARG~ZAG~LD~1998-1-12~188~D~75~76~8~2029~2832,37,1,0,0,0,0,0,0,0,0,7,1,11
Péter Gulácsi~~HUN~GOL~~1990-5-6~193~D~74~75~25~2028~5272,60,0,0,0,0,0,0,0,0,0,1,0,6
Gerard Moreno~Gerard Moreno Balagueró~ESP~ATA~~1992-4-7~180~E~74~76~7~2027~2178,42,13,6,2,0,0,1,2,0,0,0,0,20
Tani Oluwaseyi~Tanitoluwa Oluwatimilehin Oluwaseyi~CAN~ATA~~2000-5-15~188~E~74~75~21~2030~2824,58,17,0,1,0,0,0,9,2,0,7
Nathan Saliba~Nathan-Dylan Saliba~CAN~MC~~2004-2-7~174~D~74~76~24~2031~3542,53,6,0,3,0,1,0,3,0,0,19,1,1
Rubén Gómez~Rubén Gómez Peris~ESP~GOL~~2002-1-24~185~D~73~73~13~2027
Alex Freeman~Alexander Michael Freeman~EUA~LD~ZAG~2004-8-9~188~D~69~73~3~2032~2411,34,7,0,4,0,0,0,4,1,0,4
Alassane Diatta~~SEN~MC~VOL~2005-5-14~190~E~65~70~5~2030
Carlos Maciá~Carlos Maciá Coves~ESP~MC~~2008-9-1~190~D~64~76~16~2031`);
T('ATM', 90, 'Diego Simeone', `
Julián Alvarez~Julián Álvarez~ARG~ATA~PE~2000-1-31~170~D~90~91~19~2030~7793,112,50,10,1,0,5,7,17,2,2,8
Pablo Barrios~Pablo Barrios Rivas~ESP~MC~VOL~2003-6-15~183~D~86~86~8~2030~5690,79,4,0,0,0,0,0,7,3,0,8,2
Jan Oblak~~SVN~GOL~~1993-1-7~188~D~86~87~13~2028~8280,92,0,0,0,0,0,0,1,0,0,0,0,41
Ademola Lookman~Ademola Lookman Olajade Alade Aylola Lookman~NIG~PE~PD,ATA~1997-10-20~174~D~85~85~11~2030~5977,89,35,2,3,0,0,2,17,3,1,7
Cristian Romero~Cristian Gabriel Romero~ARG~ZAG~~1998-4-27~185~D~85~85~21~2031~5116,62,7,0,5,0,0,0,5,0,0,17,2,43
Morten Hjulmand~Morten Blom Due Hjulmand~DIN~VOL~~1999-6-25~185~D~85~85~23~2031~6733,80,6,1,1,0,0,0,6,0,0,28,1,77
Dávid Hancko~~SVK~ZAG~LE~1997-12-13~188~E~84~85~17~2030~8304,96,7,0,3,0,0,0,6,2,0,9,0,21
Marc Pubill~Marc Pubill Pagès~ESP~ZAG~~2003-6-20~190~D~84~86~18~2030~3028,40,1,0,1,0,0,0,2,1,0,7
Giuliano Simeone~Giuliano Simeone Baldini~ARG~PD~ATA~2002-12-18~173~D~84~85~20~2030~6942,104,12,0,3,0,0,2,17,5,0,12
Álex Baena~Alejandro Baena Rodríguez~ESP~PE~PD,MEI~2001-7-20~174~D~84~85~10~2030~5028,81,10,0,0,0,0,2,13,4,2,19,0,2
Marcos Llorente~Marcos Llorente Moreno~ESP~LD~~1995-1-30~184~D~83~84~14~2027~7790,100,9,0,0,0,0,2,14,7,1,10,2
Jonathan David~Jonathan Christian David~CAN~ATA~PE~2000-1-14~178~D~83~84~15~2027~6387,98,37,9,2,0,0,5,14,0,0,7,0,4~JUT
Alejandro Grimaldo~Alejandro Grimaldo García~ESP~LE~~1995-9-20~171~E~83~84~22~2030~7866,94,18,4,0,0,7,0,24,7,6,14,1,8
Lee Kang-in~~COR~MEI~PD~2001-2-19~173~E~82~83~7~2031~4318,87,11,1,1,0,0,0,12,2,4,5
Robin Le Normand~Robin Aimé Robert Le Normand~ESP~ZAG~~1996-11-11~187~D~82~83~24~2029~5806,86,4,0,3,0,0,0,2,0,0,21
Alexander Sørloth~~NOR~ATA~PD~1995-12-5~196~E~82~84~9~2028~5221,109,44,2,11,0,0,7,3,0,0,10,1
Johnny Cardoso~João Lucas de Souza Cardoso~EUA~MC~~2001-9-20~182~D~80~81~5~2030~5044,76,5,0,2,0,0,0,1,0,0,10
Rodrigo Mendoza~Rodrigo Mendoza Martínez-Moyá~ESP~MC~MEI~2005-3-15~182~D~79~85~4~2031~1805,33,3,0,0,0,0,0,2,0,0,7
Koke~Jorge Resurrección Merodio~ESP~MC~~1992-1-8~176~D~78~80~6~2027~6373,103,3,0,0,0,0,1,5,1,1,14,0,67
Arnau Ortiz~Arnau Ortiz Sánchez~ESP~PE~~2001-10-29~175~D~78~78~16~2028~1288,31,2,0,0,0,0,0,1,0,0,4,1
Juan Musso~Juan Agustín Musso~ARG~GOL~~1994-5-6~193~D~76~76~1~2028~2610,29,0,0,0,0,0,0,0,0,0,3,0,2
Obed Vargas~Obed Gómez Vargas~MEX~MC~~2005-8-5~175~D~75~79~3~2030~2616,36,3,0,0,0,0,0,2,0,0,6
Dani Martínez~Daniel Martínez Moreno~ESP~ZAG~~2004-5-5~183~E~74~80~30~2030
Salvi Esquivel~Salvador Esquivel Gamez~ESP~GOL~~2005-9-30~193~E~68~73~25~2029`);
T('GET', 75, 'José Bordalás', `
Dani Carvajal~Daniel Carvajal Ramos~ESP~LD~~1992-1-11~173~D~77~78~14~2027~1982,35,1,0,0,0,0,0,2,0,0,4,2,16
Christantus Uche~Christantus Ugonna Uche~NIG~ATA~~2003-5-19~190~D~77~78~18~2028~3561,63,7,0,1,0,0,0,8,0,0,8,2
Martín Satriano~Martín Adrián Satriano Costa~URU~ATA~~2001-2-20~187~D~76~77~10~2030~2892,42,9,0,2,0,0,0,2,1,0,6
David Soria~David Soria Solís~ESP~GOL~~1993-4-4~192~D~76~78~13~2030~6840,76,0,0,0,0,0,0,0,0,0,4,0,12
Orel Mangala~Orel Johnson Mangala~BEL~VOL~~1998-3-18~178~D~76~77~23~2027~1906,33,1,0,0,0,0,0,0,0,0,3~=Olympique Lyon
Mario Martín~Mario Martín Rielves~ESP~VOL~~2004-3-5~178~D~75~78~6~2030~4069,69,4,0,2,0,0,0,3,0,0,19,3
Enes Ünal~~TUR~ATA~~1997-5-10~187~D~75~75~19~2029~574,41,3,0,1,0,1,0,1,0,0,3
Nemanja Gudelj~~SER~VOL~ZAG~1991-11-16~187~D~74~75~8~2027~5043,68,3,1,1,0,0,0,1,0,0,16,0,51
Borja Mayoral~Borja Mayoral Moya~ESP~ATA~~1997-4-5~182~D~74~74~9~2027~2344,46,12,1,1,0,0,0,2
Andrés García~Andrés García Robledo~ESP~LD~PD~2003-2-7~185~D~73~74~21~2027~642,19,0,0,0,0,0,0,0,0,0,1~AVL
Dakonam Djené~Djené Dakonam Ortega~TOG~ZAG~VOL,LD~1991-12-31~178~D~72~73~2~2027~5334,69,0,0,0,0,0,0,0,0,0,21,3,65
Johan Mojica~Johan Andrés Mojica Palacio~COL~LE~~1992-8-21~185~E~72~72~22~2027~6063,78,1,0,0,0,0,0,6,6,0,12,1
Jiří Letáček~~TCH~GOL~~1999-1-9~196~D~70~70~1~2028~720,8,0,0,0,0,0,0,0,0,0,1
Abdel Abqar~Abdelkabir Abqar~MAR~ZAG~~1999-3-10~188~D~70~71~5~2028~3931,53,0,0,0,0,0,0,3,1,0,23,1
Ramon Terrats~Ramon Terrats Espacio~ESP~MC~~2000-10-18~181~E~69~70~11~2029~2653,59,6,0,0,0,0,0,5,1,0,2
Iván Azón~Iván Azón Monzón~ESP~ATA~PD~2002-12-24~181~D~69~70~20~2027~~COM
Juanmi~Juan Miguel Jiménez López~ESP~PE~PD~1993-5-20~172~D~68~69~7~2027~1698,44,7,1,0,0,0,1,2,0,0,5
Zaid Romero~Zaid Abner Romero~ARG~ZAG~~1999-12-15~192~E~68~70~24~2030~2095,33,1,0,1,0,0,0,0,0,0,6,1
Kiko Femenía~Francisco Femenía Far~ESP~LD~~1991-2-2~174~D~68~69~17~2027~4285,57,1,0,0,0,0,0,2,1,0,12
Francho Serrano~Francho Serrano Gracia~ESP~MC~~2001-10-17~180~~67~68~16~2029
Sebastián Boselli~Juan Sebastián Boselli Graf~URU~ZAG~~2003-12-4~183~D~65~66~15~2030~877,18,0,0,0,0,0,0,0,0,0,7
Saba Sazonov~Saba Andreyevich Sazonov~GEO~ZAG~~2002-2-1~194~D~62~63~4~2027
Davinchi~David Cordón Mancha~ESP~PD~~2007-10-16~182~D~55~66~3~2028~697,14,0,0,0,0,0,0,0,0,0,2
Jean Ives Valou~~CMF~ZAG~~2005-12-22~188~E~54~59~26~2027~~VLR`);
T('RAY', 77, 'Beñat San José', `
Andrei Rațiu~Andrei Florin Rațiu~ROM~LD~~1998-6-20~183~D~80~81~2~2030~6831,85,3,1,0,0,0,0,7,2,0,16
Jorge de Frutos~~ESP~PD~~1997-2-20~173~D~78~78~19~2028~5927,91,20,1,2,0,0,0,7,3,0,8,1
Augusto Batalla~Augusto Martín Batalla Barga~ARG~GOL~~1996-4-30~185~D~77~78~13~2030~7200,80,0,0,0,0,0,0,1,0,0,14
Florian Lejeune~Florian Grégoire Claude Lejeune~FRA~ZAG~~1991-5-20~190~D~74~75~24~2028~8081,91,5,0,2,0,1,0,5,1,0,18
Isi Palazón~Isaac Palazón Camacho~ESP~ATA~MEI,PD~1994-12-27~169~E~73~74~7~2028~5514,87,11,3,1,0,0,0,12,0,6,19,2,30
Mujaid Sadick~Mujaid Sadick Aliu~ESP~ZAG~~2000-3-14~185~D~72~73~15~2027~6425,75,3,0,1,0,0,0,0,0,0,10,2,4~=KRC Genk
Álvaro García~Álvaro García Rivera~ESP~PE~MEI~1992-10-27~168~D~72~72~18~2028~5627,86,16,0,1,0,0,3,15,4,1,8,0,10
Emil Audero~Emilio Audero Mulyadi~IDN~GOL~~1997-1-18~192~D~72~73~25~2027~3870,43~COM
Unai López~Unai López Cabrera~ESP~MC~VOL~1995-10-30~170~D~71~72~8~2029~4253,76,5,0,1,0,0,2,6,0,2,18,2
Alemão~Alexandre Zurawski~BRA~ATA~PD~1998-4-1~182~D~71~72~9~2030~1663,37,8,0,3,0,0,0,0,0,0,4
Óscar Valentín~Óscar Valentín Martín Luengo~ESP~MC~VOL~1994-8-20~178~D~71~72~23~2027~4901,84,1,0,0,0,0,0,1,0,0,13,1,51
Iván Balliu~Iván Balliu Campeny~ALB~LD~~1992-1-1~172~D~70~72~20~2027~2945,56,0,0,0,0,0,0,1,1,0,5,0,4
Pathé Ciss~Pathé Ismaël Ciss~SEN~MC~~1994-3-16~186~D~70~71~6~2027~5395,85,6,1,3,0,0,0,5,0,0,25,3
Dani Cárdenas~Daniel Cárdenas Lindez~ESP~GOL~~1997-3-28~186~D~69~70~1~2027~1620,18,0,0,0,0,0,0,0,0,0,1
Marash Kumbulla~~ALB~ZAG~~2000-2-8~191~D~69~70~3~2027~3660,46,3,0,1,0,0,0,0,0,0,11~ROM
Adrià Pedrosa~Adrià Giner Pedrosa~ESP~LE~~1998-5-13~176~E~69~70~17~2027~3688,65,2,0,0,0,0,0,3,2,0,13~SEV
Pedro Díaz~Pedro Díaz Fanjul~ESP~MC~MEI~1998-6-5~180~D~69~71~4~2027~3717,75,5,0,0,0,0,0,3,2,0,6
Sergio Camello~Sergio Camello Pérez~ESP~ATA~PE~2001-2-10~177~D~69~71~10~2027~2839,63,11,0,0,0,0,2,6,0,0,7,1
Giorgi Tsitaishvili~~GEO~PE~PD~2000-11-18~171~E~69~70~14~2029~2575,36,3,0,0,0,0,0,2,1,0,3
Luiz Felipe~Luiz Felipe Ramos Marchi~ITA~ZAG~~1997-3-22~187~D~68~68~5~2027~1208,22,0,0,0,0,0,0,0,0,0,4
Fran Pérez~Francisco Pérez Martínez~ESP~PD~~2002-9-9~176~D~68~69~21~2029~2813,70,7,0,0,0,0,0,2,0,0,7
Pelayo Fernández~Pelayo Fernández Balboa~ESP~ZAG~~2003-4-29~193~D~67~72~22~2028~467,8,0,0,0,0,0,0,0,0,0,1
Jozhua Vertrouwd~Jozhua Thomayo Vertrouwd~HOL~ZAG~LE~2004-8-21~187~E~66~69~33~2030~1357,20,0,0,0,0,0,0,0,0,0,2
Randy Nteka~~ANG~MEI~ATA~1997-12-6~189~E~64~64~11~2028~1943,46,6,0,0,0,0,1,0,0,0,10
Gnangoro Bouare~Gnangoro Bouare Samake~ESP~VOL~~2004-6-13~184~~61~65~36~2031
Rayane Belaid~Rayane Belaid Khelil~ESP~MEI~~2005-2-11~172~D~58~63~37~2031`);
T('RMA', 94, 'José Mourinho', `
Kylian Mbappé~Kylian Mbappé Lottin~FRA~ATA~~1998-12-20~178~D~93~94~10~2029~8480,105,89,19,2,0,1,12,13,2,0,10,1,3
Vinícius Júnior~Vinícius José Paixão de Oliveira Júnior~BRA~PE~ATA~2000-7-12~176~D~92~92~7~2032~9068,114,47,8,1,0,0,7,29,2,0,28,1,5
Jude Bellingham~Jude Victor William Bellingham~ING~MEI~MC~2003-6-29~186~D~91~92~5~2029~7529,100,25,1,3,0,0,1,21,1,0,19,2
Federico Valverde~Federico Santiago Valverde Dipetta~URU~MC~~1998-7-22~182~D~89~90~8~2031~10102,120,20,0,0,0,1,0,21,2,1,9,1,55
Aurélien Tchouaméni~Aurélien Djani Tchouaméni~FRA~VOL~ZAG~2000-1-27~187~D~88~88~14~2032~8809,108,4,0,2,0,0,0,4,1,0,25
Thibaut Courtois~Thibaut Nicolas Marc Courtois~BEL~GOL~~1992-5-11~201~E~87~87~1~2028~8956,100,0,0,0,0,0,0,2,0,0,2,0,1
Trent Alexander-Arnold~Trent John Alexander-Arnold~ING~LD~~1998-10-7~180~D~87~88~12~2031~5197,77,4,0,0,0,0,0,14,6,1,10,0,1
Arda Güler~~TUR~MEI~PD~2005-2-25~175~E~87~91~15~2032~5646,102,13,0,1,0,1,2,26,5,6,4,1
Eduardo Camavinga~Eduardo Celmi Camavinga~FRA~MC~VOL~2002-11-10~185~E~86~87~6~2029~4158,77,4,0,3,0,0,0,3,0,0,13,2
Marc Cucurella~Marc Cucurella Saseta~ESP~LE~~1998-7-22~173~E~86~87~17~2032~8261,105,8,0,3,0,0,0,9,2,0,22,2
Álvaro Carreras~Álvaro Fernández Carreras~ESP~LE~~2003-3-23~186~E~86~86~18~2031~7446,87,6,0,0,0,0,0,7,3,0,27,1
Yan Diomande~~CMF~PE~~2006-11-14~182~D~86~94~25~2033~3862,54,16,0,0,0,0,0,11,0,0,4
Dean Huijsen~Dean Donny Huijsen Wijsmuller~ESP~ZAG~~2005-4-14~196~D~85~91~4~2030~6271,81,5,0,4,0,0,0,4,0,0,22,2
Rodrygo~Rodrygo Silva de Goes~BRA~PD~~2001-1-9~174~D~85~85~11~2028~4621,82,16,0,0,0,1,3,14,4,3,5,1
Ibrahima Konaté~~FRA~ZAG~~1999-5-25~194~D~85~86~16~2030~7488,90,4,0,3,0,0,0,2,0,0,17
Bernardo Silva~Bernardo Mota Veiga de Carvalho e Silva~POR~MEI~MC~1994-8-10~173~E~85~85~20~2028~7932,105,9,0,2,0,0,0,10,0,0,25,1,54
Brahim Díaz~Brahim Abdelkader Díaz~MAR~PD~MEI,PE~1999-8-3~170~D~84~85~21~2031~4639,107,13,1,0,0,0,1,16,2,0,5
Denzel Dumfries~Denzel Justus Morris Dumfries~HOL~LD~~1996-4-18~188~D~83~83~24~2030~5299,77,16,0,5,0,0,1,8,5,0,13,0,1
Endrick~Endrick Felipe Moreira de Sousa Pessoa~BRA~ATA~~2006-7-21~173~E~82~88~9~2030~2412,62,13,1,0,0,0,2,7,1,1,8,2
Raúl Asencio~Raúl Asencio del Rosario~ESP~ZAG~~2003-2-13~184~D~80~82~2~2031~5598,79,2,0,2,0,0,0,3,1,0,16,2
Éder Militão~Éder Gabriel Militão Pinheiro~BRA~ZAG~~1998-1-18~186~D~80~81~3~2028~3046,41,3,0,1,0,0,0,2,0,0,8
Andriy Lunin~Andriy Oleksiyovych Lunin~UCR~GOL~~1999-2-11~191~D~80~80~13~2030~2294,26,0,0,0,0,0,0,1,0,0,0,1,2
Carlos Espí~Carlos Espí Escrihuela~ESP~ATA~~2005-7-24~194~D~79~84~19~2031~1505,28,13,0,4,0,0,3,0,0,0,3
Antonio Rüdiger~~ALE~ZAG~~1993-3-3~190~D~78~78~22~2027~6679,83,4,0,3,0,0,0,0,0,0,10,1
Thiago Pitarch~Thiago Pitarch Pinar~ESP~MC~VOL~2007-8-3~175~D~76~85~27~2030~817,16,0,0,0,0,0,0,2,0,0,2
Ferland Mendy~Ferland Sinna Mendy~FRA~LE~~1995-6-8~180~E~74~75~23~2028~2700,40,0,0,0,0,0,0,2,0,0,2,1`);
T('ATA', 85, 'Maurizio Sarri', `
Éderson~Éderson José dos Santos Lourenço da Silva~BRA~MC~~1999-7-7~183~D~85~86~13~2031~7005,92,8,1,1,0,0,1,4,1,0,13,1,1
Marco Carnesecchi~~ITA~GOL~~2000-7-1~195~D~84~84~29~2028~8460,94,0,0,0,0,0,0,0,0,0,1
Giorgio Scalvini~~ITA~ZAG~~2003-12-11~194~D~84~85~42~2031~2591,38,3,0,1,0,0,0,1,0,0,5,1
Charles De Ketelaere~Charles Marc S. De Ketelaere~BEL~MEI~~2001-3-10~193~E~83~84~17~2028~6157,94,18,1,4,0,0,1,20,3,0,5
Nikola Krstović~~MNE~ATA~~2000-4-5~185~D~83~83~90~2030~5783,87,24,3,1,0,1,0,12,1,0,10
Gianluca Scamacca~~ITA~ATA~~1999-1-1~196~D~82~82~9~2028~1993,39,14,3,4,0,0,0,3,0,0,5
Jonathan Rowe~Jonathan David Henry Rowe~ING~PE~PD~2003-4-30~174~D~82~83~11~2027~3311,72,11,0,0,0,0,0,8,3,0,5~BOL
Isak Hien~Isak Malcolm Kwaku Hien~SUE~ZAG~~1999-1-13~191~D~81~81~4~2028~6443,84,1,0,1,0,0,0,1,0,0,20
Giacomo Raspadori~~ITA~ATA~MEI~2000-2-18~172~D~81~81~18~2030~2654,60,11,0,1,0,1,0,5,2,0,2
Lorenzo Bernasconi~~ITA~PE~LE~2003-11-16~190~E~80~83~47~2031~2670,37,0,0,0,0,0,0,3,1,1,4
Nicola Zalewski~~POL~PE~MEI~2002-1-23~175~D~80~81~59~2029~3921,76,3,0,0,0,0,0,9,3,3,9
Odilon Kossounou~Kouakou Odilon Dorgeless Kossounou~CMF~ZAG~~2001-1-4~191~D~79~79~3~2029~3853,62,1,0,0,0,0,0,2,0,0,5
Raoul Bellanova~~ITA~PD~LD~2000-5-17~188~D~79~79~16~2029~5099,81,1,0,1,0,0,0,11,6,1,6
Franck Kessié~Franck Yannick Kessié~CMF~MC~VOL~1996-12-19~183~D~79~79~19~2029~5432,64,8,1,1,0,0,0,10,1,0,14,0,29
Kamaldeen Sulemana~~GAN~PE~~2002-2-15~175~D~79~81~7~2029~3033,67,5,0,0,0,0,0,4,0,0,7
Lazar Samardžić~Lazar Vujadin Samardžić~SER~MEI~~2002-2-24~184~E~79~80~10~2029~3060,81,11,2,2,0,0,1,6,1,0,6
Eljif Elmas~~MKD~MEI~~1999-9-24~184~D~78~79~99~2027~3596,63,5,0,0,0,0,0,5,0,2,6~RBL
Thomas Kristensen~Thomas Thiesson Kristensen~DIN~ZAG~~2002-1-17~198~D~77~78~31~2027~4351,55,4,0,3,0,0,0,0,0,0,9,0,2~UDI
Mario Pašalić~~CRO~MC~~1995-2-9~188~D~76~77~8~2028~5619,96,16,0,4,0,0,1,12,0,0,6,0,9
Sead Kolašinac~~BOS~ZAG~~1993-6-20~183~E~76~77~23~2027~4781,65,1,0,0,0,0,1,4,0,0,13,0,1
Davide Zappacosta~~ITA~PD~LD~1992-6-11~182~D~76~77~77~2028~6652,91,9,0,0,0,0,0,10,4,0,6
Gianluca Gaetano~~ITA~VOL~~2000-5-5~181~D~74~74~70~2031~3167,65,5,1,0,0,1,0,8,0,2,4
Thomas Pompei~~ITA~GOL~~2000-8-5~~~73~74~22~
Marco Sportiello~~ITA~GOL~~1992-5-10~192~D~70~71~57~2028~531,7
Relja Obrić~~SVN~ZAG~~2006-4-11~194~E~59~67~40~2028`);
T('BOL', 82, 'Raffaele Palladino', `
Arthur Theate~Arthur Nicolas R. Theate~BEL~ZAG~LE~2000-5-25~185~E~79~80~3~2027~6674,77,1,0,1,0,0,0,0,0,0,14,2,1~SGE
Riccardo Orsolini~~ITA~PD~~1997-1-24~183~E~79~80~7~2031~5321,91,31,8,1,0,0,0,6,2,1,7,0,10
Artem Dovbyk~Artem Oleksandrovych Dovbyk~UCR~ATA~~1997-6-21~189~E~79~80~9~2027~3819,63,20,3,4,0,0,0,6,0,0,1~ROM
Juan Miranda~Juan Miranda González~ESP~LE~~2000-1-19~185~E~79~80~33~2028~6398,83,1,0,0,0,0,0,10,6,0,14,1
Torbjørn Heggem~Torbjørn Lysaker Heggem~NOR~ZAG~~1999-1-12~192~E~78~78~14~2028~3040,40,0,0,0,0,0,0,0,0,0,2,1
Lewis Ferguson~~ESC~MC~~1999-8-24~185~D~78~79~19~2029~4674,72,2,1,0,0,0,0,1,0,0,11,1,45
Nicolò Cambiaghi~~ITA~PE~PD~2000-12-28~173~D~78~79~28~2029~2830,62,5,0,0,0,0,0,9,5,0,5,1
Martin Vitík~~TCH~ZAG~~2003-1-21~193~D~78~80~41~2029~4908,64,4,0,1,0,0,0,0,0,0,15,1
Roberto Piccoli~~ITA~ATA~PD~2001-1-27~190~D~78~79~91~2027~5851,84,21,2,6,0,0,0,3,0,0,9~FIO
Łukasz Skorupski~~POL~GOL~~1991-5-5~188~D~77~77~1~2027~5759,66,0,0,0,0,0,0,0,0,0,4,1
Jens Odgaard~~DIN~MEI~MC~1999-3-31~191~E~77~78~21~2029~4226,78,13,0,0,0,0,0,6,3,0,4
Emil Holm~Emil Alfons Holm~SUE~LD~~2000-5-13~192~D~76~77~2~2028~3119,56,2,0,0,0,0,0,6,3,0,11,1
Tommaso Pobega~~ITA~MC~VOL~1999-7-15~189~E~75~76~4~2028~3745,68,8,0,1,1,0,0,3,0,0,9,3
Nikola Moro~~CRO~VOL~~1998-3-12~184~D~74~74~6~2027~4434,76,2,0,0,0,1,0,4,0,2,3,0,1
Nadir Zortea~~ITA~LD~~1999-6-19~187~D~74~75~20~2029~5545,81,6,0,2,0,0,0,6,2,1,6
Federico Bernardeschi~~ITA~PD~MEI~1994-2-16~184~E~74~75~10~2028~3241,58,13,4,1,0,0,0,5,1,1,11,0,5
Samuel Mbangula~Samuel-Germain Kinduelu Mbangula Tshifunda~BEL~PE~~2004-1-16~181~D~74~78~11~2027~2247,59,7,0,0,0,0,0,6,1,1,1~SVW
Eivind Helland~Eivind Fauske Helland~NOR~ZAG~~2005-4-25~196~D~73~80~5~2030~3205,39,0,0,0,0,0,0,2,0,0,12,2,1
Matteo Darmian~~ITA~LD~LE~1989-12-2~182~D~73~74~36~2027~3353,58,3,0,1,0,0,0,2,0,0,3,0,1
Jay Enem~Jay Ifeanyi-Junior Tyron Enem~HOL~ATA~PE~2003-3-11~195~D~72~74~22~2030~1431,26,13,2,3,0,0,3,3,0,0,0,1
Nicolò Casale~~ITA~ZAG~~1998-2-14~191~D~71~72~16~2028~2437,42,0,0,0,0,0,0,1,0,0,3
Massimo Pessina~~ITA~GOL~~2007-12-25~188~D~68~74~25~2029
Mikel Amondarain~Mikel Jesús Amondarain~ARG~MC~VOL~2005-1-6~185~D~68~72~8~2031~954,14,2,0,0,0,0,0,1,0,0,2
Lorenzo De Silvestri~~ITA~LD~~1988-5-23~187~D~68~69~29~2027~1646,31,1,0,1,0,0,0,0,0,0,3,0,20
Oussama El Azzouzi~~MAR~VOL~~2001-5-29~189~D~66~67~17~2027~839,14,1,0,0,0,0,0,0,0,0,1,1
Rahim Alhassane~Abdel Rahim Alhassane Bonkano~NIG~LE~~2002-1-1~184~E~65~66~23~2030~1773,28,0,0,0,0,0,0,0,0,0,3
Ukko Happonen~Ukko Antti Einari Happonen~FIN~GOL~~2007-3-13~193~D~59~69~77~2028
Marco Libra~Marco Libra Alvarado~VEN~MC~~2008-3-21~182~~57~68~18~`);
T('CAG', 76, 'Fabio Pisacane', `
Elia Caprile~~ITA~GOL~~2001-8-25~191~D~80~81~1~2029~5724,64,0,0,0,0,0,0,0,0,0,2,0,5
Harry Winks~Harry Billy Winks~ING~VOL~~1996-2-2~178~D~76~76~6~2028~1773,27,2,0,0,0,0,0,3,1,0,4,0,1
Daniel Maldini~~ITA~MEI~ATA~2001-10-11~188~D~76~76~70~2027~2851,56,8,0,0,0,0,0,4,0,0,6~ATA
Jacopo Fazzini~~ITA~MC~~2003-3-16~178~D~75~77~10~2027~2728,54,6,0,0,0,0,0,2,0,1,4,1~FIO
Juan Rodríguez~Juan Martín Rodríguez Camejo~URU~ZAG~LE~2005-5-30~190~E~75~79~15~2030~1376,18,1,0,1,0,0,0,0,0,0,3
Michel Adopo~~FRA~MC~~2000-7-19~187~D~74~75~8~2029~5803,79,2,0,0,0,0,1,4,1,0,8,1
Adam Obert~~SVK~LE~ZAG~2002-8-23~186~E~74~75~33~2030~4136,60,1,0,0,0,0,0,4,0,0,13,1
M'Bala Nzola~~ANG~ATA~PD~1996-8-18~185~E~73~73~18~2027~3158,56,10,2,0,0,0,0,2,0,0,6,2
Yukinari Sugawara~~JAP~LD~~2000-6-28~179~D~73~73~28~2027~4201,65,1,0,0,0,0,0,7,2,0,6,1~=FC Southampton
Yerry Mina~Yerry Fernando Mina González~COL~ZAG~~1994-9-23~195~D~72~73~26~2028~4837,59,3,0,2,0,0,0,0,0,0,9,2,7
Alieu Fadera~~GAM~PE~PD~2001-11-3~182~D~72~72~39~2027~2936,60,3,0,0,0,0,0,4,1,0,8,1~COM
Kevin Carlos~Kevin Carlos Omoruyi Benjamin~ESP~ATA~~2001-4-10~188~D~71~71~9~2027~3065,60,13,1,3,0,0,3,0,0,0,8~=OGC Nice
Zé Pedro~José Pedro da Silva Figueiredo Freitas~POR~ZAG~~1997-6-6~187~D~70~71~2~2028~3976,56,0,0,0,0,0,0,1,1,0,9
Paul Mendy~~SEN~ATA~PE~2007-1-13~196~E~70~80~31~2032
Riyad Idrissi~~ITA~LE~~2005-6-13~182~E~69~73~3~2030~1026,27,2,0,1,0,0,0,1,0,0,3
Raphael Kofler~~ITA~LE~~1997-12-22~~~69~70~22~2027
Alessandro Deiola~~ITA~MC~VOL~1995-8-1~189~D~68~69~14~2029~3225,55,2,0,0,0,0,0,3,0,0,10,0,35
Mattia Felici~~ITA~PE~~2001-4-17~182~D~68~69~17~2027~1469,36,3,0,0,0,0,1,5,1,0,4
Roberto Gagliardini~~ITA~MC~VOL~1994-4-7~190~D~68~68~21~2027~2385,37,1,0,1,0,0,0,0,0,0,11,0,2
Boris Radunović~~SER~GOL~~1996-5-26~194~D~67~68~23~2029
Alessandro Sugamele~~ITA~PD~~2000-8-4~~~67~68~35~
Joseph Liteta~~ZAM~MC~~2006-2-22~175~D~67~74~27~2030
Demi Akarakiri~~ING~MC~~2000-8-18~~~67~68~30~
Alen Sherri~~ALB~GOL~~1997-12-15~197~D~65~66~12~2028~975,11,0,0,0,0,0,0,0,0,0,1,0,1
Riccardo Ciervo~~ITA~PE~PD~2002-4-1~190~D~65~66~20~2027~~SAS
Yael Trepy~Yael Fritz Junior Trepy~FRA~ATA~~2006-5-20~191~E~64~70~19~2030
Ivan Sulev~Ivan Stoyanov Sulev~BUL~MC~~2006-9-11~184~D~62~70~32~2029
Nicola Grandu~~ITA~PE~~2006-7-15~~D~62~71~36~2029
Giuseppe Aurelio~~ITA~PE~LE~2000-3-22~186~E~61~62~24~2029
Alessandro Romano~Alessandro Gianni Romano~ITA~VOL~MC~2006-6-17~180~E~56~63~4~2027~~ROM`);
T('COM', 86, 'Cesc Fàbregas', `
Nico Paz~Nicolás Paz Martínez~ARG~MEI~~2004-9-8~185~E~87~89~10~2028~6058,77,19,0,1,0,1,3,15,1,1,12
Máximo Perrone~~ARG~VOL~~2003-1-7~177~E~84~85~5~2029~4932,67,3,0,0,0,0,0,7,0,0,15
Robert Sánchez~Robert Lynch Sánchez~ESP~GOL~~1997-11-18~197~D~84~85~97~2027~7855,89,0,0,0,0,0,0,1,0,0,9,1~CHE
Trevoh Chalobah~Trevoh Tom Chalobah~ING~ZAG~~1999-7-5~192~D~84~84~99~2031~6481,83,6,0,3,0,0,0,2,0,0,7,1
Moise Kean~Bioty Moise Kean~ITA~ATA~~2000-2-28~183~D~83~83~90~2027~5781,77,34,3,4,0,0,5,5,1,0,15,1~FIO
Martin Baturina~~CRO~MEI~PE~2003-2-16~172~D~83~85~20~2030~4755,72,14,1,0,0,1,0,16,2,2,5
Anastasios Douvikas~~GRE~ATA~~1999-8-2~187~D~82~82~9~2031~3890,78,24,1,5,0,0,2,5,0,0,3
Jacobo Ramón~Jacobo Ramón Naveros~ESP~ZAG~~2005-1-6~195~D~81~87~4~2030~3484,43,3,0,1,0,0,0,0,0,0,14,1
Assane Diao~Assane Diao Diaoune~SEN~PE~~2005-9-7~185~D~81~85~11~2029~3163,55,12,0,2,0,0,0,5,0,0,4
Samuele Ricci~~ITA~VOL~~2001-8-21~181~D~81~82~21~2027~4459,70,2,0,0,0,0,0,6,2,1,13,1,17~MIL
Jesús Rodríguez~Jesús Rodríguez Caraballo~ESP~PE~~2005-11-21~185~D~81~87~17~2030~3679,68,7,0,0,0,0,1,11,0,0,3,1
Jean Butez~~FRA~GOL~~1995-6-8~189~D~80~80~1~2030~5625,63,0,0,0,0,0,0,1,0,0,3
Lucas Da Cunha~~FRA~MC~~2001-6-9~174~E~80~81~7~2031~5905,79,11,4,0,0,0,1,7,1,2,9,0,45
Yan Couto~Yan Bueno Couto~BRA~LD~~2002-6-3~168~D~79~79~27~2027~2892,62,3,0,0,0,0,0,4,1,1,13~BVB
Jayden Addai~Jayden Osei Addai~HOL~PD~~2005-8-26~175~E~79~83~42~2030~1570,39,6,0,0,0,0,2,0,0,0,4
Maxence Caqueret~~FRA~MC~VOL~2000-2-15~174~D~78~79~8~2029~3704,67,4,0,0,0,0,1,9,1,0,8,0,3
Kaiki Bruno~Kaiki Bruno da Silva~BRA~LE~~2003-3-8~172~E~78~79~16~2027~4416,50,1,0,0,0,0,0,7,1,0,11,1~CRU
Álex Valle~Álex Valle Gómez~ESP~LE~~2004-4-25~178~E~76~79~3~2029~4178,62,1,0,0,0,0,0,8,2,0,6
Luis Milla~Luis Milla Manzanares~ESP~MC~~1994-10-7~175~D~74~75~6~2029~6402,74,2,1,0,0,0,0,14,7,3,10,1
Marc-Oliver Kempf~~ALE~ZAG~~1995-1-28~186~E~73~73~2~2029~5340,70,4,0,3,0,0,0,1,0,0,8,1
Alberto Dossena~~ITA~ZAG~~1998-10-13~188~D~73~74~13~2028~2685,35,0,0,0,0,0,0,3,0,0,6,1
Lorenzo Luigi Ginelli~~ITA~GOL~~1998-11-21~~~73~74~12~
Adrian Lahdo~Adrian Adriano Lahdo~SUE~MC~~2007-12-26~179~D~72~82~15~2031
Edoardo Goldaniga~~ITA~ZAG~~1993-11-2~188~D~72~73~18~2028~2700,36,1,0,1,0,0,0,0,0,0,11,1
Ivan Smolčić~~CRO~LD~ZAG~2000-8-17~181~D~70~72~28~2031~3964,59,1,0,1,0,0,0,3,2,0,14,0,15
Federico Grilli~~ITA~LD~~2001-7-4~~~70~70~52~
Kevin Fustini~~ITA~ATA~~2003-4-2~~~69~71~56~
Cristian Mazzara~~ITA~MC~~2002-5-12~~~69~69~57~
Ettore Broggian~~ITA~ATA~~2002-5-2~~~69~69~76~
Willy Kambwala~Willy Kambwala Ndengushi~RDC~ZAG~~2004-8-25~188~D~68~73~53~2027~1367,23,0,0,0,0,0,0,0,0,0,1,1~VLR`);
T('FIO', 83, 'Paolo Vanoli', `
Arthur Atta~~FRA~MC~MEI~2003-1-14~189~D~82~84~14~2031~4072,63,6,0,0,0,0,0,3,1,0,8
Pedro Gonçalves~Pedro António Pereira Gonçalves~POR~PE~MEI,PD~1998-6-28~173~D~82~82~28~2027~3784,54,20,2,2,0,1,2,15,2,3,13~SPT
Franco Mastantuono~~ARG~PD~MEI~2007-8-14~178~E~81~89~30~2027~2088,42,5,0,0,0,0,2,2,1,0,7,1~RMA
David de Gea~David de Gea Quintana~ESP~GOL~~1990-11-7~192~D~81~82~43~2028~7874,88,0,0,0,0,0,0,1,0,0,2,0,25
Beto~Norberto Bercique Gomes Betuncal~GNB~ATA~~1998-1-31~194~D~80~80~23~2030~3503,73,20,0,5,0,0,4,1,0,0,6
Dodô~Domilson Cordeiro dos Santos~BRA~LD~~1998-11-17~166~D~79~80~2~2027~7714,93,2,0,0,0,0,0,8,6,0,23
Radu Drăgușin~Radu Matei Drăgușin~ROM~ZAG~~2002-2-3~191~D~79~80~3~2027~2403,35,0,0,0,0,0,0,0,0,0,4,1~TOT
Álex Jiménez~Alejandro Jiménez Sánchez~ESP~LD~PD~2005-5-8~177~D~79~83~20~2027~4060,61,1,0,0,0,0,0,3,1,0,17~BOU
Cher Ndour~~ITA~MC~~2004-7-27~190~D~79~83~27~2029~4466,77,8,0,2,0,0,0,5,0,0,11
Mateo Pellegrino~Mateo Pellegrino Casalanguila~ARG~ATA~~2001-10-22~192~E~79~79~32~2031~3902,52,15,1,11,0,0,0,2,0,0,7
Wilfried Gnonto~Degnand Wilfried Gnonto~ITA~PD~PE~2003-11-5~172~D~79~81~29~2027~1035,32,1,0,0,0,0,0,2,1,0,3~LEE
Nicolò Fagioli~~ITA~MC~VOL~2001-2-12~178~D~79~79~44~2028~5358,88,5,0,0,1,0,0,6,1,0,12
Christ Inao Oulaï~Christ Ravynel Inao Oulaï~CMF~MC~~2006-4-6~173~D~78~86~42~2031~2505,32,2,0,0,0,0,0,4,0,2,11
Marco Brescianini~~ITA~MC~VOL~2000-1-20~188~E~76~76~4~2030~2427,68,8,0,0,0,0,0,3,1,0,5
João Mário~João Mário Neto Lopes~POR~LD~~2000-1-3~178~D~75~76~17~2027~4269,69,2,0,0,0,0,0,6,3,0,9~JUT
Marin Pongračić~~CRO~ZAG~~1997-9-11~190~D~74~75~5~2029~6005,78,1,0,0,0,0,0,1,0,0,24,1
Luca Ranieri~~ITA~ZAG~~1999-4-23~187~E~73~74~6~2029~7331,93,6,0,1,0,0,0,4,0,0,20,2,59
Fabiano Parisi~~ITA~LE~~2000-11-9~178~E~73~74~65~2029~3860,72,3,0,0,0,0,0,3,0,0,12
Viery~Viery Fernandes Santos Lopes~BRA~ZAG~~2005-1-2~187~E~72~75~33~2031~1217,16,1,0,1,0,0,0,0,0,0,4,1
Alieu Njie~Alieu Badara Njie~SUE~PE~~2005-5-14~185~D~68~74~25~2027~857,35,2,0,0,0,0,1,1,0,0,3~TOR
Oliver Christensen~~DIN~GOL~~1999-3-22~190~D~67~67~53~2028~2304,26,0,0,0,0,0,0,0,0,0,1
Federico Croci~~ITA~ATA~MEI,PD~2003-4-4~~~67~70~70~
Brando Mazzeo~~ITA~ATA~~2002-5-11~~~67~67~72~
Luca Lezzerini~~ITA~GOL~~1995-3-24~195~D~62~62~19~2028
Sulayman Jallow~~GAM~ATA~~2005-1-17~~~59~64~71~
Víctor Valdepeñas~Víctor Valdepeñas Talavera~ESP~ZAG~LE~2006-10-20~188~E~58~64~21~2031
Antonio Pirrò~~ITA~MEI~~2008-1-28~177~D~52~63~73~`);
T('FRO', 72, 'Massimiliano Alvini', `
Romano Schmid~Romano Christian Schmid~AUT~MEI~~2000-1-27~168~D~79~79~10~2030~6406,73,10,4,0,0,1,0,13,2,1,9
Tomáš Bobček~~SVK~ATA~~2001-9-8~187~D~75~75~89~2031~3716,46,27,4,3,0,0,0,8,0,0,7
Daniel Bîrligea~George Daniel Bîrligea~ROM~ATA~~2000-4-19~184~D~72~72~11~2027~4355,62,29,1,3,0,0,3,7,0,0,14,2~=FCSB
Giorgi Kvernadze~~GEO~PE~~2003-2-7~183~D~71~74~17~2028
Florian Grillitsch~~AUT~VOL~ZAG~1995-8-7~187~D~71~72~27~2027~3712,61,3,0,0,0,0,0,2,0,0,9
Patrizio Masini~~ITA~MC~VOL~2001-1-27~182~D~71~72~73~2027~3136,57,1,0,0,0,0,0,1,0,0,8~GEN
Ilario Monterisi~~ITA~ZAG~~2001-12-19~190~D~69~70~30~2027
Giorgio Cittadini~~ITA~ZAG~~2002-4-18~193~D~68~69~2~2027~~ATA
Kevin Akpoguma~Kevin John Ufuoma Akpoguma~NIG~ZAG~LE~1995-4-19~192~D~68~68~25~2028~3093,51,0,0,0,0,0,0,0,0,0,5,1,2
Aleksa Terzić~~SER~LE~~1999-8-17~184~E~68~70~71~2029~3352,52,1,0,0,0,0,0,7,5,0,2
Antonio Raimondo~~ITA~ATA~~2004-3-18~185~E~68~71~9~2027~~BOL
Anthony Oyono~Anthony Henri Zué Oyono Omva Torque~GAB~LD~~2001-4-12~176~D~67~67~20~2029
Alessio Zerbin~~ITA~PD~PE~1999-3-3~182~D~67~68~24~2029~3345,55,1,0,0,0,0,0,4,3,0,6
Luis Hasa~~ALB~MC~MEI~2004-1-6~172~D~66~71~70~2030
Enzo Tchato~Enzo Gianni Tchato Mbiayi~CAM~LD~ZAG~2002-11-23~182~D~66~67~90~2030~1901,27,0,0,0,0,0,0,0,0,0,3
Sebastiano Desplanches~~ITA~GOL~~2003-3-11~188~E~66~67~91~2027~~=Palermo FC
Francesco Gelli~~ITA~MEI~MC~1996-10-15~175~D~65~65~96~2027
Matteo Pisseri~~ITA~GOL~~1991-11-21~188~~62~62~12~
Giacomo Calò~~ITA~VOL~MC~1997-2-5~180~D~62~63~14~2029
Anouar El Azzouzi~~MAR~VOL~ZAG~2001-5-29~187~D~61~62~34~2029~3152,36,2,0,0,0,0,0,1,0,0,9
Gabriele Calvani~~ITA~ZAG~~2004-1-12~190~~60~65~3~2027~~GEN
Farès Ghedjemis~~AGL~PD~PE~2002-9-6~183~E~60~61~7~2030
Seydou Fini~~ITA~PD~~2006-6-2~178~E~60~67~40~2027~~GEN
Omar Fayed~Omar Fayed Abdelwahab El Rakhawy~EGI~ZAG~~2003-7-4~198~D~60~61~74~2030~1294,19,0,0,0,0,0,0,1,0,0,9
Gabriele Bracaglia~~ITA~ZAG~~2003-7-19~185~~60~63~79~2029
Ben Lhassine Kone~Benjamin Lhassine Kone~CMF~MC~VOL~2000-3-14~172~E~59~59~4~2029
Wisdom Amey~~ITA~ZAG~~2005-8-11~187~D~59~63~5~2027~~BOL
Matteo Cichella~~ITA~VOL~~2005-10-4~169~~57~62~16~
Lorenzo Palmisani~~ITA~GOL~~2004-6-12~197~D~54~57~22~2031`);
T('GEN', 78, 'Daniele De Rossi', `
Hamed Traorè~Hamed Junior Traorè~CMF~PE~~2000-2-16~184~D~79~79~25~2027~2882,43,12,0,1,0,0,1,4,0,0,6~=Olympique Marselha
Morten Frendrup~Morten Wetche Frendrup~DIN~VOL~LD~2001-4-7~175~D~79~79~32~2028~6603,76,4,0,0,0,0,0,0,0,0,10,0,12
Leo Østigård~Leo Skiri Østigård~NOR~ZAG~~1999-11-28~182~D~78~78~5~2030~4914,61,7,0,6,0,0,0,1,0,0,11,1
Alessandro Marcandalli~~ITA~ZAG~~2002-10-25~195~D~78~79~27~2029~3206,45,1,0,1,0,0,0,2,0,0,6
Johan Vásquez~Johan Felipe Vásquez Ibarra~MEX~ZAG~~1998-10-22~184~E~77~79~22~2028~6888,79,4,0,2,0,0,0,0,0,0,13,0,39
Lorenzo Colombo~~ITA~ATA~PE~2002-3-8~186~E~76~77~29~2029~5024,83,14,2,0,0,0,0,4,0,0,6,1
Vitinha~Vítor Manuel Carvalho Oliveira~POR~ATA~PE~2000-3-15~178~D~75~76~9~2028~3745,63,7,0,0,1,0,0,4,1,0,8
Djibril Sow~Mohameth Djibril Ibrahima Sow~SUI~MC~MEI~1997-2-6~184~D~75~76~97~2030~4542,69,7,0,2,0,0,0,5,0,0,11
Justin Bijlow~~HOL~GOL~~1998-1-22~188~D~74~75~1~2029~2151,25,0,0,0,0,0,0,0,0,0,1,0,2
Stephan El Shaarawy~Stephan Kareem El Shaarawy~ITA~PE~~1992-10-27~178~D~74~75~92~2027~2538,69,5,0,1,0,0,2,6,1,0,7,0,5
Mario Mitaj~~ALB~LE~~2003-8-6~180~E~73~74~2~2027~3528,43,2,0,0,0,0,0,6,2,1,9~=Al-Ittihad Club
Alex Amorim~Alexasando Amorim de Freitas Filho~BRA~MC~~2005-5-18~177~D~73~78~4~2030~2218,31,2,0,0,1,0,0,0,0,0,4
Mikael Egill Ellertsson~~ISL~MC~~2002-3-11~182~E~73~74~77~2029~5339,73,3,0,1,0,0,0,3,1,0,3,1
Júnior Messias~Walter Messias de Gualheiros Júnior~BRA~PD~PE~1991-5-13~174~E~71~72~10~2027~1685,40,5,2,0,0,0,0,2,0,0,2
Kingsley Ehizibue~Kingsley Osezele Ehizibue~HOL~LD~~1995-5-25~189~D~70~70~3~2027~4589,68,2,0,0,0,0,0,1,1,0,10
Cody Drameh~Cody Callum Pierre Drameh~ING~LD~~2001-12-8~175~D~70~70~16~
Ethan Meichtry~Franz-Ethan Meichtry~SUI~MC~VOL~2005-7-8~186~D~70~75~11~2030~1778,35,8,0,1,0,0,0,3,1,0,8
Stefano Sabelli~~ITA~LD~VOL~1993-1-13~176~D~70~70~20~2028~3185,53,0,0,0,0,0,0,2,1,0,4
Lorenzo Venturino~~ITA~PD~PE,MEI~2006-6-22~178~D~69~77~76~2029~466,21,2,0,0,0,0,0,1
Elias Havel~~AUT~ATA~PD~2003-4-16~182~D~68~69~17~2030~2663,39,16,3,0,0,0,0,4,0,0,5
Robinho Júnior~Robson de Souza Júnior~BRA~PD~~2007-12-17~178~D~68~76~21~2027~~SAN
Tommaso Baldanzi~~ITA~MEI~~2001-6-26~170~~67~68~8~2027
Sebastian Otoa~Sebastian Villaume Otoa~DIN~ZAG~~2004-5-13~198~D~67~71~34~2028~1864,28,0,0,0,0,0,0,1,0,0,2,1
Milutin Osmajić~~MNE~ATA~PE,PD~1999-7-25~186~D~67~68~18~2029~491,9,6,0,0,0,0,0,0,0,0,1
Marcelo Vaz~~GNB~LE~~1998-11-11~~~66~67~85~
Samuel Wiafe~~ITA~VOL~~2003-4-26~181~~63~66~71~
Franz Stolz~Franz Valentin Stolz~AUT~GOL~~2001-2-14~193~D~62~62~99~2027~1980,22,0,0,0,0,0,0,0,0,0,3
David Puczka~~AUT~PD~~2005-1-25~183~~57~63~31~
Lukas Klišys~~LTU~ZAG~~2007-1-4~~~54~64~14~2027
Daniele Sommariva~~ITA~GOL~~1997-7-18~185~D~53~54~39~`);
T('INM', 90, 'Cristian Chivu', `
Lautaro Martínez~Lautaro Javier Martínez~ARG~ATA~~1997-8-22~174~D~89~90~10~2029~7026,99,47,2,6,0,0,1,11,0,0,10,0,82
Alessandro Bastoni~~ITA~ZAG~~1999-4-13~190~E~87~88~95~2028~7289,96,4,0,2,0,0,0,12,6,1,19,1,2
Marcus Thuram~Marcus Lilian Thuram-Ulien~FRA~ATA~~1997-8-6~192~D~86~86~9~2028~6257,94,36,0,10,0,0,1,13,1,0,6
Nicolò Barella~~ITA~MC~VOL~1997-2-7~175~D~86~86~23~2029~7398,99,6,0,0,1,0,0,17,7,2,16,0,20
Yann Bisseck~Yann Aurel Ludger Bisseck~ALE~ZAG~~2000-11-29~196~D~86~86~31~2031~5630,81,6,0,3,0,0,0,6,0,0,8
Federico Dimarco~~ITA~LE~~1997-11-10~175~E~86~86~32~2028~6816,97,12,0,0,0,3,0,28,11,9,8,0,1
Petar Sučić~~CRO~MC~MEI~2003-10-25~183~D~84~87~8~2030~4835,84,12,0,1,0,0,0,9,1,0,9
Ange-Yoan Bonny~~CMF~ATA~PE~2003-10-25~189~D~84~86~14~2030~4438,88,13,2,2,0,0,0,11,1,0,3
Curtis Jones~Curtis Julian Jones~ING~MC~VOL~2001-1-30~185~D~84~84~21~2031~4886,90,6,0,0,0,0,1,8,0,0,6,1
Hakan Çalhanoğlu~~TUR~VOL~MC~1994-2-8~178~D~83~84~20~2027~5399,79,23,12,1,1,1,0,15,1,12,16,0,2
Djed Spence~Diop Tehuti Djed-Hotep Spence~ING~LE~LD~2000-8-9~185~D~83~83~99~2031~5201,78,1,0,0,0,0,0,2,0,0,8,1
Pio Esposito~Francesco Pio Esposito~ITA~ATA~~2005-6-28~191~D~83~90~94~2032~2405,51,11,0,3,0,0,0,7,0,0,3
Manuel Akanji~Manuel Obafemi Akanji~SUI~ZAG~~1995-7-19~186~D~82~82~25~2028~6988,87,2,0,2,0,0,0,1,0,0,9
Aleksandar Stanković~~SER~VOL~~2005-8-3~185~D~81~88~5~2031~6481,82,12,0,4,0,2,0,6,3,0,7
John Stones~~ING~ZAG~VOL~1994-5-28~188~D~81~82~6~2028~2186,37,3,0,2,0,0,0,2,0,0,3,0,5
Luis Henrique~Luis Henrique Tomaz de Lima~BRA~PD~LD~2001-12-14~181~D~81~81~11~2030~5006,78,8,0,1,0,0,0,9,1,0,1
Carlos Augusto~Carlos Augusto Zopolato Neves~BRA~LE~PE,ZAG~1999-1-7~184~E~81~82~30~2031~5209,95,5,0,2,0,0,0,7,4,0,11
Piotr Zieliński~Piotr Sebastian Zieliński~POL~MC~MEI~1994-5-20~180~D~80~82~7~2028~4631,87,9,3,0,0,0,0,7,0,0,3
Andy Diouf~Andy Alune Diouf~FRA~MC~~2003-5-17~187~E~80~81~17~2030~3322,65,5,0,0,0,0,0,2,0,0,3
Josep Martínez~Josep Martínez Riera~ESP~GOL~~1998-5-27~191~D~79~80~1~2029~1800,20
Benjamin Pavard~Benjamin Jacques Marcel Pavard~FRA~ZAG~LD~1996-3-28~186~D~79~80~28~2028~5316,73,2,0,2,0,0,0,3,0,0,15
Henrikh Mkhitaryan~~ARM~MC~MEI~1989-1-21~177~D~78~79~22~2027~5855,91,5,0,1,0,0,0,7,0,0,15
Ivan Provedel~~ITA~GOL~~1994-3-17~194~D~76~77~49~2029~5490,61,0,0,0,0,0,0,0,0,0,1
Raffaele Di Gennaro~~ITA~GOL~~1993-10-3~188~D~64~64~12~2027`);
T('JUT', 88, 'Luciano Spalletti', `
Kenan Yıldız~~TUR~PE~MEI,PD~2005-5-4~187~D~86~91~10~2030~7392,102,23,2,1,0,0,1,18,3,1,7,1,2
Nick Woltemade~~ALE~ATA~MEI~2002-2-14~198~D~86~86~27~2027~5234,87,29,3,4,0,0,1,7,0,0,5,1~NEW
Bremer~Gleison Bremer Silva Nascimento~BRA~ZAG~~1997-3-18~188~D~84~85~3~2029~3205,39,4,0,3,0,0,0,3,0,0,6,0,6
Khéphren Thuram~Khéphren Thuram-Ulien~FRA~MC~~2001-3-26~193~D~84~84~19~2029~6438,96,9,0,2,0,0,0,11,0,0,9
Guglielmo Vicario~~ITA~GOL~~1996-10-7~194~D~84~85~25~2027~6823,76,0,0,0,0,0,0,0,0,0,5,0,2~TOT
Francisco Conceição~Francisco Fernandes da Conceição~POR~PD~~2002-12-14~166~E~83~83~7~2030~5053,84,11,0,0,0,0,0,9,1,1,11,1
Pierre Kalulu~Pierre Kazeye Rommel Kalulu Kyatengwa~FRA~ZAG~~2000-6-5~182~D~83~84~15~2029~7883,92,3,0,1,0,0,0,7,3,1,7,2
Weston McKennie~Weston James Earl McKennie~EUA~MC~MEI~1998-8-28~180~D~83~84~22~2030~7578,100,14,0,5,0,0,1,10,3,0,11,0,6
Pape Matar Sarr~~SEN~MC~~2002-9-14~185~D~83~84~29~2027~4954,90,7,0,2,0,0,1,6,0,0,9~TOT
Manuel Locatelli~~ITA~VOL~~1998-1-8~185~D~82~83~5~2030~7618,98,5,3,0,0,0,0,4,0,0,21,0,76
Lloyd Kelly~Lloyd Casius Kelly~ING~ZAG~LE~1998-10-6~190~E~81~82~6~2029~5915,76,2,0,1,0,0,0,3,1,0,9,1
Jhon Lucumí~Jhon Janer Lucumí Bonilla~COL~ZAG~~1998-6-26~187~E~81~82~26~2030~7346,90,2,0,1,0,0,0,2,0,0,20,1
Nico González~Nicolás Iván González~ARG~PE~~1998-4-6~180~E~81~82~31~2030~4435,82,10,0,2,0,0,2,5,0,0,8,1
Kamil Grabara~Kamil Mieczysław Grabara~POL~GOL~~1999-1-8~195~D~80~81~1~2027~6006,67,0,0,0,0,0,0,0,0,0,3,0,3~=VfL Wolfsburg
Randal Kolo Muani~~FRA~ATA~~1998-12-5~187~D~80~81~9~2031~4313,77,18,2,5,0,0,0,8,0,0,5
Andrea Cambiaso~~ITA~LE~LD~2000-2-20~182~D~80~81~20~2029~6764,93,5,0,1,0,0,0,11,4,0,11,1,1
Douglas Luiz~Douglas Luiz Soares de Paulo~BRA~MC~~1998-5-9~175~D~80~80~12~2029~2480,62,1,0,0,0,0,0,2,0,1,8
Zeki Çelik~Mehmet Zeki Çelik~TUR~LD~LE,ZAG~1997-2-17~180~D~79~80~2~2029~6959,90,2,0,0,0,0,0,7,3,0,12,1,1
Teun Koopmeiners~~HOL~VOL~~1998-2-28~184~E~78~79~8~2029~5709,92,7,0,0,0,1,0,4,0,1,10,0,1
Federico Gatti~~ITA~ZAG~~1998-6-24~190~D~78~78~4~2030~4868,74,5,0,1,0,0,0,1,0,0,7,0,6
Jérémie Boga~~CMF~PE~MEI,PD~1997-1-3~172~D~77~77~13~2029~2850,61,9,0,1,0,0,2,4,1,0,1
Kerim Alajbegović~~BOS~PE~~2007-9-21~186~D~77~85~17~2031~2535,42,12,0,0,3,0,0,4,0,0,4
Jeff Ekhator~Jeff Osayuki Ekhator~ITA~ATA~~2006-11-11~188~D~77~84~18~2031~1807,57,5,0,0,0,0,0,1,0,0,4
Edon Zhegrova~Edon Lulzim Zhegrova~KOS~PD~~1999-3-31~181~E~76~77~11~2030~2056,48,8,0,1,0,0,0,2,1,0,4
Juan Cabal~Juan David Cabal Murillo~COL~LE~~2001-1-8~186~E~74~75~32~2029~1134,28,2,0,1,0,0,0,0,0,0,6,1
Neto~Norberto Murara Neto~BRA~GOL~~1989-7-19~191~D~73~75~33~2027
Daniele Rugani~~ITA~ZAG~LE~1994-7-29~190~D~71~72~24~2028~2106,41,1,0,1,0,0,0,0,0,0,3
Arkadiusz Milik~Arkadiusz Krystian Milik~POL~ATA~~1994-2-28~186~E~69~70~14~2027`);
T('LAZ', 82, 'Gennaro Gattuso', `
Kenneth Taylor~Kenneth Ina Dorothea Taylor~HOL~MC~VOL~2002-5-16~182~E~82~82~24~2030~6929,91,20,5,0,0,0,0,14,4,0,18,1,6
Nicolò Rovella~~ITA~VOL~~2001-12-4~179~D~81~82~6~2028~4033,56,0,0,0,0,0,0,5,0,1,19,2
Davide Frattesi~~ITA~MC~~1999-9-22~178~D~81~82~16~2027~3088,80,7,0,0,0,0,0,4,1,0,2~INM
Andrea Pinamonti~~ITA~ATA~~1999-5-19~188~D~79~79~9~2031~5545,74,20,1,4,0,0,0,4,0,0,6,1
Gustav Isaksen~Gustav Tang Isaksen~DIN~PD~~2001-4-19~178~E~79~80~11~2028~4721,83,11,0,0,0,0,2,6,1,0,7
Oliver Provstgaard~Oliver Provstgaard Nielsen~DIN~ZAG~~2003-6-4~194~E~79~80~25~2031~2966,44,0,0,0,0,0,0,0,0,0,6,0,14
Danilho Doekhi~Danilho Raimundo Doekhi~HOL~ZAG~~1998-6-30~190~D~78~78~5~2029~6570,73,8,0,3,0,0,0,1,0,0,9,0,2
Albert Guðmundsson~~ISL~ATA~MEI~1997-6-15~177~D~78~79~80~2027~4515,79,18,8,0,0,0,1,8,2,1,8,1~FIO
Diogo Leite~Diogo Filipe Monteiro Pinto Leite~POR~ZAG~~1999-1-23~190~E~77~78~2~2028~4787,56,1,0,1,0,0,0,2,0,0,7
Mattia Zaccagni~~ITA~PE~MEI~1995-6-16~176~D~77~77~10~2029~5764,75,14,3,2,0,0,0,10,1,4,21,1,70
Nuno Tavares~Nuno Albertino Varela Tavares~POR~LE~~2000-1-26~183~E~77~77~17~2029~3710,57,0,0,0,0,0,0,10,4,2,9,1
Christos Mandas~~GRE~GOL~~2001-9-17~189~D~77~77~35~2029~1890,21
Josip Šutalo~~CRO~ZAG~~2000-2-28~185~D~77~79~37~2027~6404,79,3,0,2,0,0,0,0,0,0,5~=AFC Ajax
Edoardo Motta~~ITA~GOL~~2005-1-13~194~D~75~79~40~2030~1080,12,0,0,0,0,0,0,0,0,0,1
Tijjani Noslin~~HOL~PD~~1999-7-7~183~D~75~76~14~2029~2480,71,11,0,3,0,0,0,5,0,0,7,2
Danilo Cataldi~~ITA~VOL~MC~1994-8-6~180~D~74~75~32~2027~4255,63,6,2,0,0,1,0,3,0,0,8,0,7
Adam Marušić~~MNE~LD~~1992-10-17~185~D~74~75~77~2028~6366,84,5,0,3,0,0,0,3,0,0,3,1,6
Matteo Cancellieri~~ITA~PD~~2002-2-12~184~E~74~75~22~2027~3202,60,7,0,0,0,0,0,2,1,0,9,1
Fisayo Dele-Bashiru~Oluwafisayo Faruq Dele-Bashiru~NIG~MC~~2001-2-6~176~D~73~74~7~2028~3061,62,7,0,0,0,0,0,5,1
Reda Belahyane~~MAR~VOL~~2004-6-1~169~D~73~77~21~2029~2373,41,0,0,0,0,0,0,4,0,0,6,3
Luca Pellegrini~~ITA~LE~~1999-3-7~178~E~72~73~3~2027~3138,55,1,0,0,0,0,0,5,2,2,17
Manuel Lazzari~~ITA~LD~PD~1993-11-29~174~D~72~72~29~2027~2829,57,0,0,0,0,0,0,1,0,0,7
Adrian Przyborek~~POL~MEI~ATA~2007-1-1~184~D~71~77~28~2030~2386,44,3,0,0,2,0,0,3,0,0,4
Alfonso Pedraza~Alfonso Pedraza Sag~ESP~LE~PE~1996-4-9~184~E~70~71~23~2029~2456,47,1,0,0,0,0,0,6,2,0,10,0,3
Ricardo Bordon~~BRA~ZAG~~2002-5-22~~~70~70~33~
Romano Floriani Mussolini~Romano Benito Floriani Mussolini~ITA~LD~PD~2003-1-27~188~D~68~70~15~2031~1269,30,0,0,0,0,0,0,2,1,0,3
Valerio Farcomeni~~ITA~MC~~2006-1-18~176~D~62~71~71~2030
Filipe Bordon~~BRA~ZAG~~2005-6-24~192~D~60~66~76~2028
Bruno Galassi~~ESP~VOL~~2007-2-7~184~~59~68~8~2029
Alessio Furlanetto~~ITA~GOL~~2002-2-7~191~D~58~60~55~2028`);
T('LEC', 74, 'Eusebio Di Francesco', `
Tiago Gabriel~Tiago Gabriel Coelho Oliveira~POR~ZAG~~2004-12-26~194~D~78~81~44~2030~4475,52,3,0,2,0,0,0,0,0,0,9
Wladimiro Falcone~~ITA~GOL~~1995-4-12~195~D~75~77~30~2029~7020,78,0,0,0,0,0,0,0,0,0,4,0,40
Ivan Ilić~~SER~MC~VOL~2001-3-17~186~E~74~75~20~2027~1414,28,1,0,0,0,0,0,0,0,0,6~TOR
Jamil Siebert~~ALE~ZAG~~2002-4-2~193~D~72~72~5~2028~1808,23,1,0,1,0,0,0,0,0,0,3,1
Medon Berisha~~ALB~MC~~2003-10-21~186~D~72~75~10~2028~1704,32,2,0,0,0,1,0,4,0,2,5,0,1
Willem Geubbels~Willem Davnis Louis Didier Geubbels~FRA~ATA~PE~2001-8-16~187~D~72~73~69~2030~3389,57,22,5,2,0,0,4,2,0,0,2,1
Santiago Pierotti~Santiago Daniel Pierotti~ARG~PD~ATA~2001-4-3~188~D~71~71~50~2027~4741,77,5,0,2,0,0,0,4,0,0,9,1
Kialonda Gaspar~Esmevânio Kialonda Gaspar~ANG~ZAG~~1997-9-27~193~D~70~71~4~2027~4431,53,1,0,0,0,0,0,1,0,0,9,1
Nikola Štulić~~SER~ATA~~2001-9-8~188~D~70~70~9~2029~3553,57,15,1,1,0,0,0,0,0,0,5,1
Antonino Gallo~~ITA~LE~~2000-1-5~183~E~70~71~25~2029~5931,72,0,0,0,0,0,0,7,2,3,6,1
Joël Monteiro~Joël Almada Monteiro~SUI~PE~ATA~1999-8-5~191~D~70~70~99~2029~4774,71,16,0,0,0,0,1,7,1,0,10,1
Omri Gandelman~~ISR~MEI~~2000-5-16~188~E~69~69~16~2029~4507,71,19,0,8,0,0,0,6,0,0,4
Lassana Coulibaly~~MLI~MC~~1996-4-10~183~D~69~70~29~2027~5738,77,4,0,2,0,0,0,1,0,0,7
Danilo Veiga~Danilo Filipe de Melo Veiga~POR~LD~~2002-9-25~183~D~68~70~17~2029~4790,66,0,0,0,0,0,0,3,1,0,13,1
Oumar Ngom~~MTN~VOL~~2004-3-9~184~D~68~72~79~2029~1674,26,0,0,0,0,0,0,1,0,0,5,1
Mohamed Kaba~~GUI~MC~VOL~2001-10-27~185~D~68~69~77~2027~2043,44,1,0,0,0,0,0,2,0,0,5
Gaby Jean~~FRA~ZAG~~2000-2-19~191~E~65~67~18~2027~1669,27,0,0,0,0,0,0,0,0,0,1
Konan N'Dri~Konan Ignace Jocelyn N'Dri~NIG~PD~ATA~2000-8-27~174~E~65~66~11~2027
Youssef Maleh~~MAR~MC~VOL~1998-8-22~177~E~65~66~14~2027~3197,47,2,0,0,1,0,0,1,0,0,8,2
Hjalte Lærke~~DIN~MC~~2001-6-27~~~65~65~34~
Corrie Ndaba~Corrie Richard Ndaba~IRL~LE~ZAG~1999-12-25~188~E~62~63~3~2028~3386,48,1,0,0,0,0,0,0,0,0,5
Sadik Fofana~~TOG~VOL~ZAG~2003-5-16~192~D~62~63~8~2029~2043,31,0,0,0,0,0,0,0,0,0,6,1
Amar Fatah~Amar Abdirahman Ahmed Fatah~SUE~PE~~2004-2-19~180~D~61~65~7~2029~2785,56,10,3,0,0,0,2,3,1,1,8,1
Olaf Gorter~Olaf Gooitzen Paul Gorter~HOL~VOL~MC~2005-1-31~181~D~61~67~28~2029
Marlon Ubani~~ALE~ZAG~~2004-3-21~~~61~65~36~
Paco Esteban~Francisco Esteban Sánchez~ESP~ATA~~2006-5-2~185~~59~67~22~2030
Plamen Penev~~BUL~GOL~~2008-4-22~193~E~58~70~33~2030
Niko Kovač~~BOS~VOL~~2005-4-8~185~D~58~63~80~2029
Marco Bleve~~ITA~GOL~~1995-10-18~184~D~57~57~1~2028
Ali Dembélé~Ali Bina Dembélé~FRA~LD~~2004-1-5~189~D~55~60~2~2027~503,21,1,0,0,0,0,0,0,0,0,2,1~TOR`);
T('MIL', 87, 'Ruben Amorim', `
Mike Maignan~Mike Peterson Maignan~FRA~GOL~~1995-7-3~191~D~85~86~16~2031~8622,97,0,0,0,0,0,0,0,0,0,6,0,74
Christian Pulisic~Christian Mate Pulisic~EUA~PD~MEI~1998-9-18~178~D~84~85~11~2031~5622,87,27,4,0,0,0,1,17,1,4,4,0,1
Strahinja Pavlović~~SER~ZAG~~2001-5-24~194~E~84~85~31~2031~5986,73,7,0,3,1,0,0,2,0,0,9,1
Gonçalo Ramos~Gonçalo Matias Ramos~POR~ATA~~2001-6-20~185~D~83~83~9~2031~2969,83,24,3,4,0,0,0,5,0,0,4,1
Omari Hutchinson~Omari Elijah Giraud-Hutchinson~ING~MEI~~2003-10-30~174~E~83~85~20~2027~5023,73,4,0,0,0,0,0,9,4,0,8~NFO
Mario Gila~Mario Gila Fuentes~ESP~ZAG~LD~2000-8-29~185~D~83~84~34~2031~6069,77,2,0,1,0,0,0,0,0,0,15,1
Adrien Rabiot~Adrien Thibault Marie Rabiot~FRA~MC~MEI~1995-4-3~191~E~82~84~12~2028~5573,64,15,0,3,0,0,0,9,0,0,12,1,1
Ardon Jashari~~SUI~VOL~MC~2002-7-30~181~E~82~82~30~2030~3715,54,2,0,0,0,0,0,5,0,1,4
Koni De Winter~~BEL~ZAG~~2002-6-12~191~D~81~81~5~2030~4269,55,4,0,4,0,0,0,1,0,0,9
Diego Moreira~Diego Manuel Jadon da Silva Moreira~BEL~PE~~2004-8-6~179~E~81~83~22~2031~5224,70,6,0,0,0,0,0,16,6,0,13,1
Fikayo Tomori~Oluwafikayomi Oluwadamilola Tomori~ING~ZAG~LD~1997-12-19~185~D~80~81~23~2027~5594,72,0,0,0,0,0,0,5,2,0,16,2,1
Samuel Chukwueze~Samuel Chimerenka Chukwueze~NIG~PD~LD~1999-5-22~172~E~80~80~21~2028~2747,67,8,0,1,0,0,0,9,1,1,3
Alexis Saelemaekers~Alexis Jesse M. Saelemaekers~BEL~PD~LD~1999-6-27~180~D~80~81~56~2031~5040,73,11,0,1,0,0,0,9,6,0,12
Luka Modrić~~CRO~MC~~1985-9-9~172~D~79~80~14~2027~5996,102,6,0,0,0,0,0,13,1,4,15,0,29
Davide Bartesaghi~~ITA~LE~~2005-12-29~193~E~79~83~33~2030~2708,40,2,0,0,0,0,0,1,0,0,3,1
Matteo Gabbia~~ITA~ZAG~~1999-10-21~190~D~79~80~46~2029~5426,67,2,0,2,0,0,0,0,0,0,9,0,1
Yunus Musah~~EUA~MC~~2002-11-29~178~D~78~79~80~2028~3246,70,2,0,0,0,0,0,3,1,0,11,1
Pervis Estupiñán~Pervis Josué Estupiñán Tenorio~EQU~LE~~1998-1-21~175~E~77~79~2~2030~4073,58,2,0,0,0,1,0,2,2,0,12,1
Ruben Loftus-Cheek~Ruben Ira Loftus-Cheek~ING~MC~~1996-1-23~191~D~77~78~8~2027~2838,60,3,0,2,0,0,0,2,1,0,5
Léo Paul Bouyer~~FRA~GOL~~1998-11-14~~~76~77~41~
Pietro Terracciano~~ITA~GOL~~1990-3-8~193~D~73~74~1~2027~1024,12
Filippo Terracciano~~ITA~VOL~~2003-4-17~186~~73~76~42~
Francesco Camarda~~ITA~ATA~~2008-3-10~189~D~73~85~73~2031~1022,37,1,0,1,0,0,0,1,0,0,2
Alphadjo Cisse~~ITA~MEI~PE~2006-10-22~178~D~71~79~70~2030
Sankhoun Diawara~Sankhoun Bocoum Diawara~FRA~ZAG~LE~2006-1-13~188~~68~76~13~2031
Silvano Vos~Silvano Cliff Robbie Vos~HOL~VOL~~2005-3-16~189~D~66~70~55~2029
Lorenzo Ossola~~ITA~MEI~~2007-2-12~~~64~74~40~
Nirash Perera~Nirash Raffaello Perera~ITA~ZAG~~2007-1-2~~~63~70~47~
El Hadji Malick Cissé~~SEN~ZAG~~2008-1-4~185~~63~73~48~
Emanuele Borsani~~ITA~PE~~2008-1-8~178~D~62~75~45~`);
T('MON', 74, 'Ivan Jurić', `
Jan Ziółkowski~~POL~ZAG~~2005-6-5~194~D~76~79~4~2027~3043,56,2,0,2,0,0,0,3,0,0,18,1~ROM
Cyril Ngonge~~BEL~PD~PE~2000-5-26~177~E~74~76~16~2027~1921,53,3,0,0,0,0,0,4,1,2,9~NAP
Exequiel Zeballos~Oscar Exequiel Zeballos~ARG~PD~PE~2002-4-24~170~D~74~75~22~2030~758,17,1,0,0,0,0,0,4,0,0,1
Patrick Cutrone~~ITA~ATA~MEI~1998-1-3~183~D~73~73~10~2029~3071,51,9,0,1,0,0,0,4,1,0,1,0,19
Ebenezer Akinsanmiro~Ebenezer Ajodun Akinsanmiro~NIG~MC~VOL~2004-11-25~184~D~73~75~14~2027~1635,27,0,0,0,0,0,0,1,0,0,2~INM
Andrea Colpani~~ITA~MEI~MC,PD~1999-5-11~184~E~73~74~28~2028~1715,32,2,0,0,0,0,0,2,0,0,1
Matteo Pessina~~ITA~MC~VOL~1997-4-21~187~E~73~73~32~2027~1078,14,1,0,1,0,0,0,0,0,0,2,0,13
Dany Mota~Dany Mota Carvalho~POR~ATA~PD~1998-5-2~180~D~72~73~47~2027~2335,34,5,0,1,0,0,0,2,0,0,3
Idrissa Touré~~ALE~PD~LD~1998-4-29~188~D~72~73~27~2028~2567,36,1,0,1,0,0,0,0,0,0,4,1
Michael Folorunsho~Michael Ijemuan Folorunsho~ITA~MC~VOL~1998-2-7~190~D~72~73~90~2027~3068,54,2,0,1,1,0,0,1,0,0,11~NAP
Jay Robinson~Jay Steven Robinson~ING~PE~MEI~2007-3-15~176~D~71~80~46~2027~~=FC Southampton
Noel Törnqvist~Noel Max Joachim Törnqvist~SUE~GOL~~2002-2-1~197~E~69~70~1~2027~1350,15~COM
Saba Goglichidze~~GEO~ZAG~~2004-6-25~193~D~69~73~2~2027~3098,45,0,0,0,0,0,0,1,1,0,6,1~UDI
Samuele Birindelli~~ITA~LD~~1999-7-19~175~D~68~69~19~2028~1724,24,3,0,0,0,0,1,0,0,0,2
Andrea Carboni~~ITA~ZAG~~2001-2-4~185~E~68~69~44~2029~2268,28,0,0,0,0,0,0,1,1,0,5
Gustavo Varela~Gustavo Miguel Pereira Sousa Varela~POR~ATA~~2005-1-30~184~D~68~73~9~2030~1521,32,6,0,1,0,0,1,3,1,0,3
Ricardo Mangas~Ricardo Luís Chaby Mangas~POR~LE~~1998-3-19~179~E~67~67~7~2027~2586,47,9,0,1,0,0,0,3,1,0,7~SPT
Omari Forson~Omari Nathan Forson~ING~PD~PE,MEI~2004-7-20~179~E~66~71~11~2028
Patrick Ciurria~~ITA~PD~MEI~1995-2-9~178~D~66~67~26~2028~1268,23,1,0,0,0,0,0,1,0,0,1,0,8
Lorenzo Lucchesi~~ITA~ZAG~~2003-5-9~190~E~65~67~3~2030
Keita Baldé~Keita Baldé Diao~SEN~PE~ATA,PD~1995-3-8~178~D~65~65~17~2027~1077,22,3,0,0,0,0,0,0,0,0,6,1
Eddy Kouadio~Eddy Nda Konan Kouadio~ITA~ZAG~~2006-5-7~191~D~65~72~60~2027
Demba Thiam~Demba Thiam Ngagne~SEN~GOL~~1998-3-9~202~~64~64~20~
Yvan Maye~Yvan Ezekiel Kouadio Maye~FRA~ZAG~~2006-3-21~190~E~62~72~5~2027~~INM
Valentin Antov~Valentin Ivaylov Antov~BUL~ZAG~VOL~2000-11-9~187~D~62~62~6~2027
Adam Bakoune~~MAR~LD~~2006-2-6~192~~58~66~24~2027
Kevin Martins~Kevin Maussi Martins~ITA~PD~~2005-1-31~180~D~58~64~70~2028
Aljaž Strajnar~~SVN~GOL~~2007-8-16~~~57~67~43~2029
Leonardo Colombo~~ITA~VOL~~2005-6-4~179~D~56~61~21~2029
Mathis Mout~~ITA~VOL~~2007-8-6~~~54~63~80~`);
T('ROM', 87, 'Gian Piero Gasperini', `
Manu Koné~Kouadio Emmanuel Boris Koné~FRA~MC~~2001-5-17~185~D~86~86~17~2029~6383,85,4,0,1,0,0,0,6,0,0,12
Mile Svilar~~SER~GOL~~1999-8-27~189~D~86~86~99~2030~8910,99,0,0,0,0,0,0,0,0,0,2
Donyell Malen~~HOL~ATA~PE~1999-1-19~176~D~85~86~14~2030~4299,90,32,5,1,0,0,2,6,4,0,4
Evan Ndicka~Obite Evan Ndicka~CMF~ZAG~~1999-8-20~192~E~84~85~5~2028~8398,97,6,0,3,0,0,0,2,0,0,9,0,1
Matías Soulé~Matías Soulé Malvano~ARG~PD~MEI,ATA~2003-4-15~182~E~84~85~18~2029~4999,81,12,0,1,0,1,0,12,4,2,5
Wesley~Wesley Vinícius França Lima~BRA~LD~LE~2003-9-6~178~D~84~85~43~2030~4213,52,6,0,0,0,0,0,3,2,0,12,2
Konstantinos Koulierakis~~GRE~ZAG~~2003-11-28~188~E~82~82~3~2031~5819,69,7,0,6,1,0,0,4,0,0,10
Santiago Castro~Santiago Tomás Castro~ARG~ATA~~2004-9-18~182~D~82~87~9~2031~6265,97,21,0,4,0,0,0,10,0,0,14
Niccolò Pisilli~~ITA~MC~~2004-9-23~181~D~82~85~61~2029~3789,75,7,0,2,0,0,0,5,0,2,12
Gianluca Mancini~~ITA~ZAG~~1996-4-17~190~D~80~81~23~2029~7621,91,8,0,7,0,0,0,4,2,0,20,1,24
Leonardo Balerdi~Leonardo Julián Balerdi Rosa~ARG~ZAG~~1999-1-26~188~D~80~80~26~2027~4858,60,0,0,0,0,0,0,1,0,0,15,1,44~=Olympique Marselha
Rodrigo Mora~Rodrigo Mora de Carvalho~POR~MEI~PD~2007-5-5~168~D~80~88~86~2031~3565,71,15,0,0,0,0,1,6,2,0,7
Daniele Ghilardi~~ITA~ZAG~~2003-1-6~189~D~80~80~87~2030~3564,52,0,0,0,0,0,0,0,0,0,10,1
Nahuel Molina~Nahuel Molina Lucero~ARG~LD~~1998-4-6~175~D~79~80~20~2030~5032,97,3,0,0,0,0,0,7,3,0,8
Bryan Cristante~~ITA~VOL~~1995-3-3~186~D~77~78~4~2028~6251,84,6,0,4,0,0,0,5,0,0,17,1,39
Marten de Roon~Marten Elco de Roon~HOL~VOL~~1991-3-29~186~D~77~78~15~2028~8210,100,6,0,0,0,0,0,9,2,1,18,1,88
Lorenzo Pellegrini~~ITA~MEI~~1996-6-19~186~D~77~77~7~2027~4086,67,10,3,0,0,0,0,7,3,2,7,0,28
Paulo Dybala~Paulo Bruno Exequiel Dybala~ARG~ATA~MEI~1993-11-15~177~E~77~78~21~2027~3718,63,11,4,0,0,0,0,12,1,3,4
Mario Hermoso~Mario Hermoso Canseco~ESP~ZAG~~1995-6-18~184~E~77~78~22~2027~3619,55,5,0,1,0,0,0,2,1,0,13,1
Levente Kilvinger~~HUN~GOL~~1998-11-22~~~75~76~12~
Devyne Rensch~Devyne Fabian Jairo Rensch~HOL~LD~LE~2003-1-18~181~D~75~76~2~2029~4453,76,2,0,0,0,0,0,6,1,0,5
Lorenzo Paratici~~ITA~PE~~1998-10-4~~~74~74~72~2027
Valerio Maccaroni~~ITA~MC~~2001-7-4~~~72~73~64~
Mandjou Camara~~GUI~ATA~~2002-5-16~~~71~72~78~
Devis Vásquez~Devis Estiven Vásquez Llach~COL~GOL~~1998-5-12~195~D~68~69~32~2027~3150,35,0,0,0,0,0,0,0,0,0,2
Emanuele Lulli~~ITA~LD~~2007-8-17~184~D~60~70~77~2031
Alessandro Di Nunzio~~ITA~MC~~2007-4-21~184~~60~69~63~
Antonio Arena~~ITA~ATA~~2009-2-10~188~E~54~66~68~2028`);
T('NAP', 87, 'Massimiliano Allegri', `
Rasmus Højlund~Rasmus Winther Højlund~DIN~ATA~~2003-2-4~191~E~87~88~19~2031~6875,94,26,1,3,0,0,2,9,0,0,4
Scott McTominay~Scott Francis McTominay~ESC~MC~~1996-12-8~193~D~86~87~8~2028~6992,86,27,0,9,0,0,1,8,0,0,5
Alessandro Buongiorno~~ITA~ZAG~~1999-6-6~190~E~83~83~4~2029~5165,65,1,0,1,0,0,0,1,1,0,5
Vanja Milinković-Savić~~SER~GOL~~1997-2-20~202~D~83~83~32~2029~6930,77,0,0,0,0,0,0,1,0,0,3
David Neres~David Neres Campos~BRA~PD~~1997-3-3~175~E~82~82~7~2028~2813,55,9,0,0,0,0,0,11,2,4,6
Kevin De Bruyne~~BEL~MEI~~1991-6-28~181~D~82~83~11~2027~3997,64,12,3,0,0,2,2,12,2,1,4,0,23
Alisson Santos~Alisson de Almeida Santos~BRA~PE~~2002-9-27~177~D~82~83~27~2031~1344,43,7,0,0,0,0,2,3,0,0,1
Sam Beukema~~HOL~ZAG~~1998-11-17~188~D~81~81~31~2030~6233,79,2,0,1,0,0,0,2,0,0,6,0,2
Frank Anguissa~André-Frank Zambo Anguissa~CAM~MC~~1995-11-16~184~D~81~82~99~2027~4578,59,10,0,5,0,0,0,5,1,0,7
Noa Lang~Noa Noëll Lang~HOL~PE~~1999-6-17~170~D~81~81~70~2030~4698,90,17,1,1,0,0,1,17,2,3,10
Billy Gilmour~Billy Clifford Gilmour~ESC~VOL~~2001-6-11~170~D~80~81~6~2029~2340,50,1,0,0,0,0,0,1,0,0,1
Amir Rrahmani~Amir Kadri Rrahmani~KOS~ZAG~~1994-2-24~192~D~80~80~13~2027~5837,66,3,0,3,0,0,0,4,0,0,7
Lorenzo Lucca~~ITA~ATA~~2000-9-10~201~D~80~81~20~2031~3501,68,17,2,7,0,0,0,2,0,0,12,1
Giovanni Di Lorenzo~~ITA~LD~~1993-8-4~183~D~80~81~22~2030~6457,74,5,0,0,0,0,0,3,1,0,8,1,73
Stanislav Lobotka~~SVK~VOL~~1994-11-25~168~D~80~81~68~2027~6014,76,1,0,0,0,0,0,3,0,1,6,0,5
Benoît Badiashile~Benoît Ntambue Badiashile Mukinayi Baya~FRA~ZAG~~2001-3-26~194~E~79~80~5~2027~2631,36,0,0,0,0,0,0,0,0,0,8~CHE
Mathías Olivera~Mathías Olivera Miramontes~URU~LE~ZAG~1997-10-31~184~E~79~80~17~2030~4715,72,1,0,0,0,0,0,4,0,0,8
Antonio Vergara~~ITA~MEI~PE~2003-1-16~182~E~79~81~26~2031~1017,20,3,0,0,0,0,0,3,1,0,4
Alex Meret~~ITA~GOL~~1997-3-22~190~E~78~79~1~2027~4166,47,0,0,0,0,0,0,1,0,0,1
Claudio Pugliese~~ITA~GOL~~1998-10-26~~~78~78~12~
Mykyta Melnyk~~UCR~LE~~1999-10-21~~~78~78~39~
Rafa Marín~Rafael Marín Zamora~ESP~ZAG~~2002-5-19~191~D~77~79~16~2029~2953,37,1,0,1,0,0,0,1,0,0,7
Matteo Politano~~ITA~PD~LD~1993-8-3~171~E~77~78~21~2028~5770,83,5,0,0,0,0,0,10,5,2,9,0,12
Giovane~Giovane Santana do Nascimento~BRA~ATA~PD~2003-11-24~184~E~77~78~23~2031~2023,36,3,0,0,0,0,0,6,1,1,2
Leonardo Spinazzola~~ITA~LE~~1993-3-25~186~D~75~76~37~2028~4371,72,4,0,0,0,0,0,6,1,0,4
Claudio Lieto~~ITA~ZAG~~2003-4-28~~~75~78~40~
Luca Marianucci~~ITA~ZAG~~2004-7-23~194~D~73~77~35~2032~2287,37,0,0,0,0,0,0,3,1,0,4,1
Milton Pereyra~~ARG~ATA~~2004-2-5~~~70~74~36~
Andrea Chiummariello~~ITA~VOL~~2005-1-21~~~67~72~38~
Francisco Baridó~Francisco Martín Baridó~ARG~VOL~~2007-12-31~175~~63~72~18~`);
T('PAR', 77, 'Alberto Gilardino', `
Mandela Keita~Lamine Mandela Keita~BEL~VOL~~2002-5-10~180~D~80~82~16~2029~5235,75,1,0,0,0,0,0,3,0,0,7,1
Adrián Bernabé~Adrián Bernabé García~ESP~MC~MEI~2001-5-26~170~E~79~80~10~2027~4026,55,4,0,0,0,0,0,2,0,1,2
El Bilal Touré~~MLI~PE~ATA~2001-10-3~184~D~78~78~19~2027~2234,43,8,0,1,0,0,1,5,0,0,4,1~ATA
Diego Carlos~Diego Carlos Santos Silva~BRA~ZAG~~1993-3-15~186~D~77~79~34~2027~3803,51,1,0,0,0,0,0,1,0,0,14~=Fenerbahce
Mariano Troilo~Mariano Emir Troilo~ARG~ZAG~~2003-6-21~194~D~76~77~37~2030
Giovanni Fabbian~~ITA~MEI~~2003-1-14~190~D~76~78~80~2027~3690,84,6,0,3,0,0,0,2,1,0,7~FIO
Matija Frigan~~CRO~ATA~PE~2003-2-11~185~E~74~77~20~2030~2037,33,10,0,2,0,0,0,1,0,0,7
Sascha Britschgi~~SUI~LD~~2006-8-27~182~D~74~81~27~2030~2523,34,1,0,0,0,0,0,2,1,0,6,1
Abdoulaye Ndiaye~Abdoulaye Niakhaté Ndiaye~SEN~ZAG~~2002-4-10~195~E~73~74~3~2029~2757,36,1,0,0,0,0,0,0,0,0,9,2
Vincent Sierro~Vincent Olivier Sierro~SUI~MC~~1995-10-8~185~D~73~74~4~2027~4466,55,5,2,0,0,0,0,1,0,0,8,1,27
Enrico Delprato~Enrico Del Prato~ITA~LD~ZAG,VOL~1999-11-10~186~D~73~75~15~2029~6150,73,6,0,2,0,0,2,0,0,0,13,0,69
Hans Nicolussi Caviglia~~ITA~VOL~~2000-6-18~180~D~73~75~41~2030~4710,66,4,0,0,0,2,0,7,1,3,10,1,1
Christian Ordóñez~Christian Nahuel Ordóñez~ARG~MC~VOL~2004-7-24~177~D~73~75~32~2030~1829,37,1,0,0,0,0,0,0,0,0,6,1
David Romero~José David Romero~ARG~ATA~PE~2003-3-25~179~D~72~75~9~2031~798,12,8,0,0,0,0,2,2,0,0,1
Nesta Elphege~~FRA~ATA~PE~2001-1-9~196~E~71~72~23~2030
Emanuele Valeri~~ITA~LE~ZAG~1998-12-7~180~E~69~70~14~2028~5681,71,2,1,0,0,0,0,10,4,3,3
Benjamin Cremaschi~~EUA~MC~~2005-3-2~180~D~69~75~8~2031~1096,25,1,0,1,0,0,0,2,0,0,7
Lautaro Valenti~Lautaro Rodrigo Valenti~ARG~ZAG~~1999-1-14~188~E~67~68~5~2027~3899,48,1,0,1,0,0,0,0,0,0,12,1
Edoardo Corvi~~ITA~GOL~~2001-3-23~187~D~67~67~40~2029~1530,17,0,0,0,0,0,0,0,0,0,1
Pontus Almqvist~Pontus Skule Erik Almqvist~SUE~PD~~1999-7-10~183~E~66~67~11~2027~1635,43,1,0,0,0,0,0,2,1,0,5
Franco Carboni~Franco Ezequiel Carboni~ARG~LE~PE~2003-4-4~190~E~62~63~29~2030~484,17,0,0,0,0,0,0,0,0,0,3
Giovanni Daffara~~ITA~GOL~~2004-12-5~194~D~61~64~30~2031
Simone Ghidotti~~ITA~GOL~~2000-3-19~193~D~58~59~22~
Abdou-Salam Konate~~SEN~MC~~2006-11-25~189~D~54~61~47~2029
Ousmane Diallo~Ousmane Diallo Thiao~ESP~PD~~2007-6-12~~~53~62~7~2031
Dominik Drobnič~~SVN~ZAG~~2007-4-5~195~E~53~63~72~2030
Simone Lontani~~ITA~MEI~ATA,PD~2008-1-17~181~~48~59~76~
Thomás de Martis~Thomás de Martis de la Rosa~ARG~ATA~PE~2008-6-26~181~D~45~58~25~2027~~LAN`);
T('SAS', 79, 'Roberto D\'Aversa', `
Ismaël Koné~Ismaël Kenneth Jordan Koné~CAN~MC~VOL~2002-6-16~188~D~82~82~90~2030~3999,62,9,0,0,0,0,0,1,0,0,7,1
Armand Laurienté~~FRA~PE~ATA,PD~1998-12-4~171~D~80~80~45~2029~2765,40,8,0,0,0,1,0,9,0,3,4
Sebastiano Esposito~~ITA~ATA~MEI~2002-7-2~183~D~79~79~94~2027~5477,80,18,2,4,0,0,0,7,1,1,9~CAG
Domenico Berardi~~ITA~PD~~1994-8-1~183~E~78~79~10~2029~2061,27,8,3,0,0,0,1,5,0,0,2,1,21
Jay Idzes~Jay Noah Idzes~IDN~ZAG~~2000-6-2~190~D~78~79~21~2029~6282,71,2,0,2,0,0,0,0,0,0,8,0,15
Kristian Thorstvedt~~NOR~MC~VOL~1999-3-13~189~E~77~78~42~2027~2638,37,4,0,1,0,0,0,4,0,0,9
Arijanet Muric~Arijanet Anan Muric~KOS~GOL~~1998-11-7~198~D~77~77~49~~4581,51,0,0,0,0,0,0,0,0,0,5
Cristian Volpato~~AUS~MEI~PE~2003-11-15~187~E~76~79~7~2031~1436,31,2,0,0,0,0,0,4,1,0,5
Benja Domínguez~~ARG~PE~~2003-9-19~172~D~76~79~25~2027~2119,48,4,0,0,0,0,0,6,0,0,1~BOL
Kieron Bowie~Kieron Thomas Bowie~ESC~ATA~PE~2002-9-21~187~E~74~76~9~2027~3947,59,18,1,1,0,0,3,5,0,0,4~=Hellas Verona
Nemanja Matić~~SER~VOL~~1988-8-1~194~E~74~74~18~2027~5124,71,1,0,0,0,0,0,2,0,0,8,1,15
Luca Lipani~~ITA~VOL~MC~2005-5-18~185~D~73~78~35~2031~1237,28,0,0,0,0,0,0,1,0,0,4
Ibrahim Sulemana~Ibrahim Sulemana Kakari~GAN~VOL~~2003-5-22~180~D~73~76~55~2027~1273,30,3,0,0,0,0,0,0,0,0,4~ATA
Josh Doig~Josh Thomas Doig~ESC~LE~ZAG~2002-5-18~189~E~72~73~3~2028~2157,33,1,0,0,0,0,0,0,0,0,6
Sebastian Walukiewicz~Sebastian Wiktor Walukiewicz~POL~LD~ZAG~2000-4-5~188~D~72~73~6~~4858,68,0,0,0,0,0,0,1,1,0,14
Vasilije Adžić~~MNE~MEI~~2006-5-12~187~D~72~78~17~2027~~JUT
Rafa Obrador~Rafael Obrador Burguera~ESP~LE~~2004-2-24~180~E~71~74~33~2027~1368,19,1,0,0,1,0,0,3,1,1,1~BEN
Stefano Turati~~ITA~GOL~~2001-9-5~191~D~71~72~80~2031~3390,38,0,0,0,0,0,0,0,0,0,1
Daniel Boloca~~ROM~VOL~MC~1998-12-22~188~D~71~71~11~2028
Duje Ćaleta-Car~~CRO~ZAG~~1996-9-17~193~D~70~72~15~2028~4792,60,2,0,2,0,0,0,1,0,0,17,1
Fedde Leysen~~BEL~ZAG~~2003-7-9~187~E~70~71~16~2027~4325,65,2,0,0,0,0,0,1,0,0,9~=Union Saint-Gilloise
Fali Candé~~GNB~ZAG~~1998-1-24~184~E~69~70~5~2029~2126,30,1,0,0,0,0,0,1,0,0,7
Ignace Van Der Brempt~~BEL~LD~~2002-4-1~187~D~69~70~20~2027~2487,46,0,0,0,0,0,0,3,0,0,7~COM
Darryl Bakola~~FRA~MEI~~1998-11-19~178~~66~67~50~
Cas Odenthal~~HOL~ZAG~~2000-9-26~190~D~65~66~26~2027
Nicholas Pierini~~ITA~PD~PE~1998-8-6~176~D~61~63~77~2027
Giacomo Satalino~~ITA~GOL~~1999-5-20~188~D~60~61~12~2027
Andrea Ghion~~ITA~VOL~~2000-2-23~174~D~60~60~8~2029
Yeferson Paz~Yeferson Santos Paz Blandón~COL~LD~~2002-6-13~179~D~59~60~27~2027
Simone Cinquegrano~~ITA~PD~LD~2004-6-25~192~D~59~63~46~2032`);
T('TOR', 77, 'Ignazio Abate', `
Lucas Perri~Lucas Estella Perri~BRA~GOL~~1997-12-10~197~D~79~80~20~2027~5760,64,0,0,0,0,0,0,0,0,0,3~LEE
Cesare Casadei~~ITA~MC~VOL~2003-1-10~192~D~79~79~22~2029~3545,56,8,0,5,0,0,0,1,0,0,7,1
Pietro Comuzzo~~ITA~ZAG~~2005-2-20~185~D~78~83~15~2027~5682,85,2,0,1,0,0,0,0,0,0,13,1~FIO
Nikola Vlašić~~CRO~MEI~~1997-10-4~179~D~77~77~10~2028~5572,73,15,7,1,0,0,0,9,1,0,7,0,30
Giovanni Simeone~Giovanni Pablo Simeone Baldini~ARG~ATA~~1995-7-5~181~D~77~77~18~2028~2943,68,13,0,2,0,0,1,2,0,0,2
Daniel Bragança~Daniel Santos Bragança~POR~MC~VOL~1999-5-27~178~E~77~78~21~2027~2037,47,10,0,1,0,0,0,7,0,0,5,0,5~SPT
Nathan Patterson~Nathan Kenneth Patterson~ESC~LD~~2001-10-16~183~D~76~77~2~2029~933,22,0,0,0,0,0,0,1,0,0,1
Rolando Mandragora~~ITA~VOL~~1997-6-29~183~E~76~77~8~2030~6031,89,17,3,1,0,2,0,10,0,4,18,0,2
Duván Zapata~Duván Esteban Zapata Banguero~COL~ATA~~1991-4-1~188~D~76~77~91~2028~1837,39,7,0,3,0,0,1,1,0,0,1,0,19
Saúl Coco~Saúl Basilio Coco-Bassey Oubiña~GEQ~ZAG~~1999-2-9~188~D~75~75~23~2029~6739,76,3,0,2,0,0,0,1,0,0,15
Niccolò Fortini~~ITA~LE~LD~2006-2-13~185~D~74~79~29~2027~1211,26,0,0,0,0,0,0,1,1,0,1~FIO
Ardian Ismajli~~ALB~ZAG~~1996-9-30~185~D~74~75~44~2027~4685,58,0,0,0,0,0,0,1,0,0,8,0,12
Rafik Belghali~~AGL~LD~~2002-6-7~180~D~74~75~45~~4321,63,4,0,0,0,0,0,1,0,0,10~=Hellas Verona
Ché Adams~Che Sac Everton Fred Adams~ESC~ATA~~1996-7-13~175~D~74~74~19~2027~5026,77,18,0,1,1,0,0,7,1,0,2
Zakaria Aboukhlal~~MAR~PD~~2000-2-18~179~D~73~75~7~2029~2577,44,7,1,1,0,0,0,2,0,0,10
Emirhan İlkhan~~TUR~MC~~2004-6-1~175~D~72~77~6~2027~1171,22,2,0,0,0,0,0,2,1,0,3,1
Gaetano Oristanio~Gaetano Pio Oristanio~ITA~MEI~~2002-9-28~174~E~72~72~11~2027~3232,58,4,0,2,0,0,0,3,1,0,4~VEN
Gvidas Gineitis~~LTU~MC~MEI~2004-4-15~191~E~72~76~66~2029~3385,62,3,0,0,0,0,0,2,0,1,10
Ricardo Rodriguez~Ricardo Iván Rodriguez Araya~SUI~LE~~1992-8-25~182~E~71~72~13~2027~5111,71,0,0,0,0,0,0,3,1,0,4
Franco Israel~Franco Israel Wibmer~URU~GOL~~2000-4-22~190~D~70~71~81~2028~2790,31,0,0,0,0,0,0,0,0,0,2
Sandro Kulenović~~CRO~ATA~~1999-12-4~191~D~70~71~17~2029~3231,74,28,4,5,0,0,0,3,0,0,10,0,1
Cristiano Biraghi~~ITA~LE~~1992-9-1~186~E~69~69~3~2027~2532,43,1,0,0,0,1,0,1,0,1,2,0,9
Pietro Pellegri~~ITA~ATA~~2001-3-17~189~D~69~70~9~2027~482,12,3,0,0,0,0,0,0,0,0,3
Kian Fitz-Jim~Kian Franklin Fitz-Jim~HOL~MC~~2003-7-5~174~D~69~71~28~2029~2929,66,7,0,1,0,0,0,2,0,0,8
Eray Cömert~Eray Ervin Cömert~SUI~ZAG~~1998-2-4~183~D~68~68~5~2028~3630,49,2,0,1,0,0,0,1,0,0,10,1
Manuel Carrascosa~~ESP~LD~~1999-9-3~~~65~66~63~
Andrea Luongo~~ITA~MC~~2001-6-21~~~64~65~79~
Diego Mascardi~~ITA~GOL~~2006-9-26~198~~58~67~26~2031
Zalán Kugyela~~HUN~PE~~2007-7-20~180~E~52~62~94~2028
Alessio Cacciamani~~ITA~PE~PD~2007-6-29~175~D~50~57~77~2031`);
T('UDI', 77, 'Paolo Zanetti', `
Oumar Solet~Oumar Mickaël Solet Bomawoko~CMF~ZAG~~2000-2-7~192~D~81~81~28~2027~4896,57,4,1,0,0,0,0,3,0,0,3,1
Nicolò Zaniolo~~ITA~ATA~MEI,PD~1999-7-2~190~E~79~79~10~2029~3463,74,9,0,2,0,0,0,10,2,3,17,1
Maduka Okoye~Maduka Emilio Okoye~NIG~GOL~~1999-8-28~198~D~79~79~40~2028~4957,56,0,0,0,0,0,0,0,0,0,2,1
David Alaba~David Olatukunbo Alaba~AUT~ZAG~LE~1992-6-24~180~E~76~76~5~2027~1364,33,0,0,0,0,0,0,1,0,0,3,0,3
Keinan Davis~Keinan Vincent Joseph Davis~ING~ATA~~1998-2-13~191~E~76~76~9~2031~3273,57,13,4,2,0,0,1,5,0,0,8
Jurgen Ekkelenkamp~Jurgen Peter Ekkelenkamp~HOL~MC~VOL~2000-4-5~188~D~76~77~32~2029~4321,70,9,0,2,0,1,1,5,0,0,3
Jesper Karlström~Jesper Kewe Karlström~SUE~VOL~MC~1995-6-21~182~D~74~75~8~2028~6950,81,1,0,0,0,0,0,3,0,0,15,0,38
Nicolò Bertola~~ITA~ZAG~~2003-3-23~192~D~74~74~13~2030~1941,30,0,0,0,0,0,0,1,0,0,4
Lennon Miller~Lennon Lee Miller~ESC~MC~MEI~2006-8-25~182~D~74~82~38~2030~3445,53,3,1,1,0,0,0,8,3,1,7,0,9
Hassane Kamara~~CMF~LE~~1994-3-5~168~E~73~74~11~2028~4148,59,1,0,0,0,0,0,6,3,2,12,1
Unai Gómez~Unai Gómez Etxebarria~ESP~MEI~~2003-5-25~183~E~72~74~46~2031~3217,84,4,1,0,0,0,0,5,0,0,5
Alessandro Zanoli~~ITA~LD~~2000-10-3~188~D~72~73~59~2029~3163,53,2,0,0,0,0,0,3,1,0,4
Idrissa Gueye~~SEN~ATA~~2006-9-16~188~D~72~78~7~2030~575,24,1,0,0,0,0,0,0,0,0,2
Jakub Piotrowski~~POL~MC~VOL~1997-10-4~188~D~72~72~24~2029~3154,53,2,1,0,0,0,0,2,0,0,7,0,6
Mërgim Vojvoda~~KOS~LD~~1995-2-1~187~D~71~72~23~2028~3731,63,3,0,0,0,0,0,5,1,0,8,0,1
Bartosz Mrozek~~POL~GOL~~2000-2-23~191~D~71~71~41~2030~7470,83,0,0,0,0,0,0,0,0,0,3,0,1
Sandi Lovrić~~SVN~MC~VOL~1998-3-28~180~D~70~71~4~2027~3162,55,2,0,0,0,0,0,4,1,2,7,0,1
Giorgi Chakvetadze~~GEO~MEI~PE,MC~1999-8-29~183~D~70~70~30~2030
James Abankwah~James Bright Adusei Abankwah~IRL~ZAG~LD~2004-1-16~188~D~69~72~14~2029
Vakoun Bayo~Vakoun Issouf Bayo~CMF~ATA~~1997-1-10~184~D~69~69~15~2028~574,19,0,0,0,0,0,0,2
Christian Kabasele~~BEL~ZAG~~1991-2-24~187~D~69~69~27~2027~3583,49,5,0,3,0,0,0,0,0,0,6,1,2
Enzo Ebosse~Enzo Jacques Rodolphe Ebosse~CAM~ZAG~~1999-3-11~185~E~69~70~77~2027~2955,38,0,0,0,0,0,0,1,1,0,9
Juan David Arizala~Juan David Arizala Micolta~COL~PE~LE~2005-10-10~183~E~68~73~20~2030~728,19,1,0,0,0,0,0,1
Lazar Jovanović~~SER~PD~ATA~2006-11-30~184~E~67~74~91~2031~742,19,3,0,0,0,0,0,3,1,0,2
Matteo Palma~~ITA~ZAG~~2008-3-13~194~D~67~78~16~2031
Oier Zarraga~Oier Zarraga Egaña~ESP~MC~~1999-1-4~175~D~65~66~6~2027~1514,50,1,0,0,0,0,0,0,0,0,2
Daniele Padelli~~ITA~GOL~~1985-10-25~191~D~63~64~93~2027
Giulio Vinciati~~ITA~ATA~~2007-8-29~180~D~52~62~45~2029`);
T('VEN', 73, 'Davide Nicola', `
Akor Adams~Akor Jerome Adams~NIG~ATA~~2000-1-29~190~D~79~80~45~2030~3853,59,15,3,2,0,0,4,7,1,0,5
Alfred Duncan~Joseph Alfred Duncan~GAN~MC~VOL~1993-3-10~178~E~76~77~32~2027~1203,19,0,0,0,0,0,0,0,0,0,2,0,1
Simon Sohm~~SUI~MC~~2001-4-11~188~D~75~75~19~2027~4920,75,5,0,0,0,0,0,1,0,0,10,0,5~FIO
Filip Stanković~~SER~GOL~~2002-2-25~187~D~74~75~1~2030~1368,16,0,0,0,0,0,0,0,0,0,1
Albion Rrahmani~~KOS~ATA~~2000-8-31~188~D~74~75~7~2029~3442,68,20,2,0,0,0,0,6,0,0,11
Armel Bella-Kotchap~~ALE~ZAG~~2001-12-11~190~D~74~76~17~2030~1791,25,0,0,0,0,0,0,0,0,0,3
Matías Moreno~Matías Agustín Moreno~ARG~ZAG~~2003-9-24~193~D~73~76~2~2027~2828,41,0,0,0,0,0,0,0,0,0,11~FIO
Juan Jesus~Juan Guilherme Nunes Jesus~BRA~ZAG~LE~1991-6-10~185~E~73~74~15~2027~3631,52,1,0,1,0,0,0,1,0,0,12,1,1
Gianluca Busio~Gianluca Cristiano Busio~EUA~MC~VOL~2002-5-28~172~D~73~73~6~2028~2606,34,2,0,0,0,0,0,0,0,0,4,0,1
Redouane Halhal~~MAR~ZAG~~2003-3-5~188~D~72~73~25~2030~2939,34,1,0,0,0,0,0,2,0,0,10
Toma Bašić~~CRO~MC~~1996-11-25~190~E~71~72~26~2029~1825,24,2,0,0,0,0,0,3,1,0,0,1
Thierry Correia~Thierry Rendall Correia~POR~LD~~1999-3-9~176~D~68~69~14~2027~2191,36,0,0,0,0,0,0,2,0,0,6
Pasquale Mazzocchi~~ITA~LD~LE~1995-7-27~183~D~68~69~70~2027~1308,42,0,0,0,0,0,0,1,0,0,3,1~NAP
Lorenzo Montipò~~ITA~GOL~~1996-2-20~191~D~68~68~96~2028~6570,73,0,0,0,0,0,0,1,0,0,0,0,27
Kike Pérez~Enrique Pérez Muñoz~ESP~MC~~1997-2-14~184~E~68~69~71~2027~2595,41,5,0,0,0,0,0,2,1,1,11
Ridgeciano Haps~Ridgeciano Delano Leandro Haps~SUR~LE~~1993-6-12~176~E~67~68~5~2028~1544,28,1,0,0,0,0,0,2,0,0,3
Joël Schingtienne~Joël Marcel Schingtienne~BEL~ZAG~~2002-8-14~188~D~67~68~3~2031~1682,23,0,0,0,0,0,0,0,0,0,3
Antoine Hainaut~~FRA~LD~~2002-2-18~187~D~66~67~18~2030~1231,27,2,0,1,0,0,0,0,0,0,3
Richie Sagrado~Richie Sagrado Sebastiao~BEL~LD~~2004-1-30~182~D~66~71~20~2028
Þórir Jóhann Helgason~~ISL~MC~MEI~2000-9-28~187~D~66~67~21~2029~1400,31,0,0,0,0,0,0,4,1,2
Lion Lauberbach~~ALE~ATA~PE~1998-2-15~194~E~66~67~29~2029~3250,47,9,0,2,0,0,0,3,1,0,8
Bartol Franjić~~CRO~LE~VOL,ZAG~2000-1-14~180~E~65~66~4~~1644,22,1,0,1,0,0,0,1,1,0,4
Lamine Fanne~Mouhamed Lamine Fanne Dabo~ESP~MC~MEI~2004-1-30~185~D~65~72~8~2030
John Yeboah~John Yeboah Zamora~EQU~ATA~MEI,PE~2000-6-23~170~E~65~67~10~2030~1557,39,3,0,0,0,0,0,4,2,0,6
Lorenzo Berardi~~ITA~MC~~2001-6-19~~~64~64~36~
Alessio Pozzi~~ITA~GOL~~2004-2-16~~~60~64~28~
Matteo Dagasso~~ITA~VOL~~2004-4-1~175~~60~64~30~2030
Simone Panada~~ITA~VOL~~2002-6-2~175~D~57~57~55~2030
Kornel Lisman~~POL~PE~PD~2006-2-20~186~D~57~63~56~2030~983,33,2,0,0,0,0,0,1
Toni Fernández~Antonio Fernández Casino~ESP~MEI~ATA,PD~2008-7-15~175~E~52~61~77~2027~~BAR`);
T('AUG', 77, 'Manuel Baum', `
Chrislain Matsima~Chrislain Iris Aurel Matsima~FRA~ZAG~~2002-5-15~193~D~81~81~5~2030~4481,53,2,0,1,0,0,0,2,0,0,10
Finn Dahmen~Finn Gilbert Dahmen~ALE~GOL~~1998-3-27~186~D~80~81~1~2027~5040,56,0,0,0,0,0,0,0,0,0,1,0,4
Alexis Claude-Maurice~~FRA~MEI~ATA~1998-6-6~175~D~79~79~20~2027~4459,61,15,1,0,0,0,4,6,0,1,7
Noahkai Banks~Noahkai Dominic Banks~ALE~ZAG~~2006-12-1~193~D~78~86~40~2029~2003,31,1,0,0,0,0,0,1,0,0,10
Fabian Rieder~~SUI~MEI~~2002-2-16~181~E~77~78~32~2030~3979,71,8,2,1,0,1,1,10,2,2,6
Mert Kömür~~ALE~MEI~~2005-7-17~183~D~76~80~10~2029~2286,53,4,0,0,0,0,0,5,0,4,2
Han-Noah Massengo~~FRA~MC~VOL~2001-7-7~175~D~75~76~4~2030~3663,52,2,0,0,0,0,0,1,1,0,10
Arijon Ibrahimović~~ALE~MEI~PD~2005-12-11~176~D~75~79~21~2027~2378,39,2,1,0,0,0,0,5,1,1,3~FCB
Anton Kade~~ALE~MEI~PE~2004-1-17~185~D~75~80~30~2029~3698,61,10,0,2,0,0,0,3,0,0,10
Seol Young-woo~~COR~LD~LE~1998-12-5~183~D~74~75~7~2030~6740,79,7,0,0,0,0,0,12,6,0,5,1
Juma Bah~Abdulai Juma Bah~SLE~ZAG~~2006-4-11~195~D~74~80~35~2027~4302,57,0,0,0,0,0,0,0,0,0,13~MCI
Marius Wolf~~ALE~LD~LE~1995-5-27~188~D~71~72~27~2027~3604,67,2,0,0,0,0,1,5,1,1,6
Jeffrey Gouweleeuw~~HOL~ZAG~~1991-7-10~188~D~70~72~6~2027~4246,49,1,0,1,0,0,0,5,0,1,12,0,47
Hennes Behrens~~ALE~LE~~2005-1-19~177~D~70~75~16~2031~1348,18,1,0,0,0,0,0,2,0,1
Robin Fellhauer~Robin Salvatore Fellhauer~ALE~VOL~LD~1998-1-21~185~D~70~71~19~2029~2988,37,4,0,0,0,0,0,3,1,0,2,0,1
Nediljko Labrović~~CRO~GOL~~1999-10-10~194~D~70~71~22~2029~1620,18
Rodrigo Ribeiro~Rodrigo Duarte Ribeiro~POR~ATA~~2005-4-28~185~D~69~74~9~2031~1639,38,3,0,1,0,0,0,0,0,0,1
Michael Gregoritsch~~AUT~ATA~PE~1994-4-18~193~E~69~70~11~2027~2254,56,13,2,4,0,0,0,6,1,0,7
Steve Mounié~Steve Michel Mounié~BNI~ATA~~1994-9-29~190~D~69~70~15~2027~1316,41,4,0,2,0,0,0,2,0,0,8,0,2
Uchenna Ogundu~~NIG~ATA~PD~2006-5-12~188~D~68~76~39~2031~1029,22,2,0,0,0,0,0,1,0,0,3
Yannik Keitel~~ALE~VOL~~2000-2-15~186~D~67~67~14~2027~771,24,1,0,0,0,0,0,0,0,0,5~VFB
Calvin Brackelmann~Calvin Marc Brackelmann~ALE~ZAG~~1999-8-22~196~~67~68~2~2030
Tim Breithaupt~~ALE~VOL~~2002-2-7~192~D~67~68~18~2028
Sima Suso~Klaus Sima Suso~ALE~VOL~~2005-5-28~190~~60~66~8~2031
Tom Wisbereit~~ALE~GOL~~2007-11-17~195~~55~66~48~2030
Tim Schnitzer~~ALE~VOL~~2008-2-7~186~~52~64~37~2029
Faik Sakar~Faik Gazi Jonas Sakar~ALE~MEI~MC,ATA~2008-1-14~176~D~51~62~23~2030
Mahmut Küçükşahin~Mahmut Can Küçükşahin~TUR~VOL~~2004-4-7~175~D~51~55~42~2027`);
T('UNB', 77, 'Jess Thorup', `
Leopold Querfeld~~AUT~ZAG~~2003-12-20~190~D~80~81~14~2027~4804,62,9,4,2,1,0,0,2,0,0,14
Frederik Rønnow~Frederik Riis Rønnow~DIN~GOL~~1992-8-4~190~D~76~77~1~~5571,63,0,0,0,0,0,0,0,0,0,4
Aljoscha Kemlein~~ALE~VOL~~2004-8-2~185~D~76~79~6~2029~3057,49,1,0,1,0,0,0,2,0,0,8
Andrej Ilić~~SER~ATA~~2000-4-3~189~D~76~77~23~2027~3356,51,13,1,5,0,0,1,11,2,0,8
Emmanuel Latte Lath~Emmanuel Delan Junior Latte Lath~CMF~ATA~~1999-1-1~177~D~76~77~29~2027~2566,36,9,1,2,0,0,0,2,0,0,9~=Atlanta United FC
Tom Rothe~Tom Alexander Rothe~ALE~LE~ZAG~2004-10-29~192~E~75~79~15~~2992,51,5,0,3,0,0,0,3,2,0,5,2
Zeno Van Den Bosch~~BEL~ZAG~~2003-7-6~192~D~73~76~4~~5771,65,1,0,1,0,0,0,1,1,0,11,1
András Schäfer~~HUN~MC~VOL~1999-4-13~178~D~72~72~13~2027~3301,59,3,0,0,0,0,0,2,1,0,6,1
Michel Aebischer~~SUI~MC~VOL~1997-1-6~183~D~72~72~20~~3834,54,1,0,0,0,0,0,2,1,0,11
Felix Uduokhai~Felix Ohis Uduokhai~ALE~ZAG~~1997-9-9~193~E~71~72~2~~4243,53,0,0,0,0,0,0,0,0,0,10,1
Rani Khedira~~TUN~VOL~~1994-1-27~189~D~71~71~8~2027~6163,72,6,0,0,0,0,0,2,1,0,15,0,27
Derrick Köhn~Derrick Arthur Köhn~GAN~LE~~1999-2-4~180~E~71~72~17~2029~3719,62,3,1,0,0,0,1,4,2,1,7,1
Janik Haberer~~ALE~MC~VOL~1994-4-2~186~D~71~71~19~2027~3637,61,0,0,0,0,0,0,2,0,1,9
Livan Burcu~Livan Baha Burcu~TUR~PE~PD~2004-9-28~178~D~70~73~9~~729,20,1,0,0,0,0,0,1,0,0,6
Jeong Woo-yeong~~COR~MEI~ATA~1999-9-20~179~D~70~70~11~~2583,54,8,0,1,0,0,1,3,0,0,2
Josip Juranović~~CRO~LD~~1995-8-16~173~D~70~70~18~~1483,28,1,0,0,0,0,1,1,0,1,5
Oliver Burke~Oliver Jasen Burke~ESC~ATA~PD~1997-4-7~188~D~70~70~7~2029~2708,58,12,0,3,0,0,3,2,0,0,8
Marvin Friedrich~~ALE~ZAG~~1995-12-13~193~D~69~69~5~~1244,31,0,0,0,0,0,0,1,0,0,1
Robert Skov~Robert Faxe Skov~DIN~PE~PD~1996-5-20~183~E~69~69~24~~1206,20,3,1,0,0,1,0,2,0,0,1
Christopher Trimmel~~AUT~LD~~1987-2-24~189~D~68~69~28~2027~3806,58,0,0,0,0,0,0,7,3,4,13,0,44
Marin Ljubičić~~CRO~ATA~~2002-2-28~183~D~68~69~27~~1313,32,5,0,0,0,0,0,4,0,0,4
Tim Skarke~~ALE~ATA~~1996-9-7~181~D~67~68~21~~1894,60,1,0,0,0,0,0,3,1,0,1
Kastriot Imeri~~SUI~PE~~2000-6-27~173~D~67~68~30~~2463,53,8,0,0,0,1,0,10,3,2,8
Stanley Nsoki~Stanley Pierre Nsoki~FRA~ZAG~~1999-4-9~184~E~67~67~34~~2564,41,1,0,0,0,0,0,2,0,0,6,1
Julien Friedrich~~ALE~ATA~~2002-5-12~~~65~65~38~
Carl Klaus~Carl Friedrich Georg Klaus~ALE~GOL~~1994-1-16~189~D~63~64~25~
Matheo Raab~~ALE~GOL~~1998-12-18~186~D~63~63~31~
Linus Güther~~ALE~PE~MEI~2010-4-8~175~D~54~72~49~2028
Andrik Markgraf~~ALE~LE~~2006-3-7~172~E~53~59~3~
Mekhi Gray~Mekhi Anthony Gray~JAM~ATA~~2007-2-19~197~~53~61~32~`);
T('SVW', 77, 'Daniel Thioune', `
Jens Stage~Jens Dalsgaard Stage~DIN~MC~VOL~1996-11-8~187~D~80~80~6~2028~4910,60,20,0,8,0,0,0,7,1,0,15,0,4
Marco Friedl~~AUT~ZAG~LE~1998-3-16~187~E~76~77~32~2028~5096,61,1,0,1,0,0,0,0,0,0,19,3,58
Niclas Füllkrug~~ALE~ATA~~1993-2-9~189~D~75~76~10~2027~1934,49,4,0,3,0,0,0,2,0,0,2~=West Ham United
Arthur~Arthur Augusto de Matos Soares~BRA~LD~~2003-3-17~173~D~75~76~13~2027~2729,59,2,0,0,0,0,0,4,3,0,4~B04
Senne Lynen~Senne Maaike Lynen~BEL~VOL~~1999-2-19~185~D~75~75~14~2030~5955,68,0,0,0,0,0,0,2,0,0,14
Mitchell Weiser~Mitchell-Elijah Weiser~ALE~LD~~1994-4-21~177~D~73~74~8~2027~3230,36,5,0,0,0,0,0,9,6,0,10,1
Eren Dinkçi~Eren Sami Dinkçi~TUR~PD~MEI~2001-12-13~188~D~73~74~18~2027~2800,50,4,0,0,0,0,1,5,0,0,5~SCF
Oskar Wójcik~~POL~ZAG~~2003-7-21~191~D~72~75~3~2031~2753,32,0,0,0,0,0,0,0,0,0,9,1,1
Felix Agu~~NIG~LE~LD~1999-9-27~180~D~72~72~27~2027~2690,37,3,0,0,0,0,0,2,0,0,2
Youri Regeer~Youri Pieter Regeer~HOL~VOL~LD~2003-8-18~177~D~72~75~44~2027~4341,66,1,0,0,0,0,0,5,1,0,11,0,1~=AFC Ajax
Justin Njinmah~Justin Gideon Njinmah~ALE~PD~PE~2000-11-15~182~D~72~73~11~2028~3111,64,8,0,2,0,0,1,3,0,0,5
Karl Hein~Karl Jakob Hein~ETN~GOL~~2002-4-13~193~D~71~71~1~2030~3015,34
Niklas Stark~~ALE~ZAG~VOL~1995-4-14~190~D~71~72~4~2027~3146,44,0,0,0,0,0,0,1,0,0,13,3,8
Amos Pieper~~ALE~ZAG~~1998-1-17~192~D~71~72~5~~3008,43,0,0,0,0,0,0,0,0,0,7
Moussa N'Diaye~~SEN~LE~ZAG~2002-6-18~181~E~71~72~16~2027~~=RSC Anderlecht
Marco Grüll~~AUT~PE~PD~1998-7-6~182~D~71~71~17~~3447,68,9,0,1,0,0,0,2,0,0,6
Alexander Schlager~~AUT~GOL~~1996-2-1~188~D~71~71~30~2029~6096,68,0,0,0,0,0,0,1,0,0,7,1,16
Chuki~Iván San José Cantalejo~ESP~MEI~~2004-4-29~176~E~70~73~20~2030~876,20,2,0,0,0,0,2,1,1,0,1
Olivier Deman~~BEL~LE~PE~2000-4-6~181~E~70~72~2~2028~2236,38,1,0,0,0,0,0,2,0,0,9
Ludovit Reis~~SVK~MC~VOL~2000-6-1~178~D~69~70~15~2029~667,13,0,0,0,0,0,0,0,0,0,1
Luca Höcker~~ALE~LE~~1998-11-17~~~69~69~35~
Keke Topp~Keke Maximilian Topp~ALE~ATA~PD~2004-3-25~192~D~68~72~9~2028~948,41,6,0,0,0,0,0,3,1,0,5
Cedric Itten~Cedric Jan Itten~SUI~ATA~~1996-12-27~189~D~68~68~26~2029~1635,36,5,1,0,0,0,0,3,0,0,6
Skelly Alvero~~FRA~VOL~~2002-5-4~202~D~68~69~28~2028
Darwin Soylu~~TUR~MEI~~1999-10-15~~~68~69~34~
Markus Kolke~~ALE~GOL~~1990-8-18~187~D~67~67~25~
Kenny Quetant~~HAI~ATA~~2006-7-17~189~D~67~74~19~2030
Salim Musah~Salim Amani Musah~ALE~ATA~~2006-2-23~198~D~64~70~29~
Dariusz Stalmach~Dariusz Piotr Stalmach~POL~MC~~2005-12-8~182~~61~69~23~
Mick Schmetgens~~ALE~ZAG~~2007-9-9~190~D~57~66~33~2029`);
T('BVB', 86, 'Niko Kovač', `
Gregor Kobel~~SUI~GOL~~1997-12-6~195~D~87~88~1~2028~9136,102,0,0,0,0,0,0,0,0,0,4,0,11
Nico Schlotterbeck~Nico Cédric Schlotterbeck~ALE~ZAG~~1999-12-1~191~E~86~87~4~2031~6640,76,6,0,4,0,0,0,7,0,2,17,3,27
Felix Nmecha~Felix Kalu Nmecha~ALE~MC~~2000-10-10~190~D~86~86~8~2030~5820,86,12,0,0,0,0,0,6,0,0,7
Serhou Guirassy~Serhou Yadaly Guirassy~GUI~ATA~~1996-3-12~187~D~85~86~9~2028~7402,96,60,11,16,0,0,3,10,1,0,10
Maximilian Beier~~ALE~ATA~PE,PD~2002-10-17~185~D~84~85~14~2029~5161,91,20,0,4,0,0,0,14,1,0,9
Jobe Bellingham~Jobe Samuel Patrick Bellingham~ING~MC~VOL~2005-9-23~191~D~83~87~7~2030~2863,49,1,0,0,0,0,0,5,0,0,5,1
Julian Ryerson~~NOR~LD~LE~1997-11-17~183~D~82~83~26~2028~6791,91,2,0,0,0,0,0,21,11,8,17,1
Joey Veerman~Johannes Cornelis Maria Veerman~HOL~MC~~1998-11-19~188~D~82~82~25~2031~6119,81,9,0,0,0,1,1,27,5,10,11,0,1
Waldemar Anton~~ALE~ZAG~~1996-7-20~189~D~81~82~3~2028~6982,87,6,0,0,0,0,0,2,0,0,11
Daniel Svensson~Daniel Jonathan Svensson~SUE~LE~LD~2002-2-12~183~E~81~81~24~2029~6695,87,6,0,2,0,0,0,7,1,2,4,1
Giannis Konstantelias~Ioannis Konstantelias~GRE~MEI~PE~2003-3-5~178~D~81~82~45~2031~5141,75,20,0,1,0,0,3,6,0,0,9,1
Fábio Silva~Fábio Daniel Soares Silva~POR~ATA~~2002-7-19~185~D~81~82~21~2030~3104,64,13,2,1,0,0,1,10,1,0,12
Carney Chukwuemeka~Carney Chibueze Chukwuemeka~AUT~MC~MEI~2003-10-20~187~D~80~80~17~2030~1731,61,4,0,0,0,0,0,2,0,0,4
Ethan Nwaneri~Ethan Chidiebere Nwaneri~ING~MEI~PE~2007-3-21~176~E~80~89~18~2027~1951,54,9,0,0,0,0,0,3,1,0,3~ARS
Konstantinos Karetsas~~GRE~MEI~PD~2007-11-19~171~E~80~89~19~2031~4251,72,4,0,0,0,0,0,16,3,4,5
Ramy Bensebaini~Amir Selmane Rami Bensebaini~AGL~ZAG~LE~1995-4-16~187~E~77~77~5~2027~6331,88,10,4,4,0,0,0,10,0,1,21,1
Marcel Sabitzer~~AUT~MC~VOL~1994-3-17~178~D~77~78~20~2027~5400,80,3,0,0,0,0,0,4,2,0,9
Joane Gadou~Kouakou Henry-Joane Aaron Aimerick Gadou~FRA~ZAG~~2007-1-17~195~D~76~85~22~2031~4297,51,0,0,0,0,0,0,0,0,0,5,3
Emre Can~~ALE~ZAG~VOL~1994-1-12~186~D~73~75~23~2027~4168,61,9,8,1,0,0,0,2,0,0,10,1,45
Samuele Inácio~Samuele Inácio Piá~ITA~ATA~MEI,PD~2008-4-2~176~D~73~84~40~2029
Kauã Prates~Kauã Prates de Almeida~BRA~LE~~2008-8-12~183~E~71~83~36~2031
Luca Reggiani~~ITA~ZAG~~2008-1-9~194~D~71~81~49~2029~603,9,1,0,1,0,0,0,0,0,0,3
Alexander Meyer~Alexander Niklas Meyer-Schade~ALE~GOL~~1991-4-13~195~D~69~70~33~2027
Filippo Mane~Filippo Calixte Mane~ITA~ZAG~~2005-3-8~188~D~66~72~39~2028
Jan-Luca Riedl~~ALE~ZAG~~2005-2-3~~~65~70~42~
Patrick Drewes~~ALE~GOL~~1993-2-4~194~D~64~65~30~2027~1980,22,0,0,0,0,0,0,0,0,0,2
Mussa Kaba~~ALE~VOL~ZAG~2008-11-17~196~D~61~74~48~2031
Justin Lerma~Justin Armando Lerma Soliz~EQU~MEI~~2008-5-5~~~60~70~28~2031
Enzo dos Santos~Enzo de Pina Duarte dos Santos~LUX~MC~~2009-1-28~186~D~57~69~44~2029
Mathis Albert~~EUA~PE~MEI~2009-5-21~179~D~56~68~41~2027`);
T('ELV', 67, '', `
Lukas Petkov~Lukas Emanuel Petkov~BUL~PD~ATA~2000-11-1~183~D~69~69~25~2027
Francis Onyeka~Francis-Ikechukwu Onyeka~ALE~MEI~~2007-4-29~187~E~69~77~40~2027~~B04
Cole Campbell~William Cole Campbell~EUA~PD~~2006-2-20~170~E~69~75~39~2030
Maurice Krattenmacher~Maurice Maximilian Krattenmacher~ALE~MEI~~2005-8-11~180~D~68~73~7~2030
Noah Darvich~Noah Yanis Darvich~ALE~MEI~~2006-9-25~184~E~68~74~10~2027~~VFB
Łukasz Poręba~~POL~VOL~MC~2000-3-13~179~D~67~68~8~2029
Luca Pfeiffer~~ALE~ATA~PE~1996-8-20~196~D~66~67~16~2028
Frank Lehmann~~ALE~GOL~~1989-4-29~193~~63~64~1~2027
Nicholas Mickelson~Look Saa Nicholas Kengkhetkid Mickelson~TAI~LE~LD~1999-7-24~179~D~63~63~2~2027
Florian Le Joncour~~FRA~ZAG~~1995-2-3~192~E~63~63~3~2027
Luis Seifert~~ALE~LD~~1999-9-8~~~63~64~4~
Luca Schnellbacher~Luca Pascal Schnellbacher~ALE~ATA~~1994-5-6~180~~63~64~24~2028
Amara Condé~~GUI~VOL~MC~1997-1-6~173~D~62~63~6~2028~1003,20,0,0,0,0,0,0,2,0,0,3
Elias Etringer~~ALE~GOL~~1998-11-19~~~62~63~12~
Lasse Günther~~ALE~LE~PE~2003-3-21~183~E~62~64~21~2030
Jan Gyamerah~~GAN~LD~~1995-6-18~184~~62~63~30~2027
Maximilian Rohr~~ALE~ZAG~~1995-6-27~193~~62~63~31~2028
David Mokwa~David Mokwa Ngabi Ntusu~FRA~ATA~PE~2004-5-3~181~D~62~66~42~2029
Luca Sirch~~ALE~ZAG~~1999-6-14~186~~60~60~26~2029
Tim Boss~~ALE~GOL~~1993-6-28~186~~60~60~28~2027
Frederik Schmahl~Julius Frederik Schmahl~ALE~VOL~~2002-12-21~183~~60~60~17~2027
Felix Keidel~~ALE~LD~VOL~2003-6-14~178~~60~64~43~2028
Tom Zimmerschied~~ALE~PE~~1998-9-22~180~~59~60~29~2029
Lukas Pinckert~Lukas Finn Pinckert~ALE~LD~~2000-1-22~~~59~59~19~2028
Noel Futkeu~~ALE~ATA~~2002-12-6~183~D~58~59~9~2027~~SGE
Raif Adam~~ALE~PD~~2005-9-7~188~~56~63~15~2029`);
T('SGE', 82, 'Adi Hütter', `
Noah Atubolu~~ALE~GOL~~2002-5-25~190~D~83~84~1~2027~6762,76,0,0,0,0,0,0,0,0,0,3~SCF
Jonathan Burkardt~Jonathan Michael Burkardt~ALE~ATA~~2000-7-11~181~D~83~83~9~2030~4068,59,34,6,5,0,0,1,4,1,0,2,0,26
Can Uzun~Can Yılmaz Uzun~TUR~MEI~~2005-11-11~186~D~83~89~42~2029~2519,61,15,1,1,0,0,1,10,0,0,4
Raphael Onyedika~Raphael Onyedika Nwadike~NIG~VOL~~2001-4-19~184~D~81~81~25~2031~5910,83,7,0,0,0,0,0,4,1,0,11,2
Ansgar Knauff~~ALE~PD~~2002-1-10~180~D~79~79~7~2028~4284,82,13,0,0,0,0,3,11,0,0,8
Nnamdi Collins~Pharrell Nnamdi Collins~ALE~ZAG~LD~2004-1-10~188~D~79~84~34~2030~3988,62,2,0,0,0,0,0,3,0,0,12
Farès Chaïbi~~AGL~MEI~PD~2002-11-28~183~D~79~79~8~2028~4638,84,6,1,0,0,0,0,12,1,2,5
Ritsu Dōan~~JAP~PD~~1998-6-16~172~E~79~80~20~2030~6275,79,17,0,1,0,0,1,15,5,2,8,0,1
Robin Koch~Robin Leon Koch~ALE~ZAG~VOL~1996-7-17~192~D~78~79~4~2030~7460,85,6,0,3,0,0,0,4,0,0,8,1,55
Lilian Brassier~~TOG~ZAG~~1999-11-2~186~E~77~78~3~2031~4267,53,1,0,1,0,0,0,2,1,0,6
Oscar Højlund~Oscar Winther Højlund~DIN~MC~~2005-1-4~184~D~77~83~6~2029~1959,50,2,0,0,0,0,0,1,0,0,3,1
Kauã Santos~Kauã Morais Vieira dos Santos~BRA~GOL~~2003-4-11~198~D~76~77~40~2030~2569,30,0,0,0,0,0,0,0,0,0,1
Mario Götze~~ALE~MEI~PE~1992-6-3~176~D~76~77~27~2028~3698,64,5,0,0,1,0,0,5,0,0,2
Younes Ebnoutalib~~ALE~ATA~PD~2003-9-13~191~D~75~77~11~2031
Ayoube Amaimouni~Ayoube Amaimouni-Echghouyab~MAR~PD~~2004-11-30~178~E~75~78~29~2031~597,19,2,0,0,0,0,1,3,1,0,1
Niko Iličević~~ALE~MC~~1999-9-12~175~~73~74~23~
Noël Aséko~Noël Aséko Nkili~ALE~VOL~~2005-11-22~178~D~72~76~15~2031
Jeremiaha Maluze~~ALE~ZAG~VOL~2004-11-11~193~~70~76~37~2031
Elias Baum~Elias Niklas Baum~ALE~LD~~2005-10-26~180~D~69~75~2~2028
Keita Kosugi~~JAP~LE~~2006-3-18~172~E~69~78~26~2031~2657,31,2,0,0,0,0,0,6,1,1,6
Love Arrhov~Paul Love Arrhov~SUE~MEI~~2008-5-17~178~D~67~79~31~2028~872,18,1,0,0,0,0,0,2,1,0,1
Timothy Chandler~~EUA~LD~~1990-3-29~187~D~65~67~22~2027
Jens Grahl~~ALE~GOL~~1988-9-22~192~D~65~65~33~2027
Otávio~Otávio Manoel Galdino Fernandes~BRA~ZAG~~2005-11-25~193~E~64~69~5~2031~1357,22,0,0,0,0,0,0,1,0,0,5
Jessic Ngankam~Ngankam Jessic Gaïtan Ngankam~ALE~ATA~PE~2000-7-20~180~D~61~62~44~2028~473,13,1,0,0,0,0,0,0,0,0,2
Malik Pimpong~Malik Razak Engholm Pimpong~DIN~PE~ATA~2008-1-1~190~D~58~66~35~2031`);
T('SCF', 79, 'Julian Schuster', `
Yuito Suzuki~~JAP~ATA~MEI,PD~2001-10-25~175~D~81~82~14~~5452,72,19,0,1,0,0,2,9,1,0,8
Igor Matanović~~CRO~ATA~~2003-3-31~195~D~81~82~31~~3244,76,17,1,5,0,0,0,5,0,0,5
Mio Backhaus~~ALE~GOL~~2004-4-16~194~D~79~80~1~~2880,32,0,0,0,0,0,0,0,0,0,1
Philipp Treu~~ALE~LD~~2000-12-3~172~D~79~79~29~~6450,80,1,0,0,0,0,0,6,1,0,5
Philipp Lienhart~~AUT~ZAG~~1996-7-11~189~D~78~78~3~~5506,70,3,0,2,0,0,0,0,0,0,13,1
Maximilian Eggestein~~ALE~MC~VOL~1996-12-8~181~D~78~79~8~~7758,88,8,0,2,0,0,0,1,0,0,10,1,9
Patrick Osterhage~~ALE~VOL~~2000-2-1~186~E~77~78~6~~4357,64,3,0,1,0,0,0,1,0,0,10,1
Bruno Ogbus~Bruno Ifechukwu Ogbus~SUI~ZAG~LD~2005-12-17~185~D~77~83~43~~1563,27,0,0,0,0,0,0,1,1,0,2
Niklas Beste~~ALE~PD~~1999-1-4~174~E~76~77~19~2030~3954,79,3,0,0,0,0,0,10,0,4,9
Matthias Ginter~Matthias Lukas Ginter~ALE~ZAG~~1994-1-19~191~D~76~77~28~2027~7284,85,8,0,5,0,0,0,9,0,0,9
Vincenzo Grifo~~ITA~PE~MEI~1993-4-7~180~D~76~76~32~2027~5620,89,24,7,1,0,3,1,22,6,6,7,0,23
Derry Scherhant~Derry Lionel Scherhant~ALE~PE~~2002-11-10~185~D~75~76~7~~2062,51,9,0,0,0,0,1,1,1,0,2
Keisuke Gotō~~JAP~ATA~~2005-6-3~191~D~75~78~42~~3070,47,13,2,2,0,0,0,7,0,0,5
Yannik Engelhardt~~ALE~VOL~MC~2001-2-7~184~D~74~75~16~~3825,59,3,0,1,0,0,0,3,0,0,12
Rihito Yamamoto~~JAP~VOL~~2001-12-12~179~E~74~75~20~2028~4240,56,5,0,0,0,0,0,7,1,1,7
Jordy Makengo~Jordy Makengo Basambundu~RDC~LE~ZAG~2001-8-3~191~E~73~74~33~2028~2675,51,0,0,0,0,0,0,2,0,0,5
Max Rosenfelder~Maximilian Rosenfelder~ALE~ZAG~~2003-2-10~186~D~73~73~37~~2235,46,1,0,0,0,0,0,0,0,0,2
Lucas Höler~~ALE~ATA~MEI~1994-7-10~184~D~73~73~9~~4421,81,12,0,2,0,0,0,4,1,0,9
Cyriaque Irié~Cyriaque Kalou Bi Irié~BFA~PD~PE~2005-6-20~184~E~73~79~22~~550,19,0,0,0,0,0,0,0,0,0,3
Lukas Kübler~~ALE~LD~~1992-8-30~181~D~72~72~17~~4176,64,9,0,3,0,0,0,3,3,0,10
Christian Günter~~ALE~LE~~1993-2-28~184~E~72~72~30~~4986,69,2,0,0,0,1,0,9,5,3,5,0,58
Florian Müller~Florian Lorenz Müller~ALE~GOL~~1997-11-13~190~E~67~67~21~~1338,16,0,0,0,0,0,0,0,0,0,1
Anthony Jung~~ALE~ZAG~LE~1991-11-3~186~E~67~68~5~2027~2808,47,1,0,0,0,0,0,0,0,0,3
Florent Muslija~~KOS~PE~~1998-7-6~172~D~66~67~23~2028
Jannik Huth~~ALE~GOL~~1994-4-15~183~D~64~65~24~
Berkay Yılmaz~~TUR~LE~~2005-2-25~178~~61~66~27~
Rouven Tarnutzer~~SUI~MC~~2007-7-24~184~D~49~57~39~2027`);
T('BMG', 78, 'Alexander Blessin', `
Moritz Nicolas~~ALE~GOL~~1997-10-21~193~D~78~78~1~2029~5060,57,0,0,0,0,0,0,0,0,0,1
Tim Kleindienst~~ALE~ATA~~1995-8-31~194~D~78~78~11~2029~2935,37,16,2,6,0,0,0,8,1,0,4,1,1
Kō Itakura~~JAP~ZAG~VOL~1997-1-27~188~D~76~76~6~2030~4980,60,5,0,1,0,0,0,2,0,0,8,0,2
Franck Honorat~~FRA~PD~MEI,PE~1996-8-11~180~D~76~77~9~2029~3856,52,7,0,0,0,0,1,16,6,3
Jens Castrop~~COR~MC~VOL~2003-7-29~177~D~76~77~17~2029~1747,30,3,0,1,0,0,0,1,0,0,2,2
Nicolas Kühn~Nicolas-Gerrit Kühn~ALE~PD~PE~2000-1-1~175~E~76~77~19~2027~3582,68,14,0,0,0,0,2,12,0,0,6~COM
Kevin Diks~Kevin Diks Bakarbessy~IDN~ZAG~~1996-10-6~187~D~74~75~4~2030~5792,73,15,14,0,0,0,0,4,1,0,14,0,1
Robin Hack~~ALE~PE~PD~1998-8-27~178~D~74~75~25~2029~2615,43,7,0,0,0,0,2,7,3,0,5
Joe Scally~Joseph Michael Scally~EUA~LD~LE~2002-12-31~184~D~74~76~29~2027~5720,72,2,0,0,0,0,0,3,2,0,14
Wael Mohya~~ALE~MEI~~2008-12-31~179~D~74~86~36~2028~554,17,2,0,0,0,0,0,1,0,0,1
Hugo Bolin~Axel Hugo Bolin~SUE~PE~PD~2003-7-24~179~D~73~75~38~2030~4001,58,10,0,0,0,0,0,7,0,1,7
Isac Lidberg~Isac Alexi Sivert Lidberg~SUE~ATA~PD~1998-9-8~185~D~72~73~3~2030
Yukhym Konoplya~Yukhym Dmytrovych Konoplya~UCR~LD~~1999-8-26~180~D~72~73~22~2029~3239,47,2,0,1,0,0,0,6,4,0,8
Lukas Ullrich~~ALE~LE~~2004-3-16~180~E~72~75~26~2029~3466,52,1,0,0,0,0,0,2,1,0,7
Philipp Sander~~ALE~VOL~~1998-2-21~185~D~71~72~16~2028~4125,61,3,0,0,0,0,0,0,0,0,6
Kevin Stöger~~AUT~MEI~~1993-8-27~175~E~71~72~7~2027~3293,65,4,2,0,0,1,0,8,0,3,6
Enzo Leopold~~ALE~MEI~~2000-7-23~173~~71~72~8~2030
Shūto Machino~~JAP~ATA~~1999-9-30~185~D~71~71~18~2029~3364,68,16,2,2,0,1,0,4,1,0,5
Florian Neuhaus~Florian Christian Neuhaus~ALE~MC~~1997-3-16~185~D~69~69~10~2027~1389,37,0,0,0,0,0,0,2,1,0,1
Josiah Uwakhonye~~ALE~PD~~1999-9-4~~~69~69~35~
Fabio Chiarodia~Fabio Cristian Chiarodia~ITA~ZAG~~2005-6-5~187~E~68~71~2~2028~1155,33,1,0,1,0,0,0,1,0,0,1
Tobias Sippel~~ALE~GOL~~1988-3-22~183~D~67~68~21~2027
Daniel Batz~~ALE~GOL~~1991-1-12~189~D~67~67~33~2029~2430,27,0,0,0,0,0,0,0,0,0,3
David Herold~~ALE~LE~~2003-2-20~185~~66~69~20~2030
Lion Schweers~~ALE~ZAG~~1996-4-1~188~~65~65~48~
Daiki Hashioka~~JAP~LD~ZAG~1999-5-17~184~D~65~67~14~2027~1595,28,0,0,0,0,0,0,0,0,0,1~=SK Slavia Praga
Zento Uno~~JAP~VOL~MC~2003-11-20~176~D~63~65~47~2030~1148,16,0,0,0,0,0,0,1,0,0,2
Mathieu Nguefack~~ALE~VOL~~2004-3-20~175~~62~66~34~
Fritz Fleck~Fritz Henri Fleck~ALE~MEI~PE~2007-5-30~172~E~57~68~27~2028
Iaia Manco Danfa~~GNB~PE~~2007-4-6~170~~57~68~39~2028`);
T('HSV', 78, 'Merlin Polzin', `
Fábio Vieira~Fábio Daniel Ferreira Vieira~POR~MEI~~2000-5-30~173~E~80~80~20~2030~4939,71,12,1,0,0,1,0,11,3,3,11,2
Zakaria El Ouahdi~~MAR~LD~PD~2001-12-31~175~D~79~80~7~2031~6201,71,15,0,0,0,0,0,6,1,0,12
Patson Daka~~ZAM~ATA~~1998-10-9~183~D~79~80~27~2027~1255,31,3,0,1,0,0,0,1
Albert Sambi Lokonga~Albert-Mboyo Sambi Lokonga~BEL~MC~~1999-10-22~183~D~77~78~6~2028~3278,49,5,0,0,0,0,0,2,0,0,7
Nicolai Remberg~~ALE~VOL~~2000-6-19~185~D~76~76~21~2028~5478,67,0,0,0,0,0,0,3,1,0,25,0,2
David Møller Wolfe~~NOR~LE~~2002-4-23~185~E~75~75~3~2027~5186,73,5,0,0,0,0,0,11,3,0,9,2~=Wolverhampton Wanderers
Bilal Nadir~~MAR~MC~VOL~2003-11-28~172~E~75~76~4~2029~1062,39,1,0,0,0,0,0,4,1,0,7,1
Terem Moffi~Terem Igobor Moffi~NIG~ATA~~1999-5-25~188~E~75~76~9~2029~1353,33,6,1,1,0,0,0,1,0,0,3
Nicolás Capaldo~Nicolás Capaldo Toboas~ARG~ZAG~~1998-9-14~177~D~75~76~24~2028~3859,54,5,0,1,0,0,0,4,1,0,18,0,22
Sebastiaan Bornauw~~BEL~ZAG~~1999-3-22~191~D~75~75~33~2027~1617,33,2,0,2,0,0,0,0,0,0,4~LEE
Daniel Heuer Fernandes~~POR~GOL~~1992-11-13~188~D~73~74~1~2028~3150,35,0,0,0,0,0,0,0,0,0,3
Jordan Torunarigha~~NIG~ZAG~~1997-8-7~191~E~72~72~23~2028~4734,59,0,0,0,0,0,0,1,0,0,14,1
Miro Muheim~Miro Max Maria Muheim~SUI~LE~VOL~1998-3-24~182~E~72~73~28~2027~2862,35,1,0,0,0,1,0,7,2,2,7,1,10
Albert Grønbæk~Albert Grønbæk Erlykke~DIN~MEI~MC~2001-5-23~176~D~72~73~11~2030~1682,34,3,0,1,0,0,0,3,1,0,2
Sander Tangvik~~NOR~GOL~~2002-11-29~193~D~71~71~12~2030~2070,23,0,0,0,0,0,0,0,0,0,1
Warmed Omari~~COM~ZAG~~2000-4-23~185~D~71~72~17~2030~1884,24,0,0,0,0,0,0,1,1
Martin Adeline~Martin Gabriel Belaïd Adeline~FRA~MEI~MC~2003-12-2~180~D~69~71~5~2030
Alexander Røssing-Lelesiit~~NOR~PE~~2007-1-20~184~D~68~77~38~2030~492,14,0,0,0,0,0,0,1,0,0,1,1
Elias Lahti~~FIN~GOL~~1999-9-2~~~68~68~40~
Immanuel Pherai~Immanuël-Johannes Pherai~SUR~MEI~MC~2001-4-25~175~D~68~69~10~2027
Yussuf Poulsen~Yussuf Yurary Poulsen~DIN~ATA~~1994-6-15~192~D~67~67~15~2027~926,45,6,0,0,0,0,1,0,0,0,5,0,1
Otto Stange~Otto Emerson Stange~ALE~ATA~~2007-2-9~187~D~67~77~19~2028
Bakery Jatta~~GAM~PD~~1998-6-6~184~D~63~63~18~2029~976,18,2,0,0,0,0,0,1,0,0,1
Joel Agyekum~~ALE~ZAG~~2005-1-2~~~57~62~39~
Kofi Amoako~Kofi Jeremy Amoako~ALE~VOL~~2005-5-6~186~~56~62~22~2030
Shafiq Nandja~~ALE~ZAG~~2007-1-15~195~D~55~64~43~2030
Louis Lemke~Louis Pepe Lemke~ALE~LE~ZAG~2009-10-8~182~E~48~59~37~2028`);
T('TSG', 82, 'Christian Ilzer', `
Fisnik Asllani~~KOS~ATA~PD~2002-8-8~191~D~84~84~11~2029~2637,37,11,0,2,0,0,1,9,0,0,2
Leon Avdullahu~~KOS~VOL~MC~2004-2-23~185~D~82~85~7~2031~5380,63,1,0,0,0,0,0,1,0,0,12,1
Albian Hajdari~~KOS~ZAG~~2003-5-18~190~E~82~83~21~2031~5036,62,3,0,0,0,0,0,2,1,0,25,2
Wouter Burger~~HOL~VOL~~2001-2-16~191~E~80~81~18~2030~2887,36,5,0,0,0,1,0,8,3,0,8,1,1
Oliver Baumann~~ALE~GOL~~1990-6-2~187~D~79~80~1~2028~6570,73,0,0,0,0,0,0,0,0,0,5,0,73
Ozan Kabak~Ozan Muhammed Kabak~TUR~ZAG~~2000-3-25~187~D~79~79~5~2030~1839,27,4,0,2,0,0,0,0,0,0,5
Tim Lemperle~~ALE~ATA~~2002-2-5~187~D~79~80~19~2031~2376,34,9,1,2,0,0,2,2,1,0,4,1
Patrick Wimmer~~AUT~PD~~2001-5-30~182~D~77~78~8~2031~3869,62,8,0,0,0,0,0,9,2,1,10,1
Nathan De Cat~~BEL~MC~~2008-7-19~192~D~77~89~17~2031~3006,42,2,0,0,0,0,0,4,0,0,9
Robin Hranáč~~TCH~ZAG~~2000-1-29~190~D~76~77~2~2028~3704,47,1,0,1,0,0,0,0,0,0,6
Alexander Prass~~AUT~PE~LE~2001-5-26~180~E~76~76~22~2028~3447,66,3,0,0,0,0,0,3,0,0,5
Adam Hložek~~TCH~ATA~PE,MEI~2002-7-25~188~D~76~77~10~2029~2733,45,11,0,0,0,0,0,3,2,0,3
Andrej Kramarić~~CRO~ATA~MEI~1991-6-19~177~D~76~76~27~2028~5918,79,26,9,3,0,0,0,18,5,2,8,0,5
Mats Rots~~HOL~LE~~2006-3-11~190~E~75~81~39~2031~4747,56,7,0,0,0,0,0,5,1,1,4
Bernardo~Bernardo Fernandes da Silva Junior~BRA~LE~ZAG~1995-5-14~186~E~74~75~13~2027~4278,52,0,0,0,0,0,0,0,0,0,14
Kōki Machida~~JAP~ZAG~~1997-8-25~190~E~74~74~28~2029~2917,38,0,0,0,0,0,0,0,0,0,6,2
Vladimír Coufal~~TCH~LD~~1992-8-22~174~D~74~75~34~2028~4574,62,1,0,0,0,1,0,9,4,2,9
Valentin Gendrey~Valentin André Stanislas Gendrey~FRA~LD~~2000-6-21~179~D~73~74~15~2028~2217,39,3,0,0,0,0,0,4,3,0,1
Adam Daghim~~DIN~PD~ATA~2005-9-28~189~E~73~77~14~2031~3475,69,6,0,0,0,0,1,8,2,0,9
Max Moerstedt~~ALE~ATA~~2006-1-15~195~D~71~79~9~2030~1387,44,5,0,3,0,0,0,1,0,0,6
Natnael Abraha~~ALE~LD~~2000-7-17~~~70~70~29~
Luis Engelns~~ALE~VOL~~2007-3-11~190~D~67~75~16~
Sean Dulic~~ALE~ZAG~~2005-6-6~186~~66~75~4~
Luca Philipp~~ALE~GOL~~2000-11-28~192~D~63~63~37~~720,8
Lúkas Petersson~Lúkas Jóhannes Blöndal Petersson~ISL~GOL~~2004-2-9~193~D~61~63~36~
Bambasé Conté~~ALE~PE~MEI,PD~2003-7-7~178~E~61~61~20~
Cajetan Lenz~Cajetan Benjamin Lenz~ALE~VOL~~2006-6-16~190~~58~64~32~2031`);
T('KOE', 76, 'René Wagner', `
Said El Mala~~ALE~PE~~2006-8-26~187~D~82~89~10~2031~2037,36,13,1,1,0,0,5,5,2,0,5
Ragnar Ache~Ragnar Prince Friedel Ache~ALE~ATA~PE~1998-7-28~183~D~76~77~9~2029~1898,33,8,0,3,0,0,0,6,0,0,3
Thijs Dallinga~~HOL~ATA~PD~2000-8-3~180~D~76~76~27~2027~3130,80,12,0,3,0,0,1,6,0,0,3~BOL
Mikey Moore~Mikey Steven Danny Moore~ING~PE~PD~2007-8-11~180~D~76~84~47~2027~2990,56,7,0,1,0,0,1,4,0,1,3~TOT
Ellyes Skhiri~Ellyes Joris Skhiri~TUN~VOL~~1995-5-10~185~D~75~75~6~2028~5644,86,3,0,1,0,0,0,4,0,0,10,1,3
Ísak Jóhannesson~Ísak Bergmann Jóhannesson~ISL~MC~VOL~2003-3-23~184~E~75~75~8~2030~2072,34,2,0,0,0,0,0,3,1,1,6
Marvin Schwäbe~~ALE~GOL~~1995-4-25~190~D~74~75~1~2027~3330,37,0,0,0,0,0,0,0,0,0,2,0,34
Jahmai Simpson-Pusey~~ING~ZAG~~2005-11-4~187~D~74~78~22~2030~1225,17,0,0,0,0,0,0,0,0,0,3,1
Sebastian Sebulonsen~Sebastian Søraas Sebulonsen~NOR~LD~~2000-1-27~187~D~73~73~28~2028~4606,61,1,0,0,0,0,0,7,2,0,5
Rav van den Berg~Rav Wiebe van den Berg~HOL~ZAG~LD~2004-7-7~190~D~73~76~33~2030~1132,14,0,0,0,0,0,0,1,0,0,0,1
Tom Krauß~~ALE~VOL~~2001-6-22~182~D~72~72~5~2029~2941,41,0,0,0,0,0,0,2,0,0,6
Jan Thielmann~Jan Uwe Thielmann~ALE~PD~~2002-5-26~178~D~72~72~29~2028~1922,31,3,0,0,0,0,0,2,1,0,6
Gideon Mensah~~GAN~LE~~1998-7-18~178~E~71~71~14~2028~4887,62,0,0,0,0,0,0,2,0,0,10
Marius Bülter~~ALE~PE~ATA~1993-3-29~190~D~71~72~30~2027~3758,65,13,0,2,0,0,1,7,5,0,8
Ron-Robert Zieler~~ALE~GOL~~1989-2-12~188~D~70~70~20~2027
Joël Schmied~Joël Pascal Schmied~SUI~ZAG~~1998-9-23~188~D~69~71~2~2029~2417,31,3,0,1,0,0,0,0,0,0,8,0,10
Borna Sosa~~CRO~LE~~1998-1-21~187~E~69~70~3~2027~2071,38,0,0,0,0,0,0,0,0,0,5,1~CRY
Luca Waldschmidt~Gian-Luca Waldschmidt~ALE~ATA~PD~1996-5-19~181~E~69~70~7~2027~854,29,7,2,1,0,0,2,4,1,0,1
Alessio Castro-Montes~Alessio Daniel Castro-Montes~BEL~PD~MEI~1997-5-17~174~D~69~70~17~2028~2354,40,2,0,0,0,0,0,6,2,1,4
Linton Maina~~ALE~PE~MEI~1999-6-23~173~D~69~70~37~~1445,30,4,0,0,0,0,2,2,0,1,2
Luka Lochoshvili~~GEO~ZAG~~1998-5-29~191~E~68~69~24~2029
Timo Hübers~Timo Bernd Hübers~ALE~ZAG~~1996-7-20~190~D~67~67~4~2027~1122,13,0,0,0,0,0,0,0,0,0,2,0,4
Imad Rondić~~BOS~ATA~~1999-2-16~190~E~65~65~15~2029~1923,35,9,2,3,0,0,0,2,0,0,7
Paul Okon-Engstler~Paul Michael Junior Okon-Engstler~AUS~VOL~~2005-1-24~186~E~62~66~23~2030~2103,26,0,0,0,0,0,0,3,1,0,6
Matthias Köbbing~~ALE~GOL~~1997-5-28~196~D~53~53~44~2027
David Fürst~~ALE~LD~~2007-4-3~185~D~53~63~49~
Malek El Mala~~ALE~ATA~~2005-4-2~194~D~53~58~19~2031
Gil Neves~Gil Matteo Neves~POR~MC~~2008-2-9~189~~52~63~31~2029
Reigan Heskey~Reigan William Stephen Heskey~ING~PE~~2008-1-18~184~D~52~63~11~
Fayssal Harchaoui~~ALE~VOL~~2006-1-15~175~D~51~57~34~2028`);
T('RBL', 86, 'Martín Demichelis', `
Castello Lukeba~Junior Castello Lukeba~FRA~ZAG~~2002-12-17~184~E~86~87~23~2029~4463,60,1,0,0,0,0,0,1,0,0,10
Christoph Baumgartner~~AUT~MEI~ATA~1999-8-1~180~D~84~85~14~2028~5290,80,22,0,7,0,0,4,11,0,0,18,0,2
Rômulo~Rômulo José Cardoso da Cruz~BRA~ATA~PD~2002-2-8~193~D~83~84~40~2030~4847,61,22,5,2,1,0,2,13,0,0,9
Maxime Estève~Maxime Fernand Christian Estève~FRA~ZAG~~2002-5-26~193~E~82~83~3~2031~3240,38,0,0,0,0,0,0,0,0,0,1,0,4
Nicolas Seiwald~~AUT~VOL~~2001-5-4~180~D~82~83~13~2028~6071,81,0,0,0,0,0,0,3,0,0,7
David Raum~~ALE~LE~PE~1998-4-22~181~E~82~83~22~2027~5323,65,4,1,0,0,2,0,15,7,4,15,0,33
Christopher Nkunku~Christopher Alan Nkunku~FRA~ATA~MEI~1997-11-14~177~D~82~84~28~2027~3660,81,20,9,1,0,0,0,8,0,0,2~MIL
Antonio Nusa~Antonio Eromonsele Nordby Nusa~NOR~PE~PD,MEI~2005-4-17~183~D~81~85~7~2029~4913,78,10,0,0,0,0,3,11,3
Neil El Aynaoui~Neil Yoni El Aynaoui~MAR~MC~~2001-7-2~186~D~81~81~21~2027~4164,68,10,3,2,0,0,0,3,0,1,10~ROM
Brajan Gruda~~ALE~MEI~~2004-5-31~178~E~81~83~10~2027~2409,58,7,0,0,0,0,0,11,1,1,4~BHA
Johan Bakayoko~Saint-Cyr Johan Bakayoko~BEL~PD~PE~2003-4-20~179~E~80~83~11~2030~3587,68,15,0,1,0,0,2,3,0,0,3
Rocco Reitz~~ALE~MC~VOL~2002-5-29~176~D~80~81~20~2031~4754,62,2,0,0,0,0,0,6,0,0,9,1,33
Maarten Vandevoordt~~BEL~GOL~~2002-2-26~192~D~80~80~26~2030~2378,28,0,0,0,0,0,0,0,0,0,2
Assan Ouédraogo~Forzan Assan Ouédraogo~ALE~MC~VOL~2006-5-9~191~D~79~86~8~2029~1030,25,4,0,0,0,0,0,4
Willi Orbán~Willi Thomas Orbán~HUN~ZAG~~1992-11-3~186~D~78~79~4~2027~6704,75,8,0,3,0,0,0,3,0,0,9,2,38
Ridle Baku~Bote Ridle Nzuzi Baku~ALE~LD~PD~1998-4-8~176~D~77~78~17~2027~5639,74,6,0,0,0,0,0,10,0,0,8
Ezechiel Banzuzi~~RDC~MC~MEI~2005-2-16~191~D~77~84~6~2030~2837,56,4,0,2,0,0,0,6,0,0,12,1
Benjamin Henrichs~Benjamin Paa Kwesi Henrichs~ALE~LD~VOL~1997-2-23~185~D~75~75~39~2028~1911,41,1,0,0,0,0,0,2,2,0,6
Marc Guiu~Marc Guiu Paz~ESP~ATA~~2006-1-4~189~D~75~81~9~2031~1207,31,9,0,3,0,0,0,2,0,0,1
Ørjan Nyland~Ørjan Håskjold Nyland~NOR~GOL~~1990-9-10~192~D~73~73~1~2028~3574,40,0,0,0,0,0,0,0,0,0,3
Lukas Klostermann~Lukas Manuel Klostermann~ALE~ZAG~LD~1996-6-3~189~D~72~72~16~2028~2205,42,1,0,1,0,0,0,1,0,0,5
Andrija Maksimović~~SER~MEI~~2007-6-5~182~E~72~82~30~2030~1456,37,3,0,0,0,1,0,5,2,0,2
Max Finkgräfe~~ALE~LE~~2004-3-27~183~E~71~74~35~2030~646,16,1,0,0,0,0,0,1,0,0,2
Abdoul Koné~~FRA~ZAG~~2005-4-22~192~D~70~75~2~2031
Tidiam Gomis~Tidiam Diadie Stephan Gomis~FRA~PE~PD~2006-8-8~182~D~69~77~27~2029~546,30,1,0,0,0,0,0,1,0,0,3
Leopold Zingerle~~ALE~GOL~~1994-4-10~185~D~62~63~25~2028
Benno Kaltefleiter~~ALE~VOL~~2008-2-14~189~D~59~70~37~2029
Samba Konaté~~FRA~ATA~~2009-2-27~190~D~56~69~45~2028
Viggo Gebel~~ALE~MEI~~2007-11-22~175~D~53~61~47~2028`);
T('B04', 86, 'Carles Martínez Novell', `
Jarell Quansah~Jarell Amorin Quansah~ING~ZAG~~2003-1-29~190~D~85~87~4~2030~4604,64,5,0,3,0,0,1,0,0,0,12
Edmond Tapsoba~Edmond Fayçal Tapsoba~BFA~ZAG~~1999-2-2~192~D~84~84~12~2031~7785,91,6,0,4,0,0,0,4,2,0,20
Malik Tillman~Malik Leon Tillman~EUA~MEI~~2002-5-28~187~D~83~84~10~2030~5084,80,24,0,1,0,2,0,6,1,0,9
Ibrahim Maza~~AGL~MEI~~2005-11-24~180~D~83~88~30~2031~3753,55,9,1,1,0,0,0,7,2,0,4
Moussa Diaby~~FRA~PD~PE~1999-7-7~170~E~82~83~19~2031~4432,55,9,0,0,0,0,2,21,2,4,6,3
Christian Kofane~Christian Michel Kofane~CAM~ATA~~2006-7-26~189~D~82~88~35~2029~2280,48,9,0,1,0,0,0,6,0,0,5
Mark Flekken~Mark Maria Hubertus Flekken~HOL~GOL~~1993-6-13~194~D~81~82~1~2028~6306,71,0,0,0,0,0,0,2,0,0,2
Miguel Gutiérrez~Miguel Gutiérrez Ortega~ESP~LE~~2001-7-27~181~E~81~82~3~2031~4880,72,3,0,0,0,0,0,7,3,1,5
Patrik Schick~~TCH~ATA~~1996-1-24~191~E~81~82~14~2030~5517,90,49,5,15,0,0,6,4,0,0,7
Aleix García~Aleix García Serrano~ESP~MC~~1997-6-28~173~D~81~81~24~2029~6220,92,11,1,0,0,1,3,14,5,5,16
Facundo Medina~Facundo Axel Medina~ARG~ZAG~LE~1999-5-28~184~E~80~81~2~2031~4504,54,0,0,0,0,0,0,3,1,0,25,2
Loïc Badé~Loïc Séri Badé~FRA~ZAG~~2000-4-11~191~D~80~81~5~2030~5130,67,1,0,0,0,0,0,1,0,0,13,1,1
Equi Fernández~Ignacio Ezequiel Agustín Fernández Carballo~ARG~VOL~MC~2002-7-25~178~E~80~81~6~2030~4122,62,1,0,0,0,0,0,4,0,0,7,1
Guéla Doué~Guéla Maho-Lewis Doué~CMF~LD~ZAG,VOL~2002-10-17~187~D~80~81~20~2031~5916,72,4,0,0,0,0,1,9,4,0,15,0,6
Afonso Moreira~Afonso Bastardo Moreira~POR~PE~~2005-3-19~176~D~79~85~9~2031~2110,36,6,0,0,0,0,1,9,1,0,4
Nathan Tella~Nathan Adewale Temitayo Tella~NIG~PD~ATA~1999-7-5~173~D~79~79~23~2031~3022,62,5,0,1,0,0,0,9,2,0,5
Eliesse Ben Seghir~~MAR~PE~~2005-2-16~179~D~79~84~29~2030~2879,65,8,2,0,0,0,0,3,0,1,3
Robert Andrich~~ALE~VOL~ZAG~1994-9-22~187~D~77~79~8~2028~5906,81,5,0,2,1,0,0,3,0,0,19,2,43
Martin Terrier~Martin Albert Frédéric Terrier~FRA~PE~~1997-3-4~184~D~76~77~11~2029~1700,44,7,0,1,0,0,1,3,0,0,2,1
Montrell Culbreath~Montrell Amare Culbreath~ALE~PD~LD~2007-8-29~172~D~75~84~42~2031~809,16,1,0,0,0,0,1
Lucas Vázquez~Lucas Vázquez Iglesias~ESP~LD~~1991-7-1~173~D~73~74~17~2027~4150,71,3,0,0,0,0,0,10,3,0,12,1,22
Jonas Hofmann~~ALE~MEI~PD~1992-7-14~176~D~72~72~7~2027~1940,45,6,0,3,0,0,1,4,0,0,4
Victor Boniface~Victor Okoh Boniface~NIG~ATA~~2000-12-23~189~D~72~73~22~2028~1684,38,11,0,1,0,0,1,3,0,0,5
Janis Blaswich~Janis Jonathan Blaswich~ALE~GOL~~1991-5-2~193~D~71~71~28~2027~2661,31,0,0,0,0,0,0,0,0,0,3,0,10
Tim Oermann~~ALE~ZAG~~2003-10-6~189~D~71~73~15~2029~3752,52,1,0,0,0,0,0,3,0,0,3
Niklas Lomb~Niklas Uwe Bernd Lomb~ALE~GOL~~1993-7-28~186~D~62~63~36~2027
Kennet Eichhorn~~ALE~VOL~~2009-7-27~186~~59~73~18~2031`);
T('M05', 78, 'Urs Fischer', `
Kaishū Sano~~JAP~VOL~~2000-12-30~176~D~84~85~6~2028~7568,86,2,0,0,0,0,1,5,3,0,4
Nadiem Amiri~~ALE~MC~MEI~1996-10-27~180~D~81~82~10~2028~5496,68,25,12,0,0,3,1,10,2,2,18,3,18
Paul Nebel~~ALE~MEI~PD~2002-10-10~169~D~80~80~8~2027~5628,77,15,0,1,0,0,2,11,3,1,9,3
Kacper Potulski~~POL~ZAG~~2007-10-19~195~D~76~85~48~2028~1541,23,1,0,1,0,0,0,1,1,0,3
Eric Martel~~ALE~VOL~ZAG~2002-4-29~188~D~75~75~5~~3016,36,3,0,2,0,0,0,2,0,0,12,1
Benedict Hollerbach~~ALE~ATA~PE~2001-5-17~181~D~75~75~17~2029~3854,57,11,0,0,0,0,1,7,0,0,4
Anthony Caci~~FRA~LD~LE~1997-7-1~184~D~75~75~19~2028~3571,48,1,0,0,0,0,0,8,5,0,10
Robin Zentner~~ALE~GOL~~1994-10-28~194~D~75~76~27~2028~4591,52,0,0,0,0,0,0,0,0,0,7,1,2
Stefan Posch~~AUT~ZAG~LD~1997-5-14~190~D~74~74~4~~4165,66,3,0,2,0,0,0,1,0,0,11
Lee Jae-sung~~COR~MEI~PD~1992-8-10~180~E~73~73~7~~5658,75,13,0,6,0,0,0,11,0,0,8
Phillip Tietz~~ALE~ATA~PE~1997-7-9~190~D~72~73~9~2028~4319,73,14,1,4,0,0,1,6,0,0,11
Ransford-Yeboah Königsdörffer~~GAN~ATA~PD~2001-9-13~182~D~72~73~11~~2703,38,6,0,2,0,0,0,1,1,0,2
Dominik Kohr~~ALE~ZAG~VOL~1994-1-31~183~D~71~72~31~2028~5923,72,5,0,0,0,0,0,0,0,0,28,3,2
Phillipp Mwene~~AUT~LE~~1994-1-29~170~D~69~71~2~~5710,75,2,0,0,0,0,0,8,4,0,11
Fabio Gruber~Fabio Gruber Betalleluz~PER~ZAG~~2002-9-3~188~D~69~71~3~2030
Danny da Costa~Danny Vieira da Costa~ALE~ZAG~LD~1993-7-13~187~D~69~69~21~2027~5693,70,2,0,0,0,0,0,5,3,0,3
Sheraldo Becker~Sheraldo Rudi Salomo Willem Becker~SUR~PE~ATA~1995-2-9~180~D~68~68~23~~2889,61,7,0,0,0,0,2,8,5,0,3,1
Lennard Maloney~Lennard Patrick Maloney~EUA~VOL~~1999-10-8~188~D~68~69~15~2028~2193,57,0,0,0,0,0,0,0,0,0,7
Alexander Schwolow~~ALE~GOL~~1992-6-2~190~D~67~68~1~~3015,34,0,0,0,0,0,0,0,0,0,0,1
Silas~Silas Katompa Mvumpa~RDC~PD~ATA~1998-10-6~189~D~67~67~26~~1728,34,8,0,1,0,0,1,1,0,0,2
Silvan Widmer~Silvan Dominic Widmer~SUI~LD~~1993-3-5~183~D~67~67~30~~3160,70,3,0,0,0,0,0,2,0,0,9,0,34
Stefan Bell~~ALE~ZAG~LD~1991-8-24~192~D~67~68~16~2027~2883,43,3,0,0,0,0,0,2,1,0,10,0,2
Sōta Kawasaki~~JAP~VOL~~2001-7-30~172~D~67~67~24~~1216,26,1,0,0,0,0,0,1,0,0,3,0,5
Maximilian Kinzig~~ALE~GOL~~2005-1-2~~~57~62~40~
Otto Ruoppi~~FIN~VOL~~2006-1-31~180~~55~61~20~2030
Alynho Haïdara~~CMF~PE~~2008-7-26~190~~54~66~39~`);
T('FCB', 93, 'Vincent Kompany', `
Harry Kane~Harry Edward Kane~ING~ATA~~1993-7-28~188~D~92~93~9~2029~8180,104,103,31,17,0,0,3,20,0,0,12,0,6
Michael Olise~Michael Akpovie Olise~FRA~PD~MEI~2001-12-12~180~E~92~92~17~2029~7986,109,42,1,1,0,2,2,51,5,10,16
Jamal Musiala~~ALE~MEI~~2003-2-26~186~D~90~92~10~2030~4304,70,27,2,5,0,0,1,12,1,0,7
Dayot Upamecano~Dayotchanculle Oswald Upamecano~FRA~ZAG~~1998-10-27~186~D~88~88~2~2030~6725,82,4,0,2,0,0,0,5,0,0,17
Luis Díaz~Luis Fernando Díaz Marulanda~COL~PE~~1997-1-13~180~D~88~89~14~2029~7694,103,44,0,6,0,0,6,24,0,0,12,2
Aleksandar Pavlović~~ALE~VOL~~2004-5-3~188~D~88~91~45~2029~5361,79,5,0,1,0,0,0,2,0,0,8
Joshua Kimmich~Joshua Walter Kimmich~ALE~VOL~LD~1995-2-8~177~D~86~87~6~2029~8995,106,5,0,0,0,0,0,28,5,11,15,0,26
Jonathan Tah~Jonathan Glao Tah~ALE~ZAG~~1996-2-11~195~D~84~84~4~2029~8695,105,7,0,4,0,0,0,4,0,0,17,0,16
Nathaniel Brown~Nathaniel Christopher Brown~ALE~LE~~2003-6-16~176~E~84~86~11~2031~5975,77,8,0,0,0,0,0,14,3,3,7,0,1
Alphonso Davies~Alphonso Boyle Davies~CAN~LE~~2000-11-2~185~E~84~85~19~2030~3446,57,4,0,1,0,0,0,8,0,0,1,0,2
Konrad Laimer~~AUT~LD~~1997-5-27~180~D~84~84~27~2029~6417,95,6,0,0,0,0,1,18,5,0,28
Josip Stanišić~~CRO~LD~ZAG~2000-4-2~186~D~84~85~44~2029~5102,71,3,0,1,0,0,0,8,3,0,4
Ismael Saibari~~MAR~MEI~~2001-1-28~185~D~84~85~34~2031~6501,91,38,1,4,0,0,3,23,0,0,9
Tom Bischof~~ALE~MC~VOL~2005-6-28~180~E~83~87~8~2029~4991,79,9,0,0,0,1,0,6,1,0,10
Manuel Neuer~Manuel Peter Neuer~ALE~GOL~~1986-3-27~193~D~82~83~1~2027~6933,80,0,0,0,0,0,0,0,0,0,3,1,75
Kim Min-jae~~COR~ZAG~~1996-11-15~190~D~82~82~3~2028~5891,83,4,0,3,0,0,0,1,0,0,7,1,1
Serge Gnabry~Serge David Gnabry~ALE~ATA~MEI~1995-7-14~176~D~82~82~7~2028~4274,84,17,0,1,0,0,1,20,4,0,3
Jonas Urbig~Jonas Kurt Urbig~ALE~GOL~~2003-8-8~189~D~81~83~40~2029~2670,32
Lennart Karl~~ALE~MEI~~2008-2-22~168~E~81~94~42~2029~1949,39,9,0,0,0,0,0,7,0,1,1
Hiroki Itō~Hiroki Ito~JAP~ZAG~~1999-5-12~188~E~80~80~21~2028~1600,33,2,0,1,0,0,0,2,0,0,1
Sacha Boey~~FRA~LD~~2000-9-13~178~D~76~77~23~2028~2197,51,3,0,0,0,0,0,3,0,0,2
Sven Ulreich~~ALE~GOL~~1988-8-3~192~D~70~71~26~2027
Bara Sapoko Ndiaye~~SEN~MC~MEI~2007-12-31~180~D~67~77~39~2031
David Santos Daiber~David Michael Santos Daiber~POR~VOL~~2007-1-10~185~D~65~76~47~2030`);
T('SCP', 66, 'Ralf Kettemann', `
Rayan Philippe~~FRA~PD~ATA~2000-10-23~182~E~71~72~9~2027~1593,32,5,0,0,0,0,2,0,0,0,2~HSV
Sven Michel~~ALE~PE~PD~1990-7-15~177~E~69~70~11~2027
Marvin Pieringer~~ALE~ATA~MEI~1999-10-4~189~D~69~70~18~~4194,66,12,4,3,0,0,0,7,1,0,10
Gabriel Vidović~~CRO~PE~MEI~2003-12-1~180~D~69~71~40~~1646,40,7,0,0,0,0,0,4,0,0,1
Deniz Zeitler~~ALE~PE~ATA~2006-12-13~181~D~68~75~38~2027~~TSG
Steffen Tigges~~ALE~ATA~PE~1998-7-31~193~E~65~67~27~2027
Nyamekye Awortwie-Grant~Louis Nyamekye Awortwie-Grant~ALE~ZAG~~2000-8-7~193~~64~65~4~
Tom Baack~~ALE~ZAG~~1999-3-13~180~~63~64~6~
Clemens Lippmann~~ALE~LE~~1997-12-10~~~63~64~29~
Raphael Obermair~~FIL~PE~PD~1996-4-1~182~D~63~64~23~2027
Luka Đurić~~BOS~MC~MEI~2003-6-18~181~~62~65~8~
Lasse Eickel~~ALE~PE~~1998-11-20~~~62~63~32~
Stefano Marino~~ALE~PE~~2004-3-12~186~~61~67~30~
Nahuel Noll~Nahuel Nicolas Noll~ALE~GOL~~2003-3-17~190~D~60~62~15~2027~~TSG
Jano ter Horst~~ALE~LD~~2002-6-19~184~~60~61~21~
Tjark Scheller~Tjark Lasse Scheller~ALE~ZAG~~2002-1-12~192~~60~61~25~
Sebastian Klaas~Sebastian Reinhard Klaas~ALE~VOL~~1998-6-30~178~~60~60~26~
Timur Gayret~~ALE~MC~~2000-8-14~~~60~61~44~
Markus Schubert~~ALE~GOL~~1998-6-12~187~D~59~59~1~2028
Ruben Müller~~ALE~LD~~2005-8-24~179~~59~66~2~
Santiago Castañeda~~EUA~VOL~~2004-11-13~188~~59~63~5~
Laurin Curda~~ALE~ZAG~~2001-10-30~185~~59~59~17~
Marcel Hoffmeier~~ALE~ZAG~VOL~1999-7-15~180~~59~59~33~2028
Tristan Zobel~~ALE~LD~~2000-7-19~~~59~60~46~
Jonah Sticker~Jonah Benedict Sticker~ALE~LE~~2004-5-8~180~~58~61~3~
Oliver Batista Meier~~ALE~PD~~2001-2-16~178~D~58~59~7~
Felix Götze~~ALE~MC~MEI~1998-2-11~185~D~58~59~20~
Niklas Mohr~~ALE~LE~~2004-7-23~179~~58~62~24~2030
Laurin Ulrich~~ALE~MEI~MC~2005-1-31~180~D~57~63~28~2027~~VFB
Florian Pruhs~~ALE~GOL~~2005-2-1~~~55~60~31~`);
T('S04', 73, 'Miron Muslić', `
Hwang Hee-chan~~COR~ATA~PE~1996-1-26~177~D~75~76~7~2027~2668,58,5,1,0,0,0,2,5,0,0,6,0,1~=Wolverhampton Wanderers
Robin Gosens~Robin Everardus Gosens~ALE~LE~~1994-7-5~183~E~75~76~8~2027~5708,79,12,0,5,0,0,0,13,3,0,11,0,3~FIO
Dejan Ljubičić~~AUT~VOL~MC~1997-10-8~187~D~73~73~21~2028~1767,25,3,1,0,0,0,0,3,0,0,4
Junior Dina Ebimbe~Éric Junior Dina Ebimbe~CAM~PD~~2000-11-21~183~D~73~74~29~2028~1755,42,7,0,1,0,0,0,2,0,0,4
Loris Karius~Loris Sven Karius~ALE~GOL~~1993-6-22~190~D~71~71~1~2028
Edin Džeko~~BOS~ATA~~1986-3-17~193~D~71~73~10~2027~4058,71,23,4,1,0,0,4,7,0,0,7,0,38
Maximilian Wöber~~AUT~ZAG~~1998-2-4~188~E~69~70~39~2027
Kenan Karaman~~TUR~PD~ATA~1994-3-5~189~D~69~69~19~2028
Junior Adamu~Chukwubuike Junior Adamu~AUT~ATA~PD~2001-6-6~182~D~69~70~20~2029~2839,51,7,1,0,0,0,0,4,0,0,6,1
Adil Aouchiche~~AGL~MEI~~2002-7-15~181~D~68~68~24~2030~2024,30,3,0,0,0,0,0,2,0,0,5
Nikola Katić~~BOS~ZAG~~1996-10-10~194~D~68~69~25~2028~2152,25,2,0,2,0,0,0,3,0,0,5,0,1
Ron Schallenberg~~ALE~VOL~~1998-10-6~185~~67~68~6~2027
Johannes Siebeking~~ALE~GOL~~1997-11-1~~~67~68~36~
Satoshi Tanaka~~JAP~VOL~~2002-8-13~175~E~67~68~13~2030~1170,14,1,0,0,0,0,1
Timo Becker~~ALE~ZAG~~1997-3-25~190~D~66~66~5~2029~2668,33,0,0,0,0,0,0,2,0,0,2,0,15
Kevin Müller~~ALE~GOL~~1991-3-15~190~D~66~67~22~~3570,40
Adrian Gantenbein~Adrian Tobias Gantenbein~SUI~LD~~2001-4-18~183~~65~65~17~2028
Soufiane El-Faouzi~~MAR~MC~~2002-7-13~177~~65~66~23~2030
Moussa Sylla~~MLI~PD~ATA~1999-11-25~181~D~64~64~9~2028
Janik Bachmann~Janik Jay Bachmann~ALE~VOL~~1996-5-6~196~~64~64~14~2027
Vitalie Becker~~ALE~LE~~2005-3-3~179~~63~71~33~2030
Hasan Kuruçay~~TUR~ZAG~~1997-8-31~188~D~62~63~4~2027~1726,20,1,0,1,0,0,0,0,0,0,5,1
Bryan Lasme~~FRA~ATA~PD~1998-11-14~194~D~62~62~11~2027
Finn Porath~Finn Dominik Porath~ALE~PD~~1997-2-23~180~D~61~61~27~2027~2241,35,2,0,0,0,0,0,3,2,0,5
Luca Vozar~~ALE~VOL~~2005-1-5~~~59~63~38~
Mertcan Ayhan~~TUR~ZAG~~2006-9-8~190~~58~66~43~2030
Emil Højlund~Emil Winther Højlund~DIN~ATA~~2005-1-4~191~D~54~58~15~2028`);
T('VFB', 84, 'Sebastian Hoeneß', `
Angelo Stiller~Angelo Nicolas Stiller~ALE~VOL~~2001-4-4~183~E~85~85~6~2028~8121,99,6,0,0,0,0,0,21,5,2,11,0,3
Jamie Leweling~Jamie Jaleel Jeremy Leweling~ALE~PD~LD~2001-2-26~184~D~84~85~18~2029~5706,87,16,0,1,0,0,2,15,9,0,10
Bilal El Khannouss~~MAR~MEI~~2004-5-10~180~D~83~87~11~2030~5569,85,11,0,3,0,0,0,13,3,2,16
Ramon Hendriks~~HOL~ZAG~~2001-7-18~189~E~82~83~3~2028~4734,79,0,0,0,0,0,0,4,2,0,9
Deniz Undav~~ALE~ATA~~1996-7-19~179~D~82~83~26~2029~6029,86,41,0,4,0,0,4,22,1,0,14,0,12
Ermedin Demirović~~BOS~ATA~PE~1998-3-25~185~D~81~82~9~2028~5250,89,32,2,7,0,0,1,10,1,0,14,0,4
Finn Jeltsch~Finn Jahn Jeltsch~ALE~ZAG~VOL~2006-7-17~188~D~81~88~29~2030~3479,52,0,0,0,0,0,0,1,0,0,7
Maximilian Mittelstädt~~ALE~LE~ZAG~1997-3-18~180~E~80~80~7~2028~7116,93,8,5,0,0,0,0,17,8,1,14
Jeff Chabot~Julian Jeffrey Gaston Chabot~ALE~ZAG~~1998-2-12~195~E~79~80~24~2028~6767,85,3,0,1,0,0,0,1,0,0,19,1,2
Tiago Tomás~Tiago Barreiros de Melo Tomás~POR~PD~ATA~2002-6-16~180~D~79~79~8~2029~3682,74,14,0,1,0,0,0,4,0,0,12
Chris Führich~Chris Jan Führich~ALE~PE~LE,MEI~1998-1-9~181~D~77~79~10~2028~5434,97,12,0,0,0,0,1,11,2,1,5
Atakan Karazor~~TUR~VOL~~1996-10-13~191~D~77~77~16~2028~6884,90,5,1,0,0,0,1,5,0,0,16,1,80
Dženan Pejčinović~~ALE~ATA~~2005-2-15~188~E~77~81~17~2031~1618,33,11,0,3,0,0,1,1,0,0,1
Josha Vagnoman~Josha Mamadou Karaboue Vagnoman~ALE~LD~ZAG~2000-12-11~187~D~76~76~4~2028~4505,75,4,0,1,0,0,0,6,1,0,8
Luca Jaquez~Luca Antony Jaquez~SUI~ZAG~~2003-6-2~187~D~76~79~14~2029~3199,47,4,0,4,0,0,0,1,0,0,3
Lorenz Assignon~~FRA~LD~~2000-6-22~181~D~76~76~22~2029~4454,69,4,0,1,0,0,1,7,4,0,16,1
Nikolas Nartey~Nikolas Terkelsen Nartey~DIN~MC~~2000-2-22~185~E~76~77~28~2028~1515,39,4,0,0,0,0,0,4,0,0,4,1
Dennis Seimen~~ALE~GOL~~2005-12-1~192~E~74~79~41~2029
Grischa Prömel~~ALE~MC~~1995-1-9~184~D~73~74~21~2029~2054,37,8,0,4,0,0,1,2,1,0,6,0,1
Leo Sauer~~SVK~PE~~2005-12-16~184~D~72~79~44~2031~4415,61,11,1,3,0,0,0,4,2,0,4
Ameen Al-Dakhil~~BEL~ZAG~~2002-3-6~187~D~69~70~2~2028~994,19,0,0,0,0,0,0,0,0,0,1,1
Leonidas Stergiou~~SUI~LD~ZAG~2002-3-3~180~D~68~69~20~2028~1218,25,1,0,0,0,0,0,2,1,0,0,1
Dan-Axel Zagadou~~FRA~ZAG~~1999-6-3~196~E~67~67~23~2027
Fabian Bredlow~~ALE~GOL~~1995-3-2~190~D~66~67~1~2028~630,7
Ertuğrul Yiğit~~ALE~VOL~~2005-2-28~~~64~69~39~
Justin Diehl~~ALE~PE~PD~2004-11-27~174~D~63~67~31~2029
Jarzinho Malanga~Jarzinho Ataide Adriano de Nascimento Malanga~ALE~PE~PD,MEI~2006-7-10~179~D~63~70~43~2028
Marius Funk~~ALE~GOL~~1996-1-1~187~D~60~61~33~2028
Yanik Spalt~Yanik Noah Spalt~AUT~MC~~2007-9-3~184~E~59~69~47~2031`);
T('ARO', 67, 'Vítor Severino', `
Taichi Fukui~~JAP~MC~VOL~2004-7-15~177~D~71~73~8~2028~4719,63,4,0,0,0,0,0,5,0,1,7,1
Lee Hyun-ju~~COR~MEI~PD~2003-2-7~172~D~68~68~14~2028~2024,30,7,0,2,0,0,0,3,1,0,7,2
José Fontán~José Manuel Fontán Mondragón~ESP~ZAG~LE~2000-2-11~183~E~66~67~3~2027~5137,59,3,0,1,0,0,0,3,0,0,18,3,7
Ignacio de Arruabarrena~Ignacio de Arruabarrena Fernández~URU~GOL~~1997-1-16~186~D~66~67~12~2028~1620,18,0,0,0,0,0,0,0,0,0,5
Tiago Esgaio~Tiago Alexandre Sousa Esgaio~POR~LD~~1995-8-1~175~D~66~67~28~2029~4646,54,5,0,2,0,0,0,6,1,0,12,0,23
Naïs Djouahra~~FRA~PE~~1999-11-23~171~D~65~66~7~2027~4082,56,10,0,1,0,0,0,7,0,5,2
Fally Mayulu~Fally N'Dofunsu Mayulu~FRA~ATA~~2002-7-15~193~D~65~65~9~2029
Alfonso Trezza~Alfonso Trezza Hernández~URU~PD~~1999-6-22~166~D~65~66~19~2027~4760,65,14,0,2,0,0,0,5,2,0,6,2
Espen van Ee~~HOL~MC~~2003-7-5~179~D~64~66~6~2029~4365,62,3,0,0,0,0,0,3,0,0,13
Boris Popović~~SER~ZAG~~2000-2-26~189~D~63~64~5~2028~2361,39,1,0,1,0,0,0,0,0,0,4,1,1
Iván Barbero~Iván Martínez Gonzálvez~ESP~ATA~~1998-8-17~187~D~63~63~17~2028~1905,31,8,1,3,0,0,0,2,0,0,5
Mario Climent~Mario Climent Plá~ESP~LE~~2002-1-30~176~~63~64~37~2028
Dylan Nandín~Dylan Alexander Nandín Berrutti~URU~ATA~PE~2002-2-28~181~D~63~64~23~2028~1573,36,4,0,0,0,0,0,3,0,0,4,1
Javi Sánchez~Javier Sánchez de Felipe~ESP~ZAG~~1997-3-14~189~D~62~64~15~2027~3407,42,2,0,0,0,2,0,1,0,0,12,0,26
Mateo Flores~Mateo Flores Lozano~ESP~MC~VOL~2004-4-7~178~E~62~65~21~2029~806,29,0,0,0,0,0,0,1,0,0,4
Brian Mansilla~Brian Nicolás Mansilla Islas~URU~PE~~2002-5-14~176~E~62~63~24~2029~651,32,0,0,0,0,0,0,0,0,0,1
Park Si-hoo~~COR~PE~~1997-12-23~~~62~63~77~
Pablo Gozálbez~Pablo Gozálbez Gilabert~ESP~MEI~~2001-4-30~170~D~61~62~10~2029~1713,45,2,0,1,0,0,0,2,0,0,5
Pedro Santos~Pedro Carvalho Santos~POR~MC~~2000-10-12~183~D~60~61~89~2028~2281,47,0,0,0,0,0,0,1,0,0,9,0,1
Orest Lebedenko~Orest Zinoviyovych Lebedenko~UCR~LE~~1998-9-23~174~E~59~59~18~2028
Martim Duarte~~POR~GOL~~2001-6-20~~~59~59~71~
Miguel Puche~Miguel Puche García~ESP~PE~~2001-4-30~179~D~58~59~11~2028~1214,49,3,0,1,0,0,0,1,0,1,5
Gabriel Rukavina~~CRO~PE~ATA~2004-1-16~180~D~58~61~20~2029~1335,39,3,0,1,0,0,0,1,0,0,4,1
Leo Shahar~Leo Oren Shahar~ING~LD~ZAG~2007-3-18~178~D~57~69~2~2027~~NEW
Jakub Vinarčík~~SVK~GOL~~2005-7-11~202~D~56~58~1~2028
Diogo Monteiro~Diogo Pinheiro Monteiro~POR~ZAG~~2005-1-28~184~D~54~59~4~2028`);
T('VSC', 71, 'Tiago Margarido', `
Alan~Alan de Souza Guimarães~BRA~MEI~~2000-3-8~161~D~72~73~10~2028~5280,65,12,6,0,0,0,0,11,3,5,15,0,1
Oumar Camara~~FRA~PE~PD,ATA~2007-5-11~176~D~71~79~7~2029~1702,33,6,2,1,0,0,0,2,0,0,2
Gonçalo Nogueira~Gonçalo Teixeira Nogueira~POR~MC~VOL~2003-12-28~185~D~71~71~8~2028~1543,26,0,0,0,0,0,0,4,0,0,3
Gustavo Silva~Gustavo da Silva Cunha~BRA~PD~ATA~1999-6-1~180~D~71~71~11~2028~2629,50,16,0,1,0,0,0,3,0,0,7
Beni Mukendi~Benedito Mambuene Mukendi~ANG~MC~VOL~2002-5-21~180~D~71~71~16~2029~3561,56,1,0,0,0,0,0,2,0,0,11
Samu~Fábio Samuel Amorim Silva~POR~MEI~~1996-4-21~170~E~70~70~20~2027~4311,75,13,3,0,0,0,1,5,0,1,9,0,25
Telmo Arcanjo~Telmo Emanuel Gomes Arcanjo~CPV~PD~~2001-6-21~180~E~69~70~18~2027~3067,73,7,0,1,0,0,0,3,2,0,7,1
João Mendes~João Miguel Teixeira Mendes~POR~LE~~2000-4-13~179~E~68~69~13~2028~6596,78,1,1,0,0,0,0,4,2,0,21,1
Toni Borevković~~CRO~ZAG~~1997-6-18~193~D~68~68~21~2027~4907,64,2,0,1,0,0,0,0,0,0,14,1~=Samsunspor
Oliwier Zych~~POL~GOL~~2004-6-28~193~D~68~69~48~2027~2183,25,0,0,0,0,0,0,0,0,0,1~AVL
Tony Strata~Anthony Joseph Patrick Strata~ROM~LD~~2004-9-7~177~D~66~69~23~2029~1672,24,1,0,0,0,0,0,2,0,0,3
Matija Mitrović~~SER~MC~VOL~2004-12-12~182~D~66~69~6~2029~2555,49,4,0,0,0,2,0,3,1,1,5
Miguel Maga~Miguel Ângelo Gomes Ferreira Magalhães~POR~LD~~2002-11-16~175~D~65~66~2~2027~3228,46,0,0,0,0,0,0,1,1,0,8
Miguel Nogueira~João Miguel da Costa Nogueira~POR~PD~~2005-2-27~182~E~64~69~17~2029~797,16,1,0,0,0,0,1
Óscar Rivas~Óscar Rivas Viondi~ESP~ZAG~~2000-3-27~190~D~63~64~4~2028~2777,32,3,0,0,0,0,0,0,0,0,6
Alioune Ndoye~~SEN~ATA~PD~2001-10-5~194~D~63~64~24~2029~1361,37,11,1,5,0,0,1,1,0,0,5
Thiago Balieiro~Thiago Balieiro Lourenço de Carvalho~BRA~ZAG~~2003-2-23~190~D~63~64~28~2029~1201,14,1,0,0,0,0,0,0,0,0,5
Arnel Jakupović~~AUT~ATA~PD~1998-5-29~186~E~62~63~9~2029~4066,56,14,2,2,0,2,0,4,0,0,7
Patrick Ouotro~Vignon Mathieu Patrick Ouotro~CMF~ATA~~2005-9-13~182~D~62~68~29~2030
Yeimar Mosquera~Yeimar Jesús Mosquera Mosquera~COL~ZAG~~2005-2-6~190~~61~66~15~2030
Lohann Doucet~~BFA~VOL~~2002-9-14~180~D~61~61~44~2028
Fabio Blanco~Fabio Blanco Gómez~ESP~PE~~2004-2-18~179~D~61~65~35~2029
Juan Castillo~Juan Diego Castillo Reyes~COL~GOL~~2003-1-13~192~D~60~60~22~2029~1440,16,0,0,0,0,0,0,0,0,0,1
Lucas Furtado~Lucas Furtado dos Santos~BRA~GOL~~2005-3-9~197~D~60~66~98~2028
Victor Andersson~Gabriel Victor David Gonçalves Andersson~SUE~PE~~2004-10-22~174~D~58~62~19~2030~558,16,3,0,1,0,0,0,1,0,0,3
Marco Cruz~Marco Souza Cruz~POR~MEI~~2004-2-23~181~E~57~60~45~2028
Santiago Verdi~Santiago Verdi Oliveira Silva~POR~VOL~~2008-5-5~182~~55~65~56~2031
Francisco Dias~~POR~LE~~2002-10-23~178~E~54~54~82~2029
Rica Rocha~~POR~VOL~~2003-9-7~182~D~54~55~80~2028
Ahmed Sidibé~Ahmed Franck Sidibé~FRA~MC~~2002-2-10~189~E~50~51~5~2027~~VEN`);
T('MOR', 67, 'Vasco Botelho da Costa', `
Dinis Pinto~Dinis Lourenço Casals Namura Borges Pinto~POR~LD~~2000-8-24~178~D~69~71~76~2027~4185,50,3,0,2,0,0,0,7,0,0,16,0,7
Mateja Stjepanović~~SER~VOL~~2004-2-20~185~D~68~73~8~2029~2702,44,1,0,0,0,0,0,0,0,0,8
Rodri~Rodrigo Alonso Martín~ESP~MC~VOL~2003-1-4~172~D~67~68~21~2028~1495,26,3,0,0,0,0,1,3,0,0,6
Maracás~~BRA~ZAG~~1994-4-27~184~D~65~65~26~2029~5060,59,5,0,4,0,0,0,1,0,0,16,1,6
Kiko~Francisco Miguel Teixeira Domingues~POR~LE~~2002-4-16~180~E~65~67~27~2029~1850,27,1,0,1,0,0,0,0,0,0,5
Gilberto Batista~Gilberto Dambi Batista~GNB~ZAG~~2003-12-29~187~D~65~68~66~2029~2262,34,0,0,0,0,0,0,0,0,0,5
Kiko Bondoso~Francisco Miguel Ribeiro Tomé Tavares Bondoso~POR~PE~PD~1995-11-17~169~D~64~65~10~2027~3978,59,2,0,0,0,0,0,5,2,0,1
André Ferreira~André Filipe Magalhães Ribeiro Ferreira~POR~GOL~~1996-5-29~193~D~64~64~13~2028~2745,31,0,0,0,0,0,0,1,0,0,2
João Veloso~João Miguel Fins Veloso~POR~MC~VOL~2005-6-26~186~D~64~67~20~2027~~BEN
Aranha~~BRA~GOL~~2003-4-9~~~61~64~1~2027
Leandro~Leandro Henrique Sousa Santos~POR~LD~~2005-9-28~181~D~61~66~2~2030~527,12,0,0,0,0,0,0,0,0,0,1
Alexandre Parsemain~Alexandre Nicolas Duville-Parsemain~MTQ~ATA~~2003-5-27~185~D~61~63~9~2030
Manuel Mendonça~Manuel Ascenção Bebiano Mendonça~POR~MEI~~2005-3-24~172~E~60~69~7~2030
Yan Maranhão~~BRA~ATA~~2002-9-13~184~D~60~61~99~2029~992,29,4,0,1,0,0,0,1,0,0,7
Landerson~~BRA~PE~~2006-12-12~168~D~60~67~11~2030~1289,29,0,0,0,0,0,0,2,1,0,2
Afonso Vieira~~POR~PD~~2001-7-6~~~59~60~89~
Nile John~Nile Omari Mckenzie John~ING~MC~~2003-3-6~176~D~59~60~23~2029~669,14,0,0,0,0,0,0,1,0,0,3
Álvaro Martínez~Álvaro Martínez Navarro~ESP~LE~~2002-5-4~181~E~58~58~17~2028~833,16,0,0,0,0,0,0,0,0,0,1,1
Tiago Andrade~Tiago Alves Pinto Andrade~POR~PE~~2005-10-21~170~D~58~66~19~2030
Leonardo Vonić~~CRO~ATA~~2003-7-10~185~~58~61~79~2027~~FCP
Kevyn Monteiro~~BRA~ZAG~~2005-9-13~~D~57~63~4~2030
Chipyoka Songa~~ZAM~PD~~2004-9-24~177~~57~60~28~
Michael Dacosta~Michael Dacosta González~ESP~PD~PE~2005-3-5~186~E~57~65~44~2029
Afonso Assis~Afonso Assis Cunha Almeida~POR~VOL~MC~2006-7-15~183~E~56~63~25~2030~897,19,1,0,1,0,0,0,1,0,0,4
Guilherme Liberato~~BRA~VOL~~2001-6-16~184~D~56~57~65~2028
Janderson~José Janderson da Silva Marques~BRA~ZAG~~2005-8-31~189~D~55~60~32~2031
Koby Mottoh~Kendra Koby Reuben Chidiyelum Mottoh~ING~PE~~2006-8-31~~~55~65~77~
Pedro Jesus~~BRA~ZAG~~2005-1-5~~~54~59~31~
Jimi Gower~Jimi Mark Gower~ING~MC~VOL~2004-10-1~181~D~49~51~30~2028`);
T('SCB', 79, 'Franclim Carvalho', `
Pau Víctor~Pau Víctor Delgado~ESP~ATA~PD~2001-11-26~184~D~79~79~10~2030~3687,81,19,1,4,0,0,1,7,0,0,11
Ricardo Horta~Ricardo Jorge da Luz Horta~POR~PE~~1994-9-15~173~D~79~80~21~2028~7913,99,32,4,0,0,1,3,16,1,3,8,1,94
Víctor Gómez~Víctor Gómez Perea~ESP~LD~~2000-4-1~169~D~76~77~2~2030~6928,93,2,0,2,0,0,0,12,4,0,9
Gustaf Lagerbielke~Gustaf Johan Lagerbielke~SUE~ZAG~~2000-4-10~193~D~76~77~14~2030~6640,83,5,0,4,0,0,0,2,0,0,16,1
Bright Arrey-Mbi~Bright Akwo Arrey-Mbi~ALE~ZAG~~2003-3-26~187~E~76~78~26~2029~5227,67,0,0,0,0,0,0,0,0,0,8,1
Jean-Baptiste Gorby~~FRA~MC~~2002-7-25~181~D~76~77~29~2028~5040,85,5,0,0,0,0,0,1,0,0,11
Mario Dorgeles~Maho Yepie Dorgeles Guy-Mario Bocha~CMF~PD~~2004-8-7~177~E~75~79~20~2030~3383,58,7,0,0,0,1,0,5,1,0,3,1
Bernardo~Bernardo Caltabiano Parise Fontes~BRA~GOL~~2002-7-23~196~E~74~74~31~2030~3060,34,0,0,0,0,0,0,0,0,0,1
Demir Ege Tıknaz~~TUR~VOL~~2004-8-17~193~D~74~76~34~2031~3299,57,6,0,1,0,0,0,4,0,0,14
Gabriel Silva~Gabriel Silva Vieira~BRA~PE~PD~2002-3-22~177~D~74~74~11~2031~5578,70,15,2,1,0,2,0,4,1,2,6
Gabri Martínez~Gabriel Martínez Aguilera~ESP~PE~ATA~2003-1-22~185~D~74~76~77~2029~4428,87,10,0,1,0,0,0,8,1,0,12,1
Sikou Niakaté~~MLI~ZAG~~1999-7-10~186~E~73~74~4~2030~4754,59,3,0,0,0,0,0,1,0,0,10,1
Vitor Carvalho~Vitor Carvalho Vieira~BRA~VOL~~1997-5-27~183~D~72~72~6~2028~4183,64,6,0,3,0,0,0,2,0,0,14,1,1
Diogo Travassos~Diogo Martins Travassos~POR~LD~~2004-3-31~176~D~72~77~7~2031~4155,53,6,0,0,0,0,1,3,0,0,7
Jovan Milošević~~SER~ATA~PD~2005-7-31~190~D~72~78~17~2031~2454,47,22,3,1,0,1,2,6,0,0,4
Adrian-Leon Barišić~~BOS~ZAG~~2001-7-19~192~D~71~71~37~2030~3793,47,1,0,1,0,0,0,0,0,0,8
Fran Navarro~Francisco José Navarro Aliaga~ESP~ATA~~1998-2-3~180~D~71~71~9~2029~3071,67,15,1,1,0,0,0,3,0,0,7
Jonas Wind~Jonas Older Wind~DIN~ATA~~1999-2-7~190~D~71~72~19~2029~2555,46,12,1,3,0,0,1,4,0,0,3
Diego Rodrigues~Diego Henrique Oliveira Rodrigues~POR~MC~VOL~2005-5-24~185~D~70~75~50~2030~1405,44,2,0,0,0,0,0,4,1,2,2
Adrian Bajrami~~SUI~ZAG~~2002-4-5~188~E~68~69~44~2031~2841,37,2,0,2,0,0,0,1,0,0,6,0,1
João Moutinho~João Filipe Iria Santos Moutinho~POR~MC~~1986-9-8~170~D~67~68~8~2027~5985,85,2,1,1,0,0,0,5,0,0,13,2,8
Denis Huseinbašić~~BOS~MC~MEI~2001-7-3~184~D~67~68~23~2031~1069,20,0,0,0,0,0,0,0,0,0,3
João Carvalho~João Gonçalo Carapinha Carvalho~POR~GOL~~2004-4-9~192~D~66~69~78~2028
Tiago Sá~Tiago Magalhães de Sá~POR~GOL~~1995-1-11~186~D~61~62~12~2027
Sergio Barcia~Sergio Barcia Laranxeira~ESP~ZAG~~2000-12-31~186~D~59~60~22~2030~1007,14,2,0,2,0,0,0,1,0,0,2
Tommy Marqués~Tomás Noël Marqués Morera~ESP~VOL~~2006-10-30~186~D~58~65~16~2031
João Aragão~João Soares Aragão~POR~PD~~2008-3-24~170~D~53~64~73~2027`);
T('FAM', 72, 'Ricardo', `
Mathias De Amorim~~POR~MC~VOL~2004-12-10~174~D~75~78~14~2028~3538,54,5,0,0,0,0,0,3,1,1,12,1
Lazar Carević~~MNE~GOL~~1999-3-16~195~D~75~75~25~2028~5310,59,0,0,0,0,0,0,0,0,0,5
Leo Realpe~Leonardo Javier Realpe Montaño~EQU~ZAG~~2001-2-26~186~D~72~72~3~2029~2147,29,1,0,1,0,0,0,1,0,0,4,1
Tom van de Looi~~HOL~VOL~MC~1999-7-2~186~D~72~73~6~2027~4501,59,0,0,0,0,0,0,2,0,0,13,0,1
Sorriso~Marcos Vinicios Lopes Moura~BRA~PE~PD~2001-2-23~176~D~72~73~7~2029~4837,62,13,0,3,0,0,1,8,2,1,8
Rodrigo Pinheiro~Rodrigo Pinheiro Ferreira~POR~LD~LE~2002-8-28~183~D~72~72~17~2028~4564,58,3,0,0,0,0,0,4,2,0,10
Patricio Salas~Patricio Salas Quintal~MEX~ATA~PE~2004-2-17~180~E~70~75~33~2027~732,16,2,0,1,0,0,0,1,0,0,2~=CF América
Gil Dias~Gil Bastião Dias~POR~PD~~1996-9-28~183~E~69~69~23~2027~3903,63,9,0,0,0,0,1,10,3,1,16
Óscar Aranda~Óscar Aranda Subiela~ESP~PE~PD~2002-4-29~181~D~69~70~11~2028~2640,34,9,4,0,1,1,0,3,0,0,5
Ivan Zlobin~Ivan Sergeyevich Zlobin~RUS~GOL~~1997-3-7~191~D~66~67~1~2027~1350,15,0,0,0,0,0,0,0,0,0,2,0,2
Pedro Bondo~Pedro Bondo Francisco~ANG~LE~~2004-11-16~172~E~66~70~28~2029~1358,23,1,0,0,0,0,0,1,0,0,6,1
Georgios Koutsias~~GRE~ATA~PD~2004-2-8~180~D~66~70~70~2031~2813,51,13,0,1,0,0,4,4,0,0,6
Gustavo Garcia~Gustavo Garcia dos Santos~BRA~LD~~2002-1-4~169~D~65~66~2~2029~3366,45,0,0,0,0,0,0,3,2,1,7
Leny Meyer~Leny Remo Meyer~SUI~LE~~2004-7-1~182~~65~71~5~2030
Paulo Moreira~Paulo Daniel Valente Moreira~POR~MC~~2000-2-17~178~D~65~66~19~2029~3674,55,4,0,1,0,0,0,2,0,0,10,1,1
Gabriel Cabral~~BRA~GOL~~2003-4-19~196~D~64~67~22~2031
Marcos Peña~Marcos Peña Ocaña~ESP~MC~VOL~2005-1-22~180~D~64~68~8~2029
Roméo Beney~~SUI~PE~PD~2005-1-19~187~D~64~68~18~2030
Finn van Breemen~~HOL~ZAG~~2003-2-25~193~E~63~65~4~2030~705,13,0,0,0,0,0,0,0,0,0,3,1
Umar Abubakar~~NIG~ATA~~2006-2-15~190~D~60~68~9~2030
Pedro Santos~Pedro Miguel Costa Santos~POR~PD~MEI~2003-2-10~178~E~60~61~10~2028~1315,44,2,0,1,0,0,0,3,0,0,6
Tamás Szűcs~~HUN~VOL~~2005-1-16~177~~59~64~21~2031
Matheus Mattara~~BRA~ZAG~~2006-9-1~191~D~59~67~36~2031
Vojin Serafimović~~SER~ZAG~~2005-10-14~190~E~56~62~30~2031~1519,20,1,0,1,0,0,0,1,0,0,3
Mathis Jangéal~~FRA~MEI~~2008-6-24~180~D~54~64~24~2031
Víctor Rofino~Víctor Rofino Gordo~GNB~ZAG~~2002-7-28~185~~52~53~15~2031`);
T('FCP', 86, 'Francesco Farioli', `
Diogo Costa~Diogo Meireles da Costa~POR~GOL~~1999-9-19~186~D~87~87~99~2030~8128,91,0,0,0,0,0,0,0,0,0,3,0,87
Jakub Kiwior~Jakub Piotr Kiwior~POL~ZAG~LE~2000-2-15~189~E~84~84~4~2030~4721,61,1,0,1,0,0,0,2,0,0,6
Samu Aghehowa~Samuel Omorodion Aghehowa~ESP~ATA~PD~2004-5-5~193~D~84~87~9~2029~5295,72,43,11,9,0,0,2,4,0,0,7,1
Victor Froholdt~Victor Mow Froholdt~DIN~MC~VOL~2006-2-25~187~D~83~89~8~2031~6209,90,11,0,1,0,0,0,7,1,0,6
Gabri Veiga~Gabriel Veiga Novas~ESP~MEI~~2002-5-27~184~D~83~83~10~2030~4796,77,13,0,0,0,0,0,15,1,5,14
Alan Varela~Alan Gonzalo Varela~ARG~VOL~MC~2001-7-4~177~D~83~84~22~2030~6009,85,2,1,0,0,0,0,2,0,2,20
Pepê~Eduardo Gabriel Aquino Cossa~BRA~PD~PE,LD~1997-2-24~175~D~80~81~11~2028~5574,86,8,0,2,0,0,1,10,0,0,7
Borja Sainz~Borja Sainz Eguskiza~ESP~PE~~2001-2-21~178~D~80~81~17~2030~2419,45,7,0,1,0,0,1,6,0,0,7
Alberto Costa~Alberto Oliveira Baio~POR~LD~~2003-9-29~186~D~80~82~20~2030~4952,73,2,0,0,0,0,1,13,3,1,17
Santiago Giménez~Santiago Tomás Giménez Zolotarchuk~MEX~ATA~~2001-4-18~185~E~80~81~29~2027~3274,59,23,5,5,0,0,0,8,1,0,8,1~MIL
William Gomes~William Gomes Carvalho Santos~BRA~PD~PE~2006-3-15~171~E~79~86~7~2031~2055,51,13,2,0,1,0,1,1,0,0,9,1
Jan Bednarek~Jan Kacper Bednarek~POL~ZAG~~1996-4-12~189~D~78~78~5~2029~6286,76,4,0,3,0,0,0,0,0,0,17,1,14
Seko Fofana~Seko Mohamed Fofana~CMF~MC~~1995-5-7~185~D~78~78~42~2027~3238,63,5,0,0,0,0,0,1,0,0,6,0,1~=Stade Rennais FC
Nehuén Pérez~Patricio Nehuén Pérez~ARG~ZAG~~2000-6-24~186~D~77~78~18~2029~3711,46,2,0,0,0,0,0,2,0,0,15,1
Pablo Rosario~Cristian Pablo Mañón Paulino~DOM~VOL~~1997-1-7~188~D~76~77~13~2029~4698,70,6,1,2,0,0,0,3,0,0,16,2,9
Francisco Moura~Francisco Sampaio de Moura~POR~LE~~1999-8-16~182~E~76~76~74~2029~5446,72,7,0,3,0,0,1,13,5,0,10,0,4
Hwang In-beom~~COR~VOL~MC~1996-9-20~177~D~76~77~16~2029~4573,64,5,0,1,0,0,0,14,2,3,10
Oskar Pietuszewski~~POL~PE~PD~2008-5-20~179~D~76~87~77~2031~3197,65,7,0,0,1,0,2,4,0,0,6
Souza~João Victor de Souza Menezes~BRA~LE~~2006-6-16~178~E~75~82~33~2027~1786,28,1,0,0,0,0,0,2,2,0,5~TOT
Martim Fernandes~Martim Moreira Moutinho Fernandes~POR~LD~~2006-1-18~183~D~75~83~52~2030~3553,65,1,0,0,0,0,0,8,4,0,10,1
Gabriel Mec~Gabriel Ferreira de Carvalho~BRA~MEI~PE~2008-4-11~173~D~74~85~37~2031~640,14,2,0,0,0,0,1,0,0,0,3
Cláudio Ramos~Cláudio Pires Morais Ramos~POR~GOL~~1991-11-16~183~D~72~73~14~2027~854,10,0,0,0,0,0,0,0,0,0,1,0,4
André Silva~André Miguel Valente da Silva~POR~ATA~~1995-11-6~185~D~72~72~19~2027~2627,55,12,5,1,0,0,0,3,0,0,4
Chris Smalling~Christopher Lloyd Smalling~ING~ZAG~~1989-11-22~194~D~71~72~6~2027~5635,64,4,0,2,0,0,1,1,0,0,4,1
João Afonso~João de Oliveira Afonso~POR~GOL~~2002-5-10~187~~71~72~50~
Zaidu Sanusi~~NIG~LE~~1997-6-13~182~E~70~71~12~2027~1822,34,1,0,0,0,0,0,2,1,0,4
Dominik Prpić~~CRO~ZAG~~2004-5-19~188~E~70~73~21~2030~2323,32,0,0,0,0,0,0,2,1,0,9,1
Vasco Sousa~Vasco José Cardoso Sousa~POR~MC~MEI~2003-4-3~162~D~67~69~15~2030~929,24,1,0,0,0,0,0,1,0,0,3,1`);
T('GIL', 68, 'Luís Pinto', `
Marvin Elimbi~Marvin Adolphe Fabrice Elimbi Gilbert~FRA~ZAG~~2003-2-20~186~D~71~74~4~2029~2865,39,0,0,0,0,0,0,0,0,0,9
Santi García~Santiago García González~ESP~MEI~~2001-8-29~184~D~71~71~10~2028~4125,60,10,0,2,0,0,0,5,0,0,15
Samuel Portugal~Samuel Portugal Lima~BRA~GOL~~1994-3-29~188~D~68~68~94~2028~2430,27
Lucão~Lucas Alexandre Galdino de Azevedo~BRA~GOL~~2001-2-26~190~D~66~66~30~2028~1080,12,0,0,0,0,0,0,0,0,0,1
Ricardo Esgaio~Ricardo de Sousa Esgaio~POR~LD~~1993-5-16~173~D~66~66~47~2028~2668,41,0,0,0,0,0,0,0,0,0,3,1
Murilo Costa~Murilo de Souza Costa~BRA~PD~PE~1994-10-31~176~E~66~66~77~2028~2659,34,11,6,0,0,0,0,4,1,2,3
Diogo Prioste~Diogo Ferreira Prioste~POR~MC~VOL~2004-3-26~179~D~66~68~86~2027~~BEN
Jonathan Buatu~Jonathan Buatu Mananga~ANG~ZAG~~1993-9-27~187~D~65~66~39~2028~4749,54,1,0,1,0,0,0,3,0,0,5,0,5
Mohamed Bamba~Mohamed Aboubakar Ben Mondesir Bamba~CMF~VOL~~2004-10-8~188~E~64~67~8~2027~1054,17,1,0,0,0,0,0,0,0,0,5
Héctor Hernández~Héctor José Hernández Marrero~ESP~ATA~PE~1995-9-14~180~D~64~66~23~2027~596,18,3,0,2,0,0,0,1,0,0,1
Joelson Fernandes~Joelson Augusto Mendes Mango Fernandes~POR~PE~PD~2003-2-28~172~D~63~64~11~2029~3278,58,4,1,0,0,0,1,6,5,0,11
Agustín Moreira~Agustín Nahuel Moreira Morales~URU~PD~ATA~2001-8-14~174~D~63~63~27~2029
Zé Carlos~José Carlos Natário Ferreira~POR~MC~VOL~2001-10-30~181~D~62~62~6~2028~2089,54,0,0,0,0,0,0,0,0,0,8,1
Weverson~Weverson Moreira da Costa~BRA~LE~~2000-7-5~185~E~62~63~26~2028~2116,31,1,0,0,0,0,0,3,2,0,4
David Moreira~David Miguel Madeira Moreira~CPV~ZAG~LE~2004-4-18~177~E~61~65~45~2029
Sergio Bermejo~Sergio Bermejo Lillo~ESP~PD~MEI~1997-8-17~170~E~61~62~17~2027~962,27,1
Walace França~Walace dos Santos França~BRA~ATA~~2005-8-24~187~~59~66~9~~~CAP
Andreas Lausen~Andreas Sejr Lausen~DIN~VOL~~2002-10-15~185~~59~60~12~2030
Tidjany Touré~Tidjany Chabrol Touré~FRA~PE~~2002-7-15~181~D~59~60~7~2029~1551,36,1,0,0,0,0,0,2,0,1,3,1
André Picornell~André Carl Picornell~SUE~GOL~~2004-4-3~191~E~58~61~1~2029
Antonio Espigares~Antonio Espigares Morillas~ESP~ZAG~~2004-9-5~187~D~58~62~3~2029~971,19,1,0,0,0,1,0,1,0,0,2
Martín Fernández~Martín Fernández Benítez~URU~MEI~~2003-6-23~171~E~58~61~32~2029~687,26,1,0,0,0,0,0,1,0,0,2,1
José Silva~José Augusto Silva~POR~LD~~2005-8-20~180~D~57~61~2~2029
Guilherme Gomes~Guilherme Henrique Bernardineli Gomes~BRA~MEI~~2006-2-2~181~D~57~66~19~2030
Mohamed Kaba~~MLI~ATA~~2005-2-2~~~54~59~99~
Bassco Soyer~Bassco Soyer Cantella~PER~PE~PD~2006-10-17~172~D~52~59~88~2028
Gil Martins~~POR~MEI~~2006-5-12~180~D~51~57~20~2028
Gonçalo Maia~~POR~MC~~2005-11-30~173~D~48~54~82~2028
Arthur Tchaptchet~~FRA~ZAG~~2006-5-10~190~D~47~52~95~2027`);
T('RIO', 69, 'Vasco Seabra', `
Cezary Miszta~~POL~GOL~~2001-10-30~193~D~74~75~1~2027~4216,47,0,0,0,0,0,0,0,0,0,7,0,5
Andreas Ntoi~Andreas Richardos Ntoi~GRE~ZAG~VOL~2003-2-2~190~D~72~75~5~2028~4331,55,1,0,0,0,0,0,2,0,0,13
Diogo Nascimento~Diogo André Santos Nascimento~POR~MC~~2002-11-2~166~D~71~72~90~2027~1379,24,1,0,0,0,0,0,3~=Olympiacos Pireu
Marios Vrousai~~GRE~LD~LE~1998-7-2~183~D~69~70~17~2027~5078,62,2,0,0,0,0,0,5,1,1,9,1,39
Pedro Amaral~Pedro Miguel Gaspar Amaral~POR~LE~~1997-8-25~178~E~68~68~24~2028~4255,56,0,0,0,0,0,0,4,1,0,7,0,1
Zé Carlos~José Carlos Teixeira Lopes dos Reis Gonçalves~POR~LD~~1998-7-31~177~D~67~68~2~2028~5179,63,0,0,0,0,0,0,0,0,0,12,0,34
Jalen Blesa~Jalen Aleix Miller Blesa~ESP~ATA~PE~2001-2-24~187~D~67~68~11~2030
Diogo Bezerra~Diogo Bezerra de Oliveira~BRA~PD~~2002-7-16~186~D~66~67~7~2030~3627,45,5,0,1,0,0,3,11,1,1,7
Nelson Abbey~Nelson Ighodaro Abbey~ING~ZAG~~2003-8-28~187~E~65~66~6~2028~2783,35,0,0,0,0,0,0,1,1,0,5
Brandon Aguilera~Brandon Aguilera Zamora~CRC~MC~MEI~2003-6-28~179~E~65~68~10~2027~2780,45,4,0,0,0,2,0,1,0,1,8
Jakub Brabec~~TCH~ZAG~~1992-8-6~186~D~64~64~14~2027~4389,52,2,0,2,0,0,0,0,0,0,10,0,2
Francisco Petrasso~~ARG~ZAG~~2002-1-28~191~D~64~65~23~2028~1858,30,1,0,1,0,0,0,0,0,0,8,1
Gustavo Mancha~Gustavo Teixeira Lopes da Conceição~BRA~ZAG~~2004-7-25~188~E~64~69~39~2027~2995,35,0,0,0,0,0,0,0,0,0,8,2~=Olympiacos Pireu
Tamble Monteiro~Tamble Ulisses Folgado Monteiro~GNB~ATA~PD~2000-11-15~191~D~63~64~9~2030~667,13,0,0,0,0,0,0,1,0,0,2
Simón García~Simón García Valero~COL~ZAG~~2005-1-11~189~D~63~68~3~2031~540,6,0,0,0,0,0,0,0,0,0,2,0,1
Dario Špikić~~CRO~PD~PE~1999-3-22~182~D~63~64~77~2028~2894,53,5,0,0,0,0,1,4,1,0,2
Tamás Nikitscher~~HUN~VOL~MC~1999-11-3~193~D~62~62~44~2029~2232,40,1,0,1,0,0,0,1,0,0,7,1
Ryan Guilherme~Ryan Guilherme da Silva Pae~BRA~MC~VOL~2002-12-7~188~D~62~62~8~2030~470,15,0,0,0,0,0,0,0,0,0,3,1
Roland Galčík~~SVK~VOL~~2001-7-13~173~~61~61~30~
Georgios Liavas~~GRE~VOL~ZAG~2001-2-12~181~D~61~61~54~2029~2496,48,1,1,0,0,0,0,3,0,1,6,0,14
João Tomé~João Tomé Esteves Baptista~POR~LD~~2003-2-12~185~D~60~61~20~2027~1435,35,0,0,0,0,0,0,1,0,0,4
Caike~~BRA~ZAG~~2002-6-8~~~60~60~68~
Tobías Medina~~ARG~PE~~2004-3-3~180~E~59~63~27~2028
Vitor Hugo~Vitor Hugo Batista Araújo de Mendonça~BRA~GOL~~2001-7-27~185~~59~59~32~2030
Ennio van der Gouw~~HOL~GOL~~2000-2-14~195~D~59~60~99~2029~900,10,0,0,0,0,0,0,0,0,0,1
Miguel Patrício~~POR~MC~~2003-4-19~~~59~61~79~
Sebastian Clemmensen~Sebastian Senna Hounou Clemmensen~TOG~ATA~PE~2003-9-1~183~E~59~61~80~2030~1246,25,6,0,0,0,0,0,6,0,0,2
Radek Šiler~~TCH~ATA~~2004-9-10~187~D~58~62~21~2031
Julien Lomboto~Julien Lomboto Lompombi~FRA~ZAG~~2002-5-13~192~D~56~57~13~2029
Malik Sellouki~~FRA~PD~MEI,PE~2000-3-21~177~D~55~56~19~2029`);
T('ALV', 69, 'Sérgio Ferreira', `
Chiquinho~Francisco Jorge Tavares Oliveira~POR~PE~~2000-2-5~179~D~72~74~10~2028~1747,31,2,1,0,0,0,0,4,2,0,7
Matheus França~Matheus França de Oliveira~BRA~MEI~PE~2004-4-1~178~D~72~77~26~2027~496,25,1,0,1,0,0,0,0,0,0,1~CRY
Bastien Meupiyou~Ndemeni Bastien Chefren Meupiyou Menadjou~FRA~ZAG~~2006-3-19~191~E~71~78~33~2028~2709,31,0,0,0,0,0,0,0,0,0,5,1
Figueiredo~Lucas Figueiredo dos Santos~BRA~PE~PD~2001-8-14~178~D~71~72~22~2028~1888,27,6,0,1,0,0,0,2,1,0,3
Francisco Chissumba~Francisco Edgar Chissumba Rodrigues~POR~LE~~2005-5-29~180~E~70~76~55~2027~3088,37,0,0,0,0,0,0,1,1,0,6~SCB
Zé Rafael~José Rafael Vivian~BRA~MC~VOL~1993-6-16~175~D~70~72~93~2027~2028,32,2,0,1,0,0,0,1,0,0,7,0,1
André Vidigal~André Filipe Cunha Vidigal~ANG~PE~PD~1998-8-17~176~D~65~66~7~2029
Jhonatan~Jhonatan Luiz da Siqueira~BRA~GOL~~1991-5-8~189~D~64~64~91~2027~720,8,0,0,0,0,0,0,0,0,0,1
Vasco Moreira~~POR~VOL~~2001-5-7~180~D~63~64~8~2028
Dawda Camara~Dawda Camara Sankharé~MTN~ATA~~2002-11-4~190~D~63~64~19~2030
Matheus Mendes~Matheus Mendes Werneck de Oliveira~BRA~GOL~~1999-3-10~194~D~63~64~31~2028~900,10,0,0,0,0,0,0,0,0,0,1
Nabil Touaizi~Nabil Zoubdi Touaizi~MAR~PD~LD~2001-2-1~183~D~62~62~2~2028~2849,34,1,1,0,0,0,0,5,2,1,7
Sergi Gómez~Sergi Gómez Solà~ESP~ZAG~~1992-3-28~185~D~62~62~21~2027~3334,44,0,0,0,0,0,0,0,0,0,3,0,36
Ian Luccas~Ian Luccas Baroni Boetto~BRA~VOL~~2003-2-11~184~D~62~68~25~2030
Yaya Bojang~~GAM~ZAG~~2004-9-10~192~D~61~63~4~2030~1280,23,0,0,0,0,0,0,3,0,0,7,1
Diogo Spencer~Diogo Filipe Spencer Marques~POR~LD~~2004-4-17~178~D~61~66~20~2028~1240,20,1,0,0,0,0,0,2,0,0,2
Óscar Torrellas~~ESP~LE~~1997-12-16~~~61~61~77~
Sabit Abdulai~~GAN~VOL~MC~1999-5-11~185~D~61~62~5~2028~1234,18,0,0,0,0,0,0,1,0,0,4,1
Tiago Octávio~~POR~MEI~~1997-12-7~~~60~61~90~
Julián Martínez~José Julián Martínez Crisanto~HON~ZAG~~2003-12-1~185~E~59~61~3~2029~663,11,0,0,0,0,0,0,0,0,0,1
Cédric Nuozzi~Cédric Jean-Luc Nuozzi~BEL~PE~PD~2006-1-30~177~D~59~65~11~2028~905,26,1
Isaac James~~NIG~LE~~2004-8-28~175~E~59~64~12~2027~1306,19,0,0,0,0,0,0,2,1,0,3
Rayan Lucas~Rayan Lucas Marques de Souza~BRA~VOL~~2005-1-3~185~D~59~66~35~2030
Davy Gui~Davy Jean Carl Kamon Gui~CMF~MC~~2006-6-15~185~D~57~65~6~2030~682,29,1,0,0,0,0,0,1,0,0,3
Vivaldo Semedo~Vivaldo Leandro Semedo Moura De Sousa~POR~ATA~~2005-1-28~192~E~57~62~9~2027~~=FC Watford
Toni Tamarit~Toni Tamarit Tamarit~ESP~LD~~2005-11-22~187~~57~64~27~2030
Steven Baseya~~FRA~ZAG~~2005-1-14~189~D~56~61~14~2028~604,13,0,0,0,0,0,0,0,0,0,1
Mofe Jemide~Eyimofe Uyighosa John Jemide~ING~ZAG~~2006-11-8~187~~56~66~24~2030
Ikker Julian~~BEL~ZAG~~2004-2-5~~~55~59~15~
André Paulo~André Filipe Eusébio Paulo~POR~GOL~~1996-12-18~188~D~54~54~23~2027`);
T('CPI', 66, 'Filipe Coelho', `
Patrick Sequeira~Patrick Gilmar Sequeira Mejías~CRC~GOL~~1999-3-1~190~D~73~73~1~2027~5498,62,0,0,0,0,0,0,0,0,0,7,1
André Gomes~André Nogueira Gomes~POR~GOL~~2004-10-20~182~E~70~71~31~2030~2250,25,0,0,0,0,0,0,0,0,0,4
Jérémy Livolant~~FRA~PD~PE~1998-1-9~175~D~68~70~29~2027~4590,59,7,1,0,0,0,1,12,4,1,4,2
João Rego~João Pedro Seno Luís Rego~POR~MEI~~2005-6-20~183~D~68~74~70~2027~~BEN
João Goulart~João Pedro Goulart Silva~POR~ZAG~~2000-1-27~191~D~65~66~4~2027~4757,58,3,0,1,0,0,0,0,0,0,8,0,3
Lawrence Ofori~~GAN~MC~VOL~1998-6-28~181~D~65~66~80~2027~2651,42,1,0,0,0,0,0,2,0,0,2
JP~João Pedro Murilo de Paula Morais~BRA~MC~VOL~2005-4-19~176~D~65~70~98~2030
Seba Pérez~Sebastián Pérez Cardona~COL~VOL~~1993-3-29~175~D~64~64~24~2027~3595,56,1,0,0,0,0,0,0,0,0,12,2,24
Khaly~Domingos José Gabriel Bandeira~ANG~ZAG~~2003-11-27~192~~63~68~3~2027
Henrique Araújo~Henrique Pereira Araújo~POR~ATA~~2002-1-19~182~D~63~63~9~2029~1170,34,6,3,1,0,0,0,2,0,0,3
Kaique Rocha~Kaique Rocha Lima~BRA~ZAG~~2001-2-28~195~D~63~64~27~2028~497,6,1,0,1
David Sousa~David Sousa Albino~BRA~ZAG~~2001-7-4~190~E~63~63~43~2028~2265,26,2,0,2,0,0,0,0,0,0,13
Rochinha~Diogo Filipe Costa Rocha~POR~PE~~1995-5-3~169~D~62~62~10~2027~906,23,0,0,0,0,0,0,0,0,0,4
Evans Maurin~~FRA~ATA~PE~2001-3-30~179~E~62~62~17~2029~727,14,1,0,0,0,0,1,1,0,0,5
Abdu Conté~Abdu Cadri Conté~POR~LE~ZAG~1998-3-24~183~E~61~61~5~2028~1845,32,0,0,0,0,0,0,2,1,0,3
Gabi~Márcio Gabriel Ferreira Pereira~POR~MC~~2000-4-18~~~61~62~8~2029
Aymen Zouin~~MAR~PD~~1999-9-2~~~61~61~21~2027
Benjamin Pauwels~~BEL~PE~PD~2004-10-29~181~D~61~64~77~2027~569,12,1~=CD Leganés
Lipe~Felipe Florencio da Silva~BRA~ZAG~~2002-2-19~188~E~60~61~44~2027~~FCP
Abdu Dafé~~POR~MEI~~1998-10-4~~~60~61~59~
Cassiano~Cassiano Dias Moreira~BRA~ATA~~1989-6-16~185~D~60~61~90~2028~3876,57,16,6,0,0,0,2,2,0,0,9,1,5
André Geraldes~André Geraldes de Barros~POR~LD~~1991-5-2~180~D~59~60~18~2027~3326,52,0,0,0,0,0,0,1,0,0,13,0,16
Pedro Rosas~Pedro Silva Rosas~POR~LE~~2000-11-28~189~E~58~59~75~2029~635,9,0,0,0,0,0,0,0,0,0,3
Ivan Mandić~~CRO~GOL~~2003-3-10~196~E~58~58~95~2029
Alassana Jatta~~GAM~ATA~~1999-1-12~192~D~57~57~20~2030
Kevin Prieto~~URU~ZAG~~2004-3-3~~~56~60~19~
Mo Salah~Mohamed Salah El Boukammiri~BEL~MEI~PD~2004-5-27~180~E~55~58~11~2030
Selvi Clua~Selvi Clua Oya~ESP~VOL~MC~2005-1-29~189~E~54~60~16~2027~582,9~=UD Almería`);
T('EST', 71, 'Leandro Pires', `
Yanis Begraoui~~MAR~ATA~PD~2001-7-4~179~D~77~78~14~2028~4653,68,31,7,1,0,0,0,4,0,0,2
João Carvalho~João António Antunes Carvalho~POR~MEI~~1997-3-9~172~D~73~74~12~2027~5114,61,12,0,0,1,0,0,14,1,1,13,1,34
Jordan Holsgrove~Jordan William Holsgrove~ESC~VOL~MC~1999-9-10~180~E~72~73~10~2028~5219,61,2,0,0,0,1,0,11,4,5,14,0,1
Rafik Guitane~~AGL~PD~MEI~1999-5-26~170~E~72~72~99~2027~2740,53,3,0,0,0,0,0,9,2,0,3
Ricard Sánchez~Ricard Sánchez Sendra~ESP~LD~~2000-2-22~175~D~69~70~2~2027~2179,29,2,0,0,0,0,0,4,0,0,10
Joel Robles~Joel Robles Blázquez~ESP~GOL~~1990-6-17~197~D~68~69~1~2028~5400,60,0,0,0,0,0,0,0,0,0,5
Nail Omerović~~BOS~PE~PD~2002-10-20~174~D~67~68~11~2029~4529,62,12,0,0,0,1,0,5,1,0,14
Stelios Andreou~~CHP~ZAG~~2002-7-24~188~D~67~67~25~2027~3489,45,1,0,0,0,0,0,0,0,0,6,1~=Widzew Lodz
Xeka~Miguel Ângelo da Silva Rocha~POR~MC~VOL~1994-11-10~185~D~66~66~8~2028~1600,26,2,0,0,0,0,0,1,0,0,7
Ferro~Francisco Reis Ferreira~POR~ZAG~~1997-3-26~191~D~64~64~4~2027~3047,45,2,0,2,0,0,0,0,0,0,10
Antef Tsoungui~~BEL~ZAG~~2002-12-30~185~D~63~64~5~2030~1416,25,0,0,0,0,0,0,0,0,0,8
Pedro Carvalho~Pedro Maria Salgueiro Costa Pessoa Carvalho~POR~LD~~2003-2-14~176~D~62~64~22~2028~2007,45,0,0,0,0,0,0,3,1,0,7
Jordan Arnolin~Jordan Miguel Silva Arnolin~POR~ZAG~VOL,LE~2000-8-16~183~~62~62~42~
André Lacximicant~André Filipe Ferreira Lacximicant~POR~PE~~2001-5-19~188~E~62~63~7~2028~2199,49,8,0,0,0,0,1,5,1,0,8
Roko Jurišić~~CRO~LE~~2001-9-28~173~E~61~62~21~2029~3686,47,3,0,0,0,0,0,4,0,0,8,1
Fernando Medrano~Fernando Medrano Gastañaga~ESP~LE~~2000-3-26~172~E~59~59~3~2028
Axel Camblan~~FRA~PD~ATA~2003-8-30~169~D~59~60~9~2029
Martin Turk~~SVN~GOL~~2003-8-21~191~E~58~58~16~2028
Milan Robin~~FRA~VOL~~1999-11-24~186~~58~58~44~2029
Khayon Edwards~~ING~ATA~~2003-9-12~180~D~58~60~~2028
Tiago Parente~Tiago Parreira Parente~POR~LE~~2004-1-14~178~E~58~62~19~2029~504,15,1,0,0,0,0,0,0,0,0,3
Fabrício Garcia~Fabrício Garcia Andrade~CPV~PD~~2001-5-4~172~E~58~58~98~2028~1510,37,1,0,0,0,0,0,0,0,0,4
Luís Gomes~~POR~MEI~~2004-4-24~172~D~56~59~80~2028
Diogo Dias~~POR~GOL~~2003-6-17~188~D~55~56~23~2027
Xavi Sintes~Xavier Sintes Egea~ESP~MC~VOL~2001-8-5~191~D~54~54~6~2027
Ismael Sierra~Ismael Sierra Arnal~ESP~ZAG~~2003-3-17~192~D~54~56~15~2027
Samuel Amissah~Samuel Kweku Sarsah Amissah~ING~ZAG~~2007-3-7~184~D~54~62~35~2027~~FUL
Peixinho~André Tiago Ramos das Neves~POR~PD~~2004-5-23~185~E~53~56~17~2028
Tiago Brito~Tiago Araújo Brito~POR~VOL~~2004-4-16~190~D~53~55~90~2029
Israel Salazar~Israel Salazar Píriz~ESP~ATA~PD~2003-5-10~177~D~52~54~38~2028`);
T('AVI', 63, 'Bruno Pinheiro', `
Mohamed Bouldini~~MAR~ATA~~1995-11-27~187~D~71~71~9~2027
André Clóvis~André Clóvis Silva Filho~BRA~ATA~PD~1997-11-21~186~D~68~69~33~2028
Juan Soriano~Juan Soriano Oropesa~ESP~GOL~~1997-8-23~185~D~66~66~12~2028~990,11,0,0,0,0,0,0,0,0,0,1,1
Álvaro Zamora~Álvaro José Zamora Mata~CRC~PE~PD~2002-3-9~180~D~65~65~10~2027~483,20,2,0,1,0,0,0,0,0,0,4,1~=Aris Thessaloniki
Valery Fernández~Valery Fernández Estrada~ESP~PD~LD,PE~1999-11-23~179~D~63~64~17~2027
Hugo Gambor~~CAF~ZAG~~2002-12-30~186~D~62~62~82~2027~1688,26,1,0,0,0,0,0,0,0,0,5
Anthony Correia~Anthony Paulo Rodrigues Correia~FRA~ZAG~~1999-9-6~185~D~61~62~41~2027
Robinho~Ricardo Alexandre Ribeiro Vieira~POR~LD~~1997-7-31~171~D~60~61~75~2027
André Ceitil~André Filipe Castanheira Ceitil~POR~VOL~~1995-3-11~184~D~59~59~6~2027
Cihan Kahraman~~TUR~VOL~~1998-10-8~175~~59~59~8~2027
Lorougnon Gohi~~CMF~PE~~1997-12-13~~~59~60~47~
Matheus Sampaio~~BRA~GOL~~1999-10-21~~~58~59~58~
Soufiane Messeguem~Soufiane Messegeuem~ALE~VOL~~2001-2-5~180~~58~58~14~2028
João Guilherme~João Guilherme de Souza Crispim~BRA~PD~~2000-10-30~180~~58~58~31~2029
Pedro Barcelos~Pedro Henrique Barcelos Silva~BRA~ZAG~~1996-1-19~188~~57~57~5~2027
Rúben Pereira~Rúben Filipe Gomes Pereira~POR~ZAG~~1998-4-19~193~~57~58~44~2027
Andro Babić~~CRO~VOL~~2004-9-8~181~~57~63~29~2030
Igor Milioransa~~BRA~ZAG~~1996-9-12~185~~57~57~66~2027
Tomás Domingos~Tomás Caldas Januário Carvalho Domingos~POR~LD~~1999-5-1~175~D~56~57~21~2027
Tomás Silva~~POR~MC~~2002-5-16~~~56~56~55~
Ewerton~Ewerton Ferreira da Silva~BRA~GOL~~1998-5-7~190~~56~57~98~~~BSC
Nikos Michelis~Nikolaos Michelis~GRE~ZAG~~2001-3-23~192~E~56~57~2~2028
Paulinho~Paulo Rafael Pereira Araújo~POR~ATA~PE~1999-9-21~186~D~56~57~77~2027~1123,20,7,0,0,0,0,1,1,0,0,2~=Wieczysta Krakow
Luís Silva~Luís Manuel da Costa Silva~POR~MC~VOL~1992-9-29~184~E~54~56~7~2027~468,8,0,0,0,0,0,0,0,0,0,3,0,6
Alejandro Mestanza~Alejandro García Mestanza~ESP~MEI~~2004-12-7~177~D~54~59~45~2029
Cristian Ferreira~Cristian Ezequiel Ferreira~ARG~MC~~1999-9-12~172~D~54~55~18~2027
Nils Mortimer~Nils Mortimer Moreno~ESP~PD~~2001-6-11~178~E~54~54~22~2028
Miguel Ángel Brau~Miguel Ángel Brau Blánquez~ESP~LE~~2001-12-27~183~E~52~53~3~2027~~COV
Gustavo Costa~Gustavo Abreu Costa~POR~LE~~2005-9-15~180~~51~56~57~2029`);
T('SPT', 86, 'Paulo Fonseca', `
Maximiliano Araújo~Maximiliano Javier Araújo Vilches~URU~LE~PE~2000-2-15~176~E~84~84~20~2030
Gonçalo Inácio~Gonçalo Bernardo Inácio~POR~ZAG~~2001-8-25~185~E~84~85~25~2030~6401,78,8,0,6,0,0,0,6,0,0,10,1,11
Rodrigo Zalazar~Rodrigo Zalazar Martínez~URU~MEI~~1999-8-12~178~D~83~84~17~2031~5221,74,30,13,1,0,0,0,16,4,1,14,1
Luis Suárez~Luis Javier Suárez Charris~COL~ATA~~1997-12-2~185~D~83~85~97~2030~4088,51,38,8,3,0,0,0,8,0,0,10
Zeno Debast~Zeno Koen Debast~BEL~ZAG~VOL~2003-10-24~191~D~82~84~6~2029~4185,64,1,0,0,0,0,0,6,1,1,8
Geny Catamo~Geny Cipriano Catamo~MOC~PD~~2001-1-26~172~E~82~82~10~2029~5848,87,15,1,0,0,0,0,8,5,1,5
Rui Silva~Rui Tiago Dantas da Silva~POR~GOL~~1994-2-7~191~E~81~81~1~2028~7290,81,0,0,0,0,0,0,0,0,0,7
Sergi Altimira~Sergi Altimira Clavell~ESP~MC~VOL~2001-8-25~188~D~80~81~5~2031~5248,93,4,0,0,0,0,0,4,0,0,10
Fotis Ioannidis~Fotios Ioannidis~GRE~ATA~~2000-1-10~187~D~79~79~7~2030~3577,63,14,5,3,1,0,0,3,0,0,7,0,29
Eduardo Quaresma~Eduardo Filipe Quaresma Coimbra Simões~POR~ZAG~~2002-3-2~184~D~79~79~72~2031~3556,53,3,0,2,0,0,0,2,0,0,6,0,1
Iván Fresneda~Iván Fresneda Corraliza~ESP~LD~LE~2004-9-28~182~D~78~82~22~2028~4033,60,4,0,1,0,0,1,1,0,0,10
Ibrahima Ba~~SEN~ZAG~~2005-5-26~190~D~76~80~55~2031~1757,23,1,0,0,0,0,0,1,0,0,4
João Simões~João Pedro Arnauth Barrocas Simões~POR~MC~MEI~2007-1-6~178~E~75~85~8~2030~2231,45,1,0,0,0,0,0,2,0,0,6
Georgios Vagiannidis~~GRE~LD~~2001-9-12~182~D~75~76~13~2030~4038,62,1,0,0,0,0,0,8,1,0,13,1,1
Luis Guilherme~Luis Guilherme Lira dos Santos~BRA~PD~PE~2006-2-9~175~E~75~83~31~2030~981,33,1
Nuno Santos~Nuno Miguel Gomes dos Santos~POR~LE~PE~1995-2-13~176~E~72~73~11~2027~624,15,1,0,0,0,0,0,1,0,0,1
Nestory Irankunda~~AUS~PD~PE~2006-2-9~165~D~72~81~19~2031~1155,17,1,0,0,0,0,0,3,0,0,5
Issa Doumbia~~ITA~MC~VOL~2003-10-16~187~D~72~73~77~2031~1047,26,2,0,0,0,0,1
Kaique Pereira~Kaique Pereira Azarias~BRA~GOL~~2003-4-16~190~D~69~69~30~2031~3060,34,0,0,0,0,0,0,0,0,0,4
Rafael Nel~Rafael Ferreira Nel~POR~ATA~~2005-4-3~182~D~69~73~9~2029
Pedro Lima~Pedro Lima Barros~BRA~MC~VOL~2003-3-27~184~E~69~70~21~2031~2689,46,6,1,2,0,0,0,2,0,0,6
Silas Andersen~Silas Sinan Erhen Thorup Andersen~DIN~VOL~~2004-6-13~190~D~66~71~4~2031~3445,41,7,1,5,0,0,0,3,0,0,18,1
Moncef Zekri~~MAR~LE~~2008-9-20~172~E~66~76~18~2031~831,16,0,0,0,0,0,0,0,0,0,1
Jesse Derry~Jesse Shaun Derry~ING~PE~~2007-6-30~188~~65~75~28~2027~~CHE
Diego Callai~Diego Callai Silva~BRA~GOL~~2004-7-18~190~D~65~68~41~2030
Rodrigo Dias~Rodrigo Miguel Amores Dias~POR~LD~LE~2005-7-12~179~E~65~69~50~2028
Eduardo Felicíssimo~~POR~VOL~~2007-1-8~187~D~63~74~73~2030
Flávio Gonçalves~Flávio Ferreira Gonçalves~POR~MEI~PE~2007-5-30~176~D~63~73~58~2030`);
T('BEN', 85, 'Marco Silva', `
Anatoliy Trubin~Anatoliy Volodymyrovych Trubin~UCR~GOL~~2001-8-1~199~D~83~83~1~2028~8910,99,1,0,1,0,0,0,0,0,0,5
Tomás Araújo~Tomás Lemos Araújo~POR~ZAG~~2002-5-16~187~D~83~84~44~2031~5936,76,2,0,1,0,0,0,5,1,0,5,0,1
Heorhiy Sudakov~Heorhiy Viktorovych Sudakov~UCR~MEI~PE~2002-9-1~177~D~82~82~10~2029~5969,80,19,3,1,0,0,0,11,1,5,6,0,2
Vangelis Pavlidis~Vangélis Pavlídis~GRE~ATA~~1998-11-21~186~D~82~82~14~2029~7690,103,56,17,7,0,0,1,18,3,0,9
Andreas Schjelderup~Andreas Rædergård Schjelderup~NOR~PE~PD~2004-6-1~177~D~82~86~21~2028~3649,75,13,2,0,0,0,1,11,0,2,3
Fredrik Aursnes~~NOR~MC~~1995-12-10~180~D~81~82~8~2029~7914,96,7,0,0,0,0,1,15,3,3,6
João Palhinha~~POR~VOL~~1995-7-9~190~D~81~82~36~2030~3902,70,7,0,0,0,0,1,3,0,0,15,1
Leandro Barreiro~Leandro Barreiro Martins~LUX~MC~VOL~2000-1-3~174~D~80~80~18~2029~4546,88,10,0,1,0,0,1,8,0,0,10
Dodi Lukébakio~Dodi Lukébakio Ngandoli~BEL~PD~~1997-9-24~187~E~79~80~11~2030~4501,64,13,1,0,0,0,3,6,0,2,6,1
Jhon Durán~Jhon Jader Durán Palacios~COL~ATA~~2003-12-13~185~E~79~80~22~2027~3162,67,24,2,4,0,0,1,2,0,0,16,3~=Al-Nassr FC
Souffian El Karouani~~MAR~LE~~2000-10-19~178~E~79~79~34~2027~7104,84,5,0,0,0,1,0,25,9,10,11~=Al-Qadsiah FC
Jakub Kamiński~Jakub Piotr Kamiński~POL~PE~LE~2002-6-5~179~D~79~81~13~2031~4408,62,7,0,0,0,0,1,7,1,1,6
Samuel Dahl~Samuel Elias Dahl~SUE~LE~PE~2003-3-4~171~E~78~80~26~2031~5448,71,2,0,0,0,0,0,6,2,1,6
Gianluca Prestianni~Gianluca Prestianni Gross~ARG~PD~PE~2006-1-31~166~D~78~85~25~2029~2407,51,3,0,0,0,0,2,5,2,0,13,2
Alessandro Circati~~AUS~ZAG~~2003-10-10~190~D~77~79~3~2031~3655,43,1,0,0,0,0,0,0,0,0,8,0,4
Enzo Barrenechea~Enzo Alan Tomás Barrenechea~ARG~VOL~~2001-5-22~187~D~77~78~5~2030~5083,73,3,0,1,0,0,0,2,0,0,15
Claudio Echeverri~Claudio Jeremías Echeverri~ARG~MEI~PD~2006-1-2~171~D~77~81~30~2027~953,31,2,0,0,0,1,0,1,0,0,6~MCI
Rafa Silva~Rafael Alexandre Fernandes Ferreira da Silva~POR~ATA~MEI,PD~1993-5-17~170~D~76~76~27~2028~6369,79,26,0,1,0,0,6,13,2,0,7
Alexander Bah~Alexander Hartmann Bah~DIN~LD~~1997-12-9~183~D~75~75~6~2029~2494,36,3,0,1,0,0,0,2,0,0,6
Clément Lenglet~Clément Nicolas Laurent Lenglet~FRA~ZAG~~1995-6-17~186~E~74~75~2~2027~4717,60,3,0,0,0,0,0,3,0,0,19,2~ATM
Manu Silva~Manuel Jorge Silva~POR~VOL~~2001-6-12~190~D~74~74~16~2030~1657,40,4,1,1,0,0,0,3,0,0,6
Samuel Soares~Samuel Jumpe Soares~POR~GOL~~2002-6-15~190~D~71~72~24~2028~450,5,0,0,0,0,0,0,0,0,0,1
Daniel Banjaqui~Daniel Armando Fonseca da Silva Banjaqui~POR~LD~~2008-3-24~184~D~67~78~58~2031
Anísio Cabral~Anísio Cláudio Fernandes Reis Cabral~POR~ATA~~2008-2-15~187~E~67~78~72~2031
José Neto~José Pedro Formoso Neto~POR~LE~~2008-4-19~184~E~64~77~62~2031
Gabriel Índio~Gabriel dos Santos Queiroz~BRA~ZAG~~2008-7-26~186~~60~71~33~2031
Diogo Ferreira~Diogo José de Nazaré e Jesus Ferreira~POR~GOL~~2007-2-10~191~E~59~67~50~2027`);
T('EAM', 67, 'Pepa', `
Jeremy Arévalo~Jeremy Alberto Arévalo Mera~EQU~ATA~~2005-3-19~182~E~72~77~29~2027~~VFB
Léo Linck~Leonardo Matias Baiersdorf Linck~BRA~GOL~~2001-3-3~195~D~70~71~24~2027~1485,17,0,0,0,0,0,0,0,0,0,1~BOT
Stefan Leković~~SER~ZAG~~2004-1-9~192~D~67~71~5~2029~3158,41,4,0,1,0,0,0,1,0,0,6,1,1
Joan Jordán~Joan Jordán Moreno~ESP~MC~~1994-7-6~183~D~67~68~19~2028~1760,32,5,3,0,0,0,0,2,0,1,5,1
Luan Patrick~Luan Patrick Wiedthäuper~BRA~ZAG~~2002-1-20~190~D~67~67~30~2028~2686,31,0,0,0,0,0,0,0,0,0,4,1
Rafa Soares~Luís Rafael Soares Alves~POR~LE~~1995-5-9~177~E~66~66~55~2028~3994,53,1,0,0,0,0,0,5,4,0,9
Ianis Stoica~Ianis Ilie Stoica~ROM~PE~PD~2002-12-8~180~D~65~65~10~2028~3278,58,12,2,0,0,1,1,5,0,1,7
Lovro Zvonarek~~CRO~MEI~~2005-5-8~180~D~65~70~14~2029~2460,39,3,0,0,0,0,0,3,0,1,5
Abraham Marcus~Abraham Ayomide Marcus~NIG~PD~~2000-1-2~178~E~63~64~99~2028~2575,31,5,0,1,0,0,0,5,1,0,2,1
Lucas Mincarelli~Lucas Mincarelli Davin~FRA~LE~~2004-1-5~180~E~62~65~3~2029~715,10,1,0,1
Bernardo Schappo~~BRA~ZAG~~1999-3-22~191~E~61~62~4~2028~2056,26,0,0,0,0,0,0,0,0,0,6
Atanas Chernev~Atanas Atanasov Chernev~BUL~ZAG~~2002-3-25~195~D~61~61~79~2028~1018,15,0,0,0,0,0,0,0,0,0,4
Vuk Pavićević~~MNE~MEI~~1998-10-25~~~61~62~18~
Robinho~Robson Lucas Oliveira Botelho~BRA~MC~VOL~2002-8-7~180~D~60~61~8~2028~932,23,0,0,0,0,0,0,1,1,0,5
Yang Si-Woo~~COR~PD~~1999-9-12~~~59~60~41~
Emerson Vanga~~FRA~MC~~2000-8-8~~~59~60~71~
Bénito~~FRA~PD~~2000-7-22~~~59~59~93~
Kevin Höög Jansson~Kevin Nils Lennart Höög Jansson~SUE~VOL~ZAG~2000-9-29~190~E~58~59~6~2028~1641,25,1,0,0,0,0,0,0,0,0,8
Jefferson Encada~Jefferson Anilson Silva Encada~GNB~LD~~1998-4-17~188~D~58~59~17~2028~1542,26,0,0,0,0,0,0,2,1,0,7
René Mitongo~René Mitongo Muteba~BEL~ATA~PD~2008-1-18~187~~58~70~49~2027~~=Trabzonspor
Tom Moustier~~FRA~MC~~2002-5-2~185~D~58~59~28~2028
Diogo Pinto~Diogo de Carvalho Pinto~POR~GOL~~2004-6-18~195~D~57~58~51~2028
Max Scholze~~ALE~LD~~2005-4-30~184~D~56~62~21~2028~819,12,0,0,0,0,0,0,0,0,0,2
Eddy Doué~~CMF~VOL~MC~2005-12-11~180~D~56~61~39~2028~812,14,1,0,0,0,0,0,0,0,0,4
Rodrigo Dudok~Rodrigo Dudok Rivero~URU~PE~~2007-7-23~175~~55~65~11~2027~~=Racing Club de Montevideo
David Grilo~~POR~GOL~~1996-8-13~184~D~54~55~22~2028
Leandro Antonetti~Leandro Antonetti López~PUR~ATA~~2003-1-13~189~E~54~54~37~2028
Henrique Poniewas~~BRA~ATA~~2006-9-25~193~D~53~61~72~2027
Santiago Serra~Santiago Ferreira e Serra~POR~VOL~~2005-1-4~185~~52~56~78~
Alisson Souza~~BRA~PE~~2005-4-11~~D~48~52~80~2028`);
T('MTM', 63, 'João Pereira', `
Nilton Varela~Nilton Varela Lopes~POR~LE~PE~2001-5-25~182~E~64~65~5~2028~2275,29,0,0,0,0,0,0,2,2,0,4
Igor Julião~Igor de Carvalho Julião~BRA~LD~~1994-8-23~173~D~63~63~2~2027
Raphael Guzzo~Raphael Gregório Guzzo~POR~MC~MEI~1995-1-6~177~D~63~64~14~2027
Gábor Szalai~Gábor Sándor Szalai~HUN~ZAG~~2000-6-9~191~E~63~64~22~2027~929,14,1,0,1,0,0,0,0,0,0,2~=Ferencvárosi TC
Enrique Zauner~Enrique Manuel Peña Zauner~VEN~PE~MEI~2000-3-4~177~~62~63~7~2027
Maxime Dominguez~~SUI~MEI~~1996-2-1~173~E~62~62~8~2027~1942,37,0,0,0,0,0,0,1,0,0,5
Martín Tejón~Martín Tejón Fauli~ESP~PD~MEI~2004-4-12~165~D~62~65~10~2027
Paulo Henrique~Paulo Henrique Rodrigues Cabral~POR~LE~~1996-10-23~182~D~62~62~23~2027~2210,25,3,0,2,0,0,0,2,1,0,9
Fran Vieites~Francisco Barbosa Vieites~ESP~GOL~~1999-5-7~196~E~61~63~30~2028~1440,16,0,0,0,0,0,0,0,0,0,2
Gonçalo Tabuaço~José Gonçalo Macedo Tabuaço~POR~GOL~~2001-3-11~188~~60~61~1~2027
Vladan Danilović~~BOS~VOL~~1999-7-27~183~D~60~62~18~2027
Yellu Santiago~Jesús Santiago Pérez~ESP~MC~VOL~2004-5-25~192~D~60~62~25~2027~764,32,0,0,0,0,0,0,0,0,0,5~=Hellas Verona
Rafael Fernandes~Rafael Tavares Gomes Fernandes~POR~ZAG~~2002-6-28~191~D~59~60~4~2027~~=LOSC Lille
Kimiss Zavala~Kimiss Rabelina Zavala~MOC~GOL~~2004-5-8~186~~59~66~34~
Nathanael Ogbeta~Nathanael Simeon Ogbeta~ING~LE~~2001-4-28~184~~59~59~3~2028
Mons Bassouamina~Mons Rogeani André Bassouamina~CGO~PD~~1998-5-28~172~~59~59~12~2027
José Melro~José Miguel Reis Melro~POR~PE~~2004-5-26~177~~58~64~9~2027
Simo Bouzaidi~Mohamed Bouzaidi Diouri~MAR~PD~~1999-11-16~171~~58~58~11~2028
Francisco Silva~~POR~MC~~2002-5-26~~~58~59~16~
Francisco Gomes~Francisco Tomás Aguiar Gomes~POR~PD~~2004-4-14~175~D~58~65~20~2027
Bryan Limbombe~Bryan Michael Limbombe Ekango~BEL~PD~PE~2001-5-14~172~D~58~59~35~2028~1810,42,1,0,0,0,0,0,4,0,1,1
Nélio Batista~~POR~MC~~2000-8-16~~~58~59~68~
Samuel Bamba~~ALE~PD~PE~2004-2-13~179~D~57~61~27~2029
Tomás Tavares~Tomás Franco Tavares~POR~LD~VOL~2001-3-7~182~D~56~57~15~2029~1448,26,0,0,0,0,0,0,1,1,0,2
Adrián Butzke~Adrián Butzke Benavides~ESP~ATA~~1999-3-30~193~D~56~56~17~2027~505,11,0,0,0,0,0,0,1,0,0,2
Romain Correia~Romain Rodrigues Correia~POR~ZAG~~1999-9-6~187~D~56~57~44~2027
Ibrahim Alani~Ibrahim Akitunde Alani~NIG~MC~~2006-7-29~175~D~56~63~21~2029
Maurice Boakye~Maurice Osei Boakye~ALE~PD~~2004-9-1~179~~56~62~90~2029
Rodrigo Andrade~Rodrigo Marcos Rodrigues Andrade~POR~VOL~MC~2001-11-24~180~D~54~55~6~2027
Israel Ayuma~~NIG~MC~~2005-8-8~185~~54~60~66~2027~794,17,1,0,0,0,0,0,0,0,0,1~=NK Istra 1961`);
T('CDN', 66, 'Alexandre Santos', `
Igor Liziero~Igor Matheus Liziero Pereira~BRA~ZAG~VOL~1998-2-7~175~E~76~77~28~2028~2346,28,0,0,0,0,0,0,4,1,1,6
Zé Vitor~José Vitor Lima Cardoso~BRA~ZAG~~2001-2-9~189~E~68~69~38~2027~5506,62,6,0,2,0,0,0,1,0,0,20,3
José Gomes~José Manuel Mendes Gomes~POR~LE~~1996-7-20~185~E~65~66~5~2027~4752,56,4,0,0,0,0,0,6,2,0,6
Matheus Dias~Matheus dos Santos Dias~BRA~VOL~~2002-5-9~187~D~65~66~6~2030~4288,58,0,0,0,0,0,0,3,0,0,14,1
Wesley Gasolina~Wesley David de Oliveira Andrade~BRA~LD~~2000-3-13~170~D~65~66~52~2028
Ulisses~Ulisses Wilson Jeronymo Rocha~BRA~ZAG~~1999-9-28~186~D~63~64~4~2028~2876,35,2,0,0,0,0,0,0,0,0,8,2
Song Min-kyu~~COR~PE~PD~1999-9-12~181~D~63~64~12~2028~2084,31,7,0,3,0,0,0,5,1,0,4
Léo Santos~Leonardo Rodrigues dos Santos~BRA~ZAG~~1998-12-9~186~D~63~64~34~2027~3488,47,4,0,4,0,0,0,2,0,0,15,0,1
Renato Marin~Renato Bellucci Marin~ITA~GOL~~2006-7-10~190~D~62~68~1~2027~~=Paris Saint-Germain
Njoya Abdel~~CAM~PE~~1997-12-10~~~62~63~29~
William Kokolo~William Joseph Gabriel Kokolo~FRA~LE~PE~2000-6-9~180~~61~62~21~2027~~=Hannover 96
Filipe Soares~Filipe Miguel Barros Soares~POR~MEI~MC~1999-5-20~180~D~61~62~22~2027~1351,39,2,0,0,0,0,0,1,0,0,8
Daniel de la Cruz~Daniel Isaí de la Cruz de la Cruz~EQU~PE~~2004-3-6~~~61~67~2~2027~~LDU
Allen Obando~Allen Aldair Obando Ayoví~EQU~ATA~PD~2006-6-13~189~D~60~67~9~2027~~=Inter Miami CF
Stavros Gavriil~~CHP~PD~PE~2002-1-29~178~E~60~61~11~2029~626,22,1,0,0,0,0,0,1,1
João Gonçalves~João Pedro Oliveira Gonçalves~POR~GOL~~2000-11-5~188~D~60~61~13~2028~900,10
Daniel Júnior~Daniel de Melo Araújo Júnior~BRA~MEI~~2002-5-9~177~E~60~60~10~2030~741,17,0,0,0,0,0,0,1,0,1,3
Chiheb Labidi~~TUN~MC~VOL~2001-6-1~190~E~59~59~15~2027~2029,46,2,0,1,0,0,0,1,0,0,10,1
Matchoi Djaló~Matchoi Bobó Djaló~POR~MEI~~2003-4-10~180~D~59~60~20~2028~799,28,0,0,0,0,0,0,1,0,0,1
Pablo Ruan~~BRA~PD~~2003-2-1~181~D~59~60~99~2030~860,23,0,0,0,0,0,0,0,0,0,3,1
Joel Silva~Joel Filipe Organista da Silva~POR~MC~VOL~2003-2-11~185~E~58~59~26~2029~2783,48,2,0,0,0,0,0,1,0,1,5
Miguel Baeza~Miguel Baeza Pérez~ESP~MEI~~2000-3-27~177~E~58~59~8~2027~1013,19,2,0,0,0,0,0,0,0,0,1
Fernando Nava~Fernando Nava Ortega~BOL~PD~~2004-6-8~184~D~58~61~17~2030
Danel Dongmo~Danel Jordan Dongmo~CAM~MC~~2001-1-31~182~E~58~59~31~2029~2154,27,0,0,0,0,0,0,1,0,0,4
Markus Jensen~Markus Gustav Jensen~DIN~PE~MEI~2005-7-15~184~D~55~61~7~2030
Ivanildo Fernandes~Ivanildo Jorge Mendes Fernandes~CPV~ZAG~~1996-3-26~193~E~55~57~14~2027
Mateus Iseppe~Mateus José Iseppe~BRA~MEI~~2006-5-2~178~D~55~62~23~~~CAM
Josué~Josué Souza dos Santos~BRA~MC~VOL~2005-4-25~170~D~54~60~~2030
Kevyn~~BRA~GOL~~2005-7-1~192~D~53~57~50~2030
Francisco Gonçalves~Francisco Adriano Baptista Gonçalves~POR~ZAG~~2004-3-5~188~D~53~57~33~2029`);
T('SCL', 67, 'Petit', `
MT~Matheus Nunes Fagundes de Araújo~BRA~ZAG~LE~2001-3-1~185~E~70~72~32~2028~4008,52,2,0,2,0,0,0,1,0,0,8
Pedro Ferreira~Pedro Miguel Dinis Ferreira~POR~VOL~~1998-1-5~183~D~69~71~6~2028~4068,71,0,0,0,0,0,0,4,1,0,13
Vinícius Lopes~Vinícius Lopes da Silva~BRA~PD~PE~1999-5-7~180~D~68~69~70~2028~4319,69,16,0,0,0,0,0,2,0,0,16
Gonçalo Paciência~Gonçalo Mendes Paciência~POR~ATA~~1994-8-1~184~D~65~66~9~2028~695,18,3,0,1,0,0,0,0,0,0,3
Lucas Soares~Lucas Soares de Almeida~BRA~LD~~1998-5-4~174~D~65~65~42~2029~4047,63,0,0,0,0,0,0,2,0,0,13,2
Brenner Lucas~Brenner Lucas Gonçalves Santos~BRA~PD~~2002-1-2~171~D~65~65~10~2028~1467,33,0,0,0,0,0,0,1,0,0,2
Lucas França~Lucas Oliveira de França~BRA~GOL~~1996-1-19~194~D~64~65~1~2028~3556,40,0,0,0,0,0,0,0,0,0,7,0,1
João Vasconcelos~João de Vasconcelos Faria Gonçalves~POR~MEI~~2005-2-26~180~E~64~70~17~2029
Djé Tavares~José Luís Rocha Tavares~CPV~MC~VOL~2003-6-2~178~D~62~64~8~2030~1042,26,0,0,0,0,0,0,1,0,0,9
Emanuel Moreira~Emanuel Moreira Fernandes~POR~ZAG~~2003-3-23~190~~61~65~21~2029
Afonso Duarte~~POR~ATA~~2002-5-19~~~60~60~18~
Fredy~~POR~MC~~2002-5-10~~~60~60~25~
Neneca~Hélio Miguel Júnior~BRA~GOL~~2003-8-27~192~D~59~60~12~2030
Dani Borges~Daniel Borges da Silva~BRA~VOL~~2003-4-6~183~~59~59~41~2030
Pedro Pacheco~Pedro Jorge Pacheco Seabra~POR~ZAG~~1997-1-27~187~D~58~58~4~2028
Guilherme Romão~Guilherme Kennedy Romão~BRA~LE~~1997-10-7~179~E~58~59~5~2027~889,12,0,0,0,0,0,0,1,1~ACG
Welinton Torrão~Welinton Macedo dos Santos~BRA~PD~PE~1999-6-30~183~D~58~59~11~2028~669,18,1,0,1,0,0,0,2,0,0,1
Sorriso~~BRA~ATA~~2003-4-23~~~58~61~99~
Henrique Silva~Henrique Fernandes da Silva~BRA~ZAG~~2005-10-17~188~D~57~62~3~2027~1045,14,0,0,0,0,0,0,0,0,0,5
Vitinho~Vitor Hugo Amorim de Assis~BRA~MC~MEI~2004-2-18~173~E~57~61~22~2029
Fernando~Luis Fernando Santos Oliveira~BRA~PD~ATA~2005-4-12~175~D~56~61~7~2030~583,11,1,0,0,0,0,0,2,1
Léo Jacó~Leonardo Gomes da Silva Jacó~BRA~ATA~PD~2005-4-6~~E~56~64~73~2030
Ythallo~Ythallo Rykelm Rodrigues de Oliveira~BRA~ZAG~~2004-7-22~193~D~55~59~19~2029
Kamika~~POR~ZAG~~2004-3-2~~~55~59~85~
Tiago Ribeiro~Tiago Miguel Hora Ribeiro~POR~MC~VOL~2002-3-14~185~E~54~54~20~2029`);
T('RIV', 79, '', `
Thiago Almada~Thiago Ezequiel Almada~ARG~PE~MEI~2001-4-26~171~D~79~79~23~2029~3004,63,6,0,0,0,1,1,6,0,0,7,1
Mauro Arambarri~Mauro Wilney Arambarri Rosa~URU~MC~~1995-9-30~175~D~78~78~8~2028~6100,74,16,5,4,0,1,0,2,0,0,17,0,1
Ángel Correa~Ángel Martín Correa Martínez~ARG~ATA~MEI,PD~1995-3-9~171~D~78~78~10~2029~2694,64,14,1,1,0,0,3,13,1,1,8,1,1
Santiago Beltrán~~ARG~GOL~~2004-10-4~190~E~76~79~41~2029~1394,16
Aníbal Moreno~Aníbal Ismael Moreno~ARG~VOL~MC~1999-5-13~178~D~75~76~6~2027~3372,48,0,0,0,0,0,0,3,1,0,11
Lucas Beltrán~~ARG~ATA~PE,MEI~2001-3-29~176~D~75~76~18~2027~4225,77,9,2,3,0,0,0,7,1,0,7~FIO
Francisco Ortega~Francisco Gabriel Ortega~ARG~LE~~1999-3-19~177~E~74~75~3~2029~4966,62,1,0,0,0,0,0,4,3,0,8
Lautaro Rivero~Lautaro Ruben Rivero Cruz~ARG~ZAG~~2003-11-1~185~E~74~75~13~2029~1868,21,1,0,0,1,0,0,1,0,0,6
Lucas Martínez Quarta~~ARG~ZAG~~1996-5-10~183~D~73~73~28~2028~3092,40,6,0,5,0,0,0,0,0,0,12,2,14
Gonzalo Montiel~Gonzalo Ariel Montiel~ARG~LD~~1997-1-1~175~D~73~74~29~2028~2646,37,6,3,3,0,0,0,4,3,0,8,1
Sebastián Driussi~~ARG~ATA~MEI,PE~1996-2-9~180~D~73~74~9~2028~1165,18,6,0,2,0,0,0,1,0,0,2
Rafael Santos Borré~Rafael Santos Borré Maury~COL~ATA~~1995-9-15~174~D~73~73~19~2029~2887,50,7,1,1,0,0,1,3,0,0,5,1,2
Fausto Vera~Fausto Mariano Vera~ARG~VOL~~2000-3-26~176~D~72~73~15~2027~2128,30,1,0,1,0,0,0,0,0,0,5,1~CAM
Tobías Andrada~Tobías Luciano Andrada~ARG~MC~MEI~2007-2-2~181~D~72~82~50~2030~1350,15,1,0,0,0,0,0,0,0,0,4
Giovanni González~Giovanni Alessandro González Apud~URU~LD~ZAG~1994-9-20~173~D~71~71~20~2027~3467,61,0,0,0,0,0,0,4,3,0,12,1
Tomás Galván~Tomás Ezequiel Galván~ARG~MEI~MC~2000-4-11~172~D~71~72~26~2028~1311,18,2,0,0,0,0,0,1
Nicolás Otamendi~Nicolás Hernán Gonzalo Otamendi~ARG~ZAG~~1988-2-12~183~D~71~72~30~2027~8722,103,11,1,9,0,0,0,4,0,0,19,2,97
Juan Carlos Portillo~~ARG~ZAG~VOL~2000-5-18~182~D~70~71~5~2028~457,6,0,0,0,0,0,0,0,0,0,2
Marcos Acuña~Marcos Javier Acuña~ARG~LE~~1991-10-28~172~E~70~71~21~2027~1763,22,0,0,0,0,0,0,4,2,1,11
Santiago Espíndola~~ARG~MC~~2003-4-8~~~69~72~27~
Ezequiel Centurión~Ezequiel Ignacio Centurión~ARG~GOL~~1997-5-18~184~D~68~69~33~
Tobías Ramírez~Tobías Emanuel Ramírez Cardozo~ARG~ZAG~~2006-11-11~185~D~67~76~2~2029
Agustín Ruberto~Agustín Fabián Ruberto~ARG~ATA~~2006-1-14~184~D~63~70~32~2027
Juan Cruz Meza~~ARG~MEI~~2008-3-14~183~D~61~73~24~2028
Facundo González~Facundo Martín González~ARG~ZAG~~2006-4-3~180~E~61~69~31~2028
Lautaro Pereyra~Lautaro Víctor Ezequiel Pereyra~ARG~MEI~PE~2008-3-28~176~~57~69~25~
Lucas Silva~Lucas Gabriel Silva~ARG~VOL~MC~2007-2-26~173~D~52~61~44~2028`);
T('BOC', 77, 'Rodolfo Arruabarrena', `
Leandro Paredes~Leandro Daniel Paredes~ARG~VOL~~1994-6-29~182~D~76~77~5~2028~3096,49,6,5,0,0,1,0,5,1,1,15,0,14
Milton Delgado~~ARG~VOL~~2005-6-16~166~D~75~80~18~2029~1391,21,0,0,0,0,0,0,2,0,0,5
Sebastián Villa~Sebastián Villa Cano~COL~PE~~1996-5-19~179~D~75~76~22~2030~1662,20,2,1,0,0,0,1,8,3,2,4,0,18
Álvaro Montero~Álvaro David Montero Perales~COL~GOL~~1995-3-29~200~D~73~74~1~2030~1440,16
Lautaro Di Lollo~Lautaro Federico Di Lollo~ARG~ZAG~~2004-3-10~187~D~73~76~2~2029~1492,18,1,0,1,0,0,0,0,0,0,6
Miguel Merentiel~Miguel Ángel Merentiel Serrano~URU~ATA~~1996-2-24~176~D~73~73~16~2027~1370,24,10,0,1,0,0,1,5,1,0,2,0,4
Adam Bareiro~Adam Fernando Bareiro Gamarra~PAR~ATA~~1996-7-26~184~D~73~73~28~2028~1609,31,10,1,3,0,0,0,3,0,0,11,1
Santiago Ascacíbar~Santiago Lionel Ascacíbar~ARG~VOL~~1997-2-25~170~D~73~74~25~2029~1481,19,6,0,0,0,0,0,0,0,0,8,0,7
Tomás Aranda~Tomás Leandro Aranda~ARG~MEI~PE~2007-5-9~172~D~72~82~10~2029~644,13,1,0,0,0,0,0,2,0,0,2
Ayrton Costa~Ayrton Enrique Costa~ARG~ZAG~~1999-7-12~179~E~72~73~32~2028~2709,33,0,0,0,0,0,0,1,0,0,11
Lautaro Blanco~Lautaro Emanuel Blanco~ARG~LE~~1999-2-19~176~E~71~71~3~2028~1884,22,1,0,0,0,0,1,1,1,0,2
Leandro Lozano~Leandro Nicolás Lozano Fernández~URU~LD~~1998-12-19~169~D~71~72~17~2030~1814,21,1,0,0,0,0,0,3,1,0,3
Enner Valencia~Enner Remberto Valencia Lastra~EQU~ATA~PD~1989-11-4~177~D~71~72~30~2027~1324,27,3,0,1,0,0,0,0,0,0,6,1,4
Marco Pellegrino~~ARG~ZAG~~2002-7-18~184~E~70~71~26~2029~1097,13,1,0,1,0,0,0,0,0,0,2
Milton Giménez~~ARG~ATA~~1996-8-12~184~D~70~71~9~2027~699,15,7,1,1,0,0,0,1,0,0,3
Williams Alarcón~Williams Héctor Alarcón Cepeda~CHI~MC~MEI~2000-11-29~176~D~69~71~15~2028~606,11,0,0,0,0,0,0,1,0,0,3
Malcom Braida~Malcom Nahuel Braida~ARG~LE~~1997-5-17~175~D~69~69~27~2028~1122,15,2,0,0,1,0,0,1,0,0,2,0,5
Carlos Palacios~Carlos Enrique Palacios Núñez~CHI~MEI~~2000-7-20~180~D~69~69~7~2029~795,10,3,0,0,0,0,0,2,0,0,2
Tomás Belmonte~~ARG~VOL~~1998-5-27~178~D~69~70~8~2028~1341,19,0,0,0,0,0,0,0,0,0,4
Alan Velasco~Alan Agustín Velasco~ARG~PE~PD~2002-7-27~167~D~69~69~20~2028~724,14,2,0,0,0,0,1,2,0,0,1
Leandro Brey~Leandro Leonel Brey~ARG~GOL~~2002-9-21~191~D~67~67~12~2029
Ángel Romero~Ángel Rodrigo Romero Villamayor~PAR~PD~~1992-7-4~177~D~66~66~11~2026~1455,36,0,0,0,0,0,0,1,0,0,3,1,11
Rodrigo Battaglia~Rodrigo Andrés Battaglia~ARG~VOL~ZAG~1991-7-12~187~D~66~67~6~2027~789,10,2,0,1,0,0,0,0,0,0,3
Dylan Gorosito~Dylan Tomás Gorosito~ARG~LD~~2006-2-3~173~~60~68~24~2030
Nicolás Figal~Jorge Nicolás Figal~ARG~ZAG~~1994-4-3~180~D~59~60~4~2027
Facundo Herrera~Facundo Ezequiel Herrera~ARG~ZAG~~2006-7-11~183~~57~65~42~2028
Leonel Flores~Leonel Benjamín Flores~ARG~ATA~~2007-2-6~175~~56~65~19~2029
Camilo Rey Domenech~~ARG~VOL~~2006-3-10~177~D~55~61~23~2029
Javier García~Javier Hernán García~ARG~GOL~~1987-1-29~180~D~53~53~13~2026`);
T('RAC', 75, 'Sebastián Romero', `
Adrián Martínez~Adrián Emmanuel Martínez~ARG~ATA~~1992-7-2~180~E~75~75~9~2028
Facundo Cambeses~Facundo Nicolás Cambeses~ARG~GOL~~1997-4-9~185~D~75~76~25~2027~1680,19,0,0,0,0,0,0,0,0,0,2
Marco Di Césare~Marco Genaro Di Cesare~ARG~ZAG~~2002-1-30~186~D~73~74~3~2027~1712,21,2,0,1,0,0,0,0,0,0,8,1
Valentín Carboni~~ARG~MEI~~2005-3-5~185~E~73~79~21~2027~925,27,2,0,0,0,0,0,0,0,0,4~INM
Leonel Pérez~Leonel Ulises Pérez~ARG~VOL~~2004-8-9~186~D~72~76~33~2027~1277,17,0,0,0,0,0,0,0,0,0,7~GRE
Gastón Lodico~Gastón Andrés Lodico~ARG~MC~VOL~1998-5-28~162~D~71~71~20~2029~1615,21,3,0,0,0,0,0,1,0,0,2
Matko Miljević~Matko Mijael Miljevic~EUA~MEI~~2001-5-9~170~D~71~72~10~2029~1076,19,5,3,0,0,0,0,0,0,0,7,1
Matías Zaracho~Federico Matías Javier Zaracho~ARG~MEI~~1998-3-10~174~D~70~71~11~2028~699,20,2,0,1,0,0,0,2,1,0,2
Matías Pérez~Matías Damián Pérez~ARG~ZAG~~1999-3-3~185~D~69~70~2~2030~1530,17,2,0,1,0,0,0,0,0,0,6,0,2
Ezequiel Cannavo~~ARG~LD~~2002-6-12~178~D~69~71~4~2027~2042,23,1,0,1,0,0,0,1,1,0,3~DYJ
Duván Vergara~Duván Andrés Vergara Hernández~COL~PE~~1996-9-9~173~D~69~70~7~2028
Juan Barinaga~Juan Ignacio Barinaga~ARG~LD~~2000-10-10~182~D~69~69~14~2027~796,10,0,0,0,0,0,0,0,0,0,3~BOC
Alfonso Espino~Luis Alfonso Espino García~URU~LE~~1992-1-5~172~E~69~69~18~2028~3498,64,5,0,0,0,0,1,3,2,0,10,1
Nazareno Colombo~Nazareno Fernández Colombo~ARG~ZAG~~1999-3-20~182~D~69~70~23~2027~1001,16,0,0,0,0,0,0,0,0,0,4
Matías Tagliamonte~Matías Nicolás Tagliamonte~ARG~GOL~~1998-2-19~195~E~68~69~30~2026
Tomás Conechny~José Tomás Conechny~ARG~PE~MEI~1998-3-30~170~E~68~69~17~2029~1702,40,4,0,4,0,0,0,2,1,0,10
Ulises Ortegoza~Diego Ulises Ortegoza~CHI~VOL~~1997-4-19~180~D~67~67~16~2029~1080,19,2,0,1,0,0,0,3,0,0,7
Francisco Gómez~~ARG~GOL~~2004-4-6~187~D~66~72~1~2027
Mateo Martínez~~ARG~ZAG~~2001-6-24~~~66~66~38~
Lautaro Díaz~Lautaro Ariel Díaz~ARG~ATA~PD~1998-5-21~181~D~65~66~32~2027~1345,29,4,0,1,0,0,1,2,0,0,2~CRU
Matías Kranevitter~Claudio Matías Kranevitter~ARG~VOL~~1993-5-21~178~D~65~66~5~2027~1972,27,1,0,0,0,0,0,0,0,0,6,1
Alejandro Tello~~ARG~MC~~2003-4-3~~~63~66~46~
Ignacio Rodríguez~Ignacio Agustín Rodríguez~ARG~PE~~2002-2-22~178~E~63~64~19~2028
Elías Torres~~ARG~ATA~~2001-3-2~186~D~63~63~22~2029~526,6,4,2,0,0,0,0,2,1,0,4
Adrián Fernández~~ARG~MEI~~2001-5-20~183~D~61~62~24~2029~681,15,1,0,0,0,0,0,1,0,0,1,1
Marcos Rojo~Faustino Marcos Alberto Rojo~ARG~ZAG~~1990-3-20~186~E~59~60~6~~975,13,1,0,0,0,0,0,0,0,0,5,1
Alan Forneris~~ARG~VOL~~2005-1-28~184~D~58~64~8~2029
Gonzalo Escudero~~ARG~ZAG~~2007-4-1~180~E~42~50~43~2029`);
T('IND', 71, 'Jadson Viera', `
Rodrigo Rey~~ARG~GOL~~1991-3-8~190~D~73~73~33~2026~2250,25,0,0,0,0,0,0,0,0,0,1,0,25
Santiago Montiel~Santiago Gabriel Montiel~ARG~PD~PE,LD~2000-11-22~166~E~71~72~7~2028~907,17,1,0,0,0,0,0,1,0,0,3,1
Matías Abaldo~Matías Ezequiel Abaldo Menyou~URU~PE~PD~2004-4-2~172~D~71~74~19~2029
Santiago Arias~Santiago Arias Naranjo~COL~LD~~1992-1-13~178~D~70~70~4~2027~2474,37,0,0,0,0,0,0,2,2,0,4
Santiago Mele~Santiago Andrés Mele Castañero~URU~GOL~~1997-9-6~185~D~70~71~77~2027~~=CF Monterrey
Franco Calderón~Franco Ezequiel Calderón~ARG~ZAG~~1998-5-13~187~~69~70~2~2027~~UCH
Chimy Ávila~Luis Ezequiel Ávila~ARG~ATA~PD~1994-2-6~172~D~68~69~6~2028~2463,62,7,1,0,0,1,1,5,0,1,13,1
Juan Miguel Arrayago~~ARG~LE~~1997-12-27~~~68~69~35~
Sebastián Valdez~Sebastián Anibal Váldez~ARG~ZAG~~1995-11-6~191~D~68~68~36~2027~1785,22,0,0,0,0,0,0,0,0,0,4,1
Leonardo Godoy~Leonardo Ezequiel Godoy~ARG~LD~~1995-4-28~173~D~67~67~29~2028~1036,15,0,0,0,0,0,0,0,0,0,3
Maximiliano Meza~Maximiliano Eduardo Meza~ARG~PD~PE~1992-12-15~181~D~67~68~8~2027~692,10,1,0,1,0,0,0,0,0,0,4
Felipe Tempone~~ARG~PD~~1999-9-22~~~67~67~34~
Luciano Cabral~Luciano Javier Cabral Melgarejo~CHI~MEI~~1995-4-26~170~D~66~66~10~2027~683,17,3,0,0,0,0,1,1,0,0,4,1
Facundo Zabala~Facundo Gabriel Zabala~ARG~LE~~1999-1-2~172~E~66~66~22~2028~1381,17,0,0,0,0,0,0,1,0,0,6
Iván Marcone~Iván José Marcone~ARG~VOL~MC~1990-6-3~183~D~66~67~23~2026~1841,23,1,0,0,0,0,0,0,0,0,9
Lautaro Millán~Giovanni Lautaro Millán~CHI~MEI~~2005-8-16~169~D~66~72~14~2027~1234,22,1,0,0,0,0,0,1,1,0,5
Imanol Machuca~Imanol Javier Machuca~ARG~PD~~2000-1-15~170~D~65~66~11~2029
Iván Morales~Iván Andrés Morales Bravo~CHI~ATA~~1999-7-29~178~D~63~64~9~2027~1288,19,3,0,0,0,0,1,2,0,0,2~ARJ
David Martínez~~ARG~VOL~~2004-6-14~170~~63~66~32~2027~1308,19,2,0,0,0,0,1,1,0,0,8
Nahuel Banegas~Nahuel Eugenio Banegas~ARG~LE~~1996-10-6~176~E~63~64~5~2027~603,9,0,0,0,0,0,0,0,0,0,2~TIG
Ignacio Malcorra~Víctor Ignacio Malcorra~ARG~MEI~PE~1987-7-24~170~E~63~64~40~~1839,22,4,3,0,0,0,1,6,1,1,8
Juan Fedorco~Juan Manuel Fedorco~ARG~ZAG~~2000-11-28~185~D~61~62~13~2028~995,15,1,0,1,0,0,0,0,0,0,6
Mateo Pérez Curci~~ARG~MEI~~2006-1-24~179~~60~66~16~2028
Josías Palais~~ARG~MEI~~2006-4-11~181~D~60~67~24~2029
Joaquín Blázquez~~ARG~GOL~~2001-1-28~193~D~54~55~1~2027~~TAL
Rodrigo Márquez~~ARG~PE~~2002-2-15~177~E~50~51~20~2027
Jonathan De Irastorza~~ARG~LE~~2005-8-5~174~E~49~54~3~2027
Joel Medina~~ARG~MC~~2007-7-7~174~D~42~52~37~2027`);
T('SLO', 69, 'Rubén Darío Insúa', `
Alexis Cuello~Alexis Ricardo Cuello~ARG~ATA~PE~2000-2-18~170~D~72~74~9~2027~1822,25,4,1,1,0,0,1,3,1,0,7,1,1
Gastón Hernández~Gastón Alan Hernández~ARG~ZAG~~1998-1-19~185~D~70~71~23~2027~1249,14,0,0,0,0,0,0,0,0,0,4,1,9
Nicolás Tripichio~Nicolás Martín Tripichio~ARG~VOL~LD~1996-1-5~175~D~69~69~24~2027~1699,20,0,0,0,0,0,0,0,0,0,8,0,6
Rodrigo Auzmendi~~ARG~ATA~~2001-1-2~191~D~69~69~29~2027~578,14,3,0,3,0,0,0,0,0,0,2~=Querétaro FC
Ezequiel Herrera~Ezequiel Ernesto Herrera Gómez~ARG~LD~~2003-1-22~180~D~68~69~32~2027~2148,24,1,0,0,0,0,0,0,0,0,6
Facundo Farías~Facundo Hernán Farías~ARG~MEI~~2002-8-28~175~D~68~68~38~2027~~EDL
Ignacio Perruzzi~~ARG~VOL~~2005-3-22~178~D~66~71~5~2027~881,13,0,0,0,0,0,0,0,0,0,2
Matías Reali~~ARG~PD~PE~1997-11-14~165~D~66~67~11~2027~928,17,0,0,0,0,0,0,2,1,1,4
Martín Río~~ARG~MC~~2001-3-14~175~D~66~67~27~2027~1008,19,1,0,1,0,0,0,1,0,0,5~TAL
Facundo Gulli~~ARG~MEI~~2005-9-25~178~D~66~70~10~2028~839,15,0,0,0,0,0,0,2,0,1,3
Gonzalo Abrego~Gonzalo Damián Abrego Federicci~ARG~MC~VOL~2000-1-7~184~D~65~66~26~2027~1072,20,0,0,0,0,0,0,0,0,0,2,0,6~=CD Godoy Cruz Antonio Tomba
Danilo Arboleda~Danilo Arboleda Hurtado~COL~ZAG~~1995-5-16~191~D~64~65~2~2028~1195,14,0,0,0,0,0,0,0,0,0,2
Gustavo Del Prete~Gustavo Javier Del Prete~ARG~ATA~~1996-6-12~175~E~64~64~21~2027
Mathías De Ritis~Mathías Agustín De Ritis Serrentino~URU~LE~~2003-1-31~180~E~63~63~6~2026~1503,20,0,0,0,0,0,0,2,2,0,6
José Devecchi~José Antonio Devecchi~ARG~GOL~~1995-7-9~187~D~63~63~25~2026
Alejo Córdoba~~ARG~ZAG~~2004-5-17~187~D~63~69~35~2027
Manuel Insaurralde~Carlos Manuel Insaurralde~ARG~MC~~1999-1-31~176~D~63~64~8~2026~537,11,1,0,0,0,0,0,0,0,0,2
Nahuel Barrios~Cristian Nahuel Barrios~ARG~PE~~1998-5-7~156~D~62~64~28~2026~760,18,0,0,0,0,0,0,1,0,0,1
Emiliano Amor~Emiliano Javier Amor~SIR~ZAG~~1995-5-16~190~D~61~62~19~2027~1306,15,1,0,1,0,0,0,0,0,0,2
Facundo Altamirano~~ARG~GOL~~1996-3-21~185~D~61~62~20~2026
Daniel Herrera~~ARG~ZAG~~2004-2-6~181~D~61~66~36~2028
Diego Herazo~Diego Fernando Herazo Moreno~COL~ATA~~1996-4-14~180~D~59~59~18~2026
Ezequiel Cerutti~Ezequiel Osvaldo Cerutti~ARG~PD~PE~1992-1-17~179~D~58~59~7~2026~898,15,1,0,0,0,0,0,1,1,0,6
Mauricio Cardillo~~ARG~MC~~2003-3-11~180~D~58~60~15~2026~649,13,0,0,0,0,0,0,0,0,0,2,1
Teo Rodríguez Pagano~~ARG~LE~~2005-10-12~178~E~56~62~3~2027~580,10,0,0,0,0,0,0,0,0,0,1
Agustín Ladstatter~~ARG~PD~~2005-6-5~174~E~56~62~14~2027
Juan Pablo Álvarez~~ARG~PD~~1996-2-10~178~D~56~57~22~2027
Nahuel Arias~~ARG~LD~~2005-1-2~177~D~55~58~30~2028
Guzmán Corujo~Guzmán Corujo Bríccola~URU~ZAG~~1996-8-2~189~D~55~55~16~2026~775,12,0,0,0,0,0,0,0,0,0,1
Mateo Clemente~~ARG~GOL~~2002-6-12~184~D~43~44~1~2028`);
T('EDL', 72, 'Alexander Medina', `
Tomás Palacios~Tiago Tomás Palacios~ARG~ZAG~~2003-4-28~196~E~73~74~24~2027~1398,22,0,0,0,0,0,0,0,0,0,5,1~INM
Tiago Palacios~Tiago Asahel Palacios~URU~PD~PE,MEI~2001-3-28~165~E~72~73~10~2027~1371,21,6,0,0,0,0,0,3,0,0,4
Edwuin Cetré~Edwuin Steven Cetré Angulo~COL~PE~~1998-1-1~174~D~71~71~18~2028~761,17,0,0,0,0,0,0,1,0,0,4
Baltasar Rodríguez~Baltasar Luis Gallego Rodríguez~ARG~MEI~~2003-7-9~173~D~71~74~31~2030~983,23,3,0,0,0,0,0,4,0,0,8
Brian Aguirre~Brian Nicolás Aguirre~ARG~PE~ATA~2003-1-6~175~D~70~71~28~2027~470,12,1,0,0,0,0,0,2,1,0,2~BOC
Joaquín Correa~Carlos Joaquín Correa~ARG~ATA~MEI,PE~1994-8-13~189~D~69~71~32~2028~1982,48,4,0,0,0,0,1,4,0,0,9
Eros Mancuso~Eros Nazareno Mancuso~ARG~LD~~1999-4-17~167~D~69~70~40~2027~3104,44,1,0,0,0,0,0,3,0,0,10~FOR
Miguel Monsalve~Miguel Ángel Monsalve Gonzáles~COL~MEI~PE~2004-2-27~178~D~69~74~34~2027~617,16,0,0,0,0,0,0,1,0,0,3~GRE
Santiago Arzamendia~Santiago Arzamendia Duarte~PAR~LE~~1998-5-5~172~E~68~69~15~2027~530,7,0,0,0,0,0,0,0,0,0,5,1
Eric Meza~Eric Exequiel Meza~ARG~LD~~1999-4-8~176~D~68~69~20~2027~1502,19,0,0,0,0,0,0,0,0,0,7
Ezequiel Piovi~Lucas Ezequiel Piovi~ARG~VOL~~1992-8-20~172~D~68~69~21~2028~1316,16,0,0,0,0,0,0,1,0,0,4
Alexis Castro~~ARG~MC~~1994-10-18~183~E~68~68~22~2026~738,16,4,0,0,0,1,0,0,0,0,2
Jalil Elías~Jalil Juan José Elías~SIR~VOL~~1996-4-25~180~D~68~68~39~2027~1217,14,1
Santiago Núñez~Santiago Misael Núñez~ARG~ZAG~~2000-4-29~186~D~67~68~4~2028~1059,15,1,0,0,0,0,0,1,0,0,9,1,1
Gastón Benedetti~Gastón Benedetti Taffarel~ARG~LE~ZAG~2001-3-21~174~E~67~68~13~2027
Gabriel Neves~Gabriel Neves Perdomo~URU~VOL~~1997-8-11~171~D~65~66~8~2027~971,18,1,0,0,0,0,0,1,0,0,1
Joaquín Tobio Burgos~~ARG~PE~ATA~2004-12-14~177~E~65~69~17~2028~722,16,1,0,0,0,0,0,2,0,1,1
Fabricio Pérez~Fabricio Alexis Pérez Escudero~ARG~PD~~2005-12-7~180~D~65~71~29~2027~845,15,3,0,0,0,0,0,0,0,0,3
Guido Carrillo~Guido Marcelo Carrillo~ARG~ATA~~1991-5-25~188~D~63~64~9~2028~1401,19,1,0,1,0,0,0,2,0,0,0,1,8
Leandro González Pírez~Leandro Martín González Pírez~ARG~ZAG~~1992-2-26~185~D~63~64~14~2027~1104,14,1,0,1,0,0,0,0,0,0,8,0,3
Bautista Kociubinski~~ARG~MC~VOL~2001-4-26~181~D~63~63~52~
Adolfo Gaich~Adolfo Julián Gaich~ARG~ATA~PE~1999-2-26~190~D~63~64~19~2028~1792,50,11,1,2,0,0,2,1,0,0,5
Joaquín Pereyra~~ARG~LE~~2005-6-16~180~E~63~71~36~2027
Rodrigo Borzone~~ARG~GOL~~2004-10-21~191~D~62~66~12~2027
Lucas Alario~Lucas Nicolás Alario~ARG~ATA~PD~1992-10-8~184~D~61~62~27~2026
Fabricio Iacovich~~ARG~GOL~~2002-1-29~197~E~60~61~1~2027~494,6
José Sosa~José Ernesto Sosa~ARG~MEI~~1985-6-19~181~D~54~56~7~2026
Valente Pierani~~ARG~ZAG~~2006-2-22~188~D~51~59~35~2027
Ramiro Funes Mori~José Ramiro Funes Mori~ARG~ZAG~LE,VOL~1991-3-5~186~E~49~49~26~2026`);
T('VEL', 73, 'Guillermo Barros Schelotto', `
Diego Valdés~Diego Alfonso Valdés Contreras~CHI~MEI~~1994-1-30~178~D~73~73~10~2027~679,14,0,0,0,0,0,0,6,1
Ronaldo Martínez~Ronaldo Iván Martínez Rolón~PAR~ATA~~1996-4-25~178~D~73~73~77~~1681,24,5,0,2,0,0,0,2,0,0,2~TAL
Tomás Marchiori~Tomás Ignacio Marchiori Carreño~ARG~GOL~~1995-6-20~186~D~72~73~1~2029~630,7
Claudio Baeza~Claudio Andrés Baeza Baeza~CHI~VOL~MC~1993-12-23~172~D~71~71~5~2027~1016,16,0,0,0,0,0,0,0,0,0,5
Emanuel Mammana~Emanuel Hernán Mammana~ARG~ZAG~~1996-2-10~183~D~70~71~2~2028~1633,21,0,0,0,0,0,0,0,0,0,3,0,1
Facundo Sanguinetti~~ARG~GOL~~2001-3-1~185~D~70~70~25~2027~2340,26,0,0,0,0,0,0,0,0,0,1,0,16~=CA Banfield
Joaquín García~Roberto Joaquin Garcia~ARG~LD~ZAG~2001-8-21~181~D~69~70~4~2027
Juan Cruz Policella~~ARG~PE~~1997-12-6~~~69~70~37~
Elías Gómez~Elías José Gómez~ARG~LE~~1994-6-9~175~E~68~68~3~2028~1888,22,0,0,0,0,0,0,1,0,0,7,0,13
Lucas Robertone~Lucas Gastón Robertone~ARG~MC~~1997-3-18~169~D~68~68~8~2027~835,17,1,0,0,0,0,0,0,0,0,5,1~=UD Almería
Lisandro Magallán~~ARG~ZAG~~1993-9-27~185~D~68~69~16~2027~1511,17,0,0,0,0,0,0,1,0,0,5,0,3
Simón Prima~~ARG~PE~~1998-11-16~~~68~69~28~
Thiago Aguirre~~ARG~PD~~2000-8-24~~~67~68~39~
Manuel Lanzini~~ARG~MEI~~1993-2-15~167~D~67~69~22~2027~1550,22,3,0,0,0,1,1,0,0,0,2
Luca Feler~~ARG~MC~~2000-8-13~~~66~67~48~
Matías Pellegrini~~ARG~PD~PE~2000-3-11~176~D~66~66~11~2026~889,15,3,0,1,0,0,1,2,0,0,2
Rodrigo Aliendro~Rodrigo Germán Aliendro~ARG~MC~MEI~1991-2-16~173~D~64~65~29~2027~1111,23,1,0,0,0,0,0,0,0,0,3
Jano Gordon~Jano Ieremía Gordon~ARG~LD~~2004-6-16~182~D~62~66~21~2028~660,8,1,0,0,0,0,0,0,0,0,1
Franco Villalba~~ARG~GOL~~2005-1-14~~~60~65~33~
Dilan Godoy~~ARG~PE~~2006-2-5~175~D~58~65~15~2028~479,11,0,0,0,0,0,0,3,0,0,1
Simón Escobar~Simón Valentín Escobar~ARG~ZAG~~2009-7-17~185~~56~69~18~2027
Leo Cristaldo~~PAR~ZAG~~2009-1-12~186~E~54~65~19~2027
Thiago Silvero~~ARG~ZAG~~2006-4-18~188~D~53~61~32~2029
Álex Verón~~ARG~PD~~2008-10-24~175~E~49~60~17~2027
Matías Arias~~ARG~MEI~~2007-5-8~168~E~42~50~35~2028`);
T('LAN', 72, 'Mauricio Pellegrino', `
Nahuel Losada~Nahuel Hernán Losada~ARG~GOL~~1993-4-17~188~D~77~77~26~2028~2160,24,0,0,0,0,0,0,0,0,0,4,0,1
Marcelino Moreno~Damián Marcelino Moreno~ARG~MEI~~1995-6-25~168~D~74~75~10~2027~1515,19,7,0,0,0,0,1,2,1,1,1
Eduardo Salvio~Eduardo Antonio Salvio~ARG~PD~PE~1990-7-13~172~D~70~71~11~2027~1867,27,4,2,1,0,0,0,3,0,1,0,0,1
Franco Petroli~~ARG~GOL~~1998-6-11~188~E~69~70~1~2029~990,11,0,0,0,0,0,0,0,0,0,1
Sasha Marcich~Sasha Julián Marcich~ARG~LE~~1998-5-29~175~E~69~70~6~2028~2224,26,1,0,0,0,0,0,3,2,0,6
José Canale~José María Canale Domínguez~PAR~ZAG~~1996-7-20~187~E~69~69~13~2026~1639,21,1,0,1,0,0,0,0,0,0,2,1
Agustín Medina~Diego Agustín Medina~ARG~VOL~~2006-10-24~175~D~69~76~17~2028~1139,20,0,0,0,0,0,0,0,0,0,7
Agustín Cardozo~Agustín Ezequiel Cardozo~ARG~VOL~~1997-5-30~175~D~69~69~30~2027~2016,23,0,0,0,0,0,0,1,0,0,5,1
Facundo Sánchez~~ARG~LD~~1990-3-7~175~D~67~67~27~
Allan Wlk~Allan Steven Wlk Duré~PAR~PD~~2003-3-1~188~~67~71~20~2030
Carlos Izquierdoz~Carlos Roberto Izquierdoz~ARG~ZAG~~1988-11-3~185~D~66~67~24~2027~2114,24,2,0,2,0,0,0,0,0,0,6,0,23
Tomás Guidara~Tomás Ezequiel Guidara~ARG~LD~~1996-3-13~173~D~66~66~33~2028~1732,21,0,0,0,0,0,0,1,0,0,7
Felipe Peña Biafore~~ARG~VOL~~2001-4-5~180~D~66~66~5~2028~802,18,0,0,0,0,0,0,0,0,0,1
Alexis González~~ARG~ZAG~~2003-4-15~~~65~67~22~
Ronaldo Dejesús~Ronaldo Nawel Dejesús López~PAR~ZAG~~2001-4-21~192~D~65~65~35~2027~1182,18,0,0,0,0,0,0,0,0,0,2
Matías Sepúlveda~Matías Ignacio Sepúlveda Méndez~CHI~PE~~1999-3-12~179~E~64~65~16~2029
Yoshan Valois~Yoshan Stiven Valois Murillo~COL~ATA~PD~2004-10-4~187~D~64~67~19~2029~2001,27,11,0,5,0,0,0,0,0,0,5
Gonzalo Pérez~Gonzalo Germán Pérez Corbalán~URU~ZAG~~2001-1-4~185~D~64~65~4~2028~817,15,0,0,0,0,0,0,0,0,0,3
Jeremías Chavero~~ARG~ATA~~2006-5-30~173~D~62~71~18~2027
Raúl Loaiza~Raúl Alberto Loaiza Morelos~COL~VOL~~1994-6-8~180~D~62~62~15~2026
Benjamín Acosta~~ARG~PD~~2006-2-8~163~D~62~71~38~2028
Franco Watson~Franco Nahuel Watson~ARG~MEI~~2002-7-25~165~D~60~61~8~2027~630,15,0,0,0,0,0,0,0,0,0,1
Thiago Laplace~~ARG~MC~~2006-4-3~178~~58~64~39~2028
Nicolás Morgantini~Nicolás Jorge Morgantini~ARG~LD~~1994-9-11~175~D~58~58~3~2027
Lucas Besozzi~Lucas Agustín Besozzi~ARG~PE~~2003-1-22~176~D~57~57~77~2028
Octavio Ontivero~~ARG~LE~~2006-1-10~174~E~50~56~28~2027
Luciano Romero~~ARG~ZAG~~2006-1-3~186~E~48~54~2~2027`);
T('TAL', 72, 'Omar De Felippe', `
Matías Galarza~Matías Alejandro Galarza~ARG~VOL~~2002-3-4~186~D~73~73~5~2028~1490,19,0,0,0,0,0,0,0,0,0,3
Franco Cristaldo~Franco Sebastián Cristaldo~ARG~MEI~~1996-8-15~170~D~72~73~19~2026~1826,38,1,0,0,0,0,0,5,1,0,2
Ezequiel Unsain~Luis Ezequiel Unsain~ARG~GOL~~1995-3-9~188~D~72~74~32~2029~2250,25,0,0,0,0,0,0,1,0,0,3,0,5
Santiago Fernández~Santiago Abel Fernández~ARG~ZAG~~2005-3-3~181~D~70~75~44~2028
Gonzalo Nuccio~~ARG~LE~~1997-12-21~~~68~69~35~
Rick~Rick Jhonatan Lima Morais~BRA~PE~ATA~1999-9-2~170~D~68~68~37~2028~2126,30,5,0,0,0,0,1,4,0,1,9
Diego Valoyes~Diego Luis Valoyes Ruíz~COL~PD~~1996-9-22~182~D~67~67~7~2027~~=FC Juárez
Agustín Álvarez~Agustín Álvarez Martínez~URU~ATA~~2001-5-19~177~D~67~68~17~2027~~SAS
Thiago Baroni~~ARG~LE~~1998-10-2~~~67~68~25~
Lautaro Ortiz~~ARG~MEI~~1998-10-27~~~67~68~39~
Román Riquelme~~ARG~ZAG~~2002-5-18~186~D~66~67~6~2030~900,10,1,0,0,0,0,0,0,0,0,4
Federico Fattori~Federico Fattori Mouzo~ARG~VOL~MC~1992-7-22~178~D~66~67~8~2029~2017,24,0,0,0,0,0,0,0,0,0,6,1
Alexandro Maidana~Alexandro Maidana Mendieta~PAR~LE~~2005-7-26~178~E~66~73~3~2029~700,10,2,0,0,0,0,0,0,0,0,2
Matías Catalán~Matías Ezequiel Catalán Echevarria~CHI~ZAG~LD~1992-8-19~180~D~65~65~4~2026~1279,16,0,0,0,0,0,0,2,0,1,1
Juan Sforza~Juan Sebastián Sforza~ARG~VOL~~2002-2-14~179~E~65~66~15~2027~1339,25,0,0,0,0,0,0,0,0,0,4~VAS
Augusto Schott~~ARG~LD~~2000-1-17~175~D~64~64~20~2026~1423,17,5,0,4,0,0,0,0,0,0,6
Bruno Trey~~ARG~VOL~~2003-3-9~~~64~67~31~
Gabriel Báez~Gabriel Alejandro Báez Corradi~ARG~LE~~1995-7-21~178~E~63~63~23~2027~489,6,0,0,0,0,0,0,0,0,0,1
Mateo Cáceres~~ARG~MC~~2002-9-25~170~D~61~61~26~2028~647,14,0,0,0,0,0,0,0,0,0,2
Valentín Dávila~~ARG~ATA~~2007-1-19~185~D~61~70~49~2028~545,15,4
Giovanni Baroni~Giovanni Emir Baroni~ARG~MEI~~2009-1-21~186~E~61~76~10~2028~651,12,0,0,0,0,0,0,3,1,2,1
Valentín Depietri~~ARG~PE~~2000-10-31~178~D~59~60~11~2026
Santino Barbi~~ARG~GOL~~2005-6-14~191~D~53~58~1~2027
Tomás Olmos~~ARG~LD~~2005-1-22~170~D~50~56~41~2027
Matías Gómez~~ARG~MC~~2005-11-23~170~D~46~51~21~2027
Ignacio Alastra~~ARG~PD~~2007-10-29~175~~42~51~24~2027
Jeremías Gallard~~ARG~MEI~~2004-4-10~174~D~41~44~46~
Emiliano Chiavassa~~ARG~PD~~2006-1-2~169~E~40~44~36~2028
Timoteo Chamorro~~ARG~LD~~2006-2-8~172~D~39~45~2~2028`);
T('ROS', 74, 'Jorge Almirón', `
Ángel Di María~Ángel Fabián Di María~ARG~PD~PE,MEI~1988-2-14~178~E~75~76~11~2027~3692,54,20,11,0,0,0,1,11,3,2,7,0,8
Franco Ibarra~Franco Gabriel Ibarra~ARG~VOL~~2001-4-28~175~D~73~74~5~2027~2045,24,0,0,0,0,0,0,1,0,0,11
Jáminton Campaz~Jaminton Leandro Campaz~COL~PE~MEI~2000-5-24~165~E~73~74~8~~1316,19,4,0,2,1,0,0,4,1,1,4
Conan Ledesma~Jeremías Conan Ledesma~ARG~GOL~~1993-2-13~186~D~73~73~23~~1080,12,0,0,0,0,0,0,0,0,0,0,0,3~RIV
Vicente Pizarro~Vicente Tomás Pizarro Durcudoy~CHI~VOL~~2002-11-5~172~E~72~72~20~2029~1284,15,1,0,0,0,0,0,1,0,0,2
Tomás Badaloni~Tomás Oscar Badaloni~ARG~ATA~~2000-5-2~187~E~71~72~16~~1396,23,7,0,3,0,0,1,1,0,0,2
Sebastián Zaracho~~PAR~ZAG~~1999-1-20~187~E~70~71~2~
Gastón Ávila~Gastón Luciano Ávila~ARG~ZAG~LE~2001-9-30~182~E~70~70~13~2027~3058,37,1,0,1,0,0,0,1,0,0,5~=AFC Ajax
Enzo Copetti~Enzo Nahuel Copetti~ARG~ATA~PE,PD~1996-1-16~180~D~70~71~22~2027~1400,25,6,0,2,0,0,2,1,0,0,5
Julián Fernández~~ARG~PD~PE~2004-1-30~183~E~70~74~18~2027~1551,29,4,0,0,0,0,0,7,2,0,7~=New York City FC
Emanuel Coronel~~ARG~LD~~1997-2-1~173~D~69~70~32~~1535,22,0,0,0,0,0,0,2,0,0,8
Alexis Soto~Alexis Nahuel Soto~ARG~LE~~1993-10-20~187~E~69~70~33~2027~1637,24,1,0,0,0,0,0,3,2,0,3,1,2~DYJ
Ignacio Ovando~~ARG~ZAG~~2007-6-29~182~D~69~79~46~2029~1170,13,1,0,1,0,0,0,0,0,0,1
Agustín Sández~Gonzalo Agustín Sández~PAR~LE~~2001-1-16~184~E~68~69~3~2027~1793,23,2,0,1,0,0,0,1,1,0,8
Alan Rodríguez~Alan Jesús Rodríguez Guaglianoni~URU~MC~VOL~2000-1-25~171~D~68~68~88~2027~1962,31,1,0,0,0,0,0,2,1,1,4,0,8~INT
Federico Navarro~Federico Darío Navarro~ARG~VOL~~2000-3-9~172~D~67~67~31~2027~1116,20,0,0,0,0,0,0,0,0,0,5
Facundo Mallo~Facundo Mallo Blanco~URU~ZAG~~1995-1-16~188~D~66~66~15~~1172,14,0,0,0,0,0,0,0,0,0,2,0,1
Pol Fernández~Guillermo Matías Fernández~ARG~MC~~1991-10-11~176~D~64~65~28~~637,15,0,0,0,0,0,0,3,0,1,3
Franco Cervi~Franco Emanuel Cervi~ARG~PE~LE~1994-5-26~165~E~64~65~10~~678,14,0,0,0,0,0,0,1,0,0,2
Juan Giménez~~ARG~ZAG~~2006-4-27~187~D~64~72~24~2027
Axel Werner~Axel Wilfredo Werner~ARG~GOL~~1996-2-28~192~D~62~63~1~2027~1440,16,0,0,0,0,0,0,0,0,0,3,0,1~ELC
Damián Fernández~~ARG~GOL~~2004-4-28~188~D~62~65~38~
Gaspar Duarte~~ARG~PD~~2003-1-6~175~D~62~64~27~2027~891,22,1,0,0,0,0,0,0,0,0,1
Ulises Ciccioli~Ulises Albano Ciccioli~ARG~LD~ZAG~2003-7-2~173~D~60~63~4~
Juan Cruz Komar~~ARG~ZAG~~1996-8-13~189~D~60~61~6~
Giovanni Cantizano~~ARG~PE~~2007-3-21~168~D~59~68~26~2027
Fabricio Oviedo~~ARG~ATA~~2004-2-19~175~D~53~57~39~
Santiago Segovia~~ARG~MEI~~2007-3-26~170~D~50~61~19~
Marco Ruben~Marco Gastón Ruben Rodríguez~ARG~ATA~~1986-10-26~179~D~50~51~9~
Luca Raffin~~ARG~ZAG~~2006-1-13~186~D~49~55~47~2027`);
T('NOB', 68, 'Frank Darío Kudelka', `
Santiago Solari~Santiago Germán Solari Ferreyra~ARG~PD~PE~1998-1-19~178~D~70~71~32~2027~1357,22,4,0,1,0,0,1,4,2,0,5~RAC
Lautaro Giannetti~Lautaro Daniel Giannetti~ARG~ZAG~~1993-11-13~184~D~69~70~17~2028~2765,45,2,0,2,0,0,0,1,0,0,10
Walter Mazzantti~Walter Uriel Mazzantti~ARG~PD~~1996-9-5~174~D~69~70~7~2027~1383,22,3,0,1,0,0,0,3,1,0,2~IND
Matías Cóccaro~Matías Fernando Cóccaro Ferreira~URU~ATA~PD~1997-11-15~178~D~68~68~9~2028~690,16,1,0,0,0,0,0,1,0,0,3
Josué Reinatti~~ARG~GOL~~2003-6-2~188~D~66~66~30~2029~630,7
Juan Ignacio Ramírez~Juan Ignacio Ramírez Polero~URU~ATA~PD~1997-2-1~179~D~66~67~99~2027~748,18,4,1,0,0,0,1,0,0,0,1,0,1
Mateo García~Mateo Ezequiel García~ARG~PD~PE~1996-9-10~172~E~66~66~18~2027~509,14,1,0,0,0,0,0,1
Gabriel Arias~Gabriel Arias Arroyo~CHI~GOL~~1987-9-13~188~D~65~66~21~2026~1270,15,0,0,0,0,0,0,0,0,0,1,1,15
Oscar Salomón~Oscar Camilo Salomón~ARG~ZAG~~1999-3-22~181~D~65~66~22~2028~1322,17,2,0,1,0,0,0,0,0,0,3
Rodrigo Herrera~Rodrigo Ezequiel Herrera~ARG~VOL~~2000-8-2~181~D~65~67~26~2028~1523,22,0,0,0,0,0,0,0,0,0,6,1
Ian Glavinovich~~ARG~ZAG~~2001-10-27~183~D~64~65~2~2026
Franco Escobar~Franco Nicolás Escobar~ARG~LD~~1995-2-21~170~D~64~65~24~2027~1334,20,2,0,0,0,0,0,2,0,0,9,1,1
Blas Benedetto~~ARG~MEI~~1998-11-10~~~64~65~35~
Luca Regiardo~~ARG~VOL~~2006-10-23~175~D~63~71~5~2029~1489,18,0,0,0,0,0,0,0,0,0,6,0,8
Martín Ortega~Martín Yamir Ortega~ARG~LD~~1999-8-20~183~D~63~64~6~2026
Lucas Carrizo~Lucas Eduardo Carrizo~ARG~ZAG~~1997-6-20~180~~63~63~16~
Valentino Acuña~Valentino Andrés Acuña~ARG~VOL~MC~2006-1-27~177~E~63~70~10~2027
Walter Núñez~~ARG~PE~~2003-2-13~177~D~62~65~33~2027~766,15,1,0,0,0,0,0,1,0,0,2~=Montevideo City Torque
Jerónimo Gómez Mattar~~ARG~MEI~MC~2008-8-7~177~D~62~74~19~2027~650,13,0,0,0,0,0,0,1,0,0,3
Facundo Guch~~ARG~MEI~~2007-1-20~169~E~62~71~20~2029~940,14,1,0,0,0,1,0,1,0,0,3
Jerónimo Russo~~ARG~LE~~2005-5-30~173~E~61~67~28~2029~733,13,1,0,0,0,0,0,2,2,0,3
Alan Soñora~~EUA~VOL~~1998-8-3~171~~61~61~15~2027
Bruno Cabrera~Bruno Leonel Cabrera~ARG~ZAG~~1997-4-28~184~D~61~62~25~2028
Alejo Montero~Alejo Gastón Montero~ARG~LD~~1998-5-5~178~D~60~61~4~2027~592,8,0,0,0,0,0,0,0,0,0,3
Thomas Ríos~~ARG~PE~~2006-1-1~~E~60~68~39~
Nicolás Goitea~~ARG~ZAG~~1997-6-11~185~D~57~57~23~2027~854,10,0,0,0,0,0,0,0,0,0,1~=CA Mitre
Francisco Sciarini~~ARG~GOL~~2005-2-3~~~56~61~31~
David Sotelo~~ARG~MC~~2003-7-30~173~D~54~56~8~2027~512,16,0,0,0,0,0,0,0,0,0,1
Lucas Gómez~~ARG~MC~~2004-6-17~178~D~51~56~27~2027~~ARJ
Martín Luciano~Martín Abel Luciano~ARG~LE~~2003-8-12~177~E~50~52~3~2028`);
T('HUR', 68, 'Matías Biscay', `
Óscar Cortés~Óscar Manuel Cortés Cortés~COL~PE~PD~2003-12-3~177~D~68~69~7~2027~1522,27,1,0,0,0,0,0,4,0,0,2~=Rangers FC
Jordy Caicedo~Jordy Josué Caicedo Medina~EQU~ATA~~1997-11-18~185~D~68~69~9~~1745,23,8,3,2,0,0,1,0,0,0,8~=Atlas Guadalajara
César Ibáñez~César Roman Ibáñez~ARG~LE~~1999-6-17~179~E~68~68~25~2028~1702,21,0,0,0,0,0,0,1,0,0,9,1
Hernán Galíndez~Hernán Ismael Galíndez~EQU~GOL~~1987-3-30~189~D~67~68~1~2027~2340,26,0,0,0,0,0,0,0,0,0,0,0,23
Lucas Blondel~~SUI~LD~~1996-9-14~178~D~67~68~2~2027~1004,13,1,0,0,0,0,0,1,0,0,4~BOC
Óscar Romero~Óscar David Romero Villamayor~PAR~MEI~~1992-7-4~176~E~67~69~10~2026~1039,27,0,0,0,0,0,0,1,0,0,3
Ignacio Pussetto~~ARG~ATA~PE,PD~1995-12-21~180~D~67~68~23~2027~924,17,3,0,0,0,0,0,0,0,0,3~IND
Facundo Waller~Facundo Federico Waller Martiarena~URU~PE~PD~1997-4-9~173~E~67~67~15~2028~1677,22,3,0,0,0,1,0,1,0,0,7,1
Bruno Barticciotto~Bruno Barticciotto Di Bartolo~CHI~ATA~~2001-5-7~178~D~67~67~33~2027~453,8,4,0,1,0,0,1,1,0,0,1~TAL
Leonardo Gil~Leonardo Roque Albano Gil Chiguay~CHI~MC~~1991-5-31~176~E~65~66~8~2026~1918,24,0,0,0,0,0,0,3,1,1,7
Juan Bisanz~Juan Francisco Bisanz~ARG~PD~PE~2001-8-28~180~D~65~67~17~2028~746,19,2,0,1,0,0,0,1,0,0,2
Federico Vera~Federico Gabriel Vera~ARG~LD~~1998-3-24~178~D~63~64~4~2027~1099,14,0,0,0,0,0,0,0,0,0,4~IND
Rodrigo Fernández Cedrés~~URU~VOL~~1996-1-3~172~D~63~63~5~2027~570,14,0,0,0,0,0,0,0,0,0,4~IND
Tomás Uribe~~ARG~PD~~1999-9-21~~~63~63~49~
Lucas Carrizo~Lucas Eduardo Carrizo~ARG~ZAG~~1997-6-20~180~E~62~63~3~2028
Hugo Nervo~Hugo Martín Nervo~ARG~ZAG~~1991-1-6~183~D~62~62~21~2026~682,12,1,0,0,0,0,0,0,0,0,2,0,2
Nazareno Durán~~ARG~GOL~~2004-5-10~189~D~62~68~27~2027
Emmanuel Ojeda~Pedro Emmanuel Ojeda~ARG~VOL~~1997-11-5~180~D~61~61~20~2028~1186,20,1,0,0,0,0,0,4,1,0,3
Fabio Pereyra~Fabio Jesús Pereyra~ARG~ZAG~~1990-1-31~186~D~60~61~6~2026~2160,24,1,0,1,0,0,0,0,0,0,3,0,1
Sebastián Meza~Sebastián Tomás Meza~ARG~GOL~~2000-3-14~185~D~60~61~32~2027
Thaiel Peralta~Thaiel Ezequiel Peralta Ortiz~ARG~MEI~PD~2008-9-21~172~E~58~68~11~2028~464,9,2,0,0,0,0,1,0,0,0,1,1
Facundo Kalinger~~ARG~PD~~2005-1-30~176~E~55~60~52~2028
Ignacio Campo~~ARG~LD~~2005-3-30~180~D~54~60~34~2028~588,8,1,0,0,0,0,0,1,0,0,4
Leandro Lescano~~ARG~LE~~2003-3-3~172~E~53~55~19~2028
Daniel Zabala~~ARG~ZAG~~2003-1-17~181~D~50~52~22~2027~~RIV
Máximo Palazzo~~ARG~ZAG~~2005-6-6~186~E~49~53~35~2028
Lautaro Mora~~ARG~VOL~~2005-2-25~180~D~40~44~41~2028`);
T('ARJ', 70, 'Nicolás Diez', `
Hernán López Muñoz~~ARG~MEI~~2000-9-7~168~E~72~72~8~~929,15,2,0,0,0,0,0,2,0,1,1,2~=San Jose Earthquakes
Francisco Álvarez~~ARG~ZAG~~2000-2-26~180~D~72~72~16~2029~2240,25,1,0,1,0,0,0,1,0,0,8
Brayan Cortés~Brayan Josué Cortés Fernández~CHI~GOL~~1995-3-11~185~D~72~72~25~2027~1440,16,0,0,0,0,0,0,0,0,0,3~CCO
Tomás Molina~Tomás Martín Molina~ARG~ATA~~1995-4-12~183~D~71~71~27~2029~1566,21,10,0,4,0,0,0,1,0,0,4
Facundo Gutiérrez~Kevin Facundo Gutiérrez~ARG~VOL~~1997-6-3~175~D~70~70~15~2030~1639,25,0,0,0,0,0,0,0,0,0,6,1,9
Alan Alcaraz~~ARG~PE~~1998-11-18~~~67~68~35~
Nicolás Oroz~Nicolás Adrián Oroz~ARG~MEI~~1994-4-1~173~E~67~68~11~2027~1743,25,3,1,0,0,0,1,3,1,1,3
Franco Vázquez~~ARG~ZAG~~2002-5-28~~~66~66~6~
Matías Giménez~Matías Daniel Giménez Rojas~ARG~ATA~~1999-3-6~185~E~66~67~19~2029
Joaquín Gho~~ARG~PD~~2003-5-14~176~D~66~67~28~2029~629,9,0,0,0,0,0,0,1,0,0,3
Santiago Silveira~~ARG~LE~~1997-12-8~~~66~66~41~
Agustín Mangiaut~~ARG~GOL~~2004-5-24~185~D~65~70~1~2028
Mateo Mendoza~~ARG~ZAG~~2004-11-21~181~D~64~70~23~2027~720,8,0,0,0,0,0,0,0,0,0,2~=CD Godoy Cruz Antonio Tomba
Gastón Verón~Gastón Nicolás Verón~ARG~ATA~PD~2001-4-23~184~D~63~64~9~2028
Alan Núñez~~PAR~LD~~2004-10-1~176~D~62~64~30~2027~1672,21,1,0,0,0,0,1,2,1,0,2~CER
Emiliano Viveros~~ARG~PE~~2002-9-30~178~D~62~62~29~2029~906,16,2,0,0,0,0,0,1,0,0,1
Érik Godoy~Érik Fernando Godoy~ARG~ZAG~~1993-8-16~185~D~61~62~4~2027~1301,19,2,0,0,0,0,0,0,0,0,1
Sebastián Prieto~Sebastián Nahuel Prieto~ARG~LE~~1993-4-9~180~E~61~62~20~2027~1662,22,1,0,0,0,0,1,3,3,0,4
Santino Gianini~~ARG~ZAG~~2004-3-22~~~61~65~13~
Claudio Bravo~Claudio Nicolás Bravo~ARG~LE~~1997-3-13~170~E~61~61~26~2029
Facundo Carrizo~~ARG~MEI~~2007-5-31~~~60~70~5~2029
Diego Porcel~~ARG~ATA~~2005-1-21~177~D~60~64~7~2028~532,15,0,0,0,0,0,0,0,0,0,1
Gabriel Florentín~César Gabriel Florentín~ARG~MEI~~1999-3-13~173~D~59~60~10~2029
Facundo Jainikoski~~ARG~ATA~~2008-3-15~178~~59~69~48~2027~494,14,0,0,0,0,0,0,2,1
Gastón Bouhier~~ARG~ATA~~2008-11-6~178~E~58~71~36~2027
Gino Infantino~~ARG~MC~MEI~2003-5-19~178~E~57~59~32~2027~~FIO
Franco Paredes~Franco Ezequiel Paredes~ARG~ZAG~~1999-3-18~176~D~57~57~17~2027~~IND
Gonzalo Siri~~ARG~GOL~~2003-2-1~183~D~56~56~12~2030
Federico Mancuello~Federico Andrés Mancuello~ARG~MC~~1989-3-26~175~E~54~55~18~2027
Kevin Coronel~~ARG~LD~~2004-8-11~168~D~53~56~14~2029~555,8,0,0,0,0,0,0,0,0,0,1`);
T('BEL', 70, 'Ricardo Zielinski', `
Lucas Zelarayán~Lucas Manuel Zelarayán~ARM~MEI~~1992-6-20~172~D~75~75~10~2027~2729,33,5,0,0,0,0,0,5,3,0,3,0,20
Thiago Cardozo~Thiago Gastón Cardozo Brugman~URU~GOL~~1996-7-31~182~D~74~75~25~2027~2070,23,0,0,0,0,0,0,0,0,0,0,1~UNI
Nicolás Fernández~Nicolás Emanuel Fernández~ARG~ATA~PD~1996-2-8~165~D~71~72~22~2027~1389,25,7,0,1,0,0,1,4,0,0,3
Lucas Passerini~Lucas Giuliano Passerini~ARG~ATA~PE~1994-7-16~189~D~69~70~9~2028~787,19,0,0,0,0,0,0,4,0,0,3,0,1
Adrián Sánchez~Adrián Guillermo Sánchez~ARG~MC~VOL~1999-5-14~177~D~69~70~21~2029~2240,26,1,0,0,0,0,0,1,0,0,5
Santiago Longo~Santiago Andrés Longo~ARG~VOL~~1998-4-12~177~D~68~70~5~2027~915,15,0,0,0,0,0,0,0,0,0,1,0,1
Emiliano Rigoni~Emiliano Ariel Rigoni~ARG~PD~~1993-2-4~181~D~68~69~24~2027~1526,31,2,0,0,0,0,0,3,0,1,2,2
Franco Vázquez~Franco Damián Vázquez~ARG~MEI~~1989-2-22~187~E~68~69~20~2027~1736,33,3,0,0,0,0,0,2,0,2,5
Leonardo Morales~Sandro Leonardo Morales~ARG~ZAG~LD~1991-4-11~180~D~67~68~14~2027~1600,19,0,0,0,0,0,0,0,0,0,6,1,5
Federico Ricca~Federico Ricca Rostagnol~URU~ZAG~LE~1994-12-1~179~E~66~67~16~2026~2575,32,1,0,0,0,0,0,0,0,0,9,2
Alcides Benítez~Alcides Javier Benítez Cabrera~PAR~LD~~2002-6-28~168~D~66~67~26~2029~995,15,0,0,0,0,0,0,0,0,0,5
Juan Velázquez~~ARG~LE~~2004-11-19~177~E~65~70~53~2028~580,10,0,0,0,0,0,0,0,0,0,2
Alexis Maldonado~Luis Alexis Maldonado~ARG~ZAG~~1997-9-2~188~D~64~65~2~2027~1681,21,0,0,0,0,0,0,0,0,0,7,0,8
Lisandro López~Lisandro Ezequiel López~ARG~ZAG~~1989-9-1~188~D~64~65~17~2027~1020,12,0,0,0,0,0,0,0,0,0,2,0,1
Matías Daniele~~ARG~GOL~~2004-1-2~195~D~62~65~28~2027
Agustín Melano~~ARG~PD~~2004-8-26~~~61~66~29~2026
Adrián Spörle~Adrián Marcelo Spörle~ARG~LE~PE~1995-7-13~186~E~59~60~3~2026~1163,17,1,0,0,0,0,0,1,1,0,3
Manuel Vicentini~Manuel Matías Vicentini~ARG~GOL~~1990-8-29~180~D~59~60~23~
Ramiro Hernandes~~ARG~MEI~~2004-11-19~172~D~55~59~51~2028~561,16,1,0,0,0,0,0,0,0,0,2
Lautaro Gutiérrez~~ARG~ATA~~2006-2-5~185~D~52~58~37~2026
Agustín Falcón~~ARG~LD~~2005-1-21~179~~48~52~45~2027
Álvaro Ocampo~~ARG~ZAG~~2004-7-12~184~E~47~50~13~2029
Gonzalo Zelarayán~~ARG~MEI~~2004-4-28~179~E~41~45~30~2027`);
T('DYJ', 68, 'Julio Vaccari', `
Matías Borgogno~Matías Nahuel Borgogno~ARG~GOL~~1998-8-21~187~D~71~72~1~2027~2070,23,0,0,0,0,0,0,0,0,0,1,0,3~=CA San Martín (San Juan)
Aarón Molinas~Aarón Nicolás Molinas~ARG~MEI~~2000-8-2~175~D~70~70~10~2027~2037,25,5,3,0,0,0,0,5,1,1,5,0,4
César Pérez~César Ignacio Pérez Maldonado~CHI~MC~~2002-11-29~176~D~69~70~8~2028~723,12,0,0,0,0,0,0,0,0,0,1
Juan Gutiérrez~Juan Manuel Gutiérrez Freire~URU~ATA~PE~2002-2-4~177~D~67~68~24~2030~1312,16,3,0,0,0,0,2,3,1,0,1
Domingo Blanco~Domingo Felipe Blanco~ARG~PD~~1995-4-22~167~D~66~67~27~2027~644,18,0,0,0,0,0,0,1,0,0,3~=Club Tijuana
Ezequiel Burdín~~URU~ZAG~~2002-6-12~~~64~65~6~
Tiziano Perrotta~~ARG~ATA~~2006-11-25~180~E~64~71~11~2027~833,13,4,0,3,0,0,0,1,1~ELC
Leandro Fernández~Leandro Miguel Fernández~ARG~PE~~1991-3-12~178~D~63~65~9~2027
Ayrton Portillo~~ARG~LD~~2000-8-18~182~D~63~63~16~2027~1397,17,3,0,0,0,0,1,1,0,0,6
Valentín Loza~~ARG~ZAG~~2002-5-23~~~63~63~28~
Julián López~Julián Alejo López~ARG~VOL~~2000-1-8~182~D~62~62~5~2026
David Martínez~Héctor David Martínez Corral~PAR~ZAG~~1998-1-21~185~E~62~63~21~2027~1119,17,1,0,0,0,0,0,1,1,0,8,0,12~RIV
Damián Fernández~Damián Ariel Fernández~ARG~ZAG~~2002-1-2~180~~62~63~29~
David Barbona~David Matías Barbona~ARG~PD~~1995-2-22~179~D~61~61~19~2026~500,16,1
Facundo Altamira~~ARG~PD~~2001-8-3~183~D~61~63~25~2027~~=CD Godoy Cruz Antonio Tomba
Lautaro Amadé~~ARG~GOL~~1999-12-21~193~D~59~59~36~2026
Fernando Román~Fernando Aurelio Román Villalba~PAR~LE~~1998-11-20~180~E~58~59~3~2027~1028,15,0,0,0,0,0,0,1,1,0,3
Lucas Souto~Lucas Alessandro Souto~ARG~LD~~1998-10-11~180~D~58~59~33~2026~1306,15,1,0,0,0,0,0,0,0,0,0,1
Agustín Hausch~~ARG~PD~~2003-5-21~177~D~58~59~17~2028~674,15,1
Máximo Rodríguez~~ARG~ZAG~~2005-1-4~~~57~61~40~
Demián Domínguez~~ARG~LE~~2006-1-14~179~~56~62~30~2027~~VEL
Samuel Lucero~~ARG~ZAG~~2005-7-29~184~E~53~59~2~2027~462,9,0,0,0,0,0,0,0,0,0,1
Mateo Aguiar~~ARG~MEI~~2007-3-18~168~~50~59~23~2028
Jeremías Lucco~~ARG~MEI~~2005-12-10~172~D~50~55~26~~~BEL
Nazareno Roselli~~ARG~ZAG~~2006-8-9~184~D~49~55~32~2028
Maximiliano Porcel~~ARG~MEI~~2006-1-2~178~E~46~50~22~2027~~VEL`);
T('TIG', 69, 'Diego Dabove', `
Felipe Zenobio~Felipe Tomás Zenobio~ARG~GOL~~2000-5-22~183~D~72~72~12~2029~1710,19,0,0,0,0,0,0,0,0,0,1
Ignacio Russo~Ignacio Russo Cordero~ARG~ATA~~2000-12-13~175~D~71~72~29~2028~1687,20,5,0,0,0,0,3,3,0,0,4,0,1
Jabes Saralegui~Jabes Esteban Saralegui~ARG~MC~VOL~2003-4-12~181~E~69~70~10~2027~828,13,0,0,0,0,0,0,2,0,0,1,1~BOC
Bruno Leyes~Bruno Javier Leyes Sosa~ARG~VOL~MC~2001-10-30~173~E~68~69~5~2027~1687,23,0,0,0,0,0,0,0,0,0,5~=CD Godoy Cruz Antonio Tomba
Alan Barrionuevo~Alan Enzo David Barrionuevo~ARG~ZAG~~1997-1-2~188~D~68~68~20~2027~1351,16,2,0,1,0,0,0,2,0,0,1
Santiago González~Santiago Iván González~ARG~MC~VOL~2003-5-3~182~D~68~69~27~2026
Mauro Méndez~Mauro Andrés Méndez Acosta~URU~ATA~~1999-1-17~179~D~68~69~33~2029~1379,16,6,0,2,0,0,1,3,0,0,3
Ian Subiabre~Ian Martín Subiabre~ARG~PD~ATA~2007-1-1~171~E~67~73~25~~893,20,2,0,0,0,0,0,2,1,1,3~RIV
Tiago Serrago~~ARG~MEI~~2004-2-5~175~D~65~70~11~2027~621,13,2~RIV
Santiago López~Santiago López Grobin~ARG~PE~~2006-2-9~170~D~64~72~22~~1311,22,2,0,0,0,0,1,2,0,2,4~IND
Gonzalo Requena~~ARG~ZAG~~2003-3-4~185~D~64~66~23~2027~576,7,0,0,0,0,0,0,0,0,0,1~=Instituto ACC
Nicolás Dubersarsky~~ARG~MC~~2004-12-21~188~D~64~68~16~2027~1171,28,0,0,0,0,0,0,1,0,0,4,0,1~=Austin FC
Gonzalo Martínez~Gonzalo Nicolás Martínez~ARG~MEI~~1993-6-13~170~E~64~64~28~2026~460,15,2,0,0,0,0,1,1,0,0,1
Federico Álvarez~Federico Hernán Álvarez~ARG~LE~~1994-8-7~183~E~63~63~24~2027~2849,38,1,0,0,0,0,0,2,0,1,7
Lautaro Morales~Lautaro Alberto Morales~ARG~GOL~~1999-12-16~187~D~63~64~26~2027~~LAN
Joaquín Laso~Joaquín Marcelo Laso~ARG~ZAG~~1990-7-4~185~D~62~62~2~2026~1500,17,0,0,0,0,0,0,1,0,0,4,0,14
Martín Garay~Héctor Martín Garay~ARG~LD~PD~1999-6-12~167~D~62~63~8~2026~536,10,0,0,0,0,0,0,1,1,0,2
Luciano Minniti~~ARG~LD~~2005-9-23~~~61~69~40~2028
Ramón Arias~Ramón Ginés Arias Quinteros~URU~ZAG~~1992-7-27~180~D~60~60~42~2026
Guillermo Soto~Guillermo Tomás Soto Arredondo~CHI~LD~~1994-1-19~175~D~60~60~17~2027~~=CD Universidad Católica
Valentín Moreno~~ARG~LD~~2003-2-19~173~D~59~60~4~2028~730,9,0,0,0,0,0,0,0,0,0,5
Alfio Oviedo~Alfio Ovidio Oviedo Álvarez~PAR~ATA~~1995-12-18~181~D~59~59~19~2026
Sebastián Medina~Sebastián Luciano Emanuel Medina~ARG~PE~MEI~2000-3-15~176~E~57~57~21~2026~482,14,1,0,0,0,0,0,0,0,0,1
Simón Rivero~~ARG~MC~~2003-4-16~172~E~56~58~7~2027~~BOC
Juan Villalba~~ARG~LE~~2006-3-15~173~E~53~61~32~2027
Manuel Fernández~~ARG~PD~~2004-10-8~183~D~45~48~18~2027~~VEL
Ángelo Marchese~~ARG~LE~~2004-8-2~173~E~41~43~15~2026
Tomás Fernández~~ARG~ZAG~~2004-1-7~181~D~41~45~38~2026`);
T('UNI', 69, 'Leonardo Madelón', `
Mateo Del Blanco~~ARG~LE~~2003-10-31~170~E~72~75~11~2028~1991,24,2,0,0,0,0,0,1,0,1,3
Matías Mansilla~Matías Lisandro Mansilla~ARG~GOL~~1996-1-15~192~D~72~72~21~2027~2160,24,0,0,0,0,0,0,0,0,0,4~EDL
Mauro Pittón~Mauro Rodolfo Pittón~ARG~VOL~~1994-8-8~181~D~72~73~30~~1784,23,0,0,0,0,0,0,0,0,0,6,0,16
Julián Palacios~~ARG~MEI~MC~1999-2-4~172~D~68~69~20~2026~1925,34,4,0,0,0,0,0,8,2,1,6
Lautaro Vargas~Lautaro Valentín Vargas~ARG~LD~~2005-2-1~173~D~68~73~35~2028~1804,22,0,0,0,0,0,0,2,2,0,7
Maizon Rodríguez~~URU~ZAG~~2003-5-22~185~D~67~69~2~2028~1372,16,1,0,0,0,0,0,0,0,0,2
Tomás González~~ARG~PE~~1997-11-2~~~67~68~10~
Marcelo Estigarribia~~ARG~ATA~~1995-4-10~184~D~66~66~19~2027~1703,23,5,2,2,0,0,0,1,0,0,6
Valentín Fascendini~~ARG~ZAG~~2003-3-13~184~E~65~65~13~~473,8,0,0,0,0,0,0,0,0,0,2,1
Juan Pablo Ludueña~~ARG~ZAG~~2003-2-11~185~D~65~67~26~2026~1467,18,0,0,0,0,0,0,1,0,0,2
Franco Fragapane~Franco Rodrigo Fragapane~ARG~PE~~1993-2-6~170~D~63~65~7~2026~486,14,1
Brahian Cuello~~ARG~PD~~1997-9-30~170~D~61~63~22~2026~733,12,2,0,0,0,0,0,0,0,0,3
Cristian Tarragona~~ARG~ATA~PE~1991-4-9~176~D~61~62~25~2026~1420,19,7,1,2,0,0,2,0,0,0,5
Bruno Pittón~Bruno Alejandro Pittón~ARG~LE~~1993-2-1~179~E~60~60~12~2026~537,14,0,0,0,0,0,0,0,0,0,2,0,1
Nicolás Paz~~ARG~ZAG~~2002-10-16~180~D~58~59~32~
Augusto Solari~Augusto Jorge Mateo Solari~ARG~PD~~1992-1-3~180~D~58~58~23~2026
Lucas Menossi~Lucas Ariel Menossi~ARG~MC~VOL~1992-7-11~165~D~57~58~5~2026~622,11,2,0,1,0,0,0,0,0,0,4
Agustín Colazo~~ARG~ATA~~2000-11-15~186~D~57~58~9~2028
Emiliano Álvarez~~URU~LD~~2001-2-6~175~D~56~57~4~
Enzo Roldán~Enzo Martín Roldán~ARG~MC~MEI~2000-12-8~176~D~54~55~27~
Claudio Corvalán~Gaston Claudio Corvalán~ARG~LE~~1989-3-23~179~E~54~56~3~~632,8,0,0,0,0,0,0,0,0,0,5,0,8
Nicolás Palavecino~~ARG~MEI~~2003-3-29~186~D~52~54~8~2027
Diego Díaz~~ARG~ATA~~2002-1-10~176~D~52~53~29~2028
Federico Gomes Gerth~~ARG~GOL~~2004-3-5~194~D~50~52~28~2026
Misael Aguirre~~ARG~PD~~2007-10-29~172~D~50~59~31~2028
Lucas Meuli~~ARG~GOL~~2001-6-30~185~E~43~43~40~2026
Emilio Giaccone~~ARG~MC~~2005-1-14~189~D~40~45~43~2026
Santiago Grella~~ARG~MEI~~2005-3-16~170~D~40~46~46~2028`);
T('PLA', 70, '', `
Nicolás López~Nicolás Federico López Alonso~URU~ATA~~1993-10-1~178~E~74~76~11~2027
Juan Pablo Cozzani~~ARG~GOL~~1998-10-9~184~D~72~72~30~2029~3690,41,0,0,0,0,0,0,1,0,0,4
Guido Mainero~~ARG~PD~PE~1995-3-23~177~D~70~71~7~2027~1773,25,3,0,0,0,0,0,2,1,0,2,0,5
Ignacio Vázquez~~ARG~ZAG~~1997-6-15~188~D~69~70~13~2028
Tomás Silva~Tomás Ariel Silva~ARG~LE~~2003-3-8~175~E~67~68~3~2028~1620,18,0,0,0,0,0,0,0,0,0,3
Maximiliano Amarfil~~ARG~VOL~~2001-11-3~174~D~67~67~15~2027~1623,21,0,0,0,0,0,0,1,0,0,8~=Club Cipolletti
Leonardo Heredia~Leonardo Matías Heredia~ARG~MEI~~1996-1-11~185~D~66~66~23~2027~1069,22,4,1,0,0,0,2,0,0,0,1~ARJ
Juan Ignacio Saborido~~ARG~LD~ZAG~1998-4-25~178~D~66~67~25~2027~1931,23,0,0,0,0,0,0,0,0,0,4
Franco Zapiola~Franco Zapiola Yamartino~ARG~MEI~MC~2001-2-19~173~E~65~66~10~2027~1405,24,2,0,0,0,1,0,0,0,0,4
Iván Gómez~~ARG~VOL~MC~1997-2-28~180~D~64~64~5~2027~953,12,1,0,0,0,0,0,1,0,0,1
Eugenio Raggio~~ARG~ZAG~~2001-8-31~180~D~64~64~6~2026~720,8,0,0,0,0,0,0,0,0,0,2
Gastón Togni~Gastón Alberto Togni~ARG~PE~~1997-9-20~180~E~64~65~16~2027~490,7,4,0,1,0,0,1,1,0,0,1~DYJ
Brian Bustos~~ARG~GOL~~1996-8-22~185~D~63~63~1~2026
Víctor Cuesta~Víctor Leandro Cuesta~ARG~ZAG~~1988-11-19~187~E~62~63~31~2026~1343,15,1,0,1,0,0,0,0,0,0,7
Juan Carlos Gauto~~ARG~PD~~2004-6-2~172~D~62~65~33~2027~1102,18,0,0,0,0,0,0,1,1~=FC Basel
Nicolás Retamar~~ARG~PD~~1999-2-6~175~D~62~62~43~2027~758,16,2,0,0,0,0,1,3,1~=Club Ferro Carril Oeste
Bruno Sepúlveda~Bruno Christian Sepúlveda~ARG~ATA~PD~1992-9-17~187~D~61~61~79~2027
Gonzalo Lencina~~ARG~ATA~PD~1997-10-18~178~D~61~61~99~2028~1318,23,2,0,0,0,0,0,1,0,0,1
Nicolás Sumavil~~ARG~GOL~~1999-11-20~185~D~60~60~22~2026
Santiago Quirós~Santiago Alexander Quirós~ARG~ZAG~~2003-3-4~179~E~60~63~32~2027~465,7~RAC
Tomás Nasif~~ARG~ATA~~2005-1-2~185~~60~63~9~2027
Bautista Merlini~~ARG~PE~~1995-7-4~179~D~60~61~18~2026~458,15,1,0,0,0,0,0,0,0,0,3
Augusto Lotti~Augusto Diego Lotti~ARG~ATA~PD~1996-6-10~179~D~60~61~21~2026~640,17,2,0,0,0,0,0,1
Agustín Lagos~~ARG~LD~~2001-10-9~184~D~59~60~4~2027~~VEL
Héctor Bobadilla~~PAR~ATA~~2001-6-8~177~~58~59~19~2027~~CER
Fabricio López~~ARG~LD~~2002-11-21~179~D~58~58~~2027~~=Club Deportivo Armenio
Felipe Bussio~~ARG~VOL~~2004-6-16~178~D~57~61~17~2027~505,10,0,0,0,0,0,0,0,0,0,2~VEL
Martín Barrios~Martín Barrios Do Santos~URU~MC~VOL~1999-1-24~177~D~56~57~24~2027~596,15,0,0,0,0,0,0,0,0,0,2~RAC
Pablo Ferreira~~ARG~MC~~2004-10-23~178~D~56~58~26~2029~1173,19,0,0,0,0,0,0,0,0,0,4,1
Celías Ingenthron~~ARG~LE~~2008-6-28~175~E~45~57~38~2027`);
T('IRI', 69, 'Alfredo Berti', `
Álex Arce~Álex Adrián Arce Barrios~PAR~ATA~~1995-6-16~187~D~73~74~9~2028
Sheyko Studer~Sheyko Darko Studer~ARG~ZAG~~2002-11-12~191~D~73~75~42~2028~1800,20,2,0,2,0,0,0,0,0,0,5,0,1
Maximiliano Salas~Maximiliano Nahuel Salas~ARG~ATA~PD~1997-12-1~172~E~72~73~17~2027~1098,22,1,0,0,0,0,1,2,0,0,5~RIV
Fabrizio Sartori~~ARG~ATA~~2002-7-15~178~D~70~70~43~2027~1307,19,7,0,2,0,0,4,0,0,0,2
Matías Fernández~~ARG~MEI~~2001-6-23~173~D~69~70~10~2028~1181,18,2,0,0,0,0,1,2,1,1,8
José Florentín~José Ignacio Florentín Bobadilla~PAR~MC~MEI~1996-7-5~181~E~69~70~25~2027~1877,22,4,0,1,0,0,0,0,0,0,3,0,4
Nicolás Bolcato~~ARG~GOL~~2004-5-6~185~D~68~71~30~2026~1336,15,0,0,0,0,0,0,0,0,0,1
Rodrigo Atencio~Rodrigo Uriel Atencio~ARG~PD~~2002-6-30~175~E~67~67~19~2027~1173,34,0,0,0,0,0,0,4,2,1,1~SPO
Tomás Bottari~~ARG~MC~~2001-4-26~173~D~66~67~5~2028~964,15,0,0,0,0,0,0,0,0,0,3
Gonzalo Ríos~Gonzalo Matías Ríos~ARG~PE~~1992-1-30~182~~66~67~11~
Alejo Osella~~ARG~ZAG~~2000-9-30~190~~64~65~13~2026~1142,17,4,0,3,0,0,0,0,0,0,2
Iván Villalba~Iván Emilio Villalba Chamorro~PAR~ZAG~~1995-1-19~182~D~64~65~40~2027~1661,21,1,0,1,0,0,0,0,0,0,6,0,1
Leonard Costa~~URU~ZAG~~1998-8-24~185~D~63~64~2~2027~1142,20,1,0,1,0,0,0,1,0,0,1,0,2
Luis Díaz~~COL~MC~~2000-8-9~~~63~64~23~
Juan Elordi~~ARG~LE~~1994-8-21~176~E~62~62~3~2027~1134,19,1,0,0,0,0,0,2,1,0,2~RAC
Luciano Gómez~Luciano Luis Gómez~ARG~LD~PD~1996-3-22~163~D~62~63~14~2027~773,14,2,0,0,0,0,0,3,0,1,2~ARJ
Leonel Bucca~~ARG~VOL~MC~1999-3-20~190~E~61~62~8~2026~1590,36,6,0,2,0,0,1,2,0,0,8
Ramiro Macagno~~ARG~GOL~~1997-3-18~185~D~61~62~12~2027~~=Levadiakos
Alex Vigo~Alex Vigo Gamaliel~ARG~LD~~1999-4-28~175~D~60~60~28~2028~757,13,0,0,0,0,0,0,0,0,0,5
Stefano Moreyra~Stefano Nahuel Moreyra~ARG~VOL~~2001-9-19~182~D~60~60~34~2026
Luis Sequeira~Luis Alberto Sequeira~ARG~MEI~MC~2003-1-8~172~D~59~61~77~2027~574,9,2,1,0,0,0,0,1,0,0,1~TAL
Santiago Cena~~ARG~ZAG~~2005-3-16~186~D~58~62~6~2026
Alessandro Riep~Alessandro Riep Klekoc~ARG~PD~~2003-7-3~174~D~57~58~20~2027~~=Audax Italiano
Diego Crego~~ARG~PE~~1997-6-19~173~E~55~57~27~2026
Victorio Ramis~Victorio Gabriel Ramis~ARG~ATA~PE~1994-7-7~181~D~54~55~7~2026
Kevin Vázquez~~ARG~VOL~~2001-3-19~175~D~54~55~32~2027~~VEL
Ezequiel Bonifacio~Ezequiel Augusto Bonifacio~ARG~LD~~1994-5-9~169~D~54~55~36~2026~520,11,0,0,0,0,0,0,1,0,0,2
Emmanuel Gómez Riga~~ARG~GOL~~2001-9-14~186~D~51~52~21~2027~~=CA Alvarado`);
T('GEL', 68, 'Ariel Pereyra', `
Nelson Insfrán~Nelson Federico Insfrán~ARG~GOL~~1995-5-24~179~D~72~73~23~2027~1468,17,0,0,0,0,0,0,0,0,0,1,0,2
Nicolás Barros Schelotto~~ARG~VOL~~2006-9-22~174~E~71~76~10~2027~1174,16,3,0,0,0,1,0,3,1,2,5
Marcelo Torres~Luis Marcelo Torres~ARG~ATA~PD~1997-11-6~180~D~69~71~32~2029~1257,16,7,2,0,0,0,0,1
Alexis Steimbach~~ARG~LD~~2002-7-25~184~D~68~68~25~2028~1338,15,0,0,0,0,0,0,3,0,0,7
Renzo Giampaoli~~ARG~ZAG~~2000-1-7~188~D~67~67~4~2027~1214,17,0,0,0,0,0,0,0,0,0,5~BOC
Manuel Panaro~Manuel Panaro Miramón~ARG~PD~~2002-12-28~181~D~67~68~7~2027~1048,19,1,0,0,0,0,0,1,0,0,4,2
Ignacio Miramón~Juan Ignacio Miramón~ARG~VOL~~2003-6-12~173~D~65~67~5~2027~797,13,0,0,0,0,0,0,0,0,0,5~=LOSC Lille
Enzo Martínez~Enzo Gabriel Martínez Suárez~URU~ZAG~~1998-4-29~183~E~65~66~21~2028~1350,15,2,0,2,0,0,0,0,0,0,4
Pedro Silva Torrejón~~ARG~LE~~1997-1-25~170~E~65~65~24~2026~3145,36,0,0,0,0,0,0,3,2
Agustín Auzmendi~~ARG~ATA~PD~1997-2-1~180~D~65~65~29~2027~699,21,3,0,2,0,0,0,2~=CD Godoy Cruz Antonio Tomba
Harlen Castillo~~COL~GOL~~1993-8-17~188~D~64~66~15~2027
Nacho Fernández~Ignacio Martín Fernández~ARG~MEI~MC~1990-1-12~182~E~63~64~8~2026~1238,19,2,0,0,0,0,0,2,0,0,8,0,14
Jeremías Merlo~~ARG~PE~~2006-6-20~170~D~58~65~11~2028
Lucas Janson~Lucas Ezequiel Janson~ARG~PE~~1994-8-16~171~D~58~59~17~2027~~BOC
Mateo Seoane~~ARG~VOL~~2004-2-9~178~D~57~61~18~2028
Pablo Aguiar~~PAR~VOL~~2006-3-18~171~D~57~67~33~
Maximiliano Zalazar~~ARG~PD~~2001-3-8~175~D~57~58~43~2027~~BOC
Germán Conti~Germán Andrés Conti~ARG~ZAG~~1994-6-3~193~D~56~56~13~2027~~RAC
Augusto Max~~ARG~MC~VOL~1992-8-10~168~D~56~57~16~2026~1122,13,0,0,0,0,0,0,1,0,0,5
Franco Torres~Franco Ramón Torres~ARG~PD~~1999-5-25~172~D~56~57~26~2026~586,16,2,0,0,0,0,0,0,0,0,4
Agustín Colazo~~ARG~VOL~~2005-1-3~~~55~60~19~2027
Matías Melluso~Matías Germán Melluso~ARG~LE~ZAG~1998-6-9~170~E~54~54~22~2026
Facundo Di Biasi~~ARG~VOL~~2005-6-22~175~D~54~61~39~2028
Gonzalo Errecalde~~ARG~ZAG~~2000-3-30~186~D~53~54~14~2026
Bautista Barros Schelotto~Bautista Barros Schelotto Suárez~ARG~LD~~2000-1-13~181~D~52~52~31~2026
Juan Pérez~Juan José Pérez Suaza~COL~MEI~PD~2004-7-25~169~E~51~54~20~2027~~=Deportivo Pereira
Fabricio Corbalán~~ARG~LD~~2003-9-29~170~D~48~49~28~2026
Julián Kadijević~~ARG~GOL~~2004-1-27~186~D~46~48~27~2027
Leandro Mamut~Leandro Juan Hugo Mamut~ARG~MEI~~2003-12-31~178~D~46~47~34~2026
Juan Cortazzo~~ARG~ZAG~~2005-10-18~191~D~44~50~35~2027`);
T('PEN', 72, 'Diego Aguirre', `
Jonathan Rodríguez~Jonathan Javier Rodríguez Portillo~URU~ATA~PD,PE~1993-7-6~178~D~76~77~33~2027
Matías Arezo~Douglas Matías Arezo Martínez~URU~ATA~~2002-11-21~177~D~74~76~19~2029
Diego Laxalt~Diego Sebastián Laxalt Suárez~URU~LE~PE~1993-2-7~178~E~74~76~93~2026~1075,18,0,0,0,0,0,0,0,0,0,1
Maximiliano Olivera~Maximiliano Martín Olivera de Andrea~URU~LE~~1992-3-5~182~E~72~72~15~2026
Abel Hernández~Abel Mathías Hernández Platero~URU~ATA~~1990-8-8~185~E~71~72~99~2027
Javier Cabrera~Marcelo Javier Cabrera Rivera~URU~PE~~1992-3-18~168~~69~69~7~2026
Leonardo Fernández~Leonardo Cecilio Fernández López~URU~MEI~~1998-11-8~167~~69~70~10~2027
Mauricio Lemos~Paolo Mauricio Lemos Merladett~URU~ZAG~~1995-12-28~187~D~68~69~3~2026
Washington Aguerre~Washington Omar Aguerre Lima~URU~GOL~~1993-4-23~187~~68~69~29~2027
Sebastián Britos~Sebastián Javier Britos Rodríguez~URU~GOL~~1988-1-2~190~~67~67~1~2027
Tomás Olase~~URU~MC~~1999-9-28~~~67~67~16~
Leandro Umpiérrez~~URU~MEI~~1998-10-9~~~67~68~32~
Germán Pezzella~Germán Alejo Pezzella~ARG~ZAG~~1991-6-27~190~D~66~68~2~2027~742,10,0,0,0,0,0,0,0,0,0,4,0,1
Eric Remedi~Eric Daian Remedi~ARG~VOL~~1995-6-4~169~~66~67~5~2026
Lucas Ferreira~Lucas Agustín Ferreira Zagas~URU~ZAG~~2000-6-16~189~D~66~66~6~2027~900,10,1,0,1,0,0,0,1,0,0,3~DYJ
Nicolás Fernández~Roberto Nicolás Fernández Fagundez~URU~MC~VOL~1998-3-2~178~D~66~66~8~2028~636,8,0,0,0,0,0,0,1,0,0,7,0,1
Matías González~~URU~LD~~2000-8-6~~~66~67~25~
Lucas Hernández~Lucas Camilo Hernández Perdomo~URU~LE~~1992-8-5~175~~66~66~27~2026
Stiven Muhlethaler~~URU~MC~~2000-8-7~~~66~67~30~
Brandon Álvarez~~URU~ATA~~2001-6-14~~~66~66~40~
Eduardo Darias~Washington Eduardo Darias Lafuente~URU~VOL~~1998-2-28~173~~65~66~13~2027
Kevin Rodríguez~~URU~ZAG~~2003-4-21~~~65~67~20~
Facundo Álvez~~URU~ZAG~~2002-5-22~~~65~66~22~
Ignacio Alegre~~URU~ZAG~~2002-5-21~~~65~66~28~
Thiago Espinosa~Thiago Nahuel Espinosa Novat~URU~LE~~2004-11-9~176~E~64~66~26~2027~~=CF América
Andrés Madruga~~URU~ZAG~~2001-6-18~~~64~65~~
Jesús Trindade~Jesús Emiliano Trindade Flores~URU~VOL~LD~1993-7-10~176~~63~63~21~2027
Facundo Batista~Facundo Agustín Batista Ochoa~URU~ATA~PE~1999-1-16~182~D~62~64~9~2027~1625,29,11,2,0,0,0,0,1,0,0,3
Leandro Díaz~~URU~GOL~~2005-1-7~~~59~64~12~
Gonzalo Gelini~~ARG~PD~~2006-12-15~179~~52~60~23~2027~~BOC`);
T('NAC', 72, 'Jorge Bava', `
Gastón Martirena~Gastón Nicolás Martirena Torres~URU~LD~~2000-1-5~173~D~71~72~15~2027~1079,14,1,0,0,0,0,0,4,2,0,3~RAC
Luciano Boggio~Luciano Boggio Albín~URU~MC~MEI~1999-3-10~175~D~69~70~6~2027
Maxi Gómez~Maximiliano Gómez González~URU~ATA~PE~1996-8-14~186~D~69~70~9~2027
Maximiliano Silvera~Maximiliano Joaquín Silvera Cabo~URU~PE~~1997-9-5~176~~68~69~11~2028
Agustín Dos Santos~~URU~MC~~2001-7-6~~~67~67~10~
Tomás Viera~~URU~LE~~1998-11-21~~~67~68~32~
Luis Mejía~Luis Ricardo Mejía Cajar~PAN~GOL~~1991-3-16~191~E~66~66~1~2027
Agustín Rogel~Agustín Maximiliano Rogel Paita~URU~ZAG~~1997-10-17~191~D~66~66~2~2027~450,5
Francisco Calvo~Francisco Javier Calvo Quesada~CRC~ZAG~~1992-7-8~180~E~66~67~5~2028~4919,56,6,0,5,0,0,0,2,0,0,16,2,1
Lucas Rodríguez~~URU~MEI~~1999-10-20~~~66~67~23~
Tomás Verón Lupi~~ARG~PD~~2000-9-3~173~D~66~67~27~2027~635,23,3,0,0,0,1,0,2,2,0,3~=Grasshopper Club Zurique
Tiziano Correa~~URU~PE~~1999-10-18~~~66~67~29~2027
Pavel Núñez~~URU~ATA~~2001-6-14~~~65~65~18~
Camilo Cándido~Camilo Damián Cándido Aquino~URU~LE~~1995-6-2~174~E~65~65~21~2027~862,13,0,0,0,0,0,0,1,1,0,6,1
Rodrigo Martínez~~URU~PD~~2000-7-16~~~65~66~31~
Nicolás Rodríguez~Nicolás Alejandro Rodríguez Charquero~URU~LD~~1991-7-22~183~~64~64~7~2026
Alexis Martín Arias~~ARG~GOL~~1992-7-4~185~~64~64~22~2028
Benjamín Núñez~~URU~ZAG~~2003-4-27~~~64~67~24~
Ignacio Suárez~Ignacio Nahuel Suárez Ferreira~URU~GOL~~2002-2-5~184~~64~64~25~2026
Emiliano Ancheta~Emiliano Ancheta Da Rosa~URU~LD~~1999-6-9~179~~64~64~13~2027
Rubén Botta~Rubén Alejandro Botta Montero~ARG~MEI~~1990-1-31~175~E~64~64~20~2027~1176,18,1,0,0,0,0,0,2,0,0,7,1
Santiago Silva~Santiago Fabián Silva Silva~URU~VOL~~2004-8-20~181~~63~67~8~2027~~=CD Huachipato
Bruno Zuculini~~ARG~VOL~MC~1993-4-2~182~D~63~63~36~2028~640,16,1,0,0,0,0,0,2,1,0,2
Nahuel Gelos~~URU~ATA~~2003-4-23~~~62~65~77~2027
Alejandro Martínez~Silvio Alejandro Martínez~ARG~PE~~1997-4-16~171~E~61~62~14~2027
Luciano González~~URU~VOL~~2005-1-20~~~59~64~39~
Juan Ignacio García~~URU~VOL~~2004-2-6~~~59~63~56~`);
T('OLI', 69, 'Vitamina Sánchez', `
Derlis González~Derlis Alberto González Galeano~PAR~ATA~MEI~1994-3-20~172~D~74~74~10~2026
Fernando Cardozo~Fernando David Cardozo Paniagua~PAR~PD~~2001-2-8~170~D~70~71~7~2027
Richard Ortiz~Richard Ortiz Busto~PAR~VOL~~1990-5-22~174~~66~67~6~2026
Bryan Bentaberry~~URU~LD~~1999-9-2~~~65~66~2~
Raúl Cáceres~Raúl Alejandro Cáceres Bogado~PAR~LD~~1991-9-18~180~D~65~66~27~2026~1691,20,2,0,1,0,0,0,2,0,0,6
Pedro Zarza~~PAR~PE~~1997-12-19~~~65~66~33~
Franco Alfonso~~ARG~PD~~2002-5-4~165~D~65~66~35~2028
Gastón Olveira~Gastón Hernán Olveira Echeverría~PAR~GOL~~1993-4-21~191~D~64~65~1~2026
Lucas Verza~~PAR~GOL~~1997-11-3~~~64~65~13~
César Olmedo~~PAR~LE~~1997-11-26~~~64~65~21~
Juan Vera~Juan Ángel Vera Gómez~PAR~ZAG~~1999-2-5~~~64~65~22~2026
Alan Rodríguez~Alan Francisco Rodríguez Armoa~PAR~LE~~2000-8-15~172~~64~65~30~2027~~ROS
Braian Romero~Braian Ezequiel Romero~ARG~ATA~~1991-6-15~180~D~64~65~31~2027~858,17,3,1,0,0,0,0,0,0,0,7,0,2
Alex Franco~~PAR~MC~~2002-5-23~~~63~64~8~
Sebastián Quintana~~PAR~MC~~2000-8-17~~~63~64~18~
Gabriel Ávalos~Gabriel Ávalos Stumpfs~PAR~ATA~~1991-7-9~191~~63~64~9~2028
Gustavo Vargas~~PAR~LD~~2000-8-14~~~63~64~14~
Eduardo Delmas~~PAR~MC~~1999-9-27~~~63~64~20~
Esteban Matus~Esteban Patricio Matus Castro~CHI~LE~~2002-2-12~170~E~63~64~23~2030
Tiago Caballero~~PAR~PD~~1999-9-24~~~63~64~24~
Iván Leguizamón~Iván Ezequiel Leguizamón~PAR~MC~~2002-7-3~~~63~63~29~2027
Sebastián Lentinelly~Carlos Sebastián Lentinelly Villavicencio~URU~GOL~~1997-8-7~187~~62~63~12~2026
Richard Sánchez~Richard Rafael Sánchez Guerrero~PAR~VOL~~1996-3-29~176~~62~63~26~2027~~RAC
Sebastián Ferreira~Carlos Sebastián Ferreira Vidal~PAR~ATA~~1998-2-13~181~D~62~62~11~2026
Rodney Redes~Rodney Iván Redes Cáceres~PAR~PD~~2000-2-22~173~~62~63~17~2026
César Miño~César Eduardo Miño Amarilla~PAR~PD~~2000-8-16~~~62~62~~
Mateo Gamarra~Mateo Gamarra González~PAR~ZAG~~2000-10-20~180~E~61~61~15~2027~~CAP
Tim Payne~Timothy John Payne~NZL~LD~ZAG~1994-1-10~179~D~61~62~4~2027~2795,37,1,0,1,0,0,0,10,3,2,2,0,1
Romeo Benítez~Bernardo Romeo Benítez Fariña~PAR~PE~PD~2002-11-14~170~D~61~61~37~2027~~CAP
Rubén Lezcano~Rubén Dario Lezcano Portillo~PAR~MEI~~2004-2-9~178~E~59~64~19~2027~~FLU`);
T('CER', 70, 'Gustavo Costas', `
Sergio Araujo~Sergio Ezequiel Araujo~ARG~ATA~PE~1992-1-28~180~D~72~73~21~2026
Manuel Roffo~~ARG~GOL~~2000-4-4~177~D~71~72~1~2029~2160,24,0,0,0,0,0,0,0,0,0,2
Jorge Morel~Jorge Emanuel Morel Barrios~PAR~ZAG~~1998-1-22~180~D~69~70~5~2027
Lucas Merolla~Lucas Gabriel Merolla~ARG~ZAG~~1995-6-27~196~E~68~68~6~2028~1193,16,1,0,1,0,0,0,0,0,0,8,1
Juan Iturbe~Juan Manuel Iturbe~PAR~PE~PD~1993-6-4~172~E~68~68~11~2027
Agustín Almendra~Agustín Ezequiel Almendra~ARG~MC~MEI~2000-2-11~182~D~68~70~20~2029~1069,19,0,0,0,0,0,0,0,0,0,1
Derlis Rodríguez~Derlis Osmar Rodríguez Maciel~PAR~MEI~~1997-9-18~176~~67~67~7~2026
Pablo Vegetti~Pablo Ezequiel Vegetti Pfaffen~ARG~ATA~PE~1988-10-15~188~D~66~67~19~2028~2339,35,14,3,3,0,0,1,1,0,0,3,0,27
Robert Piris Da Motta~Robert Ayrton Piris Da Motta Mendoza~PAR~VOL~~1994-7-26~180~D~66~67~26~2027
Cecilio Domínguez~Cecilio Andrés Domínguez Ruiz~PAR~PE~~1994-8-11~177~~66~67~10~
Ignacio Aliseda~Ignacio Santiago Aliseda~ARG~PE~~2000-3-14~169~E~66~67~31~2026~1148,20,6,0,2,0,0,2,5,1,0,1
Mateo Klimowicz~~ALE~MEI~~2000-7-6~181~D~66~67~40~2027
Ángel Martínez~~PAR~GOL~~1997-11-1~~~65~66~12~
Carlos Franco~~PAR~MEI~~1998-10-23~~~65~65~28~
Josué Servín~~PAR~MEI~~1998-10-27~~~65~65~39~
Abel Luciatti~Brian Abel Luciatti~ARG~ZAG~~1993-2-18~180~~64~65~3~
Cristhian Paredes~Cristhian Fabián Paredes Maciel~PAR~MC~~1998-5-18~182~D~64~65~8~2026~845,25,2,0,1,0,0,0,0,0,0,7,0,2
Gastón Giménez~Gastón Claudio Giménez~PAR~MC~~1991-7-27~188~~64~65~30~2026
Fabricio Domínguez~Fabricio Domínguez Huertas~URU~LD~~1998-6-24~177~D~63~64~2~2030
Blas Riveros~Blas Miguel Riveros Galeano~PAR~LE~~1998-2-3~177~E~63~63~15~2026
Iván Ramírez~Iván Rodrigo Ramírez Segovia~PAR~LD~~1994-12-8~177~~63~63~16~2026
Jonathan Torres~Jonathan Gabriel Torres~ARG~ATA~~1996-12-29~184~~63~63~27~2027
Gustavo Velázquez~Víctor Gustavo Velázquez Ramos~PAR~ZAG~~1991-4-17~179~D~62~62~23~2026
César Bobadilla~~PAR~MC~~2003-4-25~~~62~65~32~
Carlos Chena~~PAR~MC~~2003-4-27~~~62~65~34~
Amín Cristaldo~~PAR~MC~~2003-4-21~~~62~65~38~
Guillermo Benítez~Ángel Guillermo Benítez~ARG~LE~~1993-12-8~170~~61~61~13~2026
Ariel Gamarra~Pablo Ariel Gamarra González~PAR~VOL~~2003-2-26~175~D~61~62~18~2029
Gatito Fernández~Roberto Júnior Fernández Torres~PAR~GOL~~1988-3-29~191~D~61~61~25~2026
Santiago Mosquera~Hárold Santiago Mosquera Caicedo~COL~PE~~1995-2-7~172~D~61~62~33~2027~1564,20,6,1,0,0,0,1,3,0,1,3`);
T('CCO', 69, 'Daniel Morón', `
Maximiliano Romero~Maximiliano Samuel Romero~ARG~ATA~~1999-1-9~179~D~69~70~19~2027~~ARJ
Jonathan Villagra~Jonathan Gabriel Villagra Bustamante~CHI~ZAG~~2001-3-28~183~~67~68~2~2030
Lautaro Pastrán~Lautaro Leonel Pastrán Tello~ARG~PE~~2002-6-27~173~~67~68~10~2027~~BEL
Alonso Olguín~~CHI~LE~~1998-11-15~~~66~67~3~
Javier Correa~Javier Marcelo Correa~ARG~PD~~1992-10-23~184~~66~66~9~2027
Diego Ulloa~Diego Ismael Ulloa Nuñez~CHI~ZAG~~2003-6-16~178~~66~71~26~2027
Joaquín Sosa~Enzo Joaquín Sosa Romañuk~URU~ZAG~~2002-1-10~189~E~65~67~4~2027~~BOL
Matías Fernández~Matías Ignacio Fernández Cordero~CHI~LE~~1995-8-14~173~~65~66~13~2026
Vicente Martínez~~CHI~PE~~1998-10-2~~~65~66~32~
Víctor Méndez~Víctor Felipe Méndez Obando~CHI~VOL~~1999-9-23~172~D~64~65~5~2027~821,13,0,0,0,0,0,0,1,0,0,1
Marcos Bolados~Marcos Nikolas Bolados Hidalgo~CHI~ATA~~1996-2-28~170~~64~64~11~2026
Jeyson Rojas~Jeyson Alejandro Rojas Orellana~CHI~ZAG~~2002-1-23~185~~64~65~28~2027
Vozinha~Josimar José Évora Dias~CPV~GOL~~1986-6-3~189~D~64~65~29~2026
Bruno Torres~~CHI~LD~~1999-9-8~~~64~65~39~
Fernando De Paul~Fernando Carlos De Paul Lanciotti~CHI~GOL~~1991-4-25~183~~63~63~1~2026
Tomás Alarcón~Tomás Jesús Alarcón Vergara~CHI~VOL~~1999-1-19~175~D~63~64~6~2027
Álvaro Madrid~Álvaro Alfredo Alejandro Madrid Gaete~CHI~MC~VOL~1995-4-5~179~D~63~63~8~2027~~=CD Everton
Claudio Aquino~Claudio Ezequiel Aquino~ARG~MC~~1991-7-24~172~~63~64~22~2026
Iván Román~Iván Ramiro Román Hurtado~CHI~ZAG~~2006-7-12~183~D~63~69~17~2027~1145,18,1,0,1,0,0,0,0,0,0,7~CAM
Javier Méndez~Óscar Javier Méndez Albornoz~URU~VOL~~1994-12-5~184~~63~63~20~2027
Yastin Cuevas~~CHI~ATA~~2001-6-26~~~63~64~30~
Rodrigo Catalán~~CHI~MC~~2001-7-13~~~63~64~34~
Eduardo Villanueva~~CHI~GOL~~2003-4-19~~~62~65~12~
Erick Wiemberg~Erick Andrés Wiemberg Higuera~CHI~LE~ZAG~1994-6-20~177~E~61~61~21~2027
Arturo Vidal~Arturo Erasmo Vidal Pardo~CHI~MC~VOL~1987-5-22~180~D~61~63~23~2026
Francisco Marchant~Francisco Javier Marchant Madrid~CHI~PD~~2006-7-31~170~~58~66~7~2027
Leandro Hernández~Leandro Aníbal Hernández Espinoza~CHI~PD~~2005-6-13~173~~58~64~24~2028
Felipe Raipán~~CHI~ATA~~2005-2-27~~~56~61~50~`);
T('UCH', 68, 'Fernando Gago', `
Fabián Hormazábal~Fabián Marcelo Hormazábal Berríos~CHI~LD~~1996-4-26~176~D~68~69~17~2028
Javier Altamirano~Javier Adolfo Altamirano Altamirano~CHI~MEI~~1999-9-21~172~E~67~67~19~2028
Cristopher Toselli~Cristopher Benjamín Toselli Ríos~CHI~GOL~~1988-6-15~183~~66~67~1~2026
Igor Lichnovsky~Igor Lichnovsky Osorio~CHI~ZAG~~1994-3-7~188~D~66~66~3~2028~1170,13,0,0,0,0,0,0,2,0,0,3
Gabriel Castellón~Gabriel Jesús Castellón Velazquez~CHI~GOL~~1993-9-8~192~D~66~67~25~2027
Octavio Rivero~Raúl Octavio Rivero Falero~URU~ATA~~1992-1-24~185~~65~65~9~2027
Tobías Reinhart~Tobías Elián Reinhart~ARG~PE~~2000-5-21~176~~65~66~15~2028
Matías Riquelme~~CHI~MEI~~1998-10-2~~~65~66~26~
Juan Martín Lucero~~ARG~ATA~PD~1991-10-10~179~D~64~64~18~~1411,27,3,0,1,0,0,0,1,0,0,6,0,7
Charles Aránguiz~Charles Mariano Aránguiz Sandoval~CHI~MC~VOL~1989-4-17~171~D~64~65~20~2026
Maximiliano Guerrero~Maximiliano Gabriel Guerrero Peña~CHI~PD~~2000-1-15~170~D~63~64~7~2028
Israel Poblete~Israel Elías Poblete Zúñiga~CHI~VOL~~1995-6-22~175~~63~63~8~2028
Vicente Ramírez~~CHI~ATA~~2002-5-4~~~63~63~34~
Nicolás Ramírez~Nicolás Enrique Ramírez Aguilera~CHI~ZAG~~1997-5-1~182~~62~63~5~2026
Elías Rojas~~CHI~MC~~2003-4-10~~~62~65~16~
Matías Zaldivia~Matías Ezequiel Zaldivia~CHI~ZAG~~1991-1-22~185~~62~63~22~2027
Marcelo Morales~Marcelo Ariel Morales Suárez~CHI~LE~~2003-6-6~177~E~61~62~14~~~=Red Bull New York
Eduardo Vargas~Eduardo Jesús Vargas Rojas~CHI~ATA~PD~1989-11-20~173~D~61~62~11~2027
Agustín Arce~Agustín Matías Arce Melli~CHI~MEI~MC~2005-1-24~179~D~61~67~28~2027
Jhon Cortés~~CHI~ATA~~2004-2-5~~~59~62~13~
Diego Vargas~~CHI~ZAG~~2005-1-17~~~58~63~4~
Nicolás Fernández~Nicolás Esteban Fernández Muñoz~CHI~LD~ZAG~1999-8-3~175~D~58~59~6~2027
Lucas Barrera~Lucas Emilio Barrera Halicki~ARG~MC~~2006-4-21~182~~58~65~29~2030
Gonzalo Reyna~Gonzalo Ezequiel Reyna~ARG~PD~~2006-7-23~169~~58~66~32~2027~~RAC
Ignacio Vásquez~Ignacio Antonio Vásquez González~CHI~MEI~~2006-5-22~172~~56~63~23~2027
Bianneider Tamayo~Bianneider Nauj Tamayo Escalona~VEN~ZAG~~2005-1-13~185~E~56~60~31~2029
Marcelo Díaz~Marcelo Alfonso Díaz Rojas~CHI~VOL~MC~1986-12-30~165~D~50~51~21~2026`);
T('ANL', 69, 'Lucas González', `
James Rodríguez~James David Rodríguez Rubio~COL~MEI~PD~1991-7-12~181~E~73~73~23~2027~1559,29,2,1,0,0,0,0,8,2,2,4,1,14
Cristian Arango~Cristian Daniel Arango Duque~COL~ATA~PE~1995-3-9~178~D~71~72~17~2027~1779,21,13,3,3,0,0,0,3,2,0,6,0,2~=San Jose Earthquakes
Juan Rengifo~~COL~MEI~~2005-4-2~173~E~70~77~19~2028
Alfredo Morelos~Alfredo José Morelos Aviléz~COL~ATA~~1996-6-21~177~D~69~69~9~2028~1148,18,6,1,1,0,0,1,3,0,0,3
Jorman Campuzano~Jorman David Campuzano Puentes~COL~VOL~MC~1996-4-30~175~D~68~69~21~2028~1314,17,3,3,0,0,0,0,2,0,0,5,0,1
Matías Lozano~~COL~MEI~~1997-12-11~~~67~68~35~
Xavi Ríos~~COL~LE~~1998-10-25~~~66~67~31~
Luis Landázuri~~COL~MC~~2000-8-18~~~66~66~37~
Elías Cabrera~Elías Lautaro Cabrera~ARG~MEI~~2003-2-25~172~D~66~67~22~2027~773,13,0,0,0,0,0,0,3,0,1,3~VEL
Mateus Uribe~Andrés Mateus Uribe Villa~COL~VOL~~1991-3-21~182~D~65~66~8~2027~956,16,1,0,0,0,0,0,3,0,0,4,1,1
Franco Armani~~ARG~GOL~~1986-10-16~189~D~65~65~34~2027~1036,12,0,0,0,0,0,0,0,0,0,0,0,12
Edwin Cardona~Edwin Andrés Cardona Bedoya~COL~MEI~~1992-12-8~182~D~65~65~10~2027~1195,19,4,2,0,0,0,1,5,1,0,4,0,2
Andrés Román~Andrés Felipe Román Mosquera~COL~LD~~1995-10-5~183~D~64~65~6~2029~888,11,2,0,0,0,0,1,0,0,0,1
Andrés Reyes~Andrés Felipe Reyes Ambuila~COL~ZAG~~1999-9-8~191~D~64~64~15~2026
Ian Poveda~Ian Carlo Poveda-Ocampo~COL~PD~MEI,PE~2000-2-9~167~E~64~65~99~2027
William Tesillo~William José Tesillo Gutiérrez~COL~ZAG~LE~1990-2-2~185~E~62~63~16~2027~1317,16,2,0,0,0,0,0,0,0,0,8,1,2
Andrés Sarmiento~Andrés De Jesús Sarmiento Salas~COL~PE~~1998-1-15~176~D~62~63~29~2027~930,18,4,0,0,0,0,1,0,0,0,1
Juan Manuel Zapata~Juan Manuel Zapata Zumaque~COL~MC~VOL~2000-5-19~179~D~62~63~80~2028~569,8,2,0,0,0,0,0,0,0,0,0,1
Kevin Parra~~COL~PE~~2003-2-22~168~D~62~65~30~2027~1280,17,4,0,0,0,0,2,0,0,0,2,1
Samuel Velásquez~Samuel Velásquez Uribe~COL~LE~~2003-5-29~174~E~61~62~33~2027~1023,18,1,0,0,0,0,0,2,1,0,1
Nicolás Rodríguez~Nicolás Santiago Rodríguez Calderón~COL~PD~PE~2004-4-25~172~E~61~65~13~2027~~=Orlando City SC
César Haydar~César Rafael Haydar Villarreal~COL~ZAG~~2001-3-31~183~E~60~61~4~2029~714,10,1,0,0,0,0,0,0,0,0,2
Marlos Moreno~Marlos Moreno Durán~COL~PE~~1996-9-20~171~D~60~62~7~2026~879,17,1,0,0,0,0,0,0,0,0,3,1
Juan Rosa~~COL~PD~~2007-7-4~~~60~70~24~
Felipe Marín~~COL~VOL~~2005-1-19~~~59~64~14~
Luis Marquinez~Luis Miguel Marquinez Preciado~COL~GOL~~2003-4-10~187~E~58~58~25~2029
Yeicar Perlaza~~COL~LD~~2003-1-24~180~D~56~58~27~2027
Milton Casco~Milton Óscar Casco~ARG~LE~~1988-4-11~170~D~56~57~20~2026
Néider Parra~~COL~ZAG~~2005-4-30~192~~55~60~3~2028
Edimer Zea~~COL~GOL~~2007-1-22~~~54~62~44~`);
T('MLL', 67, 'Alberto Gamero', `
Jaine Barreiro~Jaine Stiven Barreiro Solis~COL~ZAG~~1994-6-19~187~D~70~72~4~2028~2162,25,0,0,0,0,0,0,0,0,0,6,0,17
Juan Cuadrado~Juan Guillermo Cuadrado Bello~COL~PD~LD~1988-5-26~176~D~70~70~7~2027~1721,52,1,1,0,0,0,0,3,2,1,7,1
Rodrigo Contreras~Rodrigo Nicolás Contreras~ARG~ATA~~1995-10-27~182~E~67~67~27~2027~~=Deportes Antofagasta
Leonardo Castro~Leonardo Fabio Castro Méndez~COL~ATA~~1992-6-14~174~D~66~66~23~2028~706,10,3,1,0,0,0,0,0,0,0,3,1
Rodrigo Ureña~Rodrigo Andrés Ureña Reyes~CHI~VOL~~1993-3-1~178~D~65~65~18~2027
Andrés Llinás~Andrés Llinás Montejo~COL~ZAG~~1997-7-23~188~D~65~67~26~2029
Javier Burrai~Javier Nicolás Burrai~EQU~GOL~~1990-10-9~189~D~64~64~1~2027~1440,16,0,0,0,0,0,0,0,0,0,3,0,1
Sebastián Mosquera~~COL~PD~~1999-9-13~~~64~64~35~
Darwin Cortés~~COL~ZAG~~2003-4-22~~~63~65~5~
Andrey Estupiñán~~COL~PE~~1994-7-5~175~D~63~63~11~2028~1300,18,6,3,0,0,0,0,0,0,0,8
Jorge Arias~Jorge Enrique Arias de la Hoz~COL~ZAG~~1992-11-13~183~E~63~64~17~2027~1453,17,1,0,0,0,0,0,1,0,0,8,1,7
Mateo García~~COL~MC~~1998-8-28~178~D~63~63~19~2028~1087,13,0,0,0,0,0,0,1,0,0,5,0,2
Sebastián Valencia~~COL~LE~~1996-7-3~~E~63~63~22~2028~1502,18,4,2,0,0,2,0,3,1,1,8,1
Jhostin Díaz~~COL~GOL~~2002-5-13~~~62~62~38~
Daniel Ruiz~Daniel Felipe Ruiz Rivera~COL~PE~~2001-7-30~171~E~62~63~10~2027~552,9,0,0,0,0,0,0,0,0,0,1
Francisco Chaverra~~COL~PE~~2000-3-13~172~E~62~63~13~2027~1143,18,3,2,0,0,0,0,2,1,1,4~=Independiente Medellín
Carlos Sarabia~~COL~LD~~2005-6-13~182~D~59~63~2~
Sergio Mosquera~~COL~ZAG~~1994-2-9~185~D~59~59~6~~703,9,0,0,0,0,0,0,0,0,0,2,1
Julián Angulo~~COL~PD~~2002-5-14~183~D~59~59~24~2027~1203,18,3,0,0,0,0,1,5,1,0,2,1~=Independiente Medellín
James Aguirre~~COL~GOL~~1992-5-21~180~D~58~60~12~2027~1440,16,0,0,0,0,0,0,0,0,0,3,0,7~=Once Caldas
Danovis Banguero~Danovis Banguero Lerma~COL~LE~ZAG~1989-10-27~185~E~58~59~20~2026~1313,16,2,0,0,0,1,0,2,0,0,6
Sebastián Viveros~~COL~MC~~2004-12-21~188~D~58~60~30~2029
Cristian Uparela~~COL~ZAG~~2004-3-6~~~57~61~43~
Santiago Giordana~~ARG~ATA~~1995-5-3~181~D~56~56~32~2026~653,15,2,0,1,0,0,0,3,0,0,1,1
Jhomier Guerrero~~COL~ZAG~~2005-1-23~~~56~61~34~
Juan Carlos Pereira~~COL~MC~~1993-2-8~182~D~55~55~21~
David Mackalister Silva~David Mackalister Silva Mosquera~COL~MEI~MC~1986-12-13~175~D~54~55~14~2026~467,6,0,0,0,0,0,0,2,0,1,1,0,5
Darwin Quintero~Carlos Darwin Quintero Villalba~COL~MEI~~1987-9-19~165~D~54~55~25~2026~1260,16,3,1,1,0,0,0,3,0,0,1,0,14
Samuel Martín~~COL~LD~~2006-1-1~~D~53~57~3~2028~1095,13,0,0,0,0,0,0,1,1,0,2
Dewar Victoria~~COL~MC~~2001-3-19~176~D~50~50~8~2028~735,15,1,0,0,0,0,0,0,0,0,6,1`);
T('LDU', 71, 'Gustavo Álvarez', `
Deyverson~Deyverson Brum Silva~BRA~ATA~PE~1991-5-8~187~E~70~72~16~2026~1170,27,7,1,2,0,0,0,0,0,0,4
Lucas Rodríguez~Lucas Ariel Rodríguez~ARG~MEI~PD~1997-4-27~170~D~68~68~7~2027~801,18,0,0,0,0,0,0,3,1,0,1
Alexander Alvarado~Alexander Antonio Alvarado Carriel~EQU~PE~~1999-4-21~165~~68~69~10~2027
Richard Mina~~EQU~LD~~2000-7-22~~~67~67~3~
Ricardo Adé~Ricardo Adé Kat~HAI~ZAG~~1990-5-21~190~D~67~68~4~2027
Michael Estrada~Michael Steveen Estrada Martínez~EQU~PD~~1996-4-7~187~~67~68~11~2027
José Quintero~José Alfredo Quintero Ordóñez~EQU~LD~~1990-6-20~175~~67~68~14~2026
Alexander Domínguez~Alexander Domínguez Carabalí~EQU~GOL~~1987-6-5~195~~67~68~22~2026
Iván Zambrano~~EQU~MEI~~1997-12-12~~~67~68~26~
Gonzalo Valle~Gonzalo Roberto Valle Bustamante~EQU~GOL~~1996-2-28~185~D~66~66~1~2028
Alexis Villa~~EQU~GOL~~2000-8-15~~~66~66~12~
Luis Segovia~Luis Geovanny Segovia Vega~EQU~ZAG~~1997-10-26~182~E~66~67~44~2026
Yerlin Quiñónez~~EQU~PD~~1999-9-4~~~66~67~23~
Marcelo Weigandt~Marcelo Alexis Weigandt~ARG~LD~~2000-1-11~175~D~66~66~57~2027~1946,29,1,0,0,0,0,0,3,2,0,5~BOC
Sebastián González~Sebastían González Baquero~EQU~VOL~~2003-6-6~177~~65~67~5~2027
Fernando Cornejo~Fernando Nicolás Cornejo Miranda~CHI~MC~~1995-12-26~174~~65~65~20~2027
Juanse Rodríguez~~EQU~MC~~2001-6-28~~~65~65~31~
Gian Franco Allala~Gian Franco Allala Menéndez~URU~ZAG~~1997-1-17~187~~64~64~30~2027
Leonel Quiñónez~Leonel Enríque Quiñónez Padilla~EQU~ZAG~~1993-7-3~175~~64~64~33~2026
Gabriel Villamíl~Gabriel Alejandro Villamil Cortez~BOL~MC~VOL~2001-6-28~179~D~64~64~15~2027
Janner Corozo~Janner Hitcler Corozo Alman~EQU~PD~~1995-9-8~175~D~63~64~13~2028
Cristian Tobar~~EQU~MC~~2003-4-18~~~62~65~99~
Josué Cuero~~EQU~ZAG~~2004-3-22~~~61~65~28~
Jesús Pretell~Jesús Emanuel Pretell Panta~PER~VOL~~1999-3-26~171~D~59~59~8~2028
Kevin Velasco~~EQU~ATA~~2004-2-11~~~59~63~77~
Ederson Castillo~Ederson Edwin Castillo Ayoví~EQU~MEI~~2008-12-10~174~~58~70~21~2028`);
T('IDV', 72, '', `
Patrik Mercado~Patrik Kleiver Mercado Altamirano~EQU~MEI~MC~2003-7-31~177~D~73~74~7~2028
Charly González~Carlos Gabriel González Espínola~PAR~ATA~PE~1993-2-4~183~D~69~70~9~2027
Junior Sornoza~Junior Nazareno Sornoza Moreira~EQU~MEI~~1994-1-28~166~~69~70~10~2028
Luis Zárate~Luis Felipe Zárate Cardozo~PAR~ZAG~~2000-2-25~189~~68~69~2~2027
Matías Perelló~~ARG~PD~~2001-11-17~170~D~68~69~11~2029
Jordy Alcívar~Jordy José Alcívar Macías~EQU~VOL~MC,ZAG~1999-8-5~172~D~67~67~6~2029
Mateo Carabajal~~ARG~ZAG~~1997-2-21~184~~67~67~14~2027
Layan Loor~Layan Manuel Loor Requelme~EQU~LE~~2001-5-23~170~~67~67~19~2026
Aníbal Gómez~~EQU~LE~~1997-12-13~~~67~68~20~
Hugo Quintana~Hugo Lorenzo Quintana Escobar~PAR~MEI~~2001-11-10~172~~67~68~28~2030
Youri Ochoa~~EQU~MC~~2001-6-16~~~66~67~8~
Juan Viacava~Juan Bautista Viacava Caviglia~URU~MC~~1999-2-20~182~~66~66~23~2029
Gustavo Cortez~~EQU~LE~~1998-10-23~~~66~67~15~
Steven Góngora~~EQU~PD~~2000-8-18~~~66~66~18~
Aldair Quintana~Aldair Alejandro Quintana Rojas~COL~GOL~~1994-7-11~195~E~65~65~1~2028~1710,19,0,0,0,0,0,0,0,0,0,2
Guido Villar~Guido Emanuel Villar~ARG~GOL~~1998-2-15~192~~65~66~22~2027
Emerson Pata~~EQU~ATA~~2002-6-7~~~65~65~31~
Richard Schunke~Richard Hernán Schunke~ARG~ZAG~~1991-11-26~185~~64~64~5~
Juan Cazares~Juan Ramón Cazares Sevillano~EQU~MEI~~1992-4-3~171~~64~64~26~2026
Jhegson Méndez~Jhegson Sebastián Méndez Carabalí~EQU~VOL~~1997-4-26~175~D~63~63~32~2026
Deinner Ordóñez~~EQU~ZAG~~2001-6-25~~~63~64~51~
Miguel Peralta~~EQU~GOL~~2003-3-9~~~62~64~70~
Ronald Briones~~EQU~ATA~~2004-2-4~~~61~64~16~
Jean Arroyo~~EQU~VOL~~2004-3-5~~~61~65~21~
Djorkaeff Reasco~Djorkaeff Néicer Reasco González~EQU~ATA~~1999-1-18~172~~61~61~99~2028
Jhon Espinoza~Jhon Jairo Espinoza Izquierdo~EQU~LD~ZAG~1999-2-24~177~D~60~60~4~2027~1557,32,0,0,0,0,0,0,0,0,0,7
Daykol Romero~~EQU~ZAG~~2005-2-3~~~59~64~13~
Yandri Vásquez~~EQU~ATA~~2004-2-17~~~59~63~52~
Aron Rodríguez~~EQU~ATA~~2005-1-2~~~58~63~17~`);
T('UDD', 68, 'Fabián Bustos', `
Jairo Concha~Jairo Jair Concha Gonzáles~PER~MC~MEI~1999-5-27~174~D~66~67~17~2026
Gianluca Lapadula~Gianluca Lapadula Vargas~PER~ATA~~1990-2-7~178~E~66~66~18~2027~510,16,2,0,0,0,0,0,0,0,0,1,0,2
Piero Quispe~Piero Aldair Quispe Córdova~PER~MEI~MC~2001-8-14~168~D~66~67~39~2027~2395,32,2,0,0,0,0,0,5,1,1,3,1
Diego Romero~Diego Alonso Romero Cachay~PER~GOL~~2001-8-17~188~D~65~65~1~2027
Williams Riveros~Williams Ismael Riveros Ibáñez~PAR~ZAG~~1992-11-20~188~~65~66~3~2027
Anderson Santamaría~Anderson Santamaría Bardales~PER~ZAG~~1992-1-10~186~D~65~67~4~2027
Alex Valera~Álex Eduardo Valera Sandoval~PER~ATA~PD~1996-5-16~183~E~65~65~20~2029
Andy Polo~Andy Jorman Polo Andrade~PER~PD~LD~1994-9-29~173~D~65~66~24~2026
Jordan Guivin~Jordan Marcelo Guivin Tanta~PER~MC~~1998-2-23~170~~64~64~21~2028
Lisandro Alzugaray~Lisandro Joel Alzugaray~ARG~PE~~1990-4-17~170~~64~65~30~2027
César Inga~César Johan Inga Velásquez~PER~LE~~2002-4-30~180~D~64~65~33~2027
Cain Fara~Cain Jair Fara~ARG~ZAG~~1994-3-6~184~~63~63~2~2026
Edison Flores~Edison Michael Flores Peralta~PER~ATA~MEI,PE~1994-5-14~170~E~63~64~19~2028
Matías Di Benedetto~Matías Ezequiel Di Benedetto~ARG~ZAG~~1992-11-19~184~~62~62~5~2027
Jorge Abdiel Gutiérrez~Jorge Abdiel Gutiérrez Cornejo~PAN~LE~~1998-9-1~171~E~62~62~70~2027~~=Deportivo La Guaira
Héctor Fértoli~Héctor Hugo Fértoli~ARG~PE~~1994-12-3~174~D~62~63~8~2027~~RAC
Horacio Calcaterra~Horacio Martín Calcaterra~PER~MEI~~1989-2-22~176~~62~63~10~2026
José Rivera~José Daniel Rivera Martínez~PER~ATA~PE~1997-5-8~172~D~62~63~11~2026
Christopher Loayza~~PER~ATA~~2002-6-7~~~62~62~34~
Diogo Vásquez~~PER~MC~~2001-6-19~~~62~63~35~
Fabián Cabanillas~~PER~MC~~2001-6-14~~~62~63~36~
Adrián Quiroz~Adrián Paolo Quiroz Figueroa~PER~VOL~~1999-6-8~184~~61~62~28~2028
Aldo Corzo~Aldo Sebastián Corzo Chávez~PER~LD~~1989-5-20~172~~61~61~29~2026
Bryan Reyna~Roberto Bryan Reyna Casaverde~PER~PE~~1998-8-23~172~D~61~62~77~2027~~BEL
Juan Manuel Requena~~ARG~VOL~~1999-1-24~178~~60~60~15~
Miguel Vargas~Miguel Ángel Vargas Mañán~CHI~GOL~~1996-6-15~183~~60~60~25~2026
Jorge Murrugarra~Jorge Salvador Murrugarra Torres~PER~VOL~~1997-3-22~177~D~59~60~23~2026
Nicolás Rengifo~~PER~ATA~~2004-2-9~~~58~62~37~
Jhefferson Rodríguez~~PER~GOL~~2005-1-14~~~56~61~12~`);
T('JNR', 67, '', `
Luis Muriel~Luis Fernando Muriel Fruto~COL~ATA~PD,MEI~1991-4-16~179~D~68~69~10~2027~1486,23,9,1,1,0,1,0,5,0,0,1,1
Dilan Villarreal~~COL~MEI~~1999-10-21~~~66~67~6~
Mauro Silveira~Mauro Santiago Silveira Lacuesta~URU~GOL~~2000-5-6~185~D~65~65~1~2028~1695,19,0,0,0,0,0,0,0,0,0,2,1
José Munive~~COL~PE~~1998-10-25~~~65~65~15~
Joel Canchimbo~~COL~PD~~2005-8-12~177~D~65~72~21~2028
Jean Pestaña~~COL~LD~~2000-8-3~~~64~64~24~
Cristian Barrios~~COL~PD~~1998-5-19~166~E~64~65~77~2028~1382,19,3,0,0,0,0,0,5,1
Jaime Acosta~~COL~GOL~~2001-11-26~191~D~63~63~12~2026
Francisco Fydriszewski~Francisco David Fydriszewski~ARG~ATA~PE~1993-4-13~185~~63~65~19~2029~1313,16,11,2,3,0,0,0,2,0,0,6
Junior Hernández~~COL~ZAG~~2001-6-24~~~63~64~20~
Jesús Rivas~~COL~VOL~~1997-4-6~175~E~63~64~22~2028~1027,16,3,0,1,0,0,0,0,0,0,2
Guillermo Celis~Guillermo León Celis Montiel~COL~VOL~~1993-5-8~177~D~63~63~28~2028~1182,17,0,0,0,0,0,0,0,0,0,5,0,1
Andrés Schmalbach~~COL~MC~~2001-6-24~~~63~64~38~
Brayan Rovira~Brayan Andrés Rovira Ferreira~COL~VOL~~1996-12-2~177~D~63~64~~~1198,15,4,0,1,1,0,0,0,0,0,3,1
Yeison Suárez~~COL~LE~~1997-7-8~174~E~62~63~26~2029~1574,18,1,0,0,0,0,0,3,2,1,1
Jermein Peña~~COL~ZAG~~1999-10-16~187~D~62~63~98~2029~929,11,0,0,0,0,0,0,0,0,0,1,1
Edwin Herrera~Edwin Alberto Herrera Hernandez~COL~LD~LE~1998-9-2~170~D~61~61~3~2026~918,15,1,1,0,0,0,0,1,0,0,3
Daniel Socarrás~~COL~ZAG~~2003-4-27~~~61~63~~
Guillermo Paiva~Guillermo Miguel Paiva Ayala~PAR~ATA~~1997-8-17~181~D~61~63~9~2028~1298,18,5,0,2,0,0,0,3,0,0,4
Déiber Caicedo~Déiber Jair Caicedo Mideros~COL~PE~PD~2000-3-25~165~D~61~61~25~2027
Bryan Castrillón~Bryan David Castrillón Gómez~COL~PE~PD~1999-3-30~173~D~60~60~88~2027~834,19,4,1,1,0,0,0,3,0,1,2
Carlos Pérez~~COL~ZAG~~2004-2-15~~~59~63~16~
Kevin Pérez~~COL~PD~~1997-7-18~170~D~59~60~18~2028~1051,16,0,0,0,0,0,0,5,1,1,4
Daniel Rivera~~COL~ZAG~~1999-2-28~186~D~58~59~5~2027~740,10,0,0,0,0,0,0,0,0,0,1,1
Fabián Ángel~Fabián Steven Ángel Bernal~COL~MC~VOL~2001-1-10~175~D~57~57~80~2027
Pablo Ortiz~Pablo Antonio Ortiz Cabezas~COL~ZAG~~2000-6-8~190~E~55~56~23~2027~1104,17,1,0,1,0,0,0,0,0,0,6~=FC Banik Ostrava`);
  [...D.LEAGUES.flatMap(l => l.clubs), ...D.EXTRA].forEach(c => { if (R[c.ab]) c.rep = R[c.ab].rep; });
  if (typeof module !== 'undefined') module.exports = root.FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
