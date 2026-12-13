/* Elencos reais. Cada linha de jogador: apelido~nome completo~país~posição~outras posições~nascimento~altura~pé~força~potencial~camisa~fim do contrato
   Fontes: valores de mercado do Transfermarkt (conjunto aberto dcaribou/transfermarkt-datasets, CC0, junho de 2026) e elencos da Wikipédia (CC BY-SA, dezembro de 2026).
   A força é uma estimativa deste jogo. Pode editar à mão. */
(function (root) {
  const D = root.FP.D, R = D.REAL = {};
  const T = (ab, rep, coach, s) => { R[ab] = { rep, coach, p: s.trim().split('\n').filter(Boolean).map(l => { const a = l.split('~'); return { nm: a[0], full: a[1] || a[0], nat: a[2], pos: a[3], alt: a[4] ? a[4].split(',') : [], b: a[5].split('-').map(Number), h: +a[6] || 0, foot: a[7], o: +a[8], pa: +a[9], n: +a[10] || 0, end: +a[11] || 0 }; }) }; };
T('CAP', 73, 'Odair Hellmann', `
Kevin Viveros~Kevin Stiven Viveros Rodallega~COL~ATA~PD~2000-4-26~180~D~76~77~9~2028
Lucas Esquivel~Lucas Ángel Esquivel~ARG~LE~~2001-10-14~183~E~74~74~37~2029
Gilberto Moraes~Gilberto Moraes Júnior~BRA~LD~~1993-3-7~181~D~73~73~12~2027
Gastón Benavídez~Gastón Américo Benavídez~ARG~LD~~1995-10-23~175~D~73~74~29~2028
Bruno Zapelli~~ARG~MEI~~2002-5-16~181~D~72~73~10~2028
Juan Portilla~Juan Camilo Portilla Orozco~COL~MC~~1998-9-12~183~D~72~73~27~2028
Kerwin Vargas~Kerwin Andrés Calderón Vargas~COL~PD~~2002-1-2~180~D~70~71~18~
Dudu Kogitzki~Eduardo Kogitzki Anastacio~BRA~MEI~~2006-1-1~177~E~70~75~53~2029
Santos~Aderbar Melo dos Santos Neto~BRA~GOL~~1990-3-17~188~D~69~70~23~2027
Mycael~Mycael Pontes Moreira~BRA~GOL~~2004-3-12~191~E~68~70~1~2028
Jadson~Jadson Alves dos Santos~BRA~MC~VOL~1993-8-30~171~D~68~69~16~
Jorge Rivaldo~Jorge Luis Rivaldo Pinto~COL~ATA~~2003-9-28~189~D~67~67~19~2030
Carlos Terán~Carlos Terán Díaz~COL~ZAG~~2000-9-24~188~D~67~68~22~
Juan Felipe Aguirre~Juan Felipe Aguirre Tabares~COL~ZAG~~1996-8-29~186~D~67~67~33~2027
Léo Pelé~Leonardo Pinheiro Conceição~BRA~ZAG~~1996-3-6~183~E~66~66~3~2028
Léo Derik~Leonardo Derik Dias Gonçalves~BRA~LE~~2005-7-24~166~E~66~71~6~2029
Stiven Mendoza~John Stiven Mendoza Valencia~COL~PE~PD~1992-6-27~171~E~66~67~7~2027
Arthur Dias~Arthur dos Santos Barbosa Dias~BRA~ZAG~~2007-4-10~187~E~65~73~4~2028
Gilberto dos Santos~Gilberto Junior Leite dos Santos~BRA~LD~~2005-3-27~165~D~65~71~2~2027
Dantas~João Vitor Silva Dantas de Oliveira~BRA~ZAG~VOL~2004-7-25~189~D~65~71~25~2027
Renan Peixoto~Renan Peixoto Nepomuceno~BRA~ATA~PE~2000-2-21~185~D~65~67~70~2028
João Cruz~João Victor Machado Cruz~BRA~MC~MEI~2006-5-12~170~D~64~73~8~2028
Claudinho~Claudio Henrique de Jesus Passos~BRA~LE~~2005-10-27~~~64~72~26~
Matheus Soares~~BRA~GOL~~2005-1-10~190~E~63~71~42~2029
Felipinho~Antonio Feliphe Costa Silva~BRA~MC~VOL~2001-10-18~183~E~63~63~5~2027
Luiz Gustavo~Luiz Gustavo Dias~BRA~VOL~~1987-7-23~186~E~62~62~14~
Riquelme~Diogo Riquelme Rivas do Nascimento~BRA~MC~~2005-4-23~181~~62~69~63~
Alejandro García~Alejandro García Castillo~COL~MC~VOL~2001-2-28~180~D~61~61~17~2028
Leozinho~Leonardo Caetano Silva~BRA~PD~PE~1998-12-5~173~E~61~63~21~2028
Felipe Chiqueti~Felipe Chiqueti Bandeira~BRA~ZAG~~2005-2-9~176~E~61~68~47~`);
T('CAM', 78, 'Eduardo Domínguez', `
Renan Lodi~Renan Augusto Lodi dos Santos~BRA~LE~~1998-4-8~173~E~77~78~6~2030
Fred~Frederico Rodrigues de Paula Santos~BRA~MC~VOL~1993-3-5~169~D~77~77~7~
Mateo Cassierra~Zander Mateo Cassierra Cabezas~COL~ATA~PD~1997-4-13~186~D~76~77~9~2029
Gustavo Scarpa~Gustavo Henrique Furtado Scarpa~BRA~MEI~PE~1994-1-5~177~E~75~76~10~2027
Alexsander~Alexsander Cristhian Gomes da Costa~BRA~VOL~MC~2003-10-8~178~E~73~75~5~2029
Everson~Everson Felipe Marques Pires~BRA~GOL~~1990-7-22~193~D~73~74~22~2027
Tomás Cuello~Tomás Esteban Cuello~ARG~PE~PD~2000-3-5~176~D~73~74~28~2028
Victor Hugo~Victor Hugo Gomes Silva~BRA~MC~VOL~2004-5-11~182~E~73~76~30~2030
Natanael~Natanael Moreira Milouski~BRA~LD~~2002-1-5~172~D~72~72~2~2028
Lyanco~Lyanco Evangelista Silveira Neves Vojnovic~BRA~ZAG~~1997-2-1~187~D~72~72~13~2029
Kevin Castaño~Kevin Duván Castaño Gil~COL~VOL~~2000-9-29~177~D~72~73~15~2027
Alan Franco~Alan Steven Franco Palma~EQU~MC~MEI~1998-8-21~175~D~72~73~21~2027
Ruan Tressoldi~Ruan Tressoldi Netto~BRA~ZAG~~1999-6-7~187~D~71~72~4~2030
Léo Duarte~Leonardo Campos Duarte da Silva~BRA~ZAG~~1996-7-17~183~D~70~71~3~2030
Thiago Borbas~Thiago Nicolás Borbas Silva~URU~ATA~PE~2002-4-7~181~D~70~71~18~2027
Ángelo Preciado~Ángelo Smit Preciado Quiñónez~EQU~LD~~1998-2-18~174~D~70~71~23~2029
Alan Minda~Alan Steve Minda García~EQU~PD~PE~2003-5-14~171~D~69~71~27~2030
Maycon~Maycon de Andrade Barberan~BRA~MC~~1997-7-15~171~E~68~68~8~2028
Igor Gomes~Igor Silveira Gomes~BRA~MEI~~1999-3-17~183~D~68~69~17~
Tomás Pérez~~ARG~VOL~~2005-8-26~182~D~68~73~25~2027
Dudu~Eduardo Pereira Rodrigues~BRA~PE~MEI~1992-1-7~166~D~68~69~92~2027
Reinier~Reinier Jesus Carvalho~BRA~MEI~~2002-1-19~185~D~67~68~19~2029
Vitor Hugo~Vitor Hugo Franchescoli de Souza~BRA~ZAG~~1991-5-20~187~E~66~67~14~2028
Bernard~Bernard Anício Caldeira Duarte~BRA~PE~MEI~1992-9-8~164~D~66~67~11~2027
Robert~~BRA~GOL~~2005-2-3~191~D~62~68~31~2029
Mamady Cissé~~GUI~MC~~2007-1-1~184~D~60~67~39~2030
Pedro Cobra~~BRA~GOL~~2006-5-15~193~D~59~65~46~2030
Índio~~BRA~MC~~2008-4-3~180~D~57~69~38~
Vitão~Vitor Fernandes Chaves Teixeira~BRA~ZAG~~2008-3-4~194~D~57~69~40~2028
Kauã Pascini~Kauã Pascini Resende~BRA~LE~~2008-3-5~172~E~53~66~36~2030`);
T('BAH', 76, 'Rogério Ceni', `
Jean Lucas~Jean Lucas de Souza Oliveira~BRA~MC~VOL~1998-6-22~181~D~78~78~6~2028
Luciano Juba~Luciano Batista da Silva Júnior~BRA~LE~PE~1999-8-29~176~E~78~79~46~2029
Erick Pulga~Erick da Costa Farias~BRA~PE~ATA~2000-10-2~169~D~77~77~16~2029
Caio Alexandre~Caio Alexandre Souza e Silva~BRA~VOL~MC~1999-2-24~174~D~74~75~8~2028
Rodrigo Nestor~Rodrigo Nestor Bertalia~BRA~MC~VOL~2000-8-9~175~E~74~75~11~2030
Guido Herrera~Guido Gabriel Herrera~ARG~GOL~~1992-2-29~187~E~74~74~17~2027
Nicolás Acevedo~Nicolás Brian Acevedo Tabárez~URU~VOL~MC~1999-4-14~173~D~73~74~5~2031
Kike Olivera~Cristian Gonzalo Olivera Ibarra~URU~PD~~2002-4-17~170~D~72~73~99~2027
Erick~Erick Luis Conrado Carvalho~BRA~VOL~~1997-11-14~178~D~72~72~14~2029
Ronaldo~Ronaldo de Oliveira Straza~BRA~GOL~~1996-8-22~194~D~71~71~1~2029
Alejo Véliz~~ARG~ATA~~2003-9-19~186~D~71~72~9~2031
Éverton Ribeiro~Éverton Augusto de Barros Ribeiro~BRA~MEI~PD~1989-4-10~171~E~71~72~10~
Willian José~Willian José da Silva~BRA~ATA~~1991-11-23~189~D~71~72~12~
Kanu~Victor Hugo Soares dos Santos~BRA~ZAG~~1997-3-7~186~D~70~71~4~2027
Michel Araújo~Michel Daryl Araújo Villar~URU~PD~MEI~1996-9-28~178~E~70~70~15~2028
Ruan Pablo~Ruan Pablo Barbosa Sousa~BRA~PE~ATA~2008-7-23~183~D~70~80~77~2030
David Duarte~David de Duarte Macedo~BRA~ZAG~~1995-1-24~192~D~68~69~33~2027
Ademir~Ademir da Silva Santos Júnior~BRA~PD~~1995-2-16~172~E~67~68~7~
Mateo Sanabria~~ARG~PE~PD~2004-3-31~178~D~66~69~23~2030
Léo Vieira~Leonardo da Silva Vieira~BRA~GOL~~1990-9-22~193~D~70~70~22~
Román Gómez~Román Agustín Gómez~ARG~LD~~2004-7-14~181~D~64~68~31~2030
Everaldo~Everaldo Stum~BRA~ATA~~1991-7-5~181~D~64~65~27~2027
Marco Moreno~Marco Moreno Ojeda~ESP~ZAG~~2001-7-31~191~D~61~61~3~2031
Marcos Victor~Marcos Victor Ferreira da Silva~BRA~ZAG~~2001-12-26~184~D~58~59~44~2029
Lautaro López~~ARG~VOL~~2005-3-30~185~~58~63~18~2027
Luiz Gustavo~Luiz Gustavo Marinho Ribeiro dos Santos~BRA~ZAG~~2006-4-12~188~E~57~65~43~2030
Zé Guilherme~José Guilherme de Lima Costa~BRA~LE~~2005-3-16~181~E~56~62~66~2029
David Martins~David Martins Almeida de Lira~BRA~MEI~~2007-9-15~~E~52~60~63~
Kauê Furquim~Kauê Junior Furquim da Silva~BRA~PD~~2009-2-27~173~E~47~58~57~`);
T('CFC', 71, '', `
Pedro Morisco~Pedro Luccas Morisco da Silva~BRA~GOL~~2004-1-10~191~D~73~75~1~2027
Lucas Ronier~Lucas Ronier Vieira Pires~BRA~PD~PE~2004-11-26~163~E~72~76~11~2027
Breno Lopes~Breno Henrique Vasconcelos Lopes~BRA~PE~ATA~1996-1-24~178~D~74~74~77~2029
Nicolás Fonseca~~URU~VOL~~1998-10-19~181~D~69~70~5~2027
Fabricio Bustos~Fabricio Tomás Bustos Sein~ARG~LD~~1996-4-28~167~D~69~69~14~
Pedro Rocha~Pedro Rocha Neves~BRA~ATA~PE~1994-10-1~178~D~69~70~32~
Jacy Maranhão~Jacy Maranhão Oliveira~BRA~ZAG~VOL~1997-7-11~192~D~69~69~55~2028
Joaquín Lavega~Joaquín Lavega Colzada~URU~PE~PD~2005-2-3~172~E~69~75~7~2027
Sebastián Gómez~Sebastián Gómez Londoño~COL~MC~~1996-6-3~178~E~68~69~19~2028
Felipe Jonatan~Felipe Jonatan Rocha Andrade~BRA~LE~~1998-2-15~176~E~67~67~6~2027
Josué Pesqueira~Josué Filipe Soares Pesqueira~POR~MEI~~1990-9-17~174~E~65~66~10~
Pedro Rangel~Pedro Felipe de Faria Rangel~BRA~GOL~~2000-6-29~192~D~69~69~22~2028
Tiago Cóser~~BRA~ZAG~~2004-1-16~187~D~64~66~23~2027
Keno~Marcos da Silva França~BRA~PE~~1989-9-10~179~D~64~65~20~2027
Tinga~Guilherme de Jesus da Silva~BRA~LD~~1993-9-1~179~D~63~64~2~
Keiller~Keiller da Silva Nunes~BRA~GOL~~1996-10-29~193~D~63~64~13~2027
Alejandro Ararat~~COL~MC~~2002-6-6~~~63~63~15~2027
Richard~Richard Candido Coelho~BRA~VOL~~1994-2-18~191~D~63~64~25~
Renato Marques~Renato Marques de Oliveira Junior~BRA~ATA~PD~2003-12-9~180~D~63~65~78~2027
Fabinho~Fabio Augusto Luciano da Silva~BRA~PD~ATA~1999-11-18~180~E~63~64~28~2027
Vini Paulista~Vinicius Romualdo dos Santos~BRA~VOL~~2001-3-22~180~D~63~64~36~2027
Brian Ocampo~Brian Alexis Ocampo Ferreira~URU~PE~~1999-6-25~172~D~62~64~17~2029
Bruno Melo~Bruno Ferreira Melo~BRA~LE~~1992-10-26~183~E~61~62~26~
Rodrigo Gelado~Rodrigo Silva Nascimento~BRA~LE~~2003-9-28~182~~60~62~66~
Rodrigo Rodrigues~Rodrigo Rodrigues Silva~BRA~ATA~~1996-6-18~189~D~60~61~99~2027
Gustavo Silva~Gustavo Silva de Oliveira~BRA~MEI~~2002-9-11~178~D~59~59~39~2028
Maicon~Maicon Pereira Roque~BRA~ZAG~~1988-9-14~190~D~58~59~3~
Rodrigo Moledo~Rodrigo Modesto da Silva Moledo~BRA~ZAG~~1987-10-27~188~D~58~58~4~
Thiago Santos~Thiago dos Santos~BRA~ZAG~VOL~1989-9-5~181~D~58~59~21~
Paulo Roberto~Paulo Roberto da Silva Souza~BRA~ATA~~2005-5-20~185~~57~62~18~`);
T('CRU', 79, 'Artur Jorge', `
Kaio Jorge~Kaio Jorge Pinto Ramos~BRA~ATA~~2002-1-24~182~D~82~82~19~2030
Gerson~Gerson Santos da Silva~BRA~MC~~1997-5-20~184~E~80~81~8~2030
Matheus Pereira~Matheus Fellipe Costa Pereira~BRA~MEI~PD~1996-5-5~175~E~82~82~10~2028
Fabrício Bruno~Fabrício Bruno Soares de Faria~BRA~ZAG~~1996-2-12~192~D~79~80~15~2030
Luis Sinisterra~Luis Fernando Sinisterra Lucumí~COL~PE~~1999-6-17~172~D~77~77~17~2028
Luciano Rodríguez~Luciano Rodríguez Rosales~URU~ATA~PE~2003-7-16~179~D~76~78~97~2027
Jonathan Jesus~Jonathan de Jesus Alves~BRA~ZAG~~2004-5-27~187~D~74~79~34~2029
Gabriel Pec~Gabriel Fortes Chaves~BRA~PD~MEI~2001-2-11~174~E~74~74~77~
Keny Arroyo~Keny Alexander Arroyo Alvarado~EQU~PD~PE~2006-2-14~176~E~74~81~99~2029
Wanderson~Wanderson Maciel Sousa Campos~BEL~PE~PD~1994-10-7~176~D~73~74~94~2027
Matheus Henrique~Matheus Henrique de Souza~BRA~MC~~1997-12-19~173~D~72~72~7~2029
William~William de Asevedo Furtado~BRA~LD~~1995-4-3~171~D~72~72~12~
Gabriel Rojas~Gabriel Hernán Rojas~ARG~LE~~1997-6-22~178~E~72~73~27~2029
Lucas Romero~Lucas Daniel Romero~ARG~VOL~~1994-4-18~169~D~72~72~29~2027
Matías Viña~Matías Nicolás Viña Susperreguy~URU~LE~~1997-11-9~175~E~71~72~6~2027
Marcelo Eráclito~~BRA~GOL~~2001-7-15~~~70~70~24~
Lucas Villalba~Lucas Hernán Villalba~ARG~ZAG~LE~1994-8-19~181~E~70~71~25~
Léo Aragão~Leonardo de Aragão Carvalho~BRA~GOL~~2002-4-19~192~D~70~71~41~2027
João Marcelo~João Marcelo Messias Ferreira~BRA~ZAG~~2000-6-13~189~D~69~70~43~2028
Wesley~Wesley Gassova Ribeiro Teixeira~BRA~PE~PD~2005-3-5~180~D~69~74~20~2027
Néiser Villarreal~Néiser David Villarreal Quiñones~COL~ATA~PE~2005-4-24~186~D~69~75~22~2030
Marquinhos~Marcus Vinicius Oliveira Alencar~BRA~PD~~2003-4-7~175~E~68~69~11~2028
Kaique Kenji~Kaique Kenji Takamura Correa~BRA~PE~~2006-1-30~179~D~67~75~70~2028
Cássio~Cássio Roberto Ramos~BRA~GOL~~1987-6-6~195~E~66~67~1~2027
João Costa~João Gabriel e Costa Cesco~POR~PD~PE~2005-3-28~178~E~66~73~67~2027
Chico da Costa~Francisco da Costa Aragão~BRA~ATA~~1995-5-5~185~D~66~66~~2027
Bruno Rodrigues~Bruno Rafael Rodrigues do Nascimento~BRA~PE~~1997-3-7~177~D~65~66~9~2027
Rodriguinho~Rodrigo Henrique Santos de Souza~BRA~PE~~2003-6-5~170~E~65~67~~
Kauã Moraes~Kauã Moraes Silva~BRA~LD~~2006-9-29~174~D~64~71~2~2030
Lucas Silva~Lucas Silva Borges~BRA~VOL~MC~1993-2-16~182~D~63~64~16~2027`);
T('FOR', 70, 'Juan Pablo Vojvoda', `
Pedro Henrique~Pedro Henrique Konzen Medina da Silva~BRA~PD~PE~1990-6-16~181~D~74~76~16~
Vinícius Silvestre~Vinícius Silvestre da Costa~BRA~GOL~~1994-3-28~195~D~70~71~25~
Lucas Sasha~Lucas Pacheco Affini~BRA~VOL~~1990-3-1~177~D~70~71~88~
Bastos~Bartolomeu Jacinto Quissanga~ANG~ZAG~~1991-3-27~184~D~67~68~34~
Lucas Gazal~Lucas Xavier Gazal~BRA~ZAG~~1999-8-6~187~D~66~67~3~2028
Luan Freitas~Luan de Freitas Molarinho Chagas~BRA~ZAG~~2001-1-20~184~D~66~66~4~
Pierre~Pierre Wagner Oliveira dos Santos~BRA~MC~~2002-3-12~181~E~66~67~5~2029
Ronald~Ronald Cardoso Falkoski~BRA~VOL~~2003-2-11~186~D~66~70~8~2027
Gabriel Fuentes~Gabriel Rafael Fuentes Gómez~COL~LE~~1997-2-9~180~E~66~67~18~2027
Tomás Cardona~Tomás Cardona Bernaschina~ARG~ZAG~~1995-10-10~188~E~65~65~6~
Nathan Fogaça~Nathan Uiliam Fogaça~BRA~ATA~~1999-6-9~178~D~65~66~17~
Maílton~Maílton dos Santos de Sá~BRA~LD~~1998-5-31~169~D~65~65~22~2027
Ryan~Ryan Gustavo de Lima~BRA~VOL~~2003-7-15~173~E~65~69~37~2027
João Ricardo~João Ricardo Riedi~BRA~GOL~~1988-9-6~188~D~64~64~1~2027
Luiz Fernando~Luiz Fernando Moraes dos Santos~BRA~PE~~1996-10-16~178~~64~65~32~
Kauã Rocha~~BRA~LD~~1999-9-23~~~64~65~33~
Juan Miritello~Juan Bautista Miritello~ARG~ATA~~1999-2-8~182~D~63~64~9~2027
Lucas Crispim~Lucas de Figueiredo Crispim~BRA~MEI~PD~1994-6-19~178~D~63~63~10~
Vitinho~Vitor Samuel Ferreira Arantes~BRA~PD~~2001-4-23~169~E~63~63~11~2027
Lucca Prior~Lucca Prior Pimenta~BRA~MEI~~2004-2-12~173~E~63~70~38~2027
Rodrigo Santos~Rodrigo Oliveira dos Santos~BRA~VOL~~2000-9-18~178~D~62~63~29~2028
Neris~Hueglo dos Santos Neris~BRA~ZAG~~1992-6-17~192~D~60~61~23~2027
Kaio Henrique~Kaio Henrique Diogo Domingos~BRA~LE~~2006-3-22~174~~59~68~12~
Maurício Mucuri~~BRA~ZAG~~2004-2-4~~~59~62~13~2027
Juan Cantillo~~COL~VOL~~2004-3-21~~~59~63~21~
Magrão~Audenirton Soares da Silva~BRA~GOL~~2000-5-15~197~D~58~58~15~
Paulinho~Paulo Ricardo de Souza Babilônia~BRA~LD~~2005-5-23~175~D~58~63~28~
Bruninho~Bruno César Pereira Silva~BRA~MC~VOL~2005-6-11~177~D~57~62~35~
Lucas Emanoel~~BRA~MEI~~2006-7-14~~E~57~65~19~`);
T('GRE', 75, 'Renato Portaluppi', `
Juan Nardoni~Juan Ignacio Martín Nardoni~ARG~MC~~2002-7-14~179~D~76~76~5~2029
Francis Amuzu~Francis Apelete Amuzu~GAN~PE~~1999-8-23~170~D~76~77~9~
Tetê~Mateus Cardoso Lemos Martins~BRA~PD~~2000-2-15~175~E~76~77~11~
Weverton~Weverton Pereira da Silva~BRA~GOL~~1987-12-13~189~D~77~77~1~2028
Erick Noriega~Erick Carlos Noriega Loret de Mola~PER~VOL~ZAG~2001-10-22~180~D~72~73~8~2028
Mathías Villasanti~Mathías Adalberto Villasanti Rolón~PAR~VOL~MC~1997-1-24~178~D~72~72~20~2029
Marlon~Marlon Rodrigues Xavier~BRA~LE~~1997-5-20~173~E~72~72~23~2028
Gustavo Martins~Gustavo Martins de Souza Santos~BRA~ZAG~~2002-8-11~191~D~71~71~6~2027
Fabián Balbuena~Fabián Cornelio Balbuena González~PAR~ZAG~~1991-8-23~188~D~70~71~2~2027
Martin Braithwaite~Martin Christensen Braithwaite~DIN~ATA~PD~1991-6-5~180~D~70~71~22~2027
Wagner Leonardo~Wagner Leonardo Calbelo de Souza~BRA~ZAG~~1999-7-23~186~E~69~70~3~2028
Danilo Barbosa~Danilo Barbosa da Silva~BRA~VOL~~1996-2-28~183~D~69~69~15~
José Enamorado~José David Enamorado Gómez~COL~PD~~1999-1-13~167~D~69~70~99~2028
Filip Krovinović~~CRO~VOL~~1995-8-29~175~D~68~69~10~
Gabriel Grando~Gabriel Hamester Grando~BRA~GOL~~2000-3-29~192~D~67~68~12~2029
João Pedro~João Pedro Maturano dos Santos~BRA~LD~~1996-11-15~179~D~67~68~18~2027
Thiago Beltrame~Thiago Beltrame Stallbaum~BRA~GOL~~2003-7-2~201~D~67~70~24~2027
Matheus Nascimento~Matheus Nascimento de Paula~BRA~ATA~~2004-3-3~182~D~66~71~30~
Athos~~BRA~ZAG~~2002-5-19~~~65~65~42~
Diego Caito~Diego Caito Barcellos Oliveira dos Santos~BRA~LD~~2004-6-7~180~~64~69~27~
Riquelme~Riquelme Freitas dos Santos~BRA~MEI~MC~2006-8-13~177~D~64~71~65~2027
Walter Kannemann~~ARG~ZAG~~1991-3-14~184~E~64~66~4~2027
Pedro Gabriel~Pedro Gabriel Crisostomo Pinheiro~BRA~LE~~2007-6-6~~E~63~73~54~2028
Jovane Cabral~Jovane Eduardo Borges Cabral~CPV~PE~PD~1998-6-14~174~D~63~64~77~
Wallace~Wallace Gomes da Silva Santos~BRA~ZAG~~2004-12-6~190~~60~63~82~
Tiago~Tiago Augusto Gonçalves~BRA~MC~~2008-2-2~176~~52~63~39~
Roger~Roger Dias Fernandes~BRA~PD~MEI~2008-4-29~~E~52~65~47~2028
Luis Eduardo~Luis Eduardo Guedes de Souza~BRA~ZAG~~2008-1-16~188~D~51~62~43~2028`);
T('JUV', 65, 'Maurício Barbieri', `
Aderlan~Aderlan de Lima Silva~BRA~LD~~1990-8-18~180~D~70~70~13~
Jandrei~Jandrei Chitolina Carniel~BRA~GOL~~1993-3-1~187~D~68~69~93~2027
Alan Kardec~Alan Kardec de Souza Pereira Júnior~BRA~ATA~~1989-1-12~187~D~67~69~9~
Nathan Santos~Nathan Santos de Araújo~BRA~LD~~2001-9-5~183~D~67~68~22~2027
Messias~Messias Rodrigues da Silva Júnior~BRA~ZAG~~1994-11-3~190~D~66~67~4~
Lucas Mineiro~Lucas da Silva Izidoro~BRA~VOL~~1996-2-24~188~E~66~66~8~2027
Alisson Safira~Alisson Pelegrini Safira~BRA~ATA~PD~1995-3-17~185~D~64~65~25~
Pablo Roberto~Pablo Roberto dos Santos Barbosa~BRA~MC~VOL~1999-11-14~183~D~63~63~7~2027
Gabriel Pires~Gabriel Appelt Pires~BRA~VOL~MC~1993-9-18~187~E~63~64~29~
Titi~Cristian Chagas Tarouco~BRA~ZAG~~1988-3-12~189~E~62~62~3~
Fábio Lima~Fábio de Lima Costa~BRA~PE~~1996-12-22~176~~62~62~11~
Rodrigo Sam~Rodrigo Eduardo da Silva~BRA~ZAG~~1995-7-24~185~D~62~63~34~2027
Raí Ramos~Raí dos Reis Ramos~BRA~LD~~1994-5-6~179~~62~63~2~
Luis Amarilla~Luis Antonio Amarilla Lencina~PAR~ATA~PE~1995-8-25~182~D~62~63~18~2027
Iba Ly~~SEN~VOL~~2003-1-22~175~~62~67~26~2027
Luan Martins~~BRA~MC~~2001-6-28~~~61~62~5~2027
Diogo Barbosa~Diogo Barbosa Mendanha~BRA~LE~~1992-8-17~179~E~61~61~16~
Alan Ruschel~Alan Luciano Ruschel~BRA~LE~~1989-8-23~174~E~61~62~28~
Marcos Paulo Lima~Marcos Paulo Lima Batista Silva~BRA~ZAG~LE~2003-1-18~183~E~60~65~47~2028
Luis Mandaca~Luis Gustavo da Silva Machado Duarte~BRA~MC~~2001-10-2~178~D~60~61~44~
Gabriel Pinheiro~Gabriel Barbosa Pinheiro~BRA~ZAG~~1997-4-19~187~~60~61~97~2027
Pedro Rocha~Pedro Henrique Rocha da Silva~BRA~GOL~~1998-6-1~194~~59~59~12~
Manuel Castro~Luis Manuel Castro Cáceres~URU~PD~~1995-9-27~172~D~59~59~17~
Ruan Carneiro~Eudes Ruan de Souza Carneiro~BRA~GOL~~1990-3-28~195~D~58~58~21~2027
Marcos Paulo Costa~Marcos Paulo Costa do Nascimento~POR~PE~PD,ATA~2001-2-1~186~D~58~59~10~
Allanzinho~Allan Victor Oliveira Mota~BRA~PE~ATA~2000-4-4~178~D~58~58~20~2027
Patryck Lanza~Patryck Lanza dos Reis~BRA~LE~~2003-1-18~181~E~58~61~30~2027
Juan Christian~Juan Christian Pereira Coelho~BRA~PD~ATA~2001-3-10~177~D~58~59~73~2027
Lucas Alves~~BRA~MEI~~2002-3-27~~~56~56~72~
Raí Silva~Raí da Silva Pessanha~BRA~VOL~~2002-4-21~174~~56~56~75~`);
T('MIR', 70, '', `
Willian Machado~Willian Estefani Machado~BRA~ZAG~~1996-11-13~186~E~69~69~3~2028
Negueba~Luiz Henrique Soares Firmino~BRA~PD~ATA~1999-12-3~160~D~69~69~11~2027
Neto Moura~Antônio Francisco Moura Neto~BRA~VOL~~1996-8-6~176~D~69~69~25~
Eduardo~Carlos Eduardo de Oliveira Alves~BRA~MEI~~1989-10-17~184~D~68~69~33~
Alesson~Alesson dos Santos Batista~BRA~PE~MEI,ATA~1999-2-16~173~D~68~69~77~2028
André Luis~André Luis Silva de Aguiar~BRA~ATA~PE~1994-3-9~184~D~67~68~9~
Denilson~Denilson Alves Borges~BRA~MC~VOL~2001-3-23~180~D~67~67~27~2028
Igor Formiga~Igor Marques Paciência Cardoso~BRA~LD~~1999-1-8~177~D~67~67~32~
João Victor~João Victor Carroll Santana~BRA~ZAG~~1997-9-2~188~D~66~67~34~2027
Edson Carioca~Edson Guilherme Mendes dos Santos~BRA~ATA~MEI~1997-6-4~178~D~66~66~95~2028
Lucas Oliveira~Lucas da Cruz Oliveira~BRA~ZAG~~1996-2-2~187~D~65~65~2~
Reinaldo~Reinaldo Manoel da Silva~BRA~LE~~1989-9-28~178~E~65~66~6~
Elias~Elias Lira Nogueira Júnior~BRA~LD~~1999-7-16~181~D~65~65~18~2027
José Aldo~José Aldo Soares de Oliveira Filho~BRA~MC~VOL~1998-7-25~174~D~65~66~21~2027
Thomazella~Carlos Eduardo Lecciolle Thomazella~BRA~GOL~~1990-8-18~191~D~65~65~90~
Fernandinho~Fernando José Marques Maciel~BRA~PE~~1997-7-19~174~D~65~65~17~
Gustavo Silva~Gustavo Henric da Silva~BRA~PD~PE~1997-9-7~168~D~65~66~19~
Shaylon~Shaylon Kallyson Cardozo~BRA~MEI~~1997-4-27~178~E~64~64~7~
Chico Kim~Francisco Hyun-sol Kim~BRA~MEI~~1993-5-17~175~~64~64~10~
Walter~Walter Leandro Capeloza Artune~BRA~GOL~~1987-11-18~188~D~63~63~22~
Wallisson~Wallisson Luiz Alves Máximo~BRA~VOL~~1997-9-23~184~D~63~63~80~
Japa~João Wellington Gadelha Melo de Oliveira~BRA~MC~MEI~2004-1-2~186~E~63~66~5~2027
Zé Roberto~José Roberto Assunção de Araújo Filho~BRA~ATA~PE~1993-9-14~180~D~63~64~99~
Gabriel Knesowitsch~~BRA~ZAG~~2003-10-18~185~D~62~65~44~2027
Bruno Santos~Bruno Santos de Oliveira~BRA~ATA~~1996-11-18~185~~62~62~30~
Victor Luis~Victor Luís Chuab Zamblauskas~BRA~LE~~1993-6-23~177~E~61~62~12~
Daniel Borges~Daniel Fortunato Borges~BRA~LD~~1993-3-23~174~D~61~62~20~
Gustavo Cazonatti~~BRA~VOL~~1996-7-3~178~~61~61~55~
Carlos Eduardo~Carlos Eduardo Ferreira de Souza~BRA~PD~~1996-10-10~173~D~60~61~96~
Alex Muralha~Alex Roberto Santana Rafael~BRA~GOL~~1989-11-10~188~D~59~60~23~`);
T('NOV', 64, 'Enderson Moreira', `
Jordi~Jordi Martins Almeida~BRA~GOL~~1993-9-3~192~D~68~69~93~
Lucas Ribeiro~~BRA~GOL~~1997-11-1~~~62~63~1~
Madson~Madson Ferreira dos Santos~BRA~LD~~1992-1-13~182~~61~62~2~
Ronald Barcellos~Ronald Barcellos Arantes~BRA~PD~~2002-3-2~174~~61~62~7~2027
Eduardo Brock~Eduardo Schroder Brock~BRA~ZAG~~1991-5-6~186~~61~61~14~
Matheus Bianqui~Matheus Henrique Bianqui~BRA~MC~MEI~1998-1-31~187~D~61~62~17~2027
Marlon~Marlon Adriano Prezotti~BRA~MEI~~1990-2-26~175~~61~61~28~
César Augusto~César Augusto Soares dos Reis Ribela~BRA~GOL~~1995-2-16~192~~61~62~31~
Renato Palm~Renato Palm da Silveira~BRA~ZAG~~1991-10-14~190~~61~62~33~
Hector~~BRA~MEI~~1997-12-27~~~61~62~35~
Patrick~Patrick Marcos de Sousa Freitas~BRA~ZAG~~1999-4-9~183~~60~61~4~
Sander~Sander Henrique Bortolotto~BRA~LE~~1990-10-3~177~~60~60~5~
Luís Oyama~Luís Felipe Oyama~BRA~VOL~~1997-1-30~171~~60~60~6~
Carlão~Carlos Henrique de Moura Brito~BRA~ATA~~1992-7-3~186~~60~60~9~
Miguel Contiero~~BRA~MC~~1999-9-7~~~60~61~36~
Tití Ortiz~Christian Jonatan Ortiz~ARG~MEI~PD~1992-8-20~169~D~60~60~8~
Carlinhos~Carlos Adalberto de Oliveira Junior~BRA~ZAG~~1995-6-16~190~~59~59~3~2027
Jhilmar Lora~Carlos Jhilmar Lora Saavedra~PER~LD~~2000-10-24~176~~59~59~24~
Hélio Borges~Hélio Cunha Borges~BRA~PE~~2000-5-15~174~~59~59~77~
Rômulo~Rômulo Azevedo Simão~BRA~MEI~ATA~2001-10-7~177~D~59~59~10~2027
Iván Alvariño~Alexis Iván Alvariño~ARG~ZAG~~2001-2-1~184~~59~59~22~2027
Robson~Robson dos Santos Fernandes~BRA~ATA~~1991-5-30~179~~58~58~11~
Vinícius Paiva~Vinícius dos Santos de Oliveira Paiva~BRA~PD~~2001-3-1~170~~58~58~16~
Gabriel Bahia~Gabriel Henrique Feitosa da Silva~BRA~ZAG~~1998-11-24~190~D~58~58~26~2027
Léo Naldi~Leonardo Naldi de Matos~BRA~VOL~~2001-8-18~177~D~57~57~18~2027
Diego Mathias~Diego Mathias de Almeida~BRA~ATA~MEI~1999-6-12~182~~57~57~27~2027
Arthur Barbosa~~BRA~ZAG~~2001-6-15~~~57~58~78~
Tavinho~Luiz Otávio Maria~BRA~MEI~~2004-7-19~172~~56~61~15~
Diego Galo~Diego Henrique Galo da Silva~BRA~MC~~2005-9-4~178~~56~63~19~
Maykon Jesus~Maykon Kesley de Jesus Ramalho~BRA~LE~~2005-12-7~181~E~51~56~66~2027`);
T('RBB', 75, 'Vagner Mancini', `
Juninho Capixaba~Luis Antônio da Rocha Júnior~BRA~LE~~1997-7-6~176~E~76~76~29~2028
Cleiton~Cleiton Schwengber~BRA~GOL~~1997-8-19~190~D~75~77~1~2027
Isidro Pitta~Isidro Miguel Pitta Saldivar~PAR~ATA~~1999-8-14~183~D~75~75~9~2028
Tiago Volpi~Tiago Luis Volpi~BRA~GOL~~1990-12-19~188~D~77~77~18~
Lucas Barbosa~Lucas Henrique Barbosa~BRA~PD~MEI~2001-2-22~193~E~73~74~21~2029
Fabinho~Fábio Silva de Freitas~BRA~VOL~~2002-4-9~178~D~72~73~5~2029
Nacho Sosa~Ignacio Sosa Ospital~URU~MC~~2003-8-31~175~D~72~74~15~2030
Gustavo Marques~Gustavo Marques Alves dos Santos~BRA~ZAG~~2001-10-9~189~D~72~74~16~2030
Rodriguinho~Rodrigo Huendra Almeida Mendonça~BRA~MEI~~2004-3-16~186~D~72~76~20~2030
Agustín Sant'Anna~Ariel Agustín Sant’Anna Quintero~URU~LD~~1997-9-27~170~D~71~72~23~2027
Guzmán Rodríguez~Guzmán Rodríguez Ferrari~URU~ZAG~~2000-2-8~185~D~70~71~2~2029
Eric Ramires~Eric dos Santos Rodrigues~BRA~MC~VOL~2000-8-10~172~D~70~71~7~
Henry Mosquera~Henry David Mosquera Sánchez~COL~PE~~2001-11-15~175~D~70~72~30~2027
Wallace Yan~Wallace Yan de Souza Barreto~BRA~ATA~~2005-2-8~182~D~70~75~47~
Alix Vinicius~Alix Vinicius de Souza Sampaio~BRA~ZAG~~1999-11-6~195~D~69~71~4~2028
Vanderlan~Vanderlan Barbosa da Silva~BRA~LE~~2002-9-7~183~E~69~71~12~2030
Andrés Hurtado~José Andrés Hurtado Cheme~EQU~LD~~2001-12-23~178~D~69~70~34~2027
Vinicinho~Vinicius Mendonça Pereira~BRA~PE~~2004-2-20~174~D~69~74~17~2029
Gustavo Neves~Gustavo Ribeiro Neves~BRA~MC~MEI~2004-4-23~176~D~69~73~22~2029
Eduardo Sasha~Eduardo Colcenti Antunes~BRA~ATA~~1992-2-24~173~D~68~68~8~2027
José María Herrera~José María Herrera Ares~ARG~PD~PE~2003-4-16~172~E~68~71~32~2029
Fernando~Fernando dos Santos Pedro~BRA~ATA~PE~1999-3-1~176~D~65~67~11~2027
Bruno Gonçalves~Bruno Gonçalves de Jesus~BRA~PD~~2003-3-14~174~~65~69~19~
Patrick~Patrick Roberto da Silva Campos~BRA~VOL~~2004-3-19~187~E~64~69~28~2027
Matheus Fernandes~Matheus Fernandes Siqueira~BRA~VOL~MC~1998-6-30~183~D~63~64~35~2027
Eduardo Santos~Eduardo Gonzaga Mendes Santos~BRA~ZAG~~1997-11-28~196~D~62~63~3~2028
Gustavo Reis~~BRA~GOL~~2005-6-10~190~D~59~67~56~2028
Marcelinho Braz~Marcelo Braz da Silva~BRA~MEI~ATA~2004-8-16~178~E~57~59~57~2028
Davi Gomes~Davi Gomes de Alvarenga~BRA~PE~ATA~2005-6-6~172~D~56~60~27~2030
Cauê Nascimento~Cauê Nascimento Santos~BRA~LE~~2006-12-13~~E~56~64~51~2029`);
T('SAN', 77, 'Cuca', `
Neymar~Neymar da Silva Santos Júnior~BRA~MEI~ATA~1992-2-5~175~D~81~82~10~
Philippe Coutinho~Philippe Coutinho Correia~BRA~MEI~~1992-6-12~172~D~81~81~11~
Gabriel Brazão~Gabriel Nascimento Resende Brazão~BRA~GOL~~2000-10-5~192~D~79~80~77~2028
Everton Cebolinha~Everton Sousa Soares~BRA~PE~PD,ATA~1996-3-22~174~D~76~76~7~
Benjamín Rollheiser~~ARG~PD~MEI~2000-3-24~175~E~76~76~32~2028
Lucas Veríssimo~Lucas Veríssimo da Silva~BRA~ZAG~~1995-7-7~188~D~74~75~4~2028
Gabriel Bontempo~Gabriel Morais Silva Bontempo~BRA~MC~MEI~2005-1-16~181~D~74~78~8~2030
Gabriel Menino~Gabriel Vinicius Menino~BRA~MC~~2000-9-29~176~D~74~75~25~2027
Rony~Ronielson da Silva Barbosa~BRA~ATA~~1995-5-11~167~D~74~74~33~2029
Álvaro Barreal~Álvaro Martín Barreal~ARG~PE~PD~2000-8-17~170~E~74~75~22~2028
Arthur~Arthur Henrique Ramos de Oliveira Melo~BRA~MC~VOL~1996-8-12~171~D~73~73~6~
João Paulo~João Paulo Silva Martins~BRA~GOL~~1995-6-29~189~D~72~73~34~2027
Gabriel Barbosa~Gabriel Barbosa Almeida~BRA~ATA~~1996-8-30~176~E~71~72~9~2027
Moisés~Moisés Vieira da Veiga~BRA~PE~~1996-9-2~175~D~69~69~21~2028
Lima~Vinícius Moreira de Lima~BRA~MEI~~1996-6-11~181~D~69~69~45~2027
Willian Arão~Willian Souza Arão da Silva~BRA~VOL~~1992-3-12~181~D~68~69~15~
Igor Vinícius~Igor Vinícius de Souza~BRA~LD~~1997-4-1~173~D~68~68~18~2028
Rodinei~Rodinei Marcelo de Almeida~BRA~LD~~1992-1-29~177~D~68~68~23~
Vinicius Lira~Vinicius Rodrigues Lira~BRA~LE~~2007-10-12~187~E~67~76~3~2027
João Schmidt~João Felipe Schmidt Urbano~BRA~VOL~~1993-5-19~183~E~66~67~5~2027
Thaciano~Thaciano Mickael da Silva~BRA~MEI~MC,PD~1995-5-12~182~D~66~67~16~2028
Christian Oliva~Christian Gabriel Oliva Giménez~URU~VOL~~1996-6-1~178~D~66~67~28~2028
Luan Peres~Luan Peres Petroni~BRA~ZAG~LE~1994-7-19~190~E~65~66~14~2027
Gustavo Caballero~~PAR~PE~~2001-9-21~189~D~63~63~17~2028
Miguel Terceros~Miguel Ángel Terceros Acuña~BOL~MEI~PE~2004-4-25~177~~63~68~30~
Gonzalo Escobar~Gonzalo Daniel Escobar~ARG~LE~~1997-3-16~171~E~62~62~31~
Gustavo Henrique~Gustavo Henrique Pereira~BRA~VOL~~2005-4-7~172~~59~66~48~
Rodrigo Falcão~Rodrigo Plazezwski Falcão~BRA~GOL~~2005-3-23~191~D~57~64~67~2029
João Ananias~João Paulo Ananias Bento~BRA~ZAG~~2007-2-12~188~E~55~65~26~2030
João Alencar~João Alencar Santos Paes da Costa~BRA~ZAG~~2007-6-25~187~D~51~60~42~2030`);
T('VIL', 63, 'Guto Ferreira', `
Helton Leite~Helton Brant Aleixo Leite~BRA~GOL~~1990-11-2~196~D~74~74~1~
Higor Meritão~Higor Matheus Meritão~BRA~VOL~~1994-6-23~184~E~66~66~21~
Dellatorre~Guilherme Augusto Alves Dellatorre~BRA~ATA~~1992-5-1~182~D~66~66~49~
Everton Galdino~Everton Galdino Moreira~BRA~PD~MEI~1997-3-17~177~E~64~64~17~2027
Anderson Jesus~Anderson de Jesus Santos~BRA~ZAG~~1995-3-2~185~D~63~63~14~
Hayner~Hayner William Monjardim Cordeiro~BRA~LD~~1995-10-2~178~D~63~64~22~2027
Tiago Pagnussat~~BRA~ZAG~~1990-6-17~191~~62~63~3~
Marquinhos Gabriel~Marcos Gabriel do Nascimento~BRA~MEI~PE~1990-7-21~174~~61~62~10~
Willian Maranhão~Willian Marlon Ferreira Moraes~BRA~VOL~~1995-12-14~179~~60~61~8~
André Luis~André Luis da Costa Alfredo~BRA~PD~~1997-4-21~179~~60~61~7~
Dudu~Eduardo dos Santos~BRA~MC~~2001-12-3~184~~59~60~15~
Igor Cariús~Igor Aquino da Silva~BRA~LE~~1993-5-1~182~E~59~59~16~2027
Enzo~~BRA~MC~~1999-9-1~~~59~60~18~
Samuel Lucas~~BRA~LE~~1997-12-15~~~59~60~~
Dodô~Raphael Guimarães de Paula~BRA~MEI~~1994-9-5~171~~59~60~31~2027
Lincoln~Lincoln Corrêa dos Santos~BRA~ATA~PD~2000-12-16~180~D~58~58~9~
Jonathan Costa~Jonathan Aparecido de Oliveira da Costa~BRA~ZAG~~1995-4-19~186~~58~59~23~2027
João Vieira~João Pedro Vieira~BRA~VOL~~1997-11-8~171~~58~58~5~
Willian Formiga~Willian Prado Camargo~BRA~LE~~1995-1-22~185~~58~59~13~
Douglas Mendes~Douglas Mendes Moreira~BRA~ZAG~~2004-6-13~189~D~57~62~4~
Dalberson~Dalberson Ferreira do Amaral~BRA~GOL~~1997-1-13~191~E~57~57~29~2027
Gabriel Átila~~BRA~GOL~~2003-1-22~193~D~57~59~30~
Gustavo Puskas~~BRA~ATA~~2001-6-24~~~57~57~~
Higor Luiz~Higor Luiz de Souza~BRA~LE~~2004-12-27~178~~56~60~6~
Emerson Urso~Emerson Lima Freitas~BRA~ATA~~2001-5-13~169~~56~57~70~
Janderson~Janderson Santos de Souza~BRA~ATA~~1999-2-26~169~~56~57~99~
Breno Bora~~BRA~ZAG~~2002-5-22~~~56~56~~2027
Ryan~~BRA~ATA~~2004-2-8~~~55~59~11~
Nathan Camargo~Nathan Camargo dos Santos~BRA~MC~~2005-7-25~177~~55~62~20~2027
Bruno Xavier~Bruno Cesar Xavier Sislo~BRA~MEI~~1996-11-27~177~E~47~47~33~`);
T('VIT', 70, 'Rafael Lacerda', `
Lucas Arcanjo~Lucas Willians Assis Arcanjo~BRA~GOL~~1998-8-8~189~D~71~71~1~2028
Walace~Walace Souza Silva~BRA~VOL~~1995-4-4~188~D~71~71~15~2027
Matheuzinho~Matheus Martins Fogaça de Paula~BRA~MEI~PE~1997-10-18~165~E~70~71~10~2029
Erick~Erick de Arruda Serafim~BRA~PD~ATA~1997-12-10~173~E~69~70~33~2028
Luan Cândido~Luan Cândido de Almeida~BRA~LE~~2001-2-2~184~E~69~70~36~2027
Gabriel Baralhas~Gabriel Baralhas dos Santos~BRA~VOL~MC~1998-10-10~178~D~68~70~44~2028
Emmanuel Martínez~Leandro Emmanuel Martínez~ARG~MEI~MC~1994-6-4~169~D~68~69~6~2027
Diego Tarzia~~ARG~PE~PD~2003-4-26~174~E~67~68~12~
Ramon~Ramon Ramos Limas~BRA~LE~~2001-3-13~179~E~67~68~13~
Alex Bruno~Alex Bruno da Costa Lima~BRA~PE~~1999-1-7~190~~66~67~9~2027
Kauan Coutinho~~BRA~LE~~1997-12-20~~~66~67~18~
Darlan~Darlan Silva Dutra~BRA~ZAG~~2003-7-3~190~~65~70~3~2027
Cacá~Carlos de Menezes Júnior~BRA~ZAG~~1999-4-25~187~D~65~66~25~2027
Nathan Mendes~Nathan Gabriel de Souza Mendes~BRA~LD~~2002-8-19~181~D~65~66~45~2027
Fabiano~Fabiano Josué de Souza Silva~BRA~LD~~2000-3-14~175~D~65~66~70~2027
Renato Kayzer~Renato Kayzer de Souza~BRA~ATA~PD~1996-2-17~178~D~65~65~79~2027
Tomás Pochettino~~ARG~MEI~MC~1996-2-1~180~D~65~66~8~2027
Ignacio Laquintana~Ignacio Jesús Laquintana Marsico~URU~PD~MEI~1999-2-1~173~D~65~67~77~2027
Emanuel Brítez~~ARG~ZAG~LD~1992-3-26~178~D~64~64~2~2027
Rúben Ismael~Rúben Ismael Valente Ramos~POR~VOL~~1999-3-25~184~D~64~65~16~2028
Renê~Carlos Renê de Sousa Ferreira~BRA~PE~ATA~2003-10-7~183~D~63~64~91~2029
Fabrí~Fabrício do Rosário dos Santos~BRA~ATA~PE~2000-10-8~189~D~62~64~23~
Edu Ribeiro~Lucas Eduardo Ribeiro de Souza~BRA~ZAG~~2000-6-16~188~D~62~62~43~2028
Marinho~Mário Sérgio Santos Costa~BRA~PD~ATA~1990-5-29~169~E~62~63~7~
Jamerson~Jamerson Santos de Jesus~BRA~LE~~1998-9-9~177~E~62~62~83~2027
Caíque Gonçalves~Caíque de Jesus Gonçalves~BRA~VOL~~1995-10-10~178~D~62~63~95~2027
Mateus Silva~Mateus da Silva Duarte~BRA~LD~~1998-10-7~175~D~62~63~98~2028
Zé Vitor~José Vitor Silva Neves~BRA~MC~VOL~2000-5-2~194~D~59~59~88~2027
Fintelman~~BRA~GOL~~2001-7-20~195~D~51~52~35~2027
Yuri Sena~Yuri Sena dos Reis Batista~BRA~GOL~~2001-1-3~190~D~47~48~71~`);
T('FLA', 83, 'Joaquín Papa', `
Lucas Paquetá~Lucas Tolentino Coelho de Lima~BRA~MEI~~1997-8-27~183~E~84~84~11~
Giorgian de Arrascaeta~Giorgian Daniel de Arrascaeta Benedetti~URU~MEI~~1994-6-1~174~D~84~84~10~2028
Agustín Rossi~Agustín Daniel Rossi~ARG~GOL~~1995-8-21~193~D~81~82~1~2027
Pedro~Pedro Guilherme Abreu dos Santos~BRA~ATA~~1997-6-20~185~D~81~82~9~2027
Léo Ortiz~Leonardo Rech Ortiz~BRA~ZAG~~1996-1-3~186~D~80~81~3~2028
Léo Pereira~Leonardo Pereira~BRA~ZAG~~1996-1-31~189~E~79~80~4~2027
Samuel Lino~Samuel Dias Lino~BRA~PE~LE~1999-12-23~177~D~81~81~16~2029
Jorginho~Jorge Luiz Frello Filho~ITA~VOL~~1991-12-20~180~D~78~79~21~2028
Jorge Carrascal~Jorge Andrés Carrascal Guardo~COL~MEI~~1998-5-25~180~D~78~79~15~2029
Luiz Araújo~Luiz de Araújo Guimarães Neto~BRA~PD~PE~1996-6-2~175~E~76~77~7~2027
Nicolás de la Cruz~Diego Nicolás de la Cruz Arcosa~URU~MC~~1997-6-1~167~D~76~76~18~2028
Vitão~Vitor Eduardo da Silva Matos~BRA~ZAG~~2000-2-2~186~D~76~77~44~2029
Evertton Araújo~~BRA~VOL~~2003-2-28~184~D~76~77~52~2028
Gonzalo Plata~Gonzalo Jordy Plata Jiménez~EQU~PD~~2000-11-1~178~E~76~77~19~2029
Erick Pulgar~Erick Antonio Pulgar Farfán~CHI~VOL~~1994-1-15~187~D~75~76~5~2027
Danilo~Danilo Luiz da Silva~BRA~ZAG~LD~1991-7-16~184~D~77~77~13~
Andrew~Andrew da Silva Ventura~BRA~GOL~~2001-7-1~189~D~74~74~42~2029
Ayrton Lucas~Ayrton Lucas Dantas de Medeiros~BRA~LE~~1997-6-19~180~E~72~72~6~2027
Emerson Royal~Emerson Aparecido Leite de Souza Junior~BRA~LD~ZAG~1999-1-14~183~D~72~73~22~2028
Alex Sandro~Alex Sandro Lobo Silva~BRA~LE~~1991-1-26~180~E~70~71~26~
Bruno Henrique~Bruno Henrique Pinto~BRA~ATA~PD~1990-12-30~183~D~70~70~27~2027
Guillermo Varela~Guillermo Varela Olivera~URU~LD~~1993-3-24~173~D~68~68~2~2027
Saúl Ñíguez~Saúl Ñíguez Esclápez~ESP~MC~VOL~1994-11-21~184~E~67~67~8~2028
Anthony Valencia~Anthony Lenín Valencia Bajaña~EQU~PD~~2003-7-21~176~E~66~68~14~
Joaquín Freitas~~ARG~ATA~~2006-12-2~177~D~60~66~30~
João Victor~João Victor de Souza Cunha~BRA~ZAG~~2007-1-1~187~D~59~66~61~2029
Dyogo Alves~Francisco Dyogo Bento Alves~BRA~GOL~~2004-1-9~188~D~58~61~49~`);
T('FLU', 77, 'Marcão', `
Matheus Martinelli~Matheus Martinelli Lima~BRA~VOL~~2001-10-5~177~D~79~79~8~2030
Hércules~Hércules Pereira do Nascimento~BRA~MC~~2000-10-20~178~D~79~79~35~2029
Jefferson Savarino~Jefferson David Savarino Quintero~VEN~MEI~PD~1996-11-11~171~D~77~77~11~2029
John Kennedy~John Kennedy Batista de Souza~BRA~ATA~PD~2002-5-18~173~D~76~77~9~2027
Lucho Acosta~Luciano Federico Acosta~ARG~MEI~~1994-5-31~160~D~76~76~32~2028
Agustín Canobbio~Agustín Canobbio Graviz~URU~PD~MEI,PE~1998-10-1~175~D~75~76~17~2028
Guilherme Arana~Guilherme Antonio Arana Lopes~BRA~LE~~1997-4-14~176~E~74~75~13~2029
Rodrigo Castillo~Rodrigo Sebastián Castillo~ARG~ATA~~1999-2-26~187~D~73~74~19~2030
Kevin Serna~Kevin Steven Serna Jaramillo~COL~PD~PE~1997-12-17~182~D~73~74~90~2028
Juan Pablo Freytes~~ARG~ZAG~~2000-1-11~186~E~72~73~22~2028
Yeferson Soteldo~Yeferson Julio Soteldo Martínez~VEN~PE~PD,MEI~1997-6-30~157~D~71~71~30~2028
Hulk~Givanildo Vieira de Sousa~BRA~ATA~~1986-7-25~180~E~71~72~7~2027
Julián Millán~Julián Camilo Millán Díaz~COL~ZAG~~1998-3-27~187~E~70~71~29~2029
Ignácio~Ignácio da Silva Oliveira~BRA~ZAG~~1996-12-1~190~D~69~69~4~2028
Jemmes~Jemmes Bruno Ribeiro da Silva~BRA~ZAG~~2000-4-9~187~D~69~71~44~2030
Riquelme~Riquelme Felipe Silva de Almeida~BRA~PD~~2007-3-13~175~E~69~79~28~2030
Otávio~Otávio Henrique Passos Santos~BRA~VOL~~1994-5-4~173~D~68~69~94~2027
Igor Rabello~Igor Rabello da Costa~BRA~ZAG~~1995-4-28~191~D~68~68~21~2027
Nonato~Gustavo Nonato Santana~BRA~MC~MEI~1998-3-3~175~D~67~68~16~2028
Guga~Cláudio Rodrigues Gomes~BRA~LD~~1998-8-29~173~D~67~69~23~2029
Thiago Silva~Thiago Emiliano da Silva~BRA~ZAG~~1984-9-22~181~D~67~68~3~
Germán Cano~Germán Ezequiel Cano Recalde~ARG~ATA~~1988-1-2~177~D~67~69~14~
Alisson~Alisson Euler de Freitas Castro~BRA~MC~MEI~1993-6-25~174~D~67~68~25~2027
Renê~Renê Rodrigues Martins~BRA~LE~~1992-9-14~174~E~64~64~6~2027
Ganso~Paulo Henrique Chagas de Lima~BRA~MEI~~1989-10-12~184~E~64~66~10~
Samuel Xavier~Samuel Xavier Brito~BRA~LD~~1990-6-6~167~D~62~62~2~2027
Vitor Eudes~Vitor Eudes de Souza Costa~BRA~GOL~~1998-10-21~194~D~60~61~98~2027
Marcelo Pitaluga~Marcelo de Araújo Pitaluga Filho~BRA~GOL~~2002-12-20~193~D~55~56~27~2028
Júlio Fidelis~Júlio César Lima Fidelis~BRA~LD~~2006-11-6~179~D~53~62~46~2031
Fábio~Fábio Deivson Lopes Maciel Bento~BRA~GOL~~2005-1-11~189~D~48~50~1~2027`);
T('VAS', 78, 'Pedro Emanuel', `
Léo Jardim~Leonardo César Jardim~BRA~GOL~~1995-3-20~188~D~79~80~1~2030
Andrés Gómez~Carlos Andrés Gómez Hinestroza~COL~PE~PD~2002-9-12~171~D~77~78~11~2031
Robert Renan~Robert Renan Alves Barbosa~BRA~ZAG~~2003-10-11~186~E~76~79~30~
Cuiabano~Luis Eduardo Soares da Silva~BRA~LE~~2003-2-16~179~E~76~79~66~2027
Santiago Sosa~Santiago Leonel Sosa~ARG~VOL~~1999-5-3~182~D~75~75~5~
Alan Lescano~Alan Hernán Lescano~ARG~MEI~MC~2001-11-11~182~E~75~75~22~
Carlos Cuesta~Carlos Eccehomo Cuesta Figueroa~COL~ZAG~~1999-3-9~179~D~75~76~46~2027
Paulo Henrique~Paulo Henrique de Oliveira Alves~BRA~LD~~1996-7-25~175~D~75~76~96~2027
Nuno Moreira~Nuno Gonçalo Rocha Moreira~POR~PD~PE~1999-6-16~175~D~74~75~17~2027
Lucas Piton~Lucas Piton Crivellaro~BRA~LE~~2000-10-9~175~E~73~74~6~2028
Bruno Duarte~Bruno Duarte da Silva~BRA~ATA~PD~1996-3-24~182~D~73~73~19~
Gabriel Pereira~Gabriel Pereira Magalhães dos Santos~BRA~ZAG~~2000-5-7~188~D~73~74~55~2027
Facundo Colidio~~ARG~ATA~PE~2000-1-4~182~D~72~74~9~
Marino Hinestroza~Marino Hinestroza Angulo~COL~PD~~2002-7-8~170~D~72~72~18~2029
Thiago Mendes~Thiago Henrique Mendes Ribeiro~BRA~VOL~MC~1992-3-15~177~D~71~71~23~2027
Johan Rojas~Johan Rojas Echevarría~COL~MEI~PD~2002-9-20~176~D~71~71~10~2027
Brenner~Brenner Souza da Silva~BRA~ATA~~2000-1-16~175~D~71~71~20~2029
Cauan Barros~Cauan Lucas Barros da Luz~BRA~VOL~~2004-5-6~183~D~71~73~88~2027
Claudio Spinelli~Claudio Paul Spinelli~ARG~ATA~~1997-1-21~180~D~70~70~77~2028
Tchê Tchê~Danilo das Neves Pinheiro~BRA~MC~VOL~1992-8-30~175~D~68~68~3~
David~David Corrêa da Fonseca~BRA~PE~PD~1995-10-17~179~D~68~69~7~2027
Adson~Adson Ferreira Soares~BRA~PD~MEI,PE~2000-10-6~171~E~68~69~28~2027
Puma Rodríguez~José Luis Rodríguez Bebanz~URU~LD~LE~1997-3-14~183~D~66~67~2~2027
Daniel Fuzato~Daniel Cerântula Fuzato~BRA~GOL~~1997-7-4~190~D~65~66~13~
Alan Saldivia~Alan Gabriel Saldivia Vázquez~URU~ZAG~~2002-4-6~180~D~64~64~4~2028
Loide Augusto~Loide Antônio Augusto~ANG~PD~~2000-2-26~180~D~64~64~45~
Mateus Carvalho~Mateus Carvalho dos Santos~BRA~VOL~MC~2002-3-18~174~E~64~65~85~2027
Lucas Freitas~Lucas de Freitas Molarinho Chagas~BRA~ZAG~~2001-1-20~184~E~63~64~43~2027
Paulinho~Paulo Ricardo Alves Ibelli~BRA~LE~~2004-6-29~183~E~62~67~29~2030
Pablo~~BRA~GOL~~2003-2-11~188~D~47~48~37~`);
T('PAL', 82, 'Abel Ferreira', `
Vitor Roque~Vitor Hugo Roque Ferreira~BRA~ATA~PD~2005-2-28~172~D~82~88~9~2029
José Manuel López~José Manuel Alberto López~ARG~ATA~~2000-12-6~190~E~82~82~42~2029
Andreas Pereira~Andreas Hugo Hoelgebaum Pereira~BRA~MC~VOL~1996-1-1~178~D~81~81~8~2028
Jhon Arias~Jhon Adolfo Arias Andrade~COL~PD~MEI~1997-9-21~170~D~79~80~11~2029
Maurício~Maurício Magalhães Prado~PAR~MEI~~2001-6-22~175~E~79~80~18~2028
Carlos Miguel~Carlos Miguel dos Santos Pereira~BRA~GOL~~1998-10-9~204~E~77~77~1~2030
Joaquín Piquerez~Joaquín Piquerez Moreira~URU~LE~~1998-8-24~185~E~77~78~22~2030
Marlon Freitas~Marlon Rodrigues de Freitas~BRA~VOL~~1995-3-27~185~D~77~77~17~2028
Paulinho~Paulo Henrique Sampaio Filho~BRA~ATA~MEI,PD~2000-7-15~177~D~76~77~10~2029
Ramón Sosa~Ramón Sosa Acosta~PAR~ATA~MEI,PD~1999-8-31~178~D~76~77~19~2030
Alexander Barboza~Alexander Nahuel Barboza Ullúa~ARG~ZAG~~1995-3-16~192~E~75~76~2~2028
Agustín Giay~~ARG~LD~~2004-1-16~180~D~75~78~4~2030
Gustavo Gómez~Gustavo Raúl Gómez Portillo~PAR~ZAG~~1993-5-6~185~D~75~76~15~2027
Lucas Evangelista~Lucas Evangelista Santana de Oliveira~BRA~MC~~1995-2-6~183~E~74~75~30~2027
Emiliano Martínez~Emiliano Martínez Toranza~URU~VOL~~1999-8-17~184~D~74~74~32~2029
Khellven~Khellven Douglas Silva Oliveira~BRA~LD~~2001-2-25~176~D~73~74~12~2030
Murilo~Murilo Cerqueira Paim~BRA~ZAG~~1997-3-27~188~D~73~74~26~2027
Bruno Fuchs~Bruno de Lara Fuchs~BRA~ZAG~~1999-4-1~190~D~71~72~3~2029
Jefté~Jefté Vital da Silva Dias~BRA~LE~~2003-12-21~183~E~71~73~6~2030
Felipe Anderson~Felipe Anderson Pereira Gomes~BRA~PE~MEI~1993-4-15~175~D~70~72~7~2027
Luiz Benedetti~Luiz Gustavo Roncholeta Benedetti~BRA~ZAG~~2006-6-7~198~E~68~76~43~2029
Arthur Gabriel~Arthur Gabriel Santana Marcolino~BRA~LE~~2005-9-4~176~E~68~72~56~2029
Marcelo Lomba~Marcelo Lomba do Nascimento~BRA~GOL~~1986-12-18~189~D~59~60~14~
Bruno Bertinato~Bruno Oliveira Bertinato~BRA~GOL~~1998-5-31~195~E~56~56~21~
Larson~Larson Torna Ferreira dos Santos~BRA~MC~~2005-7-10~183~D~56~61~48~2030`);
T('SPA', 76, 'Dorival Júnior', `
Marcos Antônio~Marcos Antônio Silva Santos~BRA~MC~VOL~2000-6-13~166~D~77~78~8~2030
Artur~Artur Victor Guimarães~BRA~PD~~1998-2-15~163~E~75~76~37~2027
Damián Bobadilla~Damián Josué Bobadilla Benítez~PAR~MC~VOL~2001-7-11~180~D~73~74~16~2027
Lucas Moura~Lucas Rodrigues Moura da Silva~BRA~PD~PE,MEI~1992-8-13~172~D~73~74~7~
Ferreira~Aldemir dos Santos Ferreira~BRA~PE~~1997-12-31~175~~72~73~11~
Enzo Díaz~Enzo Hernán Díaz~ARG~LE~~1995-12-7~175~E~72~73~13~2028
Pablo Maia~Pablo Gonçalves Maia Fortunato~BRA~VOL~~2002-1-10~178~D~72~73~29~2029
Cauly~Cauly Oliveira Souza~BRA~MEI~MC~1995-9-15~175~D~72~73~80~2027
Victor Sá~João Victor Santos Sá~BRA~PE~~1994-3-27~178~D~72~73~27~2029
Iago Borduchi~Iago Amaral Borduchi~BRA~LE~~1997-3-23~181~E~71~71~12~2027
Rafael Tolói~~ITA~ZAG~~1990-10-10~185~D~70~71~2~
Jonathan Calleri~~ARG~ATA~~1993-9-23~182~D~70~71~9~
Luciano~Luciano da Rocha Neves~BRA~ATA~~1993-5-18~181~E~70~70~10~2028
André Silva~André Oliveira Silva~BRA~ATA~PD~1997-6-3~181~E~70~70~17~2027
Wendell~Wendell Nascimento Borges~BRA~LE~~1993-7-20~176~E~70~71~18~2027
Rafael~Rafael Pires Monteiro~BRA~GOL~~1989-6-23~190~E~69~69~23~2027
Newton~Newton Araújo da Costa Júnior~BRA~VOL~~2000-3-12~188~D~69~70~28~
Carlos Coronel~Carlos Miguel Coronel~PAR~GOL~~1996-12-29~192~D~69~70~31~2028
Ryan Francisco~Ryan Francisco Rodrigues dos Santos Silva~BRA~ATA~PE~2006-11-21~178~E~69~77~49~2029
Aurélio Buta~Aurélio Gabriel Ulineia Buta~POR~LD~~1997-2-10~172~D~68~69~20~
Pedro Lima~Pedro Henrique Cardoso de Lima~BRA~LD~~2006-7-1~178~D~68~76~32~2027
Danielzinho~Daniel de Oliveira Sertanejo~BRA~MC~MEI~1994-11-4~166~D~67~68~94~2027
Cédric Soares~Cédric Ricardo Alves Soares~POR~LD~~1991-8-31~172~D~66~66~21~2027
Robert Arboleda~Robert Abel Arboleda Escobar~EQU~ZAG~~1991-10-22~189~D~65~66~5~2027
Sabino~José Sabino Chagas Monteiro~BRA~ZAG~~1996-10-25~185~E~65~65~35~2028
Lucas Ramon~Lucas Ramon Batista Silva~BRA~LD~~1994-3-7~178~D~65~65~19~2027
Lucca Marques~Lucca Marques Alencar~BRA~PE~~2007-6-14~172~D~65~75~45~2028
Domingos Duarte~Domingos de Sousa Coutinho Meneses Duarte~POR~ZAG~~1995-3-10~192~D~64~65~22~
Gustavo Santana~Gustavo Domingos Santana~BRA~PD~~2005-9-20~183~~61~68~43~
João Pedro~~BRA~GOL~~2006-4-10~191~D~60~69~41~2028`);
T('COR', 78, 'Clarence Seedorf', `
Yuri Alberto~Yuri Alberto Monteiro da Silva~BRA~ATA~~2001-3-18~182~D~81~81~9~2030
Hugo Souza~Hugo de Souza Nogueira~BRA~GOL~~1999-1-31~196~D~79~81~1~2030
Breno Bidon~Breno de Souza Bidon~BRA~MC~~2005-2-20~178~E~79~83~7~2029
Memphis Depay~~HOL~ATA~~1994-2-13~178~D~78~78~10~
Rodrigo Garro~~ARG~MEI~~1998-1-4~174~E~77~78~8~2028
André~André Luiz Santos Dias~BRA~MC~VOL~2006-6-20~181~D~76~84~49~2029
Matheuzinho~Matheus França Silva~BRA~LD~~2000-9-8~171~D~75~76~2~2028
Matheus Bidu~Matheus Lima Beltrão Oliveira~BRA~LE~~1999-5-4~172~E~74~76~21~2027
Raniele~Raniele Almeida Melo~BRA~VOL~~1996-12-31~184~D~73~73~14~2028
Jesse Lingard~Jesse Ellis Lingard~ING~MEI~PD~1992-12-15~175~D~73~73~77~
João Pedro~João Pedro de Sousa Rodrigues~BRA~ZAG~~2003-12-31~192~~71~75~4~
Kaio César~Kaio César Andrade Lima~BRA~PD~~2004-2-15~168~E~70~73~37~2027
Pedro Raul~Pedro Raul Garay da Silva~BRA~ATA~~1996-11-5~193~D~70~70~18~2028
Gui Negão~Guilherme William Silva Inácio~BRA~ATA~~2007-2-6~189~D~70~79~56~2030
Allan~Allan Rodrigues de Souza~BRA~VOL~~1997-3-3~172~E~69~69~29~2027
André Carrillo~André Martín Carrillo Díaz~PER~MC~MEI~1991-6-14~182~D~69~70~19~
André Ramalho~André Ramalho Silva~BRA~ZAG~~1992-2-16~182~D~68~69~5~
Matheus Pereira~Matheus Pereira da Silva~BRA~MC~MEI~1998-2-25~183~E~68~69~23~2027
Gabriel Paulista~Gabriel Armando de Abreu~BRA~ZAG~~1990-11-26~187~D~67~68~3~
Vitinho~Victor Vinícius Coelho dos Santos~BRA~PE~ATA,MEI~1993-10-9~180~D~67~68~11~
Dieguinho~Diego da Cruz Lopes~BRA~PD~PE~2007-9-16~170~E~67~77~61~2029
Gustavo Henrique~Gustavo Henrique Vernes~BRA~ZAG~~1993-3-24~196~D~66~66~13~2027
Alex Santana~Alex Paulo Menezes Santana~BRA~MC~MEI~1995-5-13~184~D~66~67~80~2027
Pedro Milans~Pedro Milans Carámbula~URU~LD~~2002-3-24~171~D~65~65~20~2029
Kayke~Kayke Ferrari Guimarães~BRA~PE~~2004-4-28~176~D~64~69~31~2027
Charles~Charles Rigon Matos~BRA~VOL~~1996-6-19~187~D~64~65~35~2028
Zakaria Labyad~~MAR~MEI~PD~1993-3-9~175~D~63~64~52~
Fabrizio Angileri~Fabrizio Germán Angileri~ARG~LE~~1994-3-15~179~E~62~62~26~
Felipe Longo~Felipe Longo Fernandes da Silva~BRA~GOL~~2005-3-5~189~D~59~63~40~2029
Kauê~Kauê Vinicius de Souza Camargo~BRA~GOL~~2004-2-8~192~D~57~59~51~2029`);
T('ATC', 55, '', `
Philipe Sampaio~Philipe Sampaio Azevedo~BRA~ZAG~~1994-11-11~191~D~63~63~~
Carlinhos~Carlos Moisés de Lima~BRA~ATA~PE~1997-2-12~195~D~63~64~~2027
Felipe Negrucci~Felipe Negrucci Berdague~BRA~VOL~~2004-5-14~180~D~62~65~~2027
Fabrício Isidoro~Fabrício Isidoro Fonseca de Jesus~BRA~MC~~1992-1-28~172~D~62~63~~
Ronaldo Tavares~Ronaldo Rodrigues Tavares~POR~ATA~~1997-7-22~192~D~58~59~~
Wilinton Aponzá~Wilinton Aponzá Carabali~COL~ATA~~2000-3-29~193~D~57~57~~
Tony Batista~Antonio Eduardo Furquim de Freitas Batista~BRA~GOL~~1992-9-25~194~~52~53~~
Enzo Santos~Enzo Henrique dos Santos~BRA~LE~~2002-7-18~180~E~52~53~~2027
João Miguel~~BRA~MEI~~1998-11-17~~~52~53~~2027
Bruninho~~BRA~PE~~1998-11-12~~~52~53~~2027
Pedro Oliveira~Pedro Henrique Oliveira~BRA~MEI~~1998-7-11~176~~52~53~~2027
Eduardo Freire~~BRA~GOL~~2001-7-7~~~51~51~~
Glauco~~BRA~GOL~~2000-8-7~~~51~52~~
Jhonatan Silva~~BRA~LD~~2000-8-10~~~51~52~~
Jhan Pool Torres~Jhan Pool Torres Cañete~COL~ZAG~~2001-4-15~186~~51~52~~2027
Lucas Belezi~Lucas Belezi Barbosa~BRA~ZAG~~2003-5-8~186~~51~55~~
Sidimar~Sidimar Fernando Cigolini~BRA~ZAG~~1992-7-9~186~~51~52~~
Gustavinho~Gustavo César Mendonça Gravino~BRA~MC~~2001-10-29~174~~51~52~~
Dixon Vera~~EQU~PD~~2001-7-10~~~51~51~~
Max~Maswel Ananias Silva~BRA~PD~~2002-6-28~184~~51~51~~
Douglas Pelé~Douglas da Silva Santos~BRA~LD~~1999-8-25~171~~50~51~~
Marcelo Henrique~~BRA~ZAG~~2002-5-23~~~50~50~~2027
Kauan Lindes~Kauan Gabriel Cordeiro Lindes~BRA~MEI~~2003-11-28~180~D~49~51~~2027
Diogo Batista~Diogo Batista de Souza~BRA~LD~~2003-8-29~~~48~50~~
Kauan Rodrigues~Kauan Rodrigues da Silva~BRA~MEI~~2005-4-16~172~~48~56~~2027
Alexandre Pena~~BRA~VOL~~2004-3-24~~~47~50~~2027
Yago Santos~Yago Santos de Andrade~BRA~VOL~~2004-2-10~184~~46~50~~
Assis~~BRA~VOL~~2004-2-17~~~46~50~~2027
Gian Cabezas~~COL~VOL~~2004-2-8~~~46~50~~
Jota~~BRA~VOL~~2004-2-5~~~46~50~~`);
T('ACG', 61, 'Roger Silva', `
Guilherme Marques~Guilherme Costa Marques~BRA~MEI~~1991-5-21~174~E~71~72~~
David Terans~Miguel David Terans Pérez~URU~MEI~ATA~1994-8-11~170~E~67~67~~2027
Paulo Vítor~Paulo Vítor Fagundes dos Anjos~BRA~GOL~~1988-11-21~195~D~65~65~~
Matheusinho~Matheus Leonardo Sales Cardoso~BRA~MEI~PE~1998-2-11~164~D~65~67~~
João Pedro~João Pedro Sousa Silva~GNB~ATA~PD~1996-11-13~185~D~63~64~~
Marrony~Marrony da Silva Liberato~BRA~PD~~1999-2-5~184~E~61~62~~2027
Léo Rosa~~BRA~GOL~~1997-11-4~~~58~59~~
Yuri~~BRA~GOL~~1998-11-18~~~58~58~~
Gustavo Daniel~~BRA~LE~~1997-11-1~~~58~59~~
Jampierre~~BRA~LE~~1997-11-4~~~58~59~~
Cristiano~Cristiano Claudinei Nogueira~BRA~MC~~2000-2-20~175~~58~59~~2027
Leandro Vilela~Leandro Vilela Sales Teixeira~BRA~VOL~~1995-6-29~178~D~58~58~~
Brenno~~BRA~PE~~1997-12-20~~~58~59~~
Natã Felipe~Natã Felipe de Amorim Santos~BRA~ZAG~~2001-6-5~182~D~57~57~~2027
Warley~Warley Leandro da Silva~BRA~LD~~1999-9-17~172~~57~57~~
Geovane~Geovane Batista de Faria~BRA~MC~~1989-2-20~179~~57~57~~
Netinho~José Domingos de Moraes Neto~BRA~VOL~~1997-12-18~180~~57~58~~
Kauã Henrique~~BRA~LE~~1998-10-1~~~57~58~~
Yuri Silva~Yuri Antonio Costa da Silva~BRA~LE~~1996-1-8~173~~57~58~~
Gustavo Maia~Gustavo Maia da Silva~BRA~PE~~2001-1-22~168~D~57~57~~
Gustavo Coutinho~Gustavo Coutinho Silva Lopes~BRA~ATA~PD~1999-1-19~182~D~56~57~~2027
Daniel Peixoto~Daniel Nascimento Peixoto dos Santos~BRA~VOL~MC~1997-6-30~181~D~56~57~~2027
Junior Barreto~~PAR~ZAG~~2003-4-9~~~55~58~~2027
Matheus Bebeto~~BRA~ZAG~~2002-5-16~~~55~55~~
Tito~~BRA~ZAG~~2003-4-3~~~55~58~~
Henrique Freitas~~BRA~MC~~2003-4-28~~~55~57~~
Ewerthon~Ewerthon Diógenes da Silva~BRA~LD~~2000-11-10~171~D~54~54~~
Adriano Martins~Adriano Martins da Fonseca~BRA~ZAG~~1997-4-1~192~D~54~54~~
Guilherme Lopes~Guilherme Lopes de Almeida~BRA~LE~~2002-2-14~177~E~54~55~~2027
Bruno José~Bruno José de Souza~BRA~ATA~~1998-3-31~173~~54~54~~`);
T('BOT', 77, '', `
Danilo Santos~Danilo dos Santos de Oliveira~BRA~MC~MEI~2001-4-29~176~E~83~84~8~2029
Vitinho~Victor Alexander da Silva~BRA~LD~~1999-7-23~175~D~76~76~2~2029
Cristian Medina~Cristian Nicolás Medina~ARG~MC~~2002-6-1~178~D~76~77~6~2029
Arthur Cabral~Arthur Mendonça Cabral~BRA~ATA~PE~1998-4-25~186~D~76~77~19~2028
Alex Telles~Alex Nicolao Telles~BRA~LE~~1992-12-15~181~E~75~75~13~
Gabriel Batista~Gabriel Batista de Souza~BRA~GOL~~1998-6-3~190~D~74~75~12~
Hakim Ziyech~~MAR~PD~MEI~1993-3-19~180~E~74~75~22~
Matheus Martins~Matheus Martins Silva dos Santos~BRA~PE~~2003-7-16~178~D~73~76~11~2028
Júnior Santos~José Antonio dos Santos Júnior~BRA~PD~ATA~1994-10-11~188~D~73~74~7~2027
Arthur Chaves~Arthur Largura Chaves~BRA~ZAG~~2001-1-29~187~D~72~74~3~2027
Nahuel Ferraresi~Nahuel Adolfo Ferraresi Hernández~VEN~ZAG~LD~1998-11-19~190~D~72~72~5~
Álvaro Montoro~~ARG~PE~MEI~2007-4-17~170~D~72~82~10~2029
Warleson~Warleson Steillon Lisboa Oliveira~BRA~GOL~~1996-8-31~191~D~71~72~17~
Allan~Allan Marques Loureiro~BRA~VOL~~1991-1-8~174~D~70~72~25~
Tiquinho Soares~Francisco das Chagas Soares dos Santos~BRA~ATA~~1991-1-17~187~D~69~71~9~
Kaio Pantaleão~Kaio Fernando da Silva Pantaleão~BRA~ZAG~~1995-9-8~186~~68~68~31~
Mateo Ponte~Mateo Ponte Costa~URU~LD~~2003-5-24~183~D~67~69~4~2028
Jordan Barrera~Jordan Andrés Barrera Herrera~COL~MEI~MC~2006-4-11~172~D~65~72~14~2029
Domingos Andrade~Domingos Paulo Andrade~ANG~VOL~~2003-5-7~183~D~65~69~91~
Lucas Villalba~Lucas Martín Villalba Jaume~URU~PD~PE~2001-5-11~182~D~65~66~77~2029
Danilo Pereira~Danilo Pereira da Silva~BRA~ATA~~1999-4-7~174~D~65~67~90~2027
Kadir Barría~José Kadir Barría Rose~PAN~ATA~~2007-7-18~183~D~63~71~37~2029
Edenilson~Edenilson Andrade dos Santos~BRA~MC~~1989-12-18~175~D~63~64~88~
Marçal~Fernando Marçal de Oliveira~BRA~LE~~1989-2-19~178~E~62~62~21~
Kauan Toledo~Kauan Almeida Toledo~BRA~PD~PE~2006-4-15~177~D~61~71~59~2028
Lucas Monzón~Lucas Gabriel Monzón Lemos~URU~ZAG~~2001-9-29~184~E~60~61~33~
Kadu~Carlos Eduardo da Silva Santos~BRA~LD~~2005-8-16~177~D~60~66~42~2027
Gabriel Justino~Gabriel Pereira Justino~BRA~ZAG~VOL~2006-4-16~184~D~59~65~34~2028
Lucas Emanuel~Lucas Emanuel Jales do Nascimento~BRA~PD~~2009-6-3~185~~56~69~79~
Anthony~Anthony Wesley Ciriano Oliveira~BRA~ZAG~~2005-7-12~192~E~54~58~26~2030`);
T('BSP', 56, 'Cláudio Tencati', `
Wallace~Wallace Fortuna dos Santos~BRA~ZAG~~1994-10-14~191~D~69~69~13~
Rafael Gava~Rafael Gustavo Meneghel Gava~BRA~MC~~1993-5-20~178~D~66~67~10~
Gustavo Vilar~Gustavo Vilar do Santos~BRA~ZAG~~2000-4-18~189~~57~58~4~
Ericson~Ericson da Silva~BRA~ZAG~~1999-5-11~184~~56~56~3~
Kelvin~Kelvin Giacobe Alves dos Santos~BRA~PD~PE~1997-8-18~174~D~56~57~7~
Hygor~Hygor Cléber Garcia Silva~BRA~PE~~1992-8-13~187~~56~57~9~
Jonathan~Jonathan Francisco Lemos~BRA~LD~~1992-8-25~178~~55~56~2~
Everton Morelli~Everton Morelli Casimiro~BRA~MC~~1997-11-4~185~~55~56~8~
Matheus Sales~Matheus de Sales Cabral~BRA~VOL~~1995-5-13~178~D~55~56~16~
Thiaguinho~~BRA~MEI~~1997-12-27~~~55~56~29~
Pedrinho~~BRA~LE~~1997-12-7~~~55~56~31~
Carlos Eduardo~Carlos Eduardo da Silva Santos~BRA~ZAG~~2001-3-12~186~~54~54~14~
Zé Hugo~José Hugo Sousa dos Santos~BRA~PD~~1999-10-17~177~~54~55~30~2027
Jordan~Jordan Esteves da Costa Daniel~BRA~GOL~~1998-2-26~190~~53~53~12~
Gui Mariano~~BRA~ZAG~~2002-6-10~~~53~53~15~2027
Guilherme Queiróz~Guilherme de Queiróz Gonçalves~BRA~PD~~1990-5-23~179~~53~53~17~
Yuri Felipe~~BRA~MC~~2001-6-23~~~53~53~20~
Marco Antônio~~BRA~MC~~2001-6-16~~~53~53~28~2027
Gabriel Inocêncio~Gabriel de Souza Inocêncio~BRA~LD~~1994-8-20~175~~52~53~22~
Arthur Caíke~Arthur Caíke do Nascimento Cruz~BRA~PD~ATA~1992-6-15~174~~52~52~18~
Victor Souza~~BRA~GOL~~2004-2-12~~~50~54~1~
Jadson~Jadson Alves de Lima~BRA~PE~~2005-8-10~178~~50~58~21~
Iván Alvariño~Alexis Iván Alvariño~ARG~ZAG~~2001-2-1~184~~50~50~~
Wesley Santos~~BRA~ATA~~2004-3-27~~~49~53~23~
Erik Rebello~~BRA~VOL~~2004-2-11~~~49~52~33~
Darlan~~BRA~ZAG~~2005-1-18~~~47~52~27~
Badaró~~BRA~ZAG~~2005-1-4~~~47~51~34~`);
T('CEA', 65, 'Alex', `
Wendel Silva~Wendel da Silva Costa~BRA~ATA~PE~2000-8-2~180~D~67~68~9~2027
Vinicius Zanocelo~Vinicius Nelson de Souza Zanocelo~BRA~VOL~~2001-1-30~185~D~67~68~25~2028
Rafael Ramos~Rafael António Figueiredo Ramos~POR~LD~~1995-1-9~174~D~64~65~2~
Renzo López~Renzo López Patrón~URU~ATA~~1994-4-16~192~D~64~65~94~
Matheus Araújo~Matheus de Araújo Andrade~BRA~MEI~~2002-5-22~176~D~63~64~8~2027
Lenny Lobato~Lenny Ivo Lobato Romanelli~BRA~PE~PD~2001-2-3~174~E~62~62~77~2027
Rodrigo Ferreira~Rodrigo Ferreira da Silva~BRA~LD~~1995-3-29~178~~61~62~~
Vina~Vinícius Goes Barbosa de Souza~BRA~MEI~~1991-4-15~177~D~61~62~29~
Richard~Richard de Oliveira Costa~BRA~GOL~~1991-3-1~186~D~60~61~1~
Luizão~Luiz Otávio da Silva Santos~BRA~ZAG~~1992-10-9~194~D~60~60~4~
Richardson~Richardson Fernandes dos Santos~BRA~VOL~MC~1991-8-17~172~D~60~61~26~
Éder~Éder Ferreira Graminho~BRA~ZAG~~1995-4-5~184~D~60~60~33~
Miranda~~BRA~LE~~1997-12-12~~~60~61~~
Lucas Mugni~Lucas Andrés Mugni~ARG~MEI~MC~1992-1-12~182~E~60~61~10~
Nicolás Ferreira~Michael Nicolás Ferreira Berrondo~URU~PE~PD~2002-2-7~173~D~60~61~11~2027
Júlio César~Júlio César Alves Gonçalves~BRA~ZAG~~2003-9-28~186~~59~62~18~
Saulo Mineiro~Saulo Rodrigues da Silva~BRA~PD~~1997-6-17~180~~59~60~73~
João Gabriel~~BRA~MC~~1999-9-5~~~59~60~81~
Bryan Borges~Bryan Borges Mascarenhas~BRA~LD~~1996-8-3~176~~59~60~31~
Enzo Lodovico~~BRA~LD~~2000-8-12~~~59~60~60~
Lucca~Lucca Holanda Sampaio Tavares~BRA~ATA~PD~2003-4-2~180~D~59~64~99~
Thalisson~Thalisson Gabriel Pereira Moreira~BRA~ZAG~~2002-1-20~190~D~58~59~3~2027
Giovanni Pavani~Giovanni Fernando Confreste Pavani~BRA~MC~MEI~1996-11-22~178~D~58~60~7~
Sanchez~Sanchez José Vale Costa~BRA~LE~~1995-9-28~178~~58~58~12~
Pedro Gilmar~~BRA~ZAG~~2002-5-20~~~58~58~63~
Luiz Otávio~Luiz Otávio Anacleto Leandro~BRA~ZAG~~1988-9-14~190~D~57~57~13~
Melk~Melquisedeque Costa de Oliveira~BRA~PE~~2006-7-28~169~~57~67~40~
Kauã Ziegler~~BRA~ATA~~2003-4-20~~~57~60~90~
Sávio~Sávio Antônio Alves~BRA~LE~~1995-5-26~173~E~56~57~6~
Stanley Boateng~~GAN~ZAG~~2005-3-22~~D~55~60~19~`);
T('CHA', 64, 'Vinícius Bergantin', `
Rafael Carvalheira~Rafael dos Santos Carvalheira Natividade~BRA~VOL~~1999-5-26~176~E~68~69~99~
Camilo~Camilo Reijers de Oliveira~BRA~VOL~~1999-2-23~178~D~67~68~27~2027
Franco Rossi~Franco Andrés Rossi Donazar~URU~ATA~PE~2002-6-26~178~D~65~67~29~2027
Eduardo Doma~Eduardo Vinicius Domachowski~BRA~ZAG~~1998-8-29~187~D~64~64~3~2027
Heitor~Heitor Rodrigues da Fonseca~BRA~LD~~2000-11-5~174~D~64~65~5~
Robert Santos~Robert dos Santos Conceição~BRA~MEI~~2003-7-20~180~E~63~65~8~2027
Maurício Garcez~Maurício Garcez de Jesus~BRA~PE~~1997-3-16~183~D~62~63~31~2028
Bruno Pacheco~Bruno de Jesus Pacheco~BRA~LE~~1991-12-8~175~E~62~64~91~
Kevin Ramírez~Kevin Federik Ramírez Dutra~URU~PE~PD~1994-4-1~180~E~62~62~94~2027
Victor Caetano~Victor Henrique Carvalho Caetano~BRA~ZAG~~1997-10-19~186~D~61~62~25~2027
Anderson~Anderson Silva da Paixão~BRA~GOL~~1998-3-5~190~E~61~62~98~2027
Rafael Thyere~Rafael Thyere de Albuquerque Marques~BRA~ZAG~~1993-5-17~190~D~60~61~15~
Bruno Tubarão~Bruno Nunes de Barros~BRA~PD~LD~1995-3-5~180~D~60~61~20~
Giovanni Augusto~Giovanni Augusto Oliveira Cardoso~BRA~MEI~~1989-9-5~177~D~60~61~10~2027
Max Alves~Max Alves da Silva~BRA~MEI~~2001-5-12~175~E~60~60~22~2027
Mancha~Gianluca Piola Minozzo~BRA~LE~~2001-2-13~178~E~59~60~6~
Gabriel Werner~~BRA~GOL~~2003-7-14~191~~59~63~14~
Bruno Matias~Bruno Matias dos Santos~BRA~MC~~1999-2-24~172~D~59~60~16~
Everton~Everton Souza da Cruz~BRA~LD~~1995-4-10~181~D~59~60~26~
Rosivan~Rosivan Macedo Soares~BRA~MC~~2000-3-20~175~~58~59~55~
Fernando~Fernando Augusto Pereira Bueno Júnior~BRA~LE~~1999-9-14~181~~58~58~12~
Vinicius Balieiro~Vinicius Balieiro Lourenço de Carvalho~BRA~VOL~~1999-5-28~177~D~58~58~17~
Kauan Faria~Kauan Faria Gomes~BRA~ZAG~~2003-4-7~191~D~56~57~21~
Matheus Aurélio~Matheus Aurélio Palhares Guimarães~BRA~GOL~~1999-6-23~184~D~56~57~30~2027
Túlio Eduardo~Túlio Eduardo Silva de Oliveira~BRA~ATA~~2004-10-27~187~~55~58~9~
Miguel Carvalho~Miguel Carvalho Vianna~ESP~MEI~~2005-3-9~183~E~55~59~80~
David Antunes~David Antunes da Silva~BRA~MC~VOL~2005-8-17~178~D~52~56~19~2028
Vinicius Eduardo~Vinicius Eduardo de Almeida Gomes da Silva~BRA~ZAG~~2005-2-18~~D~52~57~35~`);
T('CRB', 58, 'Eduardo Barroca', `
Luiz Phellype~Luiz Phellype Luciano Silva~BRA~ATA~~1993-9-27~188~D~68~68~19~
Dadá Belmonte~Adailson Freire Pereira da Silva~BRA~PD~PE~1997-2-8~166~D~61~62~97~
Bressan~Matheus Simonete Bressaneli~BRA~ZAG~~1993-1-15~185~D~60~61~22~
Lucas Lovat~~BRA~LE~~1997-1-15~184~E~60~61~36~
Guilherme Pato~Guilherme Nunes Rodrigues~BRA~PE~~2001-2-17~164~D~59~60~11~
Kevin~Kevin Peterson dos Santos Silva~BRA~LD~~1997-9-7~174~~57~58~2~2027
Reverson~Reverson Valuarth Paiva Silva~BRA~LE~~1997-2-2~175~~57~57~6~
Douglas Baggio~Douglas Baggio de Oliveira Costa~BRA~ATA~~1995-2-2~172~~57~58~7~
Matheus Albino~Matheus Albino Carneiro~BRA~GOL~~1995-2-4~192~~57~58~12~
Thiaguinho~Thiago Fernandes Rodrigues~BRA~PD~PE~2001-3-13~170~E~57~58~17~
Crystopher~~BRA~MC~~2001-7-5~~~56~57~8~2027
Pedro Castro~Pedro Henrique de Castro Silva~BRA~MC~~1993-2-5~183~~56~56~21~
Fábio Alemão~Fábio Augusto Schirmann~BRA~ZAG~~1996-10-8~184~~56~57~27~
Luizão~Luiz Gustavo Novaes Palhares~BRA~VOL~~1998-2-20~184~D~56~57~50~
Mikael~Mikael Filipe Viana de Sousa~BRA~ATA~PE~1999-5-28~184~E~56~57~28~
Saymom~~BRA~PE~~1997-12-22~~~56~57~99~
Danielzinho~Daniel Sampaio Simões~BRA~VOL~~1996-1-11~173~~55~55~10~
Estêvão~Estêvão Barreto de Oliveira~BRA~MEI~MC~2002-2-3~176~E~55~55~26~
Henri~Henri Marinho dos Santos~BRA~ZAG~~2002-2-19~191~~55~56~44~
Cândido~~BRA~GOL~~1999-10-20~~~55~55~~
Patrick de Lucca~Patrick de Lucca Chaves de Oliveira~BRA~VOL~~2000-3-2~180~D~55~56~45~
Fábio Henrique~~BRA~GOL~~2001-6-14~~~54~55~23~
Hereda~Diogo Hereda da Silva~BRA~LD~~1998-9-20~178~D~54~55~32~
João Neto~João Batista da Cruz Santos Neto~BRA~ATA~~2003-7-10~181~E~54~56~9~2027
Vinícius Nunes~~BRA~ATA~~2003-4-8~~~54~57~20~
Léo Campos~~BRA~LD~~2000-8-7~~~54~54~77~
Anderson Dias~~BRA~MC~~1999-9-26~~~54~55~~
Geovane~Geovane da Silva de Souza~BRA~MC~VOL~1999-3-2~170~E~53~53~18~2027
Ygor Catatau~Ygor de Oliveira Ferreira~BRA~PD~MEI~1995-7-1~183~~53~54~95~2027
Lyncon~Lyncon Correa Gonçalves~BRA~ZAG~~2005-5-7~186~D~51~58~33~2027`);
T('CRI', 62, 'Umberto Louzer', `
César Martins~César Henrique Martins~BRA~ZAG~~1992-12-28~190~D~68~68~37~
Jhonata Robert~Jhonata Robert Alves da Silva~BRA~PD~PE,MEI~1999-10-26~179~D~63~64~10~
Diego Gonçalves~~BRA~PE~~1994-9-22~183~D~63~64~77~
Fellipe Mateus~Fellipe Mateus de Sena Araújo~BRA~MEI~~1991-2-12~178~~62~62~7~
Jean Irmer~Jean Carlos de Souza Irmer~BRA~VOL~~1994-9-26~183~D~62~62~41~
Rodrigo~Rodrigo Fagundes de Freitas~BRA~ZAG~~1987-3-10~187~~61~62~3~
Luciano Castán~Luciano Castán da Silva~BRA~ZAG~~1989-9-13~187~~61~62~4~
Ronald~Ronald dos Santos Lopes~BRA~VOL~~1997-6-18~171~D~61~62~14~2027
Marcelo Hermes~~BRA~LE~~1995-2-1~177~E~61~61~22~
Cauê~Cauê Vinícius dos Santos~BRA~ATA~~2002-11-16~184~D~61~61~88~
Romarinho~José Romário Silva de Souza~BRA~PD~PE~1994-3-1~168~D~61~62~11~
Bruno Alves~Bruno Fabiano Alves~BRA~ZAG~~1991-4-16~185~~60~61~34~
Eduardo~Eduardo Jacinto de Biasi~BRA~VOL~~1997-1-9~178~D~60~61~5~
Nicolas~Nicolas Godinho Johann~BRA~PD~~1989-10-4~180~~60~61~9~
Thales~~BRA~PE~~1997-12-16~~~60~61~19~
Alisson~Alisson Machado dos Santos~BRA~GOL~~1995-6-8~188~~59~60~1~
Yuri Tanque~Yuri Jonathan Vitor Coelho~BRA~ATA~PD~1998-6-12~185~D~59~60~33~
Marcinho~{{nowrap|Márcio Almeida de Oliveira}}~BRA~LD~~1996-5-16~178~~58~58~6~
Octávio Henrique~~BRA~ZAG~~2003-4-26~~~57~60~30~
Rômulo Júnior~Rômulo Helberte Pereira Júnior~BRA~ZAG~~2004-1-31~183~D~57~64~47~2027
Airton~Airton Moraes Michellon~BRA~GOL~~1994-5-29~188~~56~56~32~
Thiaguinho~~BRA~MC~~2002-5-26~~~56~56~50~
Pedro Santos~~BRA~GOL~~2002-6-6~~~56~57~70~
Gui Lobo~~BRA~VOL~~2004-3-19~~~56~59~8~
Waguininho~Wagner da Silva Souza~BRA~ATA~~1990-1-30~178~~56~57~13~
João Carlos~João Carlos Barros Lopes~BRA~ATA~~2001-6-21~168~~56~56~21~
Rómulo Otero~Rómulo Otero Vásquez~VEN~MEI~~1992-11-9~166~~56~56~91~2027
Willean Lepo~Willean Bernardo Willemen~BRA~LD~VOL~1997-1-16~182~~55~56~97~2027
Ruan Carvalho~~BRA~ZAG~~2003-4-21~~~55~58~43~
Hiago Alves~~BRA~ZAG~~2004-2-11~~~54~57~31~`);
T('CUI', 62, 'Eduardo Barros', `
João Basso~João Othavio Basso~BRA~ZAG~~1997-1-13~187~D~68~69~13~
Marcelo Carné~Marcelo Henrique Passos Carné~BRA~GOL~~1990-2-6~189~D~68~69~31~
Pedro Henrique~Pedro Henrique Alves de Almeida~BRA~ATA~~1996-11-8~188~E~67~67~96~
Pepê~João Pedro Vilardi Pinto~BRA~MC~MEI~1998-1-6~183~D~66~68~8~2027
Ramon~~BRA~PE~~1997-12-18~~~62~63~7~2027
Fábio Gomes~Fábio Roberto Gomes Netto~BRA~ATA~~1997-5-25~192~D~61~62~90~
Eliel~Eliel Chrystian Pereira Silva~BRA~PE~~2003-1-26~175~~61~66~11~
Gustavo Busatto~~BRA~GOL~~1990-10-23~190~~60~60~12~
Raul~Raul Lô Gonçalves~BRA~MC~~1996-7-11~180~~60~61~30~2027
Raylan~Raylan Reis Ferreira~BRA~LD~~2000-3-10~185~~60~61~37~
Marcos Júnior~Marcos Júnior Lima dos Santos~BRA~MEI~PE~1993-1-19~167~~59~59~23~
Tarcísio~~BRA~LE~~1997-11-27~~~59~59~59~
Kauan Cristtyan~~BRA~PE~~1997-12-8~~~59~60~41~
Vitor Mendes~Vitor Mendes Alves~BRA~ZAG~~1999-2-13~186~~58~58~4~
Calebe~~BRA~VOL~~2003-3-7~~~58~61~5~
Rodrigo Rodrigues~Rodrigo Antônio Rodrigues~BRA~ATA~~2000-4-21~174~~58~58~27~2027
Jean Dias~Jean Dias da Costa~BRA~PE~~1990-10-22~170~~58~59~77~
João Carlos~João Carlos Heidemann~BRA~GOL~~1988-4-6~190~~57~58~1~
Igor Inocêncio~Igor Inocêncio de Oliveira~BRA~LD~~1998-4-20~181~~57~57~2~
Eric Melo~Eric Almeida de Melo~BRA~LE~~2000-8-7~180~E~57~58~14~
Lorenzo~~BRA~ZAG~~2003-4-7~~~57~60~36~
Vinícius Peixoto~~BRA~ATA~~2002-5-12~~~57~58~29~
Luiz Otávio~Luiz Otávio Alves Marcolino~BRA~VOL~~1997-3-18~174~~56~56~97~
Wesley Dias~Wesley Dias Claudino~BRA~VOL~~1995-6-22~181~D~55~55~70~
Luis Soares~~BRA~ZAG~~2004-3-1~~~53~57~91~
Weverson~~BRA~VOL~~2004-2-15~~~52~56~53~
David Miguel~David Miguel de Souza Arcanjo~BRA~MEI~~2007-3-11~181~~49~57~20~`);
T('AFE', 54, 'Rogério Corrêa', `
Felipe Rodrigues~Felipe Rodrigues dos Santos~BRA~LD~~1995-10-31~183~D~60~62~22~
Pedro Vitor~Pedro Vitor Ferreira da Silva~BRA~PE~MEI~1998-3-20~177~E~57~58~~
Guilherme Ferreira~~BRA~ZAG~~1999-12-2~194~D~55~56~4~2027
Ricardinho~Ricardo Ribeiro de Lima~BRA~VOL~~1989-3-27~174~~54~54~5~
Fábio Rampi~Fábio José Rampi~BRA~GOL~~1989-1-23~184~~53~54~12~
Erik~~BRA~ZAG~~2002-5-27~~~52~53~3~
Rhuan~Rhuan Ferreira Ramos~BRA~LE~~2000-10-18~177~~52~53~6~
David Souza~~BRA~MC~~2000-7-20~~~52~52~20~
Denilson~~BRA~PD~~1999-9-5~~~52~53~28~
Eduardo Oliveira~~BRA~LD~~1999-9-12~~~52~53~29~
Raoni~~BRA~MC~~2000-7-21~~~52~52~30~
Alencar~Rodrigo Souza Santos~BRA~VOL~~2002-8-7~178~~51~51~8~
Albano~Albano Sehn Neto~BRA~MEI~~1997-6-9~178~~51~51~10~
Vitor Barreto~Vitor Prado Barreto~BRA~ATA~~2000-4-1~182~~51~51~11~
Gustavo Medina~Gustavo dos Santos Silva Medina~BRA~ZAG~~2001-7-9~184~~51~52~13~
Thiago Montelo~~BRA~ATA~~2001-6-18~~~51~52~19~
Vinicius Kauê~Vinicius Kauê Ribeiro Ferreira~BRA~LE~~2003-3-1~~~51~55~26~
Zé Vitor~José Vitor Geminiano Cavalieri~BRA~ZAG~~2002-6-10~192~~51~51~40~
Alan Stence~Alan Matheus Stence~BRA~MEI~~2002-7-3~184~~51~51~21~
Pedro Estevam~~BRA~ATA~~2002-5-27~~~51~51~33~
Denis Júnior~Denis de Oliveira Aguiar Júnior~BRA~GOL~~1998-8-10~189~D~50~50~31~
Jhonatan Garcia~Jhonatan Garcia da Silva~BRA~MEI~~2004-2-14~177~~50~55~14~
Igor Henrique~Igor Henrique Martins Machado~BRA~VOL~~1991-12-20~183~~50~50~27~
Douglas Skilo~~BRA~ATA~~2003-4-27~~~50~53~36~
Gadu~~BRA~ZAG~~2002-5-14~~~50~51~39~
Lucas Rodrigues~~BRA~ZAG~~2004-3-2~~~49~53~2~
Fábio Soares~Fábio Soares dos Santos~BRA~PE~ATA~2004-12-3~178~D~49~53~7~
Juninho~Eduardo José Barbosa da Silva Júnior~BRA~MEI~~1995-9-3~175~~49~49~77~
Maranhão~Guilherme da Silva Barbosa~BRA~ATA~~1996-4-1~183~~49~49~99~2027
Igor~~BRA~GOL~~2004-2-10~~~47~51~24~`);
T('GOI', 62, 'Mozart', `
Rodrigo Soares~Rodrigo Alves Soares~BRA~LD~~1992-12-26~176~D~70~72~2~
Lucas Ribeiro~Lucas Ribeiro dos Santos~BRA~ZAG~~1999-1-19~190~D~64~64~14~
Djalma Silva~Djalma Antônio da Silva Filho~BRA~LE~~1994-9-19~180~E~63~63~54~
Thiago Rodrigues~Thiago Rodrigues de Oliveira Nogueira~BRA~GOL~~1988-10-20~190~~62~63~1~
Felipe Clemente~~BRA~PE~~1998-10-27~~~61~62~11~2027
Anselmo Ramon~Anselmo Ramon Alves Herculano~BRA~ATA~~1988-6-23~182~~60~60~9~
Kadu Sousa~Carlos Eduardo de Sousa Leopoldino~BRA~PE~~2002-3-3~181~~60~61~40~
Luiz Felipe~Luiz Felipe do Nascimento dos Santos~BRA~ZAG~~1993-10-9~187~~59~59~3~
Juninho~Adilson dos Anjos Oliveira~BRA~VOL~~1987-10-23~171~~59~59~8~
Lucas Lima~Lucas Rafael Araújo Lima~BRA~MEI~~1990-7-9~175~E~59~60~10~
Esli García~Esli Samuel García Cordero~VEN~PD~~2000-7-14~165~~59~59~15~
Lourenço~João Paulo Ferreira Lourenço~BRA~MC~~1997-9-7~169~D~59~60~97~
Halerrandrio~~BRA~PE~~1998-11-23~~~59~59~77~
Ramon Menezes~Ramon Menezes Roma~BRA~ZAG~~1995-5-3~186~D~58~59~4~2027
Filipe Machado~Luiz Filipe da Rosa Machado~BRA~MC~~1996-1-20~174~~58~58~5~
Nicolas Vichiatto~Nicolas Vicchiato da Silva~BRA~LE~~1997-2-24~175~E~58~58~6~
Luisão~Luís Fellipe Campos Dória~BRA~ZAG~~2003-9-9~192~D~58~62~25~2027
Marcos Vinícius~Marcos Vinícius da Silva Santos~BRA~LD~~1997-3-26~176~D~58~59~63~
Murilo Câmara~~BRA~ZAG~~2001-6-13~~~58~58~29~
Danilo Cunha~~BRA~LE~~1998-10-1~~~58~59~66~
Ezequiel Ribeiro~~BRA~GOL~~2000-7-19~~~57~58~41~
Tadeu~Tadeu Antônio Ferreira~BRA~GOL~~1992-2-4~184~~62~62~23~
Jean Carlos~Jean Carlos Alves Ferreira~BRA~MEI~~2005-5-8~175~~56~64~21~
Wellington Rato~Wellington Soares da Silva~BRA~MEI~~1992-6-28~172~~56~56~27~2027
Gegê~Geirton Marques Aires~BRA~MEI~~1994-1-28~175~~56~56~28~
Pedrinho~Pedro Junqueira de Oliveira~BRA~ATA~~2004-3-23~175~~55~59~17~
Baldória~~BRA~VOL~~2003-3-13~~~55~58~55~
Cadu~Carlos Eduardo Amaral Pereira de Castro~BRA~ATA~~2004-5-24~179~D~55~59~18~2027
Lucas Rodrigues~Lucas Rodrigues Moreira Costa~BRA~VOL~~2007-10-29~180~~50~59~35~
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
Alexandro Bernabei~Alexandro Ezequiel Bernabei~ARG~LE~~2000-9-24~169~E~75~76~26~2028
Sergio Rochet~Sergio Ramón Rochet Álvarez~URU~GOL~~1993-3-23~189~D~74~75~1~
Alan Patrick~Alan Patrick Lourenço~BRA~MEI~MC~1991-5-13~177~D~74~75~10~2027
Johan Carbonero~Johan Stiven Carbonero Balanta~COL~PE~~1999-7-20~170~D~73~74~7~2029
Bruno Gomes~Bruno Gomes da Silva Clevelário~BRA~LD~VOL~2001-4-4~175~D~73~74~15~2027
Kayky~Kayky da Silva Chagas~BRA~PD~PE~2003-6-11~175~E~72~75~11~2027
Niclas Eliasson~Per Niclas Eliasson Santana~SUE~PD~PE~1995-12-7~178~E~72~73~17~2027
Vitinho~Vitor Hugo Naum dos Santos~BRA~PE~~1999-4-1~180~D~72~74~28~2030
Guillermo Maripán~Guillermo Alfonso Maripán Loayza~CHI~ZAG~~1994-5-6~193~D~71~72~3~
Anthoni~Anthoni Spier Souza~BRA~GOL~~2002-1-23~193~D~71~72~12~2029
Matheus Cunha~Matheus Cunha Queiroz~BRA~GOL~~2001-5-24~193~D~71~72~23~2027
Victor Gabriel~Victor Gabriel da Conceição Ribeiro~BRA~ZAG~~2004-4-28~185~E~71~74~41~2029
Rodrigo Villagra~Rodrigo Román Villagra~ARG~VOL~MC~2001-2-14~178~D~70~71~5~
Matheus Bahia~Matheus Bahia Santos~BRA~LE~~1999-8-11~181~E~69~71~6~2027
Alerrandro~Alerrandro Barra Mansa Realino de Souza~BRA~ATA~~2000-1-12~176~D~69~70~9~2027
Ronaldo~Ronaldo da Silva Souza~BRA~VOL~~1996-10-23~179~D~69~70~16~
Thiago Maia~Thiago Maia Alencar~BRA~VOL~MC~1997-3-23~180~E~69~70~29~
Antonio Sanabria~Arnaldo Antonio Sanabria Ayala~PAR~ATA~PE~1996-3-4~182~D~68~69~19~
Braian Aguirre~Braian Nahuel Aguirre~ARG~LD~~2000-7-28~175~D~68~69~35~2028
Calebe~Calebe Gonçalves Ferreira da Silva~BRA~MEI~~2000-4-30~172~E~66~67~30~2027
Félix Torres~Félix Eduardo Torres Caicedo~EQU~ZAG~~1997-1-11~187~D~64~65~4~2027
Bruno Henrique~Bruno Henrique Corsini~BRA~MC~~1989-10-21~180~D~64~66~8~
Juninho~José Carlos Ferreira Júnior~BRA~ZAG~~1995-2-1~187~E~64~64~18~2027
Paulinho~Paulo Lucas Santos Paula~BRA~MC~VOL~1997-1-8~173~D~64~64~27~2027
Gabriel Mercado~Gabriel Iván Mercado~ARG~ZAG~~1987-3-18~181~D~58~60~25~`);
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
Gabriel Souza~~BRA~LD~~2002-12-25~182~D~49~50~2~2027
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
Caíque~Caíque Calito Fernandes Costa~BRA~ATA~~2000-7-3~189~~45~46~99~2027
Bruno Cheron~~BRA~VOL~~2004-2-11~~~44~48~20~
Gabriel Santos~~BRA~ZAG~~2005-1-7~~~44~48~3~
Wendel Lomar~~BRA~ZAG~~2005-2-27~~~44~49~4~2027
Iago Santana~~BRA~ATA~~2004-2-10~~~44~48~17~
Raí Natalino~~BRA~ATA~~2005-2-27~~~43~48~29~`);
T('NAU', 57, 'Bruno Pivetti', `
Vinícius~Vinícius Santos Silva~BRA~PE~~1993-8-3~180~D~69~70~7~
Muriel~Muriel Gustavo Becker~BRA~GOL~~1987-2-14~190~E~66~66~1~
Auremir~Auremir Evangelista dos Santos~BRA~LD~VOL~1991-9-10~174~D~63~65~5~
Jean Carlos~Jean Carlos Vicente~BRA~MEI~MC~1992-2-15~178~E~63~64~10~
Ryan Carlos~Ryan Carlos Santos de Sousa~BRA~LE~~2002-5-14~172~E~58~59~6~
Arnaldo~Arnaldo Manoel de Almeida~BRA~LD~~1992-4-15~173~~57~58~2~
Victor Andrade~Victor Andrade Santos~BRA~PE~PD~1995-9-30~171~D~56~57~11~
Paulo Sérgio~Paulo Sérgio Luiz de Souza~BRA~ATA~~1989-6-11~181~~55~55~9~
Luiz Claudio~~BRA~PD~~1999-9-7~~~55~56~16~
Igor Fernandes~Igor Fernandes da Silva Araújo~BRA~LE~~1992-6-6~183~~55~56~23~
Índio~~BRA~LD~~1999-9-20~~~55~55~13~
Felipe Redaelli~~BRA~MEI~~1998-10-4~~~55~56~21~
Léo Oliveira~~BRA~MC~~2000-8-27~~~54~55~15~
Patricio Núñez~~ARG~MC~~2001-7-4~~~54~54~22~
Benjamín Borasi~Benjamín Manuel Borasi~ARG~ATA~~1997-11-11~170~~54~54~24~2027
Júnior Todinho~Geremias Ribeiro Junior~BRA~ATA~~1993-12-13~182~~54~54~29~
Gustavo Henrique~~BRA~LD~~1999-9-12~~~54~54~46~2027
Reginaldo~Reginaldo Lopes de Jesus~BRA~LD~~1993-2-22~174~D~54~55~93~
Wenderson~Wenderson da Silva Costa Ferreira~BRA~VOL~~1998-6-7~177~~53~53~8~
Mateus Silva~Mateus Ferreira da Silva~BRA~ZAG~~1995-7-3~192~~53~53~25~
Gastón Guruceaga~Gastón Guruceaga Fagúndez~URU~GOL~~1995-3-15~194~E~53~53~55~
Léo Honorio~~BRA~GOL~~2000-8-19~~~53~54~~
Derek~Derek Freitas Ribeiro~BRA~PD~~1997-12-2~185~~53~54~72~2027
Wanderson~Wanderson Camelo Viana~BRA~ZAG~~1994-10-24~187~~52~52~34~
Luiz Paulo~~BRA~ZAG~~2002-5-19~~~52~52~60~
Betão~~BRA~ZAG~~2004-3-26~~~51~55~3~
Matheus Ribeiro~Matheus Antunes Ribeiro~BRA~LD~~1993-10-23~178~~51~51~14~
Luiz Felipe~~BRA~VOL~~2005-1-23~~~48~53~27~
Kauã Maranhão~~BRA~ATA~~2005-2-24~~~48~53~19~
Samuel~~BRA~VOL~~2004-3-2~~~48~52~41~`);
T('OPE', 57, 'Luizinho Lopes', `
Gabriel Boschilia~~BRA~MEI~MC~1996-3-5~172~E~68~68~10~
William Klaus~~BRA~ZAG~~1994-1-11~187~D~63~63~4~
Vinícius Mingotti~Vinicius Alessandro Mingotti~BRA~ATA~~2000-1-7~184~D~60~61~9~
Aylon~Aylon Darwin Tavella~BRA~ATA~PE~1992-4-7~180~D~57~57~11~
Vagner~Vagner da Silva~BRA~GOL~~1986-6-6~185~D~57~58~33~
Índio~~BRA~MC~~1999-9-19~~~56~57~5~
Edwin Torres~~COL~PD~~1997-11-29~183~D~56~57~29~
Renan Gustavo~~BRA~LE~~1997-12-24~~~56~57~34~
Dudu Mosconi~~BRA~MEI~~1998-11-19~~~56~57~28~
Elias Curzel~Elias Martello Curzel~BRA~GOL~~1995-7-12~186~~55~55~1~
Mikael Doka~Antonio Mikael Rodrigues Brito~BRA~LD~PD~2000-1-24~170~D~55~55~2~2027
Moraes Júnior~Onitlasi Júnior de Moraes Rodrigues~BRA~LE~~1997-10-3~170~~55~55~6~2027
Talles~~BRA~GOL~~1998-10-3~~~55~56~12~
Matheus Trindade~Matheus Trindade Gonçalves~BRA~MC~~1996-3-6~181~~55~55~39~
Ángel Torres~Ángel Yesid Torres Quiñones~BRA~PD~PE~2000-4-6~182~E~55~56~7~2027
Juan Zuluaga~Juan Pablo Zuluaga Estrada~COL~VOL~LD~1993-6-15~176~~54~54~8~
José Cuenú~~COL~ZAG~~1995-2-17~192~D~54~55~22~
João Gabriel~~BRA~ZAG~~2001-6-18~~~54~54~23~
Charles Raphael~Charles Raphael de Almeida~BRA~VOL~ZAG~1995-4-10~184~~54~55~32~
Maxwell~Emaxwell Souza de Lima~BRA~PE~~1995-2-11~178~~54~55~77~
Pablo~Pablo Felipe Teixeira~BRA~ATA~PD~1992-6-23~185~D~54~54~92~
Gabriel Feliciano~~BRA~ZAG~~2002-5-27~~~53~54~27~
Maguinho~Magno José da Silva~BRA~LD~~1993-1-6~169~~52~52~26~
Vinícius Diniz~~BRA~VOL~~2003-3-9~~~52~55~20~
Pedro Vilhena~Pedro Veronez Vilhena~BRA~MEI~~2002-2-18~174~~52~52~30~
Joseph~~BRA~LD~~2001-7-4~~~52~53~43~
Caio Dantas~Caio Henrique da Silva Dantas~BRA~ATA~~1993-2-19~177~~52~52~99~
Neto Paraíba~~BRA~VOL~~2004-2-9~~~48~52~88~`);
T('REM', 65, 'Eduardo Baptista', `
Antonio Galeano~Antonio Javier Galeano Ferreira~PAR~PD~ATA~2000-3-22~170~D~70~71~21~
Leonel Picco~Leonel Marcelo Picco~ARG~VOL~MC~1998-10-22~192~D~69~70~14~2028
Gabriel Taliari~Gabriel Pereira Taliari~BRA~ATA~~1997-4-13~176~D~67~68~19~2028
Zé Welison~José Welison da Silva~BRA~VOL~~1995-3-11~177~D~66~66~28~
Ivan~Ivan Quaresma da Silva~BRA~GOL~~1997-2-7~196~D~66~67~97~
Yago Pikachu~Glaybson Yago Souza Lisboa~BRA~PD~PE,LD~1992-6-5~169~D~66~68~22~
João Lucas~João Lucas de Almeida Carvalho~BRA~LD~~1998-3-9~181~D~65~65~2~2027
Alan Empereur~Alan Pereira Empereur~BRA~ZAG~~1994-3-10~186~E~65~66~~
Alexandre~~BRA~GOL~~1998-10-23~~~62~63~1~
Jajá~Jandir Breno Souza Silva~BRA~PE~PD~1998-11-12~175~D~62~62~7~2028
Marlon~Marlon Matheus Lopes do Nascimento~BRA~LE~~1994-2-13~177~~61~62~6~
David Braga~David Francisco Trindade Braga~BRA~VOL~~2001-12-11~186~E~61~61~26~2027
Marcelinho~Marcelo Rodrigues Souza~BRA~LD~~1998-7-20~174~D~60~61~79~
Mayk~Mayksilvan da Silva Ferreira~BRA~LE~~1999-8-31~172~E~59~59~77~2027
Ítalo Carvalho~Ítalo de Carvalho Rocha Lima~BRA~PE~~1996-11-7~183~~59~60~~
Matheus Felipe~Matheus Felipe Santos Nascimento~BRA~ZAG~~1998-11-9~186~~58~58~4~
João Victor~~BRA~GOL~~2003-4-2~~~58~61~30~
Tico~Paulo Sérgio da Costa Evangelista Júnior~BRA~PD~PE~2006-9-21~163~E~54~64~61~`);
T('SBE', 56, 'Cauan de Almeida', `
Jemerson~Jemerson de Jesus Nascimento~BRA~ZAG~~1992-8-24~184~D~72~73~35~
Léo Jabá~Leonardo Rodrigues Lima~BRA~PD~ATA~1998-8-2~178~D~67~67~98~
Lucas Fernandes~Lucas Fernandes da Silva~BRA~MEI~MC~1997-9-20~175~D~65~65~31~
Pará~Anderson Ferreira da Silva~BRA~LE~~1995-8-23~167~~56~57~6~
Hélder Maciel~Hélder Gomes Maciel~BRA~ZAG~~1990-5-24~188~~55~56~3~
Foguinho~Guilherme Seefeldt Krolow~BRA~MC~~1992-6-15~180~~54~55~8~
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
Matheus Salustiano~Matheus Salustiano Pires~BRA~ZAG~~1993-4-19~182~~52~52~5~
Júnior Oliveira~~BRA~GOL~~2002-5-27~~~52~52~12~
Hugo Sanches~Hugo Sanches Nogueira Ribeiro Magalhães~BRA~LD~~1994-7-9~167~~52~53~21~
Marcão~Marcos Antonio Almeida Silva~BRA~VOL~~1991-1-14~185~~52~53~77~
Felipe Rodrigues~~BRA~PD~~2000-7-19~~~52~53~20~
Wellington Manzoli~Wellington Gonzaga de Assis Filho~BRA~ZAG~LE~2001-6-5~194~~51~52~25~
Dudu Miraíma~Eduardo da Silva Albuquerque~BRA~VOL~~2000-6-15~173~~51~51~26~2027
Hyoran~Hyoran Kauê Dalmoro~BRA~MEI~~1993-5-25~175~D~51~52~42~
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
Thiago Ennes~Thiago Ennes Moreira~BRA~LD~~1996-3-5~178~~51~51~2~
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
Fernando Sobral~Fernando Pereira do Nascimento~BRA~MC~~1994-12-17~178~D~69~70~88~
Patrick de Paula~Patrick de Paula Carreiro~BRA~VOL~MC~1999-9-8~180~E~68~69~7~
Claudinho~Claudio Coelho Salvático~BRA~LD~~2000-9-24~180~D~66~66~27~2027
Denis~Denis César de Matos~BRA~GOL~~1987-4-14~188~E~65~65~12~
Diego Hernández~Diego Manuel Hernández González~URU~PE~MEI~2000-6-22~175~E~65~66~20~
Biel~Luiz Gabriel de Oliveira Fonseca~BRA~MEI~~2002-3-19~182~~64~65~6~2027
Marcelo Benevenuto~Marcelo da Conceição Benevenuto Malaquias~BRA~ZAG~~1996-1-7~180~D~62~62~5~
Habraão~Habraão Lincon do Nascimento Saraiva~BRA~ZAG~~2001-6-26~184~D~62~62~28~2027
Neto Pessoa~Altemir Cordeiro Pessôa Neto~BRA~ATA~~1994-5-16~178~E~61~61~19~
Willian Oliveira~Willian Osmar de Oliveira Silva~BRA~VOL~~1993-5-16~184~D~61~62~29~
Chrystian Barletta~Chrystian Amaral Barletta de Almeida~BRA~PD~PE~2001-7-5~178~E~61~62~30~2028
Edson Lucas~~BRA~LE~~1997-12-22~~~61~62~96~2027
Brenno~Brenno Oliveira Fraga Costa~BRA~GOL~~1999-4-1~188~D~60~61~21~
Thiago Couto~Thiago Couto Wenceslau~BRA~GOL~~1999-3-26~188~D~60~61~26~
Kayky Almeida~Kayky Henrique Almeida Brandão~BRA~ZAG~~2005-5-1~185~E~60~64~33~2027
Raí Lopes~~BRA~LE~~1998-10-2~~~60~61~76~
Marcelo Ajul~~BRA~ZAG~~2002-8-26~187~D~59~59~3~2027
Fábio Matheus~~BRA~MC~~1999-9-20~~~59~60~47~
Augusto Pucci~~BRA~LD~~1999-9-1~~~59~60~68~
Juan Alano~Juan Matheus Alano Nascimento~BRA~PD~~1996-9-2~172~~59~59~8~
Felipinho~André Felipe Almeida Santos~BRA~LE~~1997-1-13~177~E~59~60~60~
Marlon Douglas~Marlon Douglas de Sales Silva~BRA~PE~~1997-9-15~176~D~57~58~31~
Murilo Rhikman~Murilo Rhikman Alves Pimentel~BRA~VOL~MC~2006-3-13~184~D~56~64~15~2027
Patrick~~BRA~ZAG~~2005-2-27~187~D~55~63~63~2027
Rafinha~Rafael Lima da Silva~BRA~ZAG~LE~2006-4-17~180~E~54~63~66~
Kervin Andrade~Kervin Mario Andrade Navarro~VEN~MEI~ATA~2005-4-13~183~D~53~58~80~2027
Adriel~Adriel Gomes do Nascimento~BRA~VOL~~2006-7-12~~D~51~58~54~2027`);
T('ABC', 49, 'Rodrigo Santana', `
Thallyson~Thallyson Augusto Tavares Dias~BRA~LE~~1991-12-1~175~E~63~64~~
Rikelmi~Rikelmi Valentim dos Santos~BRA~PD~ATA~2001-8-14~163~D~55~55~~
Darlan~~BRA~LE~~1997-12-22~~~48~49~~
Dudu Mandai~~BRA~LD~~1999-9-14~~~47~47~~
Régis Potiguar~~BRA~MEI~~1998-11-16~~~47~48~~
Ramires~~BRA~MC~~1999-9-9~~~47~47~~2027
Wallyson~Wallyson Ricardo Maciel Monteiro~BRA~PE~~1988-10-17~179~~47~48~~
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
João Lopes~João Vitor Lopes da Silva~BRA~GOL~~1996-1-16~188~D~54~54~~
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
Renan~Renan dos Santos~BRA~GOL~~1989-5-18~190~~47~48~~
Marcondes~Marcondes de Jesus Santos Junior~BRA~ZAG~~1993-3-3~184~~46~46~~
Tonhão~~BRA~VOL~~2004-2-13~~~44~47~~`);
T('AME', 59, 'Roger', `
Matías Segovia~Matías Emanuel Segovia Torales~PAR~PD~~2003-1-4~165~E~69~70~77~2027
Manoel~Manoel Messias Silva Carvalho~BRA~ZAG~~1990-2-26~181~D~65~67~26~
Willian Bigode~Willian Gomes de Siqueira~BRA~ATA~PD~1986-11-19~170~D~64~66~9~
Bruno Brígido~Bruno Brígido de Oliveira~BRA~GOL~~1991-3-9~188~D~60~60~91~
Rafa Barcelos~~BRA~LE~~1997-12-24~~~59~60~4~
Gustavo Barreto~~BRA~VOL~~1995-12-10~181~D~59~59~88~
Val Soares~~BRA~VOL~~1997-3-12~178~D~58~59~97~
Emerson Santos~Emerson Raymundo Santos~BRA~ZAG~~1995-4-5~184~~57~58~2~
Guilherme Parede~Guilherme Parede Pinheiro~BRA~PE~PD~1995-9-19~176~~57~57~7~
Heitor~~BRA~LE~~1997-11-1~~~57~58~13~
Eduardo Person~Eduardo Luiz Person~BRA~MEI~~1997-1-24~174~~57~58~21~
Fábio~~BRA~LE~~1997-12-14~~~57~58~31~
Fernando Elizari~Fernando Gastón Elizari~ARG~MC~~1991-4-5~173~~56~57~5~
Felipe Amaral~Felipe Amaral Casarin Damasceno~BRA~VOL~~2003-7-8~174~~56~59~8~
Gustavo~Luiz Gustavo de Almeida Pinto~BRA~GOL~~1993-3-10~187~D~55~56~1~
Luca Sosa~Luca Alexander Sosa~ARG~ZAG~~1994-6-11~186~E~55~55~3~
Gonzalo Mastriani~Gonzalo Mathías Mastriani Borges~URU~ATA~PD~1993-4-28~180~E~55~56~17~2027
William~~BRA~GOL~~2001-6-28~~~55~55~19~
Alê~Alexandre Egea~BRA~VOL~~1990-6-6~184~~55~55~16~
Tobias Ostchega~~ARG~LE~~1998-8-26~176~E~55~56~25~
Alex Silva~Alex da Silva~BRA~LD~~1994-5-15~184~~54~54~15~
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
Paulinho~~BRA~LE~~1995-1-3~178~E~62~63~~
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
Daniel Penha~Daniel dos Santos Penha~BRA~MEI~~1998-10-17~170~E~61~62~14~2027
Rildo~Rildo Gonçalves de Amorim Filho~BRA~MEI~PD~2000-1-21~178~D~61~61~37~2027
Allyson~Allyson Aires dos Santos~BRA~ZAG~~1990-10-23~185~D~59~61~3~
Felipe Vizeu~Felipe dos Reis Pereira Vizeu do Carmo~BRA~ATA~~1997-3-12~184~D~59~61~11~
Mateus Quaresma~Mateus Quaresma Correia~BRA~LE~~1996-8-22~181~E~59~60~66~
Igor Bohn~Igor José Bohn~BRA~GOL~~1996-5-2~193~~58~59~1~
Pedro Cuiabá~~BRA~MEI~~1997-12-12~~~57~58~27~
Juan Rocha~~BRA~PD~~1999-9-12~~~56~57~17~2027
Douglas Teixeira~Douglas da Silva Teixeira~BRA~LE~~2001-3-29~181~~56~56~36~2027
Jefferson Maciel~~BRA~LD~~1999-9-10~~~56~57~38~
Jean Lucas~Jean Lucas Figueiredo~BRA~MEI~~1995-3-21~174~~56~57~10~
Wallison~Wallison Nunes Silva~BRA~LD~~2001-6-24~177~~55~55~2~
Romildo Del Piage~Romildo Del Piage de Souza~BRA~MC~~2000-4-12~181~D~55~56~5~
Luiz Henrique~Luiz Henrique Araújo Silva~BRA~VOL~~1999-3-18~172~~55~55~8~
Guilherme Aquino~~BRA~LD~~2000-7-22~~~55~56~15~2027
João Vitor~João Vitor Cardoso de Souza~BRA~LD~~2002-7-25~174~~55~56~22~2027
Léo Chú~Leonardo Alves Chú Franco~BRA~PE~PD~2000-4-6~178~E~54~54~7~2027
Léo Gamalho~Leonardo Gamalho de Souza~BRA~ATA~~1986-1-30~188~D~54~54~9~
Zé Ricardo~José Ricardo Barbosa Ribeiro Drumond~BRA~VOL~~1996-3-9~176~~54~55~77~
Gabriel Cipriano~~BRA~ATA~~2002-6-7~~~54~55~23~
William~~BRA~LD~~1999-9-28~~~54~55~56~
Otávio Passos~~BRA~GOL~~2003-3-14~~~53~56~21~
Pedrão~Pedro Henrique Franklim da Silva~BRA~ZAG~~2004-1-6~186~D~53~58~35~
Wenderson~Wenderson Oliveira do Nascimento~BRA~MC~~1999-4-24~174~D~53~54~95~2027
Hyan~Hyan Carvalho Machado Silva~BRA~MC~~2004-3-24~184~D~52~57~18~2027
Kevin~~BRA~ATA~~2003-4-18~~~52~55~90~
Gabriel Simples~Gabriel Pereira Simples~BRA~ZAG~LD~2005-1-18~190~~51~57~4~
Paulo Vitor~Paulo Vitor Monteiro~BRA~VOL~ZAG~2004-8-26~185~D~50~53~25~2027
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
Leandro Nink~Leandro Mathias Silva Bueno~BRA~GOL~~2004-11-14~187~E~49~55~21~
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
Petterson Novaes~Petterson Novaes Reis~BRA~ATA~~2004-1-4~181~D~61~61~11~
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
Leonardo Ataíde~Leonardo Ataíde de Oliveira Siqueira~BRA~VOL~LD~2004-1-19~175~E~45~49~26~2027`);
T('CAX', 50, 'Júnior Rocha', `
Ravanelli~Ravanelli Ferreira dos Santos~BRA~MEI~~1997-8-29~180~D~55~56~20~2027
Vitor Feijão~Vitor Correia da Silva~BRA~PE~~1996-8-1~169~D~51~51~11~
Dentinho~Lucas Baptista Félix~BRA~PD~~1997-5-7~183~~50~50~7~
Windson~~BRA~LE~~1998-11-16~~~50~50~13~
Diego Quirino~Diego de Souza Quirino~BRA~PD~~1993-10-14~179~~50~51~9~
Ianson~Ianson Acosta Soares~BRA~ZAG~~1995-7-15~187~~49~50~3~
Matheus Anjos~Matheus Aleksander dos Anjos~BRA~VOL~~1998-12-21~181~~49~49~10~2027
Maurício~~BRA~LD~~1999-9-24~~~49~49~14~
João Lucas~~BRA~PD~~1999-9-2~~~49~50~25~2027
Marcelo Dal Soler~~BRA~GOL~~2002-5-10~~~48~49~1~
Roberto~Roberto Heuchayer Santos de Araújo~BRA~LE~~1990-12-4~176~~48~49~6~
Marcelo Freitas~Marcelo de Freitas Costa~BRA~VOL~~1994-6-1~183~~48~49~8~2027
Matheus Nunes~Matheus Nunes da Silva~BRA~MC~~2003-5-5~181~~48~51~22~
Gaspar~Luis Eduardo Gaspar Coelho~BRA~ATA~~2002-7-31~180~~47~48~16~2027
Felipe Albuquerque~Felipe Albuquerque Felippi~BRA~LD~~1999-9-27~174~~47~47~17~
Salatiel~Salatiel de Oliveira Gabriel Júnior~BRA~ATA~~1992-9-20~187~~47~47~18~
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
Mateus Claus~Mateus Eduardo Claus~BRA~GOL~~1994-8-3~194~~51~52~~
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
Kauã Jesus~Kauã Jesus Tenório~BRA~MEI~~2003-9-2~170~~49~52~~2027
Andrey Ventura~Andrey da Silva Ventura~BRA~GOL~~1993-7-17~190~~48~48~~
Igor Pereira~~BRA~VOL~~2003-3-10~~~48~51~~
Isaque~Isaque Elias Brito~BRA~MEI~~1997-4-22~179~~48~48~~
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
Saulo~Saulo Ferreira Silva~BRA~GOL~~1995-4-20~190~~46~46~~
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
Gilberto~Gilberto Oliveira Souza Júnior~BRA~ATA~~1989-6-5~178~D~69~70~9~
Artur~Artur Sérgio Batista de Souza~BRA~LE~~1994-8-5~178~E~63~64~22~
João Vitor~João Vitor de Souza Martins~BRA~MC~MEI~1998-3-31~177~D~62~64~20~2027
Wallace~Wallace Reis da Silva~BRA~ZAG~~1987-12-26~183~D~60~61~4~
André Dhominique~André Dhominique Queiroz Santiago da Silva~BRA~LD~~2003-10-7~178~D~60~61~13~
Heron~Heron Crespo da Silva~BRA~ZAG~~2000-8-17~186~E~58~58~34~
Pablo Dyego~Pablo Dyego da Silva Rosa~BRA~PE~~1994-3-8~174~~57~58~11~
Lucas Marques~Lucas Marques de Oliveira~BRA~MC~VOL~1995-5-24~178~D~56~56~8~
Gabriel Lacerda~Gabriel Santos Cordeiro Lacerda~BRA~ZAG~~1999-8-29~190~D~55~56~15~
João Tavares~~BRA~MEI~~1997-12-7~~~55~56~32~
Kevyn Lucas~Kevyn Lucas Ramos da Costa~BRA~LE~~1997-12-28~178~~55~56~33~
William Pottker~William de Oliveira Pottker~BRA~PE~~1993-2-22~180~~55~56~23~
Geovane Meurer~~BRA~MC~~2002-5-25~174~E~55~56~38~2027
Nino Paraíba~Severino do Ramo Clementino da Silva~BRA~LD~~1986-1-10~168~~54~55~2~
Vitinho Mota~Victor Hugo de Faria Mota~BRA~PD~ATA~2003-7-27~174~E~54~57~7~2027
André Cardoso~~BRA~VOL~~2003-5-17~188~D~54~58~17~2027
Maurício Kozlinski~~BRA~GOL~~1991-6-18~190~~54~55~30~
Juninho~~BRA~MC~~2000-8-18~~~54~54~18~
Raí Nascimento~Raí Nascimento de Oliveira~BRA~PD~~1998-5-18~172~~54~54~~
Caio~~BRA~LE~~1997-11-5~~~54~54~44~
Luan Ribeiro~Luan Fernandes Ribeiro~BRA~GOL~~1997-6-10~190~~53~53~1~
Zanella~~BRA~GOL~~2001-6-17~~~53~53~12~
Fellipinho~~BRA~ATA~~2001-6-17~~~53~53~21~2027
Chumbinho~Willian da Silva Santos~BRA~VOL~~2003-9-22~189~D~53~58~55~
Rafael Monteiro~~BRA~LE~~2004-2-14~173~E~53~59~6~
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
Matheus Nogueira~Matheus Vinícius Matos Nogueira~BRA~GOL~~1997-9-20~191~D~57~58~~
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
Edílson~Edílson José da Silva Júnior~BRA~LD~~1995-4-13~170~~52~52~~
Natan Costa~~BRA~MC~~1999-9-27~~~52~53~~
Igor Torres~Igor Torres da Silva~BRA~PD~PE~2000-3-11~183~~52~53~~
Marcão~~BRA~GOL~~2001-6-14~~~51~52~~
Lucas Mila~Lucas Eduardo Müller~BRA~VOL~~2003-1-28~176~D~51~54~~
Renan Castro~Renan Santos de Castro~BRA~LE~~1995-9-8~175~~51~52~~
Thalyson~~BRA~ATA~~2003-3-13~~~50~53~~
Riquelmy~~BRA~VOL~~2005-1-20~~~45~50~~`);
T('PON', 56, 'Gilson Kleina', `
Lucas Cunha~Lucas de Souza Cunha~BRA~ZAG~~1997-1-23~186~D~69~69~3~2027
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
Sergio Palacios~Sergio Stevan Palacios Zapata~COL~ZAG~~2005-2-14~195~D~50~57~23~2027
Murilo Cavalcante~~BRA~VOL~~2004-2-10~~~49~52~20~
Kevyson~Kevyson Costa e Silva~BRA~LE~~2004-3-29~174~E~49~53~32~2027
Diego Leão~~BRA~ZAG~~2005-1-6~~~48~53~4~
Gustavo Telles~Gustavo Lopes Telles~BRA~VOL~~2005-4-28~178~~47~52~35~`);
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
Léo Rafael~Leonardo Rafael dos Santos~BRA~MC~~2001-4-25~181~D~50~51~10~2027
Allison~~BRA~MC~~1999-9-9~~~50~51~11~
Edu Araújo~~BRA~GOL~~1997-12-23~~~50~51~12~
Lucas Ramos~Lucas de Ramos Silveira~BRA~MEI~~2001-1-3~173~~50~51~16~
Dionísio~Dionísio Pereira de Souza Neto~BRA~MC~MEI~1994-4-17~172~D~50~51~27~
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
Amadou Onana~Amadou Ba Zeund Georges Mvom Onana~BEL~VOL~~2001-8-16~195~D~85~86~24~2029
Boubacar Kamara~Boubacar Bernard Kamara~FRA~VOL~~1999-11-23~184~D~84~86~8~2030
Nicolas Jackson~~SEN~ATA~~2001-6-20~187~D~84~85~11~
João Gomes~João Victor Gomes da Silva~BRA~MC~~2001-2-12~176~D~84~85~35~
Johan Manzambi~Johan Kula Manzambi~SUI~MC~VOL~2005-10-14~182~D~84~88~44~
Ian Maatsen~Ian Ethan Maatsen~HOL~LE~PE~2002-3-10~178~E~83~84~22~2030
Zion Suzuki~~JAP~GOL~~2002-8-21~190~D~82~82~1~
Matteo Ruggeri~~ITA~LE~~2002-7-11~187~E~82~82~13~
John McGinn~~ESC~MC~~1994-10-18~178~E~82~82~7~2028
Matty Cash~Matthew Stuart Cash~POL~LD~~1997-8-7~185~D~81~82~2~2029
Emiliano Buendía~Emiliano Buendía Stati~ARG~PE~MEI~1996-12-25~172~D~81~81~10~2027
Pau Torres~Pau Francisco Torres~ESP~ZAG~~1997-1-16~191~E~81~82~14~2028
Alejandro Garnacho~Alejandro Garnacho Ferreyra~ARG~PE~~2004-7-1~180~D~81~86~17~2027
Taylor Harwood-Bellis~Taylor Jay Harwood-Bellis~ING~ZAG~~2002-1-30~188~D~80~81~4~
Tammy Abraham~Kevin Oghenetega Tamaraebi Bakumo-Abraham~ING~ATA~~1997-10-2~194~D~80~81~18~
Leon Goretzka~Leon Christoph Goretzka~ALE~MC~~1995-2-6~189~D~80~81~27~
Aaron Wan-Bissaka~~RDC~LD~~1997-11-26~183~D~79~80~29~2027
Lamare Bogarde~Lamare Trenton Chansey Bogarde~HOL~VOL~LD~2004-1-5~183~D~79~83~26~2028
Ibrahim Mbaye~~SEN~PD~ATA~2008-1-24~185~D~77~88~19~
Victor Lindelöf~Victor Jörgen Nilsson Lindelöf~SUE~ZAG~~1994-7-17~187~D~76~77~3~2027
Ross Barkley~~ING~MC~VOL~1993-12-5~189~D~76~76~6~2027
Marco Bizot~Marco Remon Bizot~HOL~GOL~~1991-3-10~193~D~75~75~40~2027
Tyrone Mings~Tyrone Deon Mings~ING~ZAG~~1993-3-13~196~E~74~76~5~2027
Alysson~Alysson Edward Franco da Rocha dos Santos~BRA~PD~~2006-5-5~182~E~74~80~47~2031
Modou Kéba Cissé~~SEN~ZAG~~2005-8-4~191~~72~77~48~
Brian Madjo~Brian Djomeni Madjo~ING~ATA~~2009-1-12~193~D~70~84~39~
George Hemmings~George Lawrence Hemmings~ING~MC~MEI~2007-3-4~~D~63~74~53~
James Wright~James Thomas Wright~ING~GOL~~2004-12-2~188~D~54~56~42~`);
T('BOU', 86, 'Marco Rose', `
Alex Scott~Alex Jay Scott~ING~MC~VOL~2003-8-21~178~D~86~87~8~2028
Đorđe Petrović~~SER~GOL~~1999-10-8~194~D~85~86~1~2030
Eli Junior Kroupi~Eli Junior Éric Anatole Rainha Kroupi~FRA~ATA~PE~2006-6-23~179~D~85~93~22~2030
Evanilson~Francisco Evanilson de Lima Barbosa~BRA~ATA~~1999-10-6~183~D~84~85~9~2029
Rayan~Rayan Vitor Simplício Rocha~BRA~PD~PE~2006-8-3~187~E~84~92~37~2031
Adrien Truffert~Adrien Lilian Gaëtan Truffert~FRA~LE~~2001-11-20~176~E~83~84~3~2030
Tyler Adams~Tyler Shaan Adams~EUA~VOL~~1999-2-14~175~D~82~82~12~2028
António Silva~~POR~ZAG~~2003-10-30~187~D~82~83~14~
Marcus Tavernier~Marcus Joseph Tavernier~ING~MEI~MC,PE~1999-3-22~177~E~82~83~16~2029
Bafodé Diakité~~FRA~ZAG~~2001-1-6~185~D~82~82~18~2030
Justin Kluivert~Justin Dean Kluivert~HOL~MEI~PE~1999-5-5~173~D~82~83~19~2028
James Hill~James Clayton Hill~ING~ZAG~~2002-1-10~184~D~81~82~5~2029
Amine Adli~~MAR~PE~MEI,PD~2000-5-10~174~E~80~80~21~2030
Michele Di Gregorio~~ITA~GOL~~1997-7-27~185~D~79~79~20~2027
Ryan Christie~~ESC~MC~MEI~1995-2-22~178~E~78~78~10~2029
David Brooks~David Robert Brooks~GAL~PD~PE,MEI~1997-7-8~173~E~78~79~7~2029
Lewis Cook~Lewis John Cook~ING~MC~VOL~1997-2-3~175~D~77~78~4~2028
Ben Gannon-Doak~~ESC~PD~MEI~2005-11-11~173~D~77~83~11~
Juanlu Sánchez~Juan Luis Sánchez Velasco~ESP~LD~~2003-8-15~186~D~76~77~24~
Veljko Milosavljević~~SER~ZAG~~2007-6-28~192~D~76~85~44~2030
Alex Tóth~Alex László Tóth~HUN~MC~VOL~2005-10-23~181~D~76~79~27~2031
Julián Araujo~Julián Vicente Araujo Zúñiga~MEX~LD~~2001-8-13~176~D~75~76~2~2029
Álvaro Rodríguez~Álvaro Daniel Rodríguez Muñoz~URU~ATA~PD~2004-7-14~193~E~75~79~30~
Julio Soler~Julio César Soler Barreto~ARG~LE~~2005-2-16~175~E~73~79~6~2029
Daniel Jebbison~Daniel David Jebbison~CAN~ATA~PE~2003-8-13~190~D~73~76~29~
Fraser Forster~Fraser Gerard Forster~ING~GOL~~1988-3-17~201~D~69~69~17~2027
Max Aarons~Maximillian James Aarons~ING~LD~~2000-1-4~178~D~68~69~28~
Adam Smith~Adam James Smith~ING~LD~~1991-4-29~180~D~63~64~15~2027`);
T('BHA', 86, 'Fabian Hürzeler', `
Bart Verbruggen~~HOL~GOL~~2002-8-18~193~D~86~86~1~2028
Yankuba Minteh~~GAM~PD~~2004-7-22~180~E~84~86~11~2029
Ferdi Kadıoğlu~Ferdi Erenay Kadıoğlu~TUR~LE~~1999-10-7~178~D~84~85~24~2028
Yasin Ayari~Yasin Abbas Ayari~SUE~MC~MEI~2003-10-6~172~D~84~86~26~2027
Georginio Rutter~~FRA~ATA~MEI~2002-4-20~182~E~83~83~10~2028
Luka Vušković~~CRO~ZAG~~2007-2-24~193~D~83~91~44~
Diego Gómez~Diego Alexander Gómez Amarilla~PAR~MC~MEI~2003-3-27~183~D~82~85~25~2030
Mats Wieffer~Mats Henrik Berne Wieffer~HOL~LD~VOL~1999-11-16~188~D~82~82~27~2029
Pascal Struijk~Pascal Augustus Struijk~HOL~ZAG~~1999-8-11~190~E~81~81~4~
Kaoru Mitoma~~JAP~PE~~1997-5-20~178~D~81~82~7~2027
Maxim De Cuyper~Maxim Peter M. De Cuyper~BEL~LE~PE~2000-12-22~182~E~81~82~29~2030
Jack Hinshelwood~Jack Luca Hinshelwood~ING~VOL~MC~2005-4-11~181~D~80~86~8~2029
Matt O'Riley~Matthew Sean O'Riley~DIN~MC~MEI~2000-11-21~187~E~80~80~33~
Promise David~Promise Oluwatobi Emmanuel David Akinpelu~CAN~ATA~~2001-7-3~195~D~79~79~12~2027
Chema Andrés~José María Andrés Baixauli~ESP~VOL~~2005-4-25~193~D~79~83~14~
Olivier Boscagli~Olivier Maxime Boscagli~FRA~ZAG~LE~1997-11-18~181~E~79~80~21~2030
Evan Ferguson~Evan Joe Ferguson~IRL~ATA~~2004-10-19~183~D~79~82~28~
Lewis Dunk~Lewis Carl Dunk~ING~ZAG~~1991-11-21~192~D~78~79~5~2027
Charalampos Kostoulas~~GRE~ATA~PE~2007-5-30~185~D~78~88~19~2030
Stefanos Tzimas~~GRE~ATA~~2006-1-6~184~D~77~84~9~2030
Pascal Groß~Pascal Alexander Groß~ALE~MC~VOL~1991-6-15~181~D~76~76~13~
Malick Yalcouyé~Malick Junior Yalcouyé~CMF~MC~~2005-11-18~169~D~76~80~35~2029
Costinha~João Pedro Loureiro da Costa~POR~LD~~2000-3-26~181~D~74~75~20~
Jaouen Hadjam~Jaouen Djimmy Hadjam~AGL~LE~~2003-3-26~184~E~74~76~3~
Ibrahim Osman~~GAN~PE~~2004-11-29~178~D~73~78~15~
Femi Azeez~Oluwafemi Javier Azeez~NIG~PE~~2001-6-5~181~~73~74~39~
Jason Steele~Jason Sean Steele~ING~GOL~~1990-8-18~188~D~70~71~23~2027
Michael Svoboda~~AUT~ZAG~~1998-10-15~195~D~62~63~30~
Tom McGill~Thomas Peter Wayne McGill~CAN~GOL~~2000-3-25~185~D~60~61~38~2027
Zadok Yohanna~Zadok Abu Yohanna~NIG~PD~~2007-6-29~181~E~55~64~36~`);
T('COV', 79, 'Frank Lampard', `
Carl Rushworth~Carl Andrew Rushworth~ING~GOL~~2001-7-2~188~E~81~82~19~
Yann Gboho~Gnantin Yann-Alexandre Gboho~CMF~PE~MEI~2001-1-14~178~D~80~80~34~
Haji Wright~Haji Amir Wright~EUA~ATA~PD~1998-3-27~193~D~79~79~11~2027
Gustavo Hamer~Gustavo Martin Emilio Hamer~HOL~MC~MEI~1997-6-24~170~D~79~80~38~
Loum Tchaouna~~FRA~PD~PE~2003-9-8~180~E~78~80~17~
Matt Grimes~Matthew Jacob Grimes~ING~MC~~1995-7-15~181~E~77~78~6~
Jay Dasilva~Jay Rhys Dasilva~GAL~LE~ZAG~1998-4-22~170~E~76~77~3~2027
Taiwo Awoniyi~Taiwo Micheal Awoniyi~NIG~ATA~~1997-8-12~183~D~76~76~14~
Aurèle Amenda~Aurèle Florian Amenda~SUI~ZAG~~2003-7-31~197~D~76~78~24~
Frank Onyeka~Ogochukwu Franklin Onyeka~NIG~MC~VOL~1998-1-1~183~D~76~76~16~
Ethan Pinnock~Ethan Rupert Pinnock~JAM~ZAG~~1993-5-29~192~E~74~74~2~
Caleb Yirenkyi~Caleb Marfo Yirenkyi~GAN~MC~~2006-1-15~182~D~74~82~8~
Ellis Simms~Ellis Reco Simms~ING~ATA~~2001-1-5~191~D~73~74~9~
Milan van Ewijk~Milan Fabrizio van Ewijk~HOL~LD~VOL~2000-9-8~177~D~72~72~27~
Oliver Dovin~Oliver Lukas Dozae Nnonyelu Dovin~SUE~GOL~~2002-7-11~187~D~69~69~1~2028
Joel Latibeaudiere~Joel Owen Latibeaudiere~JAM~ZAG~LD~2000-1-6~180~D~69~70~22~2027
Dan Bentley~Daniel Ian Bentley~ING~GOL~~1993-7-13~188~~69~70~25~
Kaine Kesler-Hayden~~ING~LD~LE~2002-10-23~178~D~68~68~20~
Tatsuhiro Sakamoto~~JAP~PE~~1996-10-22~170~E~68~69~7~
Bobby Thomas~Bobby Craig Thomas~ING~ZAG~~2001-1-30~193~D~67~68~4~
Josh Eccles~Joshua Elliot Eccles~ING~MEI~~2000-4-6~181~~67~68~28~
Luke Woolfenden~Luke Matthew Woolfenden~ING~ZAG~LD~1998-10-21~193~D~67~68~26~
Jack Rudoni~Jack Edward Rudoni~ING~MC~~2001-6-14~186~~66~67~5~
Ephron Mason-Clark~Ephron Jardell Mason-Clark~JAM~PD~ATA~1999-8-25~178~~65~65~10~
Jake Bidwell~Jake Brian Bidwell~ING~ZAG~~1993-3-21~183~~65~65~21~
Sidiki Cherif~Sidiki Chérif~GUI~ATA~~1998-11-18~188~~65~66~49~
Brandon Thomas-Asante~Solomon Brandon Michael Clarke Thomas-Asante~GAN~ATA~~1998-12-29~180~D~64~65~23~2028
Victor Torp~Victor Torp Overgaard~DIN~MC~VOL~1999-7-30~178~D~64~65~29~
Stephen Mfuni~Stephen-Nevin Mutanda Mfuni~ING~ZAG~LE~2008-2-12~193~E~57~68~12~2027`);
T('EVE', 85, 'David Moyes', `
James Garner~James David Garner~ING~VOL~MC~2001-3-13~182~D~85~86~37~2030
Jordan Pickford~Jordan Lee Pickford~ING~GOL~~1994-3-7~185~E~84~84~1~2029
Jarrad Branthwaite~Jarrad Paul Branthwaite~ING~ZAG~~2002-6-27~195~E~84~85~4~2030
Kiernan Dewsbury-Hall~Kiernan Frank Dewsbury-Hall~ING~MC~MEI~1998-9-6~176~E~84~84~8~2030
Jack Grealish~Jack Peter Grealish~ING~PE~PD~1995-9-10~180~D~83~83~10~2027
Thierno Barry~Thierno Mamadou Barry~FRA~ATA~~2002-10-21~195~D~83~83~11~2029
Brennan Johnson~Brennan Price Johnson~GAL~PD~~2001-5-23~186~D~83~83~22~
Vitalii Mykolenko~Vitaliy Serhiyovych Mykolenko~UCR~LE~~1999-5-29~180~E~82~82~16~2029
Jake O'Brien~Jake Patrick O'Brien~IRL~LD~ZAG~2001-5-15~197~D~80~80~15~2028
Charly Alcaraz~Carlos Jonas Alcaraz Durán~ARG~MC~MEI~2002-11-30~183~D~79~80~24~2027
Merlin Röhl~~ALE~MEI~PD,MC~2002-7-5~191~D~79~79~34~2029
James Tarkowski~James Alan Tarkowski~ING~ZAG~~1992-11-19~185~D~78~80~6~2028
Tyrique George~Tyrique Aaron Delali Yusuff George~ING~PE~~2006-2-4~185~D~78~85~19~
Ainsley Maitland-Niles~Ainsley Cory Maitland-Niles~ING~LD~~1997-8-29~180~D~77~77~2~
Tyler Dibling~Tyler-Jay Robert Dibling~ING~PD~PE~2006-2-17~186~E~77~84~20~2029
Christian Nørgaard~Christian Thers Barsøe Nørgaard~DIN~VOL~~1994-3-10~186~D~76~76~23~
Michael Keane~Michael Vincent Keane~ING~ZAG~~1993-1-11~191~D~74~76~5~2027
Harrison Armstrong~Harrison David Armstrong~ING~MC~~2007-1-19~185~D~73~82~45~2028
Mark Travers~Mark John Travers~IRL~GOL~~1999-5-18~191~D~72~73~12~2029
Hayden Hackney~Hayden Rhys Hackney~ING~MC~~2002-6-26~178~~70~70~30~
Tom King~Thomas Lloyd King~GAL~GOL~~1995-3-9~194~D~55~56~31~2027`);
T('HUL', 77, 'Sergej Jakirović', `
Konstantinos Tzolakis~~GRE~GOL~~2002-11-8~193~D~81~82~19~
Tim Iroegbunam~Timothy Emeka Iroegbunam~ING~MC~VOL~2003-6-30~183~D~80~80~42~
Christos Mouzakitis~~GRE~MC~~2006-12-25~178~E~79~85~36~
Sorba Thomas~Benjamin Sorba William Thomas~GAL~PE~~1999-1-25~185~D~78~79~7~
Brooke Norton-Cuffy~Brooke Dion Nelson Norton-Cuffy~ING~LD~~2004-1-12~181~D~78~82~18~
Mohamed-Ali Cho~~FRA~PD~~2004-1-19~181~E~78~81~50~
Hidemasa Morita~~JAP~MC~VOL~1995-5-10~177~D~78~79~5~
Ilyas Ansah~~ALE~ATA~~2004-11-8~194~D~76~80~28~
Robinio Vaz~~FRA~ATA~~2007-2-17~185~D~76~85~47~2027
Jens Hjertø-Dahl~~NOR~MC~MEI~2005-10-31~193~D~75~81~14~
Joe Gelhardt~Joseph Paul Gelhardt~ING~ATA~MEI~2002-5-4~175~E~74~75~11~
Jack Butland~~ING~GOL~~1993-3-10~196~D~73~74~1~2028
Lucas Gourna-Douath~~FRA~VOL~~2003-8-5~185~D~73~74~29~
Ryan Giles~Ryan John Giles~ING~LE~~2000-1-26~183~E~72~72~3~
Matt Targett~Matthew Robert Targett~ING~LE~~1995-9-18~183~E~72~73~23~
Elliot Stroud~Elliot Karl Stroud~SUE~PE~LE~2002-6-22~185~E~72~73~21~
Mohamed Belloumi~Mohamed El Bachir Belloumi~AGL~PD~~2002-6-1~177~E~71~71~10~
Regan Slater~Regan Newman Slater~ING~VOL~~1999-9-11~173~D~70~71~27~
Oli McBurnie~Oliver Robert McBurnie~ESC~ATA~~1996-6-4~188~D~70~71~9~
John Egan~John Patrick Egan~IRL~ZAG~~1992-10-20~185~D~69~71~15~
Matt Crooks~Matt Davidson Rider Crooks~ING~MEI~~1994-1-20~191~D~69~70~25~
Paddy McNair~Patrick James Coleman McNair~IRN~ZAG~~1995-4-27~188~D~68~69~17~
Lucas Herrington~~AUS~ZAG~~2007-9-5~192~D~68~76~22~
Eliot Matazo~~BEL~MC~VOL~2002-2-15~170~D~67~67~8~
Lewie Coyle~Lewie Jacob Coyle~ING~LD~LE,ZAG~1995-10-15~173~~66~67~2~
Semi Ajayi~Oluwasemilogo Adesewo Ibidapo Ajayi~NIG~ZAG~~1993-11-9~193~D~66~67~6~
Darko Gyabi~Darko Boateng Gyabi~ING~MC~~2004-2-18~196~D~66~68~24~
Kieran Dowell~Kieran O'Neill Dowell~ING~MEI~~1997-10-10~186~E~66~66~26~2027
Abdülkadir Ömür~~TUR~PD~MEI~1999-6-25~168~E~65~65~33~
Dillon Phillips~~ING~GOL~~1995-6-11~188~D~63~65~12~`);
T('IPS', 80, 'Gary O\'Neil', `
Exequiel Palacios~Exequiel Alejandro Palacios~ARG~MC~~1998-10-5~177~D~82~83~25~
Julio Enciso~Julio César Enciso Espínola~PAR~MEI~ATA~2004-1-23~173~D~81~84~10~
Leif Davis~~ING~LE~~1999-12-31~182~E~80~81~3~2029
Jaden Philogene~Jaden Richard Philogene-Bidace~ING~PE~PD~2002-2-8~181~D~80~80~11~
Abdul Fatawu~Abdul Fatawu Issahaku~GAN~PD~~2004-3-8~177~E~79~82~7~
Florentino Luís~Florentino Ibrain Morris Luís~POR~VOL~~1999-8-19~184~D~79~80~12~
Jacob Greaves~Jacob John Greaves~ING~ZAG~~2000-9-12~185~E~79~80~24~2029
Dara O'Shea~Dara Joseph O'Shea~IRL~ZAG~~1999-3-4~185~D~79~79~26~2030
Jack Clarke~Jack Raymond Clarke~ING~PE~PD~2000-11-23~181~D~79~79~47~2029
Saša Lukić~~SER~MC~VOL~1996-8-13~182~D~78~79~23~
Marcelino Núñez~Marcelino Ignacio Núñez Espinoza~CHI~MC~~2000-3-1~173~D~78~79~32~2029
Daizen Maeda~~JAP~PE~PD~1997-10-20~173~D~78~79~38~
Azor Matusiwa~Azor Melo Matusiwa~HOL~VOL~~1998-4-28~173~D~77~78~5~
Zian Flemming~~HOL~ATA~PD,MEI~1998-8-1~185~D~77~78~9~
Kjell Scherpen~~HOL~GOL~~2000-1-23~206~D~77~78~37~
Abdoul Ouattara~Abdoul Guemissongui Ouattara~CMF~LD~~2005-10-22~180~~77~82~42~
Issa Diop~Issa Laye Lucas Jean Diop~MAR~ZAG~~1997-1-9~196~D~76~76~6~
Chuba Akpom~Chuba Amechi Akpom~ING~ATA~PD~1995-10-9~183~D~76~77~29~
Kasey McAteer~Kasey Ian Robert McAteer~IRL~PD~MEI~2001-11-22~177~D~76~76~20~2029
Emersonn~Emersonn Correia de Silva~BRA~ATA~PE~2004-7-16~186~D~74~79~19~
Darnell Furlong~Darnell Anthony Furlong~ING~LD~~1995-10-31~183~D~73~74~2~
Cédric Kipré~~CMF~ZAG~~1996-12-9~193~D~69~69~4~
Jack Taylor~Jack Henry Philip Taylor~IRL~MC~VOL~1998-6-23~185~D~69~71~14~2028
Christian Walton~Christian Timothy Walton~ING~GOL~~1995-11-9~196~E~67~68~28~2028
Alex Palmer~Alexander Palmer~ING~GOL~~1996-8-10~191~D~66~66~1~2028
Anis Mehmeti~~ALB~MEI~PE~2001-1-9~180~D~66~67~33~2029
Sindre Walle Egeli~~NOR~PD~PE~2006-6-21~182~E~52~61~8~`);
T('LEE', 84, 'Daniel Farke', `
James Trafford~James Harrington Trafford~ING~GOL~~2002-10-10~197~D~83~84~1~
Ethan Ampadu~Ethan Kwame Colm Raymond Ampadu~GAL~VOL~~2000-9-14~182~D~83~83~4~2030
Tarik Muharemović~~BOS~ZAG~~2003-2-28~192~E~82~84~5~
Harry Wilson~~GAL~PD~~1997-3-22~173~E~82~83~10~
Anton Stach~Anton Levi Stach~ALE~VOL~MC~1998-11-15~193~D~82~82~18~2029
Noah Okafor~Noah Arinzechukwu Okafor~SUI~PE~ATA~2000-5-24~185~D~82~82~19~2029
Dominic Calvert-Lewin~Dominic Nathaniel Calvert-Lewin~ING~ATA~~1997-3-16~187~D~81~82~9~2028
Brenden Aaronson~Brenden Russell Aaronson~EUA~MEI~PD~2000-10-22~177~D~81~81~11~2027
Gabriel Gudmundsson~Gabriel Johan Gudmundsson~SUE~LE~~1999-4-29~181~E~80~81~3~2029
Joe Rodon~Joseph Peter Rodon~GAL~ZAG~~1997-10-22~193~D~80~82~6~2028
Jaka Bijol~~SVN~ZAG~VOL~1999-2-5~190~D~80~81~15~2030
Jean-Mattéo Bahoya~Jean-Mattéo Bahoya Négoce~FRA~PE~MEI~2005-5-7~180~D~80~86~23~2027
Jayden Bogle~Jayden Ian Bogle~ING~LD~~2000-7-27~178~D~79~79~2~2028
Sean Longstaff~Sean David Longstaff~ING~MC~VOL~1997-10-30~180~D~79~80~8~2029
Ao Tanaka~~JAP~MC~~1998-9-10~180~D~78~78~22~2028
James Justin~James Michael Justin~ING~LD~ZAG~1998-2-23~183~D~77~78~24~2029
Nico Elvedi~~SUI~ZAG~~1996-9-30~187~D~77~77~30~
Daniel James~Daniel Owen James~GAL~PD~LD~1997-11-10~171~D~77~77~7~2029
Ilia Gruev~Ilia Iliev Gruev~BUL~VOL~~2000-5-6~185~E~77~78~44~2027
Lukas Nmecha~Lukas Okechukwu Nmecha~ALE~ATA~~1998-12-14~185~D~76~76~14~2027
Michael Zetterer~~ALE~GOL~~1995-7-12~187~D~76~77~16~
Melvin Bard~Melvin Michel Maxence Bard~FRA~LE~~2000-11-6~173~E~76~77~26~2027
Alex Cairns~Alex Thomas Cairns~ING~GOL~~1993-1-4~183~D~53~54~21~2028
Jayden Lienou~~GAL~LE~ZAG~2008-4-8~178~E~50~60~65~2028`);
T('LIV', 92, 'Andoni Iraola', `
Florian Wirtz~Florian Richard Wirtz~ALE~MEI~PE~2003-5-3~176~D~90~90~7~2030
Dominik Szoboszlai~~HUN~MEI~~2000-10-25~186~D~90~90~8~2028
Alexander Isak~~SUE~ATA~~1999-9-21~190~D~89~89~9~2031
Alexis Mac Allister~~ARG~MC~~1998-12-24~176~D~88~88~10~2028
Hugo Ekitike~Hugo Timothée Ekitike~FRA~ATA~~2002-6-20~190~D~88~88~22~2031
Bradley Barcola~Bradley Jean-Manuel Essolisam Addo Barcola~FRA~PE~ATA~2002-9-2~182~D~88~88~29~
Ryan Gravenberch~Ryan Jiro Gravenberch~HOL~VOL~~2002-5-16~190~D~88~89~38~2032
Alisson~Alisson Ramsés Becker~BRA~GOL~~1992-10-2~193~D~87~88~1~2027
Cody Gakpo~Cody Mathès Gakpo~HOL~PE~PD~1999-5-7~193~D~87~88~18~2030
Virgil van Dijk~~HOL~ZAG~~1991-7-8~195~D~86~87~4~2027
Jérémy Jacquet~~FRA~ZAG~~2005-7-13~190~D~84~88~5~
Milos Kerkez~~HUN~LE~~2003-11-7~180~E~84~84~6~2030
Giorgi Mamardashvili~~GEO~GOL~~2000-9-29~197~E~84~84~25~2031
Jeremie Frimpong~Jeremie Agyekum Frimpong~HOL~LD~PD~2000-12-10~171~D~84~84~30~2030
Víctor Muñoz~Víctor Muñoz Villanueva~ESP~PE~PD~2003-7-13~173~D~83~83~23~
Conor Bradley~~IRN~LD~~2003-7-9~180~D~82~82~12~2029
Ronald Araújo~Ronald Federico Araújo da Silva~URU~ZAG~LD~1999-3-7~191~D~80~81~33~2027
Giovanni Leoni~~ITA~ZAG~~2006-12-21~196~D~79~86~15~2031
Federico Chiesa~~ITA~PD~ATA~1997-10-25~175~D~78~79~14~2028
Joe Gomez~Joseph David Gomez~ING~ZAG~~1997-5-23~188~D~78~79~2~2027
Rio Ngumoha~Rio Chima Ngumoha~ING~PE~~2008-8-29~170~D~77~89~73~2028
Wataru Endo~~JAP~VOL~ZAG~1993-2-9~178~D~76~77~3~2027
Vítězslav Jaroš~~TCH~GOL~~2001-7-23~190~D~74~74~56~
Kostas Tsimikas~Konstantinos Tsimikas~GRE~LE~~1996-5-12~179~E~73~73~21~
Trey Nyoni~Treymaurice Nyoni~ING~MC~~2007-6-30~180~D~71~80~42~2030
Lewis Koumas~Lewis Terence Koumas~GAL~PE~ATA~2005-9-19~182~D~69~74~67~
James McConnell~James William McConnell~ING~VOL~MC~2004-9-13~175~D~66~70~53~2030
Luke Chambers~~ING~ZAG~LE~2004-6-24~181~E~64~67~44~
Jayden Danns~Jayden Alexander Danns~ING~ATA~~2006-1-16~183~D~59~66~76~`);
T('MCI', 94, 'Enzo Maresca', `
Erling Haaland~Erling Braut Haaland~NOR~ATA~~2000-7-21~195~E~94~94~9~2034
Rayan Cherki~Mathis Rayan Cherki~FRA~MEI~PD~2003-8-17~180~D~89~90~10~2030
Enzo Fernández~Enzo Jeremías Fernández~ARG~MC~VOL~2001-1-17~178~D~89~89~17~
Elliot Anderson~Elliot Junior Anderson~ING~MC~VOL~2002-11-6~179~D~88~88~5~
Marc Guéhi~Addji Keaninkin Marc-Israel Guéhi~ING~ZAG~~2000-7-13~183~D~88~88~6~2031
Jérémy Doku~Jérémy Baffour Doku~BEL~PE~PD~2002-5-27~173~D~88~88~11~2028
Joško Gvardiol~~CRO~ZAG~LE~2002-1-23~185~E~88~89~24~2028
Antoine Semenyo~Antoine Serlom Semenyo~GAN~PD~~2000-1-7~185~D~88~89~42~2031
Phil Foden~Philip Walter Foden~ING~MEI~~2000-5-28~171~E~88~89~47~2027
Gianluigi Donnarumma~~ITA~GOL~~1999-2-25~196~D~87~88~1~2030
Rúben Dias~Rúben dos Santos Gato Alves Dias~POR~ZAG~~1997-5-14~187~D~87~88~3~2029
Matheus Nunes~Matheus Luiz Nunes~POR~LD~~1998-8-27~184~D~86~87~27~2028
Nico O'Reilly~~ING~LE~VOL~2005-3-21~193~E~86~90~33~2030
Iliman Ndiaye~Iliman Cheikh Baroy Ndiaye~SEN~PD~~2000-3-6~180~D~86~86~7~
Abdukodir Khusanov~Abduqodir Xikmatjon oʻgʻli Xusanov~UZB~ZAG~LD~2004-2-29~186~D~85~89~45~2029
Rayan Aït-Nouri~~AGL~LE~~2001-6-6~180~E~84~85~21~2030
Gerónimo Rulli~~ARG~GOL~~1992-5-20~189~D~82~82~28~
Ayyoub Bouaddi~~MAR~MC~VOL~2007-10-2~185~D~82~90~32~
Rico Lewis~Rico Mark Lewis~ING~LD~VOL~2004-11-21~169~D~81~84~82~2030
Mateo Kovačić~~CRO~MC~~1994-5-6~177~D~80~81~8~2027
Vitor Reis~Vitor de Oliveira Nunes dos Reis~BRA~ZAG~~2006-1-12~186~D~80~87~22~
Allan~Allan Andrade Elias~BRA~PD~MEI~2004-4-19~176~E~79~82~37~
Ryan McAidoo~~ING~PD~PE~2008-6-24~174~E~66~78~56~
Marcus Bettinelli~~ING~GOL~~1992-5-24~194~D~65~66~13~2027
Kaden Braithwaite~Kaden Elliot Braithwaite~ING~ZAG~~2008-2-8~194~~63~73~61~
Floyd Samba~~ALE~MC~~2009-1-15~183~D~63~76~75~`);
T('MUN', 90, 'Mauricio Pochettino', `
Matheus Cunha~Matheus Santos Carneiro da Cunha~BRA~ATA~PD,MEI~1999-5-27~183~D~88~89~10~2030
Bryan Mbeumo~Bryan Tetsadong Marceau Mbeumo~CAM~PD~PE,ATA~1999-8-7~171~E~88~89~19~2030
Benjamin Šeško~~SVN~ATA~~2003-5-31~195~D~88~91~30~2030
Bruno Fernandes~Bruno Miguel Borges Fernandes~POR~MEI~~1994-9-8~179~D~87~88~8~2027
Carlos Baleba~Carlos Noom Quomah Baleba~CAM~VOL~MC~2004-1-3~179~E~86~88~20~
Kobbie Mainoo~Kobbie Boateng Mainoo~ING~MC~VOL~2005-4-19~184~D~86~90~37~2031
Senne Lammens~~BEL~GOL~~2002-7-7~193~D~85~86~1~
Marcus Rashford~~ING~PE~ATA~1997-10-31~188~D~85~85~9~
Amad Diallo~~CMF~PD~MEI~2002-7-11~173~E~85~85~16~2030
Lisandro Martínez~~ARG~ZAG~~1998-1-18~175~E~84~85~6~2027
Leny Yoro~Leny Jean-Luc Yoro~FRA~ZAG~~2005-11-13~190~D~84~89~15~2029
Diogo Dalot~José Diogo Dalot Teixeira~POR~LD~~1999-3-18~184~D~83~83~2~2028
Matthijs de Ligt~~HOL~ZAG~~1999-8-12~187~D~83~83~4~2029
Andrey Santos~Andrey Nascimento dos Santos~BRA~MC~~2004-5-3~180~D~83~87~17~
Patrick Dorgu~Patrick Chinazaekpere Dorgu~DIN~PE~LE~2004-10-26~185~E~83~87~13~2030
Youri Tielemans~Youri Marion A. Tielemans~BEL~MC~MEI~1997-5-7~176~D~83~84~18~
Manuel Ugarte~Manuel Ugarte Ribeiro~URU~VOL~MC~2001-4-11~182~D~82~82~25~2029
Mason Mount~Mason Tony Mount~ING~MEI~~1999-1-10~181~D~82~83~7~2028
Noussair Mazraoui~~MAR~LD~ZAG~1997-11-14~183~D~80~80~3~2028
Harry Maguire~Harry Jacob Maguire~ING~ZAG~~1993-3-5~194~D~80~80~5~2027
Joshua Zirkzee~Joshua Orobosa Zirkzee~HOL~ATA~PE~2001-5-22~193~D~80~82~11~2029
Ayden Heaven~Ayden Edford Heaven~ING~ZAG~~2006-9-22~189~E~80~88~26~2029
Luke Shaw~Luke Paul Hoare Shaw~ING~LE~ZAG~1995-7-12~178~E~78~79~23~2027
Harry Amass~Harry John Amass~ING~LE~~2007-3-16~181~E~68~78~41~
Karl Darlow~~GAL~GOL~~1990-10-8~190~D~65~65~12~
Shea Lacey~~ING~PD~MEI~2007-4-14~167~E~64~73~31~2029
Tyler Fletcher~Tyler Robert Fletcher~ESC~MC~VOL~2007-3-19~183~D~63~71~39~2027
Tom Heaton~Thomas David Heaton~ING~GOL~~1986-4-15~188~D~61~61~22~2027
Jack Fletcher~Jack Davidson Fletcher~ING~MEI~~2007-3-19~180~E~59~67~38~2027`);
T('NEW', 88, 'Matthias Jaissle', `
Tino Livramento~Valentino Francisco Livramento~ING~LD~LE~2002-11-12~182~D~85~86~2~2028
Malick Thiaw~Malick Laye Thiaw~ALE~ZAG~~2001-8-8~194~D~85~85~12~2029
Sven Botman~Sven Adriaan Botman~HOL~ZAG~~2000-1-12~193~E~84~84~4~2030
Nico González~Nicolás González Iglesias~ESP~VOL~~2002-1-3~188~D~84~85~6~
Harvey Barnes~Harvey Lewis Barnes~ING~PE~PD~1997-12-9~180~D~84~84~11~2028
Jacob Ramsey~Jacob Matthew Decourcey Ramsey~ING~MC~MEI~2001-5-28~180~D~84~84~41~2030
Lewis Hall~Lewis Kieran Hall~ING~LE~VOL~2004-9-8~179~E~83~85~3~2029
Joelinton~Joelinton Cássio Apolinário de Lira~BRA~MC~VOL~1996-8-14~186~D~83~83~7~2028
Yoane Wissa~~RDC~ATA~PE~1996-9-3~176~D~83~84~9~2029
Anthony Elanga~Anthony David Junior Elanga~SUE~PD~ATA~2002-4-27~178~D~83~84~19~2030
William Osula~William Idemudia Daugaard Osula~DIN~ATA~~2003-8-4~193~D~82~84~10~2029
Bazoumana Touré~~CMF~PE~~2006-3-2~178~E~82~89~17~
Matias Fernandez-Pardo~~BEL~ATA~MEI,PD~2005-2-3~188~D~82~87~20~
Nick Pope~Nicholas David Pope~ING~GOL~~1992-4-19~198~D~81~82~1~2027
Lukáš Horníček~~TCH~GOL~~2002-7-13~197~D~81~82~21~
Jacob Murphy~Jacob Kai Murphy~ING~PD~PE~1995-2-24~179~D~80~81~23~2027
Amar Dedić~~BOS~LD~~2002-8-18~180~D~79~80~37~
Lewis Miley~~ING~MC~MEI~2006-5-1~189~D~79~87~67~2032
Fabian Schär~Fabian Lukas Schär~SUI~ZAG~~1991-12-20~186~D~78~79~5~2027
Joe Willock~Joseph George Willock~ING~MC~VOL~1999-8-20~179~D~78~79~28~2027
Aladji Bamba~~FRA~VOL~~2006-7-14~193~D~77~85~8~
Dan Burn~Daniel Johnson Burn~ING~ZAG~LE~1992-5-9~201~E~77~77~33~2027
Ewen Jaouen~~FRA~GOL~~2005-12-29~197~~69~76~24~
Sean Steur~~HOL~MC~~2008-1-11~183~D~69~80~14~`);
T('NFO', 86, 'Oliver Glasner', `
Morgan Gibbs-White~Morgan Anthony Gibbs-White~ING~MEI~~2000-1-27~171~D~88~88~10~2028
Murillo~Murillo Santiago Costa dos Santos~BRA~ZAG~~2002-7-4~180~E~86~86~5~2030
Ousmane Diomande~~CMF~ZAG~~2003-12-4~188~D~85~87~2~
Callum Hudson-Odoi~Callum James Hudson-Odoi~ING~PE~~2000-11-7~175~D~83~83~7~2028
Dan Ndoye~Dan Assane Ndoye~SUI~PD~~2000-10-25~183~D~83~84~14~2030
Nikola Milenković~~SER~ZAG~~1997-10-12~195~D~83~83~31~2029
Neco Williams~Neco Shay Williams~GAL~LE~LD~2001-4-13~183~D~82~82~3~2029
Igor Jesus~Igor Jesus Maciel da Cruz~BRA~ATA~~2001-2-25~180~D~82~83~11~2029
Arnaud Kalimuendo~Arnaud Kalimuendo-Muinga~FRA~ATA~~2002-1-20~175~D~82~82~15~
Daniel Muñoz~Daniel Muñoz Mejía~COL~LD~~1996-5-26~180~D~82~82~27~
Liam Delap~Liam Rory Delap~ING~ATA~~2003-2-8~187~D~82~83~19~
Ibrahim Sangaré~~CMF~VOL~~1997-12-2~191~D~81~82~6~2028
Ola Aina~Temitayo Olufisayo Olaoluwa Aina~NIG~LD~LE~1996-10-8~184~D~81~83~34~2028
Chris Wood~Christopher Grant Wood~NZL~ATA~~1991-12-7~191~D~80~80~9~2027
James McAtee~James John McAtee~ING~MEI~MC~2002-10-18~180~E~80~81~24~2030
Nicolás Domínguez~Nicolás Martín Domínguez~ARG~MC~~1998-6-28~179~D~79~79~8~2028
Matz Sels~Matz Willy Els Sels~BEL~GOL~~1992-2-26~188~D~79~80~26~2028
Nicolò Savona~~ITA~LD~LE,ZAG~2003-3-19~192~D~79~80~37~2030
Xaver Schlager~~AUT~MC~~1997-9-28~174~E~77~77~21~
Jair Cunha~Jair Paula da Cunha Filho~BRA~ZAG~~2005-3-7~198~D~77~83~23~2030
John Victor~John Victor Maciel Furtado~BRA~GOL~~1996-2-13~197~D~76~77~12~2028
Luca Netz~~ALE~LE~~2003-5-15~184~E~75~75~25~
Ryan Yates~Ryan James Yates~ING~MC~VOL~1997-11-21~190~D~75~75~22~2028
Steven Benda~Steven-Andreas Benda~ALE~GOL~~1998-10-1~192~D~66~66~33~`);
T('SUN', 84, 'Régis Le Bris', `
Habib Diarra~Mouhamadou Habib Mbacke Diarra~SEN~MC~~2004-1-3~179~D~84~85~19~2030
Robin Roefs~Robin Gerardus Petrus Roefs~HOL~GOL~~2003-1-17~193~E~84~84~22~2030
Brian Brobbey~Brian Ebenezer Adjei Brobbey~HOL~ATA~~2002-2-1~181~D~83~83~9~2029
Noah Sadiki~Noah Junior Sadiki~RDC~MC~VOL~2004-12-17~173~D~83~87~27~2030
Enzo Le Fée~Enzo Jérémy Le Fée~FRA~MC~~2000-2-3~170~D~82~83~28~2029
Trai Hume~~IRN~LD~~2002-3-18~180~D~81~81~32~2030
Granit Xhaka~~SUI~VOL~~1992-9-27~186~E~81~83~34~2028
Malick Fofana~Malick Martin Fofana~BEL~PE~PD~2005-3-31~169~D~81~85~39~
Kevin Danso~~AUT~ZAG~~1998-9-19~190~D~80~81~4~2027
Dan Ballard~Daniel George Ballard~IRN~ZAG~~1999-9-22~187~D~80~81~5~2029
Chemsdine Talbi~~MAR~PD~PE~2005-5-9~175~D~80~86~7~2030
Wilson Isidor~~HAI~ATA~~2000-8-27~186~D~80~80~18~2028
Nordi Mukiele~Nordi Mukiele Mulere~FRA~LD~ZAG~1997-11-1~187~D~80~80~20~2029
Omar Alderete~Omar Federico Alderete Fernández~PAR~ZAG~LE~1996-12-26~188~E~79~80~15~2029
Nilson Angulo~Nilson David Angulo Ramírez~EQU~PE~~2003-6-19~184~D~79~82~10~
Chris Rigg~Christopher John Rigg~ING~MEI~~2007-6-18~177~E~78~88~11~2030
Dayann Methalie~~FRA~LE~~2006-2-15~188~E~77~85~6~
Reinildo~Reinildo Isnard Mandava~MOC~LE~~1994-1-21~180~E~75~76~17~2027
Romaine Mundle~Romaine Lee Mundle~ING~PE~~2003-4-24~172~D~74~77~14~2028
Thomas Meunier~Thomas André A. Meunier~BEL~LD~~1991-9-12~191~D~73~74~12~
Alan Browne~Alan James Browne~IRL~MC~~1995-4-15~179~~72~73~8~
Melker Ellborg~Melker Åke Ellborg~SUE~GOL~~2003-5-22~191~D~71~72~31~2030
Jocelin Ta Bi~~CMF~PD~~2005-2-9~175~E~66~70~37~2030
Luke O'Nien~Luke Terry O'Nien~ING~ZAG~~1994-11-21~174~D~65~66~13~2027
Abdoullah Ba~Abdoullah Mustapha Ba~MTN~PD~MEI,PE~2003-7-31~180~D~65~68~46~2027
Timur Tutierov~Timur Volodymyrovych Tutierov~UCR~PE~PD~2005-6-11~183~D~60~67~57~2027
Simon Moore~Simon William Moore~ING~GOL~~1990-5-19~191~D~59~59~21~2027
Jules Ahoka~~RDC~VOL~MC~2006-5-8~191~~53~60~29~
Juan Riquelme Angulo~Juan Riquelme Angulo Caicedo~EQU~ATA~~2008-1-12~193~~50~59~50~`);
T('ARS', 94, 'Mikel Arteta', `
Declan Rice~~ING~MC~~1999-1-14~188~D~91~91~41~2028
William Saliba~William Alain André Gabriel Saliba~FRA~ZAG~~2001-3-24~192~D~90~90~2~2030
Bukayo Saka~Bukayo Ayoyinka Temidayo Moses Saka~ING~PD~~2001-9-5~178~E~90~91~7~2030
David Raya~David Raya Martín~ESP~GOL~~1995-9-15~183~D~88~89~1~2028
Gabriel Magalhães~Gabriel dos Santos Magalhães~BRA~ZAG~~1997-12-19~190~E~88~89~6~2029
Jurriën Timber~Jurriën David Norman Timber~HOL~LD~ZAG~2001-6-17~179~D~88~89~12~2028
Martín Zubimendi~Martín Zubimendi Ibáñez~ESP~VOL~~1999-2-2~181~D~88~89~36~2030
Bruno Guimarães~Bruno Guimarães Rodriguez Moura~BRA~MC~~1997-11-16~182~D~88~88~39~
Martin Ødegaard~~NOR~MEI~~1998-12-17~178~E~87~87~8~2028
Viktor Gyökeres~Viktor Einar Gyökeres~SUE~ATA~~1998-6-4~189~D~87~88~14~2030
Eberechi Eze~Eberechi Oluchi Eze~ING~MEI~~1998-6-29~179~D~87~88~10~2029
Piero Hincapié~Piero Martín Hincapié Reyna~EQU~ZAG~LE~2002-1-9~184~E~86~87~5~2031
Kai Havertz~Kai Lukas Havertz~ALE~ATA~MEI~1999-6-11~193~E~86~87~29~2028
Riccardo Calafiori~~ITA~LE~ZAG~2002-5-19~188~E~86~87~33~2029
Noni Madueke~Chukwunonso Azuka Tristan Madueke~ING~PD~~2002-3-10~182~E~86~86~20~2030
Ezri Konsa~Ezri Ngoyo Konsa~ING~ZAG~LD~1997-10-23~183~D~85~86~15~
Christos Tzolis~~GRE~PE~~2002-1-30~179~D~84~85~17~
Ben White~Benjamin William White~ING~LD~ZAG~1997-10-8~186~D~83~83~4~2028
Cristhian Mosquera~Cristhian Andrey Mosquera Ibargüen~ESP~ZAG~~2004-6-27~191~D~83~86~3~2030
Mikel Merino~Mikel Merino Zazón~ESP~MC~VOL~1996-6-22~189~E~83~84~23~2028
Myles Lewis-Skelly~Myles Anthony Lewis-Skelly~ING~LE~VOL~2006-9-26~178~E~82~88~49~2030
Kepa Arrizabalaga~Kepa Arrizabalaga Revuelta~ESP~GOL~~1994-10-3~189~D~79~80~13~2028
Illan Meslier~Illan Stéphane Meslier~FRA~GOL~~2000-3-2~197~E~77~78~30~`);
T('BRE', 87, 'Keith Andrews', `
Igor Thiago~Igor Thiago Nascimento Rodrigues~BRA~ATA~~2001-6-26~190~D~87~88~9~2031
Caoimhín Kelleher~Caoimhín Odhrán Kelleher~IRL~GOL~~1998-11-23~188~D~85~85~1~2030
Kevin Schade~~ALE~PE~~2001-11-27~185~D~84~85~7~2028
Dango Ouattara~Dango Aboubacar Faissal Ouattara~BFA~PD~~2002-2-11~177~E~84~84~11~2030
Mamadou Sangaré~~MLI~MC~~2002-6-26~181~E~84~85~18~
Sepp van den Berg~~HOL~ZAG~LD~2001-12-20~192~D~83~84~4~2029
Nathan Collins~Nathan Michael Collins~IRL~ZAG~~2001-4-30~195~D~83~84~22~2029
Mikkel Damsgaard~Mikkel Krogh Damsgaard~DIN~MEI~MC~2000-7-3~180~D~83~83~24~2030
Michael Kayode~Michael Olabode Kayode~ITA~LD~~2004-7-10~179~D~83~85~33~2032
Yehor Yarmolyuk~Yehor Romanovych Yarmolyuk~UCR~MC~~2004-3-1~183~D~82~87~6~2031
Keane Lewis-Potter~Keane William Lewis-Potter~ING~PE~PD,LE~2001-2-22~170~D~82~82~23~2031
El Hadji Malick Diouf~~SEN~LE~~2004-12-28~183~E~81~85~25~
Kristoffer Ajer~Kristoffer Vassbakk Köpp Ajer~NOR~ZAG~LD~1998-4-17~198~D~80~81~20~2030
Jaidon Anthony~Jaidon Kya Denley Anthony~ING~PE~PD~1999-12-1~183~D~80~81~19~
Aaron Hickey~Aaron Buchanan Hickey~ESC~LD~LE~2002-6-10~185~D~79~80~2~2028
Vitaly Janelt~~ALE~VOL~~1998-5-10~184~E~79~80~27~2030
Mathias Jensen~~DIN~MC~~1996-1-1~180~D~79~80~8~2027
Rico Henry~Rico Antonio Henry~JAM~LE~~1997-7-8~170~E~78~80~3~2027
Callum Wilson~Callum Eddie Graham Wilson~ING~ATA~~1992-2-27~180~D~77~78~13~
Antoni Milambo~Antoni-Djibu Milambo~HOL~MEI~~2005-4-3~179~D~77~82~17~2030
Fábio Carvalho~Fábio Leandro Freitas Gouveia Carvalho~POR~MEI~PE~2002-8-30~170~D~75~75~14~2029
Kaye Furo~Kaye Furo Tamuno Iyowuna~BEL~ATA~~2007-2-6~190~D~71~79~47~
Hákon Valdimarsson~Hákon Rafn Valdimarsson~ISL~GOL~~2001-10-13~193~D~70~71~12~2030
Jannik Schuster~~AUT~ZAG~~2003-4-20~190~~68~70~44~
Gustavo Nunes~Gustavo Nunes Fernandes Gomes~BRA~PE~~2005-11-20~173~D~66~74~39~2030
Josh Dasilva~Pelenda Joshua Tunga Dasilva~ING~MC~~1998-10-23~184~E~65~66~10~2027
Kim Ji-soo~~COR~ZAG~~2004-12-24~192~D~65~68~36~
Ellery Balcombe~Ellery Ronald Balcombe~ING~GOL~~1999-10-15~190~D~60~61~31~2027
Benjamin Fredrick~Benjamin Chiemela Fredrick~NIG~ZAG~LD~2005-5-28~183~D~58~64~48~`);
T('CHE', 91, 'Xabi Alonso', `
Cole Palmer~Cole Jermaine Palmer~ING~MEI~PE~2002-5-6~185~E~90~91~10~2033
Moisés Caicedo~Moisés Isaac Caicedo Corozo~EQU~VOL~MC,LD~2001-11-2~178~D~90~90~25~2033
Morgan Rogers~Morgan Elliot Rogers~ING~MEI~PD~2002-7-26~187~D~89~89~17~
João Pedro~João Pedro Junqueira de Jesus~BRA~ATA~~2001-9-26~186~D~88~89~9~2033
Pedro Neto~Pedro Lomba Neto~POR~PD~~2000-3-9~172~E~87~87~7~2031
Reece James~Reece Lewis James~ING~LD~VOL~1999-12-8~180~D~87~87~24~2032
Emiliano Martínez~Damián Emiliano Martínez Romero~ARG~GOL~~1992-9-2~195~D~86~87~1~
Maxence Lacroix~Maxence Guy Lacroix~FRA~ZAG~~2000-4-6~190~D~86~86~5~
Levi Colwill~Levi Lamar Samuels Colwill~ING~ZAG~~2003-2-26~187~E~86~86~6~2029
Malo Gusto~Malo Arthur Gusto~FRA~LD~~2003-5-19~178~D~84~85~27~2030
Estêvão~Estêvão Willian Almeida de Oliveira Gonçalves~BRA~PD~~2007-4-24~178~E~84~92~41~2033
Valentín Barco~~ARG~MC~~2004-7-23~170~E~83~87~4~
Wesley Fofana~Wesley Tidjan Fofana~FRA~ZAG~~2000-12-17~185~D~82~84~3~2029
Jamie Gittens~Jamie Jermaine Bynoe-Gittens~ING~PE~PD~2004-8-8~178~D~82~84~11~2032
Jorrel Hato~Jorrel Evan Hato~HOL~LE~ZAG~2006-3-7~182~E~82~89~21~2032
Emmanuel Emegha~Emmanuel Esseh Emegha~HOL~ATA~~2003-2-3~196~D~82~83~22~
Marco Palestra~~ITA~LD~~2005-3-3~186~D~82~88~2~
Mike Penders~Mike Louis Penders~BEL~GOL~~2005-7-31~200~E~81~84~39~
Geovany Quenda~Geovany Tcherno Quenda~POR~PD~LD~2007-4-30~172~E~81~91~23~
Roméo Lavia~~BEL~VOL~~2004-1-6~181~D~80~85~45~2030
Josh Acheampong~Joshua Kofi Acheampong~ING~LD~ZAG~2006-5-5~190~D~79~84~34~2029
Danny Welbeck~Daniel Nii Tackie Mensah Welbeck~ING~ATA~~1990-11-26~185~D~78~78~18~
Pep Chavarría~Josep María Chavarría Pérez~ESP~LE~~1998-4-10~174~E~76~77~29~
Aarón Anselmino~~ARG~ZAG~~2005-4-29~186~D~75~78~30~
Jordan Henderson~Jordan Brian Henderson~ING~VOL~MC~1990-6-17~183~D~72~73~14~
Gabriel Slonina~Gabriel Pawel Slonina~EUA~GOL~~2004-5-15~193~D~70~71~44~2028
Olutayo Subuloye~Olutayo Peter Gabriel Subuloye~ING~ZAG~~2007-12-18~196~~64~73~37~
Mahdi Nicoll-Jazuli~~ING~MC~~2010-1-6~~~63~78~32~
Reggie Watson~~ING~MC~~2010-1-26~~~61~76~31~`);
T('CRY', 86, 'Thomas Frank', `
Adam Wharton~Adam James Wharton~ING~VOL~MC~2004-2-6~182~E~87~91~20~2029
Dean Henderson~Dean Bradley Henderson~ING~GOL~~1997-3-12~188~D~85~86~1~2028
Ismaïla Sarr~~SEN~PD~PE~1998-2-25~185~D~84~85~7~2029
Jørgen Strand Larsen~~NOR~ATA~~2000-2-6~194~D~84~84~22~
Jean-Philippe Mateta~~FRA~ATA~~1997-6-28~192~D~83~85~14~2027
Yeremy Pino~Yeremy Jesús Pino Santos~ESP~PD~MEI,PE~2002-10-20~172~D~83~84~10~
Tyrick Mitchell~Tyrick Kwon Mitchell~ING~LE~~1999-9-1~175~E~82~82~3~2027
Quinten Timber~Quinten Ryan Crispito Timber~HOL~MC~~2001-6-17~177~D~82~82~23~
Chris Richards~Christopher Jeffrey Richards~EUA~ZAG~~2000-3-28~188~D~82~83~26~2027
Evann Guessand~Evann Ludovic Vidjannagni Guessand~CMF~PD~PE~2001-7-1~185~D~82~83~29~2027
Dwight McNeil~Dwight James Matthew McNeil~ING~PE~MEI~1999-11-22~183~E~80~81~11~
Óscar Mingueza~Óscar Mingueza García~ESP~LD~ZAG~1999-5-13~184~D~80~80~30~
Anan Khalaili~~ISR~PD~LD~2004-9-3~183~D~80~84~25~
Chadi Riad~Chadi Riad Dnanou~MAR~ZAG~~2003-6-17~187~E~79~80~4~2029
Axel Disasi~Axel Wilson Arthur Disasi Mhakinis Belho~FRA~ZAG~~1998-3-11~191~D~79~80~5~2027
Jaydee Canvot~Jaydee Bruce Hamady Canvot~FRA~ZAG~LD~2006-7-29~188~D~79~86~6~2029
Walter Benítez~Walter Daniel Benítez~ARG~GOL~~1993-1-19~191~D~79~79~44~2028
Daichi Kamada~~JAP~MEI~MC~1996-8-5~180~D~78~78~18~2027
Ben Chilwell~Benjamin James Chilwell~ING~LE~~1996-12-21~178~E~78~79~33~
Darío Osorio~Darío Esteban Osorio Osorio~CHI~PD~PE~2004-1-24~184~E~78~82~24~2027
Jefferson Lerma~Jefferson Andrés Lerma Solís~COL~VOL~MC,ZAG~1994-10-25~179~D~77~78~8~2027
Honest Ahanor~~ITA~ZAG~LE~2008-2-23~184~E~77~89~21~2027
Eddie Nketiah~Edward Keddar Nketiah~ING~ATA~~1999-5-30~175~D~76~77~9~2029
Cheick Doucouré~Cheick Oumar Doucouré~MLI~VOL~MC~2000-1-8~180~D~76~77~28~2029
Will Hughes~William James Hughes~ING~MC~~1995-4-17~185~E~75~76~19~2027
Takehiro Tomiyasu~~JAP~ZAG~LE~1998-11-5~187~D~72~73~17~
Zavier Gozo~Zavier Didier Tapei Gozo~EUA~PD~ATA~2007-3-22~180~D~69~78~12~
Remi Matthews~Remi Luke Matthews~ING~GOL~~1994-2-10~184~D~60~61~31~2027`);
T('FUL', 85, 'Álvaro Arbeloa', `
Bernd Leno~~ALE~GOL~~1992-3-4~189~D~82~82~1~2027
Calvin Bassey~Calvin Chinedu Bassey~NIG~ZAG~LE~1999-12-31~185~E~82~83~3~2027
Joachim Andersen~Joachim Christian Andersen~DIN~ZAG~~1996-5-31~192~D~82~82~5~2029
Gonzalo García~Gonzalo García Torres~ESP~ATA~~2004-3-24~182~D~82~85~7~
Kevin~Kevin Santos Lopes de Macedo~BRA~PE~PD~2003-1-4~176~D~82~83~11~
Oscar Bobb~~NOR~PD~~2003-7-12~174~E~82~84~14~
Sander Berge~Sander Gard Bolin Berge~NOR~VOL~~1998-2-14~195~D~82~82~16~2029
Alex Iwobi~Alexander Chuka Iwobi~NIG~PE~~1996-5-3~180~D~82~82~17~2028
Hugo Larsson~Hugo Emanuel Larsson~SUE~MC~~2004-6-27~187~D~81~85~15~2027
Ryan Sessegnon~Kouassi Ryan Sessegnon~ING~LE~PE~2000-5-18~178~E~81~82~30~2027
Antonee Robinson~~EUA~LE~~1997-8-8~183~E~81~82~33~2028
Rodrigo Muniz~Rodrigo Muniz Carvalho~BRA~ATA~PE~2001-5-4~185~D~80~81~9~2030
David Affengruber~David Leopold Affengruber~AUT~ZAG~~2001-3-19~185~D~80~81~22~
Emile Smith Rowe~~ING~MEI~~2000-7-28~182~D~80~81~32~2029
Shea Charles~Shea Emmanuel Charles~IRN~VOL~~2003-11-5~189~D~79~79~19~
Josh King~Joshua David Steven King~ING~MEI~~2007-1-3~172~D~79~85~24~2029
Kenny Tete~Kenny Joelle Tete~HOL~LD~~1995-10-9~180~D~78~79~2~2028
Timothy Castagne~~BEL~LD~~1995-12-5~185~D~78~78~21~2027
Jorge Cuenca~Jorge Cuenca Barreno~ESP~ZAG~LE~1999-11-17~190~E~75~76~4~2028
César Palacios~César Palacios Pérez~ESP~MEI~~2004-11-11~182~D~74~78~8~
Benjamin Lecomte~Benjamin Pascal Lecomte~FRA~GOL~~1991-4-26~187~E~72~72~23~2027
Manuel Ángel~Manuel Ángel Morán Ibáñez~ESP~MC~~2004-3-15~170~D~71~75~20~
Harrison Reed~Harrison James Reed~ING~MC~VOL~1995-1-27~176~D~70~70~6~2027
Tom Cairney~Thomas Cairney~ESC~MC~VOL~1991-1-20~186~E~66~67~10~2027
Jonah Kusi-Asare~Jonah Daniel Kusi-Asare~SUE~ATA~~2007-7-4~196~D~65~75~18~2031
Alex Borto~~EUA~GOL~~2005-2-1~~~61~65~36~`);
T('TOT', 88, 'Roberto De Zerbi', `
Sandro Tonali~~ITA~VOL~~2000-5-8~181~D~88~89~16~
Mohammed Kudus~~GAN~PD~MEI~2000-8-2~175~E~86~86~20~2031
Omar Marmoush~Omar Khaled Mohamed Abdelsalam Marmoush~EGI~ATA~PD~1999-2-7~180~D~86~86~22~2027
Micky van de Ven~~HOL~ZAG~LE~2001-4-19~193~E~86~87~37~2029
Jan Paul van Hecke~~HOL~ZAG~~2000-6-8~189~D~85~85~6~
Mateus Fernandes~Mateus Gonçalo Espanha Fernandes~POR~MC~MEI~2004-7-10~178~D~85~89~18~
Xavi Simons~Xavi Quentin Shay Simons~HOL~MEI~PD~2003-4-21~179~D~84~86~7~
Pedro Porro~Pedro Antonio Porro Sauceda~ESP~LD~~1999-9-13~173~D~84~84~23~2031
Conor Gallagher~Conor John Gallagher~ING~MC~~2000-2-6~182~D~83~84~8~2031
Destiny Udogie~Iyenoma Destiny Udogie~ITA~LE~~2002-11-28~186~E~83~84~13~2030
Dominic Solanke~Dominic Ayodele Solanke-Mitchell~ING~ATA~~1997-9-14~187~D~83~84~19~2030
Marcos Senesi~Marcos Nicolás Senesi Barón~ARG~ZAG~~1997-5-10~185~E~82~83~5~
Richarlison~Richarlison de Andrade~BRA~ATA~~1997-5-10~184~D~82~82~9~2027
James Maddison~James Daniel Maddison~ING~MEI~~1996-11-23~175~D~82~82~10~2028
Archie Gray~Archie James Francis Gray~ING~VOL~MC,ZAG~2006-3-12~187~D~81~88~14~2030
Lucas Bergvall~Lucas Erik Holger Bergvall~SUE~MC~~2006-2-2~187~D~81~89~15~2031
Rodrigo Bentancur~Rodrigo Bentancur Colman~URU~VOL~MC~1997-6-25~187~D~81~81~30~2029
Tosin Adarabioyo~~ING~ZAG~~1997-9-24~196~D~80~80~4~
Mykhailo Mudryk~Mykhailo Petrovych Mudryk~UCR~PE~~2001-1-5~175~D~80~81~27~2027
Antonín Kinský~~TCH~GOL~~2003-3-13~190~D~80~80~31~2031
Mathys Tel~Mathys Henri Tel~FRA~ATA~~2005-4-27~183~D~79~83~11~2031
Dejan Kulusevski~~SUE~MEI~PE~2000-4-25~186~E~79~81~21~2028
Wilson Odobert~Wilson Serge Eric Odobert~FRA~PE~MEI~2004-11-28~182~D~79~82~28~2029
Andy Robertson~Andrew Henry Robertson~ESC~LE~~1994-3-11~178~E~78~79~3~
Ben Davies~Benjamin Thomas Davies~GAL~ZAG~LE~1993-4-24~181~E~74~75~33~2027
Martin Dúbravka~~SVK~GOL~~1989-1-15~190~D~70~71~39~
Sávio~Sávio Moreira de Oliveira~BRA~PD~~2004-4-10~176~~68~71~17~
Brandon Austin~Brandon Anthony Austin~EUA~GOL~~1999-1-8~188~D~61~62~40~2029
Jun'ai Byfield~Jun'ai De'Andre Ashlee Byfield~ING~ZAG~~2008-12-6~185~~57~67~67~2027
Luca Williams-Barnett~Luca James Williams-Barnett~ING~MEI~ATA~2008-10-1~179~D~56~66~68~`);
T('ATH', 83, 'Edin Terzić', `
Unai Simón~Unai Simón Mendibil~ESP~GOL~~1997-6-11~190~D~84~84~1~2029
Nico Williams~Nicholas Williams Arthuer~ESP~PE~PD~2002-7-12~181~D~84~85~10~
Mikel Jauregizar~Mikel Jauregizar Alboniga~ESP~MC~VOL~2003-11-13~177~D~83~83~18~2031
Oihan Sancet~Oihan Sancet Tirapu~ESP~MEI~~2000-4-25~188~D~82~82~8~2032
Dani Vivian~Daniel Vivian Moreno~ESP~ZAG~~1999-7-5~183~D~80~81~3~2032
Beñat Prados~Beñat Prados Díaz~ESP~MC~VOL~2001-2-8~180~D~79~79~6~2031
Iñaki Williams~Iñaki Williams Arthuer~GAN~PD~PE~1994-6-15~186~D~79~80~9~2028
Aymeric Laporte~Aymeric Jean Louis Gérard Alphonse Laporte~ESP~ZAG~~1994-5-27~191~E~79~79~14~2028
Aitor Paredes~Aitor Paredes Casamichana~ESP~ZAG~~2000-4-29~186~D~75~75~4~2029
Gorka Guruzeta~Gorka Guruzeta Rodríguez~ESP~ATA~~1996-9-12~188~D~74~74~11~2028
Álex Berenguer~Alejandro Berenguer Remiro~ESP~PE~MEI~1995-7-4~175~D~74~75~7~2027
Aritz Conde~~ESP~PE~~1998-10-7~~~74~75~35~
Robert Navarro~Roberto Navarro Muñoz~ESP~PD~PE~2002-4-12~178~D~73~74~23~2030
Jesús Areso~Jesús Areso Blanco~ESP~LD~~1999-7-2~182~D~72~73~12~2031
Iñigo Ruiz de Galarreta~Iñigo Ruiz de Galarreta Etxeberria~ESP~MC~~1993-8-6~175~D~72~73~16~2027
Alejandro Rego~Alejandro Rego Mora~ESP~MC~VOL~2003-6-11~192~D~72~72~20~2030
Álvaro Djaló~Álvaro Djaló Dias-Fernandes~GNB~PE~PD~1999-8-16~175~D~72~72~25~
Álex Padilla~Alejandro Padilla Pérez~MEX~GOL~~2003-9-1~190~D~71~72~13~2029
Yuri Berchiche~Yuri Berchiche Izeta~ESP~LE~~1990-2-10~181~E~71~72~17~2027
Hugo Rincón~Hugo Rincón Lumbreras~ESP~LD~~2003-1-27~183~D~70~72~15~
Beñat Gerenabarrena~Beñat Gerenabarrena Zendoia~ESP~VOL~~2003-3-29~173~~70~72~24~
Maroan Sannadi~Maroan Sannadi Harrouch~MAR~ATA~~2001-2-1~192~D~69~70~21~2029
Peio Canales~Peio Canales Urtasun~ESP~MEI~~2005-1-17~175~D~68~75~28~
Yeray Álvarez~Yeray Álvarez López~ESP~ZAG~~1995-1-24~182~D~65~65~5~2028
Nico Serrano~Nicolás Serrano Galdeano~ESP~PE~~2003-3-5~176~E~65~67~22~2028
Txus Vizcay~Jesús Vizcay Hurtado~ESP~ATA~~2005-8-5~186~~65~71~34~
Selton Sánchez~Selton Sued Sánchez Camilo~ESP~MC~VOL~2007-2-20~185~D~65~74~44~2029
Unai Egiluz~Unai Egiluz Arroyo~ESP~ZAG~~2002-3-19~186~D~58~58~~2028
Johaneko Louis-Jean~~FRA~LD~~2004-6-28~175~D~57~62~31~
Christian Imga~Christian Imga Mitogo~ESP~PE~~2009-2-17~190~~56~70~33~`);
T('ALA', 74, 'Quique Sánchez Flores', `
Antonio Sivera~Antonio Sivera Salvá~ESP~GOL~~1996-8-11~184~D~77~78~1~2027
Antonio Blanco~Antonio Blanco Conde~ESP~VOL~~2000-7-23~176~D~76~77~8~2027
Toni Martínez~Antonio Martínez López~ESP~ATA~~1997-6-30~187~D~75~76~11~2028
Lucas Boyé~Lucas Ariel Boyé~ARG~ATA~~1996-2-28~179~D~74~74~15~2029
Miguel Rodríguez~Miguel Rodríguez Vidal~ESP~PD~PE~2003-4-29~175~E~72~74~22~
Nahuel Tenaglia~Facundo Nahuel Tenaglia~ARG~LD~~1996-2-21~181~D~71~71~14~2029
Jonny Otto~Jonathan Castro Otto~ESP~LD~LE~1994-3-3~175~D~71~73~17~2027
Pablo Ibáñez~Pablo Ibáñez Lumbreras~ESP~MC~VOL~1998-9-20~179~D~71~72~19~2030
Nicolás Valentini~~ARG~ZAG~~2001-4-6~187~E~69~70~2~
Youssef Enríquez~Youssef Enríquez Lekhedim~MAR~LE~~2005-10-7~170~E~69~74~3~2029
Ander Guevara~Ander Guevara Lajo~ESP~MC~~1997-7-7~180~D~69~70~6~2027
Ángel Pérez~Ángel Pérez Hidalgo~ESP~PD~LD,PE~2002-6-8~183~D~69~70~7~2030
Carles Aleñá~Carles Aleñá Castillo~ESP~MC~~1998-1-5~180~E~69~70~10~2029
Abde Rebbach~Abderrahman Rebbach~AGL~PE~~1998-8-11~176~D~68~68~21~2028
Denis Suárez~Denis Suárez Fernández~ESP~MEI~~1994-1-6~178~D~67~68~4~
Ville Koski~Ville Aleksi Jukanpoika Koski~FIN~ZAG~~2002-1-27~185~D~65~66~16~
Facundo Garcés~Facundo Tomás Garcés~ARG~ZAG~~1999-9-5~191~D~63~63~5~2028
Carlos Protesoni~Carlos Nahuel Benavídez Protesoni~URU~VOL~MC~1998-3-30~185~D~63~64~23~2028
Hugo Novoa~Hugo Novoa Ramos~ESP~LD~PD~2003-1-24~182~D~63~64~12~
Xanet Olaiz~Xanet Olaiz Ibarzabal~ESP~ZAG~~2005-7-18~183~~62~69~27~
Mariano Díaz~Mariano Díaz Mejía~DOM~ATA~~1993-8-1~180~D~61~61~9~2027
Aitor Mañas~Aitor Mañas Buenadicha~ESP~ATA~~2003-1-5~181~E~60~61~20~2030
Izei Hernández~~ESP~PE~~2007-2-2~~~60~69~29~2030
Mikel Rodríguez~Mikel Rodríguez Ulacia~ESP~MC~~2002-4-3~175~D~59~60~18~
Adrián Rodríguez~Adrián Rodríguez Giménez~ARG~GOL~~2000-12-12~195~D~55~57~13~
Selu Diallo~Mamadou Selu Diallo~GUI~MC~MEI~2003-10-1~187~D~54~57~24~
Grégoire Świderski~Grégoire Jean Stanislas Świderski~CAN~GOL~~2005-10-5~190~D~52~55~31~2027`);
T('BAR', 93, 'Hansi Flick', `
Pedri~Pedro González López~ESP~MC~~2002-11-25~174~D~92~93~8~2030
Fermín López~Fermín López Marín~ESP~MEI~PE~2003-5-11~176~D~90~92~7~2031
Lamine Yamal~{{nowrap|Lamine Yamal Nasraoui Ebana}}~ESP~PD~~2007-7-13~178~E~90~96~10~2031
Raphinha~Raphael Dias Belloli~BRA~PE~ATA~1996-12-14~176~E~89~90~11~2028
Rodri~Rodrigo Hernández Cascante~ESP~VOL~~1996-6-22~190~D~87~88~16~
Jules Koundé~Jules Olivier Koundé~FRA~LD~ZAG~1998-11-12~181~D~87~88~23~2030
Anthony Gordon~Anthony Michael Gordon~ING~PE~~2001-2-24~183~D~87~88~17~
Dani Olmo~Daniel Olmo Carvajal~ESP~MEI~PD~1998-5-7~182~D~87~87~20~2030
Joan Garcia~Joan Garcia Pons~ESP~GOL~~2001-5-4~193~D~86~87~1~2031
Alejandro Balde~Alejandro Balde Martínez~ESP~LE~~2003-10-18~177~E~86~86~3~2028
Pau Cubarsí~Pau Cubarsí Paredes~ESP~ZAG~~2007-1-22~183~D~84~93~5~2029
Gerard Martín~Gerard Martín Langreo~ESP~ZAG~~2002-2-26~186~E~84~84~18~2028
Frenkie de Jong~~HOL~MC~VOL~1997-5-12~181~D~84~84~21~2029
Eric Garcia~Eric Garcia Martret~ESP~ZAG~VOL~2001-1-8~180~D~84~85~24~2031
Karim Adeyemi~Karim David Adeyemi~ALE~PD~PE~2002-1-18~180~E~84~86~14~
Gavi~Pablo Martín Páez Gavira~ESP~MC~~2004-8-5~174~D~82~85~6~2030
Gabriel Jesus~Gabriel Fernando de Jesus~BRA~ATA~~1997-4-3~175~D~80~80~9~
João Cancelo~João Pedro Cavaco Cancelo~POR~LD~LE~1994-5-27~181~D~79~80~2~
Marc Bernal~Marc Bernal Casas~ESP~VOL~~2007-5-26~193~E~79~89~22~2029
Andreas Christensen~Andreas Bødtker Christensen~DIN~ZAG~~1996-4-10~189~D~77~78~15~2028
Roony Bardghji~~SUE~PD~~2005-11-15~173~E~77~81~19~2029
Dominik Livaković~~CRO~GOL~~1995-1-9~188~D~76~77~25~
Brian Fariñas~Brian Fariñas Pérez~ESP~MC~~2006-2-9~180~~75~84~4~
Wojciech Szczęsny~Wojciech Tomasz Szczęsny~POL~GOL~~1990-4-18~195~D~73~74~13~2027
Hamza Abdelkarim~Hamza Mohamed Abdelkarim Elsayed Selim~EGI~ATA~~2008-1-1~182~D~70~80~29~
Xavi Espart~Xavier Espart Font~ESP~LD~LE,VOL~2007-5-21~175~D~68~79~12~2028
Jesse Bisiwu~Jesse Eugen Kwabena Bisiwu~BEL~PE~~2008-1-22~185~~67~79~27~`);
T('CEL', 80, 'Claudio Giráldez', `
Javi Rodríguez~Javier Rodríguez Galiano~ESP~ZAG~LD~2003-6-26~178~D~80~80~20~2028
Ilaix Moriba~Moriba Kourouma Kourouma~GUI~MC~~2003-1-19~185~D~79~79~6~2029
Miguel Román~Miguel Román González~ESP~MC~~2002-12-26~178~D~79~79~8~2028
Ionuț Radu~Ionuț Andrei Radu~ROM~GOL~~1997-5-28~188~D~79~79~13~2029
Williot Swedberg~Williot Theo Swedberg~SUE~PE~MEI~2004-2-1~185~D~79~83~19~2029
Sergio Carreira~Sergio Carreira Vilariño~ESP~LD~~2000-10-13~170~D~77~77~5~2029
Ferran Jutglà~Ferran Jutglà Blanch~ESP~PD~~1999-2-1~175~D~76~77~9~2029
Altay Bayındır~~TUR~GOL~~1998-4-14~198~D~75~75~1~2027
Hugo Álvarez~Hugo Álvarez Antúnez~ESP~PE~~2003-7-2~176~D~75~78~23~2028
Couhaib Driouech~~MAR~PE~~2002-4-17~175~D~75~75~24~
Carl Starfelt~Carl Anders Theodor Starfelt~SUE~ZAG~~1995-6-1~185~D~74~75~2~2027
Borja Iglesias~Borja Iglesias Quintas~ESP~ATA~~1993-1-17~187~D~74~75~7~2027
Iago Aspas~Iago Aspas Juncal~ESP~ATA~~1987-8-1~176~E~74~75~10~2027
Aleix Febas~Aleix Febas Pérez~ESP~MC~~1996-2-2~172~D~74~74~14~
Javi Rueda~Javier Rueda García~ESP~LD~~2002-5-8~177~D~73~74~17~2029
Marcos Alonso~Marcos Alonso Mendoza~ESP~ZAG~~1990-12-28~188~E~72~73~3~2028
Sebastián Cáceres~Sebastián Enzo Cáceres Ramos~URU~ZAG~~1999-8-18~180~D~72~72~21~
Jones El-Abdellaoui~~MAR~PD~PE~2006-1-12~184~D~72~81~39~2029
Abdoulaye Faye~~SEN~ZAG~~2004-9-22~191~E~71~75~4~2027
Pablo Durán~Pablo Durán Fernández~ESP~ATA~~2001-5-25~176~D~71~71~11~2028
Álvaro Núñez~Álvaro Núñez Cobo~ESP~LD~~2000-7-7~177~D~71~72~15~2030
Javi Galán~Javier Galán Gil~ESP~LE~PE~1994-11-19~172~E~70~71~22~
Yoel Lago~Yoel Lago Amil~ESP~ZAG~VOL~2004-3-25~185~D~70~73~18~2029
Iván Villar~Iván Villar Martínez~ESP~GOL~~1997-7-9~183~D~65~66~25~2027
Hugo González~Hugo González Sotos~ESP~PD~PE~2003-2-7~181~D~56~58~16~2028`);
T('DEP', 74, 'Antonio Hidalgo', `
Marc Casadó~Marc Casadó Torras~ESP~VOL~~2003-9-14~171~D~80~81~6~2027
José María Giménez~José María Giménez de Vargas~URU~ZAG~~1995-1-20~185~D~78~79~20~2027
Pierre-Emerick Aubameyang~Pierre-Emerick Emiliano François Aubameyang~GAB~ATA~~1989-6-18~187~D~77~77~7~
Leo Román~Leonardo Román Riquelme~ESP~GOL~~2000-7-6~189~D~75~75~13~
Adama Traoré~Adama Traoré Diarra~ESP~PD~~1996-1-25~178~D~75~75~24~
Angeliño~José Ángel Esmorís Tasende~ESP~LE~~1997-1-4~175~E~72~73~17~2027
Álvaro Fernández~Álvaro Fernández Llorente~ESP~GOL~~1998-4-13~185~D~71~72~25~
Lucas Noubi~Lucas Dominique Noubi Ngnokam~BEL~ZAG~~2005-1-15~180~D~68~73~4~
Jonathan Asp Jensen~~DIN~MEI~~2006-1-14~182~D~68~74~18~
Ximo Navarro~Joaquín Navarro Jiménez~ESP~LD~~1990-1-23~176~D~68~69~23~
Adrià Altimira~Adrià Altimira Reynaldos~ESP~LD~PD~2001-3-28~170~D~67~68~2~
Giacomo Quagliata~~ITA~LE~~2000-2-19~180~E~66~67~12~
Arnau Comas~Arnau Comas Feixas~ESP~ZAG~~2000-4-11~191~D~65~66~3~
Yeremay Hernández~Yeremay Hernández Cubas~ESP~PE~~2002-12-10~169~~65~66~10~
Germán Parreño~Germán Parreño Boix~ESP~GOL~~1993-2-16~189~D~64~64~1~
Riki Rodríguez~Ricardo Rodríguez Gil Carcedo~ESP~MC~~1997-9-25~175~~64~65~14~
Dani Barcia~Daniel Barcia Rama~ESP~ZAG~~2003-1-19~186~~63~65~5~
Diego Villares~Diego Villares Yáñez~ESP~VOL~~1996-6-17~189~~63~63~8~
Lorenzo Amatucci~~ITA~VOL~MC~2004-2-5~172~D~62~66~16~
Mario Soriano~Mario Soriano Carreño~ESP~PE~PD~2002-4-22~163~D~62~62~21~
Miguel Loureiro~Miguel Loureiro Ameijenda~ESP~LD~~1996-11-21~175~~61~61~15~
Bil Nsongo~Bil Dornol Nsongo Tonfack~CAM~PD~~2004-9-21~182~~61~66~32~
David Mella~David Mella Boullón~ESP~PD~~2005-5-23~171~~60~66~11~
Luismi Cruz~Luis Miguel Cruz Hernández~ESP~PD~~2001-5-23~166~E~60~60~19~
Bright Ede~~POL~ZAG~~2007-2-18~193~E~56~65~22~
Zakaria Eddahchouri~~HOL~ATA~MEI~2000-5-11~187~D~48~48~9~`);
T('ELC', 74, 'José Antonio Contreras', `
Facundo Buonanotte~Facundo Valentín Buonanotte~ARG~MEI~PD~2004-12-23~176~E~76~78~10~2027
Kevin Lomónaco~Kevin Joel Lomónaco~ARG~ZAG~~2002-1-8~192~D~75~75~15~
Germán Valera~Germán Valera Karabinaite~ESP~PE~PD~2002-3-16~170~E~73~74~11~2027
Roy Revivo~~ISR~LE~~2003-5-22~185~E~72~72~3~
Ezequiel Ponce~Ezequiel Ponce Martínez~ARG~ATA~~1997-3-29~181~D~72~73~9~
Martim Neto~Martim Carvalho Neto~POR~MC~MEI~2003-1-14~185~D~71~74~16~2028
Marc Aguado~Marc Aguado Pallarés~ESP~VOL~MC~2000-2-22~178~E~70~71~8~2027
Víctor Chust~Víctor Chust García~ESP~ZAG~~2000-3-5~184~D~70~71~23~2029
Fer Niño~Fernando Niño Rodríguez~ESP~ATA~~2000-10-24~191~D~69~70~14~
Thomas Lemar~Thomas Benoît Lemar~FRA~MEI~MC,PE~1995-11-12~171~E~69~70~18~2027
Buba Sangaré~Aboubacar Sangaré Traoré~ESP~LD~~2007-8-6~183~D~68~78~2~
Federico Redondo~Federico Redondo Solari~ARG~VOL~~2003-1-18~188~D~68~70~5~2030
Tete Morente~José Antonio Morente Oliva~ESP~PE~PD~1996-12-4~180~D~68~68~20~
Lucas Cepeda~Lucas Antonio Cepeda Barturen~CHI~PE~PD~2002-10-31~177~E~68~69~21~2030
Grady Diangana~Grady George Diangana~RDC~PD~MEI~1998-4-19~180~E~67~68~19~2027
Gonzalo Villar~Gonzalo Villar del Fraile~ESP~MC~~1998-3-23~181~D~66~67~12~
Alejandro Iturbe~Alejandro Iturbe Encabo~ESP~GOL~~2003-9-2~186~D~66~67~13~2029
Rubén Sánchez~Rubén Sánchez Sáez~ESP~LD~~2001-2-4~185~D~66~68~22~
Abiel Osorio~Abiel Alessio Osorio~ARG~ATA~~2002-6-13~182~D~65~66~24~
Pedro Bigas~Pedro Bigas Rigo~ESP~ZAG~~1990-5-15~181~E~64~65~6~2027
Matía Barzić~Matía Barzic Gutiérrez~CRO~ZAG~~2004-5-31~190~~63~68~26~
Yago Santiago~Yago de Santiago Alonso~ESP~PE~PD~2003-4-15~180~D~63~64~7~2027
Matías Dituro~Matías Ezequiel Dituro Curto~ARG~GOL~~1987-5-8~191~D~61~62~1~2027
Adam Boayar~Adam Boayar Benaisa~MAR~ATA~MEI~2005-10-13~180~D~60~65~32~2027
Ali Houary~Ali Houary Jeddoub~MAR~ATA~MEI,PD~2005-8-5~178~D~59~64~29~2028
Javi Morcillo~Javier Morcillo Rodrigálvarez~ESP~MC~~2006-3-15~183~D~59~67~47~
Josan~José Antonio Ferrández Pomares~ESP~PD~~1989-12-3~175~D~58~58~17~
Bambo Diaby~Bambo Diaby Diaby~ESP~ZAG~~1997-12-17~188~D~57~57~4~2027`);
T('ESP', 77, 'Eder Sarabia', `
Quilindschy Hartman~~HOL~LE~~2001-11-14~185~E~79~80~3~2027
Omar El Hilali~Omar El Hilali Khayat~MAR~LD~~2003-9-12~183~D~79~80~23~2027
Urko González de Zárate~Urko González de Zárate Quirós~ESP~VOL~ZAG~2001-3-20~189~D~77~78~4~2030
Roberto Fernández~Roberto Fernández Jaén~ESP~ATA~~2002-7-3~183~D~76~77~9~2031
Tyrhys Dolan~~ING~PD~PE,ATA~2001-12-28~170~D~76~77~24~2028
Javi Puado~Javier Puado Díaz~ESP~PE~PD~1998-5-25~177~D~75~75~7~2030
Bryan Zaragoza~Bryan Zaragoza Martínez~ESP~PE~MEI~2001-9-9~164~D~75~76~15~2027
Edu Expósito~Eduardo Expósito Jaén~ESP~MC~~1996-8-1~178~D~74~74~8~2027
Pol Lozano~Pol Lozano Vizuete~ESP~MC~~1999-10-6~176~D~73~73~10~2027
Vanja Drkušić~~SVN~ZAG~~1999-10-30~188~D~72~73~16~2027
Gabriel Moscardo~Gabriel Silva Moscardo de Salles~BRA~VOL~~2005-9-28~185~D~72~77~20~2027
Andoni Gorosabel~Andoni Gorosabel Espinosa~ESP~LD~~1996-8-4~174~D~71~71~2~2027
Clemens Riedel~~ALE~ZAG~~2003-7-19~186~D~71~71~5~2029
Unai Nuñez~Unai Nuñez Gestoso~ESP~ZAG~~1997-1-30~186~D~71~71~14~2027
Leandro Cabrera~Leandro Daniel Cabrera Sasía~URU~ZAG~~1991-6-17~190~E~70~70~6~2027
Marko Dmitrović~~SER~GOL~~1992-1-24~194~E~70~71~13~2028
Kike García~Enrique García Martínez~ESP~ATA~~1989-11-25~186~D~69~70~19~2027
Pere Milla~Pere Milla Peña~ESP~PE~PD~1992-9-23~184~E~69~69~11~2027
Jofre Carreras~Jofre Carreras Pagès~ESP~PD~PE~2001-6-17~173~D~69~71~17~2029
Marcos Fernández~Marcos Fernández Sánchez~ESP~ATA~~2003-5-17~176~D~62~63~18~
Javi Hernández~Francisco Javier Hernández Coarasa~ESP~MEI~~2004-1-30~182~E~60~63~28~2028
Rafel Bauzà~Rafel Bauzà Sureda~ESP~MC~MEI~2005-1-31~183~D~60~68~26~2028
Roger Hinojo~Roger Hinojo Estrada~ESP~LE~~2005-2-21~180~E~59~66~21~2030
Ángel Fortuño~Ángel Fortuño Viñas~ESP~GOL~~2001-10-5~183~D~58~59~1~2030
Álex Calatrava~Álex Calatrava Torrado~ESP~PD~~2000-6-22~175~E~54~54~22~`);
T('LEV', 73, 'Luís Castro', `
Karl Etta Eyong~Karl Edouard Blaise Etta Eyong~CAM~ATA~~2003-10-14~181~D~79~80~21~2029
Petar Ratkov~~SER~ATA~~2003-8-18~193~D~76~78~10~2027
Mathew Ryan~Mathew David Ryan~AUS~GOL~~1992-4-8~184~D~75~76~13~
Iván Romero~Iván Romero de Ávila Araque~ESP~ATA~~2001-4-10~172~D~75~76~9~2028
Manu Sánchez~Manuel Sánchez de la Peña~ESP~LE~~2000-8-24~179~E~73~73~23~2027
Hugo Sotelo~Hugo Sotelo Gómez~ESP~MC~~2003-12-19~180~D~72~73~5~2027
Adrián Dela~Adrián de la Fuente Barquilla~ESP~ZAG~~1999-2-26~179~D~71~71~4~2027
Jeremy Toljan~Jeremy Isaiah Richard Toljan~ALE~LD~~1994-8-8~182~D~71~72~22~2027
Thiago Fernández~Thiago Cruz Fernández~ARG~PE~~2004-4-3~175~D~71~75~24~2027
Aïssa Mandi~~AGL~ZAG~~1991-10-22~184~D~70~71~2~
Roger Brugué~Roger Brugué Ayguade~ESP~PE~~1996-11-4~173~E~69~69~7~2028
Jon Ander Olasagasti~Jon Ander Olasagasti Imizcoz~ESP~MC~VOL~2000-8-16~176~E~68~69~8~2028
Pablo Campos~Pablo Cuñat Campos~ESP~GOL~~2002-4-28~188~D~67~68~1~2027
Axel Tape~Axel Tape-Kobrissa~FRA~ZAG~~2000-7-17~180~~66~67~16~2027
Víctor García~Víctor García Raja~ESP~PD~LD~1997-9-16~175~D~66~66~17~2027
Oriol Rey~Oriol Rey Erenas~ESP~VOL~ZAG~1998-2-25~177~E~66~68~20~2027
Enzo Bardeli~~FRA~VOL~~2001-4-11~172~~65~65~18~
Ifeanyi Ndukwe~Ifeanyi Arthur Ndukwe~AUT~ZAG~~2008-3-3~198~D~64~74~3~2027
Jorge Cabello~Jorge Cabello Trujillo~ESP~ZAG~~2004-4-25~180~E~64~69~14~2028
Paco Cortés~Francisco Cortés García~ESP~PE~~2007-8-11~178~D~61~71~27~2028
Yanis Musuayi~Yanis Kasonga Musuayi~BEL~PD~~2007-6-26~190~~60~70~11~
Dani Requena~Daniel Requena Sánchez~ESP~MC~VOL~2004-2-12~186~D~57~60~6~2027
Marc Santos~Marc Santos Gavilán~ESP~LE~~2010-11-9~~~54~66~33~
Nacho Pérez~Nacho Pérez Gómez~ESP~LD~~2008-8-29~176~D~51~63~29~2028
Álex Primo~Alejandro Primo Hernández~ESP~GOL~~2004-7-10~187~D~50~51~32~2028`);
T('MLG', 70, '', `
Jens Cajuste~Jens-Lys Michel Cajuste~SUE~VOL~MC~1999-8-10~188~D~75~76~2~2027
Adam Aznou~Adam Aznou Ben Cheikh~MAR~LE~~2006-6-2~178~E~71~78~39~2027
Fernando Calero~Fernando Calero Villa~ESP~ZAG~~1995-9-14~183~D~70~70~20~
Pablo Martínez~Pablo Martínez Andrés~ESP~MC~VOL~1998-2-22~182~D~69~70~18~
Juan Cruz~Juan Cruz Díaz Espósito~ESP~PE~~2000-4-25~177~E~69~70~19~2027
Carlos Dotor~Carlos Dotor González~ESP~MC~VOL~2001-3-15~180~D~67~67~8~2027
José Salinas~José Salinas Morán~ESP~LE~~2000-9-30~179~E~67~67~12~2027
Carlos Puga~Carlos Francisco Puga Medina~ESP~LD~~2000-11-26~175~~65~66~3~
Julen Lobete~Julen Lobete Cienfuegos~ESP~ATA~PD~2000-9-18~177~D~65~66~24~
Juan Berrocal~Juan Berrocal González~ESP~ZAG~~1999-2-5~184~D~65~67~25~
Alfonso Herrero~Alfonso Herrero Peinador~ESP~GOL~~1994-4-21~183~~64~65~1~
Ramón Enríquez~Ramón Enríquez Rodríguez~ESP~MEI~~2001-4-19~173~~64~64~6~
Ángel Recio~Ángel Recio Gutiérrez~ESP~ZAG~~2003-1-5~185~~64~68~15~
Haitam Abaida~Haitam Abaida El Achhab~MAR~PD~~2002-6-1~172~~63~63~7~
David Larrubia~David Larrubia Romano~ESP~MEI~~2002-4-20~172~~63~63~10~
Joaquín Muñoz~Joaquín Muñoz Benavides~ESP~PD~~1999-3-10~173~D~63~64~11~
Rafa~Rafael Rodríguez Ruiz~ESP~MC~~2003-7-10~180~~63~67~14~
Dani Lorenzo~Daniel Lorenzo Guerrero~ESP~MEI~~2003-4-5~176~~63~68~22~
Einar Galilea~Einar Galilea Azaceta~ESP~ZAG~~1994-5-22~184~E~62~62~4~
Chupete~Carlos Ruiz Rubio~ESP~ATA~~2004-8-24~185~~61~65~9~
Diego Murillo~Diego Murillo Domínguez~ESP~ZAG~~2001-3-14~179~~60~60~16~
Eneko Jauregi~Eneko Jauregi Escobar~ESP~ATA~~1996-7-13~184~~60~61~17~
Carlos López~Carlos López Nogueras~ESP~GOL~~2004-11-13~183~~59~64~13~
Rafita~Rafael Garrido Hierro~ESP~LD~~2004-11-9~170~~58~61~31~
Adrián Niño~Adrián Niño Heredia~ESP~ATA~~2004-6-19~185~D~58~60~21~
Aarón Ochoa~Aaron Ochoa Moloney~IRL~MEI~~2007-4-18~167~~57~68~35~
Álex Pastor~Álex Pastor Carayol~ESP~ZAG~~1999-10-1~185~D~56~57~5~
Izan Merino~Izan Merino Rodríguez~ESP~VOL~~2006-4-15~182~~55~62~23~`);
T('OSA', 77, 'Jagoba Arrasate', `
Enzo Boyomo~Flavien Enzo Thiédort Boyomo~CAM~ZAG~~2001-10-7~184~D~79~80~22~2029
Sergio Herrera~Sergio Herrera Pirón~ESP~GOL~~1993-6-5~192~D~76~78~1~2028
Ante Budimir~~CRO~ATA~~1991-7-22~190~E~76~78~17~2027
Romain Del Castillo~~FRA~PD~MEI~1996-3-29~172~E~76~76~20~
Aimar Oroz~Aimar Oroz Huarte~ESP~MEI~~2001-11-27~177~D~75~75~10~2029
Jon Moncayola~Jon Moncayola Tollar~ESP~MC~~1998-5-13~189~D~74~75~7~2031
Lucas Torró~Lucas Torró Marset~ESP~VOL~MC~1994-7-19~188~D~72~73~6~2027
Alejandro Catena~Alejandro Catena Marugán~ESP~ZAG~~1994-10-28~194~D~72~73~24~2028
Valentin Rosier~Valentin André Henri Rosier~FRA~LD~~1996-8-19~175~D~71~71~19~2028
Rubén García~Rubén García Santos~ESP~PD~~1993-7-14~171~E~71~71~14~2027
Jorge Herrando~Jorge Herrando Oroz~ESP~ZAG~~2001-2-28~190~E~70~71~5~2030
Raúl Moro~Raúl Moro Prescoli~ESP~PE~~2002-12-5~169~D~70~71~18~2031
Abel Bretones~Abel Bretones Cruz~ESP~LE~~2000-8-21~188~E~70~70~23~2029
Raúl García~Raúl García de Haro~ESP~ATA~~2000-11-3~192~D~69~70~9~2031
Aitor Fernández~Aitor Fernández Abarisketa~ESP~GOL~~1991-5-3~182~D~69~70~13~2027
Moi Gómez~Moisés Gómez Bordonado~ESP~MEI~~1994-6-23~176~D~69~70~16~2027
Diego Rico~Diego Rico Salguero~ESP~LE~~1993-2-23~180~E~68~69~15~
Iker Muñoz~Iker Muñoz Cameros~ESP~VOL~~2002-11-5~179~D~67~68~8~2030
Kike Barja~Enrique Barja Afonso~ESP~PD~PE~1997-4-1~178~D~66~67~11~2028
Jonathan Dubasin~~BEL~PD~~2000-2-2~180~~66~66~21~
Asier Osambela~Asier Osambela Larraya~ESP~MC~~2004-10-30~186~D~62~66~29~2029
Iñigo Arguibide~Iñigo Arguibide Goñi~ESP~LD~~2005-4-19~178~D~60~64~27~2027
Mauro Echegoyen~Mauro Echegoyen Berrozpe~ESP~MC~VOL~2005-3-3~172~~58~63~26~2028
Rockson Yeboah~Afriyie Yeboah Rockson~GAN~ZAG~~2004-8-2~190~D~55~58~48~`);
T('RSA', 73, 'José Alberto', `
Julen Agirrezabala~Julen Agirrezabala Astúlez~ESP~GOL~~2000-12-26~187~E~77~78~13~2027
Sergio Canales~Sergio Canales Madrazo~ESP~MEI~~1991-2-16~176~E~77~78~20~
Jeanuël Belocian~Jeanuël Merick Belocian~FRA~ZAG~~2005-2-17~182~E~76~81~24~2027
Yassir Zabiri~Mohamed Yassir Zabiri~MAR~ATA~PE~2005-2-23~182~E~74~80~21~2027
Aarón Martín~Aarón Martín Caricol~ESP~LE~~1997-4-22~180~E~73~74~3~
Matteo Prati~~ITA~VOL~~2003-12-28~185~D~73~74~18~2027
André Almeida~Domingos André Ribeiro Almeida~POR~MEI~MC~2000-5-30~172~D~73~74~8~2027
Pablo García~Pablo García Fernández~ESP~PD~PE~2006-6-13~172~E~72~80~15~
Iván Martín~Iván Martín Núñez~ESP~MC~~1999-2-14~178~E~72~73~23~
Asier Villalibre~Asier Villalibre Molina~ESP~ATA~~1997-9-30~184~E~69~70~12~
Giorgi Guliashvili~~GEO~ATA~PE~2001-9-5~179~D~68~70~7~
Iñigo Vicente~Iñigo Vicente Elorduy~ESP~PE~PD~1998-1-6~178~D~66~67~10~
Íñigo Sainz-Maza~Íñigo Sainz-Maza Serna~ESP~MEI~~1998-6-16~181~~66~67~6~
Álvaro Mantilla~Álvaro Mantilla Pérez~ESP~ZAG~~2000-5-9~184~~64~64~2~
Pedro Felipe~Pedro Felipe de Jesus Gomes~BRA~ZAG~~2004-5-23~190~D~64~68~22~
Andrés Martín~Andrés Martín García~ESP~ATA~PD~1999-7-11~170~E~63~64~11~
Maguette Gueye~~SEN~VOL~~2002-12-30~188~~62~62~14~
Manu Hernando~José Manuel Hernando Riol~ESP~ZAG~~1998-7-19~183~D~61~61~4~
Facundo González~Facundo González Molino~URU~ZAG~~2003-6-6~193~E~61~63~16~
Juan Carlos Arana~Juan Carlos Arana Gómez~ESP~ATA~PE~2000-2-8~178~D~59~60~9~
Iker Luque~Iker Luque Sierra~ESP~PD~~2005-6-5~168~D~59~65~19~
Pablo Ramón~Pablo Ramón Parra~ESP~ZAG~~2001-6-30~185~D~58~58~5~
Simon Eriksson~Simon Olof Eriksson~SUE~GOL~~2006-4-24~195~D~57~64~1~
Jorge Salinas~Jorge Salinas Viadero~ESP~ZAG~LE~2007-4-3~181~~56~66~17~`);
T('BET', 82, 'Manuel Pellegrini', `
Antony~Antony Matheus dos Santos~BRA~PD~~2000-2-24~172~E~84~86~7~2030
Abde Ezzalzouli~Abdessamad Ezzalzouli~MAR~PE~~2001-12-17~177~D~84~85~10~2029
Natan~Natan Bernardo de Souza~BRA~ZAG~~2001-2-6~188~E~82~83~4~2030
Troy Parrott~Troy Daniel Parrott~IRL~ATA~~2002-2-4~185~D~82~83~19~
Cucho Hernández~Juan Camilo Hernández Suárez~COL~ATA~PE~1999-4-20~175~D~80~81~9~2030
Álvaro Valles~Álvaro Valles Rosa~ESP~GOL~~1997-7-25~192~D~77~78~1~2030
Pablo Fornals~Pablo Fornals Malla~ESP~MC~MEI~1996-2-22~178~D~77~77~8~2029
Valentín Gómez~Diego Valentín Gómez~ARG~ZAG~~2003-6-26~180~E~77~78~16~2030
Giovanni Lo Celso~Giovani Lo Celso~ARG~MEI~~1996-4-9~177~E~77~78~20~2028
Fran García~Francisco José García Torres~ESP~LE~~1999-8-14~169~E~76~78~11~
Nelson Deossa~Nelson Alexander Deossa Suárez~COL~MC~~2000-2-6~185~E~76~77~18~2030
Isco~Francisco Román Alarcón Suárez~ESP~MEI~PE~1992-4-21~176~D~76~77~22~2028
Dani Ceballos~Daniel Ceballos Fernández~ESP~MC~~1996-8-7~179~D~76~77~25~
Álvaro Fidalgo~Álvaro Fidalgo Fernández~MEX~MC~~1997-4-9~174~D~74~75~15~
Diego Llorente~Diego Javier Llorente Ríos~ESP~ZAG~~1993-8-16~186~D~73~74~3~2028
Facundo Bernal~Facundo Bernal Cruz~URU~VOL~~2003-8-21~189~D~73~76~6~
Marc Roca~Marc Roca Junqué~ESP~VOL~~1996-11-26~184~E~73~73~21~2029
Aitor Ruibal~Aitor Ruibal García~ESP~PD~LD,PE~1996-3-22~180~D~73~74~24~2028
Diego Conde~Diego José Conde Alcolado~ESP~GOL~~1998-10-28~188~D~72~72~13~2027
Junior Firpo~Héctor Junior Firpo Adames~DOM~LE~~1996-8-22~184~E~72~73~23~2028
Héctor Bellerín~Héctor Bellerín Moruno~ESP~LD~LE~1995-3-19~178~D~71~72~2~2028
Rodrigo Riquelme~Rodrigo Riquelme Reche~ESP~PE~PD,MEI~2000-4-2~174~D~71~71~17~2030
Marc Bartra~Marc Bartra Aregall~ESP~ZAG~~1991-1-15~184~D~70~71~5~2027
Ángel Ortiz~Ángel Ortiz Monterrey~ESP~LD~~2004-7-25~167~D~70~74~12~2029
Iker Losada~Iker Losada Aragunde~ESP~ATA~MEI~2001-8-1~175~D~66~67~14~`);
T('RSO', 83, 'Pellegrino Matarazzo', `
Jon Gorrotxategi~Jon Gorrotxategi Etxaniz~ESP~VOL~~2002-9-2~177~D~82~82~4~2030
Mikel Oyarzabal~Mikel Oyarzabal Ugarte~ESP~ATA~PE~1997-4-21~181~E~82~84~10~2028
Álex Remiro~Alejandro Remiro Gargallo~ESP~GOL~~1995-3-24~192~D~81~81~1~2027
Ander Barrenetxea~Ander Barrenetxea Muguruza~ESP~PE~~2001-12-27~175~D~80~81~7~2030
Takefusa Kubo~~JAP~PD~~2001-6-4~173~E~80~81~14~2029
Jon Aramburu~Jon Mikel Aramburu Mejías~VEN~LD~~2002-7-23~176~D~79~79~2~2030
Jon Martín~Jon Martín Vicente~ESP~ZAG~~2006-4-23~186~D~79~87~6~2031
Orri Óskarsson~Orri Steinn Óskarsson~ISL~ATA~~2004-8-29~185~D~79~82~9~2030
Sergio Gómez~Sergio Gómez Martín~ESP~LE~~2000-9-4~171~E~79~79~17~2030
Mamadou Sarr~~SEN~ZAG~~2005-8-29~194~D~79~85~19~2027
Beñat Turrientes~Beñat Turrientes Imaz~ESP~MC~VOL~2002-1-31~181~D~76~76~8~2030
Carlos Soler~Carlos Soler Barragán~ESP~MC~VOL~1997-1-2~180~D~76~76~18~2029
Arsen Zakharyan~Arsen Norayrovich Zakharyan~RUS~MEI~~2003-5-26~183~D~76~77~23~2029
Luka Sučić~~CRO~MC~MEI~2002-9-8~185~E~76~78~24~2029
Héctor Fort~Héctor Fort García~ESP~LD~~2006-8-2~185~D~75~82~22~
Gonçalo Guedes~Gonçalo Manuel Ganchinho Guedes~POR~PE~~1996-11-29~179~D~75~76~11~2028
Igor Zubeldia~Igor Zubeldia Elorza~ESP~ZAG~VOL~1997-3-30~180~D~74~74~5~2029
Pablo Marín~Pablo Marín Tejada~ESP~MEI~MC~2003-7-3~178~D~74~76~15~2029
Yangel Herrera~Yangel Clemente Herrera Ravelo~VEN~MC~MEI~1998-1-7~184~D~73~75~21~
Jon Pacheco~Jon Pacheco Dozagarat~ESP~ZAG~~2001-1-8~184~E~72~74~16~
Job Ochieng~Job Nguono Ochieng~QUE~PD~ATA~2003-1-17~185~D~70~72~12~2028
Aihen Muñoz~Aihen Muñoz Capellán~ESP~LE~PE~1997-8-16~175~E~69~69~3~2027
Unai Marrero~Unai Marrero Larrañaga~ESP~GOL~~2001-10-9~189~D~65~66~13~2030
Álvaro Odriozola~Álvaro Odriozola Arzallus~ESP~LD~~1995-12-14~175~D~64~65~20~2029`);
T('SEV', 80, 'Luis García Plaza', `
Youssouf Fofana~~FRA~VOL~MC~1999-1-10~185~D~81~82~24~2027
Lucien Agoumé~Lucien Jefferson Agoumé~FRA~VOL~~2002-2-9~188~D~79~79~6~2028
Kike Salas~Enrique Jesús Salas Valiente~ESP~ZAG~~2002-4-23~185~E~78~79~4~2029
Lucas Stassin~Lucas Frédéric Stassin~BEL~ATA~~2004-11-29~184~D~78~80~19~2027
Rubén Vargas~Rubén Estephan Vargas Martínez~SUI~PE~MEI~1998-8-5~177~D~77~78~11~2029
José Ángel Carmona~José Ángel Carmona Navarro~ESP~LD~ZAG~2002-1-29~183~D~77~78~22~2028
Odysseas Vlachodimos~~GRE~GOL~~1994-4-26~188~D~76~76~1~2027
Félix Correia~Félix Alexandre Andrade Sanches Correia~POR~PE~~2001-1-22~180~D~76~78~20~2027
Gabriel Suazo~Gabriel Alonso Suazo Urbina~CHI~LE~~1997-8-9~178~E~74~75~17~2028
Andrés Castrín~Andrés López Gallo~ESP~ZAG~~2003-5-26~188~D~73~76~5~2027
Juan Iglesias~Juan Antonio Iglesias Sánchez~ESP~LD~~1998-7-3~185~D~72~74~2~
Isaac Romero~Isaac Romero Bernal~ESP~ATA~PE~2000-5-18~183~E~72~74~16~2028
Chidera Ejuke~~NIG~PE~~1998-1-2~176~D~72~72~21~2027
Giorgi Kochorashvili~~GEO~MC~~1999-6-29~178~D~71~72~8~
Marcão~Marcos do Nascimento Teixeira~BRA~ZAG~~1996-6-5~185~E~70~70~23~2028
Fran González~Francisco Javier González Pérez~ESP~GOL~~2005-6-24~199~D~69~71~13~
Fábio Cardoso~Fábio Rafael Rodrigues Cardoso~POR~ZAG~~1994-4-19~187~D~69~70~15~2028
Jon Guridi~Jon Guridi Aldalur~ESP~MC~MEI~1995-2-28~179~E~69~70~18~
Alfon González~Alfonso González Martínez~ESP~PE~PD~1999-5-4~172~~69~70~7~
Peque Fernández~Gerard Fernández Castellano~ESP~ATA~MEI~2002-10-4~172~D~69~70~10~2028
Robbie Ure~Robert Philip Thomas Ure~ESC~ATA~~2004-2-24~189~D~67~71~9~
Arouna Sangante~~SEN~ZAG~LD~2003-4-4~189~~67~69~12~
Manu Bueno~Manuel Bueno Sebastián~ESP~MC~~2004-7-27~178~E~64~68~14~2027
Julio Díaz~Julio Díaz del Romo~ESP~LE~~2005-1-10~170~E~63~70~3~
Miguel Sierra~Miguel Ángel Sierra Ortega~ESP~PD~~2004-7-14~181~E~55~58~30~2029
Rafa Romero~~ESP~GOL~~2003-8-7~190~E~47~48~33~2027`);
T('VAL', 79, 'Javier Aguirre', `
Javi Guerra~Javier Guerra Moreno~ESP~MC~~2003-5-13~188~D~82~84~8~2029
Harvey Elliott~Harvey Daniel James Elliott~ING~MEI~~2003-4-4~170~E~80~81~10~2027
Hugo Duro~Hugo Duro Perales~ESP~ATA~~1999-11-10~177~E~77~79~9~2028
César Tárrega~César Tárrega Requeni~ESP~ZAG~~2002-2-26~194~D~76~76~5~2030
Diego López~Diego López Noguerol~ESP~PD~ATA~2002-5-13~172~D~76~76~16~2029
Arnau Martínez~Arnau Martínez López~ESP~LD~ZAG~2003-4-25~182~D~76~78~22~
Stole Dimitrievski~Stole Dimitrievski Столе Димитриевски~MKD~GOL~~1993-12-25~190~D~75~76~1~2028
Guido Rodríguez~~ARG~VOL~~1994-4-12~185~D~75~75~2~
Pepelu~José Luis García Vayá~ESP~VOL~MC~1998-8-11~185~D~75~76~18~2028
Justin de Haas~~HOL~ZAG~LE~2000-2-1~194~E~74~75~12~
José Gayà~José Luis Gayà Peña~ESP~LE~~1995-5-25~172~E~74~75~14~2027
Filip Ugrinić~~SUI~MC~~1999-1-5~184~D~73~74~23~
José Copete~José Manuel Arias Copete~ESP~ZAG~~1999-10-10~192~E~72~74~3~2029
Umar Sadiq~Umar Sadiq Mesbah~NIG~ATA~~1997-2-2~192~D~72~73~6~2028
Jesús Vázquez~Jesús Vázquez Alcalde~ESP~LE~~2003-1-2~182~E~71~72~21~2028
Luis Rioja~Luis Jesús Rioja González~ESP~PD~PE~1993-10-16~176~E~71~72~11~2027
Arnaut Danjuma~Arnaut Danjuma Groeneveld~HOL~PE~ATA~1997-1-31~178~D~70~70~7~2028
Pablo Maffeo~Pablo Carmine Maffeo Becerra~ARG~LD~~1997-7-12~172~D~70~70~24~2027
Aliou Dieng~~MLI~VOL~~1997-10-16~185~D~70~71~15~
Kayne van Oevelen~~HOL~GOL~~2003-8-7~199~D~69~69~25~2027
Sergi Canós~Sergi Canós Tenés~ESP~PE~~1997-2-2~177~D~69~70~~
Mouctar Diakhaby~~GUI~ZAG~VOL~1996-12-19~189~D~67~68~4~2027
Dani Raba~Daniel Raba Antolín~ESP~ATA~MEI,PE~1995-10-29~184~E~67~68~19~2027
Dimitri Foulquier~Dimitri Christophe Foulquier~GLP~LD~~1993-3-23~183~D~67~68~20~2027
Ryūnosuke Satō~~JAP~PE~MEI~2006-10-16~171~D~64~72~39~
Cristian Rivero~Cristian Rivero Sabater~ESP~GOL~~1998-3-21~188~D~52~53~13~2027`);
T('VLR', 84, 'Iñigo Pérez', `
Alberto Moleiro~Alberto Moleiro González~ESP~PE~MEI~2003-9-30~172~D~86~86~10~2030
Pape Gueye~Pape Alassane Gueye~SEN~MC~MEI~1999-1-24~189~E~84~86~18~2028
Georges Mikautadze~~GEO~ATA~PD~2000-10-31~176~D~83~84~9~2031
Renato Veiga~Renato da Palma Veiga~POR~ZAG~VOL~2003-7-29~190~E~82~82~12~2032
Carlos Romero~Carlos Romero Serrano~ESP~LE~~2001-10-29~174~E~82~83~20~
Santiago Mouriño~Álvaro Santiago Mouriño González~URU~LD~ZAG~2002-2-13~186~D~80~82~15~2030
Luiz Júnior~Luiz Lúcio Reis Júnior~BRA~GOL~~2001-1-14~192~E~79~80~1~2030
Logan Costa~Logan Evans Costa~CPV~ZAG~~2001-4-1~190~D~79~79~2~2030
Pau Navarro~Pau Navarro Badenes~ESP~ZAG~~2005-4-25~184~D~77~81~6~2030
Santi Comesaña~Santiago Comesaña Veiga~ESP~MC~~1996-10-5~184~D~77~77~14~2028
Tajon Buchanan~Tajon Trevor Buchanan~CAN~PD~PE~1999-2-8~183~D~77~78~17~2030
Ayoze Pérez~Ayoze Pérez Gutiérrez~ESP~ATA~MEI,PE~1993-7-29~178~D~77~79~22~2028
Sergi Cardona~Sergi Cardona Bermúdez~ESP~LE~~1999-7-8~185~D~76~76~23~2027
Ilias Akhomach~~MAR~PD~~2004-4-16~175~E~76~80~11~2028
Nicolas Pépé~~CMF~PD~ATA~1995-5-29~183~E~76~76~19~2028
Juan Foyth~Juan Marcos Foyth~ARG~ZAG~LD~1998-1-12~188~D~75~76~8~2029
Péter Gulácsi~~HUN~GOL~~1990-5-6~193~D~74~75~25~
Gerard Moreno~Gerard Moreno Balagueró~ESP~ATA~~1992-4-7~180~E~74~76~7~2027
Tani Oluwaseyi~Tanitoluwa Oluwatimilehin Oluwaseyi~CAN~ATA~~2000-5-15~188~E~74~75~21~2030
Nathan Saliba~Nathan-Dylan Saliba~CAN~MC~~2004-2-7~174~D~74~76~24~
Rubén Gómez~Rubén Gómez Peris~ESP~GOL~~2002-1-24~185~D~73~73~13~2027
Alex Freeman~Alexander Michael Freeman~EUA~LD~ZAG~2004-8-9~188~D~69~73~3~2032
Alassane Diatta~~SEN~MC~VOL~2005-5-14~190~E~65~70~5~2030
Carlos Maciá~Carlos Maciá Coves~ESP~MC~~2008-9-1~190~D~64~76~16~2029`);
T('ATM', 90, 'Diego Simeone', `
Julián Alvarez~Julián Álvarez~ARG~ATA~PE~2000-1-31~170~D~90~91~19~2030
Pablo Barrios~Pablo Barrios Rivas~ESP~MC~VOL~2003-6-15~183~D~86~86~8~2030
Jan Oblak~~SVN~GOL~~1993-1-7~188~D~86~87~13~2028
Ademola Lookman~Ademola Lookman Olajade Alade Aylola Lookman~NIG~PE~PD,ATA~1997-10-20~174~D~85~85~11~
Cristian Romero~Cristian Gabriel Romero~ARG~ZAG~~1998-4-27~185~D~85~85~21~
Morten Hjulmand~Morten Blom Due Hjulmand~DIN~VOL~~1999-6-25~185~D~85~85~23~
Dávid Hancko~~SVK~ZAG~LE~1997-12-13~188~E~84~85~17~2030
Marc Pubill~Marc Pubill Pagès~ESP~ZAG~~2003-6-20~190~D~84~86~18~2030
Giuliano Simeone~Giuliano Simeone Baldini~ARG~PD~ATA~2002-12-18~173~D~84~85~20~2030
Álex Baena~Alejandro Baena Rodríguez~ESP~PE~PD,MEI~2001-7-20~174~D~84~85~10~2030
Marcos Llorente~Marcos Llorente Moreno~ESP~LD~~1995-1-30~184~D~83~84~14~2027
Jonathan David~Jonathan Christian David~CAN~ATA~PE~2000-1-14~178~D~83~84~15~2027
Alejandro Grimaldo~Alejandro Grimaldo García~ESP~LE~~1995-9-20~171~E~83~84~22~
Lee Kang-in~~COR~MEI~PD~2001-2-19~173~E~82~83~7~
Robin Le Normand~Robin Aimé Robert Le Normand~ESP~ZAG~~1996-11-11~187~D~82~83~24~2029
Alexander Sørloth~~NOR~ATA~PD~1995-12-5~196~E~82~84~9~2028
Johnny Cardoso~João Lucas de Souza Cardoso~EUA~MC~~2001-9-20~182~D~80~81~5~2030
Rodrigo Mendoza~Rodrigo Mendoza Martínez-Moyá~ESP~MC~MEI~2005-3-15~182~D~79~85~4~
Koke~Jorge Resurrección Merodio~ESP~MC~~1992-1-8~176~D~78~80~6~2027
Arnau Ortiz~Arnau Ortiz Sánchez~ESP~PE~~2001-10-29~175~D~78~78~16~
Juan Musso~Juan Agustín Musso~ARG~GOL~~1994-5-6~193~D~76~76~1~2028
Obed Vargas~Obed Gómez Vargas~MEX~MC~~2005-8-5~175~D~75~79~3~2030
Dani Martínez~Daniel Martínez Moreno~ESP~ZAG~~2004-5-5~183~E~74~80~30~2027
Salvi Esquivel~Salvador Esquivel Gamez~ESP~GOL~~2005-9-30~193~E~68~73~25~2027`);
T('GET', 75, 'José Bordalás', `
Dani Carvajal~Daniel Carvajal Ramos~ESP~LD~~1992-1-11~173~D~77~78~14~
Christantus Uche~Christantus Ugonna Uche~NIG~ATA~~2003-5-19~190~D~77~78~18~2028
Martín Satriano~Martín Adrián Satriano Costa~URU~ATA~~2001-2-20~187~D~76~77~10~2030
David Soria~David Soria Solís~ESP~GOL~~1993-4-4~192~D~76~78~13~2030
Orel Mangala~Orel Johnson Mangala~BEL~VOL~~1998-3-18~178~D~76~77~23~2027
Mario Martín~Mario Martín Rielves~ESP~VOL~~2004-3-5~178~D~75~78~6~2030
Enes Ünal~~TUR~ATA~~1997-5-10~187~D~75~75~19~
Nemanja Gudelj~~SER~VOL~ZAG~1991-11-16~187~D~74~75~8~
Borja Mayoral~Borja Mayoral Moya~ESP~ATA~~1997-4-5~182~D~74~74~9~2027
Andrés García~Andrés García Robledo~ESP~LD~PD~2003-2-7~185~D~73~74~21~2027
Dakonam Djené~Djené Dakonam Ortega~TOG~ZAG~VOL,LD~1991-12-31~178~D~72~73~2~2027
Johan Mojica~Johan Andrés Mojica Palacio~COL~LE~~1992-8-21~185~E~72~72~22~
Jiří Letáček~~TCH~GOL~~1999-1-9~196~D~70~70~1~2028
Abdel Abqar~Abdelkabir Abqar~MAR~ZAG~~1999-3-10~188~D~70~71~5~2028
Ramon Terrats~Ramon Terrats Espacio~ESP~MC~~2000-10-18~181~E~69~70~11~
Iván Azón~Iván Azón Monzón~ESP~ATA~PD~2002-12-24~181~D~69~70~20~2027
Juanmi~Juan Miguel Jiménez López~ESP~PE~PD~1993-5-20~172~D~68~69~7~2027
Zaid Romero~Zaid Abner Romero~ARG~ZAG~~1999-12-15~192~E~68~70~24~
Kiko Femenía~Francisco Femenía Far~ESP~LD~~1991-2-2~174~D~68~69~17~2027
Francho Serrano~Francho Serrano Gracia~ESP~MC~~2001-10-17~180~~67~68~16~
Sebastián Boselli~Juan Sebastián Boselli Graf~URU~ZAG~~2003-12-4~183~D~65~66~15~2030
Saba Sazonov~Saba Andreyevich Sazonov~GEO~ZAG~~2002-2-1~194~D~62~63~4~
Davinchi~David Cordón Mancha~ESP~PD~~2007-10-16~182~D~55~66~3~
Jean Ives Valou~~CMF~ZAG~~2005-12-22~188~E~54~59~26~2027`);
T('RAY', 77, 'Beñat San José', `
Andrei Rațiu~Andrei Florin Rațiu~ROM~LD~~1998-6-20~183~D~80~81~2~2030
Jorge de Frutos~~ESP~PD~~1997-2-20~173~D~78~78~19~2028
Augusto Batalla~Augusto Martín Batalla Barga~ARG~GOL~~1996-4-30~185~D~77~78~13~2030
Florian Lejeune~Florian Grégoire Claude Lejeune~FRA~ZAG~~1991-5-20~190~D~74~75~24~2028
Isi Palazón~Isaac Palazón Camacho~ESP~ATA~MEI,PD~1994-12-27~169~E~73~74~7~2028
Mujaid Sadick~Mujaid Sadick Aliu~ESP~ZAG~~2000-3-14~185~D~72~73~15~2027
Álvaro García~Álvaro García Rivera~ESP~PE~MEI~1992-10-27~168~D~72~72~18~2028
Emil Audero~Emilio Audero Mulyadi~IDN~GOL~~1997-1-18~192~D~72~73~25~2027
Unai López~Unai López Cabrera~ESP~MC~VOL~1995-10-30~170~D~71~72~8~2029
Alemão~Alexandre Zurawski~BRA~ATA~PD~1998-4-1~182~D~71~72~9~
Óscar Valentín~Óscar Valentín Martín Luengo~ESP~MC~VOL~1994-8-20~178~D~71~72~23~2027
Iván Balliu~Iván Balliu Campeny~ALB~LD~~1992-1-1~172~D~70~72~20~2027
Pathé Ciss~Pathé Ismaël Ciss~SEN~MC~~1994-3-16~186~D~70~71~6~2027
Dani Cárdenas~Daniel Cárdenas Lindez~ESP~GOL~~1997-3-28~186~D~69~70~1~2027
Marash Kumbulla~~ALB~ZAG~~2000-2-8~191~D~69~70~3~2027
Adrià Pedrosa~Adrià Giner Pedrosa~ESP~LE~~1998-5-13~176~E~69~70~17~2027
Pedro Díaz~Pedro Díaz Fanjul~ESP~MC~MEI~1998-6-5~180~D~69~71~4~2028
Sergio Camello~Sergio Camello Pérez~ESP~ATA~PE~2001-2-10~177~D~69~71~10~2027
Giorgi Tsitaishvili~~GEO~PE~PD~2000-11-18~171~E~69~70~14~
Luiz Felipe~Luiz Felipe Ramos Marchi~ITA~ZAG~~1997-3-22~187~D~68~68~5~2027
Fran Pérez~Francisco Pérez Martínez~ESP~PD~~2002-9-9~176~D~68~69~21~2029
Pelayo Fernández~Pelayo Fernández Balboa~ESP~ZAG~~2003-4-29~193~D~67~72~22~2028
Jozhua Vertrouwd~Jozhua Thomayo Vertrouwd~HOL~ZAG~LE~2004-8-21~187~E~66~69~33~
Randy Nteka~~ANG~MEI~ATA~1997-12-6~189~E~64~64~11~2028
Gnangoro Bouare~Gnangoro Bouare Samake~ESP~VOL~~2004-6-13~184~~61~65~36~
Rayane Belaid~Rayane Belaid Khelil~ESP~MEI~~2005-2-11~172~D~58~63~37~`);
T('RMA', 94, 'José Mourinho', `
Kylian Mbappé~Kylian Mbappé Lottin~FRA~ATA~~1998-12-20~178~D~93~94~10~2029
Vinícius Júnior~Vinícius José Paixão de Oliveira Júnior~BRA~PE~ATA~2000-7-12~176~D~92~92~7~2027
Jude Bellingham~Jude Victor William Bellingham~ING~MEI~MC~2003-6-29~186~D~91~92~5~2029
Federico Valverde~Federico Santiago Valverde Dipetta~URU~MC~~1998-7-22~182~D~89~90~8~2029
Aurélien Tchouaméni~Aurélien Djani Tchouaméni~FRA~VOL~ZAG~2000-1-27~187~D~88~88~14~2028
Thibaut Courtois~Thibaut Nicolas Marc Courtois~BEL~GOL~~1992-5-11~201~E~87~87~1~2027
Trent Alexander-Arnold~Trent John Alexander-Arnold~ING~LD~~1998-10-7~180~D~87~88~12~2031
Arda Güler~~TUR~MEI~PD~2005-2-25~175~E~87~91~15~2029
Eduardo Camavinga~Eduardo Celmi Camavinga~FRA~MC~VOL~2002-11-10~185~E~86~87~6~2029
Marc Cucurella~Marc Cucurella Saseta~ESP~LE~~1998-7-22~173~E~86~87~17~
Álvaro Carreras~Álvaro Fernández Carreras~ESP~LE~~2003-3-23~186~E~86~86~18~2031
Yan Diomande~~CMF~PE~~2006-11-14~182~D~86~94~25~
Dean Huijsen~Dean Donny Huijsen Wijsmuller~ESP~ZAG~~2005-4-14~196~D~85~91~4~2030
Rodrygo~Rodrygo Silva de Goes~BRA~PD~~2001-1-9~174~D~85~85~11~2028
Ibrahima Konaté~~FRA~ZAG~~1999-5-25~194~D~85~86~16~
Bernardo Silva~Bernardo Mota Veiga de Carvalho e Silva~POR~MEI~MC~1994-8-10~173~E~85~85~20~
Brahim Díaz~Brahim Abdelkader Díaz~MAR~PD~MEI,PE~1999-8-3~170~D~84~85~21~2027
Denzel Dumfries~Denzel Justus Morris Dumfries~HOL~LD~~1996-4-18~188~D~83~83~24~
Endrick~Endrick Felipe Moreira de Sousa Pessoa~BRA~ATA~~2006-7-21~173~E~82~88~9~2030
Raúl Asencio~Raúl Asencio del Rosario~ESP~ZAG~~2003-2-13~184~D~80~82~2~2031
Éder Militão~Éder Gabriel Militão Pinheiro~BRA~ZAG~~1998-1-18~186~D~80~81~3~2028
Andriy Lunin~Andriy Oleksiyovych Lunin~UCR~GOL~~1999-2-11~191~D~80~80~13~2030
Carlos Espí~Carlos Espí Escrihuela~ESP~ATA~~2005-7-24~194~D~79~84~19~
Antonio Rüdiger~~ALE~ZAG~~1993-3-3~190~D~78~78~22~2027
Thiago Pitarch~Thiago Pitarch Pinar~ESP~MC~VOL~2007-8-3~175~D~76~85~27~2027
Ferland Mendy~Ferland Sinna Mendy~FRA~LE~~1995-6-8~180~E~74~75~23~2028`);
T('ATA', 85, 'Maurizio Sarri', `
Éderson~Éderson José dos Santos Lourenço da Silva~BRA~MC~~1999-7-7~183~D~85~86~13~2027
Marco Carnesecchi~~ITA~GOL~~2000-7-1~195~D~84~84~29~2028
Giorgio Scalvini~~ITA~ZAG~~2003-12-11~194~D~84~85~42~2028
Charles De Ketelaere~Charles Marc S. De Ketelaere~BEL~MEI~~2001-3-10~193~E~83~84~17~2028
Nikola Krstović~~MNE~ATA~~2000-4-5~185~D~83~83~90~
Gianluca Scamacca~~ITA~ATA~~1999-1-1~196~D~82~82~9~2028
Jonathan Rowe~Jonathan David Henry Rowe~ING~PE~PD~2003-4-30~174~D~82~83~11~2027
Isak Hien~Isak Malcolm Kwaku Hien~SUE~ZAG~~1999-1-13~191~D~81~81~4~2028
Giacomo Raspadori~~ITA~ATA~MEI~2000-2-18~172~D~81~81~18~2030
Lorenzo Bernasconi~~ITA~PE~LE~2003-11-16~190~E~80~83~47~2028
Nicola Zalewski~~POL~PE~MEI~2002-1-23~175~D~80~81~59~2029
Odilon Kossounou~Kouakou Odilon Dorgeless Kossounou~CMF~ZAG~~2001-1-4~191~D~79~79~3~2029
Raoul Bellanova~~ITA~PD~LD~2000-5-17~188~D~79~79~16~2029
Franck Kessié~Franck Yannick Kessié~CMF~MC~VOL~1996-12-19~183~D~79~79~19~
Kamaldeen Sulemana~~GAN~PE~~2002-2-15~175~D~79~81~7~2029
Lazar Samardžić~Lazar Vujadin Samardžić~SER~MEI~~2002-2-24~184~E~79~80~10~2029
Eljif Elmas~~MKD~MEI~~1999-9-24~184~D~78~79~99~2027
Thomas Kristensen~Thomas Thiesson Kristensen~DIN~ZAG~~2002-1-17~198~D~77~78~31~2027
Mario Pašalić~~CRO~MC~~1995-2-9~188~D~76~77~8~2028
Sead Kolašinac~~BOS~ZAG~~1993-6-20~183~E~76~77~23~2027
Davide Zappacosta~~ITA~PD~LD~1992-6-11~182~D~76~77~77~2028
Gianluca Gaetano~~ITA~VOL~~2000-5-5~181~D~74~74~70~
Thomas Pompei~~ITA~GOL~~2000-8-5~~~73~74~22~
Marco Sportiello~~ITA~GOL~~1992-5-10~192~D~70~71~57~2028
Relja Obrić~~SVN~ZAG~~2006-4-11~194~E~59~67~40~2028`);
T('BOL', 82, 'Raffaele Palladino', `
Arthur Theate~Arthur Nicolas R. Theate~BEL~ZAG~LE~2000-5-25~185~E~79~80~3~2027
Riccardo Orsolini~~ITA~PD~~1997-1-24~183~E~79~80~7~2027
Artem Dovbyk~Artem Oleksandrovych Dovbyk~UCR~ATA~~1997-6-21~189~E~79~80~9~2027
Juan Miranda~Juan Miranda González~ESP~LE~~2000-1-19~185~E~79~80~33~2028
Torbjørn Heggem~Torbjørn Lysaker Heggem~NOR~ZAG~~1999-1-12~192~E~78~78~14~2029
Lewis Ferguson~~ESC~MC~~1999-8-24~185~D~78~79~19~2028
Nicolò Cambiaghi~~ITA~PE~PD~2000-12-28~173~D~78~79~28~2029
Martin Vitík~~TCH~ZAG~~2003-1-21~193~D~78~80~41~2029
Roberto Piccoli~~ITA~ATA~PD~2001-1-27~190~D~78~79~91~2027
Łukasz Skorupski~~POL~GOL~~1991-5-5~188~D~77~77~1~2027
Jens Odgaard~~DIN~MEI~MC~1999-3-31~191~E~77~78~21~2029
Emil Holm~Emil Alfons Holm~SUE~LD~~2000-5-13~192~D~76~77~2~
Tommaso Pobega~~ITA~MC~VOL~1999-7-15~189~E~75~76~4~2028
Nikola Moro~~CRO~VOL~~1998-3-12~184~D~74~74~6~2027
Nadir Zortea~~ITA~LD~~1999-6-19~187~D~74~75~20~2029
Federico Bernardeschi~~ITA~PD~MEI~1994-2-16~184~E~74~75~10~2027
Samuel Mbangula~Samuel-Germain Kinduelu Mbangula Tshifunda~BEL~PE~~2004-1-16~181~D~74~78~11~2027
Eivind Helland~Eivind Fauske Helland~NOR~ZAG~~2005-4-25~196~D~73~80~5~2030
Matteo Darmian~~ITA~LD~LE~1989-12-2~182~D~73~74~36~
Jay Enem~Jay Ifeanyi-Junior Tyron Enem~HOL~ATA~PE~2003-3-11~195~D~72~74~22~
Nicolò Casale~~ITA~ZAG~~1998-2-14~191~D~71~72~16~2028
Massimo Pessina~~ITA~GOL~~2007-12-25~188~D~68~74~25~2029
Mikel Amondarain~Mikel Jesús Amondarain~ARG~MC~VOL~2005-1-6~185~D~68~72~8~
Lorenzo De Silvestri~~ITA~LD~~1988-5-23~187~D~68~69~29~2027
Oussama El Azzouzi~~MAR~VOL~~2001-5-29~189~D~66~67~17~
Rahim Alhassane~Abdel Rahim Alhassane Bonkano~NIG~LE~~2002-1-1~184~E~65~66~23~
Ukko Happonen~Ukko Antti Einari Happonen~FIN~GOL~~2007-3-13~193~D~59~69~77~
Marco Libra~Marco Libra Alvarado~VEN~MC~~2008-3-21~182~~57~68~18~`);
T('CAG', 76, 'Fabio Pisacane', `
Elia Caprile~~ITA~GOL~~2001-8-25~191~D~80~81~1~2029
Harry Winks~Harry Billy Winks~ING~VOL~~1996-2-2~178~D~76~76~6~
Daniel Maldini~~ITA~MEI~ATA~2001-10-11~188~D~76~76~70~2027
Jacopo Fazzini~~ITA~MC~~2003-3-16~178~D~75~77~10~2027
Juan Rodríguez~Juan Martín Rodríguez Camejo~URU~ZAG~LE~2005-5-30~190~E~75~79~15~2030
Michel Adopo~~FRA~MC~~2000-7-19~187~D~74~75~8~2029
Adam Obert~~SVK~LE~ZAG~2002-8-23~186~E~74~75~33~2030
M'Bala Nzola~~ANG~ATA~PD~1996-8-18~185~E~73~73~18~
Yukinari Sugawara~~JAP~LD~~2000-6-28~179~D~73~73~28~2027
Yerry Mina~Yerry Fernando Mina González~COL~ZAG~~1994-9-23~195~D~72~73~26~2028
Alieu Fadera~~GAM~PE~PD~2001-11-3~182~D~72~72~39~2027
Kevin Carlos~Kevin Carlos Omoruyi Benjamin~ESP~ATA~~2001-4-10~188~D~71~71~9~2027
Zé Pedro~José Pedro da Silva Figueiredo Freitas~POR~ZAG~~1997-6-6~187~D~70~71~2~2028
Paul Mendy~~SEN~ATA~PE~2007-1-13~196~E~70~80~31~2031
Riyad Idrissi~~ITA~LE~~2005-6-13~182~E~69~73~3~2030
Raphael Kofler~~ITA~LE~~1997-12-22~~~69~70~22~2027
Alessandro Deiola~~ITA~MC~VOL~1995-8-1~189~D~68~69~14~2029
Mattia Felici~~ITA~PE~~2001-4-17~182~D~68~69~17~2027
Roberto Gagliardini~~ITA~MC~VOL~1994-4-7~190~D~68~68~21~
Boris Radunović~~SER~GOL~~1996-5-26~194~D~67~68~23~2029
Alessandro Sugamele~~ITA~PD~~2000-8-4~~~67~68~35~
Joseph Liteta~~ZAM~MC~~2006-2-22~175~D~67~74~27~2030
Demi Akarakiri~~ING~MC~~2000-8-18~~~67~68~30~
Alen Sherri~~ALB~GOL~~1997-12-15~197~D~65~66~12~2028
Riccardo Ciervo~~ITA~PE~PD~2002-4-1~190~D~65~66~20~2027
Yael Trepy~Yael Fritz Junior Trepy~FRA~ATA~~2006-5-20~191~E~64~70~19~2030
Ivan Sulev~Ivan Stoyanov Sulev~BUL~MC~~2006-9-11~184~D~62~70~32~2029
Nicola Grandu~~ITA~PE~~2006-7-15~~D~62~71~36~2027
Giuseppe Aurelio~~ITA~PE~LE~2000-3-22~186~E~61~62~24~
Alessandro Romano~Alessandro Gianni Romano~ITA~VOL~MC~2006-6-17~180~E~56~63~4~2027`);
T('COM', 86, 'Cesc Fàbregas', `
Nico Paz~Nicolás Paz Martínez~ARG~MEI~~2004-9-8~185~E~87~89~10~2028
Máximo Perrone~~ARG~VOL~~2003-1-7~177~E~84~85~5~2029
Robert Sánchez~Robert Lynch Sánchez~ESP~GOL~~1997-11-18~197~D~84~85~97~2027
Trevoh Chalobah~Trevoh Tom Chalobah~ING~ZAG~~1999-7-5~192~D~84~84~99~
Moise Kean~Bioty Moise Kean~ITA~ATA~~2000-2-28~183~D~83~83~90~2027
Martin Baturina~~CRO~MEI~PE~2003-2-16~172~D~83~85~20~2030
Anastasios Douvikas~~GRE~ATA~~1999-8-2~187~D~82~82~9~2029
Jacobo Ramón~Jacobo Ramón Naveros~ESP~ZAG~~2005-1-6~195~D~81~87~4~2030
Assane Diao~Assane Diao Diaoune~SEN~PE~~2005-9-7~185~D~81~85~11~2029
Samuele Ricci~~ITA~VOL~~2001-8-21~181~D~81~82~21~2027
Jesús Rodríguez~Jesús Rodríguez Caraballo~ESP~PE~~2005-11-21~185~D~81~87~17~2030
Jean Butez~~FRA~GOL~~1995-6-8~189~D~80~80~1~2030
Lucas Da Cunha~~FRA~MC~~2001-6-9~174~E~80~81~7~2029
Yan Couto~Yan Bueno Couto~BRA~LD~~2002-6-3~168~D~79~79~27~2027
Jayden Addai~Jayden Osei Addai~HOL~PD~~2005-8-26~175~E~79~83~42~2030
Maxence Caqueret~~FRA~MC~VOL~2000-2-15~174~D~78~79~8~2029
Kaiki Bruno~Kaiki Bruno da Silva~BRA~LE~~2003-3-8~172~E~78~79~16~2027
Álex Valle~Álex Valle Gómez~ESP~LE~~2004-4-25~178~E~76~79~3~2029
Luis Milla~Luis Milla Manzanares~ESP~MC~~1994-10-7~175~D~74~75~6~
Marc-Oliver Kempf~~ALE~ZAG~~1995-1-28~186~E~73~73~2~2027
Alberto Dossena~~ITA~ZAG~~1998-10-13~188~D~73~74~13~
Lorenzo Luigi Ginelli~~ITA~GOL~~1998-11-21~~~73~74~12~
Adrian Lahdo~Adrian Adriano Lahdo~SUE~MC~~2007-12-26~179~D~72~82~15~2031
Edoardo Goldaniga~~ITA~ZAG~~1993-11-2~188~D~72~73~18~2028
Ivan Smolčić~~CRO~LD~ZAG~2000-8-17~181~D~70~72~28~2031
Federico Grilli~~ITA~LD~~2001-7-4~~~70~70~52~
Kevin Fustini~~ITA~ATA~~2003-4-2~~~69~71~56~
Cristian Mazzara~~ITA~MC~~2002-5-12~~~69~69~57~
Ettore Broggian~~ITA~ATA~~2002-5-2~~~69~69~76~
Willy Kambwala~Willy Kambwala Ndengushi~RDC~ZAG~~2004-8-25~188~D~68~73~53~2027`);
T('FIO', 83, 'Paolo Vanoli', `
Arthur Atta~~FRA~MC~MEI~2003-1-14~189~D~82~84~14~
Pedro Gonçalves~Pedro António Pereira Gonçalves~POR~PE~MEI,PD~1998-6-28~173~D~82~82~28~2027
Franco Mastantuono~~ARG~PD~MEI~2007-8-14~178~E~81~89~30~2027
David de Gea~David de Gea Quintana~ESP~GOL~~1990-11-7~192~D~81~82~43~2028
Beto~Norberto Bercique Gomes Betuncal~GNB~ATA~~1998-1-31~194~D~80~80~23~
Dodô~Domilson Cordeiro dos Santos~BRA~LD~~1998-11-17~166~D~79~80~2~2027
Radu Drăgușin~Radu Matei Drăgușin~ROM~ZAG~~2002-2-3~191~D~79~80~3~2027
Álex Jiménez~Alejandro Jiménez Sánchez~ESP~LD~PD~2005-5-8~177~D~79~83~20~2027
Cher Ndour~~ITA~MC~~2004-7-27~190~D~79~83~27~2029
Mateo Pellegrino~Mateo Pellegrino Casalanguila~ARG~ATA~~2001-10-22~192~E~79~79~32~
Wilfried Gnonto~Degnand Wilfried Gnonto~ITA~PD~PE~2003-11-5~172~D~79~81~29~2027
Nicolò Fagioli~~ITA~MC~VOL~2001-2-12~178~D~79~79~44~2028
Christ Inao Oulaï~Christ Ravynel Inao Oulaï~CMF~MC~~2006-4-6~173~D~78~86~42~
Marco Brescianini~~ITA~MC~VOL~2000-1-20~188~E~76~76~4~2030
João Mário~João Mário Neto Lopes~POR~LD~~2000-1-3~178~D~75~76~17~2027
Marin Pongračić~~CRO~ZAG~~1997-9-11~190~D~74~75~5~2029
Luca Ranieri~~ITA~ZAG~~1999-4-23~187~E~73~74~6~2028
Fabiano Parisi~~ITA~LE~~2000-11-9~178~E~73~74~65~2029
Viery~Viery Fernandes Santos Lopes~BRA~ZAG~~2005-1-2~187~E~72~75~33~
Alieu Njie~Alieu Badara Njie~SUE~PE~~2005-5-14~185~D~68~74~25~2027
Oliver Christensen~~DIN~GOL~~1999-3-22~190~D~67~67~53~
Federico Croci~~ITA~ATA~MEI,PD~2003-4-4~~~67~70~70~
Brando Mazzeo~~ITA~ATA~~2002-5-11~~~67~67~72~
Luca Lezzerini~~ITA~GOL~~1995-3-24~195~D~62~62~19~2028
Sulayman Jallow~~GAM~ATA~~2005-1-17~~~59~64~71~
Víctor Valdepeñas~Víctor Valdepeñas Talavera~ESP~ZAG~LE~2006-10-20~188~E~58~64~21~
Antonio Pirrò~~ITA~MEI~~2008-1-28~177~D~52~63~73~`);
T('FRO', 72, 'Massimiliano Alvini', `
Romano Schmid~Romano Christian Schmid~AUT~MEI~~2000-1-27~168~D~79~79~10~
Tomáš Bobček~~SVK~ATA~~2001-9-8~187~D~75~75~89~
Daniel Bîrligea~George Daniel Bîrligea~ROM~ATA~~2000-4-19~184~D~72~72~11~2027
Giorgi Kvernadze~~GEO~PE~~2003-2-7~183~D~71~74~17~2028
Florian Grillitsch~~AUT~VOL~ZAG~1995-8-7~187~D~71~72~27~
Patrizio Masini~~ITA~MC~VOL~2001-1-27~182~D~71~72~73~2027
Ilario Monterisi~~ITA~ZAG~~2001-12-19~190~D~69~70~30~2027
Giorgio Cittadini~~ITA~ZAG~~2002-4-18~193~D~68~69~2~2027
Kevin Akpoguma~Kevin John Ufuoma Akpoguma~NIG~ZAG~LE~1995-4-19~192~D~68~68~25~
Aleksa Terzić~~SER~LE~~1999-8-17~184~E~68~70~71~
Antonio Raimondo~~ITA~ATA~~2004-3-18~185~E~68~71~9~2027
Anthony Oyono~Anthony Henri Zué Oyono Omva Torque~GAB~LD~~2001-4-12~176~D~67~67~20~2027
Alessio Zerbin~~ITA~PD~PE~1999-3-3~182~D~67~68~24~
Luis Hasa~~ALB~MC~MEI~2004-1-6~172~D~66~71~70~
Enzo Tchato~Enzo Gianni Tchato Mbiayi~CAM~LD~ZAG~2002-11-23~182~D~66~67~90~
Sebastiano Desplanches~~ITA~GOL~~2003-3-11~188~E~66~67~91~2027
Francesco Gelli~~ITA~MEI~MC~1996-10-15~175~D~65~65~96~
Matteo Pisseri~~ITA~GOL~~1991-11-21~188~~62~62~12~
Giacomo Calò~~ITA~VOL~MC~1997-2-5~180~D~62~63~14~
Anouar El Azzouzi~~MAR~VOL~ZAG~2001-5-29~187~D~61~62~34~
Gabriele Calvani~~ITA~ZAG~~2004-1-12~190~~60~65~3~2027
Farès Ghedjemis~~AGL~PD~PE~2002-9-6~183~E~60~61~7~
Seydou Fini~~ITA~PD~~2006-6-2~178~E~60~67~40~2027
Omar Fayed~Omar Fayed Abdelwahab El Rakhawy~EGI~ZAG~~2003-7-4~198~D~60~61~74~
Gabriele Bracaglia~~ITA~ZAG~~2003-7-19~185~~60~63~79~
Ben Lhassine Kone~Benjamin Lhassine Kone~CMF~MC~VOL~2000-3-14~172~E~59~59~4~
Wisdom Amey~~ITA~ZAG~~2005-8-11~187~D~59~63~5~2027
Matteo Cichella~~ITA~VOL~~2005-10-4~169~~57~62~16~
Lorenzo Palmisani~~ITA~GOL~~2004-6-12~197~D~54~57~22~`);
T('GEN', 78, 'Daniele De Rossi', `
Hamed Traorè~Hamed Junior Traorè~CMF~PE~~2000-2-16~184~D~79~79~25~2027
Morten Frendrup~Morten Wetche Frendrup~DIN~VOL~LD~2001-4-7~175~D~79~79~32~2028
Leo Østigård~Leo Skiri Østigård~NOR~ZAG~~1999-11-28~182~D~78~78~5~2030
Alessandro Marcandalli~~ITA~ZAG~~2002-10-25~195~D~78~79~27~2029
Johan Vásquez~Johan Felipe Vásquez Ibarra~MEX~ZAG~~1998-10-22~184~E~77~79~22~2028
Lorenzo Colombo~~ITA~ATA~PE~2002-3-8~186~E~76~77~29~2029
Vitinha~Vítor Manuel Carvalho Oliveira~POR~ATA~PE~2000-3-15~178~D~75~76~9~2028
Djibril Sow~Mohameth Djibril Ibrahima Sow~SUI~MC~MEI~1997-2-6~184~D~75~76~97~
Justin Bijlow~~HOL~GOL~~1998-1-22~188~D~74~75~1~
Stephan El Shaarawy~Stephan Kareem El Shaarawy~ITA~PE~~1992-10-27~178~D~74~75~92~
Mario Mitaj~~ALB~LE~~2003-8-6~180~E~73~74~2~2027
Alex Amorim~Alexasando Amorim de Freitas Filho~BRA~MC~~2005-5-18~177~D~73~78~4~
Mikael Egill Ellertsson~~ISL~MC~~2002-3-11~182~E~73~74~77~2029
Júnior Messias~Walter Messias de Gualheiros Júnior~BRA~PD~PE~1991-5-13~174~E~71~72~10~2027
Kingsley Ehizibue~Kingsley Osezele Ehizibue~HOL~LD~~1995-5-25~189~D~70~70~3~
Cody Drameh~Cody Callum Pierre Drameh~ING~LD~~2001-12-8~175~D~70~70~16~
Ethan Meichtry~Franz-Ethan Meichtry~SUI~MC~VOL~2005-7-8~186~D~70~75~11~
Stefano Sabelli~~ITA~LD~VOL~1993-1-13~176~D~70~70~20~2028
Lorenzo Venturino~~ITA~PD~PE,MEI~2006-6-22~178~D~69~77~76~
Elias Havel~~AUT~ATA~PD~2003-4-16~182~D~68~69~17~
Robinho Júnior~Robson de Souza Júnior~BRA~PD~~2007-12-17~178~D~68~76~21~2027
Tommaso Baldanzi~~ITA~MEI~~2001-6-26~170~~67~68~8~2027
Sebastian Otoa~Sebastian Villaume Otoa~DIN~ZAG~~2004-5-13~198~D~67~71~34~2028
Milutin Osmajić~~MNE~ATA~PE,PD~1999-7-25~186~D~67~68~18~
Marcelo Vaz~~GNB~LE~~1998-11-11~~~66~67~85~
Samuel Wiafe~~ITA~VOL~~2003-4-26~181~~63~66~71~
Franz Stolz~Franz Valentin Stolz~AUT~GOL~~2001-2-14~193~D~62~62~99~
David Puczka~~AUT~PD~~2005-1-25~183~~57~63~31~
Lukas Klišys~~LTU~ZAG~~2007-1-4~~~54~64~14~2027
Daniele Sommariva~~ITA~GOL~~1997-7-18~185~D~53~54~39~`);
T('INM', 90, 'Cristian Chivu', `
Lautaro Martínez~Lautaro Javier Martínez~ARG~ATA~~1997-8-22~174~D~89~90~10~2029
Alessandro Bastoni~~ITA~ZAG~~1999-4-13~190~E~87~88~95~2028
Marcus Thuram~Marcus Lilian Thuram-Ulien~FRA~ATA~~1997-8-6~192~D~86~86~9~2028
Nicolò Barella~~ITA~MC~VOL~1997-2-7~175~D~86~86~23~2029
Yann Bisseck~Yann Aurel Ludger Bisseck~ALE~ZAG~~2000-11-29~196~D~86~86~31~2029
Federico Dimarco~~ITA~LE~~1997-11-10~175~E~86~86~32~2027
Petar Sučić~~CRO~MC~MEI~2003-10-25~183~D~84~87~8~2030
Ange-Yoan Bonny~~CMF~ATA~PE~2003-10-25~189~D~84~86~14~2030
Curtis Jones~Curtis Julian Jones~ING~MC~VOL~2001-1-30~185~D~84~84~21~
Hakan Çalhanoğlu~~TUR~VOL~MC~1994-2-8~178~D~83~84~20~2027
Djed Spence~Diop Tehuti Djed-Hotep Spence~ING~LE~LD~2000-8-9~185~D~83~83~99~
Pio Esposito~Francesco Pio Esposito~ITA~ATA~~2005-6-28~191~D~83~90~94~2030
Manuel Akanji~Manuel Obafemi Akanji~SUI~ZAG~~1995-7-19~186~D~82~82~25~
Aleksandar Stanković~~SER~VOL~~2005-8-3~185~D~81~88~5~
John Stones~~ING~ZAG~VOL~1994-5-28~188~D~81~82~6~
Luis Henrique~Luis Henrique Tomaz de Lima~BRA~PD~LD~2001-12-14~181~D~81~81~11~2030
Carlos Augusto~Carlos Augusto Zopolato Neves~BRA~LE~PE,ZAG~1999-1-7~184~E~81~82~30~2028
Piotr Zieliński~Piotr Sebastian Zieliński~POL~MC~MEI~1994-5-20~180~D~80~82~7~2028
Andy Diouf~Andy Alune Diouf~FRA~MC~~2003-5-17~187~E~80~81~17~
Josep Martínez~Josep Martínez Riera~ESP~GOL~~1998-5-27~191~D~79~80~1~2029
Benjamin Pavard~Benjamin Jacques Marcel Pavard~FRA~ZAG~LD~1996-3-28~186~D~79~80~28~
Henrikh Mkhitaryan~~ARM~MC~MEI~1989-1-21~177~D~78~79~22~2027
Ivan Provedel~~ITA~GOL~~1994-3-17~194~D~76~77~49~
Raffaele Di Gennaro~~ITA~GOL~~1993-10-3~188~D~64~64~12~`);
T('JUT', 88, 'Luciano Spalletti', `
Kenan Yıldız~~TUR~PE~MEI,PD~2005-5-4~187~D~86~91~10~2030
Nick Woltemade~~ALE~ATA~MEI~2002-2-14~198~D~86~86~27~2027
Bremer~Gleison Bremer Silva Nascimento~BRA~ZAG~~1997-3-18~188~D~84~85~3~2029
Khéphren Thuram~Khéphren Thuram-Ulien~FRA~MC~~2001-3-26~193~D~84~84~19~2029
Guglielmo Vicario~~ITA~GOL~~1996-10-7~194~D~84~85~25~2027
Francisco Conceição~Francisco Fernandes da Conceição~POR~PD~~2002-12-14~166~E~83~83~7~2030
Pierre Kalulu~Pierre Kazeye Rommel Kalulu Kyatengwa~FRA~ZAG~~2000-6-5~182~D~83~84~15~2029
Weston McKennie~Weston James Earl McKennie~EUA~MC~MEI~1998-8-28~180~D~83~84~22~2030
Pape Matar Sarr~~SEN~MC~~2002-9-14~185~D~83~84~29~2027
Manuel Locatelli~~ITA~VOL~~1998-1-8~185~D~82~83~5~2030
Lloyd Kelly~Lloyd Casius Kelly~ING~ZAG~LE~1998-10-6~190~E~81~82~6~2029
Jhon Lucumí~Jhon Janer Lucumí Bonilla~COL~ZAG~~1998-6-26~187~E~81~82~26~
Nico González~Nicolás Iván González~ARG~PE~~1998-4-6~180~E~81~82~31~2029
Kamil Grabara~Kamil Mieczysław Grabara~POL~GOL~~1999-1-8~195~D~80~81~1~2027
Randal Kolo Muani~~FRA~ATA~~1998-12-5~187~D~80~81~9~
Andrea Cambiaso~~ITA~LE~LD~2000-2-20~182~D~80~81~20~2029
Douglas Luiz~Douglas Luiz Soares de Paulo~BRA~MC~~1998-5-9~175~D~80~80~12~
Zeki Çelik~Mehmet Zeki Çelik~TUR~LD~LE,ZAG~1997-2-17~180~D~79~80~2~
Teun Koopmeiners~~HOL~VOL~~1998-2-28~184~E~78~79~8~2029
Federico Gatti~~ITA~ZAG~~1998-6-24~190~D~78~78~4~2030
Jérémie Boga~~CMF~PE~MEI,PD~1997-1-3~172~D~77~77~13~2029
Kerim Alajbegović~~BOS~PE~~2007-9-21~186~D~77~85~17~
Jeff Ekhator~Jeff Osayuki Ekhator~ITA~ATA~~2006-11-11~188~D~77~84~18~
Edon Zhegrova~Edon Lulzim Zhegrova~KOS~PD~~1999-3-31~181~E~76~77~11~2030
Juan Cabal~Juan David Cabal Murillo~COL~LE~~2001-1-8~186~E~74~75~32~2029
Neto~Norberto Murara Neto~BRA~GOL~~1989-7-19~191~D~73~75~33~
Daniele Rugani~~ITA~ZAG~LE~1994-7-29~190~D~71~72~24~2028
Arkadiusz Milik~Arkadiusz Krystian Milik~POL~ATA~~1994-2-28~186~E~69~70~14~2027`);
T('LAZ', 82, 'Gennaro Gattuso', `
Kenneth Taylor~Kenneth Ina Dorothea Taylor~HOL~MC~VOL~2002-5-16~182~E~82~82~24~2030
Nicolò Rovella~~ITA~VOL~~2001-12-4~179~D~81~82~6~2028
Davide Frattesi~~ITA~MC~~1999-9-22~178~D~81~82~16~2027
Andrea Pinamonti~~ITA~ATA~~1999-5-19~188~D~79~79~9~
Gustav Isaksen~Gustav Tang Isaksen~DIN~PD~~2001-4-19~178~E~79~80~11~2028
Oliver Provstgaard~Oliver Provstgaard Nielsen~DIN~ZAG~~2003-6-4~194~E~79~80~25~2029
Danilho Doekhi~Danilho Raimundo Doekhi~HOL~ZAG~~1998-6-30~190~D~78~78~5~
Albert Guðmundsson~~ISL~ATA~MEI~1997-6-15~177~D~78~79~80~2027
Diogo Leite~Diogo Filipe Monteiro Pinto Leite~POR~ZAG~~1999-1-23~190~E~77~78~2~
Mattia Zaccagni~~ITA~PE~MEI~1995-6-16~176~D~77~77~10~2029
Nuno Tavares~Nuno Albertino Varela Tavares~POR~LE~~2000-1-26~183~E~77~77~17~2029
Christos Mandas~~GRE~GOL~~2001-9-17~189~D~77~77~35~2029
Josip Šutalo~~CRO~ZAG~~2000-2-28~185~D~77~79~37~2027
Edoardo Motta~~ITA~GOL~~2005-1-13~194~D~75~79~40~2030
Tijjani Noslin~~HOL~PD~~1999-7-7~183~D~75~76~14~2029
Danilo Cataldi~~ITA~VOL~MC~1994-8-6~180~D~74~75~32~2027
Adam Marušić~~MNE~LD~~1992-10-17~185~D~74~75~77~2028
Matteo Cancellieri~~ITA~PD~~2002-2-12~184~E~74~75~22~2027
Fisayo Dele-Bashiru~Oluwafisayo Faruq Dele-Bashiru~NIG~MC~~2001-2-6~176~D~73~74~7~2028
Reda Belahyane~~MAR~VOL~~2004-6-1~169~D~73~77~21~2029
Luca Pellegrini~~ITA~LE~~1999-3-7~178~E~72~73~3~2027
Manuel Lazzari~~ITA~LD~PD~1993-11-29~174~D~72~72~29~2027
Adrian Przyborek~~POL~MEI~ATA~2007-1-1~184~D~71~77~28~2030
Alfonso Pedraza~Alfonso Pedraza Sag~ESP~LE~PE~1996-4-9~184~E~70~71~23~
Ricardo Bordon~~BRA~ZAG~~2002-5-22~~~70~70~33~
Romano Floriani Mussolini~Romano Benito Floriani Mussolini~ITA~LD~PD~2003-1-27~188~D~68~70~15~
Valerio Farcomeni~~ITA~MC~~2006-1-18~176~D~62~71~71~2030
Filipe Bordon~~BRA~ZAG~~2005-6-24~192~D~60~66~76~
Bruno Galassi~~ESP~VOL~~2007-2-7~184~~59~68~8~
Alessio Furlanetto~~ITA~GOL~~2002-2-7~191~D~58~60~55~2028`);
T('LEC', 74, 'Eusebio Di Francesco', `
Tiago Gabriel~Tiago Gabriel Coelho Oliveira~POR~ZAG~~2004-12-26~194~D~78~81~44~2027
Wladimiro Falcone~~ITA~GOL~~1995-4-12~195~D~75~77~30~2028
Ivan Ilić~~SER~MC~VOL~2001-3-17~186~E~74~75~20~2027
Jamil Siebert~~ALE~ZAG~~2002-4-2~193~D~72~72~5~2028
Medon Berisha~~ALB~MC~~2003-10-21~186~D~72~75~10~2028
Willem Geubbels~Willem Davnis Louis Didier Geubbels~FRA~ATA~PE~2001-8-16~187~D~72~73~69~
Santiago Pierotti~Santiago Daniel Pierotti~ARG~PD~ATA~2001-4-3~188~D~71~71~50~2027
Kialonda Gaspar~Esmevânio Kialonda Gaspar~ANG~ZAG~~1997-9-27~193~D~70~71~4~2027
Nikola Štulić~~SER~ATA~~2001-9-8~188~D~70~70~9~2029
Antonino Gallo~~ITA~LE~~2000-1-5~183~E~70~71~25~2027
Joël Monteiro~Joël Almada Monteiro~SUI~PE~ATA~1999-8-5~191~D~70~70~99~
Omri Gandelman~~ISR~MEI~~2000-5-16~188~E~69~69~16~2029
Lassana Coulibaly~~MLI~MC~~1996-4-10~183~D~69~70~29~2027
Danilo Veiga~Danilo Filipe de Melo Veiga~POR~LD~~2002-9-25~183~D~68~70~17~2027
Oumar Ngom~~MTN~VOL~~2004-3-9~184~D~68~72~79~2029
Mohamed Kaba~~GUI~MC~VOL~2001-10-27~185~D~68~69~77~2027
Gaby Jean~~FRA~ZAG~~2000-2-19~191~E~65~67~18~2027
Konan N'Dri~Konan Ignace Jocelyn N'Dri~NIG~PD~ATA~2000-8-27~174~E~65~66~11~2027
Youssef Maleh~~MAR~MC~VOL~1998-8-22~177~E~65~66~14~2027
Hjalte Lærke~~DIN~MC~~2001-6-27~~~65~65~34~
Corrie Ndaba~Corrie Richard Ndaba~IRL~LE~ZAG~1999-12-25~188~E~62~63~3~2028
Sadik Fofana~~TOG~VOL~ZAG~2003-5-16~192~D~62~63~8~2029
Amar Fatah~Amar Abdirahman Ahmed Fatah~SUE~PE~~2004-2-19~180~D~61~65~7~
Olaf Gorter~Olaf Gooitzen Paul Gorter~HOL~VOL~MC~2005-1-31~181~D~61~67~28~2029
Marlon Ubani~~ALE~ZAG~~2004-3-21~~~61~65~36~
Paco Esteban~Francisco Esteban Sánchez~ESP~ATA~~2006-5-2~185~~59~67~22~
Plamen Penev~~BUL~GOL~~2008-4-22~193~E~58~70~33~
Niko Kovač~~BOS~VOL~~2005-4-8~185~D~58~63~80~2029
Marco Bleve~~ITA~GOL~~1995-10-18~184~D~57~57~1~
Ali Dembélé~Ali Bina Dembélé~FRA~LD~~2004-1-5~189~D~55~60~2~2027`);
T('MIL', 87, 'Ruben Amorim', `
Mike Maignan~Mike Peterson Maignan~FRA~GOL~~1995-7-3~191~D~85~86~16~2031
Christian Pulisic~Christian Mate Pulisic~EUA~PD~MEI~1998-9-18~178~D~84~85~11~2027
Strahinja Pavlović~~SER~ZAG~~2001-5-24~194~E~84~85~31~2028
Gonçalo Ramos~Gonçalo Matias Ramos~POR~ATA~~2001-6-20~185~D~83~83~9~
Omari Hutchinson~Omari Elijah Giraud-Hutchinson~ING~MEI~~2003-10-30~174~E~83~85~20~2027
Mario Gila~Mario Gila Fuentes~ESP~ZAG~LD~2000-8-29~185~D~83~84~34~
Adrien Rabiot~Adrien Thibault Marie Rabiot~FRA~MC~MEI~1995-4-3~191~E~82~84~12~
Ardon Jashari~~SUI~VOL~MC~2002-7-30~181~E~82~82~30~2030
Koni De Winter~~BEL~ZAG~~2002-6-12~191~D~81~81~5~2030
Diego Moreira~Diego Manuel Jadon da Silva Moreira~BEL~PE~~2004-8-6~179~E~81~83~22~
Fikayo Tomori~Oluwafikayomi Oluwadamilola Tomori~ING~ZAG~LD~1997-12-19~185~D~80~81~23~2027
Samuel Chukwueze~Samuel Chimerenka Chukwueze~NIG~PD~LD~1999-5-22~172~E~80~80~21~2028
Alexis Saelemaekers~Alexis Jesse M. Saelemaekers~BEL~PD~LD~1999-6-27~180~D~80~81~56~2031
Luka Modrić~~CRO~MC~~1985-9-9~172~D~79~80~14~
Davide Bartesaghi~~ITA~LE~~2005-12-29~193~E~79~83~33~2030
Matteo Gabbia~~ITA~ZAG~~1999-10-21~190~D~79~80~46~2029
Yunus Musah~~EUA~MC~~2002-11-29~178~D~78~79~80~2028
Pervis Estupiñán~Pervis Josué Estupiñán Tenorio~EQU~LE~~1998-1-21~175~E~77~79~2~2030
Ruben Loftus-Cheek~Ruben Ira Loftus-Cheek~ING~MC~~1996-1-23~191~D~77~78~8~2027
Léo Paul Bouyer~~FRA~GOL~~1998-11-14~~~76~77~41~
Pietro Terracciano~~ITA~GOL~~1990-3-8~193~D~73~74~1~2027
Filippo Terracciano~~ITA~VOL~~2003-4-17~186~~73~76~42~
Francesco Camarda~~ITA~ATA~~2008-3-10~189~D~73~85~73~
Alphadjo Cisse~~ITA~MEI~PE~2006-10-22~178~D~71~79~70~
Sankhoun Diawara~Sankhoun Bocoum Diawara~FRA~ZAG~LE~2006-1-13~188~~68~76~13~
Silvano Vos~Silvano Cliff Robbie Vos~HOL~VOL~~2005-3-16~189~D~66~70~55~2029
Lorenzo Ossola~~ITA~MEI~~2007-2-12~~~64~74~40~
Nirash Perera~Nirash Raffaello Perera~ITA~ZAG~~2007-1-2~~~63~70~47~
El Hadji Malick Cissé~~SEN~ZAG~~2008-1-4~185~~63~73~48~
Emanuele Borsani~~ITA~PE~~2008-1-8~178~D~62~75~45~`);
T('MON', 74, 'Ivan Jurić', `
Jan Ziółkowski~~POL~ZAG~~2005-6-5~194~D~76~79~4~2027
Cyril Ngonge~~BEL~PD~PE~2000-5-26~177~E~74~76~16~2027
Exequiel Zeballos~Oscar Exequiel Zeballos~ARG~PD~PE~2002-4-24~170~D~74~75~22~
Patrick Cutrone~~ITA~ATA~MEI~1998-1-3~183~D~73~73~10~
Ebenezer Akinsanmiro~Ebenezer Ajodun Akinsanmiro~NIG~MC~VOL~2004-11-25~184~D~73~75~14~2027
Andrea Colpani~~ITA~MEI~MC,PD~1999-5-11~184~E~73~74~28~
Matteo Pessina~~ITA~MC~VOL~1997-4-21~187~E~73~73~32~2027
Dany Mota~Dany Mota Carvalho~POR~ATA~PD~1998-5-2~180~D~72~73~47~2027
Idrissa Touré~~ALE~PD~LD~1998-4-29~188~D~72~73~27~
Michael Folorunsho~Michael Ijemuan Folorunsho~ITA~MC~VOL~1998-2-7~190~D~72~73~90~2027
Jay Robinson~Jay Steven Robinson~ING~PE~MEI~2007-3-15~176~D~71~80~46~2027
Noel Törnqvist~Noel Max Joachim Törnqvist~SUE~GOL~~2002-2-1~197~E~69~70~1~2027
Saba Goglichidze~~GEO~ZAG~~2004-6-25~193~D~69~73~2~2027
Samuele Birindelli~~ITA~LD~~1999-7-19~175~D~68~69~19~
Andrea Carboni~~ITA~ZAG~~2001-2-4~185~E~68~69~44~2029
Gustavo Varela~Gustavo Miguel Pereira Sousa Varela~POR~ATA~~2005-1-30~184~D~68~73~9~
Ricardo Mangas~Ricardo Luís Chaby Mangas~POR~LE~~1998-3-19~179~E~67~67~7~2027
Omari Forson~Omari Nathan Forson~ING~PD~PE,MEI~2004-7-20~179~E~66~71~11~2028
Patrick Ciurria~~ITA~PD~MEI~1995-2-9~178~D~66~67~26~2028
Lorenzo Lucchesi~~ITA~ZAG~~2003-5-9~190~E~65~67~3~
Keita Baldé~Keita Baldé Diao~SEN~PE~ATA,PD~1995-3-8~178~D~65~65~17~2027
Eddy Kouadio~Eddy Nda Konan Kouadio~ITA~ZAG~~2006-5-7~191~D~65~72~60~2027
Demba Thiam~Demba Thiam Ngagne~SEN~GOL~~1998-3-9~202~~64~64~20~
Yvan Maye~Yvan Ezekiel Kouadio Maye~FRA~ZAG~~2006-3-21~190~E~62~72~5~2027
Valentin Antov~Valentin Ivaylov Antov~BUL~ZAG~VOL~2000-11-9~187~D~62~62~6~2027
Adam Bakoune~~MAR~LD~~2006-2-6~192~~58~66~24~
Kevin Martins~Kevin Maussi Martins~ITA~PD~~2005-1-31~180~D~58~64~70~
Aljaž Strajnar~~SVN~GOL~~2007-8-16~~~57~67~43~
Leonardo Colombo~~ITA~VOL~~2005-6-4~179~D~56~61~21~2029
Mathis Mout~~ITA~VOL~~2007-8-6~~~54~63~80~`);
T('ROM', 87, 'Gian Piero Gasperini', `
Manu Koné~Kouadio Emmanuel Boris Koné~FRA~MC~~2001-5-17~185~D~86~86~17~2029
Mile Svilar~~SER~GOL~~1999-8-27~189~D~86~86~99~2030
Donyell Malen~~HOL~ATA~PE~1999-1-19~176~D~85~86~14~2030
Evan Ndicka~Obite Evan Ndicka~CMF~ZAG~~1999-8-20~192~E~84~85~5~2028
Matías Soulé~Matías Soulé Malvano~ARG~PD~MEI,ATA~2003-4-15~182~E~84~85~18~2029
Wesley~Wesley Vinícius França Lima~BRA~LD~LE~2003-9-6~178~D~84~85~43~2030
Konstantinos Koulierakis~~GRE~ZAG~~2003-11-28~188~E~82~82~3~
Santiago Castro~Santiago Tomás Castro~ARG~ATA~~2004-9-18~182~D~82~87~9~
Niccolò Pisilli~~ITA~MC~~2004-9-23~181~D~82~85~61~2029
Gianluca Mancini~~ITA~ZAG~~1996-4-17~190~D~80~81~23~2027
Leonardo Balerdi~Leonardo Julián Balerdi Rosa~ARG~ZAG~~1999-1-26~188~D~80~80~26~2027
Rodrigo Mora~Rodrigo Mora de Carvalho~POR~MEI~PD~2007-5-5~168~D~80~88~86~
Daniele Ghilardi~~ITA~ZAG~~2003-1-6~189~D~80~80~87~2030
Nahuel Molina~Nahuel Molina Lucero~ARG~LD~~1998-4-6~175~D~79~80~20~
Bryan Cristante~~ITA~VOL~~1995-3-3~186~D~77~78~4~2027
Marten de Roon~Marten Elco de Roon~HOL~VOL~~1991-3-29~186~D~77~78~15~
Lorenzo Pellegrini~~ITA~MEI~~1996-6-19~186~D~77~77~7~
Paulo Dybala~Paulo Bruno Exequiel Dybala~ARG~ATA~MEI~1993-11-15~177~E~77~78~21~
Mario Hermoso~Mario Hermoso Canseco~ESP~ZAG~~1995-6-18~184~E~77~78~22~2027
Levente Kilvinger~~HUN~GOL~~1998-11-22~~~75~76~12~
Devyne Rensch~Devyne Fabian Jairo Rensch~HOL~LD~LE~2003-1-18~181~D~75~76~2~2029
Lorenzo Paratici~~ITA~PE~~1998-10-4~~~74~74~72~2027
Valerio Maccaroni~~ITA~MC~~2001-7-4~~~72~73~64~
Mandjou Camara~~GUI~ATA~~2002-5-16~~~71~72~78~
Devis Vásquez~Devis Estiven Vásquez Llach~COL~GOL~~1998-5-12~195~D~68~69~32~2027
Emanuele Lulli~~ITA~LD~~2007-8-17~184~D~60~70~77~2027
Alessandro Di Nunzio~~ITA~MC~~2007-4-21~184~~60~69~63~
Antonio Arena~~ITA~ATA~~2009-2-10~188~E~54~66~68~2028`);
T('NAP', 87, 'Massimiliano Allegri', `
Rasmus Højlund~Rasmus Winther Højlund~DIN~ATA~~2003-2-4~191~E~87~88~19~2030
Scott McTominay~Scott Francis McTominay~ESC~MC~~1996-12-8~193~D~86~87~8~2028
Alessandro Buongiorno~~ITA~ZAG~~1999-6-6~190~E~83~83~4~2029
Vanja Milinković-Savić~~SER~GOL~~1997-2-20~202~D~83~83~32~2030
David Neres~David Neres Campos~BRA~PD~~1997-3-3~175~E~82~82~7~2028
Kevin De Bruyne~~BEL~MEI~~1991-6-28~181~D~82~83~11~2027
Alisson Santos~Alisson de Almeida Santos~BRA~PE~~2002-9-27~177~D~82~83~27~2030
Sam Beukema~~HOL~ZAG~~1998-11-17~188~D~81~81~31~2030
Frank Anguissa~André-Frank Zambo Anguissa~CAM~MC~~1995-11-16~184~D~81~82~99~2027
Noa Lang~Noa Noëll Lang~HOL~PE~~1999-6-17~170~D~81~81~70~2030
Billy Gilmour~Billy Clifford Gilmour~ESC~VOL~~2001-6-11~170~D~80~81~6~2029
Amir Rrahmani~Amir Kadri Rrahmani~KOS~ZAG~~1994-2-24~192~D~80~80~13~2027
Lorenzo Lucca~~ITA~ATA~~2000-9-10~201~D~80~81~20~2030
Giovanni Di Lorenzo~~ITA~LD~~1993-8-4~183~D~80~81~22~2028
Stanislav Lobotka~~SVK~VOL~~1994-11-25~168~D~80~81~68~2027
Benoît Badiashile~Benoît Ntambue Badiashile Mukinayi Baya~FRA~ZAG~~2001-3-26~194~E~79~80~5~2027
Mathías Olivera~Mathías Olivera Miramontes~URU~LE~ZAG~1997-10-31~184~E~79~80~17~2030
Antonio Vergara~~ITA~MEI~PE~2003-1-16~182~E~79~81~26~2030
Alex Meret~~ITA~GOL~~1997-3-22~190~E~78~79~1~2027
Claudio Pugliese~~ITA~GOL~~1998-10-26~~~78~78~12~
Mykyta Melnyk~~UCR~LE~~1999-10-21~~~78~78~39~
Rafa Marín~Rafael Marín Zamora~ESP~ZAG~~2002-5-19~191~D~77~79~16~
Matteo Politano~~ITA~PD~LD~1993-8-3~171~E~77~78~21~2028
Giovane~Giovane Santana do Nascimento~BRA~ATA~PD~2003-11-24~184~E~77~78~23~2030
Leonardo Spinazzola~~ITA~LE~~1993-3-25~186~D~75~76~37~2028
Claudio Lieto~~ITA~ZAG~~2003-4-28~~~75~78~40~
Luca Marianucci~~ITA~ZAG~~2004-7-23~194~D~73~77~35~2030
Milton Pereyra~~ARG~ATA~~2004-2-5~~~70~74~36~
Andrea Chiummariello~~ITA~VOL~~2005-1-21~~~67~72~38~
Francisco Baridó~Francisco Martín Baridó~ARG~VOL~~2007-12-31~175~~63~72~18~`);
T('PAR', 77, 'Alberto Gilardino', `
Mandela Keita~Lamine Mandela Keita~BEL~VOL~~2002-5-10~180~D~80~82~16~2029
Adrián Bernabé~Adrián Bernabé García~ESP~MC~MEI~2001-5-26~170~E~79~80~10~2027
El Bilal Touré~~MLI~PE~ATA~2001-10-3~184~D~78~78~19~2027
Diego Carlos~Diego Carlos Santos Silva~BRA~ZAG~~1993-3-15~186~D~77~79~34~2027
Mariano Troilo~Mariano Emir Troilo~ARG~ZAG~~2003-6-21~194~D~76~77~37~2030
Giovanni Fabbian~~ITA~MEI~~2003-1-14~190~D~76~78~80~2027
Matija Frigan~~CRO~ATA~PE~2003-2-11~185~E~74~77~20~
Sascha Britschgi~~SUI~LD~~2006-8-27~182~D~74~81~27~
Abdoulaye Ndiaye~Abdoulaye Niakhaté Ndiaye~SEN~ZAG~~2002-4-10~195~E~73~74~3~2029
Vincent Sierro~Vincent Olivier Sierro~SUI~MC~~1995-10-8~185~D~73~74~4~
Enrico Delprato~Enrico Del Prato~ITA~LD~ZAG,VOL~1999-11-10~186~D~73~75~15~2027
Hans Nicolussi Caviglia~~ITA~VOL~~2000-6-18~180~D~73~75~41~
Christian Ordóñez~Christian Nahuel Ordóñez~ARG~MC~VOL~2004-7-24~177~D~73~75~32~2030
David Romero~José David Romero~ARG~ATA~PE~2003-3-25~179~D~72~75~9~
Nesta Elphege~~FRA~ATA~PE~2001-1-9~196~E~71~72~23~2030
Emanuele Valeri~~ITA~LE~ZAG~1998-12-7~180~E~69~70~14~2028
Benjamin Cremaschi~~EUA~MC~~2005-3-2~180~D~69~75~8~2031
Lautaro Valenti~Lautaro Rodrigo Valenti~ARG~ZAG~~1999-1-14~188~E~67~68~5~2027
Edoardo Corvi~~ITA~GOL~~2001-3-23~187~D~67~67~40~2029
Pontus Almqvist~Pontus Skule Erik Almqvist~SUE~PD~~1999-7-10~183~E~66~67~11~2027
Franco Carboni~Franco Ezequiel Carboni~ARG~LE~PE~2003-4-4~190~E~62~63~29~2030
Giovanni Daffara~~ITA~GOL~~2004-12-5~194~D~61~64~30~
Simone Ghidotti~~ITA~GOL~~2000-3-19~193~D~58~59~22~
Abdou-Salam Konate~~SEN~MC~~2006-11-25~189~D~54~61~47~2027
Ousmane Diallo~Ousmane Diallo Thiao~ESP~PD~~2007-6-12~~~53~62~7~
Dominik Drobnič~~SVN~ZAG~~2007-4-5~195~E~53~63~72~
Simone Lontani~~ITA~MEI~ATA,PD~2008-1-17~181~~48~59~76~
Thomás de Martis~Thomás de Martis de la Rosa~ARG~ATA~PE~2008-6-26~181~D~45~58~25~2027`);
T('SAS', 79, 'Roberto D\'Aversa', `
Ismaël Koné~Ismaël Kenneth Jordan Koné~CAN~MC~VOL~2002-6-16~188~D~82~82~90~2030
Armand Laurienté~~FRA~PE~ATA,PD~1998-12-4~171~D~80~80~45~2029
Sebastiano Esposito~~ITA~ATA~MEI~2002-7-2~183~D~79~79~94~2027
Domenico Berardi~~ITA~PD~~1994-8-1~183~E~78~79~10~2029
Jay Idzes~Jay Noah Idzes~IDN~ZAG~~2000-6-2~190~D~78~79~21~2029
Kristian Thorstvedt~~NOR~MC~VOL~1999-3-13~189~E~77~78~42~2027
Arijanet Muric~Arijanet Anan Muric~KOS~GOL~~1998-11-7~198~D~77~77~49~
Cristian Volpato~~AUS~MEI~PE~2003-11-15~187~E~76~79~7~2028
Benja Domínguez~~ARG~PE~~2003-9-19~172~D~76~79~25~2027
Kieron Bowie~Kieron Thomas Bowie~ESC~ATA~PE~2002-9-21~187~E~74~76~9~2027
Nemanja Matić~~SER~VOL~~1988-8-1~194~E~74~74~18~2027
Luca Lipani~~ITA~VOL~MC~2005-5-18~185~D~73~78~35~2028
Ibrahim Sulemana~Ibrahim Sulemana Kakari~GAN~VOL~~2003-5-22~180~D~73~76~55~2027
Josh Doig~Josh Thomas Doig~ESC~LE~ZAG~2002-5-18~189~E~72~73~3~2028
Sebastian Walukiewicz~Sebastian Wiktor Walukiewicz~POL~LD~ZAG~2000-4-5~188~D~72~73~6~
Vasilije Adžić~~MNE~MEI~~2006-5-12~187~D~72~78~17~2027
Rafa Obrador~Rafael Obrador Burguera~ESP~LE~~2004-2-24~180~E~71~74~33~2027
Stefano Turati~~ITA~GOL~~2001-9-5~191~D~71~72~80~2028
Daniel Boloca~~ROM~VOL~MC~1998-12-22~188~D~71~71~11~2028
Duje Ćaleta-Car~~CRO~ZAG~~1996-9-17~193~D~70~72~15~
Fedde Leysen~~BEL~ZAG~~2003-7-9~187~E~70~71~16~2027
Fali Candé~~GNB~ZAG~~1998-1-24~184~E~69~70~5~2029
Ignace Van Der Brempt~~BEL~LD~~2002-4-1~187~D~69~70~20~2027
Darryl Bakola~~FRA~MEI~~1998-11-19~178~~66~67~50~
Cas Odenthal~~HOL~ZAG~~2000-9-26~190~D~65~66~26~2027
Nicholas Pierini~~ITA~PD~PE~1998-8-6~176~D~61~63~77~2027
Giacomo Satalino~~ITA~GOL~~1999-5-20~188~D~60~61~12~
Andrea Ghion~~ITA~VOL~~2000-2-23~174~D~60~60~8~2029
Yeferson Paz~Yeferson Santos Paz Blandón~COL~LD~~2002-6-13~179~D~59~60~27~2027
Simone Cinquegrano~~ITA~PD~LD~2004-6-25~192~D~59~63~46~`);
T('TOR', 77, 'Ignazio Abate', `
Lucas Perri~Lucas Estella Perri~BRA~GOL~~1997-12-10~197~D~79~80~20~2027
Cesare Casadei~~ITA~MC~VOL~2003-1-10~192~D~79~79~22~2029
Pietro Comuzzo~~ITA~ZAG~~2005-2-20~185~D~78~83~15~2027
Nikola Vlašić~~CRO~MEI~~1997-10-4~179~D~77~77~10~2027
Giovanni Simeone~Giovanni Pablo Simeone Baldini~ARG~ATA~~1995-7-5~181~D~77~77~18~2028
Daniel Bragança~Daniel Santos Bragança~POR~MC~VOL~1999-5-27~178~E~77~78~21~2027
Nathan Patterson~Nathan Kenneth Patterson~ESC~LD~~2001-10-16~183~D~76~77~2~
Rolando Mandragora~~ITA~VOL~~1997-6-29~183~E~76~77~8~
Duván Zapata~Duván Esteban Zapata Banguero~COL~ATA~~1991-4-1~188~D~76~77~91~2028
Saúl Coco~Saúl Basilio Coco-Bassey Oubiña~GEQ~ZAG~~1999-2-9~188~D~75~75~23~2029
Niccolò Fortini~~ITA~LE~LD~2006-2-13~185~D~74~79~29~2027
Ardian Ismajli~~ALB~ZAG~~1996-9-30~185~D~74~75~44~2027
Rafik Belghali~~AGL~LD~~2002-6-7~180~D~74~75~45~
Ché Adams~Che Sac Everton Fred Adams~ESC~ATA~~1996-7-13~175~D~74~74~19~2027
Zakaria Aboukhlal~~MAR~PD~~2000-2-18~179~D~73~75~7~2029
Emirhan İlkhan~~TUR~MC~~2004-6-1~175~D~72~77~6~2027
Gaetano Oristanio~Gaetano Pio Oristanio~ITA~MEI~~2002-9-28~174~E~72~72~11~2027
Gvidas Gineitis~~LTU~MC~MEI~2004-4-15~191~E~72~76~66~2029
Ricardo Rodriguez~Ricardo Iván Rodriguez Araya~SUI~LE~~1992-8-25~182~E~71~72~13~
Franco Israel~Franco Israel Wibmer~URU~GOL~~2000-4-22~190~D~70~71~81~2028
Sandro Kulenović~~CRO~ATA~~1999-12-4~191~D~70~71~17~2029
Cristiano Biraghi~~ITA~LE~~1992-9-1~186~E~69~69~3~2027
Pietro Pellegri~~ITA~ATA~~2001-3-17~189~D~69~70~9~
Kian Fitz-Jim~Kian Franklin Fitz-Jim~HOL~MC~~2003-7-5~174~D~69~71~28~
Eray Cömert~Eray Ervin Cömert~SUI~ZAG~~1998-2-4~183~D~68~68~5~
Manuel Carrascosa~~ESP~LD~~1999-9-3~~~65~66~63~
Andrea Luongo~~ITA~MC~~2001-6-21~~~64~65~79~
Diego Mascardi~~ITA~GOL~~2006-9-26~198~~58~67~26~
Zalán Kugyela~~HUN~PE~~2007-7-20~180~E~52~62~94~2028
Alessio Cacciamani~~ITA~PE~PD~2007-6-29~175~D~50~57~77~`);
T('UDI', 77, 'Paolo Zanetti', `
Oumar Solet~Oumar Mickaël Solet Bomawoko~CMF~ZAG~~2000-2-7~192~D~81~81~28~2027
Nicolò Zaniolo~~ITA~ATA~MEI,PD~1999-7-2~190~E~79~79~10~2029
Maduka Okoye~Maduka Emilio Okoye~NIG~GOL~~1999-8-28~198~D~79~79~40~2028
David Alaba~David Olatukunbo Alaba~AUT~ZAG~LE~1992-6-24~180~E~76~76~5~
Keinan Davis~Keinan Vincent Joseph Davis~ING~ATA~~1998-2-13~191~E~76~76~9~2031
Jurgen Ekkelenkamp~Jurgen Peter Ekkelenkamp~HOL~MC~VOL~2000-4-5~188~D~76~77~32~2029
Jesper Karlström~Jesper Kewe Karlström~SUE~VOL~MC~1995-6-21~182~D~74~75~8~2028
Nicolò Bertola~~ITA~ZAG~~2003-3-23~192~D~74~74~13~2030
Lennon Miller~Lennon Lee Miller~ESC~MC~MEI~2006-8-25~182~D~74~82~38~2030
Hassane Kamara~~CMF~LE~~1994-3-5~168~E~73~74~11~2027
Unai Gómez~Unai Gómez Etxebarria~ESP~MEI~~2003-5-25~183~E~72~74~46~
Alessandro Zanoli~~ITA~LD~~2000-10-3~188~D~72~73~59~
Idrissa Gueye~~SEN~ATA~~2006-9-16~188~D~72~78~7~
Jakub Piotrowski~~POL~MC~VOL~1997-10-4~188~D~72~72~24~2029
Mërgim Vojvoda~~KOS~LD~~1995-2-1~187~D~71~72~23~
Bartosz Mrozek~~POL~GOL~~2000-2-23~191~D~71~71~41~
Sandi Lovrić~~SVN~MC~VOL~1998-3-28~180~D~70~71~4~
Giorgi Chakvetadze~~GEO~MEI~PE,MC~1999-8-29~183~D~70~70~30~
James Abankwah~James Bright Adusei Abankwah~IRL~ZAG~LD~2004-1-16~188~D~69~72~14~
Vakoun Bayo~Vakoun Issouf Bayo~CMF~ATA~~1997-1-10~184~D~69~69~15~2028
Christian Kabasele~~BEL~ZAG~~1991-2-24~187~D~69~69~27~2027
Enzo Ebosse~Enzo Jacques Rodolphe Ebosse~CAM~ZAG~~1999-3-11~185~E~69~70~77~
Juan David Arizala~Juan David Arizala Micolta~COL~PE~LE~2005-10-10~183~E~68~73~20~2030
Lazar Jovanović~~SER~PD~ATA~2006-11-30~184~E~67~74~91~
Matteo Palma~~ITA~ZAG~~2008-3-13~194~D~67~78~16~2028
Oier Zarraga~Oier Zarraga Egaña~ESP~MC~~1999-1-4~175~D~65~66~6~2027
Daniele Padelli~~ITA~GOL~~1985-10-25~191~D~63~64~93~2027
Giulio Vinciati~~ITA~ATA~~2007-8-29~180~D~52~62~45~2029`);
T('VEN', 73, 'Davide Nicola', `
Akor Adams~Akor Jerome Adams~NIG~ATA~~2000-1-29~190~D~79~80~45~
Alfred Duncan~Joseph Alfred Duncan~GAN~MC~VOL~1993-3-10~178~E~76~77~32~
Simon Sohm~~SUI~MC~~2001-4-11~188~D~75~75~19~2027
Filip Stanković~~SER~GOL~~2002-2-25~187~D~74~75~1~2029
Albion Rrahmani~~KOS~ATA~~2000-8-31~188~D~74~75~7~
Armel Bella-Kotchap~~ALE~ZAG~~2001-12-11~190~D~74~76~17~
Matías Moreno~Matías Agustín Moreno~ARG~ZAG~~2003-9-24~193~D~73~76~2~2027
Juan Jesus~Juan Guilherme Nunes Jesus~BRA~ZAG~LE~1991-6-10~185~E~73~74~15~
Gianluca Busio~Gianluca Cristiano Busio~EUA~MC~VOL~2002-5-28~172~D~73~73~6~2028
Redouane Halhal~~MAR~ZAG~~2003-3-5~188~D~72~73~25~
Toma Bašić~~CRO~MC~~1996-11-25~190~E~71~72~26~
Thierry Correia~Thierry Rendall Correia~POR~LD~~1999-3-9~176~D~68~69~14~
Pasquale Mazzocchi~~ITA~LD~LE~1995-7-27~183~D~68~69~70~2027
Lorenzo Montipò~~ITA~GOL~~1996-2-20~191~D~68~68~96~
Kike Pérez~Enrique Pérez Muñoz~ESP~MC~~1997-2-14~184~E~68~69~71~2027
Ridgeciano Haps~Ridgeciano Delano Leandro Haps~SUR~LE~~1993-6-12~176~E~67~68~5~
Joël Schingtienne~Joël Marcel Schingtienne~BEL~ZAG~~2002-8-14~188~D~67~68~3~
Antoine Hainaut~~FRA~LD~~2002-2-18~187~D~66~67~18~
Richie Sagrado~Richie Sagrado Sebastiao~BEL~LD~~2004-1-30~182~D~66~71~20~2028
Þórir Jóhann Helgason~~ISL~MC~MEI~2000-9-28~187~D~66~67~21~
Lion Lauberbach~~ALE~ATA~PE~1998-2-15~194~E~66~67~29~
Bartol Franjić~~CRO~LE~VOL,ZAG~2000-1-14~180~E~65~66~4~
Lamine Fanne~Mouhamed Lamine Fanne Dabo~ESP~MC~MEI~2004-1-30~185~D~65~72~8~
John Yeboah~John Yeboah Zamora~EQU~ATA~MEI,PE~2000-6-23~170~E~65~67~10~2028
Lorenzo Berardi~~ITA~MC~~2001-6-19~~~64~64~36~
Alessio Pozzi~~ITA~GOL~~2004-2-16~~~60~64~28~
Matteo Dagasso~~ITA~VOL~~2004-4-1~175~~60~64~30~
Simone Panada~~ITA~VOL~~2002-6-2~175~D~57~57~55~
Kornel Lisman~~POL~PE~PD~2006-2-20~186~D~57~63~56~
Toni Fernández~Antonio Fernández Casino~ESP~MEI~ATA,PD~2008-7-15~175~E~52~61~77~2027`);
T('AUG', 77, 'Manuel Baum', `
Chrislain Matsima~Chrislain Iris Aurel Matsima~FRA~ZAG~~2002-5-15~193~D~81~81~5~2030
Finn Dahmen~Finn Gilbert Dahmen~ALE~GOL~~1998-3-27~186~D~80~81~1~2027
Alexis Claude-Maurice~~FRA~MEI~ATA~1998-6-6~175~D~79~79~20~2027
Noahkai Banks~Noahkai Dominic Banks~ALE~ZAG~~2006-12-1~193~D~78~86~40~2029
Fabian Rieder~~SUI~MEI~~2002-2-16~181~E~77~78~32~
Mert Kömür~~ALE~MEI~~2005-7-17~183~D~76~80~10~2029
Han-Noah Massengo~~FRA~MC~VOL~2001-7-7~175~D~75~76~4~2030
Arijon Ibrahimović~~ALE~MEI~PD~2005-12-11~176~D~75~79~21~2027
Anton Kade~~ALE~MEI~PE~2004-1-17~185~D~75~80~30~2029
Seol Young-woo~~COR~LD~LE~1998-12-5~183~D~74~75~7~
Juma Bah~Abdulai Juma Bah~SLE~ZAG~~2006-4-11~195~D~74~80~35~2027
Marius Wolf~~ALE~LD~LE~1995-5-27~188~D~71~72~27~2027
Jeffrey Gouweleeuw~~HOL~ZAG~~1991-7-10~188~D~70~72~6~2027
Hennes Behrens~~ALE~LE~~2005-1-19~177~D~70~75~16~
Robin Fellhauer~Robin Salvatore Fellhauer~ALE~VOL~LD~1998-1-21~185~D~70~71~19~2029
Nediljko Labrović~~CRO~GOL~~1999-10-10~194~D~70~71~22~2029
Rodrigo Ribeiro~Rodrigo Duarte Ribeiro~POR~ATA~~2005-4-28~185~D~69~74~9~
Michael Gregoritsch~~AUT~ATA~PE~1994-4-18~193~E~69~70~11~2027
Steve Mounié~Steve Michel Mounié~BNI~ATA~~1994-9-29~190~D~69~70~15~
Uchenna Ogundu~~NIG~ATA~PD~2006-5-12~188~D~68~76~39~
Yannik Keitel~~ALE~VOL~~2000-2-15~186~D~67~67~14~2027
Calvin Brackelmann~Calvin Marc Brackelmann~ALE~ZAG~~1999-8-22~196~~67~68~2~
Tim Breithaupt~~ALE~VOL~~2002-2-7~192~D~67~68~18~
Sima Suso~Klaus Sima Suso~ALE~VOL~~2005-5-28~190~~60~66~8~
Tom Wisbereit~~ALE~GOL~~2007-11-17~195~~55~66~48~
Tim Schnitzer~~ALE~VOL~~2008-2-7~186~~52~64~37~2029
Faik Sakar~Faik Gazi Jonas Sakar~ALE~MEI~MC,ATA~2008-1-14~176~D~51~62~23~
Mahmut Küçükşahin~Mahmut Can Küçükşahin~TUR~VOL~~2004-4-7~175~D~51~55~42~2027`);
T('UNB', 77, 'Jess Thorup', `
Leopold Querfeld~~AUT~ZAG~~2003-12-20~190~D~80~81~14~
Frederik Rønnow~Frederik Riis Rønnow~DIN~GOL~~1992-8-4~190~D~76~77~1~
Aljoscha Kemlein~~ALE~VOL~~2004-8-2~185~D~76~79~6~2029
Andrej Ilić~~SER~ATA~~2000-4-3~189~D~76~77~23~2027
Emmanuel Latte Lath~Emmanuel Delan Junior Latte Lath~CMF~ATA~~1999-1-1~177~D~76~77~29~2027
Tom Rothe~Tom Alexander Rothe~ALE~LE~ZAG~2004-10-29~192~E~75~79~15~
Zeno Van Den Bosch~~BEL~ZAG~~2003-7-6~192~D~73~76~4~
András Schäfer~~HUN~MC~VOL~1999-4-13~178~D~72~72~13~2027
Michel Aebischer~~SUI~MC~VOL~1997-1-6~183~D~72~72~20~
Felix Uduokhai~Felix Ohis Uduokhai~ALE~ZAG~~1997-9-9~193~E~71~72~2~
Rani Khedira~~TUN~VOL~~1994-1-27~189~D~71~71~8~
Derrick Köhn~Derrick Arthur Köhn~GAN~LE~~1999-2-4~180~E~71~72~17~2029
Janik Haberer~~ALE~MC~VOL~1994-4-2~186~D~71~71~19~2027
Livan Burcu~Livan Baha Burcu~TUR~PE~PD~2004-9-28~178~D~70~73~9~
Jeong Woo-yeong~~COR~MEI~ATA~1999-9-20~179~D~70~70~11~
Josip Juranović~~CRO~LD~~1995-8-16~173~D~70~70~18~
Oliver Burke~Oliver Jasen Burke~ESC~ATA~PD~1997-4-7~188~D~70~70~7~2029
Marvin Friedrich~~ALE~ZAG~~1995-12-13~193~D~69~69~5~
Robert Skov~Robert Faxe Skov~DIN~PE~PD~1996-5-20~183~E~69~69~24~
Christopher Trimmel~~AUT~LD~~1987-2-24~189~D~68~69~28~2027
Marin Ljubičić~~CRO~ATA~~2002-2-28~183~D~68~69~27~
Tim Skarke~~ALE~ATA~~1996-9-7~181~D~67~68~21~
Kastriot Imeri~~SUI~PE~~2000-6-27~173~D~67~68~30~
Stanley Nsoki~Stanley Pierre Nsoki~FRA~ZAG~~1999-4-9~184~E~67~67~34~
Julien Friedrich~~ALE~ATA~~2002-5-12~~~65~65~38~
Carl Klaus~Carl Friedrich Georg Klaus~ALE~GOL~~1994-1-16~189~D~63~64~25~
Matheo Raab~~ALE~GOL~~1998-12-18~186~D~63~63~31~
Linus Güther~~ALE~PE~MEI~2010-4-8~175~D~54~72~49~2028
Andrik Markgraf~~ALE~LE~~2006-3-7~172~E~53~59~3~
Mekhi Gray~Mekhi Anthony Gray~JAM~ATA~~2007-2-19~197~~53~61~32~`);
T('SVW', 77, 'Daniel Thioune', `
Jens Stage~Jens Dalsgaard Stage~DIN~MC~VOL~1996-11-8~187~D~80~80~6~2028
Marco Friedl~~AUT~ZAG~LE~1998-3-16~187~E~76~77~32~2028
Niclas Füllkrug~~ALE~ATA~~1993-2-9~189~D~75~76~10~2027
Arthur~Arthur Augusto de Matos Soares~BRA~LD~~2003-3-17~173~D~75~76~13~2027
Senne Lynen~Senne Maaike Lynen~BEL~VOL~~1999-2-19~185~D~75~75~14~
Mitchell Weiser~Mitchell-Elijah Weiser~ALE~LD~~1994-4-21~177~D~73~74~8~2027
Eren Dinkçi~Eren Sami Dinkçi~TUR~PD~MEI~2001-12-13~188~D~73~74~18~2027
Oskar Wójcik~~POL~ZAG~~2003-7-21~191~D~72~75~3~
Felix Agu~~NIG~LE~LD~1999-9-27~180~D~72~72~27~2027
Youri Regeer~Youri Pieter Regeer~HOL~VOL~LD~2003-8-18~177~D~72~75~44~2027
Justin Njinmah~Justin Gideon Njinmah~ALE~PD~PE~2000-11-15~182~D~72~73~11~
Karl Hein~Karl Jakob Hein~ETN~GOL~~2002-4-13~193~D~71~71~1~
Niklas Stark~~ALE~ZAG~VOL~1995-4-14~190~D~71~72~4~
Amos Pieper~~ALE~ZAG~~1998-1-17~192~D~71~72~5~
Moussa N'Diaye~~SEN~LE~ZAG~2002-6-18~181~E~71~72~16~2027
Marco Grüll~~AUT~PE~PD~1998-7-6~182~D~71~71~17~
Alexander Schlager~~AUT~GOL~~1996-2-1~188~D~71~71~30~
Chuki~Iván San José Cantalejo~ESP~MEI~~2004-4-29~176~E~70~73~20~
Olivier Deman~~BEL~LE~PE~2000-4-6~181~E~70~72~2~2028
Ludovit Reis~~SVK~MC~VOL~2000-6-1~178~D~69~70~15~
Luca Höcker~~ALE~LE~~1998-11-17~~~69~69~35~
Keke Topp~Keke Maximilian Topp~ALE~ATA~PD~2004-3-25~192~D~68~72~9~2028
Cedric Itten~Cedric Jan Itten~SUI~ATA~~1996-12-27~189~D~68~68~26~
Skelly Alvero~~FRA~VOL~~2002-5-4~202~D~68~69~28~2028
Darwin Soylu~~TUR~MEI~~1999-10-15~~~68~69~34~
Markus Kolke~~ALE~GOL~~1990-8-18~187~D~67~67~25~
Kenny Quetant~~HAI~ATA~~2006-7-17~189~D~67~74~19~
Salim Musah~Salim Amani Musah~ALE~ATA~~2006-2-23~198~D~64~70~29~
Dariusz Stalmach~Dariusz Piotr Stalmach~POL~MC~~2005-12-8~182~~61~69~23~
Mick Schmetgens~~ALE~ZAG~~2007-9-9~190~D~57~66~33~2029`);
T('BVB', 86, 'Niko Kovač', `
Gregor Kobel~~SUI~GOL~~1997-12-6~195~D~87~88~1~2028
Nico Schlotterbeck~Nico Cédric Schlotterbeck~ALE~ZAG~~1999-12-1~191~E~86~87~4~2031
Felix Nmecha~Felix Kalu Nmecha~ALE~MC~~2000-10-10~190~D~86~86~8~2030
Serhou Guirassy~Serhou Yadaly Guirassy~GUI~ATA~~1996-3-12~187~D~85~86~9~2028
Maximilian Beier~~ALE~ATA~PE,PD~2002-10-17~185~D~84~85~14~2029
Jobe Bellingham~Jobe Samuel Patrick Bellingham~ING~MC~VOL~2005-9-23~191~D~83~87~7~2030
Julian Ryerson~~NOR~LD~LE~1997-11-17~183~D~82~83~26~2028
Joey Veerman~Johannes Cornelis Maria Veerman~HOL~MC~~1998-11-19~188~D~82~82~25~
Waldemar Anton~~ALE~ZAG~~1996-7-20~189~D~81~82~3~2028
Daniel Svensson~Daniel Jonathan Svensson~SUE~LE~LD~2002-2-12~183~E~81~81~24~2029
Giannis Konstantelias~Ioannis Konstantelias~GRE~MEI~PE~2003-3-5~178~D~81~82~45~
Fábio Silva~Fábio Daniel Soares Silva~POR~ATA~~2002-7-19~185~D~81~82~21~2030
Carney Chukwuemeka~Carney Chibueze Chukwuemeka~AUT~MC~MEI~2003-10-20~187~D~80~80~17~2030
Ethan Nwaneri~Ethan Chidiebere Nwaneri~ING~MEI~PE~2007-3-21~176~E~80~89~18~2027
Konstantinos Karetsas~~GRE~MEI~PD~2007-11-19~171~E~80~89~19~
Ramy Bensebaini~Amir Selmane Rami Bensebaini~AGL~ZAG~LE~1995-4-16~187~E~77~77~5~2027
Marcel Sabitzer~~AUT~MC~VOL~1994-3-17~178~D~77~78~20~2027
Joane Gadou~Kouakou Henry-Joane Aaron Aimerick Gadou~FRA~ZAG~~2007-1-17~195~D~76~85~22~
Emre Can~~ALE~ZAG~VOL~1994-1-12~186~D~73~75~23~2027
Samuele Inácio~Samuele Inácio Piá~ITA~ATA~MEI,PD~2008-4-2~176~D~73~84~40~2029
Kauã Prates~Kauã Prates de Almeida~BRA~LE~~2008-8-12~183~E~71~83~36~
Luca Reggiani~~ITA~ZAG~~2008-1-9~194~D~71~81~49~
Alexander Meyer~Alexander Niklas Meyer-Schade~ALE~GOL~~1991-4-13~195~D~69~70~33~2027
Filippo Mane~Filippo Calixte Mane~ITA~ZAG~~2005-3-8~188~D~66~72~39~2028
Jan-Luca Riedl~~ALE~ZAG~~2005-2-3~~~65~70~42~
Patrick Drewes~~ALE~GOL~~1993-2-4~194~D~64~65~30~2027
Mussa Kaba~~ALE~VOL~ZAG~2008-11-17~196~D~61~74~48~2031
Justin Lerma~Justin Armando Lerma Soliz~EQU~MEI~~2008-5-5~~~60~70~28~
Enzo dos Santos~Enzo de Pina Duarte dos Santos~LUX~MC~~2009-1-28~186~D~57~69~44~
Mathis Albert~~EUA~PE~MEI~2009-5-21~179~D~56~68~41~2027`);
T('ELV', 67, '', `
Lukas Petkov~Lukas Emanuel Petkov~BUL~PD~ATA~2000-11-1~183~D~69~69~25~2027
Francis Onyeka~Francis-Ikechukwu Onyeka~ALE~MEI~~2007-4-29~187~E~69~77~40~2027
Cole Campbell~William Cole Campbell~EUA~PD~~2006-2-20~170~E~69~75~39~
Maurice Krattenmacher~Maurice Maximilian Krattenmacher~ALE~MEI~~2005-8-11~180~D~68~73~7~
Noah Darvich~Noah Yanis Darvich~ALE~MEI~~2006-9-25~184~E~68~74~10~2027
Łukasz Poręba~~POL~VOL~MC~2000-3-13~179~D~67~68~8~
Luca Pfeiffer~~ALE~ATA~PE~1996-8-20~196~D~66~67~16~
Frank Lehmann~~ALE~GOL~~1989-4-29~193~~63~64~1~
Nicholas Mickelson~Look Saa Nicholas Kengkhetkid Mickelson~TAI~LE~LD~1999-7-24~179~D~63~63~2~2027
Florian Le Joncour~~FRA~ZAG~~1995-2-3~192~E~63~63~3~
Luis Seifert~~ALE~LD~~1999-9-8~~~63~64~4~
Luca Schnellbacher~Luca Pascal Schnellbacher~ALE~ATA~~1994-5-6~180~~63~64~24~
Amara Condé~~GUI~VOL~MC~1997-1-6~173~D~62~63~6~
Elias Etringer~~ALE~GOL~~1998-11-19~~~62~63~12~
Lasse Günther~~ALE~LE~PE~2003-3-21~183~E~62~64~21~
Jan Gyamerah~~GAN~LD~~1995-6-18~184~~62~63~30~
Maximilian Rohr~~ALE~ZAG~~1995-6-27~193~~62~63~31~
David Mokwa~David Mokwa Ngabi Ntusu~FRA~ATA~PE~2004-5-3~181~D~62~66~42~
Luca Sirch~~ALE~ZAG~~1999-6-14~186~~60~60~26~
Tim Boss~~ALE~GOL~~1993-6-28~186~~60~60~28~
Frederik Schmahl~Julius Frederik Schmahl~ALE~VOL~~2002-12-21~183~~60~60~17~
Felix Keidel~~ALE~LD~VOL~2003-6-14~178~~60~64~43~
Tom Zimmerschied~~ALE~PE~~1998-9-22~180~~59~60~29~
Lukas Pinckert~Lukas Finn Pinckert~ALE~LD~~2000-1-22~~~59~59~19~
Noel Futkeu~~ALE~ATA~~2002-12-6~183~D~58~59~9~2027
Raif Adam~~ALE~PD~~2005-9-7~188~~56~63~15~`);
T('SGE', 82, 'Adi Hütter', `
Noah Atubolu~~ALE~GOL~~2002-5-25~190~D~83~84~1~2027
Jonathan Burkardt~Jonathan Michael Burkardt~ALE~ATA~~2000-7-11~181~D~83~83~9~2030
Can Uzun~Can Yılmaz Uzun~TUR~MEI~~2005-11-11~186~D~83~89~42~2029
Raphael Onyedika~Raphael Onyedika Nwadike~NIG~VOL~~2001-4-19~184~D~81~81~25~
Ansgar Knauff~~ALE~PD~~2002-1-10~180~D~79~79~7~2028
Nnamdi Collins~Pharrell Nnamdi Collins~ALE~ZAG~LD~2004-1-10~188~D~79~84~34~2030
Farès Chaïbi~~AGL~MEI~PD~2002-11-28~183~D~79~79~8~2028
Ritsu Dōan~~JAP~PD~~1998-6-16~172~E~79~80~20~2030
Robin Koch~Robin Leon Koch~ALE~ZAG~VOL~1996-7-17~192~D~78~79~4~2030
Lilian Brassier~~TOG~ZAG~~1999-11-2~186~E~77~78~3~
Oscar Højlund~Oscar Winther Højlund~DIN~MC~~2005-1-4~184~D~77~83~6~2029
Kauã Santos~Kauã Morais Vieira dos Santos~BRA~GOL~~2003-4-11~198~D~76~77~40~2030
Mario Götze~~ALE~MEI~PE~1992-6-3~176~D~76~77~27~2028
Younes Ebnoutalib~~ALE~ATA~PD~2003-9-13~191~D~75~77~11~2031
Ayoube Amaimouni~Ayoube Amaimouni-Echghouyab~MAR~PD~~2004-11-30~178~E~75~78~29~2031
Niko Iličević~~ALE~MC~~1999-9-12~175~~73~74~23~
Noël Aséko~Noël Aséko Nkili~ALE~VOL~~2005-11-22~178~D~72~76~15~
Jeremiaha Maluze~~ALE~ZAG~VOL~2004-11-11~193~~70~76~37~
Elias Baum~Elias Niklas Baum~ALE~LD~~2005-10-26~180~D~69~75~2~2028
Keita Kosugi~~JAP~LE~~2006-3-18~172~E~69~78~26~2031
Love Arrhov~Paul Love Arrhov~SUE~MEI~~2008-5-17~178~D~67~79~31~2028
Timothy Chandler~~EUA~LD~~1990-3-29~187~D~65~67~22~2027
Jens Grahl~~ALE~GOL~~1988-9-22~192~D~65~65~33~2027
Otávio~Otávio Manoel Galdino Fernandes~BRA~ZAG~~2005-11-25~193~E~64~69~5~
Jessic Ngankam~Ngankam Jessic Gaïtan Ngankam~ALE~ATA~PE~2000-7-20~180~D~61~62~44~
Malik Pimpong~Malik Razak Engholm Pimpong~DIN~PE~ATA~2008-1-1~190~D~58~66~35~`);
T('SCF', 79, 'Julian Schuster', `
Yuito Suzuki~~JAP~ATA~MEI,PD~2001-10-25~175~D~81~82~14~
Igor Matanović~~CRO~ATA~~2003-3-31~195~D~81~82~31~
Mio Backhaus~~ALE~GOL~~2004-4-16~194~D~79~80~1~
Philipp Treu~~ALE~LD~~2000-12-3~172~D~79~79~29~
Philipp Lienhart~~AUT~ZAG~~1996-7-11~189~D~78~78~3~
Maximilian Eggestein~~ALE~MC~VOL~1996-12-8~181~D~78~79~8~
Patrick Osterhage~~ALE~VOL~~2000-2-1~186~E~77~78~6~
Bruno Ogbus~Bruno Ifechukwu Ogbus~SUI~ZAG~LD~2005-12-17~185~D~77~83~43~
Niklas Beste~~ALE~PD~~1999-1-4~174~E~76~77~19~2030
Matthias Ginter~Matthias Lukas Ginter~ALE~ZAG~~1994-1-19~191~D~76~77~28~2027
Vincenzo Grifo~~ITA~PE~MEI~1993-4-7~180~D~76~76~32~2027
Derry Scherhant~Derry Lionel Scherhant~ALE~PE~~2002-11-10~185~D~75~76~7~
Keisuke Gotō~~JAP~ATA~~2005-6-3~191~D~75~78~42~
Yannik Engelhardt~~ALE~VOL~MC~2001-2-7~184~D~74~75~16~
Rihito Yamamoto~~JAP~VOL~~2001-12-12~179~E~74~75~20~
Jordy Makengo~Jordy Makengo Basambundu~RDC~LE~ZAG~2001-8-3~191~E~73~74~33~2028
Max Rosenfelder~Maximilian Rosenfelder~ALE~ZAG~~2003-2-10~186~D~73~73~37~
Lucas Höler~~ALE~ATA~MEI~1994-7-10~184~D~73~73~9~
Cyriaque Irié~Cyriaque Kalou Bi Irié~BFA~PD~PE~2005-6-20~184~E~73~79~22~
Lukas Kübler~~ALE~LD~~1992-8-30~181~D~72~72~17~
Christian Günter~~ALE~LE~~1993-2-28~184~E~72~72~30~
Florian Müller~Florian Lorenz Müller~ALE~GOL~~1997-11-13~190~E~67~67~21~
Anthony Jung~~ALE~ZAG~LE~1991-11-3~186~E~67~68~5~2027
Florent Muslija~~KOS~PE~~1998-7-6~172~D~66~67~23~
Jannik Huth~~ALE~GOL~~1994-4-15~183~D~64~65~24~
Berkay Yılmaz~~TUR~LE~~2005-2-25~178~~61~66~27~
Rouven Tarnutzer~~SUI~MC~~2007-7-24~184~D~49~57~39~2027`);
T('BMG', 78, 'Alexander Blessin', `
Moritz Nicolas~~ALE~GOL~~1997-10-21~193~D~78~78~1~2029
Tim Kleindienst~~ALE~ATA~~1995-8-31~194~D~78~78~11~2029
Kō Itakura~~JAP~ZAG~VOL~1997-1-27~188~D~76~76~6~
Franck Honorat~~FRA~PD~MEI,PE~1996-8-11~180~D~76~77~9~2029
Jens Castrop~~COR~MC~VOL~2003-7-29~177~D~76~77~17~2029
Nicolas Kühn~Nicolas-Gerrit Kühn~ALE~PD~PE~2000-1-1~175~E~76~77~19~2027
Kevin Diks~Kevin Diks Bakarbessy~IDN~ZAG~~1996-10-6~187~D~74~75~4~2030
Robin Hack~~ALE~PE~PD~1998-8-27~178~D~74~75~25~2029
Joe Scally~Joseph Michael Scally~EUA~LD~LE~2002-12-31~184~D~74~76~29~2027
Wael Mohya~~ALE~MEI~~2008-12-31~179~D~74~86~36~
Hugo Bolin~Axel Hugo Bolin~SUE~PE~PD~2003-7-24~179~D~73~75~38~2030
Isac Lidberg~Isac Alexi Sivert Lidberg~SUE~ATA~PD~1998-9-8~185~D~72~73~3~
Yukhym Konoplya~Yukhym Dmytrovych Konoplya~UCR~LD~~1999-8-26~180~D~72~73~22~
Lukas Ullrich~~ALE~LE~~2004-3-16~180~E~72~75~26~2029
Philipp Sander~~ALE~VOL~~1998-2-21~185~D~71~72~16~2028
Kevin Stöger~~AUT~MEI~~1993-8-27~175~E~71~72~7~2027
Enzo Leopold~~ALE~MEI~~2000-7-23~173~~71~72~8~
Shūto Machino~~JAP~ATA~~1999-9-30~185~D~71~71~18~2029
Florian Neuhaus~Florian Christian Neuhaus~ALE~MC~~1997-3-16~185~D~69~69~10~2027
Josiah Uwakhonye~~ALE~PD~~1999-9-4~~~69~69~35~
Fabio Chiarodia~Fabio Cristian Chiarodia~ITA~ZAG~~2005-6-5~187~E~68~71~2~2028
Tobias Sippel~~ALE~GOL~~1988-3-22~183~D~67~68~21~2027
Daniel Batz~~ALE~GOL~~1991-1-12~189~D~67~67~33~
David Herold~~ALE~LE~~2003-2-20~185~~66~69~20~
Lion Schweers~~ALE~ZAG~~1996-4-1~188~~65~65~48~
Daiki Hashioka~~JAP~LD~ZAG~1999-5-17~184~D~65~67~14~2027
Zento Uno~~JAP~VOL~MC~2003-11-20~176~D~63~65~47~
Mathieu Nguefack~~ALE~VOL~~2004-3-20~175~~62~66~34~
Fritz Fleck~Fritz Henri Fleck~ALE~MEI~PE~2007-5-30~172~E~57~68~27~2028
Iaia Manco Danfa~~GNB~PE~~2007-4-6~170~~57~68~39~`);
T('HSV', 78, 'Merlin Polzin', `
Fábio Vieira~Fábio Daniel Ferreira Vieira~POR~MEI~~2000-5-30~173~E~80~80~20~2027
Zakaria El Ouahdi~~MAR~LD~PD~2001-12-31~175~D~79~80~7~
Patson Daka~~ZAM~ATA~~1998-10-9~183~D~79~80~27~
Albert Sambi Lokonga~Albert-Mboyo Sambi Lokonga~BEL~MC~~1999-10-22~183~D~77~78~6~2028
Nicolai Remberg~~ALE~VOL~~2000-6-19~185~D~76~76~21~2028
David Møller Wolfe~~NOR~LE~~2002-4-23~185~E~75~75~3~2027
Bilal Nadir~~MAR~MC~VOL~2003-11-28~172~E~75~76~4~
Terem Moffi~Terem Igobor Moffi~NIG~ATA~~1999-5-25~188~E~75~76~9~
Nicolás Capaldo~Nicolás Capaldo Toboas~ARG~ZAG~~1998-9-14~177~D~75~76~24~2028
Sebastiaan Bornauw~~BEL~ZAG~~1999-3-22~191~D~75~75~33~2027
Daniel Heuer Fernandes~~POR~GOL~~1992-11-13~188~D~73~74~1~2028
Jordan Torunarigha~~NIG~ZAG~~1997-8-7~191~E~72~72~23~2028
Miro Muheim~Miro Max Maria Muheim~SUI~LE~VOL~1998-3-24~182~E~72~73~28~2027
Albert Grønbæk~Albert Grønbæk Erlykke~DIN~MEI~MC~2001-5-23~176~D~72~73~11~2030
Sander Tangvik~~NOR~GOL~~2002-11-29~193~D~71~71~12~2030
Warmed Omari~~COM~ZAG~~2000-4-23~185~D~71~72~17~2030
Martin Adeline~Martin Gabriel Belaïd Adeline~FRA~MEI~MC~2003-12-2~180~D~69~71~5~
Alexander Røssing-Lelesiit~~NOR~PE~~2007-1-20~184~D~68~77~38~2030
Elias Lahti~~FIN~GOL~~1999-9-2~~~68~68~40~
Immanuel Pherai~Immanuël-Johannes Pherai~SUR~MEI~MC~2001-4-25~175~D~68~69~10~2027
Yussuf Poulsen~Yussuf Yurary Poulsen~DIN~ATA~~1994-6-15~192~D~67~67~15~2027
Otto Stange~Otto Emerson Stange~ALE~ATA~~2007-2-9~187~D~67~77~19~2028
Bakery Jatta~~GAM~PD~~1998-6-6~184~D~63~63~18~2029
Joel Agyekum~~ALE~ZAG~~2005-1-2~~~57~62~39~
Kofi Amoako~Kofi Jeremy Amoako~ALE~VOL~~2005-5-6~186~~56~62~22~
Shafiq Nandja~~ALE~ZAG~~2007-1-15~195~D~55~64~43~
Louis Lemke~Louis Pepe Lemke~ALE~LE~ZAG~2009-10-8~182~E~48~59~37~2028`);
T('TSG', 82, 'Christian Ilzer', `
Fisnik Asllani~~KOS~ATA~PD~2002-8-8~191~D~84~84~11~2029
Leon Avdullahu~~KOS~VOL~MC~2004-2-23~185~D~82~85~7~2031
Albian Hajdari~~KOS~ZAG~~2003-5-18~190~E~82~83~21~2031
Wouter Burger~~HOL~VOL~~2001-2-16~191~E~80~81~18~2030
Oliver Baumann~~ALE~GOL~~1990-6-2~187~D~79~80~1~2028
Ozan Kabak~Ozan Muhammed Kabak~TUR~ZAG~~2000-3-25~187~D~79~79~5~2030
Tim Lemperle~~ALE~ATA~~2002-2-5~187~D~79~80~19~2031
Patrick Wimmer~~AUT~PD~~2001-5-30~182~D~77~78~8~
Nathan De Cat~~BEL~MC~~2008-7-19~192~D~77~89~17~
Robin Hranáč~~TCH~ZAG~~2000-1-29~190~D~76~77~2~2028
Alexander Prass~~AUT~PE~LE~2001-5-26~180~E~76~76~22~2028
Adam Hložek~~TCH~ATA~PE,MEI~2002-7-25~188~D~76~77~10~2029
Andrej Kramarić~~CRO~ATA~MEI~1991-6-19~177~D~76~76~27~2028
Mats Rots~~HOL~LE~~2006-3-11~190~E~75~81~39~
Bernardo~Bernardo Fernandes da Silva Junior~BRA~LE~ZAG~1995-5-14~186~E~74~75~13~2027
Kōki Machida~~JAP~ZAG~~1997-8-25~190~E~74~74~28~2029
Vladimír Coufal~~TCH~LD~~1992-8-22~174~D~74~75~34~2028
Valentin Gendrey~Valentin André Stanislas Gendrey~FRA~LD~~2000-6-21~179~D~73~74~15~2028
Adam Daghim~~DIN~PD~ATA~2005-9-28~189~E~73~77~14~
Max Moerstedt~~ALE~ATA~~2006-1-15~195~D~71~79~9~2030
Natnael Abraha~~ALE~LD~~2000-7-17~~~70~70~29~
Luis Engelns~~ALE~VOL~~2007-3-11~190~D~67~75~16~
Sean Dulic~~ALE~ZAG~~2005-6-6~186~~66~75~4~
Luca Philipp~~ALE~GOL~~2000-11-28~192~D~63~63~37~
Lúkas Petersson~Lúkas Jóhannes Blöndal Petersson~ISL~GOL~~2004-2-9~193~D~61~63~36~
Bambasé Conté~~ALE~PE~MEI,PD~2003-7-7~178~E~61~61~20~
Cajetan Lenz~Cajetan Benjamin Lenz~ALE~VOL~~2006-6-16~190~~58~64~32~`);
T('KOE', 76, 'René Wagner', `
Said El Mala~~ALE~PE~~2006-8-26~187~D~82~89~10~2030
Ragnar Ache~Ragnar Prince Friedel Ache~ALE~ATA~PE~1998-7-28~183~D~76~77~9~2029
Thijs Dallinga~~HOL~ATA~PD~2000-8-3~180~D~76~76~27~2027
Mikey Moore~Mikey Steven Danny Moore~ING~PE~PD~2007-8-11~180~D~76~84~47~2027
Ellyes Skhiri~Ellyes Joris Skhiri~TUN~VOL~~1995-5-10~185~D~75~75~6~
Ísak Jóhannesson~Ísak Bergmann Jóhannesson~ISL~MC~VOL~2003-3-23~184~E~75~75~8~2030
Marvin Schwäbe~~ALE~GOL~~1995-4-25~190~D~74~75~1~2027
Jahmai Simpson-Pusey~~ING~ZAG~~2005-11-4~187~D~74~78~22~2030
Sebastian Sebulonsen~Sebastian Søraas Sebulonsen~NOR~LD~~2000-1-27~187~D~73~73~28~2028
Rav van den Berg~Rav Wiebe van den Berg~HOL~ZAG~LD~2004-7-7~190~D~73~76~33~2030
Tom Krauß~~ALE~VOL~~2001-6-22~182~D~72~72~5~2029
Jan Thielmann~Jan Uwe Thielmann~ALE~PD~~2002-5-26~178~D~72~72~29~2028
Gideon Mensah~~GAN~LE~~1998-7-18~178~E~71~71~14~
Marius Bülter~~ALE~PE~ATA~1993-3-29~190~D~71~72~30~2027
Ron-Robert Zieler~~ALE~GOL~~1989-2-12~188~D~70~70~20~2027
Joël Schmied~Joël Pascal Schmied~SUI~ZAG~~1998-9-23~188~D~69~71~2~2029
Borna Sosa~~CRO~LE~~1998-1-21~187~E~69~70~3~2027
Luca Waldschmidt~Gian-Luca Waldschmidt~ALE~ATA~PD~1996-5-19~181~E~69~70~7~2027
Alessio Castro-Montes~Alessio Daniel Castro-Montes~BEL~PD~MEI~1997-5-17~174~D~69~70~17~
Linton Maina~~ALE~PE~MEI~1999-6-23~173~D~69~70~37~
Luka Lochoshvili~~GEO~ZAG~~1998-5-29~191~E~68~69~24~
Timo Hübers~Timo Bernd Hübers~ALE~ZAG~~1996-7-20~190~D~67~67~4~2027
Imad Rondić~~BOS~ATA~~1999-2-16~190~E~65~65~15~
Paul Okon-Engstler~Paul Michael Junior Okon-Engstler~AUS~VOL~~2005-1-24~186~E~62~66~23~
Matthias Köbbing~~ALE~GOL~~1997-5-28~196~D~53~53~44~2027
David Fürst~~ALE~LD~~2007-4-3~185~D~53~63~49~
Malek El Mala~~ALE~ATA~~2005-4-2~194~D~53~58~19~2030
Gil Neves~Gil Matteo Neves~POR~MC~~2008-2-9~189~~52~63~31~
Reigan Heskey~Reigan William Stephen Heskey~ING~PE~~2008-1-18~184~D~52~63~11~
Fayssal Harchaoui~~ALE~VOL~~2006-1-15~175~D~51~57~34~2028`);
T('RBL', 86, 'Martín Demichelis', `
Castello Lukeba~Junior Castello Lukeba~FRA~ZAG~~2002-12-17~184~E~86~87~23~2029
Christoph Baumgartner~~AUT~MEI~ATA~1999-8-1~180~D~84~85~14~2028
Rômulo~Rômulo José Cardoso da Cruz~BRA~ATA~PD~2002-2-8~193~D~83~84~40~2030
Maxime Estève~Maxime Fernand Christian Estève~FRA~ZAG~~2002-5-26~193~E~82~83~3~
Nicolas Seiwald~~AUT~VOL~~2001-5-4~180~D~82~83~13~2028
David Raum~~ALE~LE~PE~1998-4-22~181~E~82~83~22~2027
Christopher Nkunku~Christopher Alan Nkunku~FRA~ATA~MEI~1997-11-14~177~D~82~84~28~2027
Antonio Nusa~Antonio Eromonsele Nordby Nusa~NOR~PE~PD,MEI~2005-4-17~183~D~81~85~7~2029
Neil El Aynaoui~Neil Yoni El Aynaoui~MAR~MC~~2001-7-2~186~D~81~81~21~2027
Brajan Gruda~~ALE~MEI~~2004-5-31~178~E~81~83~10~2027
Johan Bakayoko~Saint-Cyr Johan Bakayoko~BEL~PD~PE~2003-4-20~179~E~80~83~11~2030
Rocco Reitz~~ALE~MC~VOL~2002-5-29~176~D~80~81~20~
Maarten Vandevoordt~~BEL~GOL~~2002-2-26~192~D~80~80~26~2030
Assan Ouédraogo~Forzan Assan Ouédraogo~ALE~MC~VOL~2006-5-9~191~D~79~86~8~2029
Willi Orbán~Willi Thomas Orbán~HUN~ZAG~~1992-11-3~186~D~78~79~4~2027
Ridle Baku~Bote Ridle Nzuzi Baku~ALE~LD~PD~1998-4-8~176~D~77~78~17~2027
Ezechiel Banzuzi~~RDC~MC~MEI~2005-2-16~191~D~77~84~6~2030
Benjamin Henrichs~Benjamin Paa Kwesi Henrichs~ALE~LD~VOL~1997-2-23~185~D~75~75~39~2028
Marc Guiu~Marc Guiu Paz~ESP~ATA~~2006-1-4~189~D~75~81~9~
Ørjan Nyland~Ørjan Håskjold Nyland~NOR~GOL~~1990-9-10~192~D~73~73~1~
Lukas Klostermann~Lukas Manuel Klostermann~ALE~ZAG~LD~1996-6-3~189~D~72~72~16~2028
Andrija Maksimović~~SER~MEI~~2007-6-5~182~E~72~82~30~2030
Max Finkgräfe~~ALE~LE~~2004-3-27~183~E~71~74~35~2030
Abdoul Koné~~FRA~ZAG~~2005-4-22~192~D~70~75~2~
Tidiam Gomis~Tidiam Diadie Stephan Gomis~FRA~PE~PD~2006-8-8~182~D~69~77~27~2029
Leopold Zingerle~~ALE~GOL~~1994-4-10~185~D~62~63~25~2028
Benno Kaltefleiter~~ALE~VOL~~2008-2-14~189~D~59~70~37~2029
Samba Konaté~~FRA~ATA~~2009-2-27~190~D~56~69~45~2028
Viggo Gebel~~ALE~MEI~~2007-11-22~175~D~53~61~47~2028`);
T('B04', 86, 'Carles Martínez Novell', `
Jarell Quansah~Jarell Amorin Quansah~ING~ZAG~~2003-1-29~190~D~85~87~4~2030
Edmond Tapsoba~Edmond Fayçal Tapsoba~BFA~ZAG~~1999-2-2~192~D~84~84~12~2031
Malik Tillman~Malik Leon Tillman~EUA~MEI~~2002-5-28~187~D~83~84~10~2030
Ibrahim Maza~~AGL~MEI~~2005-11-24~180~D~83~88~30~2030
Moussa Diaby~~FRA~PD~PE~1999-7-7~170~E~82~83~19~
Christian Kofane~Christian Michel Kofane~CAM~ATA~~2006-7-26~189~D~82~88~35~2029
Mark Flekken~Mark Maria Hubertus Flekken~HOL~GOL~~1993-6-13~194~D~81~82~1~2028
Miguel Gutiérrez~Miguel Gutiérrez Ortega~ESP~LE~~2001-7-27~181~E~81~82~3~
Patrik Schick~~TCH~ATA~~1996-1-24~191~E~81~82~14~2030
Aleix García~Aleix García Serrano~ESP~MC~~1997-6-28~173~D~81~81~24~2029
Facundo Medina~Facundo Axel Medina~ARG~ZAG~LE~1999-5-28~184~E~80~81~2~
Loïc Badé~Loïc Séri Badé~FRA~ZAG~~2000-4-11~191~D~80~81~5~2030
Equi Fernández~Ignacio Ezequiel Agustín Fernández Carballo~ARG~VOL~MC~2002-7-25~178~E~80~81~6~2030
Guéla Doué~Guéla Maho-Lewis Doué~CMF~LD~ZAG,VOL~2002-10-17~187~D~80~81~20~
Afonso Moreira~Afonso Bastardo Moreira~POR~PE~~2005-3-19~176~D~79~85~9~
Nathan Tella~Nathan Adewale Temitayo Tella~NIG~PD~ATA~1999-7-5~173~D~79~79~23~2031
Eliesse Ben Seghir~~MAR~PE~~2005-2-16~179~D~79~84~29~2030
Robert Andrich~~ALE~VOL~ZAG~1994-9-22~187~D~77~79~8~2028
Martin Terrier~Martin Albert Frédéric Terrier~FRA~PE~~1997-3-4~184~D~76~77~11~2029
Montrell Culbreath~Montrell Amare Culbreath~ALE~PD~LD~2007-8-29~172~D~75~84~42~2031
Lucas Vázquez~Lucas Vázquez Iglesias~ESP~LD~~1991-7-1~173~D~73~74~17~2027
Jonas Hofmann~~ALE~MEI~PD~1992-7-14~176~D~72~72~7~2027
Victor Boniface~Victor Okoh Boniface~NIG~ATA~~2000-12-23~189~D~72~73~22~
Janis Blaswich~Janis Jonathan Blaswich~ALE~GOL~~1991-5-2~193~D~71~71~28~2027
Tim Oermann~~ALE~ZAG~~2003-10-6~189~D~71~73~15~
Niklas Lomb~Niklas Uwe Bernd Lomb~ALE~GOL~~1993-7-28~186~D~62~63~36~2027
Kennet Eichhorn~~ALE~VOL~~2009-7-27~186~~59~73~18~`);
T('M05', 78, 'Urs Fischer', `
Kaishū Sano~~JAP~VOL~~2000-12-30~176~D~84~85~6~2028
Nadiem Amiri~~ALE~MC~MEI~1996-10-27~180~D~81~82~10~2028
Paul Nebel~~ALE~MEI~PD~2002-10-10~169~D~80~80~8~2027
Kacper Potulski~~POL~ZAG~~2007-10-19~195~D~76~85~48~2028
Eric Martel~~ALE~VOL~ZAG~2002-4-29~188~D~75~75~5~
Benedict Hollerbach~~ALE~ATA~PE~2001-5-17~181~D~75~75~17~2029
Anthony Caci~~FRA~LD~LE~1997-7-1~184~D~75~75~19~2028
Robin Zentner~~ALE~GOL~~1994-10-28~194~D~75~76~27~2028
Stefan Posch~~AUT~ZAG~LD~1997-5-14~190~D~74~74~4~
Lee Jae-sung~~COR~MEI~PD~1992-8-10~180~E~73~73~7~
Phillip Tietz~~ALE~ATA~PE~1997-7-9~190~D~72~73~9~
Ransford-Yeboah Königsdörffer~~GAN~ATA~PD~2001-9-13~182~D~72~73~11~
Dominik Kohr~~ALE~ZAG~VOL~1994-1-31~183~D~71~72~31~2028
Phillipp Mwene~~AUT~LE~~1994-1-29~170~D~69~71~2~
Fabio Gruber~Fabio Gruber Betalleluz~PER~ZAG~~2002-9-3~188~D~69~71~3~
Danny da Costa~Danny Vieira da Costa~ALE~ZAG~LD~1993-7-13~187~D~69~69~21~2027
Sheraldo Becker~Sheraldo Rudi Salomo Willem Becker~SUR~PE~ATA~1995-2-9~180~D~68~68~23~
Lennard Maloney~Lennard Patrick Maloney~EUA~VOL~~1999-10-8~188~D~68~69~15~2028
Alexander Schwolow~~ALE~GOL~~1992-6-2~190~D~67~68~1~
Silas~Silas Katompa Mvumpa~RDC~PD~ATA~1998-10-6~189~D~67~67~26~
Silvan Widmer~Silvan Dominic Widmer~SUI~LD~~1993-3-5~183~D~67~67~30~
Stefan Bell~~ALE~ZAG~LD~1991-8-24~192~D~67~68~16~
Sōta Kawasaki~~JAP~VOL~~2001-7-30~172~D~67~67~24~
Maximilian Kinzig~~ALE~GOL~~2005-1-2~~~57~62~40~
Otto Ruoppi~~FIN~VOL~~2006-1-31~180~~55~61~20~
Alynho Haïdara~~CMF~PE~~2008-7-26~190~~54~66~39~`);
T('FCB', 93, 'Vincent Kompany', `
Harry Kane~Harry Edward Kane~ING~ATA~~1993-7-28~188~D~92~93~9~2027
Michael Olise~Michael Akpovie Olise~FRA~PD~MEI~2001-12-12~180~E~92~92~17~2029
Jamal Musiala~~ALE~MEI~~2003-2-26~186~D~90~92~10~2030
Dayot Upamecano~Dayotchanculle Oswald Upamecano~FRA~ZAG~~1998-10-27~186~D~88~88~2~2030
Luis Díaz~Luis Fernando Díaz Marulanda~COL~PE~~1997-1-13~180~D~88~89~14~2029
Aleksandar Pavlović~~ALE~VOL~~2004-5-3~188~D~88~91~45~2029
Joshua Kimmich~Joshua Walter Kimmich~ALE~VOL~LD~1995-2-8~177~D~86~87~6~2029
Jonathan Tah~Jonathan Glao Tah~ALE~ZAG~~1996-2-11~195~D~84~84~4~2029
Nathaniel Brown~Nathaniel Christopher Brown~ALE~LE~~2003-6-16~176~E~84~86~11~
Alphonso Davies~Alphonso Boyle Davies~CAN~LE~~2000-11-2~185~E~84~85~19~2030
Konrad Laimer~~AUT~LD~~1997-5-27~180~D~84~84~27~2027
Josip Stanišić~~CRO~LD~ZAG~2000-4-2~186~D~84~85~44~2029
Ismael Saibari~~MAR~MEI~~2001-1-28~185~D~84~85~34~
Tom Bischof~~ALE~MC~VOL~2005-6-28~180~E~83~87~8~2029
Manuel Neuer~Manuel Peter Neuer~ALE~GOL~~1986-3-27~193~D~82~83~1~2027
Kim Min-jae~~COR~ZAG~~1996-11-15~190~D~82~82~3~2028
Serge Gnabry~Serge David Gnabry~ALE~ATA~MEI~1995-7-14~176~D~82~82~7~2028
Jonas Urbig~Jonas Kurt Urbig~ALE~GOL~~2003-8-8~189~D~81~83~40~2029
Lennart Karl~~ALE~MEI~~2008-2-22~168~E~81~94~42~2029
Hiroki Itō~Hiroki Ito~JAP~ZAG~~1999-5-12~188~E~80~80~21~2028
Sacha Boey~~FRA~LD~~2000-9-13~178~D~76~77~23~2028
Sven Ulreich~~ALE~GOL~~1988-8-3~192~D~70~71~26~2027
Bara Sapoko Ndiaye~~SEN~MC~MEI~2007-12-31~180~D~67~77~39~
David Santos Daiber~David Michael Santos Daiber~POR~VOL~~2007-1-10~185~D~65~76~47~2030`);
T('SCP', 66, 'Ralf Kettemann', `
Rayan Philippe~~FRA~PD~ATA~2000-10-23~182~E~71~72~9~2027
Sven Michel~~ALE~PE~PD~1990-7-15~177~E~69~70~11~
Marvin Pieringer~~ALE~ATA~MEI~1999-10-4~189~D~69~70~18~
Gabriel Vidović~~CRO~PE~MEI~2003-12-1~180~D~69~71~40~
Deniz Zeitler~~ALE~PE~ATA~2006-12-13~181~D~68~75~38~2027
Steffen Tigges~~ALE~ATA~PE~1998-7-31~193~E~65~67~27~
Nyamekye Awortwie-Grant~Louis Nyamekye Awortwie-Grant~ALE~ZAG~~2000-8-7~193~~64~65~4~
Tom Baack~~ALE~ZAG~~1999-3-13~180~~63~64~6~
Clemens Lippmann~~ALE~LE~~1997-12-10~~~63~64~29~
Raphael Obermair~~FIL~PE~PD~1996-4-1~182~D~63~64~23~
Luka Đurić~~BOS~MC~MEI~2003-6-18~181~~62~65~8~
Lasse Eickel~~ALE~PE~~1998-11-20~~~62~63~32~
Stefano Marino~~ALE~PE~~2004-3-12~186~~61~67~30~
Nahuel Noll~Nahuel Nicolas Noll~ALE~GOL~~2003-3-17~190~D~60~62~15~2027
Jano ter Horst~~ALE~LD~~2002-6-19~184~~60~61~21~
Tjark Scheller~Tjark Lasse Scheller~ALE~ZAG~~2002-1-12~192~~60~61~25~
Sebastian Klaas~Sebastian Reinhard Klaas~ALE~VOL~~1998-6-30~178~~60~60~26~
Timur Gayret~~ALE~MC~~2000-8-14~~~60~61~44~
Markus Schubert~~ALE~GOL~~1998-6-12~187~D~59~59~1~
Ruben Müller~~ALE~LD~~2005-8-24~179~~59~66~2~
Santiago Castañeda~~EUA~VOL~~2004-11-13~188~~59~63~5~
Laurin Curda~~ALE~ZAG~~2001-10-30~185~~59~59~17~
Marcel Hoffmeier~~ALE~ZAG~VOL~1999-7-15~180~~59~59~33~
Tristan Zobel~~ALE~LD~~2000-7-19~~~59~60~46~
Jonah Sticker~Jonah Benedict Sticker~ALE~LE~~2004-5-8~180~~58~61~3~
Oliver Batista Meier~~ALE~PD~~2001-2-16~178~D~58~59~7~
Felix Götze~~ALE~MC~MEI~1998-2-11~185~D~58~59~20~
Niklas Mohr~~ALE~LE~~2004-7-23~179~~58~62~24~
Laurin Ulrich~~ALE~MEI~MC~2005-1-31~180~D~57~63~28~2027
Florian Pruhs~~ALE~GOL~~2005-2-1~~~55~60~31~`);
T('S04', 73, 'Miron Muslić', `
Hwang Hee-chan~~COR~ATA~PE~1996-1-26~177~D~75~76~7~2027
Robin Gosens~Robin Everardus Gosens~ALE~LE~~1994-7-5~183~E~75~76~8~2027
Dejan Ljubičić~~AUT~VOL~MC~1997-10-8~187~D~73~73~21~
Junior Dina Ebimbe~Éric Junior Dina Ebimbe~CAM~PD~~2000-11-21~183~D~73~74~29~
Loris Karius~Loris Sven Karius~ALE~GOL~~1993-6-22~190~D~71~71~1~
Edin Džeko~~BOS~ATA~~1986-3-17~193~D~71~73~10~
Maximilian Wöber~~AUT~ZAG~~1998-2-4~188~E~69~70~39~
Kenan Karaman~~TUR~PD~ATA~1994-3-5~189~D~69~69~19~
Junior Adamu~Chukwubuike Junior Adamu~AUT~ATA~PD~2001-6-6~182~D~69~70~20~
Adil Aouchiche~~AGL~MEI~~2002-7-15~181~D~68~68~24~
Nikola Katić~~BOS~ZAG~~1996-10-10~194~D~68~69~25~
Ron Schallenberg~~ALE~VOL~~1998-10-6~185~~67~68~6~
Johannes Siebeking~~ALE~GOL~~1997-11-1~~~67~68~36~
Satoshi Tanaka~~JAP~VOL~~2002-8-13~175~E~67~68~13~
Timo Becker~~ALE~ZAG~~1997-3-25~190~D~66~66~5~2029
Kevin Müller~~ALE~GOL~~1991-3-15~190~D~66~67~22~
Adrian Gantenbein~Adrian Tobias Gantenbein~SUI~LD~~2001-4-18~183~~65~65~17~
Soufiane El-Faouzi~~MAR~MC~~2002-7-13~177~~65~66~23~
Moussa Sylla~~MLI~PD~ATA~1999-11-25~181~D~64~64~9~
Janik Bachmann~Janik Jay Bachmann~ALE~VOL~~1996-5-6~196~~64~64~14~
Vitalie Becker~~ALE~LE~~2005-3-3~179~~63~71~33~
Hasan Kuruçay~~TUR~ZAG~~1997-8-31~188~D~62~63~4~
Bryan Lasme~~FRA~ATA~PD~1998-11-14~194~D~62~62~11~
Finn Porath~Finn Dominik Porath~ALE~PD~~1997-2-23~180~D~61~61~27~2027
Luca Vozar~~ALE~VOL~~2005-1-5~~~59~63~38~
Mertcan Ayhan~~TUR~ZAG~~2006-9-8~190~~58~66~43~
Emil Højlund~Emil Winther Højlund~DIN~ATA~~2005-1-4~191~D~54~58~15~`);
T('VFB', 84, 'Sebastian Hoeneß', `
Angelo Stiller~Angelo Nicolas Stiller~ALE~VOL~~2001-4-4~183~E~85~85~6~2028
Jamie Leweling~Jamie Jaleel Jeremy Leweling~ALE~PD~LD~2001-2-26~184~D~84~85~18~2029
Bilal El Khannouss~~MAR~MEI~~2004-5-10~180~D~83~87~11~2030
Ramon Hendriks~~HOL~ZAG~~2001-7-18~189~E~82~83~3~2028
Deniz Undav~~ALE~ATA~~1996-7-19~179~D~82~83~26~2029
Ermedin Demirović~~BOS~ATA~PE~1998-3-25~185~D~81~82~9~2028
Finn Jeltsch~Finn Jahn Jeltsch~ALE~ZAG~VOL~2006-7-17~188~D~81~88~29~2030
Maximilian Mittelstädt~~ALE~LE~ZAG~1997-3-18~180~E~80~80~7~2028
Jeff Chabot~Julian Jeffrey Gaston Chabot~ALE~ZAG~~1998-2-12~195~E~79~80~24~2028
Tiago Tomás~Tiago Barreiros de Melo Tomás~POR~PD~ATA~2002-6-16~180~D~79~79~8~2029
Chris Führich~Chris Jan Führich~ALE~PE~LE,MEI~1998-1-9~181~D~77~79~10~2028
Atakan Karazor~~TUR~VOL~~1996-10-13~191~D~77~77~16~2028
Dženan Pejčinović~~ALE~ATA~~2005-2-15~188~E~77~81~17~
Josha Vagnoman~Josha Mamadou Karaboue Vagnoman~ALE~LD~ZAG~2000-12-11~187~D~76~76~4~2028
Luca Jaquez~Luca Antony Jaquez~SUI~ZAG~~2003-6-2~187~D~76~79~14~2029
Lorenz Assignon~~FRA~LD~~2000-6-22~181~D~76~76~22~2029
Nikolas Nartey~Nikolas Terkelsen Nartey~DIN~MC~~2000-2-22~185~E~76~77~28~2028
Dennis Seimen~~ALE~GOL~~2005-12-1~192~E~74~79~41~
Grischa Prömel~~ALE~MC~~1995-1-9~184~D~73~74~21~
Leo Sauer~~SVK~PE~~2005-12-16~184~D~72~79~44~
Ameen Al-Dakhil~~BEL~ZAG~~2002-3-6~187~D~69~70~2~2028
Leonidas Stergiou~~SUI~LD~ZAG~2002-3-3~180~D~68~69~20~2028
Dan-Axel Zagadou~~FRA~ZAG~~1999-6-3~196~E~67~67~23~2027
Fabian Bredlow~~ALE~GOL~~1995-3-2~190~D~66~67~1~2027
Ertuğrul Yiğit~~ALE~VOL~~2005-2-28~~~64~69~39~
Justin Diehl~~ALE~PE~PD~2004-11-27~174~D~63~67~31~2029
Jarzinho Malanga~Jarzinho Ataide Adriano de Nascimento Malanga~ALE~PE~PD,MEI~2006-7-10~179~D~63~70~43~
Marius Funk~~ALE~GOL~~1996-1-1~187~D~60~61~33~
Yanik Spalt~Yanik Noah Spalt~AUT~MC~~2007-9-3~184~E~59~69~47~2028`);
T('ARO', 67, 'Vítor Severino', `
Taichi Fukui~~JAP~MC~VOL~2004-7-15~177~D~71~73~8~2028
Lee Hyun-ju~~COR~MEI~PD~2003-2-7~172~D~68~68~14~2028
José Fontán~José Manuel Fontán Mondragón~ESP~ZAG~LE~2000-2-11~183~E~66~67~3~2027
Ignacio de Arruabarrena~Ignacio de Arruabarrena Fernández~URU~GOL~~1997-1-16~186~D~66~67~12~2028
Tiago Esgaio~Tiago Alexandre Sousa Esgaio~POR~LD~~1995-8-1~175~D~66~67~28~2027
Naïs Djouahra~~FRA~PE~~1999-11-23~171~D~65~66~7~2027
Fally Mayulu~Fally N'Dofunsu Mayulu~FRA~ATA~~2002-7-15~193~D~65~65~9~
Alfonso Trezza~Alfonso Trezza Hernández~URU~PD~~1999-6-22~166~D~65~66~19~2027
Espen van Ee~~HOL~MC~~2003-7-5~179~D~64~66~6~2029
Boris Popović~~SER~ZAG~~2000-2-26~189~D~63~64~5~2028
Iván Barbero~Iván Martínez Gonzálvez~ESP~ATA~~1998-8-17~187~D~63~63~17~2027
Mario Climent~Mario Climent Plá~ESP~LE~~2002-1-30~176~~63~64~37~
Dylan Nandín~Dylan Alexander Nandín Berrutti~URU~ATA~PE~2002-2-28~181~D~63~64~23~2028
Javi Sánchez~Javier Sánchez de Felipe~ESP~ZAG~~1997-3-14~189~D~62~64~15~
Mateo Flores~Mateo Flores Lozano~ESP~MC~VOL~2004-4-7~178~E~62~65~21~2029
Brian Mansilla~Brian Nicolás Mansilla Islas~URU~PE~~2002-5-14~176~E~62~63~24~2028
Park Si-hoo~~COR~PE~~1997-12-23~~~62~63~77~
Pablo Gozálbez~Pablo Gozálbez Gilabert~ESP~MEI~~2001-4-30~170~D~61~62~10~2029
Pedro Santos~Pedro Carvalho Santos~POR~MC~~2000-10-12~183~D~60~61~89~2028
Orest Lebedenko~Orest Zinoviyovych Lebedenko~UCR~LE~~1998-9-23~174~E~59~59~18~
Martim Duarte~~POR~GOL~~2001-6-20~~~59~59~71~
Miguel Puche~Miguel Puche García~ESP~PE~~2001-4-30~179~D~58~59~11~2028
Gabriel Rukavina~~CRO~PE~ATA~2004-1-16~180~D~58~61~20~
Leo Shahar~Leo Oren Shahar~ING~LD~ZAG~2007-3-18~178~D~57~69~2~2027
Jakub Vinarčík~~SVK~GOL~~2005-7-11~202~D~56~58~1~2028
Diogo Monteiro~Diogo Pinheiro Monteiro~POR~ZAG~~2005-1-28~184~D~54~59~4~2028`);
T('VSC', 71, 'Tiago Margarido', `
Alan~Alan de Souza Guimarães~BRA~MEI~~2000-3-8~161~D~72~73~10~
Oumar Camara~~FRA~PE~PD,ATA~2007-5-11~176~D~71~79~7~2029
Gonçalo Nogueira~Gonçalo Teixeira Nogueira~POR~MC~VOL~2003-12-28~185~D~71~71~8~2028
Gustavo Silva~Gustavo da Silva Cunha~BRA~PD~ATA~1999-6-1~180~D~71~71~11~2028
Beni Mukendi~Benedito Mambuene Mukendi~ANG~MC~VOL~2002-5-21~180~D~71~71~16~2029
Samu~Fábio Samuel Amorim Silva~POR~MEI~~1996-4-21~170~E~70~70~20~2027
Telmo Arcanjo~Telmo Emanuel Gomes Arcanjo~CPV~PD~~2001-6-21~180~E~69~70~18~2027
João Mendes~João Miguel Teixeira Mendes~POR~LE~~2000-4-13~179~E~68~69~13~2028
Toni Borevković~~CRO~ZAG~~1997-6-18~193~D~68~68~21~2027
Oliwier Zych~~POL~GOL~~2004-6-28~193~D~68~69~48~2027
Tony Strata~Anthony Joseph Patrick Strata~ROM~LD~~2004-9-7~177~D~66~69~23~2029
Matija Mitrović~~SER~MC~VOL~2004-12-12~182~D~66~69~6~2029
Miguel Maga~Miguel Ângelo Gomes Ferreira Magalhães~POR~LD~~2002-11-16~175~D~65~66~2~2027
Miguel Nogueira~João Miguel da Costa Nogueira~POR~PD~~2005-2-27~182~E~64~69~17~2029
Óscar Rivas~Óscar Rivas Viondi~ESP~ZAG~~2000-3-27~190~D~63~64~4~2028
Alioune Ndoye~~SEN~ATA~PD~2001-10-5~194~D~63~64~24~2029
Thiago Balieiro~Thiago Balieiro Lourenço de Carvalho~BRA~ZAG~~2003-2-23~190~D~63~64~28~2029
Arnel Jakupović~~AUT~ATA~PD~1998-5-29~186~E~62~63~9~
Patrick Ouotro~Vignon Mathieu Patrick Ouotro~CMF~ATA~~2005-9-13~182~D~62~68~29~
Yeimar Mosquera~Yeimar Jesús Mosquera Mosquera~COL~ZAG~~2005-2-6~190~~61~66~15~
Lohann Doucet~~BFA~VOL~~2002-9-14~180~D~61~61~44~
Fabio Blanco~Fabio Blanco Gómez~ESP~PE~~2004-2-18~179~D~61~65~35~2029
Juan Castillo~Juan Diego Castillo Reyes~COL~GOL~~2003-1-13~192~D~60~60~22~2029
Lucas Furtado~Lucas Furtado dos Santos~BRA~GOL~~2005-3-9~197~D~60~66~98~2028
Victor Andersson~Gabriel Victor David Gonçalves Andersson~SUE~PE~~2004-10-22~174~D~58~62~19~
Marco Cruz~Marco Souza Cruz~POR~MEI~~2004-2-23~181~E~57~60~45~
Santiago Verdi~Santiago Verdi Oliveira Silva~POR~VOL~~2008-5-5~182~~55~65~56~
Francisco Dias~~POR~LE~~2002-10-23~178~E~54~54~82~2029
Rica Rocha~~POR~VOL~~2003-9-7~182~D~54~55~80~2028
Ahmed Sidibé~Ahmed Franck Sidibé~FRA~MC~~2002-2-10~189~E~50~51~5~2027`);
T('MOR', 67, 'Vasco Botelho da Costa', `
Dinis Pinto~Dinis Lourenço Casals Namura Borges Pinto~POR~LD~~2000-8-24~178~D~69~71~76~2027
Mateja Stjepanović~~SER~VOL~~2004-2-20~185~D~68~73~8~2029
Rodri~Rodrigo Alonso Martín~ESP~MC~VOL~2003-1-4~172~D~67~68~21~2028
Maracás~~BRA~ZAG~~1994-4-27~184~D~65~65~26~
Kiko~Francisco Miguel Teixeira Domingues~POR~LE~~2002-4-16~180~E~65~67~27~2029
Gilberto Batista~Gilberto Dambi Batista~GNB~ZAG~~2003-12-29~187~D~65~68~66~2027
Kiko Bondoso~Francisco Miguel Ribeiro Tomé Tavares Bondoso~POR~PE~PD~1995-11-17~169~D~64~65~10~2027
André Ferreira~André Filipe Magalhães Ribeiro Ferreira~POR~GOL~~1996-5-29~193~D~64~64~13~2028
João Veloso~João Miguel Fins Veloso~POR~MC~VOL~2005-6-26~186~D~64~67~20~2027
Aranha~~BRA~GOL~~2003-4-9~~~61~64~1~2027
Leandro~Leandro Henrique Sousa Santos~POR~LD~~2005-9-28~181~D~61~66~2~2030
Alexandre Parsemain~Alexandre Nicolas Duville-Parsemain~MTQ~ATA~~2003-5-27~185~D~61~63~9~
Manuel Mendonça~Manuel Ascenção Bebiano Mendonça~POR~MEI~~2005-3-24~172~E~60~69~7~
Yan Maranhão~~BRA~ATA~~2002-9-13~184~D~60~61~99~2029
Landerson~~BRA~PE~~2006-12-12~168~D~60~67~11~2030
Afonso Vieira~~POR~PD~~2001-7-6~~~59~60~89~
Nile John~Nile Omari Mckenzie John~ING~MC~~2003-3-6~176~D~59~60~23~2029
Álvaro Martínez~Álvaro Martínez Navarro~ESP~LE~~2002-5-4~181~E~58~58~17~2028
Tiago Andrade~Tiago Alves Pinto Andrade~POR~PE~~2005-10-21~170~D~58~66~19~
Leonardo Vonić~~CRO~ATA~~2003-7-10~185~~58~61~79~2027
Kevyn Monteiro~~BRA~ZAG~~2005-9-13~~D~57~63~4~2030
Chipyoka Songa~~ZAM~PD~~2004-9-24~177~~57~60~28~
Michael Dacosta~Michael Dacosta González~ESP~PD~PE~2005-3-5~186~E~57~65~44~
Afonso Assis~Afonso Assis Cunha Almeida~POR~VOL~MC~2006-7-15~183~E~56~63~25~2030
Guilherme Liberato~~BRA~VOL~~2001-6-16~184~D~56~57~65~
Janderson~José Janderson da Silva Marques~BRA~ZAG~~2005-8-31~189~D~55~60~32~
Koby Mottoh~Kendra Koby Reuben Chidiyelum Mottoh~ING~PE~~2006-8-31~~~55~65~77~
Pedro Jesus~~BRA~ZAG~~2005-1-5~~~54~59~31~
Jimi Gower~Jimi Mark Gower~ING~MC~VOL~2004-10-1~181~D~49~51~30~2028`);
T('SCB', 79, 'Franclim Carvalho', `
Pau Víctor~Pau Víctor Delgado~ESP~ATA~PD~2001-11-26~184~D~79~79~10~2030
Ricardo Horta~Ricardo Jorge da Luz Horta~POR~PE~~1994-9-15~173~D~79~80~21~2028
Víctor Gómez~Víctor Gómez Perea~ESP~LD~~2000-4-1~169~D~76~77~2~2028
Gustaf Lagerbielke~Gustaf Johan Lagerbielke~SUE~ZAG~~2000-4-10~193~D~76~77~14~2030
Bright Arrey-Mbi~Bright Akwo Arrey-Mbi~ALE~ZAG~~2003-3-26~187~E~76~78~26~2029
Jean-Baptiste Gorby~~FRA~MC~~2002-7-25~181~D~76~77~29~2028
Mario Dorgeles~Maho Yepie Dorgeles Guy-Mario Bocha~CMF~PD~~2004-8-7~177~E~75~79~20~2030
Bernardo~Bernardo Caltabiano Parise Fontes~BRA~GOL~~2002-7-23~196~E~74~74~31~
Demir Ege Tıknaz~~TUR~VOL~~2004-8-17~193~D~74~76~34~
Gabriel Silva~Gabriel Silva Vieira~BRA~PE~PD~2002-3-22~177~D~74~74~11~
Gabri Martínez~Gabriel Martínez Aguilera~ESP~PE~ATA~2003-1-22~185~D~74~76~77~2029
Sikou Niakaté~~MLI~ZAG~~1999-7-10~186~E~73~74~4~2028
Vitor Carvalho~Vitor Carvalho Vieira~BRA~VOL~~1997-5-27~183~D~72~72~6~2028
Diogo Travassos~Diogo Martins Travassos~POR~LD~~2004-3-31~176~D~72~77~7~
Jovan Milošević~~SER~ATA~PD~2005-7-31~190~D~72~78~17~
Adrian-Leon Barišić~~BOS~ZAG~~2001-7-19~192~D~71~71~37~
Fran Navarro~Francisco José Navarro Aliaga~ESP~ATA~~1998-2-3~180~D~71~71~9~2029
Jonas Wind~Jonas Older Wind~DIN~ATA~~1999-2-7~190~D~71~72~19~
Diego Rodrigues~Diego Henrique Oliveira Rodrigues~POR~MC~VOL~2005-5-24~185~D~70~75~50~2030
Adrian Bajrami~~SUI~ZAG~~2002-4-5~188~E~68~69~44~
João Moutinho~João Filipe Iria Santos Moutinho~POR~MC~~1986-9-8~170~D~67~68~8~2027
Denis Huseinbašić~~BOS~MC~MEI~2001-7-3~184~D~67~68~23~
João Carvalho~João Gonçalo Carapinha Carvalho~POR~GOL~~2004-4-9~192~D~66~69~78~2028
Tiago Sá~Tiago Magalhães de Sá~POR~GOL~~1995-1-11~186~D~61~62~12~2027
Sergio Barcia~Sergio Barcia Laranxeira~ESP~ZAG~~2000-12-31~186~D~59~60~22~
Tommy Marqués~Tomás Noël Marqués Morera~ESP~VOL~~2006-10-30~186~D~58~65~16~
João Aragão~João Soares Aragão~POR~PD~~2008-3-24~170~D~53~64~73~2027`);
T('FAM', 72, 'Ricardo', `
Mathias De Amorim~~POR~MC~VOL~2004-12-10~174~D~75~78~14~2028
Lazar Carević~~MNE~GOL~~1999-3-16~195~D~75~75~25~2028
Leo Realpe~Leonardo Javier Realpe Montaño~EQU~ZAG~~2001-2-26~186~D~72~72~3~2029
Tom van de Looi~~HOL~VOL~MC~1999-7-2~186~D~72~73~6~2027
Sorriso~Marcos Vinicios Lopes Moura~BRA~PE~PD~2001-2-23~176~D~72~73~7~2029
Rodrigo Pinheiro~Rodrigo Pinheiro Ferreira~POR~LD~LE~2002-8-28~183~D~72~72~17~2027
Patricio Salas~Patricio Salas Quintal~MEX~ATA~PE~2004-2-17~180~E~70~75~33~2027
Gil Dias~Gil Bastião Dias~POR~PD~~1996-9-28~183~E~69~69~23~2027
Óscar Aranda~Óscar Aranda Subiela~ESP~PE~PD~2002-4-29~181~D~69~70~11~
Ivan Zlobin~Ivan Sergeyevich Zlobin~RUS~GOL~~1997-3-7~191~D~66~67~1~2027
Pedro Bondo~Pedro Bondo Francisco~ANG~LE~~2004-11-16~172~E~66~70~28~2029
Georgios Koutsias~~GRE~ATA~PD~2004-2-8~180~D~66~70~70~
Gustavo Garcia~Gustavo Garcia dos Santos~BRA~LD~~2002-1-4~169~D~65~66~2~2029
Leny Meyer~Leny Remo Meyer~SUI~LE~~2004-7-1~182~~65~71~5~
Paulo Moreira~Paulo Daniel Valente Moreira~POR~MC~~2000-2-17~178~D~65~66~19~
Gabriel Cabral~~BRA~GOL~~2003-4-19~196~D~64~67~22~2029
Marcos Peña~Marcos Peña Ocaña~ESP~MC~VOL~2005-1-22~180~D~64~68~8~2029
Roméo Beney~~SUI~PE~PD~2005-1-19~187~D~64~68~18~2030
Finn van Breemen~~HOL~ZAG~~2003-2-25~193~E~63~65~4~
Umar Abubakar~~NIG~ATA~~2006-2-15~190~D~60~68~9~2030
Pedro Santos~Pedro Miguel Costa Santos~POR~PD~MEI~2003-2-10~178~E~60~61~10~2028
Tamás Szűcs~~HUN~VOL~~2005-1-16~177~~59~64~21~
Matheus Mattara~~BRA~ZAG~~2006-9-1~191~D~59~67~36~
Vojin Serafimović~~SER~ZAG~~2005-10-14~190~E~56~62~30~2031
Mathis Jangéal~~FRA~MEI~~2008-6-24~180~D~54~64~24~
Víctor Rofino~Víctor Rofino Gordo~GNB~ZAG~~2002-7-28~185~~52~53~15~`);
T('FCP', 86, 'Francesco Farioli', `
Diogo Costa~Diogo Meireles da Costa~POR~GOL~~1999-9-19~186~D~87~87~99~2030
Jakub Kiwior~Jakub Piotr Kiwior~POL~ZAG~LE~2000-2-15~189~E~84~84~4~
Samu Aghehowa~Samuel Omorodion Aghehowa~ESP~ATA~PD~2004-5-5~193~D~84~87~9~2029
Victor Froholdt~Victor Mow Froholdt~DIN~MC~VOL~2006-2-25~187~D~83~89~8~2030
Gabri Veiga~Gabriel Veiga Novas~ESP~MEI~~2002-5-27~184~D~83~83~10~2030
Alan Varela~Alan Gonzalo Varela~ARG~VOL~MC~2001-7-4~177~D~83~84~22~2030
Pepê~Eduardo Gabriel Aquino Cossa~BRA~PD~PE,LD~1997-2-24~175~D~80~81~11~2028
Borja Sainz~Borja Sainz Eguskiza~ESP~PE~~2001-2-21~178~D~80~81~17~2030
Alberto Costa~Alberto Oliveira Baio~POR~LD~~2003-9-29~186~D~80~82~20~2030
Santiago Giménez~Santiago Tomás Giménez Zolotarchuk~MEX~ATA~~2001-4-18~185~E~80~81~29~2027
William Gomes~William Gomes Carvalho Santos~BRA~PD~PE~2006-3-15~171~E~79~86~7~2029
Jan Bednarek~Jan Kacper Bednarek~POL~ZAG~~1996-4-12~189~D~78~78~5~2029
Seko Fofana~Seko Mohamed Fofana~CMF~MC~~1995-5-7~185~D~78~78~42~2027
Nehuén Pérez~Patricio Nehuén Pérez~ARG~ZAG~~2000-6-24~186~D~77~78~18~2029
Pablo Rosario~Cristian Pablo Mañón Paulino~DOM~VOL~~1997-1-7~188~D~76~77~13~
Francisco Moura~Francisco Sampaio de Moura~POR~LE~~1999-8-16~182~E~76~76~74~2029
Hwang In-beom~~COR~VOL~MC~1996-9-20~177~D~76~77~16~
Oskar Pietuszewski~~POL~PE~PD~2008-5-20~179~D~76~87~77~2031
Souza~João Victor de Souza Menezes~BRA~LE~~2006-6-16~178~E~75~82~33~2027
Martim Fernandes~Martim Moreira Moutinho Fernandes~POR~LD~~2006-1-18~183~D~75~83~52~2030
Gabriel Mec~Gabriel Ferreira de Carvalho~BRA~MEI~PE~2008-4-11~173~D~74~85~37~
Cláudio Ramos~Cláudio Pires Morais Ramos~POR~GOL~~1991-11-16~183~D~72~73~14~2027
André Silva~André Miguel Valente da Silva~POR~ATA~~1995-11-6~185~D~72~72~19~
Chris Smalling~Christopher Lloyd Smalling~ING~ZAG~~1989-11-22~194~D~71~72~6~
João Afonso~João de Oliveira Afonso~POR~GOL~~2002-5-10~187~~71~72~50~
Zaidu Sanusi~~NIG~LE~~1997-6-13~182~E~70~71~12~2027
Dominik Prpić~~CRO~ZAG~~2004-5-19~188~E~70~73~21~2030
Vasco Sousa~Vasco José Cardoso Sousa~POR~MC~MEI~2003-4-3~162~D~67~69~15~`);
T('GIL', 68, 'Luís Pinto', `
Marvin Elimbi~Marvin Adolphe Fabrice Elimbi Gilbert~FRA~ZAG~~2003-2-20~186~D~71~74~4~2028
Santi García~Santiago García González~ESP~MEI~~2001-8-29~184~D~71~71~10~2028
Samuel Portugal~Samuel Portugal Lima~BRA~GOL~~1994-3-29~188~D~68~68~94~
Lucão~Lucas Alexandre Galdino de Azevedo~BRA~GOL~~2001-2-26~190~D~66~66~30~2028
Ricardo Esgaio~Ricardo de Sousa Esgaio~POR~LD~~1993-5-16~173~D~66~66~47~
Murilo Costa~Murilo de Souza Costa~BRA~PD~PE~1994-10-31~176~E~66~66~77~2028
Diogo Prioste~Diogo Ferreira Prioste~POR~MC~VOL~2004-3-26~179~D~66~68~86~2027
Jonathan Buatu~Jonathan Buatu Mananga~ANG~ZAG~~1993-9-27~187~D~65~66~39~2028
Mohamed Bamba~Mohamed Aboubakar Ben Mondesir Bamba~CMF~VOL~~2004-10-8~188~E~64~67~8~2027
Héctor Hernández~Héctor José Hernández Marrero~ESP~ATA~PE~1995-9-14~180~D~64~66~23~2027
Joelson Fernandes~Joelson Augusto Mendes Mango Fernandes~POR~PE~PD~2003-2-28~172~D~63~64~11~2029
Agustín Moreira~Agustín Nahuel Moreira Morales~URU~PD~ATA~2001-8-14~174~D~63~63~27~2029
Zé Carlos~José Carlos Natário Ferreira~POR~MC~VOL~2001-10-30~181~D~62~62~6~2028
Weverson~Weverson Moreira da Costa~BRA~LE~~2000-7-5~185~E~62~63~26~2028
David Moreira~David Miguel Madeira Moreira~CPV~ZAG~LE~2004-4-18~177~E~61~65~45~
Sergio Bermejo~Sergio Bermejo Lillo~ESP~PD~MEI~1997-8-17~170~E~61~62~17~2027
Walace França~Walace dos Santos França~BRA~ATA~~2005-8-24~187~~59~66~9~
Andreas Lausen~Andreas Sejr Lausen~DIN~VOL~~2002-10-15~185~~59~60~12~
Tidjany Touré~Tidjany Chabrol Touré~FRA~PE~~2002-7-15~181~D~59~60~7~2027
André Picornell~André Carl Picornell~SUE~GOL~~2004-4-3~191~E~58~61~1~2029
Antonio Espigares~Antonio Espigares Morillas~ESP~ZAG~~2004-9-5~187~D~58~62~3~2029
Martín Fernández~Martín Fernández Benítez~URU~MEI~~2003-6-23~171~E~58~61~32~2029
José Silva~José Augusto Silva~POR~LD~~2005-8-20~180~D~57~61~2~
Guilherme Gomes~Guilherme Henrique Bernardineli Gomes~BRA~MEI~~2006-2-2~181~D~57~66~19~
Mohamed Kaba~~MLI~ATA~~2005-2-2~~~54~59~99~
Bassco Soyer~Bassco Soyer Cantella~PER~PE~PD~2006-10-17~172~D~52~59~88~2028
Gil Martins~~POR~MEI~~2006-5-12~180~D~51~57~20~2028
Gonçalo Maia~~POR~MC~~2005-11-30~173~D~48~54~82~2028
Arthur Tchaptchet~~FRA~ZAG~~2006-5-10~190~D~47~52~95~2027`);
T('RIO', 69, 'Vasco Seabra', `
Cezary Miszta~~POL~GOL~~2001-10-30~193~D~74~75~1~2027
Andreas Ntoi~Andreas Richardos Ntoi~GRE~ZAG~VOL~2003-2-2~190~D~72~75~5~2028
Diogo Nascimento~Diogo André Santos Nascimento~POR~MC~~2002-11-2~166~D~71~72~90~2027
Marios Vrousai~~GRE~LD~LE~1998-7-2~183~D~69~70~17~2027
Pedro Amaral~Pedro Miguel Gaspar Amaral~POR~LE~~1997-8-25~178~E~68~68~24~
Zé Carlos~José Carlos Teixeira Lopes dos Reis Gonçalves~POR~LD~~1998-7-31~177~D~67~68~2~
Jalen Blesa~Jalen Aleix Miller Blesa~ESP~ATA~PE~2001-2-24~187~D~67~68~11~2030
Diogo Bezerra~Diogo Bezerra de Oliveira~BRA~PD~~2002-7-16~186~D~66~67~7~2030
Nelson Abbey~Nelson Ighodaro Abbey~ING~ZAG~~2003-8-28~187~E~65~66~6~2028
Brandon Aguilera~Brandon Aguilera Zamora~CRC~MC~MEI~2003-6-28~179~E~65~68~10~2027
Jakub Brabec~~TCH~ZAG~~1992-8-6~186~D~64~64~14~2027
Francisco Petrasso~~ARG~ZAG~~2002-1-28~191~D~64~65~23~2028
Gustavo Mancha~Gustavo Teixeira Lopes da Conceição~BRA~ZAG~~2004-7-25~188~E~64~69~39~2027
Tamble Monteiro~Tamble Ulisses Folgado Monteiro~GNB~ATA~PD~2000-11-15~191~D~63~64~9~
Simón García~Simón García Valero~COL~ZAG~~2005-1-11~189~D~63~68~3~
Dario Špikić~~CRO~PD~PE~1999-3-22~182~D~63~64~77~2028
Tamás Nikitscher~~HUN~VOL~MC~1999-11-3~193~D~62~62~44~2029
Ryan Guilherme~Ryan Guilherme da Silva Pae~BRA~MC~VOL~2002-12-7~188~D~62~62~8~2030
Roland Galčík~~SVK~VOL~~2001-7-13~173~~61~61~30~
Georgios Liavas~~GRE~VOL~ZAG~2001-2-12~181~D~61~61~54~2029
João Tomé~João Tomé Esteves Baptista~POR~LD~~2003-2-12~185~D~60~61~20~2027
Caike~~BRA~ZAG~~2002-6-8~~~60~60~68~
Tobías Medina~~ARG~PE~~2004-3-3~180~E~59~63~27~2028
Vitor Hugo~Vitor Hugo Batista Araújo de Mendonça~BRA~GOL~~2001-7-27~185~~59~59~32~
Ennio van der Gouw~~HOL~GOL~~2000-2-14~195~D~59~60~99~2029
Miguel Patrício~~POR~MC~~2003-4-19~~~59~61~79~
Sebastian Clemmensen~Sebastian Senna Hounou Clemmensen~TOG~ATA~PE~2003-9-1~183~E~59~61~80~
Radek Šiler~~TCH~ATA~~2004-9-10~187~D~58~62~21~
Julien Lomboto~Julien Lomboto Lompombi~FRA~ZAG~~2002-5-13~192~D~56~57~13~2028
Malik Sellouki~~FRA~PD~MEI,PE~2000-3-21~177~D~55~56~19~`);
T('ALV', 69, 'Sérgio Ferreira', `
Chiquinho~Francisco Jorge Tavares Oliveira~POR~PE~~2000-2-5~179~D~72~74~10~2028
Matheus França~{{nowrap|Matheus França de Oliveira}}~BRA~MEI~PE~2004-4-1~178~D~72~77~26~2027
Bastien Meupiyou~Ndemeni Bastien Chefren Meupiyou Menadjou~FRA~ZAG~~2006-3-19~191~E~71~78~33~2028
Figueiredo~Lucas Figueiredo dos Santos~BRA~PE~PD~2001-8-14~178~D~71~72~22~2028
Francisco Chissumba~Francisco Edgar Chissumba Rodrigues~POR~LE~~2005-5-29~180~E~70~76~55~2027
Zé Rafael~José Rafael Vivian~BRA~MC~VOL~1993-6-16~175~D~70~72~93~
André Vidigal~André Filipe Cunha Vidigal~ANG~PE~PD~1998-8-17~176~D~65~66~7~
Jhonatan~Jhonatan Luiz da Siqueira~BRA~GOL~~1991-5-8~189~D~64~64~91~
Vasco Moreira~~POR~VOL~~2001-5-7~180~D~63~64~8~2028
Dawda Camara~Dawda Camara Sankharé~MTN~ATA~~2002-11-4~190~D~63~64~19~
Matheus Mendes~Matheus Mendes Werneck de Oliveira~BRA~GOL~~1999-3-10~194~D~63~64~31~2028
Nabil Touaizi~Nabil Zoubdi Touaizi~MAR~PD~LD~2001-2-1~183~D~62~62~2~2028
Sergi Gómez~Sergi Gómez Solà~ESP~ZAG~~1992-3-28~185~D~62~62~21~2027
Ian Luccas~Ian Luccas Baroni Boetto~BRA~VOL~~2003-2-11~184~D~62~68~25~
Yaya Bojang~~GAM~ZAG~~2004-9-10~192~D~61~63~4~
Diogo Spencer~Diogo Filipe Spencer Marques~POR~LD~~2004-4-17~178~D~61~66~20~
Óscar Torrellas~~ESP~LE~~1997-12-16~~~61~61~77~
Sabit Abdulai~~GAN~VOL~MC~1999-5-11~185~D~61~62~5~2028
Tiago Octávio~~POR~MEI~~1997-12-7~~~60~61~90~
Julián Martínez~José Julián Martínez Crisanto~HON~ZAG~~2003-12-1~185~E~59~61~3~2029
Cédric Nuozzi~Cédric Jean-Luc Nuozzi~BEL~PE~PD~2006-1-30~177~D~59~65~11~2028
Isaac James~~NIG~LE~~2004-8-28~175~E~59~64~12~2027
Rayan Lucas~Rayan Lucas Marques de Souza~BRA~VOL~~2005-1-3~185~D~59~66~35~
Davy Gui~Davy Jean Carl Kamon Gui~CMF~MC~~2006-6-15~185~D~57~65~6~2028
Vivaldo Semedo~Vivaldo Leandro Semedo Moura De Sousa~POR~ATA~~2005-1-28~192~E~57~62~9~2027
Toni Tamarit~Toni Tamarit Tamarit~ESP~LD~~2005-11-22~187~~57~64~27~
Steven Baseya~~FRA~ZAG~~2005-1-14~189~D~56~61~14~2028
Mofe Jemide~Eyimofe Uyighosa John Jemide~ING~ZAG~~2006-11-8~187~~56~66~24~
Ikker Julian~~BEL~ZAG~~2004-2-5~~~55~59~15~
André Paulo~André Filipe Eusébio Paulo~POR~GOL~~1996-12-18~188~D~54~54~23~2027`);
T('CPI', 66, 'Filipe Coelho', `
Patrick Sequeira~Patrick Gilmar Sequeira Mejías~CRC~GOL~~1999-3-1~190~D~73~73~1~2027
André Gomes~André Nogueira Gomes~POR~GOL~~2004-10-20~182~E~70~71~31~
Jérémy Livolant~~FRA~PD~PE~1998-1-9~175~D~68~70~29~2027
João Rego~João Pedro Seno Luís Rego~POR~MEI~~2005-6-20~183~D~68~74~70~2027
João Goulart~João Pedro Goulart Silva~POR~ZAG~~2000-1-27~191~D~65~66~4~2027
Lawrence Ofori~~GAN~MC~VOL~1998-6-28~181~D~65~66~80~
JP~João Pedro Murilo de Paula Morais~BRA~MC~VOL~2005-4-19~176~D~65~70~98~
Seba Pérez~Sebastián Pérez Cardona~COL~VOL~~1993-3-29~175~D~64~64~24~2027
Khaly~Domingos José Gabriel Bandeira~ANG~ZAG~~2003-11-27~192~~63~68~3~
Henrique Araújo~Henrique Pereira Araújo~POR~ATA~~2002-1-19~182~D~63~63~9~
Kaique Rocha~Kaique Rocha Lima~BRA~ZAG~~2001-2-28~195~D~63~64~27~2028
David Sousa~David Sousa Albino~BRA~ZAG~~2001-7-4~190~E~63~63~43~2028
Rochinha~Diogo Filipe Costa Rocha~POR~PE~~1995-5-3~169~D~62~62~10~
Evans Maurin~~FRA~ATA~PE~2001-3-30~179~E~62~62~17~
Abdu Conté~Abdu Cadri Conté~POR~LE~ZAG~1998-3-24~183~E~61~61~5~2028
Gabi~Márcio Gabriel Ferreira Pereira~POR~MC~~2000-4-18~~~61~62~8~
Aymen Zouin~~MAR~PD~~1999-9-2~~~61~61~21~2027
Benjamin Pauwels~~BEL~PE~PD~2004-10-29~181~D~61~64~77~2027
Lipe~Felipe Florencio da Silva~BRA~ZAG~~2002-2-19~188~E~60~61~44~2027
Abdu Dafé~~POR~MEI~~1998-10-4~~~60~61~59~
Cassiano~Cassiano Dias Moreira~BRA~ATA~~1989-6-16~185~D~60~61~90~
André Geraldes~André Geraldes de Barros~POR~LD~~1991-5-2~180~D~59~60~18~2027
Pedro Rosas~Pedro Silva Rosas~POR~LE~~2000-11-28~189~E~58~59~75~
Ivan Mandić~~CRO~GOL~~2003-3-10~196~E~58~58~95~2029
Alassana Jatta~~GAM~ATA~~1999-1-12~192~D~57~57~20~
Kevin Prieto~~URU~ZAG~~2004-3-3~~~56~60~19~
Mo Salah~Mohamed Salah El Boukammiri~BEL~MEI~PD~2004-5-27~180~E~55~58~11~
Selvi Clua~Selvi Clua Oya~ESP~VOL~MC~2005-1-29~189~E~54~60~16~2027`);
T('EST', 71, 'Leandro Pires', `
Yanis Begraoui~~MAR~ATA~PD~2001-7-4~179~D~77~78~14~2028
João Carvalho~João António Antunes Carvalho~POR~MEI~~1997-3-9~172~D~73~74~12~2027
Jordan Holsgrove~Jordan William Holsgrove~ESC~VOL~MC~1999-9-10~180~E~72~73~10~2028
Rafik Guitane~~AGL~PD~MEI~1999-5-26~170~E~72~72~99~2027
Ricard Sánchez~Ricard Sánchez Sendra~ESP~LD~~2000-2-22~175~D~69~70~2~2027
Joel Robles~Joel Robles Blázquez~ESP~GOL~~1990-6-17~197~D~68~69~1~2028
Nail Omerović~~BOS~PE~PD~2002-10-20~174~D~67~68~11~
Stelios Andreou~~CHP~ZAG~~2002-7-24~188~D~67~67~25~2027
Xeka~Miguel Ângelo da Silva Rocha~POR~MC~VOL~1994-11-10~185~D~66~66~8~2028
Ferro~Francisco Reis Ferreira~POR~ZAG~~1997-3-26~191~D~64~64~4~2027
Antef Tsoungui~~BEL~ZAG~~2002-12-30~185~D~63~64~5~2029
Pedro Carvalho~Pedro Maria Salgueiro Costa Pessoa Carvalho~POR~LD~~2003-2-14~176~D~62~64~22~2028
Jordan Arnolin~Jordan Miguel Silva Arnolin~POR~ZAG~VOL,LE~2000-8-16~183~~62~62~42~
André Lacximicant~André Filipe Ferreira Lacximicant~POR~PE~~2001-5-19~188~E~62~63~7~2028
Roko Jurišić~~CRO~LE~~2001-9-28~173~E~61~62~21~
Fernando Medrano~Fernando Medrano Gastañaga~ESP~LE~~2000-3-26~172~E~59~59~3~
Axel Camblan~~FRA~PD~ATA~2003-8-30~169~D~59~60~9~
Martin Turk~~SVN~GOL~~2003-8-21~191~E~58~58~16~2028
Milan Robin~~FRA~VOL~~1999-11-24~186~~58~58~44~
Khayon Edwards~~ING~ATA~~2003-9-12~180~D~58~60~~2028
Tiago Parente~Tiago Parreira Parente~POR~LE~~2004-1-14~178~E~58~62~19~2029
Fabrício Garcia~Fabrício Garcia Andrade~CPV~PD~~2001-5-4~172~E~58~58~98~2028
Luís Gomes~~POR~MEI~~2004-4-24~172~D~56~59~80~2028
Diogo Dias~~POR~GOL~~2003-6-17~188~D~55~56~23~
Xavi Sintes~Xavier Sintes Egea~ESP~MC~VOL~2001-8-5~191~D~54~54~6~
Ismael Sierra~Ismael Sierra Arnal~ESP~ZAG~~2003-3-17~192~D~54~56~15~
Samuel Amissah~Samuel Kweku Sarsah Amissah~ING~ZAG~~2007-3-7~184~D~54~62~35~2027
Peixinho~André Tiago Ramos das Neves~POR~PD~~2004-5-23~185~E~53~56~17~2028
Tiago Brito~Tiago Araújo Brito~POR~VOL~~2004-4-16~190~D~53~55~90~2029
Israel Salazar~Israel Salazar Píriz~ESP~ATA~PD~2003-5-10~177~D~52~54~38~`);
T('AVI', 63, 'Bruno Pinheiro', `
Mohamed Bouldini~~MAR~ATA~~1995-11-27~187~D~71~71~9~2027
André Clóvis~André Clóvis Silva Filho~BRA~ATA~PD~1997-11-21~186~D~68~69~33~
Juan Soriano~Juan Soriano Oropesa~ESP~GOL~~1997-8-23~185~D~66~66~12~
Álvaro Zamora~Álvaro José Zamora Mata~CRC~PE~PD~2002-3-9~180~D~65~65~10~2027
Valery Fernández~Valery Fernández Estrada~ESP~PD~LD,PE~1999-11-23~179~D~63~64~17~
Hugo Gambor~~CAF~ZAG~~2002-12-30~186~D~62~62~82~
Anthony Correia~Anthony Paulo Rodrigues Correia~FRA~ZAG~~1999-9-6~185~D~61~62~41~
Robinho~Ricardo Alexandre Ribeiro Vieira~POR~LD~~1997-7-31~171~D~60~61~75~
André Ceitil~André Filipe Castanheira Ceitil~POR~VOL~~1995-3-11~184~D~59~59~6~
Cihan Kahraman~~TUR~VOL~~1998-10-8~175~~59~59~8~
Lorougnon Gohi~~CMF~PE~~1997-12-13~~~59~60~47~
Matheus Sampaio~~BRA~GOL~~1999-10-21~~~58~59~58~
Soufiane Messeguem~Soufiane Messegeuem~ALE~VOL~~2001-2-5~180~~58~58~14~
João Guilherme~João Guilherme de Souza Crispim~BRA~PD~~2000-10-30~180~~58~58~31~
Pedro Barcelos~Pedro Henrique Barcelos Silva~BRA~ZAG~~1996-1-19~188~~57~57~5~
Rúben Pereira~Rúben Filipe Gomes Pereira~POR~ZAG~~1998-4-19~193~~57~58~44~
Andro Babić~~CRO~VOL~~2004-9-8~181~~57~63~29~
Igor Milioransa~~BRA~ZAG~~1996-9-12~185~~57~57~66~
Tomás Domingos~Tomás Caldas Januário Carvalho Domingos~POR~LD~~1999-5-1~175~D~56~57~21~
Tomás Silva~~POR~MC~~2002-5-16~~~56~56~55~
Ewerton~Ewerton Ferreira da Silva~BRA~GOL~~1998-5-7~190~~56~57~98~
Nikos Michelis~Nikolaos Michelis~GRE~ZAG~~2001-3-23~192~E~56~57~2~
Paulinho~Paulo Rafael Pereira Araújo~POR~ATA~PE~1999-9-21~186~D~56~57~77~2027
Luís Silva~Luís Manuel da Costa Silva~POR~MC~VOL~1992-9-29~184~E~54~56~7~
Alejandro Mestanza~Alejandro García Mestanza~ESP~MEI~~2004-12-7~177~D~54~59~45~
Cristian Ferreira~Cristian Ezequiel Ferreira~ARG~MC~~1999-9-12~172~D~54~55~18~
Nils Mortimer~Nils Mortimer Moreno~ESP~PD~~2001-6-11~178~E~54~54~22~
Miguel Ángel Brau~Miguel Ángel Brau Blánquez~ESP~LE~~2001-12-27~183~E~52~53~3~2027
Gustavo Costa~Gustavo Abreu Costa~POR~LE~~2005-9-15~180~~51~56~57~`);
T('SPT', 86, 'Paulo Fonseca', `
Maximiliano Araújo~Maximiliano Javier Araújo Vilches~URU~LE~PE~2000-2-15~176~E~84~84~20~2029
Gonçalo Inácio~Gonçalo Bernardo Inácio~POR~ZAG~~2001-8-25~185~E~84~85~25~2030
Rodrigo Zalazar~Rodrigo Zalazar Martínez~URU~MEI~~1999-8-12~178~D~83~84~17~
Luis Suárez~Luis Javier Suárez Charris~COL~ATA~~1997-12-2~185~D~83~85~97~2030
Zeno Debast~Zeno Koen Debast~BEL~ZAG~VOL~2003-10-24~191~D~82~84~6~2029
Geny Catamo~Geny Cipriano Catamo~MOC~PD~~2001-1-26~172~E~82~82~10~2028
Rui Silva~Rui Tiago Dantas da Silva~POR~GOL~~1994-2-7~191~E~81~81~1~2028
Sergi Altimira~Sergi Altimira Clavell~ESP~MC~VOL~2001-8-25~188~D~80~81~5~
Fotis Ioannidis~Fotios Ioannidis~GRE~ATA~~2000-1-10~187~D~79~79~7~2030
Eduardo Quaresma~Eduardo Filipe Quaresma Coimbra Simões~POR~ZAG~~2002-3-2~184~D~79~79~72~2028
Iván Fresneda~Iván Fresneda Corraliza~ESP~LD~LE~2004-9-28~182~D~78~82~22~2028
Ibrahima Ba~~SEN~ZAG~~2005-5-26~190~D~76~80~55~
João Simões~João Pedro Arnauth Barrocas Simões~POR~MC~MEI~2007-1-6~178~E~75~85~8~2030
Georgios Vagiannidis~~GRE~LD~~2001-9-12~182~D~75~76~13~2030
Luis Guilherme~Luis Guilherme Lira dos Santos~BRA~PD~PE~2006-2-9~175~E~75~83~31~
Nuno Santos~Nuno Miguel Gomes dos Santos~POR~LE~PE~1995-2-13~176~E~72~73~11~2027
Nestory Irankunda~~AUS~PD~PE~2006-2-9~165~D~72~81~19~
Issa Doumbia~~ITA~MC~VOL~2003-10-16~187~D~72~73~77~
Kaique Pereira~Kaique Pereira Azarias~BRA~GOL~~2003-4-16~190~D~69~69~30~
Rafael Nel~Rafael Ferreira Nel~POR~ATA~~2005-4-3~182~D~69~73~9~2029
Pedro Lima~Pedro Lima Barros~BRA~MC~VOL~2003-3-27~184~E~69~70~21~
Silas Andersen~Silas Sinan Erhen Thorup Andersen~DIN~VOL~~2004-6-13~190~D~66~71~4~
Moncef Zekri~~MAR~LE~~2008-9-20~172~E~66~76~18~
Jesse Derry~Jesse Shaun Derry~ING~PE~~2007-6-30~188~~65~75~28~2027
Diego Callai~Diego Callai Silva~BRA~GOL~~2004-7-18~190~D~65~68~41~2030
Rodrigo Dias~Rodrigo Miguel Amores Dias~POR~LD~LE~2005-7-12~179~E~65~69~50~2028
Eduardo Felicíssimo~~POR~VOL~~2007-1-8~187~D~63~74~73~2030
Flávio Gonçalves~Flávio Ferreira Gonçalves~POR~MEI~PE~2007-5-30~176~D~63~73~58~2030`);
T('BEN', 85, 'Marco Silva', `
Anatoliy Trubin~Anatoliy Volodymyrovych Trubin~UCR~GOL~~2001-8-1~199~D~83~83~1~2028
Tomás Araújo~Tomás Lemos Araújo~POR~ZAG~~2002-5-16~187~D~83~84~44~2029
Heorhiy Sudakov~Heorhiy Viktorovych Sudakov~UCR~MEI~PE~2002-9-1~177~D~82~82~10~
Vangelis Pavlidis~Vangélis Pavlídis~GRE~ATA~~1998-11-21~186~D~82~82~14~2029
Andreas Schjelderup~Andreas Rædergård Schjelderup~NOR~PE~PD~2004-6-1~177~D~82~86~21~2028
Fredrik Aursnes~~NOR~MC~~1995-12-10~180~D~81~82~8~2029
João Palhinha~~POR~VOL~~1995-7-9~190~D~81~82~36~
Leandro Barreiro~Leandro Barreiro Martins~LUX~MC~VOL~2000-1-3~174~D~80~80~18~2029
Dodi Lukébakio~Dodi Lukébakio Ngandoli~BEL~PD~~1997-9-24~187~E~79~80~11~
Jhon Durán~Jhon Jader Durán Palacios~COL~ATA~~2003-12-13~185~E~79~80~22~2027
Souffian El Karouani~~MAR~LE~~2000-10-19~178~E~79~79~34~2027
Jakub Kamiński~Jakub Piotr Kamiński~POL~PE~LE~2002-6-5~179~D~79~81~13~
Samuel Dahl~Samuel Elias Dahl~SUE~LE~PE~2003-3-4~171~E~78~80~26~2029
Gianluca Prestianni~Gianluca Prestianni Gross~ARG~PD~PE~2006-1-31~166~D~78~85~25~2029
Alessandro Circati~~AUS~ZAG~~2003-10-10~190~D~77~79~3~
Enzo Barrenechea~Enzo Alan Tomás Barrenechea~ARG~VOL~~2001-5-22~187~D~77~78~5~
Claudio Echeverri~Claudio Jeremías Echeverri~ARG~MEI~PD~2006-1-2~171~D~77~81~30~2027
Rafa Silva~Rafael Alexandre Fernandes Ferreira da Silva~POR~ATA~MEI,PD~1993-5-17~170~D~76~76~27~
Alexander Bah~Alexander Hartmann Bah~DIN~LD~~1997-12-9~183~D~75~75~6~2029
Clément Lenglet~Clément Nicolas Laurent Lenglet~FRA~ZAG~~1995-6-17~186~E~74~75~2~2027
Manu Silva~Manuel Jorge Silva~POR~VOL~~2001-6-12~190~D~74~74~16~2030
Samuel Soares~Samuel Jumpe Soares~POR~GOL~~2002-6-15~190~D~71~72~24~2027
Daniel Banjaqui~Daniel Armando Fonseca da Silva Banjaqui~POR~LD~~2008-3-24~184~D~67~78~58~2031
Anísio Cabral~Anísio Cláudio Fernandes Reis Cabral~POR~ATA~~2008-2-15~187~E~67~78~72~2031
José Neto~José Pedro Formoso Neto~POR~LE~~2008-4-19~184~E~64~77~62~2031
Gabriel Índio~Gabriel dos Santos Queiroz~BRA~ZAG~~2008-7-26~186~~60~71~33~
Diogo Ferreira~Diogo José de Nazaré e Jesus Ferreira~POR~GOL~~2007-2-10~191~E~59~67~50~2027`);
T('EAM', 67, 'Pepa', `
Jeremy Arévalo~Jeremy Alberto Arévalo Mera~EQU~ATA~~2005-3-19~182~E~72~77~29~2027
Léo Linck~Leonardo Matias Baiersdorf Linck~BRA~GOL~~2001-3-3~195~D~70~71~24~2027
Stefan Leković~~SER~ZAG~~2004-1-9~192~D~67~71~5~2029
Joan Jordán~Joan Jordán Moreno~ESP~MC~~1994-7-6~183~D~67~68~19~
Luan Patrick~Luan Patrick Wiedthäuper~BRA~ZAG~~2002-1-20~190~D~67~67~30~2028
Rafa Soares~Luís Rafael Soares Alves~POR~LE~~1995-5-9~177~E~66~66~55~
Ianis Stoica~Ianis Ilie Stoica~ROM~PE~PD~2002-12-8~180~D~65~65~10~
Lovro Zvonarek~~CRO~MEI~~2005-5-8~180~D~65~70~14~
Abraham Marcus~Abraham Ayomide Marcus~NIG~PD~~2000-1-2~178~E~63~64~99~2028
Lucas Mincarelli~Lucas Mincarelli Davin~FRA~LE~~2004-1-5~180~E~62~65~3~
Bernardo Schappo~~BRA~ZAG~~1999-3-22~191~E~61~62~4~2028
Atanas Chernev~Atanas Atanasov Chernev~BUL~ZAG~~2002-3-25~195~D~61~61~79~2028
Vuk Pavićević~~MNE~MEI~~1998-10-25~~~61~62~18~
Robinho~Robson Lucas Oliveira Botelho~BRA~MC~VOL~2002-8-7~180~D~60~61~8~2028
Yang Si-Woo~~COR~PD~~1999-9-12~~~59~60~41~
Emerson Vanga~~FRA~MC~~2000-8-8~~~59~60~71~
Bénito~~FRA~PD~~2000-7-22~~~59~59~93~
Kevin Höög Jansson~Kevin Nils Lennart Höög Jansson~SUE~VOL~ZAG~2000-9-29~190~E~58~59~6~2028
Jefferson Encada~Jefferson Anilson Silva Encada~GNB~LD~~1998-4-17~188~D~58~59~17~2028
René Mitongo~René Mitongo Muteba~BEL~ATA~PD~2008-1-18~187~~58~70~49~2027
Tom Moustier~~FRA~MC~~2002-5-2~185~D~58~59~28~2028
Diogo Pinto~Diogo de Carvalho Pinto~POR~GOL~~2004-6-18~195~D~57~58~51~2028
Max Scholze~~ALE~LD~~2005-4-30~184~D~56~62~21~2028
Eddy Doué~~CMF~VOL~MC~2005-12-11~180~D~56~61~39~2028
Rodrigo Dudok~Rodrigo Dudok Rivero~URU~PE~~2007-7-23~175~~55~65~11~2027
David Grilo~~POR~GOL~~1996-8-13~184~D~54~55~22~2028
Leandro Antonetti~Leandro Antonetti López~PUR~ATA~~2003-1-13~189~E~54~54~37~2028
Henrique Poniewas~~BRA~ATA~~2006-9-25~193~D~53~61~72~
Santiago Serra~Santiago Ferreira e Serra~POR~VOL~~2005-1-4~185~~52~56~78~
Alisson Souza~~BRA~PE~~2005-4-11~~D~48~52~80~2028`);
T('MTM', 63, 'João Pereira', `
Nilton Varela~Nilton Varela Lopes~POR~LE~PE~2001-5-25~182~E~64~65~5~
Igor Julião~Igor de Carvalho Julião~BRA~LD~~1994-8-23~173~D~63~63~2~
Raphael Guzzo~Raphael Gregório Guzzo~POR~MC~MEI~1995-1-6~177~D~63~64~14~
Gábor Szalai~Gábor Sándor Szalai~HUN~ZAG~~2000-6-9~191~E~63~64~22~2027
Enrique Zauner~Enrique Manuel Peña Zauner~VEN~PE~MEI~2000-3-4~177~~62~63~7~
Maxime Dominguez~~SUI~MEI~~1996-2-1~173~E~62~62~8~
Martín Tejón~Martín Tejón Fauli~ESP~PD~MEI~2004-4-12~165~D~62~65~10~
Paulo Henrique~Paulo Henrique Rodrigues Cabral~POR~LE~~1996-10-23~182~D~62~62~23~
Fran Vieites~Francisco Barbosa Vieites~ESP~GOL~~1999-5-7~196~E~61~63~30~
Gonçalo Tabuaço~José Gonçalo Macedo Tabuaço~POR~GOL~~2001-3-11~188~~60~61~1~
Vladan Danilović~~BOS~VOL~~1999-7-27~183~D~60~62~18~
Yellu Santiago~Jesús Santiago Pérez~ESP~MC~VOL~2004-5-25~192~D~60~62~25~2027
Rafael Fernandes~Rafael Tavares Gomes Fernandes~POR~ZAG~~2002-6-28~191~D~59~60~4~2027
Kimiss Zavala~Kimiss Rabelina Zavala~MOC~GOL~~2004-5-8~186~~59~66~34~
Nathanael Ogbeta~Nathanael Simeon Ogbeta~ING~LE~~2001-4-28~184~~59~59~3~
Mons Bassouamina~Mons Rogeani André Bassouamina~CGO~PD~~1998-5-28~172~~59~59~12~
José Melro~José Miguel Reis Melro~POR~PE~~2004-5-26~177~~58~64~9~
Simo Bouzaidi~Mohamed Bouzaidi Diouri~MAR~PD~~1999-11-16~171~~58~58~11~
Francisco Silva~~POR~MC~~2002-5-26~~~58~59~16~
Francisco Gomes~Francisco Tomás Aguiar Gomes~POR~PD~~2004-4-14~175~D~58~65~20~
Bryan Limbombe~Bryan Michael Limbombe Ekango~BEL~PD~PE~2001-5-14~172~D~58~59~35~
Nélio Batista~~POR~MC~~2000-8-16~~~58~59~68~
Samuel Bamba~~ALE~PD~PE~2004-2-13~179~D~57~61~27~
Tomás Tavares~Tomás Franco Tavares~POR~LD~VOL~2001-3-7~182~D~56~57~15~
Adrián Butzke~Adrián Butzke Benavides~ESP~ATA~~1999-3-30~193~D~56~56~17~
Romain Correia~Romain Rodrigues Correia~POR~ZAG~~1999-9-6~187~D~56~57~44~
Ibrahim Alani~Ibrahim Akitunde Alani~NIG~MC~~2006-7-29~175~D~56~63~21~
Maurice Boakye~Maurice Osei Boakye~ALE~PD~~2004-9-1~179~~56~62~90~
Rodrigo Andrade~Rodrigo Marcos Rodrigues Andrade~POR~VOL~MC~2001-11-24~180~D~54~55~6~
Israel Ayuma~~NIG~MC~~2005-8-8~185~~54~60~66~2027`);
T('CDN', 66, 'Alexandre Santos', `
Igor Liziero~Igor Matheus Liziero Pereira~BRA~ZAG~VOL~1998-2-7~175~E~76~77~28~
Zé Vitor~José Vitor Lima Cardoso~BRA~ZAG~~2001-2-9~189~E~68~69~38~2027
José Gomes~José Manuel Mendes Gomes~POR~LE~~1996-7-20~185~E~65~66~5~2027
Matheus Dias~Matheus dos Santos Dias~BRA~VOL~~2002-5-9~187~D~65~66~6~2030
Wesley Gasolina~Wesley David de Oliveira Andrade~BRA~LD~~2000-3-13~170~D~65~66~52~
Ulisses~Ulisses Wilson Jeronymo Rocha~BRA~ZAG~~1999-9-28~186~D~63~64~4~2028
Song Min-kyu~~COR~PE~PD~1999-9-12~181~D~63~64~12~
Léo Santos~Leonardo Rodrigues dos Santos~BRA~ZAG~~1998-12-9~186~D~63~64~34~2027
Renato Marin~Renato Bellucci Marin~ITA~GOL~~2006-7-10~190~D~62~68~1~2027
Njoya Abdel~~CAM~PE~~1997-12-10~~~62~63~29~
William Kokolo~William Joseph Gabriel Kokolo~FRA~LE~PE~2000-6-9~180~~61~62~21~2027
Filipe Soares~Filipe Miguel Barros Soares~POR~MEI~MC~1999-5-20~180~D~61~62~22~2027
Daniel de la Cruz~Daniel Isaí de la Cruz de la Cruz~EQU~PE~~2004-3-6~~~61~67~2~2027
Allen Obando~Allen Aldair Obando Ayoví~EQU~ATA~PD~2006-6-13~189~D~60~67~9~2027
Stavros Gavriil~~CHP~PD~PE~2002-1-29~178~E~60~61~11~
João Gonçalves~João Pedro Oliveira Gonçalves~POR~GOL~~2000-11-5~188~D~60~61~13~
Daniel Júnior~Daniel de Melo Araújo Júnior~BRA~MEI~~2002-5-9~177~E~60~60~10~2030
Chiheb Labidi~~TUN~MC~VOL~2001-6-1~190~E~59~59~15~2027
Matchoi Djaló~Matchoi Bobó Djaló~POR~MEI~~2003-4-10~180~D~59~60~20~
Pablo Ruan~~BRA~PD~~2003-2-1~181~D~59~60~99~2030
Joel Silva~Joel Filipe Organista da Silva~POR~MC~VOL~2003-2-11~185~E~58~59~26~2029
Miguel Baeza~Miguel Baeza Pérez~ESP~MEI~~2000-3-27~177~E~58~59~8~
Fernando Nava~Fernando Nava Ortega~BOL~PD~~2004-6-8~184~D~58~61~17~
Danel Dongmo~Danel Jordan Dongmo~CAM~MC~~2001-1-31~182~E~58~59~31~
Markus Jensen~Markus Gustav Jensen~DIN~PE~MEI~2005-7-15~184~D~55~61~7~
Ivanildo Fernandes~Ivanildo Jorge Mendes Fernandes~CPV~ZAG~~1996-3-26~193~E~55~57~14~2027
Mateus Iseppe~Mateus José Iseppe~BRA~MEI~~2006-5-2~178~D~55~62~23~
Josué~Josué Souza dos Santos~BRA~MC~VOL~2005-4-25~170~D~54~60~~
Kevyn~~BRA~GOL~~2005-7-1~192~D~53~57~50~2030
Francisco Gonçalves~Francisco Adriano Baptista Gonçalves~POR~ZAG~~2004-3-5~188~D~53~57~33~2029`);
T('SCL', 67, 'Petit', `
MT~Matheus Nunes Fagundes de Araújo~BRA~ZAG~LE~2001-3-1~185~E~70~72~32~2028
Pedro Ferreira~Pedro Miguel Dinis Ferreira~POR~VOL~~1998-1-5~183~D~69~71~6~2028
Vinícius Lopes~Vinícius Lopes da Silva~BRA~PD~PE~1999-5-7~180~D~68~69~70~2028
Gonçalo Paciência~Gonçalo Mendes Paciência~POR~ATA~~1994-8-1~184~D~65~66~9~2028
Lucas Soares~Lucas Soares de Almeida~BRA~LD~~1998-5-4~174~D~65~65~42~2027
Brenner Lucas~Brenner Lucas Gonçalves Santos~BRA~PD~~2002-1-2~171~D~65~65~10~2028
Lucas França~Lucas Oliveira de França~BRA~GOL~~1996-1-19~194~D~64~65~1~
João Vasconcelos~João de Vasconcelos Faria Gonçalves~POR~MEI~~2005-2-26~180~E~64~70~17~
Djé Tavares~José Luís Rocha Tavares~CPV~MC~VOL~2003-6-2~178~D~62~64~8~2030
Emanuel Moreira~Emanuel Moreira Fernandes~POR~ZAG~~2003-3-23~190~~61~65~21~
Afonso Duarte~~POR~ATA~~2002-5-19~~~60~60~18~
Fredy~~POR~MC~~2002-5-10~~~60~60~25~
Neneca~Hélio Miguel Júnior~BRA~GOL~~2003-8-27~192~D~59~60~12~
Dani Borges~Daniel Borges da Silva~BRA~VOL~~2003-4-6~183~~59~59~41~
Pedro Pacheco~Pedro Jorge Pacheco Seabra~POR~ZAG~~1997-1-27~187~D~58~58~4~2028
Guilherme Romão~Guilherme Kennedy Romão~BRA~LE~~1997-10-7~179~E~58~59~5~2027
Welinton Torrão~Welinton Macedo dos Santos~BRA~PD~PE~1999-6-30~183~D~58~59~11~2028
Sorriso~~BRA~ATA~~2003-4-23~~~58~61~99~
Henrique Silva~Henrique Fernandes da Silva~BRA~ZAG~~2005-10-17~188~D~57~62~3~
Vitinho~Vitor Hugo Amorim de Assis~BRA~MC~MEI~2004-2-18~173~E~57~61~22~
Fernando~Luis Fernando Santos Oliveira~BRA~PD~ATA~2005-4-12~175~D~56~61~7~2029
Léo Jacó~Leonardo Gomes da Silva Jacó~BRA~ATA~PD~2005-4-6~~E~56~64~73~
Ythallo~Ythallo Rykelm Rodrigues de Oliveira~BRA~ZAG~~2004-7-22~193~D~55~59~19~
Kamika~~POR~ZAG~~2004-3-2~~~55~59~85~
Tiago Ribeiro~Tiago Miguel Hora Ribeiro~POR~MC~VOL~2002-3-14~185~E~54~54~20~`);
T('RIV', 79, '', `
Thiago Almada~Thiago Ezequiel Almada~ARG~PE~MEI~2001-4-26~171~D~79~79~23~
Mauro Arambarri~Mauro Wilney Arambarri Rosa~URU~MC~~1995-9-30~175~D~78~78~8~
Ángel Correa~Ángel Martín Correa Martínez~ARG~ATA~MEI,PD~1995-3-9~171~D~78~78~10~
Santiago Beltrán~~ARG~GOL~~2004-10-4~190~E~76~79~41~2027
Aníbal Moreno~Aníbal Ismael Moreno~ARG~VOL~MC~1999-5-13~178~D~75~76~6~2027
Lucas Beltrán~~ARG~ATA~PE,MEI~2001-3-29~176~D~75~76~18~2027
Francisco Ortega~Francisco Gabriel Ortega~ARG~LE~~1999-3-19~177~E~74~75~3~
Lautaro Rivero~Lautaro Ruben Rivero Cruz~ARG~ZAG~~2003-11-1~185~E~74~75~13~2029
Lucas Martínez Quarta~~ARG~ZAG~~1996-5-10~183~D~73~73~28~2028
Gonzalo Montiel~Gonzalo Ariel Montiel~ARG~LD~~1997-1-1~175~D~73~74~29~2028
Sebastián Driussi~~ARG~ATA~MEI,PE~1996-2-9~180~D~73~74~9~2028
Rafael Santos Borré~Rafael Santos Borré Maury~COL~ATA~~1995-9-15~174~D~73~73~19~2029
Fausto Vera~Fausto Mariano Vera~ARG~VOL~~2000-3-26~176~D~72~73~15~2027
Tobías Andrada~Tobías Luciano Andrada~ARG~MC~MEI~2007-2-2~181~D~72~82~50~
Giovanni González~Giovanni Alessandro González Apud~URU~LD~ZAG~1994-9-20~173~D~71~71~20~2027
Tomás Galván~Tomás Ezequiel Galván~ARG~MEI~MC~2000-4-11~172~D~71~72~26~2028
Nicolás Otamendi~Nicolás Hernán Gonzalo Otamendi~ARG~ZAG~~1988-2-12~183~D~71~72~30~2027
Juan Carlos Portillo~~ARG~ZAG~VOL~2000-5-18~182~D~70~71~5~2028
Marcos Acuña~Marcos Javier Acuña~ARG~LE~~1991-10-28~172~E~70~71~21~2027
Santiago Espíndola~~ARG~MC~~2003-4-8~~~69~72~27~
Ezequiel Centurión~Ezequiel Ignacio Centurión~ARG~GOL~~1997-5-18~184~D~68~69~33~
Tobías Ramírez~Tobías Emanuel Ramírez Cardozo~ARG~ZAG~~2006-11-11~185~D~67~76~2~2029
Agustín Ruberto~Agustín Fabián Ruberto~ARG~ATA~~2006-1-14~184~D~63~70~32~2027
Juan Cruz Meza~~ARG~MEI~~2008-3-14~183~D~61~73~24~2028
Facundo González~Facundo Martín González~ARG~ZAG~~2006-4-3~180~E~61~69~31~2028
Lautaro Pereyra~Lautaro Víctor Ezequiel Pereyra~ARG~MEI~PE~2008-3-28~176~~57~69~25~
Lucas Silva~Lucas Gabriel Silva~ARG~VOL~MC~2007-2-26~173~D~52~61~44~`);
T('BOC', 77, 'Rodolfo Arruabarrena', `
Leandro Paredes~Leandro Daniel Paredes~ARG~VOL~~1994-6-29~182~D~76~77~5~2028
Milton Delgado~~ARG~VOL~~2005-6-16~166~D~75~80~18~2029
Sebastián Villa~Sebastián Villa Cano~COL~PE~~1996-5-19~179~D~75~76~22~
Álvaro Montero~Álvaro David Montero Perales~COL~GOL~~1995-3-29~200~D~73~74~1~
Lautaro Di Lollo~Lautaro Federico Di Lollo~ARG~ZAG~~2004-3-10~187~D~73~76~2~2029
Miguel Merentiel~Miguel Ángel Merentiel Serrano~URU~ATA~~1996-2-24~176~D~73~73~16~2027
Adam Bareiro~Adam Fernando Bareiro Gamarra~PAR~ATA~~1996-7-26~184~D~73~73~28~2028
Santiago Ascacíbar~Santiago Lionel Ascacíbar~ARG~VOL~~1997-2-25~170~D~73~74~25~2029
Tomás Aranda~Tomás Leandro Aranda~ARG~MEI~PE~2007-5-9~172~D~72~82~10~2029
Ayrton Costa~Ayrton Enrique Costa~ARG~ZAG~~1999-7-12~179~E~72~73~32~2028
Lautaro Blanco~Lautaro Emanuel Blanco~ARG~LE~~1999-2-19~176~E~71~71~3~2028
Leandro Lozano~Leandro Nicolás Lozano Fernández~URU~LD~~1998-12-19~169~D~71~72~17~2030
Enner Valencia~{{nowrap|Enner Remberto Valencia Lastra}}~EQU~ATA~PD~1989-11-4~177~D~71~72~30~
Marco Pellegrino~~ARG~ZAG~~2002-7-18~184~E~70~71~26~2029
Milton Giménez~~ARG~ATA~~1996-8-12~184~D~70~71~9~2027
Williams Alarcón~Williams Héctor Alarcón Cepeda~CHI~MC~MEI~2000-11-29~176~D~69~71~15~2028
Malcom Braida~Malcom Nahuel Braida~ARG~LE~~1997-5-17~175~D~69~69~27~2028
Carlos Palacios~Carlos Enrique Palacios Núñez~CHI~MEI~~2000-7-20~180~D~69~69~7~2029
Tomás Belmonte~~ARG~VOL~~1998-5-27~178~D~69~70~8~2028
Alan Velasco~Alan Agustín Velasco~ARG~PE~PD~2002-7-27~167~D~69~69~20~2028
Leandro Brey~Leandro Leonel Brey~ARG~GOL~~2002-9-21~191~D~67~67~12~2029
Ángel Romero~Ángel Rodrigo Romero Villamayor~PAR~PD~~1992-7-4~177~D~66~66~11~
Rodrigo Battaglia~Rodrigo Andrés Battaglia~ARG~VOL~ZAG~1991-7-12~187~D~66~67~6~2027
Dylan Gorosito~Dylan Tomás Gorosito~ARG~LD~~2006-2-3~173~~60~68~24~
Nicolás Figal~Jorge Nicolás Figal~ARG~ZAG~~1994-4-3~180~D~59~60~4~2027
Facundo Herrera~Facundo Ezequiel Herrera~ARG~ZAG~~2006-7-11~183~~57~65~42~
Leonel Flores~Leonel Benjamín Flores~ARG~ATA~~2007-2-6~175~~56~65~19~
Camilo Rey Domenech~~ARG~VOL~~2006-3-10~177~D~55~61~23~2029
Javier García~Javier Hernán García~ARG~GOL~~1987-1-29~180~D~53~53~13~`);
T('RAC', 75, 'Sebastián Romero', `
Adrián Martínez~Adrián Emmanuel Martínez~ARG~ATA~~1992-7-2~180~E~75~75~9~2028
Facundo Cambeses~Facundo Nicolás Cambeses~ARG~GOL~~1997-4-9~185~D~75~76~25~2027
Marco Di Césare~Marco Genaro Di Cesare~ARG~ZAG~~2002-1-30~186~D~73~74~3~2027
Valentín Carboni~~ARG~MEI~~2005-3-5~185~E~73~79~21~2027
Leonel Pérez~Leonel Ulises Pérez~ARG~VOL~~2004-8-9~186~D~72~76~33~2027
Gastón Lodico~Gastón Andrés Lodico~ARG~MC~VOL~1998-5-28~162~D~71~71~20~
Matko Miljević~Matko Mijael Miljevic~EUA~MEI~~2001-5-9~170~D~71~72~10~2029
Matías Zaracho~Federico Matías Javier Zaracho~ARG~MEI~~1998-3-10~174~D~70~71~11~2028
Matías Pérez~Matías Damián Pérez~ARG~ZAG~~1999-3-3~185~D~69~70~2~
Ezequiel Cannavo~~ARG~LD~~2002-6-12~178~D~69~71~4~2027
Duván Vergara~Duván Andrés Vergara Hernández~COL~PE~~1996-9-9~173~D~69~70~7~2028
Juan Barinaga~Juan Ignacio Barinaga~ARG~LD~~2000-10-10~182~D~69~69~14~2027
Alfonso Espino~Luis Alfonso Espino García~URU~LE~~1992-1-5~172~E~69~69~18~
Nazareno Colombo~Nazareno Fernández Colombo~ARG~ZAG~~1999-3-20~182~D~69~70~23~2027
Matías Tagliamonte~Matías Nicolás Tagliamonte~ARG~GOL~~1998-2-19~195~E~68~69~30~
Tomás Conechny~José Tomás Conechny~ARG~PE~MEI~1998-3-30~170~E~68~69~17~2029
Ulises Ortegoza~Diego Ulises Ortegoza~CHI~VOL~~1997-4-19~180~D~67~67~16~2029
Francisco Gómez~~ARG~GOL~~2004-4-6~187~D~66~72~1~2027
Mateo Martínez~~ARG~ZAG~~2001-6-24~~~66~66~38~
Lautaro Díaz~Lautaro Ariel Díaz~ARG~ATA~PD~1998-5-21~181~D~65~66~32~2027
Matías Kranevitter~Claudio Matías Kranevitter~ARG~VOL~~1993-5-21~178~D~65~66~5~2027
Alejandro Tello~~ARG~MC~~2003-4-3~~~63~66~46~
Ignacio Rodríguez~Ignacio Agustín Rodríguez~ARG~PE~~2002-2-22~178~E~63~64~19~2028
Elías Torres~~ARG~ATA~~2001-3-2~186~D~63~63~22~2029
Adrián Fernández~~ARG~MEI~~2001-5-20~183~D~61~62~24~2029
Marcos Rojo~Faustino Marcos Alberto Rojo~ARG~ZAG~~1990-3-20~186~E~59~60~6~
Alan Forneris~~ARG~VOL~~2005-1-28~184~D~58~64~8~2029
Gonzalo Escudero~~ARG~ZAG~~2007-4-1~180~E~42~50~43~2029`);
T('IND', 71, 'Jadson Viera', `
Rodrigo Rey~~ARG~GOL~~1991-3-8~190~D~73~73~33~
Santiago Montiel~Santiago Gabriel Montiel~ARG~PD~PE,LD~2000-11-22~166~E~71~72~7~2028
Matías Abaldo~Matías Ezequiel Abaldo Menyou~URU~PE~PD~2004-4-2~172~D~71~74~19~2029
Santiago Arias~Santiago Arias Naranjo~COL~LD~~1992-1-13~178~D~70~70~4~2027
Santiago Mele~Santiago Andrés Mele Castañero~URU~GOL~~1997-9-6~185~D~70~71~77~2027
Franco Calderón~Franco Ezequiel Calderón~ARG~ZAG~~1998-5-13~187~~69~70~2~2027
Chimy Ávila~Luis Ezequiel Ávila~ARG~ATA~PD~1994-2-6~172~D~68~69~6~
Juan Miguel Arrayago~~ARG~LE~~1997-12-27~~~68~69~35~
Sebastián Valdez~Sebastián Anibal Váldez~ARG~ZAG~~1995-11-6~191~D~68~68~36~2027
Leonardo Godoy~Leonardo Ezequiel Godoy~ARG~LD~~1995-4-28~173~D~67~67~29~2028
Maximiliano Meza~Maximiliano Eduardo Meza~ARG~PD~PE~1992-12-15~181~D~67~68~8~2027
Felipe Tempone~~ARG~PD~~1999-9-22~~~67~67~34~
Luciano Cabral~Luciano Javier Cabral Melgarejo~CHI~MEI~~1995-4-26~170~D~66~66~10~2027
Facundo Zabala~Facundo Gabriel Zabala~ARG~LE~~1999-1-2~172~E~66~66~22~2028
Iván Marcone~Iván José Marcone~ARG~VOL~MC~1990-6-3~183~D~66~67~23~
Lautaro Millán~Giovanni Lautaro Millán~CHI~MEI~~2005-8-16~169~D~66~72~14~2027
Imanol Machuca~Imanol Javier Machuca~ARG~PD~~2000-1-15~170~D~65~66~11~
Iván Morales~Iván Andrés Morales Bravo~CHI~ATA~~1999-7-29~178~D~63~64~9~2027
David Martínez~~ARG~VOL~~2004-6-14~170~~63~66~32~2027
Nahuel Banegas~Nahuel Eugenio Banegas~ARG~LE~~1996-10-6~176~E~63~64~5~2027
Ignacio Malcorra~Víctor Ignacio Malcorra~ARG~MEI~PE~1987-7-24~170~E~63~64~40~
Juan Fedorco~Juan Manuel Fedorco~ARG~ZAG~~2000-11-28~185~D~61~62~13~
Mateo Pérez Curci~~ARG~MEI~~2006-1-24~179~~60~66~16~2028
Josías Palais~~ARG~MEI~~2006-4-11~181~D~60~67~24~
Joaquín Blázquez~~ARG~GOL~~2001-1-28~193~D~54~55~1~2027
Rodrigo Márquez~~ARG~PE~~2002-2-15~177~E~50~51~20~
Jonathan De Irastorza~~ARG~LE~~2005-8-5~174~E~49~54~3~
Joel Medina~~ARG~MC~~2007-7-7~174~D~42~52~37~2027`);
T('SLO', 69, 'Rubén Darío Insúa', `
Alexis Cuello~Alexis Ricardo Cuello~ARG~ATA~PE~2000-2-18~170~D~72~74~9~2027
Gastón Hernández~Gastón Alan Hernández~ARG~ZAG~~1998-1-19~185~D~70~71~23~2027
Nicolás Tripichio~Nicolás Martín Tripichio~ARG~VOL~LD~1996-1-5~175~D~69~69~24~2027
Rodrigo Auzmendi~~ARG~ATA~~2001-1-2~191~D~69~69~29~2027
Ezequiel Herrera~Ezequiel Ernesto Herrera Gómez~ARG~LD~~2003-1-22~180~D~68~69~32~2027
Facundo Farías~Facundo Hernán Farías~ARG~MEI~~2002-8-28~175~D~68~68~38~2027
Ignacio Perruzzi~~ARG~VOL~~2005-3-22~178~D~66~71~5~2027
Matías Reali~~ARG~PD~PE~1997-11-14~165~D~66~67~11~2027
Martín Río~~ARG~MC~~2001-3-14~175~D~66~67~27~2027
Facundo Gulli~~ARG~MEI~~2005-9-25~178~D~66~70~10~2028
Gonzalo Abrego~Gonzalo Damián Abrego Federicci~ARG~MC~VOL~2000-1-7~184~D~65~66~26~2027
Danilo Arboleda~Danilo Arboleda Hurtado~COL~ZAG~~1995-5-16~191~D~64~65~2~
Gustavo Del Prete~Gustavo Javier Del Prete~ARG~ATA~~1996-6-12~175~E~64~64~21~
Mathías De Ritis~Mathías Agustín De Ritis Serrentino~URU~LE~~2003-1-31~180~E~63~63~6~
José Devecchi~José Antonio Devecchi~ARG~GOL~~1995-7-9~187~D~63~63~25~
Alejo Córdoba~~ARG~ZAG~~2004-5-17~187~D~63~69~35~2027
Manuel Insaurralde~Carlos Manuel Insaurralde~ARG~MC~~1999-1-31~176~D~63~64~8~
Nahuel Barrios~Cristian Nahuel Barrios~ARG~PE~~1998-5-7~156~D~62~64~28~
Emiliano Amor~Emiliano Javier Amor~SIR~ZAG~~1995-5-16~190~D~61~62~19~
Facundo Altamirano~~ARG~GOL~~1996-3-21~185~D~61~62~20~
Daniel Herrera~~ARG~ZAG~~2004-2-6~181~D~61~66~36~
Diego Herazo~Diego Fernando Herazo Moreno~COL~ATA~~1996-4-14~180~D~59~59~18~
Ezequiel Cerutti~Ezequiel Osvaldo Cerutti~ARG~PD~PE~1992-1-17~179~D~58~59~7~
Mauricio Cardillo~~ARG~MC~~2003-3-11~180~D~58~60~15~
Teo Rodríguez Pagano~~ARG~LE~~2005-10-12~178~E~56~62~3~2027
Agustín Ladstatter~~ARG~PD~~2005-6-5~174~E~56~62~14~2027
Juan Pablo Álvarez~~ARG~PD~~1996-2-10~178~D~56~57~22~
Nahuel Arias~~ARG~LD~~2005-1-2~177~D~55~58~30~
Guzmán Corujo~Guzmán Corujo Bríccola~URU~ZAG~~1996-8-2~189~D~55~55~16~
Mateo Clemente~~ARG~GOL~~2002-6-12~184~D~43~44~1~2028`);
T('EDL', 72, 'Alexander Medina', `
Tomás Palacios~Tiago Tomás Palacios~ARG~ZAG~~2003-4-28~196~E~73~74~24~2027
Tiago Palacios~Tiago Asahel Palacios~URU~PD~PE,MEI~2001-3-28~165~E~72~73~10~2027
Edwuin Cetré~Edwuin Steven Cetré Angulo~COL~PE~~1998-1-1~174~D~71~71~18~2028
Baltasar Rodríguez~Baltasar Luis Gallego Rodríguez~ARG~MEI~~2003-7-9~173~D~71~74~31~
Brian Aguirre~Brian Nicolás Aguirre~ARG~PE~ATA~2003-1-6~175~D~70~71~28~2027
Joaquín Correa~Carlos Joaquín Correa~ARG~ATA~MEI,PE~1994-8-13~189~D~69~71~32~
Eros Mancuso~Eros Nazareno Mancuso~ARG~LD~~1999-4-17~167~D~69~70~40~2027
Miguel Monsalve~Miguel Ángel Monsalve Gonzáles~COL~MEI~PE~2004-2-27~178~D~69~74~34~2027
Santiago Arzamendia~Santiago Arzamendia Duarte~PAR~LE~~1998-5-5~172~E~68~69~15~2027
Eric Meza~Eric Exequiel Meza~ARG~LD~~1999-4-8~176~D~68~69~20~2027
Ezequiel Piovi~Lucas Ezequiel Piovi~ARG~VOL~~1992-8-20~172~D~68~69~21~2028
Alexis Castro~~ARG~MC~~1994-10-18~183~E~68~68~22~
Jalil Elías~Jalil Juan José Elías~SIR~VOL~~1996-4-25~180~D~68~68~39~
Santiago Núñez~Santiago Misael Núñez~ARG~ZAG~~2000-4-29~186~D~67~68~4~2028
Gastón Benedetti~Gastón Benedetti Taffarel~ARG~LE~ZAG~2001-3-21~174~E~67~68~13~2027
Gabriel Neves~Gabriel Neves Perdomo~URU~VOL~~1997-8-11~171~D~65~66~8~2027
Joaquín Tobio Burgos~~ARG~PE~ATA~2004-12-14~177~E~65~69~17~
Fabricio Pérez~Fabricio Alexis Pérez Escudero~ARG~PD~~2005-12-7~180~D~65~71~29~2027
Guido Carrillo~Guido Marcelo Carrillo~ARG~ATA~~1991-5-25~188~D~63~64~9~
Leandro González Pírez~Leandro Martín González Pírez~ARG~ZAG~~1992-2-26~185~D~63~64~14~2027
Bautista Kociubinski~~ARG~MC~VOL~2001-4-26~181~D~63~63~52~
Adolfo Gaich~Adolfo Julián Gaich~ARG~ATA~PE~1999-2-26~190~D~63~64~19~2028
Joaquín Pereyra~~ARG~LE~~2005-6-16~180~E~63~71~36~2027
Rodrigo Borzone~~ARG~GOL~~2004-10-21~191~D~62~66~12~
Lucas Alario~Lucas Nicolás Alario~ARG~ATA~PD~1992-10-8~184~D~61~62~27~
Fabricio Iacovich~~ARG~GOL~~2002-1-29~197~E~60~61~1~2027
José Sosa~José Ernesto Sosa~ARG~MEI~~1985-6-19~181~D~54~56~7~
Valente Pierani~~ARG~ZAG~~2006-2-22~188~D~51~59~35~2027
Ramiro Funes Mori~José Ramiro Funes Mori~ARG~ZAG~LE,VOL~1991-3-5~186~E~49~49~26~`);
T('VEL', 73, 'Guillermo Barros Schelotto', `
Diego Valdés~Diego Alfonso Valdés Contreras~CHI~MEI~~1994-1-30~178~D~73~73~10~2027
Ronaldo Martínez~Ronaldo Iván Martínez Rolón~PAR~ATA~~1996-4-25~178~D~73~73~77~
Tomás Marchiori~Tomás Ignacio Marchiori Carreño~ARG~GOL~~1995-6-20~186~D~72~73~1~2028
Claudio Baeza~Claudio Andrés Baeza Baeza~CHI~VOL~MC~1993-12-23~172~D~71~71~5~2027
Emanuel Mammana~Emanuel Hernán Mammana~ARG~ZAG~~1996-2-10~183~D~70~71~2~2028
Facundo Sanguinetti~~ARG~GOL~~2001-3-1~185~D~70~70~25~2027
Joaquín García~Roberto Joaquin Garcia~ARG~LD~ZAG~2001-8-21~181~D~69~70~4~2027
Juan Cruz Policella~~ARG~PE~~1997-12-6~~~69~70~37~
Elías Gómez~Elías José Gómez~ARG~LE~~1994-6-9~175~E~68~68~3~2028
Lucas Robertone~Lucas Gastón Robertone~ARG~MC~~1997-3-18~169~D~68~68~8~2027
Lisandro Magallán~~ARG~ZAG~~1993-9-27~185~D~68~69~16~2027
Simón Prima~~ARG~PE~~1998-11-16~~~68~69~28~
Thiago Aguirre~~ARG~PD~~2000-8-24~~~67~68~39~
Manuel Lanzini~~ARG~MEI~~1993-2-15~167~D~67~69~22~
Luca Feler~~ARG~MC~~2000-8-13~~~66~67~48~
Matías Pellegrini~~ARG~PD~PE~2000-3-11~176~D~66~66~11~
Rodrigo Aliendro~Rodrigo Germán Aliendro~ARG~MC~MEI~1991-2-16~173~D~64~65~29~2027
Jano Gordon~Jano Ieremía Gordon~ARG~LD~~2004-6-16~182~D~62~66~21~2028
Franco Villalba~~ARG~GOL~~2005-1-14~~~60~65~33~
Dilan Godoy~~ARG~PE~~2006-2-5~175~D~58~65~15~2028
Simón Escobar~Simón Valentín Escobar~ARG~ZAG~~2009-7-17~185~~56~69~18~
Leo Cristaldo~~PAR~ZAG~~2009-1-12~186~E~54~65~19~2027
Thiago Silvero~~ARG~ZAG~~2006-4-18~188~D~53~61~32~2028
Álex Verón~~ARG~PD~~2008-10-24~175~E~49~60~17~2027
Matías Arias~~ARG~MEI~~2007-5-8~168~E~42~50~35~2028`);
T('LAN', 72, 'Mauricio Pellegrino', `
Nahuel Losada~Nahuel Hernán Losada~ARG~GOL~~1993-4-17~188~D~77~77~26~2028
Marcelino Moreno~Damián Marcelino Moreno~ARG~MEI~~1995-6-25~168~D~74~75~10~
Eduardo Salvio~Eduardo Antonio Salvio~ARG~PD~PE~1990-7-13~172~D~70~71~11~2027
Franco Petroli~~ARG~GOL~~1998-6-11~188~E~69~70~1~2029
Sasha Marcich~Sasha Julián Marcich~ARG~LE~~1998-5-29~175~E~69~70~6~2028
José Canale~José María Canale Domínguez~PAR~ZAG~~1996-7-20~187~E~69~69~13~
Agustín Medina~Diego Agustín Medina~ARG~VOL~~2006-10-24~175~D~69~76~17~2028
Agustín Cardozo~Agustín Ezequiel Cardozo~ARG~VOL~~1997-5-30~175~D~69~69~30~2027
Facundo Sánchez~~ARG~LD~~1990-3-7~175~D~67~67~27~
Allan Wlk~Allan Steven Wlk Duré~PAR~PD~~2003-3-1~188~~67~71~20~
Carlos Izquierdoz~Carlos Roberto Izquierdoz~ARG~ZAG~~1988-11-3~185~D~66~67~24~2027
Tomás Guidara~Tomás Ezequiel Guidara~ARG~LD~~1996-3-13~173~D~66~66~33~2028
Felipe Peña Biafore~~ARG~VOL~~2001-4-5~180~D~66~66~5~2028
Alexis González~~ARG~ZAG~~2003-4-15~~~65~67~22~
Ronaldo Dejesús~Ronaldo Nawel Dejesús López~PAR~ZAG~~2001-4-21~192~D~65~65~35~2027
Matías Sepúlveda~Matías Ignacio Sepúlveda Méndez~CHI~PE~~1999-3-12~179~E~64~65~16~2029
Yoshan Valois~Yoshan Stiven Valois Murillo~COL~ATA~PD~2004-10-4~187~D~64~67~19~2029
Gonzalo Pérez~Gonzalo Germán Pérez Corbalán~URU~ZAG~~2001-1-4~185~D~64~65~4~2028
Jeremías Chavero~~ARG~ATA~~2006-5-30~173~D~62~71~18~2027
Raúl Loaiza~Raúl Alberto Loaiza Morelos~COL~VOL~~1994-6-8~180~D~62~62~15~
Benjamín Acosta~~ARG~PD~~2006-2-8~163~D~62~71~38~
Franco Watson~Franco Nahuel Watson~ARG~MEI~~2002-7-25~165~D~60~61~8~2027
Thiago Laplace~~ARG~MC~~2006-4-3~178~~58~64~39~
Nicolás Morgantini~Nicolás Jorge Morgantini~ARG~LD~~1994-9-11~175~D~58~58~3~2027
Lucas Besozzi~Lucas Agustín Besozzi~ARG~PE~~2003-1-22~176~D~57~57~77~2028
Octavio Ontivero~~ARG~LE~~2006-1-10~174~E~50~56~28~2027
Luciano Romero~~ARG~ZAG~~2006-1-3~186~E~48~54~2~2027`);
T('TAL', 72, 'Omar De Felippe', `
Matías Galarza~Matías Alejandro Galarza~ARG~VOL~~2002-3-4~186~D~73~73~5~2028
Franco Cristaldo~Franco Sebastián Cristaldo~ARG~MEI~~1996-8-15~170~D~72~73~19~
Ezequiel Unsain~Luis Ezequiel Unsain~ARG~GOL~~1995-3-9~188~D~72~74~32~
Santiago Fernández~Santiago Abel Fernández~ARG~ZAG~~2005-3-3~181~D~70~75~44~2028
Gonzalo Nuccio~~ARG~LE~~1997-12-21~~~68~69~35~
Rick~Rick Jhonatan Lima Morais~BRA~PE~ATA~1999-9-2~170~D~68~68~37~2028
Diego Valoyes~Diego Luis Valoyes Ruíz~COL~PD~~1996-9-22~182~D~67~67~7~2027
Agustín Álvarez~Agustín Álvarez Martínez~URU~ATA~~2001-5-19~177~D~67~68~17~2027
Thiago Baroni~~ARG~LE~~1998-10-2~~~67~68~25~
Lautaro Ortiz~~ARG~MEI~~1998-10-27~~~67~68~39~
Román Riquelme~~ARG~ZAG~~2002-5-18~186~D~66~67~6~
Federico Fattori~Federico Fattori Mouzo~ARG~VOL~MC~1992-7-22~178~D~66~67~8~
Alexandro Maidana~Alexandro Maidana Mendieta~PAR~LE~~2005-7-26~178~E~66~73~3~2029
Matías Catalán~Matías Ezequiel Catalán Echevarria~CHI~ZAG~LD~1992-8-19~180~D~65~65~4~
Juan Sforza~Juan Sebastián Sforza~ARG~VOL~~2002-2-14~179~E~65~66~15~2027
Augusto Schott~~ARG~LD~~2000-1-17~175~D~64~64~20~
Bruno Trey~~ARG~VOL~~2003-3-9~~~64~67~31~
Gabriel Báez~Gabriel Alejandro Báez Corradi~ARG~LE~~1995-7-21~178~E~63~63~23~2027
Mateo Cáceres~~ARG~MC~~2002-9-25~170~D~61~61~26~2028
Valentín Dávila~~ARG~ATA~~2007-1-19~185~D~61~70~49~2028
Giovanni Baroni~Giovanni Emir Baroni~ARG~MEI~~2009-1-21~186~E~61~76~10~2028
Valentín Depietri~~ARG~PE~~2000-10-31~178~D~59~60~11~
Santino Barbi~~ARG~GOL~~2005-6-14~191~D~53~58~1~2027
Tomás Olmos~~ARG~LD~~2005-1-22~170~D~50~56~41~2027
Matías Gómez~~ARG~MC~~2005-11-23~170~D~46~51~21~2027
Ignacio Alastra~~ARG~PD~~2007-10-29~175~~42~51~24~2027
Jeremías Gallard~~ARG~MEI~~2004-4-10~174~D~41~44~46~
Emiliano Chiavassa~~ARG~PD~~2006-1-2~169~E~40~44~36~2028
Timoteo Chamorro~~ARG~LD~~2006-2-8~172~D~39~45~2~2028`);
T('ROS', 74, 'Jorge Almirón', `
Ángel Di María~Ángel Fabián Di María~ARG~PD~PE,MEI~1988-2-14~178~E~75~76~11~2027
Franco Ibarra~Franco Gabriel Ibarra~ARG~VOL~~2001-4-28~175~D~73~74~5~2027
Jáminton Campaz~Jaminton Leandro Campaz~COL~PE~MEI~2000-5-24~165~E~73~74~8~
Conan Ledesma~Jeremías Conan Ledesma~ARG~GOL~~1993-2-13~186~D~73~73~23~
Vicente Pizarro~Vicente Tomás Pizarro Durcudoy~CHI~VOL~~2002-11-5~172~E~72~72~20~2029
Tomás Badaloni~Tomás Oscar Badaloni~ARG~ATA~~2000-5-2~187~E~71~72~16~
Sebastián Zaracho~~PAR~ZAG~~1999-1-20~187~E~70~71~2~
Gastón Ávila~Gastón Luciano Ávila~ARG~ZAG~LE~2001-9-30~182~E~70~70~13~2027
Enzo Copetti~Enzo Nahuel Copetti~ARG~ATA~PE,PD~1996-1-16~180~D~70~71~22~2027
Julián Fernández~~ARG~PD~PE~2004-1-30~183~E~70~74~18~2027
Emanuel Coronel~~ARG~LD~~1997-2-1~173~D~69~70~32~
Alexis Soto~Alexis Nahuel Soto~ARG~LE~~1993-10-20~187~E~69~70~33~2027
Ignacio Ovando~~ARG~ZAG~~2007-6-29~182~D~69~79~46~2027
Agustín Sández~Gonzalo Agustín Sández~PAR~LE~~2001-1-16~184~E~68~69~3~2027
Alan Rodríguez~Alan Jesús Rodríguez Guaglianoni~URU~MC~VOL~2000-1-25~171~D~68~68~88~2027
Federico Navarro~Federico Darío Navarro~ARG~VOL~~2000-3-9~172~D~67~67~31~2027
Facundo Mallo~Facundo Mallo Blanco~URU~ZAG~~1995-1-16~188~D~66~66~15~
Pol Fernández~Guillermo Matías Fernández~ARG~MC~~1991-10-11~176~D~64~65~28~
Franco Cervi~Franco Emanuel Cervi~ARG~PE~LE~1994-5-26~165~E~64~65~10~
Juan Giménez~~ARG~ZAG~~2006-4-27~187~D~64~72~24~2027
Axel Werner~Axel Wilfredo Werner~ARG~GOL~~1996-2-28~192~D~62~63~1~2027
Damián Fernández~~ARG~GOL~~2004-4-28~188~D~62~65~38~
Gaspar Duarte~~ARG~PD~~2003-1-6~175~D~62~64~27~2027
Ulises Ciccioli~Ulises Albano Ciccioli~ARG~LD~ZAG~2003-7-2~173~D~60~63~4~
Juan Cruz Komar~~ARG~ZAG~~1996-8-13~189~D~60~61~6~
Giovanni Cantizano~~ARG~PE~~2007-3-21~168~D~59~68~26~2027
Fabricio Oviedo~~ARG~ATA~~2004-2-19~175~D~53~57~39~
Santiago Segovia~~ARG~MEI~~2007-3-26~170~D~50~61~19~
Marco Ruben~Marco Gastón Ruben Rodríguez~ARG~ATA~~1986-10-26~179~D~50~51~9~
Luca Raffin~~ARG~ZAG~~2006-1-13~186~D~49~55~47~2027`);
T('NOB', 68, 'Frank Darío Kudelka', `
Santiago Solari~Santiago Germán Solari Ferreyra~ARG~PD~PE~1998-1-19~178~D~70~71~32~2027
Lautaro Giannetti~Lautaro Daniel Giannetti~ARG~ZAG~~1993-11-13~184~D~69~70~17~2028
Walter Mazzantti~Walter Uriel Mazzantti~ARG~PD~~1996-9-5~174~D~69~70~7~2027
Matías Cóccaro~Matías Fernando Cóccaro Ferreira~URU~ATA~PD~1997-11-15~178~D~68~68~9~
Josué Reinatti~~ARG~GOL~~2003-6-2~188~D~66~66~30~2027
Juan Ignacio Ramírez~Juan Ignacio Ramírez Polero~URU~ATA~PD~1997-2-1~179~D~66~67~99~2027
Mateo García~Mateo Ezequiel García~ARG~PD~PE~1996-9-10~172~E~66~66~18~
Gabriel Arias~Gabriel Arias Arroyo~CHI~GOL~~1987-9-13~188~D~65~66~21~
Oscar Salomón~Oscar Camilo Salomón~ARG~ZAG~~1999-3-22~181~D~65~66~22~2028
Rodrigo Herrera~Rodrigo Ezequiel Herrera~ARG~VOL~~2000-8-2~181~D~65~67~26~2028
Ian Glavinovich~~ARG~ZAG~~2001-10-27~183~D~64~65~2~
Franco Escobar~Franco Nicolás Escobar~ARG~LD~~1995-2-21~170~D~64~65~24~2027
Blas Benedetto~~ARG~MEI~~1998-11-10~~~64~65~35~
Luca Regiardo~~ARG~VOL~~2006-10-23~175~D~63~71~5~2029
Martín Ortega~Martín Yamir Ortega~ARG~LD~~1999-8-20~183~D~63~64~6~
Lucas Carrizo~Lucas Eduardo Carrizo~ARG~ZAG~~1997-6-20~180~~63~63~16~
Valentino Acuña~Valentino Andrés Acuña~ARG~VOL~MC~2006-1-27~177~E~63~70~10~2027
Walter Núñez~~ARG~PE~~2003-2-13~177~D~62~65~33~2027
Jerónimo Gómez Mattar~~ARG~MEI~MC~2008-8-7~177~D~62~74~19~2027
Facundo Guch~~ARG~MEI~~2007-1-20~169~E~62~71~20~2029
Jerónimo Russo~~ARG~LE~~2005-5-30~173~E~61~67~28~2029
Alan Soñora~~EUA~VOL~~1998-8-3~171~~61~61~15~
Bruno Cabrera~Bruno Leonel Cabrera~ARG~ZAG~~1997-4-28~184~D~61~62~25~2028
Alejo Montero~Alejo Gastón Montero~ARG~LD~~1998-5-5~178~D~60~61~4~2027
Thomas Ríos~~ARG~PE~~2006-1-1~~E~60~68~39~
Nicolás Goitea~~ARG~ZAG~~1997-6-11~185~D~57~57~23~2027
Francisco Sciarini~~ARG~GOL~~2005-2-3~~~56~61~31~
David Sotelo~~ARG~MC~~2003-7-30~173~D~54~56~8~2027
Lucas Gómez~~ARG~MC~~2004-6-17~178~D~51~56~27~2027
Martín Luciano~Martín Abel Luciano~ARG~LE~~2003-8-12~177~E~50~52~3~2027`);
T('HUR', 68, 'Matías Biscay', `
Óscar Cortés~Óscar Manuel Cortés Cortés~COL~PE~PD~2003-12-3~177~D~68~69~7~2027
Jordy Caicedo~Jordy Josué Caicedo Medina~EQU~ATA~~1997-11-18~185~D~68~69~9~
César Ibáñez~César Roman Ibáñez~ARG~LE~~1999-6-17~179~E~68~68~25~2028
Hernán Galíndez~Hernán Ismael Galíndez~EQU~GOL~~1987-3-30~189~D~67~68~1~2027
Lucas Blondel~~SUI~LD~~1996-9-14~178~D~67~68~2~2027
Óscar Romero~Óscar David Romero Villamayor~PAR~MEI~~1992-7-4~176~E~67~69~10~
Ignacio Pussetto~~ARG~ATA~PE,PD~1995-12-21~180~D~67~68~23~2027
Facundo Waller~Facundo Federico Waller Martiarena~URU~PE~PD~1997-4-9~173~E~67~67~15~2028
Bruno Barticciotto~Bruno Barticciotto Di Bartolo~CHI~ATA~~2001-5-7~178~D~67~67~33~2027
Leonardo Gil~Leonardo Roque Albano Gil Chiguay~CHI~MC~~1991-5-31~176~E~65~66~8~
Juan Bisanz~Juan Francisco Bisanz~ARG~PD~PE~2001-8-28~180~D~65~67~17~2028
Federico Vera~Federico Gabriel Vera~ARG~LD~~1998-3-24~178~D~63~64~4~2027
Rodrigo Fernández Cedrés~~URU~VOL~~1996-1-3~172~D~63~63~5~2027
Tomás Uribe~~ARG~PD~~1999-9-21~~~63~63~49~
Lucas Carrizo~Lucas Eduardo Carrizo~ARG~ZAG~~1997-6-20~180~E~62~63~3~2028
Hugo Nervo~Hugo Martín Nervo~ARG~ZAG~~1991-1-6~183~D~62~62~21~
Nazareno Durán~~ARG~GOL~~2004-5-10~189~D~62~68~27~2027
Emmanuel Ojeda~Pedro Emmanuel Ojeda~ARG~VOL~~1997-11-5~180~D~61~61~20~2028
Fabio Pereyra~Fabio Jesús Pereyra~ARG~ZAG~~1990-1-31~186~D~60~61~6~
Sebastián Meza~Sebastián Tomás Meza~ARG~GOL~~2000-3-14~185~D~60~61~32~2027
Thaiel Peralta~Thaiel Ezequiel Peralta Ortiz~ARG~MEI~PD~2008-9-21~172~E~58~68~11~2028
Facundo Kalinger~~ARG~PD~~2005-1-30~176~E~55~60~52~2028
Ignacio Campo~~ARG~LD~~2005-3-30~180~D~54~60~34~2028
Leandro Lescano~~ARG~LE~~2003-3-3~172~E~53~55~19~2028
Daniel Zabala~~ARG~ZAG~~2003-1-17~181~D~50~52~22~2027
Máximo Palazzo~~ARG~ZAG~~2005-6-6~186~E~49~53~35~2028
Lautaro Mora~~ARG~VOL~~2005-2-25~180~D~40~44~41~2028`);
T('ARJ', 70, 'Nicolás Diez', `
Hernán López Muñoz~~ARG~MEI~~2000-9-7~168~E~72~72~8~
Francisco Álvarez~~ARG~ZAG~~2000-2-26~180~D~72~72~16~2029
Brayan Cortés~Brayan Josué Cortés Fernández~CHI~GOL~~1995-3-11~185~D~72~72~25~2027
Tomás Molina~Tomás Martín Molina~ARG~ATA~~1995-4-12~183~D~71~71~27~2029
Facundo Gutiérrez~Kevin Facundo Gutiérrez~ARG~VOL~~1997-6-3~175~D~70~70~15~
Alan Alcaraz~~ARG~PE~~1998-11-18~~~67~68~35~
Nicolás Oroz~Nicolás Adrián Oroz~ARG~MEI~~1994-4-1~173~E~67~68~11~2027
Franco Vázquez~~ARG~ZAG~~2002-5-28~~~66~66~6~
Matías Giménez~Matías Daniel Giménez Rojas~ARG~ATA~~1999-3-6~185~E~66~67~19~2029
Joaquín Gho~~ARG~PD~~2003-5-14~176~D~66~67~28~2029
Santiago Silveira~~ARG~LE~~1997-12-8~~~66~66~41~
Agustín Mangiaut~~ARG~GOL~~2004-5-24~185~D~65~70~1~2028
Mateo Mendoza~~ARG~ZAG~~2004-11-21~181~D~64~70~23~2027
Gastón Verón~Gastón Nicolás Verón~ARG~ATA~PD~2001-4-23~184~D~63~64~9~2028
Alan Núñez~~PAR~LD~~2004-10-1~176~D~62~64~30~2027
Emiliano Viveros~~ARG~PE~~2002-9-30~178~D~62~62~29~2029
Érik Godoy~Érik Fernando Godoy~ARG~ZAG~~1993-8-16~185~D~61~62~4~2027
Sebastián Prieto~Sebastián Nahuel Prieto~ARG~LE~~1993-4-9~180~E~61~62~20~2027
Santino Gianini~~ARG~ZAG~~2004-3-22~~~61~65~13~
Claudio Bravo~Claudio Nicolás Bravo~ARG~LE~~1997-3-13~170~E~61~61~26~2029
Facundo Carrizo~~ARG~MEI~~2007-5-31~~~60~70~5~
Diego Porcel~~ARG~ATA~~2005-1-21~177~D~60~64~7~2028
Gabriel Florentín~César Gabriel Florentín~ARG~MEI~~1999-3-13~173~D~59~60~10~2029
Facundo Jainikoski~~ARG~ATA~~2008-3-15~178~~59~69~48~2027
Gastón Bouhier~~ARG~ATA~~2008-11-6~178~E~58~71~36~2027
Gino Infantino~~ARG~MC~MEI~2003-5-19~178~E~57~59~32~2027
Franco Paredes~Franco Ezequiel Paredes~ARG~ZAG~~1999-3-18~176~D~57~57~17~2027
Gonzalo Siri~~ARG~GOL~~2003-2-1~183~D~56~56~12~2030
Federico Mancuello~Federico Andrés Mancuello~ARG~MC~~1989-3-26~175~E~54~55~18~
Kevin Coronel~~ARG~LD~~2004-8-11~168~D~53~56~14~2027`);
T('BEL', 70, 'Ricardo Zielinski', `
Lucas Zelarayán~Lucas Manuel Zelarayán~ARM~MEI~~1992-6-20~172~D~75~75~10~2027
Thiago Cardozo~Thiago Gastón Cardozo Brugman~URU~GOL~~1996-7-31~182~D~74~75~25~2027
Nicolás Fernández~Nicolás Emanuel Fernández~ARG~ATA~PD~1996-2-8~165~D~71~72~22~2027
Lucas Passerini~Lucas Giuliano Passerini~ARG~ATA~PE~1994-7-16~189~D~69~70~9~2028
Adrián Sánchez~Adrián Guillermo Sánchez~ARG~MC~VOL~1999-5-14~177~D~69~70~21~2029
Santiago Longo~Santiago Andrés Longo~ARG~VOL~~1998-4-12~177~D~68~70~5~2027
Emiliano Rigoni~Emiliano Ariel Rigoni~ARG~PD~~1993-2-4~181~D~68~69~24~2027
Franco Vázquez~Franco Damián Vázquez~ARG~MEI~~1989-2-22~187~E~68~69~20~2027
Leonardo Morales~Sandro Leonardo Morales~ARG~ZAG~LD~1991-4-11~180~D~67~68~14~2027
Federico Ricca~Federico Ricca Rostagnol~URU~ZAG~LE~1994-12-1~179~E~66~67~16~
Alcides Benítez~Alcides Javier Benítez Cabrera~PAR~LD~~2002-6-28~168~D~66~67~26~2029
Juan Velázquez~~ARG~LE~~2004-11-19~177~E~65~70~53~2028
Alexis Maldonado~Luis Alexis Maldonado~ARG~ZAG~~1997-9-2~188~D~64~65~2~2027
Lisandro López~Lisandro Ezequiel López~ARG~ZAG~~1989-9-1~188~D~64~65~17~2027
Matías Daniele~~ARG~GOL~~2004-1-2~195~D~62~65~28~2027
Agustín Melano~~ARG~PD~~2004-8-26~~~61~66~29~
Adrián Spörle~Adrián Marcelo Spörle~ARG~LE~PE~1995-7-13~186~E~59~60~3~
Manuel Vicentini~Manuel Matías Vicentini~ARG~GOL~~1990-8-29~180~D~59~60~23~
Ramiro Hernandes~~ARG~MEI~~2004-11-19~172~D~55~59~51~2028
Lautaro Gutiérrez~~ARG~ATA~~2006-2-5~185~D~52~58~37~
Agustín Falcón~~ARG~LD~~2005-1-21~179~~48~52~45~2027
Álvaro Ocampo~~ARG~ZAG~~2004-7-12~184~E~47~50~13~
Gonzalo Zelarayán~~ARG~MEI~~2004-4-28~179~E~41~45~30~2027`);
T('DYJ', 68, 'Julio Vaccari', `
Matías Borgogno~Matías Nahuel Borgogno~ARG~GOL~~1998-8-21~187~D~71~72~1~2027
Aarón Molinas~Aarón Nicolás Molinas~ARG~MEI~~2000-8-2~175~D~70~70~10~2027
César Pérez~César Ignacio Pérez Maldonado~CHI~MC~~2002-11-29~176~D~69~70~8~2028
Juan Gutiérrez~Juan Manuel Gutiérrez Freire~URU~ATA~PE~2002-2-4~177~D~67~68~24~2030
Domingo Blanco~Domingo Felipe Blanco~ARG~PD~~1995-4-22~167~D~66~67~27~2027
Ezequiel Burdín~~URU~ZAG~~2002-6-12~~~64~65~6~
Tiziano Perrotta~~ARG~ATA~~2006-11-25~180~E~64~71~11~2027
Leandro Fernández~Leandro Miguel Fernández~ARG~PE~~1991-3-12~178~D~63~65~9~2027
Ayrton Portillo~~ARG~LD~~2000-8-18~182~D~63~63~16~2027
Valentín Loza~~ARG~ZAG~~2002-5-23~~~63~63~28~
Julián López~Julián Alejo López~ARG~VOL~~2000-1-8~182~D~62~62~5~
David Martínez~Héctor David Martínez Corral~PAR~ZAG~~1998-1-21~185~E~62~63~21~2027
Damián Fernández~Damián Ariel Fernández~ARG~ZAG~~2002-1-2~180~~62~63~29~
David Barbona~David Matías Barbona~ARG~PD~~1995-2-22~179~D~61~61~19~
Facundo Altamira~~ARG~PD~~2001-8-3~183~D~61~63~25~2027
Lautaro Amadé~~ARG~GOL~~1999-12-21~193~D~59~59~36~
Fernando Román~Fernando Aurelio Román Villalba~PAR~LE~~1998-11-20~180~E~58~59~3~2027
Lucas Souto~Lucas Alessandro Souto~ARG~LD~~1998-10-11~180~D~58~59~33~
Agustín Hausch~~ARG~PD~~2003-5-21~177~D~58~59~17~2028
Máximo Rodríguez~~ARG~ZAG~~2005-1-4~~~57~61~40~
Demián Domínguez~~ARG~LE~~2006-1-14~179~~56~62~30~2027
Samuel Lucero~~ARG~ZAG~~2005-7-29~184~E~53~59~2~2027
Mateo Aguiar~~ARG~MEI~~2007-3-18~168~~50~59~23~2028
Jeremías Lucco~~ARG~MEI~~2005-12-10~172~D~50~55~26~
Nazareno Roselli~~ARG~ZAG~~2006-8-9~184~D~49~55~32~2028
Maximiliano Porcel~~ARG~MEI~~2006-1-2~178~E~46~50~22~2027`);
T('TIG', 69, 'Diego Dabove', `
Felipe Zenobio~Felipe Tomás Zenobio~ARG~GOL~~2000-5-22~183~D~72~72~12~2029
Ignacio Russo~Ignacio Russo Cordero~ARG~ATA~~2000-12-13~175~D~71~72~29~2028
Jabes Saralegui~Jabes Esteban Saralegui~ARG~MC~VOL~2003-4-12~181~E~69~70~10~2027
Bruno Leyes~Bruno Javier Leyes Sosa~ARG~VOL~MC~2001-10-30~173~E~68~69~5~2027
Alan Barrionuevo~Alan Enzo David Barrionuevo~ARG~ZAG~~1997-1-2~188~D~68~68~20~2027
Santiago González~Santiago Iván González~ARG~MC~VOL~2003-5-3~182~D~68~69~27~
Mauro Méndez~Mauro Andrés Méndez Acosta~URU~ATA~~1999-1-17~179~D~68~69~33~
Ian Subiabre~Ian Martín Subiabre~ARG~PD~ATA~2007-1-1~171~E~67~73~25~
Tiago Serrago~~ARG~MEI~~2004-2-5~175~D~65~70~11~2027
Santiago López~Santiago López Grobin~ARG~PE~~2006-2-9~170~D~64~72~22~
Gonzalo Requena~~ARG~ZAG~~2003-3-4~185~D~64~66~23~2027
Nicolás Dubersarsky~~ARG~MC~~2004-12-21~188~D~64~68~16~2027
Gonzalo Martínez~Gonzalo Nicolás Martínez~ARG~MEI~~1993-6-13~170~E~64~64~28~
Federico Álvarez~Federico Hernán Álvarez~ARG~LE~~1994-8-7~183~E~63~63~24~2027
Lautaro Morales~Lautaro Alberto Morales~ARG~GOL~~1999-12-16~187~D~63~64~26~2027
Joaquín Laso~Joaquín Marcelo Laso~ARG~ZAG~~1990-7-4~185~D~62~62~2~
Martín Garay~Héctor Martín Garay~ARG~LD~PD~1999-6-12~167~D~62~63~8~
Luciano Minniti~~ARG~LD~~2005-9-23~~~61~69~40~2028
Ramón Arias~Ramón Ginés Arias Quinteros~URU~ZAG~~1992-7-27~180~D~60~60~42~
Guillermo Soto~Guillermo Tomás Soto Arredondo~CHI~LD~~1994-1-19~175~D~60~60~17~2027
Valentín Moreno~~ARG~LD~~2003-2-19~173~D~59~60~4~2028
Alfio Oviedo~Alfio Ovidio Oviedo Álvarez~PAR~ATA~~1995-12-18~181~D~59~59~19~
Sebastián Medina~Sebastián Luciano Emanuel Medina~ARG~PE~MEI~2000-3-15~176~E~57~57~21~
Simón Rivero~~ARG~MC~~2003-4-16~172~E~56~58~7~2027
Juan Villalba~~ARG~LE~~2006-3-15~173~E~53~61~32~2027
Manuel Fernández~~ARG~PD~~2004-10-8~183~D~45~48~18~2027
Ángelo Marchese~~ARG~LE~~2004-8-2~173~E~41~43~15~
Tomás Fernández~~ARG~ZAG~~2004-1-7~181~D~41~45~38~`);
T('UNI', 69, 'Leonardo Madelón', `
Mateo Del Blanco~~ARG~LE~~2003-10-31~170~E~72~75~11~2028
Matías Mansilla~Matías Lisandro Mansilla~ARG~GOL~~1996-1-15~192~D~72~72~21~2027
Mauro Pittón~Mauro Rodolfo Pittón~ARG~VOL~~1994-8-8~181~D~72~73~30~
Julián Palacios~~ARG~MEI~MC~1999-2-4~172~D~68~69~20~
Lautaro Vargas~Lautaro Valentín Vargas~ARG~LD~~2005-2-1~173~D~68~73~35~2028
Maizon Rodríguez~~URU~ZAG~~2003-5-22~185~D~67~69~2~2028
Tomás González~~ARG~PE~~1997-11-2~~~67~68~10~
Marcelo Estigarribia~~ARG~ATA~~1995-4-10~184~D~66~66~19~2027
Valentín Fascendini~~ARG~ZAG~~2003-3-13~184~E~65~65~13~
Juan Pablo Ludueña~~ARG~ZAG~~2003-2-11~185~D~65~67~26~
Franco Fragapane~Franco Rodrigo Fragapane~ARG~PE~~1993-2-6~170~D~63~65~7~
Brahian Cuello~~ARG~PD~~1997-9-30~170~D~61~63~22~
Cristian Tarragona~~ARG~ATA~PE~1991-4-9~176~D~61~62~25~
Bruno Pittón~Bruno Alejandro Pittón~ARG~LE~~1993-2-1~179~E~60~60~12~
Nicolás Paz~~ARG~ZAG~~2002-10-16~180~D~58~59~32~
Augusto Solari~Augusto Jorge Mateo Solari~ARG~PD~~1992-1-3~180~D~58~58~23~
Lucas Menossi~Lucas Ariel Menossi~ARG~MC~VOL~1992-7-11~165~D~57~58~5~
Agustín Colazo~~ARG~ATA~~2000-11-15~186~D~57~58~9~2028
Emiliano Álvarez~~URU~LD~~2001-2-6~175~D~56~57~4~
Enzo Roldán~Enzo Martín Roldán~ARG~MC~MEI~2000-12-8~176~D~54~55~27~
Claudio Corvalán~Gaston Claudio Corvalán~ARG~LE~~1989-3-23~179~E~54~56~3~
Nicolás Palavecino~~ARG~MEI~~2003-3-29~186~D~52~54~8~2027
Diego Díaz~~ARG~ATA~~2002-1-10~176~D~52~53~29~2028
Federico Gomes Gerth~~ARG~GOL~~2004-3-5~194~D~50~52~28~
Misael Aguirre~~ARG~PD~~2007-10-29~172~D~50~59~31~2028
Lucas Meuli~~ARG~GOL~~2001-6-30~185~E~43~43~40~
Emilio Giaccone~~ARG~MC~~2005-1-14~189~D~40~45~43~
Santiago Grella~~ARG~MEI~~2005-3-16~170~D~40~46~46~2028`);
T('PLA', 70, '', `
Nicolás López~Nicolás Federico López Alonso~URU~ATA~~1993-10-1~178~E~74~76~11~
Juan Pablo Cozzani~~ARG~GOL~~1998-10-9~184~D~72~72~30~
Guido Mainero~~ARG~PD~PE~1995-3-23~177~D~70~71~7~2027
Ignacio Vázquez~~ARG~ZAG~~1997-6-15~188~D~69~70~13~2028
Tomás Silva~Tomás Ariel Silva~ARG~LE~~2003-3-8~175~E~67~68~3~2028
Maximiliano Amarfil~~ARG~VOL~~2001-11-3~174~D~67~67~15~2027
Leonardo Heredia~Leonardo Matías Heredia~ARG~MEI~~1996-1-11~185~D~66~66~23~2027
Juan Ignacio Saborido~~ARG~LD~ZAG~1998-4-25~178~D~66~67~25~2027
Franco Zapiola~Franco Zapiola Yamartino~ARG~MEI~MC~2001-2-19~173~E~65~66~10~2027
Iván Gómez~~ARG~VOL~MC~1997-2-28~180~D~64~64~5~2027
Eugenio Raggio~~ARG~ZAG~~2001-8-31~180~D~64~64~6~
Gastón Togni~Gastón Alberto Togni~ARG~PE~~1997-9-20~180~E~64~65~16~2027
Brian Bustos~~ARG~GOL~~1996-8-22~185~D~63~63~1~
Víctor Cuesta~Víctor Leandro Cuesta~ARG~ZAG~~1988-11-19~187~E~62~63~31~
Juan Carlos Gauto~~ARG~PD~~2004-6-2~172~D~62~65~33~2027
Nicolás Retamar~~ARG~PD~~1999-2-6~175~D~62~62~43~2027
Bruno Sepúlveda~Bruno Christian Sepúlveda~ARG~ATA~PD~1992-9-17~187~D~61~61~79~
Gonzalo Lencina~~ARG~ATA~PD~1997-10-18~178~D~61~61~99~2028
Nicolás Sumavil~~ARG~GOL~~1999-11-20~185~D~60~60~22~
Santiago Quirós~Santiago Alexander Quirós~ARG~ZAG~~2003-3-4~179~E~60~63~32~2027
Tomás Nasif~~ARG~ATA~~2005-1-2~185~~60~63~9~2027
Bautista Merlini~~ARG~PE~~1995-7-4~179~D~60~61~18~
Augusto Lotti~Augusto Diego Lotti~ARG~ATA~PD~1996-6-10~179~D~60~61~21~
Agustín Lagos~~ARG~LD~~2001-10-9~184~D~59~60~4~2027
Héctor Bobadilla~~PAR~ATA~~2001-6-8~177~~58~59~19~2027
Fabricio López~~ARG~LD~~2002-11-21~179~D~58~58~~2027
Felipe Bussio~~ARG~VOL~~2004-6-16~178~D~57~61~17~2027
Martín Barrios~Martín Barrios Do Santos~URU~MC~VOL~1999-1-24~177~D~56~57~24~2027
Pablo Ferreira~~ARG~MC~~2004-10-23~178~D~56~58~26~2029
Celías Ingenthron~~ARG~LE~~2008-6-28~175~E~45~57~38~2027`);
T('IRI', 69, 'Alfredo Berti', `
Álex Arce~Álex Adrián Arce Barrios~PAR~ATA~~1995-6-16~187~D~73~74~9~2028
Sheyko Studer~Sheyko Darko Studer~ARG~ZAG~~2002-11-12~191~D~73~75~42~2028
Maximiliano Salas~Maximiliano Nahuel Salas~ARG~ATA~PD~1997-12-1~172~E~72~73~17~2027
Fabrizio Sartori~~ARG~ATA~~2002-7-15~178~D~70~70~43~2027
Matías Fernández~~ARG~MEI~~2001-6-23~173~D~69~70~10~2028
José Florentín~José Ignacio Florentín Bobadilla~PAR~MC~MEI~1996-7-5~181~E~69~70~25~2027
Nicolás Bolcato~~ARG~GOL~~2004-5-6~185~D~68~71~30~
Rodrigo Atencio~Rodrigo Uriel Atencio~ARG~PD~~2002-6-30~175~E~67~67~19~2027
Tomás Bottari~~ARG~MC~~2001-4-26~173~D~66~67~5~2028
Gonzalo Ríos~Gonzalo Matías Ríos~ARG~PE~~1992-1-30~182~~66~67~11~
Alejo Osella~~ARG~ZAG~~2000-9-30~190~~64~65~13~
Iván Villalba~Iván Emilio Villalba Chamorro~PAR~ZAG~~1995-1-19~182~D~64~65~40~2027
Leonard Costa~~URU~ZAG~~1998-8-24~185~D~63~64~2~2027
Luis Díaz~~COL~MC~~2000-8-9~~~63~64~23~
Juan Elordi~~ARG~LE~~1994-8-21~176~E~62~62~3~2027
Luciano Gómez~Luciano Luis Gómez~ARG~LD~PD~1996-3-22~163~D~62~63~14~2027
Leonel Bucca~~ARG~VOL~MC~1999-3-20~190~E~61~62~8~
Ramiro Macagno~~ARG~GOL~~1997-3-18~185~D~61~62~12~2027
Alex Vigo~Alex Vigo Gamaliel~ARG~LD~~1999-4-28~175~D~60~60~28~
Stefano Moreyra~Stefano Nahuel Moreyra~ARG~VOL~~2001-9-19~182~D~60~60~34~
Luis Sequeira~Luis Alberto Sequeira~ARG~MEI~MC~2003-1-8~172~D~59~61~77~2027
Santiago Cena~~ARG~ZAG~~2005-3-16~186~D~58~62~6~
Alessandro Riep~Alessandro Riep Klekoc~ARG~PD~~2003-7-3~174~D~57~58~20~2027
Diego Crego~~ARG~PE~~1997-6-19~173~E~55~57~27~
Victorio Ramis~Victorio Gabriel Ramis~ARG~ATA~PE~1994-7-7~181~D~54~55~7~
Kevin Vázquez~~ARG~VOL~~2001-3-19~175~D~54~55~32~2027
Ezequiel Bonifacio~Ezequiel Augusto Bonifacio~ARG~LD~~1994-5-9~169~D~54~55~36~
Emmanuel Gómez Riga~~ARG~GOL~~2001-9-14~186~D~51~52~21~2027`);
T('GEL', 68, 'Ariel Pereyra', `
Nelson Insfrán~Nelson Federico Insfrán~ARG~GOL~~1995-5-24~179~D~72~73~23~
Nicolás Barros Schelotto~~ARG~VOL~~2006-9-22~174~E~71~76~10~2027
Marcelo Torres~Luis Marcelo Torres~ARG~ATA~PD~1997-11-6~180~D~69~71~32~
Alexis Steimbach~~ARG~LD~~2002-7-25~184~D~68~68~25~
Renzo Giampaoli~~ARG~ZAG~~2000-1-7~188~D~67~67~4~2027
Manuel Panaro~Manuel Panaro Miramón~ARG~PD~~2002-12-28~181~D~67~68~7~2027
Ignacio Miramón~Juan Ignacio Miramón~ARG~VOL~~2003-6-12~173~D~65~67~5~2027
Enzo Martínez~Enzo Gabriel Martínez Suárez~URU~ZAG~~1998-4-29~183~E~65~66~21~2028
Pedro Silva Torrejón~~ARG~LE~~1997-1-25~170~E~65~65~24~
Agustín Auzmendi~~ARG~ATA~PD~1997-2-1~180~D~65~65~29~2027
Harlen Castillo~~COL~GOL~~1993-8-17~188~D~64~66~15~
Nacho Fernández~Ignacio Martín Fernández~ARG~MEI~MC~1990-1-12~182~E~63~64~8~
Jeremías Merlo~~ARG~PE~~2006-6-20~170~D~58~65~11~2028
Lucas Janson~Lucas Ezequiel Janson~ARG~PE~~1994-8-16~171~D~58~59~17~2027
Mateo Seoane~~ARG~VOL~~2004-2-9~178~D~57~61~18~
Pablo Aguiar~~PAR~VOL~~2006-3-18~171~D~57~67~33~
Maximiliano Zalazar~~ARG~PD~~2001-3-8~175~D~57~58~43~2027
Germán Conti~Germán Andrés Conti~ARG~ZAG~~1994-6-3~193~D~56~56~13~2027
Augusto Max~~ARG~MC~VOL~1992-8-10~168~D~56~57~16~
Franco Torres~Franco Ramón Torres~ARG~PD~~1999-5-25~172~D~56~57~26~
Agustín Colazo~~ARG~VOL~~2005-1-3~~~55~60~19~2027
Matías Melluso~Matías Germán Melluso~ARG~LE~ZAG~1998-6-9~170~E~54~54~22~
Facundo Di Biasi~~ARG~VOL~~2005-6-22~175~D~54~61~39~2028
Gonzalo Errecalde~~ARG~ZAG~~2000-3-30~186~D~53~54~14~
Bautista Barros Schelotto~Bautista Barros Schelotto Suárez~ARG~LD~~2000-1-13~181~D~52~52~31~
Juan Pérez~Juan José Pérez Suaza~COL~MEI~PD~2004-7-25~169~E~51~54~20~2027
Fabricio Corbalán~~ARG~LD~~2003-9-29~170~D~48~49~28~
Julián Kadijević~~ARG~GOL~~2004-1-27~186~D~46~48~27~2027
Leandro Mamut~Leandro Juan Hugo Mamut~ARG~MEI~~2003-12-31~178~D~46~47~34~
Juan Cortazzo~~ARG~ZAG~~2005-10-18~191~D~44~50~35~2027`);
T('PEN', 72, 'Diego Aguirre', `
Jonathan Rodríguez~Jonathan Javier Rodríguez Portillo~URU~ATA~PD,PE~1993-7-6~178~D~76~77~33~
Matías Arezo~Douglas Matías Arezo Martínez~URU~ATA~~2002-11-21~177~D~74~76~19~
Diego Laxalt~Diego Sebastián Laxalt Suárez~URU~LE~PE~1993-2-7~178~E~74~76~93~
Maximiliano Olivera~Maximiliano Martín Olivera de Andrea~URU~LE~~1992-3-5~182~E~72~72~15~
Abel Hernández~Abel Mathías Hernández Platero~URU~ATA~~1990-8-8~185~E~71~72~99~
Javier Cabrera~Marcelo Javier Cabrera Rivera~URU~PE~~1992-3-18~168~~69~69~7~
Leonardo Fernández~Leonardo Cecilio Fernández López~URU~MEI~~1998-11-8~167~~69~70~10~
Mauricio Lemos~Paolo Mauricio Lemos Merladett~URU~ZAG~~1995-12-28~187~D~68~69~3~
Washington Aguerre~Washington Omar Aguerre Lima~URU~GOL~~1993-4-23~187~~68~69~29~
Sebastián Britos~Sebastián Javier Britos Rodríguez~URU~GOL~~1988-1-2~190~~67~67~1~
Tomás Olase~~URU~MC~~1999-9-28~~~67~67~16~
Leandro Umpiérrez~~URU~MEI~~1998-10-9~~~67~68~32~
Germán Pezzella~Germán Alejo Pezzella~ARG~ZAG~~1991-6-27~190~D~66~68~2~2027
Eric Remedi~Eric Daian Remedi~ARG~VOL~~1995-6-4~169~~66~67~5~
Lucas Ferreira~Lucas Agustín Ferreira Zagas~URU~ZAG~~2000-6-16~189~D~66~66~6~2027
Nicolás Fernández~Roberto Nicolás Fernández Fagundez~URU~MC~VOL~1998-3-2~178~D~66~66~8~
Matías González~~URU~LD~~2000-8-6~~~66~67~25~
Lucas Hernández~Lucas Camilo Hernández Perdomo~URU~LE~~1992-8-5~175~~66~66~27~
Stiven Muhlethaler~~URU~MC~~2000-8-7~~~66~67~30~
Brandon Álvarez~~URU~ATA~~2001-6-14~~~66~66~40~
Eduardo Darias~Washington Eduardo Darias Lafuente~URU~VOL~~1998-2-28~173~~65~66~13~
Kevin Rodríguez~~URU~ZAG~~2003-4-21~~~65~67~20~
Facundo Álvez~~URU~ZAG~~2002-5-22~~~65~66~22~
Ignacio Alegre~~URU~ZAG~~2002-5-21~~~65~66~28~
Thiago Espinosa~Thiago Nahuel Espinosa Novat~URU~LE~~2004-11-9~176~E~64~66~26~2027
Andrés Madruga~~URU~ZAG~~2001-6-18~~~64~65~~
Jesús Trindade~Jesús Emiliano Trindade Flores~URU~VOL~LD~1993-7-10~176~~63~63~21~
Facundo Batista~Facundo Agustín Batista Ochoa~URU~ATA~PE~1999-1-16~182~D~62~64~9~
Leandro Díaz~~URU~GOL~~2005-1-7~~~59~64~12~
Gonzalo Gelini~~ARG~PD~~2006-12-15~179~~52~60~23~2027`);
T('NAC', 72, 'Jorge Bava', `
Gastón Martirena~Gastón Nicolás Martirena Torres~URU~LD~~2000-1-5~173~D~71~72~15~2027
Luciano Boggio~Luciano Boggio Albín~URU~MC~MEI~1999-3-10~175~D~69~70~6~
Maxi Gómez~Maximiliano Gómez González~URU~ATA~PE~1996-8-14~186~D~69~70~9~
Maximiliano Silvera~Maximiliano Joaquín Silvera Cabo~URU~PE~~1997-9-5~176~~68~69~11~
Agustín Dos Santos~~URU~MC~~2001-7-6~~~67~67~10~
Tomás Viera~~URU~LE~~1998-11-21~~~67~68~32~
Luis Mejía~Luis Ricardo Mejía Cajar~PAN~GOL~~1991-3-16~191~E~66~66~1~
Agustín Rogel~Agustín Maximiliano Rogel Paita~URU~ZAG~~1997-10-17~191~D~66~66~2~
Francisco Calvo~Francisco Javier Calvo Quesada~CRC~ZAG~~1992-7-8~180~E~66~67~5~
Lucas Rodríguez~~URU~MEI~~1999-10-20~~~66~67~23~
Tomás Verón Lupi~~ARG~PD~~2000-9-3~173~D~66~67~27~2027
Tiziano Correa~~URU~PE~~1999-10-18~~~66~67~29~2027
Pavel Núñez~~URU~ATA~~2001-6-14~~~65~65~18~
Camilo Cándido~Camilo Damián Cándido Aquino~URU~LE~~1995-6-2~174~E~65~65~21~
Rodrigo Martínez~~URU~PD~~2000-7-16~~~65~66~31~
Nicolás Rodríguez~Nicolás Alejandro Rodríguez Charquero~URU~LD~~1991-7-22~183~~64~64~7~
Alexis Martín Arias~~ARG~GOL~~1992-7-4~185~~64~64~22~
Benjamín Núñez~~URU~ZAG~~2003-4-27~~~64~67~24~
Ignacio Suárez~Ignacio Nahuel Suárez Ferreira~URU~GOL~~2002-2-5~184~~64~64~25~
Emiliano Ancheta~Emiliano Ancheta Da Rosa~URU~LD~~1999-6-9~179~~64~64~13~
Rubén Botta~Rubén Alejandro Botta Montero~ARG~MEI~~1990-1-31~175~E~64~64~20~
Santiago Silva~Santiago Fabián Silva Silva~URU~VOL~~2004-8-20~181~~63~67~8~2027
Bruno Zuculini~~ARG~VOL~MC~1993-4-2~182~D~63~63~36~
Nahuel Gelos~~URU~ATA~~2003-4-23~~~62~65~77~2027
Alejandro Martínez~Silvio Alejandro Martínez~ARG~PE~~1997-4-16~171~E~61~62~14~2027
Luciano González~~URU~VOL~~2005-1-20~~~59~64~39~
Juan Ignacio García~~URU~VOL~~2004-2-6~~~59~63~56~`);
T('OLI', 69, 'Vitamina Sánchez', `
Derlis González~Derlis Alberto González Galeano~PAR~ATA~MEI~1994-3-20~172~D~74~74~10~
Fernando Cardozo~Fernando David Cardozo Paniagua~PAR~PD~~2001-2-8~170~D~70~71~7~
Richard Ortiz~Richard Ortiz Busto~PAR~VOL~~1990-5-22~174~~66~67~6~
Bryan Bentaberry~~URU~LD~~1999-9-2~~~65~66~2~
Raúl Cáceres~Raúl Alejandro Cáceres Bogado~PAR~LD~~1991-9-18~180~D~65~66~27~
Pedro Zarza~~PAR~PE~~1997-12-19~~~65~66~33~
Franco Alfonso~~ARG~PD~~2002-5-4~165~D~65~66~35~
Gastón Olveira~Gastón Hernán Olveira Echeverría~PAR~GOL~~1993-4-21~191~D~64~65~1~
Lucas Verza~~PAR~GOL~~1997-11-3~~~64~65~13~
César Olmedo~~PAR~LE~~1997-11-26~~~64~65~21~
Juan Vera~Juan Ángel Vera Gómez~PAR~ZAG~~1999-2-5~~~64~65~22~
Alan Rodríguez~Alan Francisco Rodríguez Armoa~PAR~LE~~2000-8-15~172~~64~65~30~2027
Braian Romero~Braian Ezequiel Romero~ARG~ATA~~1991-6-15~180~D~64~65~31~
Alex Franco~~PAR~MC~~2002-5-23~~~63~64~8~
Sebastián Quintana~~PAR~MC~~2000-8-17~~~63~64~18~
Gabriel Ávalos~Gabriel Ávalos Stumpfs~PAR~ATA~~1991-7-9~191~~63~64~9~
Gustavo Vargas~~PAR~LD~~2000-8-14~~~63~64~14~
Eduardo Delmas~~PAR~MC~~1999-9-27~~~63~64~20~
Esteban Matus~Esteban Patricio Matus Castro~CHI~LE~~2002-2-12~170~E~63~64~23~
Tiago Caballero~~PAR~PD~~1999-9-24~~~63~64~24~
Iván Leguizamón~Iván Ezequiel Leguizamón~PAR~MC~~2002-7-3~~~63~63~29~
Sebastián Lentinelly~Carlos Sebastián Lentinelly Villavicencio~URU~GOL~~1997-8-7~187~~62~63~12~
Richard Sánchez~Richard Rafael Sánchez Guerrero~PAR~VOL~~1996-3-29~176~~62~63~26~2027
Sebastián Ferreira~Carlos Sebastián Ferreira Vidal~PAR~ATA~~1998-2-13~181~D~62~62~11~
Rodney Redes~Rodney Iván Redes Cáceres~PAR~PD~~2000-2-22~173~~62~63~17~
César Miño~César Eduardo Miño Amarilla~PAR~PD~~2000-8-16~~~62~62~~
Mateo Gamarra~Mateo Gamarra González~PAR~ZAG~~2000-10-20~180~E~61~61~15~2027
Tim Payne~Timothy John Payne~NZL~LD~ZAG~1994-1-10~179~D~61~62~4~
Romeo Benítez~Bernardo Romeo Benítez Fariña~PAR~PE~PD~2002-11-14~170~D~61~61~37~2027
Rubén Lezcano~Rubén Dario Lezcano Portillo~PAR~MEI~~2004-2-9~178~E~59~64~19~2027`);
T('CER', 70, 'Gustavo Costas', `
Sergio Araujo~Sergio Ezequiel Araujo~ARG~ATA~PE~1992-1-28~180~D~72~73~21~
Manuel Roffo~~ARG~GOL~~2000-4-4~177~D~71~72~1~
Jorge Morel~Jorge Emanuel Morel Barrios~PAR~ZAG~~1998-1-22~180~D~69~70~5~
Lucas Merolla~Lucas Gabriel Merolla~ARG~ZAG~~1995-6-27~196~E~68~68~6~
Juan Iturbe~Juan Manuel Iturbe~PAR~PE~PD~1993-6-4~172~E~68~68~11~
Agustín Almendra~Agustín Ezequiel Almendra~ARG~MC~MEI~2000-2-11~182~D~68~70~20~
Derlis Rodríguez~Derlis Osmar Rodríguez Maciel~PAR~MEI~~1997-9-18~176~~67~67~7~
Pablo Vegetti~Pablo Ezequiel Vegetti Pfaffen~ARG~ATA~PE~1988-10-15~188~D~66~67~19~
Robert Piris Da Motta~Robert Ayrton Piris Da Motta Mendoza~PAR~VOL~~1994-7-26~180~D~66~67~26~
Cecilio Domínguez~Cecilio Andrés Domínguez Ruiz~PAR~PE~~1994-8-11~177~~66~67~10~
Ignacio Aliseda~Ignacio Santiago Aliseda~ARG~PE~~2000-3-14~169~E~66~67~31~
Mateo Klimowicz~~ALE~MEI~~2000-7-6~181~D~66~67~40~
Ángel Martínez~~PAR~GOL~~1997-11-1~~~65~66~12~
Carlos Franco~~PAR~MEI~~1998-10-23~~~65~65~28~
Josué Servín~~PAR~MEI~~1998-10-27~~~65~65~39~
Abel Luciatti~Brian Abel Luciatti~ARG~ZAG~~1993-2-18~180~~64~65~3~
Cristhian Paredes~Cristhian Fabián Paredes Maciel~PAR~MC~~1998-5-18~182~D~64~65~8~
Gastón Giménez~Gastón Claudio Giménez~PAR~MC~~1991-7-27~188~~64~65~30~
Fabricio Domínguez~Fabricio Domínguez Huertas~URU~LD~~1998-6-24~177~D~63~64~2~
Blas Riveros~Blas Miguel Riveros Galeano~PAR~LE~~1998-2-3~177~E~63~63~15~
Iván Ramírez~Iván Rodrigo Ramírez Segovia~PAR~LD~~1994-12-8~177~~63~63~16~
Jonathan Torres~Jonathan Gabriel Torres~ARG~ATA~~1996-12-29~184~~63~63~27~
Gustavo Velázquez~Víctor Gustavo Velázquez Ramos~PAR~ZAG~~1991-4-17~179~D~62~62~23~
César Bobadilla~~PAR~MC~~2003-4-25~~~62~65~32~
Carlos Chena~~PAR~MC~~2003-4-27~~~62~65~34~
Amín Cristaldo~~PAR~MC~~2003-4-21~~~62~65~38~
Guillermo Benítez~Ángel Guillermo Benítez~ARG~LE~~1993-12-8~170~~61~61~13~
Ariel Gamarra~Pablo Ariel Gamarra González~PAR~VOL~~2003-2-26~175~D~61~62~18~
Gatito Fernández~Roberto Júnior Fernández Torres~PAR~GOL~~1988-3-29~191~D~61~61~25~
Santiago Mosquera~Hárold Santiago Mosquera Caicedo~COL~PE~~1995-2-7~172~D~61~62~33~`);
T('CCO', 69, 'Daniel Morón', `
Maximiliano Romero~Maximiliano Samuel Romero~ARG~ATA~~1999-1-9~179~D~69~70~19~2027
Jonathan Villagra~Jonathan Gabriel Villagra Bustamante~CHI~ZAG~~2001-3-28~183~~67~68~2~
Lautaro Pastrán~Lautaro Leonel Pastrán Tello~ARG~PE~~2002-6-27~173~~67~68~10~2027
Alonso Olguín~~CHI~LE~~1998-11-15~~~66~67~3~
Javier Correa~Javier Marcelo Correa~ARG~PD~~1992-10-23~184~~66~66~9~
Diego Ulloa~Diego Ismael Ulloa Nuñez~CHI~ZAG~~2003-6-16~178~~66~71~26~
Joaquín Sosa~Enzo Joaquín Sosa Romañuk~URU~ZAG~~2002-1-10~189~E~65~67~4~2027
Matías Fernández~Matías Ignacio Fernández Cordero~CHI~LE~~1995-8-14~173~~65~66~13~
Vicente Martínez~~CHI~PE~~1998-10-2~~~65~66~32~
Víctor Méndez~Víctor Felipe Méndez Obando~CHI~VOL~~1999-9-23~172~D~64~65~5~
Marcos Bolados~Marcos Nikolas Bolados Hidalgo~CHI~ATA~~1996-2-28~170~~64~64~11~
Jeyson Rojas~Jeyson Alejandro Rojas Orellana~CHI~ZAG~~2002-1-23~185~~64~65~28~
Vozinha~Josimar José Évora Dias~CPV~GOL~~1986-6-3~189~D~64~65~29~
Bruno Torres~~CHI~LD~~1999-9-8~~~64~65~39~
Fernando De Paul~Fernando Carlos De Paul Lanciotti~CHI~GOL~~1991-4-25~183~~63~63~1~
Tomás Alarcón~Tomás Jesús Alarcón Vergara~CHI~VOL~~1999-1-19~175~D~63~64~6~
Álvaro Madrid~Álvaro Alfredo Alejandro Madrid Gaete~CHI~MC~VOL~1995-4-5~179~D~63~63~8~2027
Claudio Aquino~Claudio Ezequiel Aquino~ARG~MC~~1991-7-24~172~~63~64~22~
Iván Román~Iván Ramiro Román Hurtado~CHI~ZAG~~2006-7-12~183~D~63~69~17~2027
Javier Méndez~Óscar Javier Méndez Albornoz~URU~VOL~~1994-12-5~184~~63~63~20~
Yastin Cuevas~~CHI~ATA~~2001-6-26~~~63~64~30~
Rodrigo Catalán~~CHI~MC~~2001-7-13~~~63~64~34~
Eduardo Villanueva~~CHI~GOL~~2003-4-19~~~62~65~12~
Erick Wiemberg~Erick Andrés Wiemberg Higuera~CHI~LE~ZAG~1994-6-20~177~E~61~61~21~2027
Arturo Vidal~Arturo Erasmo Vidal Pardo~CHI~MC~VOL~1987-5-22~180~D~61~63~23~
Francisco Marchant~Francisco Javier Marchant Madrid~CHI~PD~~2006-7-31~170~~58~66~7~
Leandro Hernández~Leandro Aníbal Hernández Espinoza~CHI~PD~~2005-6-13~173~~58~64~24~
Felipe Raipán~~CHI~ATA~~2005-2-27~~~56~61~50~`);
T('UCH', 68, 'Fernando Gago', `
Fabián Hormazábal~Fabián Marcelo Hormazábal Berríos~CHI~LD~~1996-4-26~176~D~68~69~17~2028
Javier Altamirano~Javier Adolfo Altamirano Altamirano~CHI~MEI~~1999-9-21~172~E~67~67~19~2028
Cristopher Toselli~Cristopher Benjamín Toselli Ríos~CHI~GOL~~1988-6-15~183~~66~67~1~
Igor Lichnovsky~Igor Lichnovsky Osorio~CHI~ZAG~~1994-3-7~188~D~66~66~3~
Gabriel Castellón~Gabriel Jesús Castellón Velazquez~CHI~GOL~~1993-9-8~192~D~66~67~25~2027
Octavio Rivero~Raúl Octavio Rivero Falero~URU~ATA~~1992-1-24~185~~65~65~9~
Tobías Reinhart~Tobías Elián Reinhart~ARG~PE~~2000-5-21~176~~65~66~15~
Matías Riquelme~~CHI~MEI~~1998-10-2~~~65~66~26~
Juan Martín Lucero~~ARG~ATA~PD~1991-10-10~179~D~64~64~18~
Charles Aránguiz~Charles Mariano Aránguiz Sandoval~CHI~MC~VOL~1989-4-17~171~D~64~65~20~2027
Maximiliano Guerrero~Maximiliano Gabriel Guerrero Peña~CHI~PD~~2000-1-15~170~D~63~64~7~
Israel Poblete~Israel Elías Poblete Zúñiga~CHI~VOL~~1995-6-22~175~~63~63~8~
Vicente Ramírez~~CHI~ATA~~2002-5-4~~~63~63~34~
Nicolás Ramírez~Nicolás Enrique Ramírez Aguilera~CHI~ZAG~~1997-5-1~182~~62~63~5~
Elías Rojas~~CHI~MC~~2003-4-10~~~62~65~16~
Matías Zaldivia~Matías Ezequiel Zaldivia~CHI~ZAG~~1991-1-22~185~~62~63~22~
Marcelo Morales~Marcelo Ariel Morales Suárez~CHI~LE~~2003-6-6~177~E~61~62~14~
Eduardo Vargas~Eduardo Jesús Vargas Rojas~CHI~ATA~PD~1989-11-20~173~D~61~62~11~
Agustín Arce~Agustín Matías Arce Melli~CHI~MEI~MC~2005-1-24~179~D~61~67~28~2027
Jhon Cortés~~CHI~ATA~~2004-2-5~~~59~62~13~
Diego Vargas~~CHI~ZAG~~2005-1-17~~~58~63~4~
Nicolás Fernández~Nicolás Esteban Fernández Muñoz~CHI~LD~ZAG~1999-8-3~175~D~58~59~6~2027
Lucas Barrera~Lucas Emilio Barrera Halicki~ARG~MC~~2006-4-21~182~~58~65~29~
Gonzalo Reyna~Gonzalo Ezequiel Reyna~ARG~PD~~2006-7-23~169~~58~66~32~2027
Ignacio Vásquez~Ignacio Antonio Vásquez González~CHI~MEI~~2006-5-22~172~~56~63~23~
Bianneider Tamayo~Bianneider Nauj Tamayo Escalona~VEN~ZAG~~2005-1-13~185~E~56~60~31~2027
Marcelo Díaz~Marcelo Alfonso Díaz Rojas~CHI~VOL~MC~1986-12-30~165~D~50~51~21~`);
T('ANL', 69, 'Lucas González', `
James Rodríguez~James David Rodríguez Rubio~COL~MEI~PD~1991-7-12~181~E~73~73~23~
Cristian Arango~Cristian Daniel Arango Duque~COL~ATA~PE~1995-3-9~178~D~71~72~17~2027
Juan Rengifo~~COL~MEI~~2005-4-2~173~E~70~77~19~2028
Alfredo Morelos~Alfredo José Morelos Aviléz~COL~ATA~~1996-6-21~177~D~69~69~9~2028
Jorman Campuzano~Jorman David Campuzano Puentes~COL~VOL~MC~1996-4-30~175~D~68~69~21~2028
Matías Lozano~~COL~MEI~~1997-12-11~~~67~68~35~
Xavi Ríos~~COL~LE~~1998-10-25~~~66~67~31~
Luis Landázuri~~COL~MC~~2000-8-18~~~66~66~37~
Elías Cabrera~Elías Lautaro Cabrera~ARG~MEI~~2003-2-25~172~D~66~67~22~2027
Mateus Uribe~Andrés Mateus Uribe Villa~COL~VOL~~1991-3-21~182~D~65~66~8~2027
Franco Armani~~ARG~GOL~~1986-10-16~189~D~65~65~34~
Edwin Cardona~Edwin Andrés Cardona Bedoya~COL~MEI~~1992-12-8~182~D~65~65~10~2027
Andrés Román~Andrés Felipe Román Mosquera~COL~LD~~1995-10-5~183~D~64~65~6~2029
Andrés Reyes~Andrés Felipe Reyes Ambuila~COL~ZAG~~1999-9-8~191~D~64~64~15~
Ian Poveda~Ian Carlo Poveda-Ocampo~COL~PD~MEI,PE~2000-2-9~167~E~64~65~99~
William Tesillo~William José Tesillo Gutiérrez~COL~ZAG~LE~1990-2-2~185~E~62~63~16~2027
Andrés Sarmiento~Andrés De Jesús Sarmiento Salas~COL~PE~~1998-1-15~176~D~62~63~29~2027
Juan Manuel Zapata~Juan Manuel Zapata Zumaque~COL~MC~VOL~2000-5-19~179~D~62~63~80~2028
Kevin Parra~~COL~PE~~2003-2-22~168~D~62~65~30~2027
Samuel Velásquez~Samuel Velásquez Uribe~COL~LE~~2003-5-29~174~E~61~62~33~
Nicolás Rodríguez~Nicolás Santiago Rodríguez Calderón~COL~PD~PE~2004-4-25~172~E~61~65~13~2027
César Haydar~César Rafael Haydar Villarreal~COL~ZAG~~2001-3-31~183~E~60~61~4~2029
Marlos Moreno~Marlos Moreno Durán~COL~PE~~1996-9-20~171~D~60~62~7~
Juan Rosa~~COL~PD~~2007-7-4~~~60~70~24~
Felipe Marín~~COL~VOL~~2005-1-19~~~59~64~14~
Luis Marquinez~Luis Miguel Marquinez Preciado~COL~GOL~~2003-4-10~187~E~58~58~25~
Yeicar Perlaza~~COL~LD~~2003-1-24~180~D~56~58~27~
Milton Casco~Milton Óscar Casco~ARG~LE~~1988-4-11~170~D~56~57~20~
Néider Parra~~COL~ZAG~~2005-4-30~192~~55~60~3~2028
Edimer Zea~~COL~GOL~~2007-1-22~~~54~62~44~`);
T('MLL', 67, 'Alberto Gamero', `
Jaine Barreiro~Jaine Stiven Barreiro Solis~COL~ZAG~~1994-6-19~187~D~70~72~4~
Juan Cuadrado~Juan Guillermo Cuadrado Bello~COL~PD~LD~1988-5-26~176~D~70~70~7~
Rodrigo Contreras~Rodrigo Nicolás Contreras~ARG~ATA~~1995-10-27~182~E~67~67~27~2027
Leonardo Castro~Leonardo Fabio Castro Méndez~COL~ATA~~1992-6-14~174~D~66~66~23~2028
Rodrigo Ureña~Rodrigo Andrés Ureña Reyes~CHI~VOL~~1993-3-1~178~D~65~65~18~2027
Andrés Llinás~Andrés Llinás Montejo~COL~ZAG~~1997-7-23~188~D~65~67~26~2029
Javier Burrai~Javier Nicolás Burrai~EQU~GOL~~1990-10-9~189~D~64~64~1~2027
Sebastián Mosquera~~COL~PD~~1999-9-13~~~64~64~35~
Darwin Cortés~~COL~ZAG~~2003-4-22~~~63~65~5~
Andrey Estupiñán~~COL~PE~~1994-7-5~175~D~63~63~11~
Jorge Arias~Jorge Enrique Arias de la Hoz~COL~ZAG~~1992-11-13~183~E~63~64~17~2027
Mateo García~~COL~MC~~1998-8-28~178~D~63~63~19~2028
Sebastián Valencia~~COL~LE~~1996-7-3~~E~63~63~22~2028
Jhostin Díaz~~COL~GOL~~2002-5-13~~~62~62~38~
Daniel Ruiz~Daniel Felipe Ruiz Rivera~COL~PE~~2001-7-30~171~E~62~63~10~2027
Francisco Chaverra~~COL~PE~~2000-3-13~172~E~62~63~13~2027
Carlos Sarabia~~COL~LD~~2005-6-13~182~D~59~63~2~
Sergio Mosquera~~COL~ZAG~~1994-2-9~185~D~59~59~6~
Julián Angulo~~COL~PD~~2002-5-14~183~D~59~59~24~2027
James Aguirre~~COL~GOL~~1992-5-21~180~D~58~60~12~2027
Danovis Banguero~Danovis Banguero Lerma~COL~LE~ZAG~1989-10-27~185~E~58~59~20~
Sebastián Viveros~~COL~MC~~2004-12-21~188~D~58~60~30~2029
Cristian Uparela~~COL~ZAG~~2004-3-6~~~57~61~43~
Santiago Giordana~~ARG~ATA~~1995-5-3~181~D~56~56~32~
Jhomier Guerrero~~COL~ZAG~~2005-1-23~~~56~61~34~
Juan Carlos Pereira~~COL~MC~~1993-2-8~182~D~55~55~21~
David Mackalister Silva~David Mackalister Silva Mosquera~COL~MEI~MC~1986-12-13~175~D~54~55~14~
Darwin Quintero~Carlos Darwin Quintero Villalba~COL~MEI~~1987-9-19~165~D~54~55~25~
Samuel Martín~~COL~LD~~2006-1-1~~D~53~57~3~2028
Dewar Victoria~~COL~MC~~2001-3-19~176~D~50~50~8~2028`);
T('LDU', 71, 'Gustavo Álvarez', `
Deyverson~Deyverson Brum Silva~BRA~ATA~PE~1991-5-8~187~E~70~72~16~
Lucas Rodríguez~Lucas Ariel Rodríguez~ARG~MEI~PD~1997-4-27~170~D~68~68~7~
Alexander Alvarado~Alexander Antonio Alvarado Carriel~EQU~PE~~1999-4-21~165~~68~69~10~
Richard Mina~~EQU~LD~~2000-7-22~~~67~67~3~
Ricardo Adé~Ricardo Adé Kat~HAI~ZAG~~1990-5-21~190~D~67~68~4~2027
Michael Estrada~Michael Steveen Estrada Martínez~EQU~PD~~1996-4-7~187~~67~68~11~
José Quintero~José Alfredo Quintero Ordóñez~EQU~LD~~1990-6-20~175~~67~68~14~
Alexander Domínguez~Alexander Domínguez Carabalí~EQU~GOL~~1987-6-5~195~~67~68~22~
Iván Zambrano~~EQU~MEI~~1997-12-12~~~67~68~26~
Gonzalo Valle~Gonzalo Roberto Valle Bustamante~EQU~GOL~~1996-2-28~185~D~66~66~1~2028
Alexis Villa~~EQU~GOL~~2000-8-15~~~66~66~12~
Luis Segovia~Luis Geovanny Segovia Vega~EQU~ZAG~~1997-10-26~182~E~66~67~44~
Yerlin Quiñónez~~EQU~PD~~1999-9-4~~~66~67~23~
Marcelo Weigandt~Marcelo Alexis Weigandt~ARG~LD~~2000-1-11~175~D~66~66~57~2027
Sebastián González~Sebastían González Baquero~EQU~VOL~~2003-6-6~177~~65~67~5~
Fernando Cornejo~Fernando Nicolás Cornejo Miranda~CHI~MC~~1995-12-26~174~~65~65~20~
Juanse Rodríguez~~EQU~MC~~2001-6-28~~~65~65~31~
Gian Franco Allala~Gian Franco Allala Menéndez~URU~ZAG~~1997-1-17~187~~64~64~30~
Leonel Quiñónez~Leonel Enríque Quiñónez Padilla~EQU~ZAG~~1993-7-3~175~~64~64~33~
Gabriel Villamíl~Gabriel Alejandro Villamil Cortez~BOL~MC~VOL~2001-6-28~179~D~64~64~15~2027
Janner Corozo~Janner Hitcler Corozo Alman~EQU~PD~~1995-9-8~175~D~63~64~13~2028
Cristian Tobar~~EQU~MC~~2003-4-18~~~62~65~99~
Josué Cuero~~EQU~ZAG~~2004-3-22~~~61~65~28~
Jesús Pretell~Jesús Emanuel Pretell Panta~PER~VOL~~1999-3-26~171~D~59~59~8~
Kevin Velasco~~EQU~ATA~~2004-2-11~~~59~63~77~
Ederson Castillo~Ederson Edwin Castillo Ayoví~EQU~MEI~~2008-12-10~174~~58~70~21~`);
T('IDV', 72, '', `
Patrik Mercado~Patrik Kleiver Mercado Altamirano~EQU~MEI~MC~2003-7-31~177~D~73~74~7~2027
Charly González~Carlos Gabriel González Espínola~PAR~ATA~PE~1993-2-4~183~D~69~70~9~
Junior Sornoza~Junior Nazareno Sornoza Moreira~EQU~MEI~~1994-1-28~166~~69~70~10~
Luis Zárate~Luis Felipe Zárate Cardozo~PAR~ZAG~~2000-2-25~189~~68~69~2~
Matías Perelló~~ARG~PD~~2001-11-17~170~D~68~69~11~
Jordy Alcívar~Jordy José Alcívar Macías~EQU~VOL~MC,ZAG~1999-8-5~172~D~67~67~6~2029
Mateo Carabajal~~ARG~ZAG~~1997-2-21~184~~67~67~14~
Layan Loor~Layan Manuel Loor Requelme~EQU~LE~~2001-5-23~170~~67~67~19~
Aníbal Gómez~~EQU~LE~~1997-12-13~~~67~68~20~
Hugo Quintana~Hugo Lorenzo Quintana Escobar~PAR~MEI~~2001-11-10~172~~67~68~28~
Youri Ochoa~~EQU~MC~~2001-6-16~~~66~67~8~
Juan Viacava~Juan Bautista Viacava Caviglia~URU~MC~~1999-2-20~182~~66~66~23~
Gustavo Cortez~~EQU~LE~~1998-10-23~~~66~67~15~
Steven Góngora~~EQU~PD~~2000-8-18~~~66~66~18~
Aldair Quintana~Aldair Alejandro Quintana Rojas~COL~GOL~~1994-7-11~195~E~65~65~1~
Guido Villar~Guido Emanuel Villar~ARG~GOL~~1998-2-15~192~~65~66~22~
Emerson Pata~~EQU~ATA~~2002-6-7~~~65~65~31~
Richard Schunke~Richard Hernán Schunke~ARG~ZAG~~1991-11-26~185~~64~64~5~
Juan Cazares~Juan Ramón Cazares Sevillano~EQU~MEI~~1992-4-3~171~~64~64~26~
Jhegson Méndez~Jhegson Sebastián Méndez Carabalí~EQU~VOL~~1997-4-26~175~D~63~63~32~
Deinner Ordóñez~~EQU~ZAG~~2001-6-25~~~63~64~51~
Miguel Peralta~~EQU~GOL~~2003-3-9~~~62~64~70~
Ronald Briones~~EQU~ATA~~2004-2-4~~~61~64~16~
Jean Arroyo~~EQU~VOL~~2004-3-5~~~61~65~21~
Djorkaeff Reasco~Djorkaeff Néicer Reasco González~EQU~ATA~~1999-1-18~172~~61~61~99~
Jhon Espinoza~Jhon Jairo Espinoza Izquierdo~EQU~LD~ZAG~1999-2-24~177~D~60~60~4~
Daykol Romero~~EQU~ZAG~~2005-2-3~~~59~64~13~
Yandri Vásquez~~EQU~ATA~~2004-2-17~~~59~63~52~
Aron Rodríguez~~EQU~ATA~~2005-1-2~~~58~63~17~`);
T('UDD', 68, 'Fabián Bustos', `
Jairo Concha~Jairo Jair Concha Gonzáles~PER~MC~MEI~1999-5-27~174~D~66~67~17~
Gianluca Lapadula~Gianluca Lapadula Vargas~PER~ATA~~1990-2-7~178~E~66~66~18~
Piero Quispe~Piero Aldair Quispe Córdova~PER~MEI~MC~2001-8-14~168~D~66~67~39~
Diego Romero~Diego Alonso Romero Cachay~PER~GOL~~2001-8-17~188~D~65~65~1~2027
Williams Riveros~Williams Ismael Riveros Ibáñez~PAR~ZAG~~1992-11-20~188~~65~66~3~
Anderson Santamaría~Anderson Santamaría Bardales~PER~ZAG~~1992-1-10~186~D~65~67~4~2027
Alex Valera~Álex Eduardo Valera Sandoval~PER~ATA~PD~1996-5-16~183~E~65~65~20~
Andy Polo~Andy Jorman Polo Andrade~PER~PD~LD~1994-9-29~173~D~65~66~24~
Jordan Guivin~Jordan Marcelo Guivin Tanta~PER~MC~~1998-2-23~170~~64~64~21~
Lisandro Alzugaray~Lisandro Joel Alzugaray~ARG~PE~~1990-4-17~170~~64~65~30~
César Inga~César Johan Inga Velásquez~PER~LE~~2002-4-30~180~D~64~65~33~2027
Cain Fara~Cain Jair Fara~ARG~ZAG~~1994-3-6~184~~63~63~2~
Edison Flores~Edison Michael Flores Peralta~PER~ATA~MEI,PE~1994-5-14~170~E~63~64~19~2028
Matías Di Benedetto~Matías Ezequiel Di Benedetto~ARG~ZAG~~1992-11-19~184~~62~62~5~
Jorge Abdiel Gutiérrez~Jorge Abdiel Gutiérrez Cornejo~PAN~LE~~1998-9-1~171~E~62~62~70~2027
Héctor Fértoli~Héctor Hugo Fértoli~ARG~PE~~1994-12-3~174~D~62~63~8~2027
Horacio Calcaterra~Horacio Martín Calcaterra~PER~MEI~~1989-2-22~176~~62~63~10~
José Rivera~José Daniel Rivera Martínez~PER~ATA~PE~1997-5-8~172~D~62~63~11~
Christopher Loayza~~PER~ATA~~2002-6-7~~~62~62~34~
Diogo Vásquez~~PER~MC~~2001-6-19~~~62~63~35~
Fabián Cabanillas~~PER~MC~~2001-6-14~~~62~63~36~
Adrián Quiroz~Adrián Paolo Quiroz Figueroa~PER~VOL~~1999-6-8~184~~61~62~28~
Aldo Corzo~Aldo Sebastián Corzo Chávez~PER~LD~~1989-5-20~172~~61~61~29~
Bryan Reyna~Roberto Bryan Reyna Casaverde~PER~PE~~1998-8-23~172~D~61~62~77~2027
Juan Manuel Requena~~ARG~VOL~~1999-1-24~178~~60~60~15~
Miguel Vargas~Miguel Ángel Vargas Mañán~CHI~GOL~~1996-6-15~183~~60~60~25~
Jorge Murrugarra~Jorge Salvador Murrugarra Torres~PER~VOL~~1997-3-22~177~D~59~60~23~
Nicolás Rengifo~~PER~ATA~~2004-2-9~~~58~62~37~
Jhefferson Rodríguez~~PER~GOL~~2005-1-14~~~56~61~12~`);
T('JNR', 67, '', `
Luis Muriel~Luis Fernando Muriel Fruto~COL~ATA~PD,MEI~1991-4-16~179~D~68~69~10~2027
Dilan Villarreal~~COL~MEI~~1999-10-21~~~66~67~6~
Mauro Silveira~Mauro Santiago Silveira Lacuesta~URU~GOL~~2000-5-6~185~D~65~65~1~2028
José Munive~~COL~PE~~1998-10-25~~~65~65~15~
Joel Canchimbo~~COL~PD~~2005-8-12~177~D~65~72~21~2028
Jean Pestaña~~COL~LD~~2000-8-3~~~64~64~24~
Cristian Barrios~~COL~PD~~1998-5-19~166~E~64~65~77~2028
Jaime Acosta~~COL~GOL~~2001-11-26~191~D~63~63~12~
Francisco Fydriszewski~Francisco David Fydriszewski~ARG~ATA~PE~1993-4-13~185~~63~65~19~
Junior Hernández~~COL~ZAG~~2001-6-24~~~63~64~20~
Jesús Rivas~~COL~VOL~~1997-4-6~175~E~63~64~22~2028
Guillermo Celis~Guillermo León Celis Montiel~COL~VOL~~1993-5-8~177~D~63~63~28~2028
Andrés Schmalbach~~COL~MC~~2001-6-24~~~63~64~38~
Brayan Rovira~Brayan Andrés Rovira Ferreira~COL~VOL~~1996-12-2~177~D~63~64~~
Yeison Suárez~~COL~LE~~1997-7-8~174~E~62~63~26~2029
Jermein Peña~~COL~ZAG~~1999-10-16~187~D~62~63~98~2029
Edwin Herrera~Edwin Alberto Herrera Hernandez~COL~LD~LE~1998-9-2~170~D~61~61~3~
Daniel Socarrás~~COL~ZAG~~2003-4-27~~~61~63~~
Guillermo Paiva~Guillermo Miguel Paiva Ayala~PAR~ATA~~1997-8-17~181~D~61~63~9~2028
Déiber Caicedo~Déiber Jair Caicedo Mideros~COL~PE~PD~2000-3-25~165~D~61~61~25~2027
Bryan Castrillón~Bryan David Castrillón Gómez~COL~PE~PD~1999-3-30~173~D~60~60~88~2027
Carlos Pérez~~COL~ZAG~~2004-2-15~~~59~63~16~
Kevin Pérez~~COL~PD~~1997-7-18~170~D~59~60~18~2028
Daniel Rivera~~COL~ZAG~~1999-2-28~186~D~58~59~5~2027
Fabián Ángel~Fabián Steven Ángel Bernal~COL~MC~VOL~2001-1-10~175~D~57~57~80~2027
Pablo Ortiz~Pablo Antonio Ortiz Cabezas~COL~ZAG~~2000-6-8~190~E~55~56~23~2027`);
  [...D.LEAGUES.flatMap(l => l.clubs), ...D.EXTRA].forEach(c => { if (R[c.ab]) c.rep = R[c.ab].rep; });
  if (typeof module !== 'undefined') module.exports = root.FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
