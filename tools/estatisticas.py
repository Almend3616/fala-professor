"""Grava as estatísticas reais dos jogadores em js/reais.js (última coluna de cada linha).
Uso: python tools/estatisticas.py PASTA
PASTA tem os arquivos players, games, game_events e game_lineups (.csv.gz) do conjunto aberto
dcaribou/transfermarkt-datasets (CC0): https://github.com/dcaribou/transfermarkt-datasets
Coluna: minutos,jogos,gols,de pênalti,de cabeça,de fora da área,de falta,em contra-ataque,assistências,de cruzamento,de bola parada,amarelos,vermelhos,vezes capitão
"""
import collections, re, sys, unicodedata
import pandas as pd

DIR, ARQ, DESDE, MINIMO = sys.argv[1], 'js/reais.js', '2024-07-01', 450
TROCA = str.maketrans({'ø': 'o', 'ł': 'l', 'đ': 'd', 'ı': 'i', 'ß': 'ss', 'æ': 'ae', 'ð': 'd', 'þ': 'th'})
LIGA = set('de da do dos das e del la el van der den di al ben jr junior neto filho'.split())
pal = lambda s: set(re.sub(r'[^a-z ]', ' ', unicodedata.normalize('NFD', str(s).lower().translate(TROCA)).encode('ascii', 'ignore').decode()).split()) - LIGA
ler = lambda f, c: pd.read_csv(f'{DIR}/{f}.csv.gz', usecols=c, low_memory=False)

# quem é quem: mesma data de nascimento e nome compatível
P = ler('players', ['player_id', 'name', 'date_of_birth', 'last_season'])
freq, nasc = collections.Counter(), collections.defaultdict(list)
for r in P.itertuples():
    w = pal(r.name); freq.update(w); nasc[str(r.date_of_birth)[:10]].append((r.player_id, w))
txt = open(ARQ, encoding='utf8', newline='').read(); fim = '\r\n' if '\r\n' in txt else '\n'; L = txt.split(fim)
quem, unico = {}, []
for i, l in enumerate(L):
    a = l.split('~')
    if len(a) < 10 or not re.fullmatch(r'\d+-\d+-\d+', a[5]): continue
    y, m, d = map(int, a[5].split('-')); t = pal(a[0]) | pal(a[1]); c = []
    for pid, w in nasc[f'{y}-{m:02d}-{d:02d}']:
        comum = t & w
        # um só nome em comum vale se for raro ou se for o nome inteiro de um dos lados
        if len(comum) >= 2 or (comum and (w <= t or pal(a[0]) <= w or min(freq[x] for x in comum) < 25)): c.append((len(comum), pid, w))
    c.sort(key=lambda x: -x[0])
    if c and (len(c) == 1 or c[0][0] > c[1][0]):
        quem[i] = c[0][1]
        if c[0][0] == 1: unico.append((a[0], a[1], sorted(c[0][2])))
rep = collections.Counter(quem.values()); quem = {i: p for i, p in quem.items() if rep[p] == 1}
print('casados', len(quem), '| repetidos fora', sum(v for v in rep.values() if v > 1), '| por um nome só', len(unico)); print(unico[::max(1, len(unico) // 25)])

G = ler('games', ['game_id', 'date']); jogos = set(G[G.date >= DESDE].game_id); alvo = set(quem.values())
E = ler('game_events', ['game_id', 'minute', 'type', 'player_id', 'description', 'player_in_id', 'player_assist_id']); E = E[E.game_id.isin(jogos)]
U = ler('game_lineups', ['game_id', 'player_id', 'type', 'team_captain']); U = U[U.game_id.isin(jogos) & U.player_id.isin(alvo)].drop_duplicates(['game_id', 'player_id'])
S = collections.defaultdict(lambda: [0] * 14); sai, entra = {}, {}
for e in E.itertuples():
    k = (e.game_id, e.player_id); d = e.description if isinstance(e.description, str) else ''
    mi = min(90, e.minute) if e.minute == e.minute else 90
    if e.type == 'Substitutions': sai[k] = mi; entra[(e.game_id, e.player_in_id)] = mi
    elif e.type == 'Cards':
        s = S[e.player_id]
        if 'Red card' in d or 'Second yellow' in d or 'Yellow-red' in d: s[12] += 1; sai[k] = mi
        else: s[11] += 1
    elif e.type == 'Goals' and 'Own-goal' not in d:
        g, _, a = d.partition('Assist:'); s = S[e.player_id]; s[2] += 1; s[3] += 'Penalty' in g; s[4] += 'Header' in g; s[5] += 'Long distance' in g; s[6] += 'Direct free kick' in g; s[7] += 'Counter attack' in g
        if e.player_assist_id == e.player_assist_id and 'Without assist' not in a and 'Fouled player' not in a and 'Handball' not in a:
            s = S[e.player_assist_id]; s[8] += 1; s[9] += 'Cross' in a; s[10] += 'Corner' in a or 'Free kick' in a
for u in U.itertuples():
    k = (u.game_id, u.player_id); s = S[u.player_id]
    if u.type == 'starting_lineup': s[0] += sai.get(k, 90); s[1] += 1; s[13] += u.team_captain == 1
    elif k in entra: s[0] += max(1, sai.get(k, 90) - entra[k]); s[1] += 1
n = 0
for i, l in enumerate(L):
    cauda = '`);' if l.endswith('`);') else ''; a = l[:len(l) - len(cauda)].split('~')
    if len(a) < 10 or not re.fullmatch(r'\d+-\d+-\d+', a[5]): continue
    dono = a[13] if len(a) > 13 else ''; a = (a + [''] * 12)[:12]; s = S.get(quem.get(i))
    if s and s[0] >= MINIMO: a.append(re.sub(r'(,0)+$', '', ','.join(str(int(x)) for x in s))); n += 1
    if dono: a = (a + [''])[:13] + [dono]
    L[i] = '~'.join(a) + cauda
open(ARQ, 'w', encoding='utf8', newline='').write(fim.join(L)); print('com estatísticas', n)
