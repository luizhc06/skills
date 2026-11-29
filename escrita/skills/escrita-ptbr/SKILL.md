---
name: escrita-ptbr
description: Use when writing any text in Brazilian Portuguese for the Insurge or its owner, such as site copy, README, PR descriptions, commit messages, code comments, UI strings, messages to clients or documentation.
---

# Escrita em português do Brasil

Texto curto, direto e informal, como quem explica para um colega. Vale para
copy de site, README, PR, commit, comentário de código e texto de tela.

## Regras fixas

| Regra | Em vez de | Escreva |
|-------|-----------|---------|
| Sem travessão (—) nem meia-risca (–) como pontuação | "rápido — e barato" | "rápido e barato" / "rápido, e barato" / "rápido: e barato" |
| Frase curta, voz ativa | "Foi realizada a atualização" | "Atualizei" |
| Sem jargão de agência | "soluções disruptivas" | diga o que o software faz |
| Número e prova antes de adjetivo | "muito mais rápido" | "carrega em 0,8 s" (só se medido) |
| Nunca inventar dado | depoimento, preço, prazo, CNPJ, e-mail | deixe um marcador `[preencher]` e avise |

O travessão também some de listas e títulos. Para separar ideia, use vírgula,
dois-pontos, ponto ou parênteses. Antes de entregar, procure `—` e `–` no texto.

## Comentário de código

Comentário explica o **porquê** (a decisão, o caso real que motivou), nunca o
quê. Código e nomes em inglês; termo fiscal brasileiro não se traduz
(`NfeParser`, `CnpjRule`).

## Mensagem de commit e PR

- Commit: verbo no presente ou particípio, curto, em português ("Porta mais leve: paisagem pintada uma vez").
- PR: o que mudou, por quê, como testar, o que ficou de fora. Sem enfeite.

## Checagem final

1. Nenhum `—` ou `–` usado como pontuação.
2. Nenhum dado inventado.
3. Nenhum nome de cliente ou dado de terceiro que o dono não autorizou.
