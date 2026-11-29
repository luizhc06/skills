---
name: graficos-dados
description: Use when creating or reviewing any chart, graph, KPI tile or dashboard, in HTML, SVG, server-rendered PHP or a plotting library, including choosing the chart type, colors, labels, and making it readable in grayscale print.
---

# Gráficos e dados

Gráfico responde a uma pergunta. Se a pessoa precisa de mais de cinco segundos
para achar a resposta, o gráfico falhou, por mais bonito que esteja.

## Ordem de trabalho

1. Escreva a conclusão em uma frase ("Resolvemos mais do que abrimos em 9 dos 14 dias"). Ela vira o título.
2. Escolha a forma pela tarefa (tabela abaixo). Às vezes a resposta é um número grande ou uma tabela, não um gráfico.
3. Desenhe em cinza. Só então ponha cor, e só onde ela informa.
4. Confira na tela real, em 375 px e em escala de cinza.

## Forma pela tarefa

| O leitor quer | Use | Evite |
|---------------|-----|-------|
| Comparar categorias | barras horizontais, ordenadas por valor | pizza, barras em ordem alfabética |
| Ver evolução no tempo | linha; barras quando são poucos períodos ou contagem por dia | área empilhada com muitas séries |
| Parte de um todo | uma barra empilhada ou barras simples | pizza com mais de 3 fatias, rosca 3D |
| Um número só | número grande com a comparação ao lado ("412, 8% a mais que ontem") | velocímetro |
| Relação entre duas medidas | dispersão | dois eixos Y |
| Muitas séries | pequenos múltiplos (um gráfico por série, mesma escala) | dez linhas coloridas juntas |

## Regras

- Barra começa no zero. Linha pode cortar o eixo se o gráfico avisar.
- Um eixo Y só. Duas medidas de escalas diferentes viram dois gráficos.
- Valor escrito na barra quando são poucas; rótulo direto na série quando são até 4. Legenda só acima disso.
- Grade e eixo discretos, em cinza claro. Quem aparece é o dado.
- Data por dia leva o dia da semana ("seg 24/11"): fim de semana explica muita queda.
- Número no formato do leitor. Em pt-BR: `1.234,5`, `R$ 1.234,50`, `12,5%`.

```php
number_format(1234.5, 1, ',', '.');                // 1.234,5
```

```js
new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(1234.5); // R$ 1.234,50
```

## Cor

- Um acento para o que importa, cinza para o contexto.
- A cor é da série, não da posição: "resolvidos" tem a mesma cor em todas as telas, com ou sem filtro.
- Grandeza: um matiz só, do claro ao escuro. Positivo e negativo: dois matizes com neutro no meio.
- Verde e vermelho nunca são o único sinal (daltonismo): junte texto, ícone ou posição.
- Cores de estado (ok, alerta, crítico) ficam reservadas; não viram "série 4".
- Texto usa a cor de texto, não a cor da série.

## Impressão em preto e branco

Série se diferencia por luminosidade **e** por padrão: uma cheia e escura, outra
hachurada. Em linha, mude o traço (contínuo, tracejado, pontilhado) e o marcador.

```html
<figure>
  <svg viewBox="0 0 200 126" role="img" aria-label="Seg 24/11: 14 abertos, 10 resolvidos">
    <defs>
      <pattern id="hachura" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#d9d9d9"/><rect width="2" height="6" fill="#444"/>
      </pattern>
    </defs>
    <line x1="10" y1="100" x2="190" y2="100" stroke="#999"/>
    <rect x="30" y="30" width="28" height="70" fill="#333"><title>Seg 24/11: 14 abertos</title></rect>
    <rect x="86" y="50" width="28" height="50" fill="url(#hachura)"><title>Seg 24/11: 10 resolvidos</title></rect>
    <text x="44" y="24" text-anchor="middle" font-size="10">14</text>
    <text x="100" y="44" text-anchor="middle" font-size="10">10</text>
    <text x="44" y="114" text-anchor="middle" font-size="9">abertos</text>
    <text x="100" y="114" text-anchor="middle" font-size="9">resolvidos</text>
  </svg>
  <figcaption>Seg 24/11</figcaption>
</figure>
```

No papel não existe dica de mouse: nome da série, valor e data ficam escritos.

## Sem biblioteca

Barra e linha simples saem em HTML ou SVG montado no servidor: altura
proporcional ao maior valor, `<title>` como dica ao passar o mouse, valor
escrito. Biblioteca vale quando há zoom, muitas séries ou interação de verdade.

## Acessibilidade

- O valor nunca mora só na dica do mouse: celular e impressão não têm mouse.
- `role="img"` com `aria-label` que diz a conclusão, e uma tabela com os mesmos dados por perto.
- Contraste de 3:1 entre a marca e o fundo.

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| Diferença parece enorme | eixo de barras não começa no zero | começar no zero |
| Ninguém entende as duas escalas | dois eixos Y | dois gráficos, mesma largura |
| No papel as séries ficam iguais | só a cor diferenciava | luminosidade e padrão |
| Série muda de cor ao filtrar | cor atribuída pela posição | cor fixa por série |
| Legenda longe, leitor vai e volta | legenda em caixa separada | rótulo direto |
| Gráfico certo, leitura errada | título descreve ("Chamados por dia") | título conclui |
