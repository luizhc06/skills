<p align="center">
  <img src="assets/banner.svg" alt="skills: Claude Code, ChatGPT e Codex" width="100%">
</p>

<p align="center">
  <a href="#instalar"><img alt="Claude Code" src="https://img.shields.io/badge/Claude%20Code-D97757?style=for-the-badge&logo=claude&logoColor=white"></a>
  <a href="chatgpt/instrucoes-chatgpt.md"><img alt="ChatGPT" src="https://img.shields.io/badge/ChatGPT-10A37F?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik00IDVoMTZ2MTFIOWwtNSA0eiIvPjxwYXRoIGQ9Ik04IDEwaDhNOCAxM2g1Ii8%2BPC9zdmc%2B&logoColor=white"></a>
  <a href="chatgpt/instrucoes-chatgpt.md#3-codex-cli-ide-app"><img alt="Codex" src="https://img.shields.io/badge/Codex-4B5563?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxNiIgcng9IjIiLz48cGF0aCBkPSJNNyA5bDMgMy0zIDNNMTMgMTVoNCIvPjwvc3ZnPg%3D%3D&logoColor=white"></a>
  <a href="https://agentskills.io/specification"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-7224FB?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02IDNoOGw0IDR2MTRINnoiLz48cGF0aCBkPSJNOSAxMmg2TTkgMTZoNiIvPjwvc3ZnPg%3D%3D&logoColor=white"></a>
</p>
<p align="center">
  <img alt="31 skills" src="https://img.shields.io/badge/skills-31-7224FB?style=for-the-badge&labelColor=030308">
  <a href="SEGURANCA.md"><img alt="Auditado" src="https://img.shields.io/badge/seguran%C3%A7a-auditado-D075EF?style=for-the-badge&labelColor=030308"></a>
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-B895FF?style=for-the-badge&labelColor=030308"></a>
</p>

<p align="center">
  <a href="#instalar">Instalar</a> ·
  <a href="#escrita">Escrita</a> ·
  <a href="#git-e-github">Git</a> ·
  <a href="#desenvolvimento">Dev</a> ·
  <a href="#design-e-gráficos">Design</a> ·
  <a href="#web">Web</a> ·
  <a href="#laravel-e-fiscal">Fiscal</a> ·
  <a href="#mobile">Mobile</a> ·
  <a href="#bots-e-deploy">Bots</a> ·
  <a href="#infra-e-redes">Infra</a> ·
  <a href="#linux">Linux</a> ·
  <a href="#obsidian">Obsidian</a> ·
  <a href="SEGURANCA.md">Segurança</a>
</p>

Skills para o Claude (Claude Code, formato Agent Skills `SKILL.md`) e para o
ChatGPT e o Codex, organizadas por área de trabalho. Cada pasta de área é um
plugin; dentro dela fica `skills/<nome>/SKILL.md`. Tudo que entrou aqui foi
auditado: origem, licença, scripts e instruções ([SEGURANCA.md](SEGURANCA.md)).

## Instalar

**Claude Code** (plugin):

```
/plugin marketplace add luizhc06/skills
/plugin install infra@luizhc06-skills
```

Troque `infra` pela área: `escrita`, `git-github`, `desenvolvimento`, `design`,
`web`, `laravel-fiscal`, `mobile`, `python-bots`, `infra`, `linux`, `obsidian`.
Testado: os 9 plugins da primeira leva instalam e as 24 skills deles aparecem
(`claude plugin details <área>@luizhc06-skills`). `desenvolvimento` e `design`
passaram no `claude plugin validate`; a instalação real deles ainda não foi testada.

