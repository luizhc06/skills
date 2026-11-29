---
name: banco-mudanca-segura
description: Use when changing a production MariaDB or MySQL database (ALTER TABLE, bulk UPDATE or DELETE, Laravel migrations), so no data is lost and no table stays locked.
---

# Mudança segura no banco de produção

## Regras

- Só mudança **aditiva**: coluna nova (nullable ou com `DEFAULT`), tabela nova, índice novo.
- Nunca `DROP TABLE`, `DROP COLUMN` ou `TRUNCATE` em produção sem ok explícito do dono.
- Para remover algo, expanda e contraia, em mudanças separadas: adicione o novo, migre os dados, pare de usar o antigo, e só então apague.
- Antes de rodar em produção, mostre ao dono o SQL e o número de linhas afetadas. Espere o ok.

## ALTER sem travar

Peça o algoritmo e o lock explicitamente. Se o banco não consegue cumprir, ele
recusa com erro em vez de travar a tabela.

```sql
SET SESSION lock_wait_timeout = 5;
ALTER TABLE pedidos ADD COLUMN obs VARCHAR(200) NULL, ALGORITHM=INSTANT;
ALTER TABLE pedidos ADD INDEX idx_status (status), ALGORITHM=INPLACE, LOCK=NONE;
```

- Erro de algoritmo ou de lock é o banco protegendo você. Não tire a cláusula para "fazer passar": repense a mudança.
- Enquanto o `ALTER` espera o metadata lock, as consultas novas na tabela fazem fila atrás dele, mesmo com `LOCK=NONE`. `lock_wait_timeout` baixo limita essa fila a poucos segundos: o `ALTER` desiste (erro 1205, `Lock wait timeout exceeded`) e você tenta de novo depois.
- Transação longa aberta (inclusive esquecida em outra conexão) segura metadata lock. Confira antes: `SHOW PROCESSLIST;` e `SELECT * FROM information_schema.innodb_trx;`.

## UPDATE e DELETE em massa

1. Conte com o mesmo `WHERE` que vai usar.
2. Crie a tabela de cópia vazia, antes da transação (`CREATE TABLE` encerra a transação aberta).
3. Dentro de uma transação, copie as linhas com `FOR UPDATE` (ficam travadas até o fim) e altere com o mesmo `WHERE`.
4. Copiadas, alteradas e contagem batem? `COMMIT`. Senão, `ROLLBACK`.

```sql
SELECT COUNT(*) FROM pedidos WHERE status = 'velho';
CREATE TABLE bkp_pedidos_velho LIKE pedidos;
START TRANSACTION;
INSERT INTO bkp_pedidos_velho SELECT * FROM pedidos WHERE status = 'velho' FOR UPDATE;
SELECT ROW_COUNT();   -- copiadas
UPDATE pedidos SET status = 'arquivado' WHERE status = 'velho';
SELECT ROW_COUNT();   -- alteradas
```

Cópia feita fora da transação deixa brecha: entre a cópia e o `UPDATE`, uma linha
pode entrar no critério e ser alterada sem cópia. Só vale em tabela InnoDB; em
MyISAM não existe `ROLLBACK`.

Com muitas linhas, faça em lotes pela chave primária, uma transação por lote,
com a mesma faixa na cópia e no `UPDATE`:

```sql
... WHERE status = 'velho' AND id BETWEEN 1 AND 5000 FOR UPDATE;
... WHERE status = 'velho' AND id BETWEEN 1 AND 5000;
```

Apague a tabela de cópia só depois de o dono confirmar que está tudo certo.

## Migrations do Laravel

- Nunca rode `migrate:fresh`, `migrate:refresh` ou `db:wipe` fora de desenvolvimento.
- Migration que já rodou não se edita. Crie uma nova.
- `down()` não apaga coluna nem tabela com dado. Se não há volta sem perda, o `down()` **lança exceção**. Vazio é pior: o Laravel tira a migration do histórico, a coluna fica, e o próximo `migrate` tenta criar de novo.
- `Schema::table()` monta o `ALTER` sem pedir algoritmo, e o banco pode reconstruir a tabela. Em tabela grande, escreva o `ALTER`.
- Use `php artisan migrate --pretend` para ver o SQL e mostrar ao dono antes de rodar.

```php
public function up(): void
{
    DB::statement('SET SESSION lock_wait_timeout = 5');
    DB::statement('ALTER TABLE pedidos ADD COLUMN obs VARCHAR(200) NULL AFTER status, ALGORITHM=INSTANT');
}

public function down(): void
{
    throw new RuntimeException('Sem volta segura: crie uma migration corretiva.');
}
```

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| `ALTER` fica parado e o sistema trava atrás dele | esperando metadata lock de transação aberta | `lock_wait_timeout` baixo, ache e feche a transação, tente de novo |
| Erro 1846, `ALGORITHM=INSTANT is not supported. Reason: ...` | essa mudança não cabe nesse algoritmo (trocar o tipo da coluna, por exemplo, só com cópia da tabela) | tente `INPLACE, LOCK=NONE`; se também recusar, agende janela com o dono |
| `UPDATE` afetou mais linhas que a contagem | `WHERE` diferente do `SELECT COUNT` | `ROLLBACK` e compare os dois `WHERE` |
| Coluna `NOT NULL` nova sem `DEFAULT`: o `ALTER` passa e os `INSERT` antigos quebram (erro 1364) | código antigo ainda não conhece a coluna | nullable ou com `DEFAULT`, ajuste o código, endureça depois |
| Dado sumiu após `migrate:rollback` | `down()` apagava a coluna | `down()` não destrutivo, restaure da cópia ou do backup |
| `migrate` falha com coluna duplicada depois de um rollback | `down()` vazio tirou a migration do histórico e a coluna ficou | `down()` que lança exceção |
| Migration editada e produção diverge | edição de arquivo que já rodou | reverta a edição e crie migration nova |

Testado no MariaDB 11.4. No MySQL a ideia é a mesma, mas o que cabe em `INSTANT`
muda de versão para versão: rode antes numa cópia.
