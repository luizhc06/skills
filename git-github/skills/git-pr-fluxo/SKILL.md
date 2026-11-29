---
name: git-pr-fluxo
description: Use when committing, pushing, opening or updating a pull request with git and gh, especially on Windows with Git Bash, or when crediting an AI as co-author of a commit.
---

# Fluxo de Git e PR

## Regras

- Nunca commitar direto na `main`: crie branch (`tipo/assunto-dd-mm-aaaa` funciona bem).
- A PR fica aberta até o dono aprovar. **Não faça merge**, não ligue auto-merge.
- Nunca commitar segredo: `.env`, token, senha, `credentials.json`, `settings.local.json`. Quem lida com credencial é o dono.
- Repositório público não recebe dado de cliente (nome, CNPJ, número operacional, captura com dado real).
- Commite só os arquivos que você mudou (`git add <arquivo>`, nunca `git add -A` às cegas).

## Git Bash no Windows

O Git Bash (MSYS) converte argumento que começa com `/` em caminho do Windows.
Isso quebra `gh api /repos/...` e qualquer caminho remoto.

```bash
MSYS_NO_PATHCONV=1 gh api repos/dono/repo/pulls
MSYS_NO_PATHCONV=1 ssh host "ls /var/www"
```

## Co-autoria de IA

O trailer `Co-Authored-By` só aparece no GitHub se o e-mail for de uma conta de
**usuário** existente. Nunca invente e-mail: nomes óbvios (`kimi`, `gemini`) são
de terceiros e você credita um estranho em silêncio. Resolva antes:

```bash
MSYS_NO_PATHCONV=1 gh api users/<conta> --jq '"\(.id)+\(.login)@users.noreply.github.com"'
```

Endereços conferidos:

```
Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: Codex <267193182+codex@users.noreply.github.com>
Co-Authored-By: Gemini <200291788+gemini-code-assist@users.noreply.github.com>
```

O endpoint `/contributors` da API conta só autores; co-autor aparece na barra
lateral do site.

## Abrir a PR

```bash
git push -u origin minha-branch
gh pr create --base main --title "Título curto" --body-file corpo.md
```

Corpo: o que mudou, por quê, como testar, o que ficou de fora. Siga a skill
`escrita-ptbr`.

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| `gh api` devolve 404 com caminho `C:/Program Files/Git/repos/...` | conversão do MSYS | `MSYS_NO_PATHCONV=1` |
| co-autor não aparece | e-mail sem conta de usuário | resolva com `gh api users/` |
| PR sem base em repo novo | repo vazio não tem `main` | faça um commit inicial mínimo na `main` antes |