**Codex** (Linux/macOS; no Windows veja o [passo a passo](chatgpt/instrucoes-chatgpt.md#3-codex-cli-ide-app)):

```bash
git clone https://github.com/luizhc06/skills ~/skills
mkdir -p ~/.agents/skills
for d in ~/skills/*/skills/*/; do ln -sfn "$d" ~/.agents/skills/$(basename "$d"); done
```

**ChatGPT**: cole o [`AGENTS.md`](chatgpt/AGENTS.md) nas instruções personalizadas e
suba os `SKILL.md` da área como arquivos do projeto ou do GPT
([passo a passo](chatgpt/instrucoes-chatgpt.md)).

Sem plugin, no Claude Code: o mesmo `for` acima trocando `~/.agents/skills` por
`~/.claude/skills`. As regras de [`chatgpt/AGENTS.md`](chatgpt/AGENTS.md)
também servem como `~/.claude/CLAUDE.md`.

## O que tem

Origem "própria" quer dizer escrita aqui, sob a [licença MIT](LICENSE).
Skills de terceiros foram copiadas sem alteração, com a licença original na
pasta; o link aponta para o commit copiado.

### Escrita

![Markdown][b-markdown] ![Português][b-ptbr]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [escrita-ptbr](escrita/skills/escrita-ptbr) | Português do Brasil direto, sem travessão, sem dado inventado, comentário que explica o porquê | própria | MIT |

### Git e GitHub

![Git][b-git] ![GitHub][b-github] ![GitHub Actions][b-actions]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [git-pr-fluxo](git-github/skills/git-pr-fluxo) | Branch, commit, PR que fica aberta até aprovar, `MSYS_NO_PATHCONV` no Git Bash, co-autoria de IA com e-mail conferido | própria | MIT |
| [github-profile-readme](git-github/skills/github-profile-readme) | README de perfil: o que o GitHub aceita, tema claro/escuro, seção dinâmica com Actions | própria | MIT |
| [gh-address-comments](git-github/skills/gh-address-comments) | Lê e resolve comentários de revisão da PR com `gh` | [openai/skills](https://github.com/openai/skills/tree/49f948f/skills/.curated/gh-address-comments) | Apache-2.0 |
| [gh-fix-ci](git-github/skills/gh-fix-ci) | Investiga check do GitHub Actions que falhou e propõe correção | [openai/skills](https://github.com/openai/skills/tree/49f948f/skills/.curated/gh-fix-ci) | Apache-2.0 |

### Desenvolvimento

![Agentes][b-agentes] ![MariaDB][b-mariadb] ![MySQL][b-mysql] ![PHP][b-php] ![JavaScript][b-js] ![Chrome][b-chrome]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [orquestrar-agentes](desenvolvimento/skills/orquestrar-agentes) | Um orquestrador no modelo mais forte e agentes baratos em paralelo: quem faz o quê, pedido fechado, opinião cruzada entre famílias, relatório de agente como hipótese | própria | MIT |
| [banco-mudanca-segura](desenvolvimento/skills/banco-mudanca-segura) | MariaDB/MySQL em produção: só mudança aditiva, `ALGORITHM`/`LOCK` para o banco recusar a mudança que travaria a tabela, `UPDATE` em massa com cópia dentro da transação, migrations do Laravel | própria | MIT |
| [datas-e-fuso](desenvolvimento/skills/datas-e-fuso) | Guardar em UTC, horário sem offset de webhook, `America/Sao_Paulo`, `DATETIME` x `TIMESTAMP`, armadilhas de `strtotime` e `new Date`, dia de negócio no fuso local | própria | MIT |
| [conferir-tela-headless](desenvolvimento/skills/conferir-tela-headless) | Foto da página em tamanho de computador e de celular com o Chrome sem janela, HTML depois dos scripts, o que olhar na foto | própria | MIT |

### Design e gráficos

![Canvas][b-canvas] ![SVG][b-svg] ![Acessibilidade][b-a11y]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [interface-enxuta](design/skills/interface-enxuta) | Tela que se entende sem ajuda: texto antes de etiqueta, uma cor de destaque, sem cara de feito por máquina, público mais velho, os cinco estados, checagem final | própria | MIT |
| [graficos-dados](design/skills/graficos-dados) | Forma do gráfico pela tarefa, título que conclui, cor por série, um eixo só, impressão em preto e branco com hachura, barra em SVG sem biblioteca | própria | MIT |
| [ascii-canvas](design/skills/ascii-canvas) | Arte ASCII animada sem pesar: grade em pixel físico, atlas de glifos, camada parada, viva e de sprites, como medir o quadro | própria | MIT |

O visual de marca da Insurge fica em [Web](#web) (`design-holografico-insurge`).

### Web

![Astro][b-astro] ![Cloudflare][b-cloudflare] ![PHP][b-php]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [astro-best-practices](web/skills/astro-best-practices) | Padrões de Astro: estático primeiro, ilhas pequenas, acessibilidade | [incluud/astro-agent-skills](https://github.com/incluud/astro-agent-skills/tree/4b4355e/skills/astro-best-practices) | MIT |
| [content-collection](web/skills/content-collection) | Content collections com schema | [incluud/astro-agent-skills](https://github.com/incluud/astro-agent-skills/tree/4b4355e/skills/content-collection) | MIT |
| [astro-deploy](web/skills/astro-deploy) | Publicar Astro no Cloudflare Workers/Pages ou em hospedagem PHP compartilhada (SSH/SFTP, `.htaccess`) | própria | MIT |
| [design-holografico-insurge](web/skills/design-holografico-insurge) | Tokens e receitas do visual escuro e holográfico da Insurge e do Orbyta | própria | MIT |

### Laravel e fiscal

![Laravel][b-laravel] ![PHP][b-php] ![NF-e e CT-e][b-nfe]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [fiscal-br-nfe-cte](laravel-fiscal/skills/fiscal-br-nfe-cte) | NF-e/CT-e em PHP: chave de acesso, cStat, eventos, CNPJ alfanumérico de 2026, dinheiro sem float, XML sem XXE | própria | MIT |

### Mobile

![Flutter][b-flutter] ![Dart][b-dart]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [flutter-apply-architecture-best-practices](mobile/skills/flutter-apply-architecture-best-practices) | Arquitetura em camadas (UI, lógica, dados) | [flutter/agent-plugins](https://github.com/flutter/agent-plugins/tree/ff6d472/skills) | BSD-3-Clause |
| [flutter-add-widget-test](mobile/skills/flutter-add-widget-test) | Teste de widget com `WidgetTester` | flutter/agent-plugins | BSD-3-Clause |
| [flutter-fix-layout-issues](mobile/skills/flutter-fix-layout-issues) | `RenderFlex overflowed`, viewport sem limite | flutter/agent-plugins | BSD-3-Clause |
| [dart-run-static-analysis](mobile/skills/dart-run-static-analysis) | `dart analyze` e `dart fix --apply` | flutter/agent-plugins | BSD-3-Clause |
| [dart-resolve-package-conflicts](mobile/skills/dart-resolve-package-conflicts) | `pub get` com conflito de versão | flutter/agent-plugins | BSD-3-Clause |

### Bots e deploy

![Python][b-python] ![Discord][b-discord] ![Docker][b-docker] ![Oracle Cloud][b-oracle] ![NVIDIA NIM][b-nvidia]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [discord-py-bot](python-bots/skills/discord-py-bot) | discord.py 2.x: slash commands, cogs, `defer`, limite de 2000 caracteres, LLM via API compatível com OpenAI (NVIDIA NIM) | própria | MIT |
| [docker-vm-deploy](python-bots/skills/docker-vm-deploy) | Compose em VM Linux, Oracle Cloud ARM, volumes, logs, diagnóstico | própria | MIT |

### Infra e redes

![Zabbix][b-zabbix] ![Grafana][b-grafana] ![UniFi][b-unifi] ![Proxmox][b-proxmox] ![pfSense][b-pfsense] ![FortiGate][b-fortinet] ![OpenVPN][b-openvpn] ![Asterisk][b-asterisk] ![GLPI][b-glpi]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [infra-redes](infra/skills/infra-redes) | Regras para mexer em equipamento sem se trancar fora e uma referência por ferramenta: [Zabbix](infra/skills/infra-redes/references/zabbix.md), [Grafana](infra/skills/infra-redes/references/grafana.md), [UniFi](infra/skills/infra-redes/references/unifi.md), [Proxmox VE](infra/skills/infra-redes/references/proxmox.md), [pfSense](infra/skills/infra-redes/references/pfsense.md), [FortiGate](infra/skills/infra-redes/references/fortinet.md), [OpenVPN](infra/skills/infra-redes/references/openvpn.md), [Asterisk/Issabel](infra/skills/infra-redes/references/asterisk.md), [GLPI](infra/skills/infra-redes/references/glpi.md) | própria | MIT |

### Linux

![CachyOS][b-cachyos] ![Arch Linux][b-arch] ![niri][b-niri] ![Noctalia][b-noctalia]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [cachyos-niri](linux/skills/cachyos-niri) | pacman/paru, kernels e NVIDIA no CachyOS, `config.kdl` do niri, Noctalia v4 e v5, screencast e Xwayland | própria | MIT |

### Obsidian

![Obsidian][b-obsidian]

| Skill | O que faz | Origem | Licença |
|-------|-----------|--------|---------|
| [obsidian-markdown](obsidian/skills/obsidian-markdown) | Wikilinks, embeds, callouts, propriedades | [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills/tree/9c9560a/plugins/obsidian/skills) | MIT |
| [obsidian-bases](obsidian/skills/obsidian-bases) | Arquivos `.base` (visões, filtros, fórmulas) | obsidianmd/obsidian-skills | MIT |
| [json-canvas](obsidian/skills/json-canvas) | Arquivos `.canvas` | obsidianmd/obsidian-skills | MIT |
| [obsidian-cli](obsidian/skills/obsidian-cli) | Controlar o cofre pela CLI do Obsidian | obsidianmd/obsidian-skills | MIT |
| [defuddle](obsidian/skills/defuddle) | Página web para Markdown limpo | obsidianmd/obsidian-skills | MIT |

### ChatGPT e Codex

![ChatGPT][b-chatgpt] ![Codex][b-codex]

| Arquivo | O que faz |
|---------|-----------|
| [AGENTS.md](chatgpt/AGENTS.md) | Regras globais para Codex (`~/.codex/AGENTS.md`), projetos do ChatGPT e Claude Code (`CLAUDE.md`) |
| [instrucoes-chatgpt.md](chatgpt/instrucoes-chatgpt.md) | Como usar as skills no ChatGPT e instalar no Codex |

## Recomendadas e segurança

Usamos também, instaladas direto da fonte e auditadas no commit indicado:
Anthropic Skills (inclusive as de design: `frontend-design`, `canvas-design`,
`algorithmic-art`, `theme-factory`), superpowers, Matt Pocock (`grill-me`, `tdd`,
`git-guardrails`), ponytail, impeccable, Cloudflare, Laravel, OWASP e as skills
defensivas da Trail of Bits. Detalhes, o que evitamos (como `find-skills`) e o
checklist para skill nova: **[SEGURANCA.md](SEGURANCA.md)**.

```bash
node scripts/checar-invisiveis.mjs .   # procura instrução escondida em caractere invisível
claude plugin validate .               # valida o marketplace
```

## Personalizar este README

- **Ícones e cores:** todos os badges estão definidos num bloco só, no fim deste arquivo (`[b-nome]: url`). Troque a cor (hex sem `#`) ou o `logo=` por qualquer nome do [Simple Icons](https://simpleicons.org). ChatGPT, Codex, Oracle, Zabbix, GLPI e NF-e usam ícones genéricos próprios (o Simple Icons não tem), embutidos em base64.
- **Banner:** [`assets/banner.svg`](assets/banner.svg), com as cores da Insurge (`#030308`, `#7224fb`, `#d075ef`, `#b895ff`). Edite o texto direto no SVG.
- **Nova skill:** crie `<area>/skills/<nome>/SKILL.md`, adicione em `.claude-plugin/marketplace.json`, passe pelo [checklist de segurança](SEGURANCA.md#antes-de-adicionar-uma-skill-nova) e ponha uma linha na tabela da área.

<p align="center"><sub>Feito pela <a href="https://insurge.space">Insurge</a> · LHCA COMÉRCIO LTDA</sub></p>

<!-- Badges: troque cor ou logo aqui. -->
[b-claude]: https://img.shields.io/badge/Claude%20Code-D97757?style=for-the-badge&logo=claude&logoColor=white
[b-chatgpt]: https://img.shields.io/badge/ChatGPT-10A37F?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik00IDVoMTZ2MTFIOWwtNSA0eiIvPjxwYXRoIGQ9Ik04IDEwaDhNOCAxM2g1Ii8%2BPC9zdmc%2B&logoColor=white
[b-codex]: https://img.shields.io/badge/Codex-4B5563?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxNiIgcng9IjIiLz48cGF0aCBkPSJNNyA5bDMgMy0zIDNNMTMgMTVoNCIvPjwvc3ZnPg%3D%3D&logoColor=white
[b-agentskills]: https://img.shields.io/badge/Agent%20Skills-7224FB?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02IDNoOGw0IDR2MTRINnoiLz48cGF0aCBkPSJNOSAxMmg2TTkgMTZoNiIvPjwvc3ZnPg%3D%3D&logoColor=white
[b-total]: https://img.shields.io/badge/skills-31-7224FB?style=for-the-badge&labelColor=030308
[b-auditado]: https://img.shields.io/badge/seguran%C3%A7a-auditado-D075EF?style=for-the-badge&labelColor=030308
[b-licenca]: https://img.shields.io/badge/licen%C3%A7a-MIT-B895FF?style=for-the-badge&labelColor=030308
[b-markdown]: https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white
[b-ptbr]: https://img.shields.io/badge/pt-BR-009C3B?style=for-the-badge&labelColor=030308
[b-git]: https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white
[b-github]: https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white
[b-actions]: https://img.shields.io/badge/Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white
[b-agentes]: https://img.shields.io/badge/Agentes-7224FB?style=for-the-badge&labelColor=030308
[b-mariadb]: https://img.shields.io/badge/MariaDB-003545?style=for-the-badge&logo=mariadb&logoColor=white
[b-mysql]: https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white
[b-js]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[b-chrome]: https://img.shields.io/badge/Chrome%20headless-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white
[b-canvas]: https://img.shields.io/badge/Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white
[b-svg]: https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black
[b-a11y]: https://img.shields.io/badge/Acessibilidade-D075EF?style=for-the-badge&labelColor=030308
[b-astro]: https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white
[b-cloudflare]: https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white
[b-php]: https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white
[b-laravel]: https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white
[b-nfe]: https://img.shields.io/badge/NF--e%20%C2%B7%20CT--e-2E7D32?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02IDNoOGw0IDR2MTRINnoiLz48cGF0aCBkPSJNOSAxMmg2TTkgMTZoNiIvPjwvc3ZnPg%3D%3D&logoColor=white
[b-flutter]: https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white
[b-dart]: https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white
[b-python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[b-discord]: https://img.shields.io/badge/discord.py-5865F2?style=for-the-badge&logo=discord&logoColor=white
[b-docker]: https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white
[b-oracle]: https://img.shields.io/badge/Oracle%20Cloud-C74634?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik03IDE4aDEwYTQgNCAwIDAgMCAuNS04QTYgNiAwIDAgMCA2IDlhNC41IDQuNSAwIDAgMCAxIDl6Ii8%2BPC9zdmc%2B&logoColor=white
[b-nvidia]: https://img.shields.io/badge/NVIDIA%20NIM-76B900?style=for-the-badge&logo=nvidia&logoColor=white
[b-zabbix]: https://img.shields.io/badge/Zabbix-D40000?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yIDEyaDRsMy03IDQgMTQgMy03aDYiLz48L3N2Zz4%3D&logoColor=white
[b-grafana]: https://img.shields.io/badge/Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white
[b-unifi]: https://img.shields.io/badge/UniFi-0559C9?style=for-the-badge&logo=ubiquiti&logoColor=white
[b-proxmox]: https://img.shields.io/badge/Proxmox-E57000?style=for-the-badge&logo=proxmox&logoColor=white
[b-pfsense]: https://img.shields.io/badge/pfSense-4B5563?style=for-the-badge&logo=pfsense&logoColor=white
[b-fortinet]: https://img.shields.io/badge/FortiGate-EE3124?style=for-the-badge&logo=fortinet&logoColor=white
[b-openvpn]: https://img.shields.io/badge/OpenVPN-EA7E20?style=for-the-badge&logo=openvpn&logoColor=white
[b-asterisk]: https://img.shields.io/badge/Asterisk-F68F1E?style=for-the-badge&logo=asterisk&logoColor=white
[b-glpi]: https://img.shields.io/badge/GLPI-1F5C8F?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0zIDdoMTh2M2EyIDIgMCAwIDAgMCA0djNIM3YtM2EyIDIgMCAwIDAgMC00eiIvPjxwYXRoIGQ9Ik0xNCA3djEwIiBzdHJva2UtZGFzaGFycmF5PSIyIDIiLz48L3N2Zz4%3D&logoColor=white
[b-cachyos]: https://img.shields.io/badge/CachyOS-00AA89?style=for-the-badge&logo=cachyos&logoColor=white
[b-arch]: https://img.shields.io/badge/Arch%20Linux-1793D1?style=for-the-badge&logo=archlinux&logoColor=white
[b-niri]: https://img.shields.io/badge/niri-5E4B8B?style=for-the-badge&logo=niri&logoColor=white
[b-noctalia]: https://img.shields.io/badge/Noctalia-3B2E5A?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxNiIgcng9IjIiLz48cGF0aCBkPSJNNyA5bDMgMy0zIDNNMTMgMTVoNCIvPjwvc3ZnPg%3D%3D&logoColor=white
[b-obsidian]: https://img.shields.io/badge/Obsidian-7C3AED?style=for-the-badge&logo=obsidian&logoColor=white
