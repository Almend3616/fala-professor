// Junta tudo em um único HTML: node build.js  ->  dist/index.html
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
let h = R('index.html'); const n = (h.match(/<script src=/g) || []).length;
h = h.replace('<link rel="stylesheet" href="css/style.css">', () => `<style>\n${R('css/style.css')}</style>`).replace(/<link rel="icon"[^>]*>\n/, '');
h = h.replace(/<script src="(js\/[\w.]+)"><\/script>/g, (_, f) => `<script>\n${R(f).replace(/<\/script/gi, '<\\/script')}</script>`).replace('<script>\n', '<script>window.FP_STATIC = 1;</script>\n<script>\n');
const i0 = h; fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'dist/index.html'), h); console.log(`dist/index.html: ${n} scripts, ${(h.length / 1024).toFixed(0)} KB`);
// versão do site (GitHub Pages): igual, mas com baixar e abrir carreira e com o ícone da aba
const ico = (R('index.html').match(/<link rel="icon"[^>]*>/) || [''])[0], site = path.join(__dirname, 'site'); fs.mkdirSync(site, { recursive: true });
fs.writeFileSync(path.join(site, 'index.html'), i0.replace('window.FP_STATIC = 1;', 'window.FP_STATIC = window.FP_SITE = 1;').replace('</title>', () => '</title>\n' + ico)); console.log('site/index.html pronto');
