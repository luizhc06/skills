---
name: datas-e-fuso
description: Use when storing, converting, comparing or displaying dates and times in Brazilian systems with PHP, MySQL/MariaDB and JavaScript, especially when a webhook, spreadsheet or API sends a time without time zone, or when a date lands on the wrong day.
---

# Datas, horas e fuso

Caso que motivou: um webhook mandava horário sem indicação de fuso, o sistema
leu como local e gravou tudo com 3 horas de diferença. A data de entrega caía no
dia errado.

## Regras

- Guarde em UTC (ou com offset). Converta só na borda: ao entrar e ao exibir.
- Horário que chega sem offset (webhook, planilha, API): ache o fuso do emissor
  na documentação e **confirme com um evento real de horário conhecido** antes de
  gravar. Sem confirmação, não grave.
- No Brasil use o nome IANA (`America/Sao_Paulo`), nunca offset escrito à mão.
  Não há horário de verão desde 2019, mas datas antigas têm (em 2018-12-01 São
  Paulo era -02:00). Há estados em outros fusos: Manaus e Cuiabá (-04:00), Rio
  Branco (-05:00), Noronha (-02:00).
- "Dia" de negócio (corte, prazo, relatório por dia) se calcula no fuso local,
  nunca em UTC. Às 22h30 do dia 29 em São Paulo já é dia 30 em UTC.

## PHP

Use `DateTimeImmutable` com `DateTimeZone` explícito. Sem ele, vale o fuso padrão
do PHP, que muda de servidor para servidor.

```php
$sp  = new DateTimeZone('America/Sao_Paulo');
$loc = new DateTimeImmutable('2026-11-29 10:00:00', $sp);
echo $loc->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d H:i:s'); // 2026-11-29 13:00:00
$utc = new DateTimeImmutable('2026-11-29T13:00:00Z');
echo $utc->setTimezone($sp)->format(DATE_ATOM); // 2026-11-29T10:00:00-03:00
```

Armadilha: `strtotime()` e `date()` dependem de `date.timezone` e de
`date_default_timezone_set()`. A mesma string dá timestamps diferentes:

```php
date_default_timezone_set('UTC');             echo strtotime('2026-11-29 10:00:00'); // 1795946400
date_default_timezone_set('America/Sao_Paulo'); echo strtotime('2026-11-29 10:00:00'); // 1795957200
```

## MySQL / MariaDB

- `DATETIME` não guarda fuso e não converte pelo `time_zone` da sessão. Grave a
  string **sem offset**, já no fuso combinado: com offset (`'... 10:00:00-03:00'`)
  o MariaDB 11.4 recusa (erro 1292) e o MySQL 8.0.19 ou mais novo converte para
  o fuso da sessão.
- `TIMESTAMP` converte de/para UTC pelo `time_zone` da sessão. A mesma coluna
  mostra horas diferentes em sessões com `time_zone` diferente.
- Decida uma convenção (ex.: `DATETIME` sempre em UTC) e escreva no schema.
- `CONVERT_TZ(dt, 'UTC', 'America/Sao_Paulo')` com nome de fuso devolve `NULL`
  se as tabelas de fuso do servidor não estiverem carregadas. Confira antes:
  `SELECT CONVERT_TZ('2026-11-29 13:00:00','UTC','America/Sao_Paulo');`

## JavaScript

```js
new Date('2026-11-29')       // 2026-11-29T00:00:00.000Z (meia-noite UTC)
new Date('2026-11-29T00:00') // meia-noite local (em São Paulo: 03:00Z)
```

- `toISOString()` é sempre UTC. `new Date(2026, 10, 29, 22, 0).toISOString().slice(0, 10)`
  em São Paulo dá `2026-11-30`: não use para obter a data local.
- Para exibir e para pegar o dia local, passe o fuso:

```js
const d = new Date('2026-11-30T01:30:00Z');
new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo',
  dateStyle: 'short', timeStyle: 'short' }).format(d); // 29/11/2026, 22:30
new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(d); // 2026-11-29
```

## Dado já gravado errado

Com ok do dono, nesta ordem:

1. Corrija a origem primeiro, para não gravar errado outra vez.
2. Conte as linhas afetadas (`SELECT COUNT(*) ... WHERE <critério exato>`).
3. Copie essas linhas para uma tabela de cópia (como em `banco-mudanca-segura`).
4. Calcule o valor novo **a partir da cópia** e mexa só em quem ainda está igual a ela:

```sql
UPDATE pedidos p JOIN bkp_pedidos b ON b.id = p.id
SET p.entregue_em = b.entregue_em + INTERVAL 3 HOUR
WHERE p.entregue_em = b.entregue_em;
```

5. Conte e amostre de novo e compare com o passo 2.

Assim, rodar duas vezes não desloca duas vezes: a segunda afeta 0 linhas.
`INTERVAL` fixo só vale se todo o período tem o mesmo offset e o sentido do erro
foi confirmado com um caso real. Se há data com horário de verão (em São Paulo,
até fevereiro de 2019), converta pelo nome do fuso, com `CONVERT_TZ` (precisa
das tabelas de fuso) ou na aplicação.

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| Tudo 3 h adiantado ou atrasado | horário sem offset lido no fuso errado | confirmar o fuso do emissor com evento real |
| Entrega no dia seguinte ou anterior | dia calculado em UTC | converter para o fuso local antes de cortar o dia |
| Timestamps diferentes por servidor | `strtotime()`/`date()` sem fuso fixo | `DateTimeImmutable` com `DateTimeZone` |
| `CONVERT_TZ` devolve `NULL` | tabelas de fuso não carregadas | carregar as tabelas ou converter no PHP |
| `new Date('2026-11-29')` mostra dia 28 | é UTC; local em -03:00 é 21h do dia 28 | usar `T00:00` ou `Intl` com `timeZone` |
| Hora errada em 2018 | offset fixo -03:00 | nome IANA (havia verão) |
