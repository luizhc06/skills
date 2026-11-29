---
name: interface-enxuta
description: Use when designing, building or reviewing any screen, dashboard, form or landing page, especially when the result looks generic, crowded or machine-made, or when the audience includes older or non-technical people.
---

# Interface enxuta

Tela boa é a que a pessoa entende sem ajuda. O que não serve à tarefa da tela
sai. Vale para site, painel interno, formulário e página de venda.

## Antes de desenhar

Responda em uma linha cada. Se não souber, pergunte ao dono antes de abrir o editor.

1. Quem usa, em que aparelho e com que pressa?
2. Qual é a **única** tarefa desta tela?
3. O que dá para tirar sem a pessoa sentir falta?

## Regras

| Regra | Em vez de | Faça |
|-------|-----------|------|
| Texto antes de etiqueta | selo, ícone e cor para dizer "atrasado" | a frase "Atrasado há 3 dias" |
| Uma cor de destaque | quatro cores disputando atenção | neutros e um acento, usado só no que pede ação |
| Um protagonista por tela | três blocos do mesmo tamanho | um elemento maior, o resto em apoio |
| Hierarquia por tamanho, peso e espaço | caixa, borda e sombra em tudo | cartão só no que é mesmo um objeto separado |
| Conteúdo real | lorem ipsum, número redondo, depoimento inventado | o texto e o dado de verdade, ou `[preencher]` |
| Benefício antes de recurso | "motor de regras configurável" | "avisa o cliente sozinho quando o pedido sai" |
| Densidade pelo uso | painel de uso diário com letras gigantes | uso diário pede mais linhas por tela; página de venda pede respiro |

## Cara de feito por máquina

Corte quando aparecer sem motivo: gradiente roxo em fundo claro, emoji no
título, três cartões iguais com ícone em cima, vidro fosco em toda superfície,
brilho em todo hover, selo "novo" espalhado, seção de números que ninguém mediu,
texto centralizado em parágrafo longo. Nenhum deles é proibido: o problema é
aparecer por hábito. Cada efeito precisa de um motivo que caiba numa frase.

## Público mais velho ou leigo

- Corpo de texto em 18 px ou mais, nunca cinza claro sobre branco.
- Botão diz o que acontece ("Pedir orçamento"), nunca só um ícone.
- Alvo de toque de 44 px, com espaço entre um e outro.
- Uma pergunta por passo no formulário, com o erro explicado ao lado do campo.
- Nada some sozinho: aviso fica até a pessoa fechar.
- Palavra do dia a dia no lugar do termo técnico.

## Estados

Toda tela tem cinco, e o vazio é o primeiro que o usuário novo vê: vazio (diga o
que fazer para preencher), carregando, com dado, erro (o que houve e como
resolver) e sucesso (o que acontece agora).

## Checagem final

1. Em 375 px de largura nada rola de lado e nada fica cortado.
2. Contraste (WCAG 2.2 AA): 4,5:1 no texto comum. 3:1 só em texto grande (24 px ou mais, ou 18,67 px em negrito) e em ícone ou borda sem os quais não se identifica o controle ou o estado dele.
3. Dá para usar só com o teclado, e o foco aparece (`:focus-visible`).
4. `prefers-reduced-motion: reduce` recebe a versão parada.
5. Tema claro e escuro definidos por variável, sem cor escrita direto no componente.
6. Tire a cor (escala de cinza): a hierarquia continua de pé?
7. Leia só os títulos e os botões: dá para entender a tela?

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| "Está poluído" | tudo com o mesmo peso | escolha o protagonista e rebaixe o resto |
| "Parece template" | efeito por hábito e texto genérico | conteúdo real e um detalhe que só este assunto teria |
| Ninguém acha o botão | acento usado em enfeite | acento só na ação principal |
| Bonito no computador, quebrado no celular | largura fixa e `min-width` | grade que empilha, medidas relativas |
| Usuário liga para perguntar | termo técnico e ícone sem rótulo | frase completa na tela |

Combina com `graficos-dados` (números na tela) e, se houver identidade de marca,
com a skill dela (por exemplo `design-holografico-insurge`).
