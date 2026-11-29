# Usar estas skills no ChatGPT

## 1. Instruções personalizadas (vale para toda conversa)

Configurações > Personalização > Instruções personalizadas. Cole o bloco
"Sempre" de [`AGENTS.md`](AGENTS.md) no campo "Como o ChatGPT deve responder".

## 2. Projeto ou GPT personalizado por área

Para um projeto (ex.: "Infra") ou um GPT:

1. Em **Instruções**, cole o `AGENTS.md` e uma linha: "Antes de responder, consulte o arquivo da skill que corresponde ao assunto."
2. Em **Arquivos/Conhecimento**, suba os `SKILL.md` da área (e a pasta `references/` quando houver). Ex.: Infra recebe `infra/skills/infra-redes/SKILL.md` e todos os `references/*.md`.

O ChatGPT não carrega skill sozinho por descrição como o Claude Code; por isso
o arquivo vai como conhecimento do projeto.

Se a sua conta já tiver **Skills** no ChatGPT, compacte a pasta da skill
(`SKILL.md` na raiz do zip) e envie por lá: o formato é o mesmo.

## 3. Codex (CLI, IDE, app)

O Codex lê o mesmo formato `SKILL.md`.

```bash
git clone https://github.com/luizhc06/skills ~/skills
mkdir -p ~/.agents/skills
for d in ~/skills/*/skills/*/; do ln -sfn "$d" ~/.agents/skills/$(basename "$d"); done
cp ~/skills/chatgpt/AGENTS.md ~/.codex/AGENTS.md
```

No Windows (PowerShell), troque o `ln` por cópia:

```powershell
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Get-ChildItem ~\skills\*\skills\* -Directory | ForEach-Object { Copy-Item $_.FullName "$HOME\.agents\skills\$($_.Name)" -Recurse -Force }
```

A doc do Codex lista `~/.agents/skills` como pasta do usuário (versões mais
antigas liam `~/.codex/skills`). Se uma skill não aparecer, reinicie o Codex e
peça `/skills` para conferir a lista.
