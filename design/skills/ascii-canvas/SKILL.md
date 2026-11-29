---
name: ascii-canvas
description: Use when drawing ASCII or glyph-grid art, landscapes or animations on an HTML canvas, when mixing a character grid with WebGL, or when a canvas animation made of characters is slow or drains the battery.
---

# Arte ASCII animada em canvas

Paisagem, céu, água e personagem desenhados com caracteres numa grade. Fica
lindo e fica pesado se for feito do jeito ingênuo: `fillText` em cada casa, a
cada quadro. As regras abaixo saíram de uma porta de site cuja função de desenho
caiu de 115,7 ms para 3,5 ms por chamada (1280x720).

## A grade

- Casa em pixels físicos: `cw = Math.max(4, Math.round(4 * devicePixelRatio))`, `ch = Math.round(cw * 1.3)`.
- A mesma casa no celular e no computador. Casa maior no celular vira borrão, porque a cena passa a ter poucas colunas.
- Cada casa guarda um brilho de 0 a 1. O brilho escolhe a **cor** numa rampa de poucos níveis (16 bastam); o caractere vem de um sorteio por casa, não do brilho.
- Uma segunda rampa (outro matiz) separa o que precisa se destacar. Mais que duas vira carnaval.

## Atlas de glifos

Desenhe cada caractere em cada nível de cor **uma vez**, num canvas escondido.
Depois é só copiar o retalho. Copiar imagem é muito mais barato que desenhar texto.

```js
const folhas = new Map();
function folha(cw, ch) {
  const chave = `${cw}x${ch}`;
  if (folhas.has(chave)) return folhas.get(chave);
  const a = document.createElement('canvas');
  a.width = GLYPHS.length * cw; a.height = LEVELS * ch;
  const c = a.getContext('2d');
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `${Math.round(ch * .82)}px ui-monospace, Menlo, Consolas, monospace`;
  for (let l = 0; l < LEVELS; l++) {
    c.fillStyle = cor(l / (LEVELS - 1));          // a rampa
    for (let i = 0; i < GLYPHS.length; i++) c.fillText(GLYPHS[i], i * cw + cw / 2, l * ch + ch / 2);
  }
  folhas.set(chave, a);
  return a;
}
// brilho b (0 a 1) na casa (col, lin), com o glifo de índice gi:
g.drawImage(at, gi * cw, ((b * (LEVELS - 1)) | 0) * ch, cw, ch, col * cw, lin * ch, cw, ch);
```

Com fonte da web, o atlas feito antes de ela chegar sai com a letra reserva:
`document.fonts.ready.then(() => { folhas.clear(); /* e repinte */ })`.

## Três camadas

| Camada | O que tem | Quando redesenha |
|--------|-----------|------------------|
| Parada | serra, planeta, estrelas, tudo que não se mexe | uma vez, num canvas escondido; de novo só no resize e quando a fonte chega |
| Viva | água, grama, fumaça | a 10 quadros por segundo, metade das fileiras por vez (pares, depois ímpares) |
| Sprites | peixe, pássaro, cursor | todo quadro, direto no canvas visível, por cima |

Por quadro: copiar a parada, copiar a viva, desenhar os sprites.

- O que é espelho ou sombra de coisa parada se calcula uma vez e se guarda.
- Para a cena não parecer foto, troque o caractere e o brilho de um punhado de casas sorteadas a cada atualização. Custa quase nada e dá vida.
- Em transição (zoom, queda, troca de tela) não redesenhe: mova o canvas pronto com `transform` e `opacity` no CSS.
- Com WebGL junto, o canvas 2D fica por cima, com o céu transparente e fundo preto só atrás do que tapa a cena 3D. Use a mesma grade e a mesma rampa nos dois, senão a emenda aparece.

## Legibilidade

- Caractere fino de 4 px some sobre fundo movimentado. Sprite pequeno vai em negativo: casa cheia de cor clara e o caractere escuro por cima. Em tela larga, dobre o tamanho do sprite.
- Montanha e relevo: silhuetas em contraluz, em duas ou três camadas, com um fio de luz na borda e névoa entre elas. Faces iluminadas e sombreadas com ruído viram chuvisco.
- Movimento em ondas largas (vento, maré) lê melhor que tremor casa a casa.

## Medir antes de otimizar

Importe o módulo na página, crie um canvas solto do tamanho da tela e cronometre
a função de desenho, sem depender de `requestAnimationFrame` (aba escondida ou
em segundo plano não dispara `rAF`, e a medida sai zerada).

```js
const c = document.createElement('canvas'); c.width = 1280; c.height = 720;
const cena = criaCena(c); cena.layout();
const t0 = performance.now(); for (let i = 0; i < 30; i++) cena.desenha(i / 30);
console.log(((performance.now() - t0) / 30).toFixed(1), 'ms por chamada');
```

Isso mede o custo do seu JavaScript, não os quadros que o navegador apresentou.
Meta: a chamada bem abaixo de 33 ms (30 quadros por segundo) no aparelho mais
fraco que importa, em 1280x720, 1920x1080 e num celular. Depois confirme com a
animação visível no aparelho, no painel de desempenho do navegador (quadros perdidos).

## Respeito ao visitante

- `aria-hidden="true"` no canvas; o conteúdo de verdade está no HTML.
- `prefers-reduced-motion: reduce` recebe um quadro parado.
- Pare o laço quando `document.hidden` ou quando o canvas sai da tela (`IntersectionObserver`).

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| Ventoinha liga, celular esquenta | `fillText` em toda casa a cada quadro | atlas e camada parada |
| Letras trocam de cara depois de um segundo | atlas feito antes da fonte chegar | refazer em `document.fonts.ready` |
| Borrado em tela de alta densidade | casa em pixel de CSS | multiplicar por `devicePixelRatio` |
| Sprite invisível | glifo fino sobre fundo vivo | negativo e escala maior |
| Medida dá 0 ms | `rAF` parado em aba escondida | cronometrar a função direto |
| Transição engasga | redesenho durante o movimento | só `transform` e `opacity` |
