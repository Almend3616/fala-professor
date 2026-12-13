// uso: node tools/patch.js arquivo <<< JSON [[de,para],...]
const fs = require('fs'), f = process.argv[2]; let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); s = s.replace(/\r\n/g, '\n');
const src = fs.readFileSync(0, 'utf8').replace(/\r\n/g, '\n'); let bad = 0;
for (const blk of src.split('\n@@@@\n')) { const i = blk.indexOf('\n====\n'); if (i < 0) continue; const a = blk.slice(0, i).replace(/^\n+/, ''), b = blk.slice(i + 6).replace(/\n+$/, ''); const n = s.split(a).length - 1; if (n !== 1) { bad++; console.log('NÃO APLICADO (' + n + 'x):', a.slice(0, 90)); continue; } s = s.split(a).join(b); }
fs.writeFileSync(f, s); console.log(bad ? bad + ' falhas' : 'ok');
