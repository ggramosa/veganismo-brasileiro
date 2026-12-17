<h1 align="center">Beleza vegana brasileira</h1>

<p align="center">
  Guia de busca de marcas brasileiras de cosméticos <strong>100% veganas</strong>.
</p>

<p align="center">
  <a href="https://veganismo-brasileiro.vercel.app"><img alt="Site no ar" src="https://img.shields.io/badge/site-no%20ar-cf5a82?style=for-the-badge&logo=vercel&logoColor=white"></a>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-e34f26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572b6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-f7df1e?style=for-the-badge&logo=javascript&logoColor=black">
</p>

<p align="center">
  <a href="https://veganismo-brasileiro.vercel.app"><strong>Acessar o site</strong></a>
</p>

---

## Sobre o projeto

Encontrar maquiagem e cuidados pessoais realmente veganos no Brasil dá trabalho: muitas marcas são só *cruelty-free* (não testam em animais), mas ainda usam ingredientes de origem animal em parte da linha.

Este site resolve isso de forma simples: você digita o produto que procura, como **rímel**, **batom** ou **protetor solar**, e vê na hora quais marcas nacionais 100% veganas o fabricam, com link direto para o site oficial de cada uma.

## Funcionalidades

- **Busca por produto ou por marca**, com sinônimos (rímel = máscara de cílios) e sem diferenciar acentos ("rimel" funciona).
- **Índice de produtos** clicável, mostrando quantas marcas fazem cada item.
- **Ilustrações dos produtos** em SVG feitas à mão no código, coloridas com a paleta de cada marca.
- **Link direto** para o site oficial de cada marca.
- **Layout responsivo**, pensado primeiro para o celular.
- **Visual editorial** em tons pastel, com tipografia condensada inspirada em revistas de beleza.

## Critério de curadoria

Só entram marcas que afirmam, no próprio site, que **todos** os seus produtos são veganos. Marcas apenas *cruelty-free*, ou com somente algumas linhas veganas, ficam de fora.

Marcas listadas hoje: Vizzela, Twoone Onetwo, Simple Organic, Baims, Bioart, Sallve, Creamy, Lola Cosmetics e Surya Brasil.

> As linhas das marcas mudam com o tempo. Confira sempre o rótulo e o site oficial antes de comprar.

## Tecnologias

| Camada | Escolha |
| --- | --- |
| Estrutura | HTML5 semântico |
| Estilo | CSS puro, com `clamp()`, Grid e Flexbox |
| Interação | JavaScript puro, sem frameworks |
| Fontes | Archivo e Source Serif 4 (Google Fonts) |
| Hospedagem | Vercel |

O site inteiro é um único `index.html`, sem etapa de build e sem dependências.

## Como rodar localmente

```bash
git clone https://github.com/ggramosa/veganismo-brasileiro.git
cd veganismo-brasileiro
```

Depois, é só abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
npx serve .
```

## Como adicionar uma marca

As marcas ficam na lista `B`, dentro do `<script>` do `index.html`. Cada marca tem nome, site, descrição e os tipos de produto que fabrica:

```js
{n:"Nome da marca", u:"https://site.com.br", d:"Descrição curta.", a:"apelidos para busca", p:"rimel batom base"}
```

Os tipos de produto disponíveis e seus sinônimos ficam no objeto `C`, logo acima.

## Próximos passos

- [ ] Filtro por categoria (maquiagem, skincare, cabelo)
- [ ] Indicação de faixa de preço
- [ ] Página com a fonte da informação vegana de cada marca

## Autora

Feito por **Maria Rita**, estudante de Engenharia de Software no UniCEUB, em Brasília.

[![GitHub](https://img.shields.io/badge/GitHub-ggramosa-181717?style=flat&logo=github)](https://github.com/ggramosa)
