# skills

Skills para o Claude (Claude Code, formato Agent Skills `SKILL.md`) e para o
ChatGPT/Codex, organizadas por área de trabalho: sites em Astro, Laravel e
documentos fiscais, Flutter, bots em Python, infraestrutura e redes, Linux,
Obsidian, Git e escrita.

Cada pasta de área é um plugin; dentro dela, `skills/<nome>/SKILL.md`.

## Instalar

### Claude Code (plugin)

```
/plugin marketplace add luizhc06/skills
/plugin install infra@luizhc06-skills
```

Troque `infra` pela área: `escrita`, `git-github`, `web`, `laravel-fiscal`,
`mobile`, `python-bots`, `infra`, `linux`, `obsidian`.

### Claude Code (cópia solta)

```bash
git clone https://github.com/luizhc06/skills ~/skills
mkdir -p ~/.claude/skills
for d in ~/skills/*/skills/*/; do ln -sfn "$d" ~/.claude/skills/$(basename "$d"); done
```

As regras globais de [`chatgpt/AGENTS.md`](chatgpt/AGENTS.md) também servem
como `~/.claude/CLAUDE.md`.

### ChatGPT e Codex

Veja [`chatgpt/instrucoes-chatgpt.md`](chatgpt/instrucoes-chatgpt.md):
instruções personalizadas, projetos/GPTs com os `SKILL.md` como conhecimento, e
instalação no Codex (`~/.codex/skills` + `~/.codex/AGENTS.md`).

## O que tem

Origem "própria" quer dizer escrita aqui, sob a [licença MIT](LICENSE) do repo.
Skills de terceiros foram copiadas sem alteração, com a licença original na
pasta. O commit indica a versão copiada.

### escrita

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [escrita-ptbr](escrita/skills/escrita-ptbr) | Português do Brasil direto, sem travessão, sem dado inventado, comentário que explica o porquê | própria | MIT |

