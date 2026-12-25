<h1 align="center">Beleza vegana brasileira</h1>

<p align="center">
  Guia de busca de marcas brasileiras de cosméticos <strong>100% veganas</strong>, com API, banco de dados, painel de curadoria e sugestões do público.
</p>

<p align="center">
  <a href="https://veganismo-brasileiro.vercel.app"><img alt="Site no ar" src="https://img.shields.io/badge/site-no%20ar-cf5a82?style=for-the-badge&logo=vercel&logoColor=white"></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-3ecf8e?style=for-the-badge&logo=supabase&logoColor=white">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169e1?style=for-the-badge&logo=postgresql&logoColor=white">
  <img alt="Drizzle ORM" src="https://img.shields.io/badge/Drizzle%20ORM-c5f74f?style=for-the-badge&logo=drizzle&logoColor=black">
</p>

<p align="center">
  <a href="https://veganismo-brasileiro.vercel.app"><strong>Acessar o site</strong></a> ·
  <a href="https://veganismo-brasileiro.vercel.app/sugerir">Sugerir uma marca</a> ·
  <a href="https://veganismo-brasileiro.vercel.app/api/marcas">Ver a API</a>
</p>

<p align="center">
  <a href="https://github.com/ggramosa/veganismo-brasileiro/actions/workflows/testes.yml"><img alt="Testes" src="https://github.com/ggramosa/veganismo-brasileiro/actions/workflows/testes.yml/badge.svg"></a>
</p>

<p align="center">
  <img src="docs/site.webp" alt="Página inicial no computador, com a busca por rímel, e o resultado da busca por batom no celular" width="900">
</p>

---

## Sobre o projeto

Encontrar maquiagem e cuidados pessoais realmente veganos no Brasil dá trabalho: muitas marcas são só *cruelty-free* (não testam em animais), mas ainda usam ingredientes de origem animal em parte da linha.

Este site resolve isso de forma simples: você digita o produto que procura, como **rímel**, **batom** ou **protetor solar**, e vê na hora quais marcas nacionais 100% veganas o fabricam, com link direto para o site oficial de cada uma.

A primeira versão era uma página única em HTML, com as marcas escritas no código. Nesta segunda versão o catálogo ganhou um back-end: as marcas ficam num banco Postgres, há uma API pública, um painel protegido por login para a curadoria e um formulário para o público sugerir novas marcas, que só entram no ar depois de revisadas.

## Funcionalidades

**Para quem visita**

- **Busca por produto ou por marca**, com sinônimos (rímel = máscara de cílios) e sem diferenciar acentos ("rimel" funciona).
- **Índice de produtos** clicável, mostrando quantas marcas fazem cada item.
- **Ilustrações dos produtos** em SVG feitas à mão no código, coloridas com a paleta de cada marca.
- **Área de sugestões** com dois formulários: sugerir uma marca ou mandar outra sugestão para o site (ideia, correção, elogio). Ambos com validação, proteção contra robôs (campo isca) e limite de envios por hora.
- **Layout responsivo**, pensado primeiro para o celular, com visual editorial em tons pastel.

**Para a curadoria (painel `/admin`)**

- Login sem senha, por **link mágico** do Supabase Auth; o link só é enviado para os e-mails autorizados.
- **Fila de moderação**: cada sugestão de marca pode ser revisada, completada e aprovada (vira marca publicada) ou recusada.
- **Caixa de outras sugestões** no painel, com novas e lidas.
- **Cadastro, edição, ocultação e exclusão** de marcas, com link para a fonte que comprova que a marca é 100% vegana.
- A página inicial é estática e **é regerada na hora** em que o painel altera alguma marca.

## Painel de curadoria

<p align="center">
  <img src="docs/painel.webp" alt="Painel de curadoria com a fila de marcas sugeridas pelo público" width="900">
</p>

## Arquitetura

```
Navegador ──► Next.js na Vercel
               ├─ /              página estática (ISR), regerada quando o painel muda algo
               ├─ /sugerir       formulários públicos ──► POST /api/sugestoes e /api/mensagens
               ├─ /admin         painel (React) ──► /api/admin/*  (exige login)
               ├─ /api/*         rotas de API (Route Handlers)
               └─ proxy.ts       renova a sessão do Supabase e barra quem não é admin
                       │
                       ├─► Supabase Auth  (login do painel)
                       └─► Supabase Postgres via Drizzle ORM
                              tabelas: brands, suggestions, messages (RLS ligado)
```

Decisões que valem comentar:

- **Busca no cliente**: com dezenas de marcas, a lista inteira cabe na página, e a busca responde a cada tecla sem ir ao servidor. A mesma função de busca (`src/lib/catalog.ts`) é usada pela API.
- **Tipos de produto no código, marcas no banco**: os tipos e seus sinônimos mudam raramente e estão ligados às ilustrações; as marcas mudam sempre e são editadas pelo painel.
- **Defesa em camadas no admin**: o `proxy.ts` bloqueia as rotas, e cada rota da API confere a sessão de novo antes de mexer no banco.
- **RLS sem políticas**: o app fala com o banco só pelo servidor. Ligar o Row Level Security fecha as tabelas para a API REST pública do Supabase.
- **Consulta diária ao banco**: o plano gratuito do Supabase pausa projetos sem uso por cerca de uma semana. Um cron da Vercel (`vercel.json`) chama `/api/marcas` uma vez por dia para evitar a pausa. Se ele pausar mesmo assim, é só reativar em **Resume project**, no painel do Supabase.
- **Privacidade nas sugestões**: o IP de quem envia não é guardado, só um hash dele, usado para limitar envios repetidos.

