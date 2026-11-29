---
name: github-profile-readme
description: Use when creating or updating a GitHub profile README (the repository named after the user, such as user/user), including stats cards, pinned project lists, badges or dynamic sections updated by GitHub Actions.
---

# README de perfil no GitHub

O README do perfil mora no repositório com o mesmo nome do usuário
(`usuario/usuario`), arquivo `README.md` na raiz, branch padrão. Ele aparece no
topo de `github.com/usuario`.

## O que funciona

- **Uma linha de quem é** e o que faz hoje. Depois, projetos com link e uma frase cada.
- **Prova real**: links para repos públicos, sites no ar. Nada de skill bar inventada.
- **Pouca imagem externa.** Cada card de terceiro (stats, streak, top langs) é uma dependência que cai; prefira um ou dois.
- **Tema claro e escuro**: use `<picture>` com `prefers-color-scheme`.

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-escuro.svg">
  <img alt="Banner" src="assets/banner-claro.svg">
</picture>
```

## Limites do GitHub (checar antes de tentar)

- Sem JavaScript, sem CSS externo, sem `<style>`. HTML é sanitizado: vale `<img>`, `<picture>`, `<details>`, `<table>`, `align`, `width`.
- SVG animado funciona via `<img>` (a animação CSS/SMIL dentro do SVG roda); `<script>` dentro do SVG não roda.
- Imagens passam pelo proxy camo do GitHub e ficam em cache: mudou o card e não atualizou, espere ou mude a URL.

## Seção dinâmica com Actions

Marque o trecho e deixe um workflow reescrever entre os marcadores:

```markdown
<!-- inicio:projetos -->
<!-- fim:projetos -->
```

Workflow com `schedule` (cron) que roda um script, faz commit só se o arquivo
mudou (`git diff --quiet || git commit`) e usa o `GITHUB_TOKEN` padrão com
`permissions: contents: write`. Não crie PAT: credencial é com o dono.

## Checagem final

1. Abrir `github.com/usuario` nos dois temas.
2. Todo link responde.
3. Nenhum dado de cliente nem projeto privado exposto.
4. Texto segue a skill `escrita-ptbr`.
