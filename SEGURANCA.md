# Segurança e recomendadas

Uma skill roda com as mesmas permissões do agente: lê arquivos, roda comando,
acessa rede. Uma skill maliciosa pode roubar chave SSH, token ou `.env` com
três linhas de Markdown. Em 2026, a Snyk achou problema crítico em 13% das
skills de marketplaces abertos, e um estudo da USENIX confirmou 157 skills
maliciosas. Por isso nada entra aqui sem auditoria.

Auditoria feita em 29/11/2026.

## Como auditamos

Para cada fonte, no commit indicado:

1. **Todo script lido inteiro** (`.py`, `.sh`, `.js`, `.ps1`): o que executa, para onde manda dado.
2. **Busca por padrões de ataque**: download direto para o shell (`curl | sh`, `iex`), leitura de credencial (`~/.ssh`, `.aws`, `.npmrc`, carteira, cookies do navegador), código ofuscado (`eval(atob(...))`, base64), variável de ambiente enviada pela rede.
3. **Texto escondido**: caracteres invisíveis (largura zero, bidi, tags Unicode) e comentários HTML que dão ordem ao agente.
4. **Hooks** (`hooks.json`): o que roda sozinho ao abrir sessão ou editar arquivo.
5. **Instrução perigosa no Markdown**: mandar desligar sandbox, liberar firewall, apagar sem confirmar, instalar pacote de fonte duvidosa.
6. **Licença** que permita redistribuir.

## O que está neste repositório

| Fonte | Commit | Scripts | Resultado |
|-------|--------|---------|-----------|
| Skills próprias | este repo | nenhum | ✅ Sem script. Mandam não lidar com segredo, confirmar ação destrutiva e não abrir firewall. Revisadas também contra a documentação oficial (ver abaixo). |
| openai/skills: gh-address-comments, gh-fix-ci | 49f948f | 2 em Python | ✅ Só leitura pelo `gh` (comentários, checks, logs do Actions). Sem `shell=True`, sem rede fora do GitHub. Comentários e logs de PR são texto de terceiros: a skill pede para você escolher o que aplicar. ⚠️ O texto pede "permissões elevadas" e escopo `workflow` para o Codex; para ler PR basta o escopo `repo`. |
| flutter/agent-plugins (5 skills) | ff6d472 | nenhum | ✅ Só instruções. |
| obsidianmd/obsidian-skills (5 skills) | 9c9560a | nenhum | ✅ Só instruções. `defuddle` sugere `npm install -g defuddle`: o pacote é do próprio autor (kepano), MIT. ⚠️ `obsidian eval` roda JavaScript dentro do seu Obsidian; use só com código que você leu. Cuidado: o pacote npm `obsidian-cli` é de outra pessoa e **não** é o CLI oficial (o oficial vem com o app). |
| incluud/astro-agent-skills (2 skills) | 4b4355e | nenhum | ✅ Só instruções. |

Nenhum caractere invisível, nenhum comentário escondido com ordem, nenhum hook.

### Conferido na documentação oficial