## API pública

| Método | Rota | O que faz |
| --- | --- | --- |
| `GET` | `/api/marcas` | Lista as marcas publicadas |
| `GET` | `/api/marcas?q=rimel` | Busca por produto ou marca, ignorando acentos |
| `GET` | `/api/marcas?produto=batom` | Filtra por tipo de produto |
| `GET` | `/api/produtos` | Tipos de produto, sinônimos e quantas marcas fazem cada um |
| `POST` | `/api/sugestoes` | Envia uma sugestão de marca para moderação |
| `POST` | `/api/mensagens` | Envia uma sugestão geral sobre o site |

Exemplo de resposta de `GET /api/marcas?q=rímel`:

```json
{
  "total": 4,
  "busca": "rímel",
  "produtos": ["rimel"],
  "marcas": [
    {
      "id": 1,
      "nome": "Vizzela",
      "site": "https://www.vizzela.com.br",
      "descricao": "Maquiagem e skincare veganos e cruelty-free, de Minas Gerais.",
      "produtos": [{ "chave": "rimel", "nome": "Rímel" }],
      "fonteVegana": null
    }
  ]
}
```

As rotas em `/api/admin/*` (marcas, moderação de sugestões e caixa de mensagens) exigem login.

## Critério de curadoria

Só entram marcas que afirmam, no próprio site, que **todos** os seus produtos são veganos. Marcas apenas *cruelty-free*, ou com somente algumas linhas veganas, ficam de fora. Toda sugestão do público é conferida antes de ser publicada.

Marcas no catálogo inicial (14): Vizzela, Twoone Onetwo, Simple Organic, Baims, Bioart, Sallve, Creamy, Lola Cosmetics, Surya Brasil, Skala, Amokarité, Unevie, Arte dos Aromas e Ahoaloe. As cinco últimas entraram com o link da página oficial que comprova o critério, guardado no campo "fonte vegana".

> As linhas das marcas mudam com o tempo. Confira sempre o rótulo e o site oficial antes de comprar.

## Tecnologias

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 16 (App Router, Route Handlers, ISR) e React 19 |
| Linguagem | TypeScript |
| Banco de dados | PostgreSQL no Supabase |
| ORM e migrações | Drizzle ORM e Drizzle Kit |
| Autenticação | Supabase Auth (`@supabase/ssr`) |
| Estilo | CSS puro, com `clamp()`, Grid e Flexbox |
| Testes | Vitest e GitHub Actions |
| Fontes | Archivo e Source Serif 4 (Google Fonts) |
| Hospedagem | Vercel |

## Estrutura

```
src/
  app/
    page.tsx, catalog.tsx    página inicial e busca
    sugerir/                 formulário público
    admin/                   login e painel de curadoria
    api/                     rotas da API pública e do admin
  db/schema.ts               tabelas (Drizzle)
  lib/catalog.ts             tipos de produto, sinônimos, ilustrações e busca
  lib/validate.ts            validação dos dados recebidos
  lib/supabase/              clientes do Supabase e regra de quem é admin
  proxy.ts                   proteção do painel
drizzle/                     migrações SQL (a 0003 cadastra o catálogo inicial)
scripts/migrate.mjs          aplica as migrações antes do build
tests/                       testes automatizados (Vitest)
.github/workflows/           roda tipos e testes a cada push
```

## Como rodar localmente

Pré-requisitos: Node.js 20 ou mais novo e um projeto no [Supabase](https://supabase.com) (o plano gratuito basta).

```bash
git clone https://github.com/ggramosa/veganismo-brasileiro.git
cd veganismo-brasileiro
npm install
cp .env.example .env.local   # preencha com os dados do seu projeto Supabase
npm run db:migrate           # cria as tabelas e cadastra as marcas iniciais
npm run dev
```

O site abre em `http://localhost:3000`. Para entrar no painel, coloque seu e-mail em `ADMIN_EMAILS`, abra `/admin` e peça o link de acesso. No Supabase, em **Authentication > URL Configuration**, inclua `http://localhost:3000/admin/callback` (e o endereço de produção) nas URLs de redirecionamento.

### Variáveis de ambiente

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Endereço do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave pública do Supabase (ou `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) |
| `DATABASE_URL` | Conexão Postgres (na Vercel, a integração cria `POSTGRES_URL`, que também é aceita) |
| `ADMIN_EMAILS` | E-mails que podem entrar no painel, separados por vírgula |
| `IP_HASH_SALT` | Opcional: sal do hash de IP usado no limite de sugestões |

Na Vercel, a integração oficial com o Supabase preenche as variáveis do banco e do Supabase sozinha. O `npm run build` aplica as migrações antes de gerar o site.

## Testes

```bash
npm test             # Vitest: busca, sinônimos, acentos, validação e a migração do catálogo
npm run typecheck    # TypeScript sem gerar arquivos
```

Os testes rodam no GitHub Actions a cada push na `main`.

## Próximos passos

- [ ] Filtro por categoria (maquiagem, skincare, cabelo)
- [ ] Indicação de faixa de preço
- [ ] Aviso por e-mail quando chegar uma sugestão nova
- [x] Testes automatizados da busca e da validação
- [ ] Testes de ponta a ponta das rotas da API

## Autora

Feito por **Maria Rita**, estudante de Engenharia de Software no UniCEUB, em Brasília.

[![GitHub](https://img.shields.io/badge/GitHub-ggramosa-181717?style=flat&logo=github)](https://github.com/ggramosa)