### git-github

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [git-pr-fluxo](git-github/skills/git-pr-fluxo) | Branch, commit, PR que fica aberta até aprovar, `MSYS_NO_PATHCONV` no Git Bash, co-autoria de IA com e-mail conferido | própria | MIT |
| [github-profile-readme](git-github/skills/github-profile-readme) | README de perfil: o que o GitHub aceita, tema claro/escuro, seção dinâmica com Actions | própria | MIT |
| [gh-address-comments](git-github/skills/gh-address-comments) | Lê e resolve comentários de revisão da PR com `gh` | [openai/skills](https://github.com/openai/skills/tree/49f948f/skills/.curated/gh-address-comments) | Apache-2.0 |
| [gh-fix-ci](git-github/skills/gh-fix-ci) | Investiga check do GitHub Actions que falhou e propõe correção | [openai/skills](https://github.com/openai/skills/tree/49f948f/skills/.curated/gh-fix-ci) | Apache-2.0 |

### web

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [astro-best-practices](web/skills/astro-best-practices) | Padrões de Astro: estático primeiro, ilhas pequenas, acessibilidade | [incluud/astro-agent-skills](https://github.com/incluud/astro-agent-skills/tree/4b4355e/skills/astro-best-practices) | MIT |
| [content-collection](web/skills/content-collection) | Content collections com schema | [incluud/astro-agent-skills](https://github.com/incluud/astro-agent-skills/tree/4b4355e/skills/content-collection) | MIT |
| [astro-deploy](web/skills/astro-deploy) | Publicar Astro no Cloudflare Workers/Pages ou em hospedagem PHP compartilhada (SSH/SFTP, `.htaccess`) | própria | MIT |
| [design-holografico-insurge](web/skills/design-holografico-insurge) | Tokens e receitas do visual escuro/holográfico da Insurge e do Orbyta | própria | MIT |

### laravel-fiscal

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [fiscal-br-nfe-cte](laravel-fiscal/skills/fiscal-br-nfe-cte) | NF-e/CT-e em PHP: chave de acesso, cStat, eventos, CNPJ alfanumérico de 2026, dinheiro sem float, XML sem XXE | própria | MIT |

### mobile

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [flutter-apply-architecture-best-practices](mobile/skills/flutter-apply-architecture-best-practices) | Arquitetura em camadas (UI, lógica, dados) | [flutter/skills](https://github.com/flutter/skills/tree/ff6d472/skills) | BSD-3-Clause |
| [flutter-add-widget-test](mobile/skills/flutter-add-widget-test) | Teste de widget com `WidgetTester` | flutter/skills | BSD-3-Clause |
| [flutter-fix-layout-issues](mobile/skills/flutter-fix-layout-issues) | `RenderFlex overflowed`, viewport sem limite | flutter/skills | BSD-3-Clause |
| [dart-run-static-analysis](mobile/skills/dart-run-static-analysis) | `dart analyze` e `dart fix --apply` | flutter/skills | BSD-3-Clause |
| [dart-resolve-package-conflicts](mobile/skills/dart-resolve-package-conflicts) | `pub get` com conflito de versão | flutter/skills | BSD-3-Clause |

### python-bots

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [discord-py-bot](python-bots/skills/discord-py-bot) | discord.py 2.x: slash commands, cogs, `defer`, limite de 2000 caracteres, LLM via API compatível com OpenAI (NVIDIA NIM) | própria | MIT |
| [docker-vm-deploy](python-bots/skills/docker-vm-deploy) | Compose em VM Linux, Oracle Cloud ARM, volumes, logs, diagnóstico | própria | MIT |

### infra

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [infra-redes](infra/skills/infra-redes) | Regras de segurança para mexer em equipamento e uma referência por ferramenta: Zabbix, Grafana, UniFi, Proxmox VE, pfSense, FortiGate, OpenVPN, Asterisk/Issabel, GLPI | própria | MIT |

### linux

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [cachyos-niri](linux/skills/cachyos-niri) | pacman/paru, kernels e NVIDIA no CachyOS, `config.kdl` do niri, Noctalia, screencast e Xwayland | própria | MIT |

### obsidian

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [obsidian-markdown](obsidian/skills/obsidian-markdown) | Wikilinks, embeds, callouts, propriedades | [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills/tree/9c9560a/plugins/obsidian/skills) | MIT |
| [obsidian-bases](obsidian/skills/obsidian-bases) | Arquivos `.base` (visões, filtros, fórmulas) | kepano/obsidian-skills | MIT |
| [json-canvas](obsidian/skills/json-canvas) | Arquivos `.canvas` | kepano/obsidian-skills | MIT |
| [obsidian-cli](obsidian/skills/obsidian-cli) | Controlar o cofre pela CLI do Obsidian | kepano/obsidian-skills | MIT |
| [defuddle](obsidian/skills/defuddle) | Página web para Markdown limpo | kepano/obsidian-skills | MIT |

### chatgpt

| Arquivo | O que faz |
|---------|-----------|
| [AGENTS.md](chatgpt/AGENTS.md) | Regras globais para Codex (`~/.codex/AGENTS.md`), projetos do ChatGPT e Claude Code (`CLAUDE.md`) |
| [instrucoes-chatgpt.md](chatgpt/instrucoes-chatgpt.md) | Como usar as skills no ChatGPT e instalar no Codex |

## Melhor instalar direto da fonte

Estas cobrem bem o que falta e se atualizam sozinhas pelo marketplace, então
não foram copiadas:

| O quê | Como instalar | Cobre |
|-------|---------------|-------|
| [obra/superpowers](https://github.com/obra/superpowers) (MIT) | `/plugin marketplace add obra/superpowers` | TDD, debug sistemático, planos, revisão, worktrees |
| [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0) | `/plugin marketplace add anthropics/skills` | docx, xlsx, pptx, pdf, frontend-design, mcp-builder, webapp-testing, skill-creator |
| [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) (Apache-2.0) | já vem no Claude Code | frontend-design, feature-dev, code-simplifier, claude-security |
| Laravel | `/plugin marketplace add laravel/agent-skills` e [laravel/boost](https://github.com/laravel/boost) (MIT) no projeto | Laravel, Livewire, Pest, guidelines por versão |
| Cloudflare | `/plugin marketplace add cloudflare/skills` | wrangler, Workers, Durable Objects, Pages |
| [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) | `/plugin marketplace add kepano/obsidian-skills` | a versão mais nova do que está em `obsidian/` |
| [flutter/skills](https://github.com/flutter/skills) | ver README da fonte | as demais skills de Flutter e Dart |
