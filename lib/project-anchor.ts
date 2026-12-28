import { slug } from 'github-slugger';

// id do projeto na /projects, derivado do nome. A home aponta pra ele e a página usa
// o mesmo: os dois lados saem daqui.
export function projectAnchor(name: string): string {
  return slug(name.normalize('NFD').replace(/\p{M}/gu, '')).replace(/-+/g, '-');
}