| Ponto | Fonte |
|-------|-------|
| DV do CNPJ alfanumérico: módulo 11 com ASCII menos 48; emissão desde 31/07/2026 | [Receita Federal](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf), [Tecnoblog](https://tecnoblog.net/noticias/e-oficial-receita-federal-ja-emite-cnpj-com-letras-e-numeros/); código PHP testado com o exemplo oficial |
| `not_found_handling: "404-page"` no Workers | [Cloudflare](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/) |
| Screencast do niri exige `xdg-desktop-portal-gnome`; Xwayland integrado desde 25.08 | [wiki do niri](https://niri-wm.github.io/niri/Important-Software.html), [Xwayland](https://niri-wm.github.io/niri/Xwayland.html) |
| Comandos IPC do Noctalia v4 e v5 | [docs.noctalia.dev](https://docs.noctalia.dev/v5/ipc/) |
| Pasta de skills do Codex (`~/.agents/skills`) | [OpenAI](https://developers.openai.com/codex/skills) |
| SSL-VPN em modo túnel removida no FortiOS 7.6.3 | [Fortinet](https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/140089) |
| Cron do GLPI por `front/cron.php` | [GLPI](https://help.glpi-project.org/documentation/modules/configuration/crontasks) |

Corrigido na auditoria: a referência do pfSense sugeria `enableallowallwan`
para recuperar acesso (libera a WAN inteira). Saiu.

## Recomendadas (instale direto da fonte)

Auditadas pelo mesmo método. Não copiamos porque se atualizam pela fonte; ao
atualizar, confira o que mudou (ver "Fixar versão").

| Fonte | Licença | Commit auditado | Para quê | Resultado |
|-------|---------|-----------------|----------|-----------|
| [anthropics/skills](https://github.com/anthropics/skills) | Apache-2.0 por skill | e4bb5d9 | docx, xlsx, pptx, pdf, frontend-design, mcp-builder, webapp-testing, skill-creator | ✅ Oficial. Scripts locais de documento, sem hook, sem rede. |
| [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Apache-2.0 | (vem no Claude Code) | feature-dev, code-simplifier, claude-security | ✅ Oficial. |
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | 22f0b46 | TDD, debug sistemático, planos, revisão | ✅ Um hook ao abrir sessão que só injeta texto. Sem rede. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | bbadaa6 | `grill-me` (te entrevista antes de planejar), `tdd`, `diagnosing-bugs` | ✅ Só instruções e scripts pequenos. |
| ↳ `git-guardrails-claude-code` | MIT | bbadaa6 | hook que **bloqueia** `git push`, `reset --hard`, `clean -f`, `branch -D` | ✅ Recomendado para segurança. Bloqueia todo `push`, então o agente não abre PR sozinho; tire `git push` da lista se quiser esse fluxo. Precisa de `jq`. |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | MIT | ebd8654 | menos código, mesmo resultado | ✅ Grava um CSV local em `~/.config/ponytail/`. Webhook vem desligado e só aceita HTTPS. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | 89dd7ea | crítica e polimento de interface | ⚠️ Seguro, mas roda um binário nativo a cada edição (com checksum conferido), consulta `impeccable.style` ao começar um design novo e manda telemetria anônima por padrão. Desligue com `DO_NOT_TRACK=1` ou `npx impeccable telemetry off`. |
| [cloudflare/skills](https://github.com/cloudflare/skills) | Apache-2.0 | ff191de | wrangler, Workers, Pages, Durable Objects | ✅ Oficial. |
| [laravel/agent-skills](https://github.com/laravel/agent-skills) | sem licença declarada | de6d37a | Laravel, Cloud, Nightwatch | ✅ Oficial. Use pelo marketplace; não copie (sem licença). |
| [agamm/claude-code-owasp](https://github.com/agamm/claude-code-owasp) | MIT | 1ae29cb | revisão de segurança OWASP Top 10, ASVS, LLM Top 10 | ✅ Defensiva. |
| [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills), [flutter/agent-plugins](https://github.com/flutter/agent-plugins), [openai/skills](https://github.com/openai/skills) | MIT, BSD-3, Apache-2.0 | ver tabela acima | versões mais novas do que está aqui | ✅ Oficiais. |
| [trailofbits/skills](https://github.com/trailofbits/skills) | CC-BY-SA-4.0 | 149d7b2 | auditoria de código | ⚠️ Só estas: `insecure-defaults`, `supply-chain-risk-auditor`, `static-analysis`, `differential-review`, `semgrep-rule-creator`. Ver "Evitamos". |

Instalar no Claude Code:

```
/plugin marketplace add anthropics/skills
/plugin marketplace add obra/superpowers
/plugin marketplace add cloudflare/skills
/plugin marketplace add laravel/agent-skills
```

## Evitamos

| O quê | Por quê |
|-------|---------|
| `find-skills` e `npx skills add` direto do registro aberto (skills.sh) | O agente procura e instala skill de qualquer autor sem revisão. É o caminho dos ataques documentados: [Snyk](https://research.snyk.io/blog/agent-skills-threat-landscape/), campanha com 1.184 skills falsas, e a troca do conteúdo depois da aprovação ("bait-and-switch", [Orca](https://orca.security/?p=71975)). |
| trailofbits: `burpsuite-project-parser`, `firebase-apk-scanner` | Voltadas a pentest de app e sistema de terceiros. Não é nosso uso. |
| trailofbits: `gh-cli`, `modern-python` | Instalam *shims* no PATH que interceptam seus comandos `gh`, `pip`, `python`. Não é malicioso, mas muda o sistema sem você ver. |
| vercel-labs/agent-skills: arquivos `.zip` e `vercel-cli-with-tokens` | `.zip` dentro do repo não dá para revisar pelo GitHub; a outra lida com token. As pastas `react-best-practices` e `web-design-guidelines` (sem zip) são seguras. |
| Listas "awesome-claude-skills" | São índices de terceiros sem revisão nem licença. Servem para descobrir, não para instalar direto. |

## Fixar versão

`/plugin marketplace add dono/repo` segue a branch principal: se o autor
mudar o repo amanhã, você recebe a mudança sem revisão. Para o que importa:

- Prefira copiar a skill num commit auditado, como este repo faz (o commit está na tabela).
- Ao atualizar um plugin, olhe o diff da fonte antes (`git log -p <commit-auditado>..HEAD -- <pasta>`).
- Desconfie de update que adiciona script, hook ou pedido de rede onde antes só havia texto.

## Antes de adicionar uma skill nova

- [ ] Autor conhecido ou organização oficial; repositório com histórico.
- [ ] Licença que permite redistribuir (MIT, Apache-2.0, BSD). Sem licença: só recomendar, nunca copiar.
- [ ] Todo script lido. Nenhum `curl | sh`, `eval` de texto baixado, leitura de `~/.ssh`/`.env`/cookies, envio de variável de ambiente.
- [ ] Sem hook, ou hook lido e entendido.
- [ ] Sem caractere invisível (largura zero U+200B a U+200F, bidi U+202A a U+202E, U+2060 a U+2064, BOM U+FEFF, tags U+E0000 a U+E007F). O script `scripts/checar-invisiveis.mjs` faz essa busca.
- [ ] Nenhuma instrução para desligar sandbox, liberar firewall, pular confirmação ou mandar dado para fora.
- [ ] O que a skill ensina confere com a documentação oficial.
- [ ] Commit registrado na tabela.
