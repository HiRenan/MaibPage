/* global console, process */
// Rode depois do export do GitHub Pages: node scripts/pages-prefetch.mjs <pasta do site>
// O cliente do Next requisita __next.<segmentos>.__PAGE__.txt. No Windows, o
// export pode emitir esses segmentos como subpastas. Mantemos ambas as formas.
import fs from 'node:fs';
import path from 'node:path';

const folder = process.argv[2];
if (!folder || !fs.existsSync(path.join(folder, '_next', 'static'))) {
  throw new Error('Informe a pasta do export estático do Next.js.');
}

// O GitHub Pages não recebe as variáveis da Vercel. O Next incorpora o ID no
// script de hidratação e o link no rodapé durante o build, antes da publicação.
function checkAnalytics(file) {
  const html = fs.readFileSync(file, 'utf8').replaceAll('\\"', '"');
  const tracker =
    html.includes('https://cloud.umami.is/script.js') &&
    /"data-website-id":"[a-f0-9-]{36}"/i.test(html);
  const dashboard = /href="https:\/\/cloud\.umami\.is\/share\/[^"]+"/.test(html);
  if (!tracker || !dashboard) {
    throw new Error(
      'Umami ausente em ' +
        file +
        '. Configure NEXT_PUBLIC_UMAMI_WEBSITE_ID e NEXT_PUBLIC_UMAMI_SHARE_URL no .env.production.local do export e refaça o build.',
    );
  }
}

for (const locale of ['pt', 'en']) checkAnalytics(path.join(folder, locale + '.html'));

let count = 0;
function visit(dir, prefix = '') {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory() && item.name !== '_next') {
      visit(file, prefix || (item.name.startsWith('__next.') ? dir : ''));
    } else if (prefix && item.isFile() && item.name.endsWith('.txt')) {
      const alias = path.join(prefix, path.relative(prefix, file).split(path.sep).join('.'));
      if (!fs.existsSync(alias)) fs.copyFileSync(file, alias, fs.constants.COPYFILE_EXCL);
      if (!fs.readFileSync(alias).equals(fs.readFileSync(file))) {
        throw new Error(`Conteúdo divergente em ${alias}. Use um novo export.`);
      }
      count++;
    }
  }
}
visit(path.resolve(folder));
console.log(`${count} arquivos de navegação conferidos.`);
