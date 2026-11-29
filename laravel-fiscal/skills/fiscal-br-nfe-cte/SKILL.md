---
name: fiscal-br-nfe-cte
description: Use when parsing, validating or storing Brazilian fiscal documents and identifiers in PHP or Laravel, such as NF-e, NFC-e, CT-e or MDF-e XML, chave de acesso, protocolo, cStat, eventos de cancelamento, CPF or CNPJ (including the 2026 alphanumeric CNPJ).
---

# Documentos fiscais brasileiros (NF-e, CT-e, CNPJ)

## Regras que não se negociam

- **Situação não está só no XML.** O `nfeProc` traz a autorização (`cStat` 100), mas cancelamento e outros eventos chegam depois, em XML de evento separado. Guarde a situação em coluna própria, atualizada por evento ou consulta; nunca derive só do XML original.
- **Histórico só insere.** Mudança de situação vira linha nova (quem, quando, origem), nunca `UPDATE` que apaga a anterior.
- **Dinheiro nunca em float.** `decimal(15,2)` no banco, string ou BCMath no PHP (`bcadd`, `bcmul`), cast `decimal:2` no Eloquent.
- **CNPJ é string**, não inteiro: tem zero à esquerda e, desde julho de 2026, letras.
- Termo fiscal não se traduz no código: `NfeParser`, `CteXmlParser`, `CnpjRule`.
- Dado de cliente (XML, CNPJ, valores) mora no banco da empresa e nunca vai para repositório público ou fixture versionada. Fixture usa dado fictício.

## Chave de acesso (44 dígitos)

| Posição | Campo |
|---------|-------|
| 1-2 | cUF (código IBGE da UF) |
| 3-6 | AAMM da emissão |
| 7-20 | CNPJ/CPF do emitente |
| 21-22 | modelo: 55 NF-e, 65 NFC-e, 57 CT-e, 67 CT-e OS, 58 MDF-e |
| 23-25 | série |
| 26-34 | número |
| 35 | tpEmis |
| 36-43 | código numérico |
| 44 | DV módulo 11 |

```php
// Módulo 11 com pesos 2..9 da direita para a esquerda; resto 0 ou 1 vira 0.
// Serve para a chave e para cada DV do CNPJ (valor do caractere = ord - 48,
// o que deixa os dígitos iguais e cobre as letras do CNPJ alfanumérico).
function mod11(string $base): int
{
    $soma = 0; $peso = 2;
    for ($i = strlen($base) - 1; $i >= 0; $i--) {
        $soma += (ord($base[$i]) - 48) * $peso;
        $peso = $peso === 9 ? 2 : $peso + 1;
    }
    $resto = $soma % 11;
    return $resto < 2 ? 0 : 11 - $resto;
}

function chaveValida(string $chave): bool
{
    return preg_match('/^\d{44}$/', $chave) === 1
        && mod11(substr($chave, 0, 43)) === (int) $chave[43];
}

function cnpjValido(string $cnpj): bool
{
    $cnpj = strtoupper(preg_replace('/[.\/-]/', '', $cnpj));
    if (!preg_match('/^[0-9A-Z]{12}\d{2}$/', $cnpj) || preg_match('/^(\d)\1{13}$/', $cnpj)) {
        return false;
    }
    $d1 = mod11(substr($cnpj, 0, 12));
    $d2 = mod11(substr($cnpj, 0, 12) . $d1);
    return substr($cnpj, 12) === "$d1$d2";
}
```

Casos de teste conferidos: `11.222.333/0001-81` válido; `12.ABC.345/01DE-35`
(exemplo oficial da Receita) válido; trocar o último dígito invalida os dois.
CPF usa o mesmo módulo 11 com pesos 2..10 e 2..11 (não use `mod11` acima).

## Ler o XML

```php
$xml = simplexml_load_string($conteudo, options: LIBXML_NONET);
$xml->registerXPathNamespace('n', 'http://www.portalfiscal.inf.br/nfe');
$chave = substr((string) $xml->xpath('//n:infNFe/@Id')[0], 3); // tira o "NFe"
$cStat = (string) ($xml->xpath('//n:protNFe/n:infProt/n:cStat')[0] ?? '');
```

CT-e usa `http://www.portalfiscal.inf.br/cte`, `infCte` e `protCTe`.
`LIBXML_NONET` bloqueia entidade externa (XXE). Valide tamanho do arquivo antes.

| cStat | Significado |
|-------|-------------|
| 100 | autorizado |
| 101 | cancelamento homologado |
| 110, 301, 302 | denegado |
| 135 | evento registrado (cancelamento, CC-e) |

Para emissão e consulta à SEFAZ, use biblioteca mantida (`nfephp-org/sped-nfe`,
`sped-cte`) em vez de montar SOAP na mão. Certificado A1 e senha são com o dono.

## Erros comuns

| Erro | Correção |
|------|----------|
| CNPJ em `bigint` perde zero à esquerda e não aceita letra | `char(14)` |
| Situação "autorizada" de nota cancelada | ler eventos, não só o `nfeProc` |
| Soma de itens diferente do total | float; use BCMath |
| XPath vazio | faltou registrar o namespace |
