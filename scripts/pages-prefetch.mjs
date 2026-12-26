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
