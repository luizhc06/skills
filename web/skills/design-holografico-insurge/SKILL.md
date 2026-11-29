---
name: design-holografico-insurge
description: Use when designing or styling any interface for the Insurge brand or its Orbyta products, including the dark cosmic look, black hole hero, violet glow, holographic or iridescent surfaces, or when a page must match insurge.space.
---

# Visual holográfico da Insurge

Tema **escuro**, universo, buraco negro como herói. Brilho violeta pontual,
superfícies holográficas só onde há destaque. Muita animação, sem poluir: um
protagonista por tela.

## Tokens

```css
:root {
  --bg: #030308;        /* fundo quase preto */
  --bg-raise: #0b0716;  /* superfície elevada */
  --ink: #ede8ff;       /* texto */
  --mut: #a59dc7;       /* texto secundário */
  --line: rgba(237, 232, 255, 0.16);
  --violet: #7224fb;
  --violet-deep: #4b0fce;
  --glow: #d075ef;      /* foco, destaque, sublinhado */
  --lav: #b895ff;
  --display: 'Bricolage Grotesque Variable', 'Helvetica Neue', Arial, sans-serif;
  --text: 'Hanken Grotesk Variable', 'Helvetica Neue', Arial, sans-serif;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --gutter: clamp(1.25rem, 3vw, 2.75rem);
  --section: clamp(6.5rem, 13vw, 12rem);
}
```

## Receitas

```css
/* luz ambiente vinda de cima, nunca fundo chapado de gradiente */
.ambient { position: fixed; inset: 0; pointer-events: none;
  background: radial-gradient(70vw 50vh at 62% -12%, rgba(114, 36, 251, .2), transparent 70%); }

/* superfície holográfica: borda iridescente fina, interior escuro */
.holo { position: relative; background: var(--bg-raise); border-radius: 1rem; }
.holo::before { content: ''; position: absolute; inset: 0; padding: 1px; border-radius: inherit;
  background: conic-gradient(from var(--a, 0deg), var(--violet), var(--glow), var(--lav), #6ee7ff, var(--violet));
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude; }

:focus-visible { outline: 2px solid var(--glow); outline-offset: 4px; }
```

Anime `--a` (com `@property --a { syntax: '<angle>'; ... }`) ou ligue ao
ponteiro para o brilho girar. Transições longas com `var(--ease)` (0.5 a 1.2 s).

## Princípios

1. Conteúdo em HTML real, legível sem JavaScript; WebGL e animação são camada por cima.
2. `prefers-reduced-motion: reduce` recebe versão estática. Celular recebe cena mais leve.
3. Holográfico é tempero: borda, sublinhado, item ativo. Nunca página inteira iridescente.
4. Contraste: texto `--ink` sobre `--bg`; `--mut` só para texto secundário grande o bastante.
5. Orbyta: cada produto é um planeta com nome mitológico mais a função; módulos são luas.
6. Nada de depoimento, número, preço ou cliente inventado.

Para crítica e polimento de interface, combine com a skill `impeccable` ou
`frontend-design` se estiverem instaladas.
