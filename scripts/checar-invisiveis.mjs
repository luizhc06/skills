// Procura caracteres invisíveis que escondem instrução para o agente.
// Uso: node scripts/checar-invisiveis.mjs [pasta]   (sai com código 1 se achar)
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const invisivel = new RegExp('[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]|[\u{E0000}-\u{E007F}]', 'u');
const binario = /\.(png|jpe?g|gif|webp|ico|zip|pdf|woff2?)$/i;

const arquivos = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.name === '.git' || e.name === 'node_modules' ? [] : e.isDirectory() ? arquivos(join(dir, e.name)) : [join(dir, e.name)]);

let achou = 0;
for (const f of arquivos(process.argv[2] ?? '.')) {
  if (binario.test(f)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((linha, n) => {
    if (invisivel.test(linha)) { achou++; console.log(`${f}:${n + 1}`); }
  });
}
console.log(achou ? `${achou} linha(s) com caractere invisível` : 'nenhum caractere invisível');
process.exit(achou ? 1 : 0);
