---
name: conferir-tela-headless
description: Use when a UI change must be verified visually without opening a browser window on the user's screen, when taking screenshots of a local or remote page at desktop and phone sizes, or when checking what a page renders after its scripts run.
---

# Conferir a tela sem abrir janela

Mudou tela, confira a tela: teste passando não prova que o layout está certo. O
Chrome roda sem janela (`--headless=new`), tira a foto e devolve o HTML final,
sem atrapalhar quem está usando o computador.

## Foto

```bash
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"   # Linux: google-chrome ou chromium
SAIDA="$(mktemp -d)"                       # perfil e fotos fora do repositório
PERFIL="$(cygpath -w "$SAIDA/perfil")"     # Git Bash; no Linux e no macOS, o caminho direto
"$CHROME" --headless=new --no-first-run --hide-scrollbars --user-data-dir="$PERFIL" \
  --window-size=1280,720 --virtual-time-budget=6000 \
  --screenshot="$(cygpath -w "$SAIDA/desktop.png")" "http://localhost:4321/"
```

Celular (375x812 com densidade 2; a imagem sai com 750x1624):

```bash
"$CHROME" --headless=new --no-first-run --hide-scrollbars --user-data-dir="$PERFIL" \
  --window-size=375,812 --force-device-scale-factor=2 \
  --screenshot="$(cygpath -w "$SAIDA/celular.png")" "http://localhost:4321/"
```

| Opção | Para quê |
|-------|----------|
| `--user-data-dir` | perfil descartável em pasta temporária: não mexe nas abas, no login nem nas extensões do Chrome do usuário |
| `--window-size=L,A` | **sempre** passe. Sem ela a largura não é a que você imagina (aqui saiu 500 px) |
| `--force-device-scale-factor=2` | tela de alta densidade; a foto sai com o dobro de pixels |
| `--virtual-time-budget=6000` | adianta os temporizadores da página em 6 s antes da foto (`setTimeout`, animação por tempo). Não espera a rede: dado de API pode não ter chegado |
| `--hide-scrollbars` | foto sem barra de rolagem |

## HTML depois dos scripts

```bash
"$CHROME" --headless=new --no-first-run --user-data-dir="$PERFIL" \
  --window-size=1280,720 --virtual-time-budget=3000 --dump-dom "http://localhost:4321/" > "$SAIDA/final.html"
```

Serve para conferir texto, atributo e estrutura sem depender da imagem, e para
saber se o dado chegou: procure no HTML o conteúdo esperado antes de confiar na
foto. O que entra por temporizador longo só aparece com `--virtual-time-budget`.

## Depois da foto

1. **Olhe a imagem.** Abrir o arquivo e ver é o teste; tamanho em bytes não prova nada.
2. Procure o que teste nenhum pega: texto cortado, rolagem lateral, elemento sobreposto, fonte reserva, tema claro com cor de tema escuro.
3. Tire nas duas larguras e, se o projeto tem os dois temas, nos dois.
4. Mostre a foto ao dono junto com a mudança. Não peça para ele abrir e conferir.

## Limites

- A foto pega só a primeira dobra. Para a página inteira, aumente a altura em `--window-size` (por exemplo `1280,4000`).
- Canvas e WebGL em headless podem usar renderização por software: a aparência confere, o desempenho não. O custo da função de desenho se mede direto (ver `ascii-canvas`); quadro perdido de verdade, só no aparelho, com o painel de desempenho do navegador.
- `requestAnimationFrame` fica parado em aba escondida de um navegador com janela. Se a cena depende dele e a foto sai vazia, desenhe um quadro direto no carregamento.
- Página atrás de login: use ambiente local com conta e dado de teste. Se for preciso entrar, o dono faz o login ele mesmo, num perfil temporário. Não digite senha em script e não peça cookie, token nem o perfil pessoal dele.
- Não deixe servidor de desenvolvimento rodando depois: quem subiu, derruba.

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| Foto em branco ou pela metade | página ainda carregando | `--virtual-time-budget` |
| Layout de celular na foto de computador | faltou `--window-size` | passar largura e altura |
| Abriu janela na tela do usuário | faltou `--headless=new` | conferir a opção |
| "Arquivo não encontrado" no Git Bash | caminho POSIX passado ao Chrome | `cygpath -w` |
| Mexeu no Chrome do usuário | sem `--user-data-dir` | perfil descartável em pasta temporária |
| Foto antiga depois da mudança | cache ou servidor sem recarregar | conferir a hora do arquivo e reiniciar o servidor |
