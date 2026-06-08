# 🎮 Pokédex TypeScript Lite

> Aplicação de terminal (CLI) em Node.js com TypeScript para consultar e catalogar Pokémon via PokeAPI, com persistência local em JSON.

---

## 📖 Sobre o Projeto

O **Pokédex TypeScript Lite** é uma aplicação de terminal desenvolvida em Node.js com TypeScript que permite buscar Pokémon na [PokeAPI](https://pokeapi.co/), adicionar ao catálogo local, listar, remover e visualizar estatísticas — tudo via menu interativo no terminal. Os dados são persistidos no arquivo `pc_box.json` entre sessões.

---

## 🎯 Objetivo

Praticar os principais conceitos do Módulo 01:

- Node.js e JavaScript no back-end
- TypeScript, interfaces e tipagem forte
- Funções assíncronas com `async/await` e `Promise`
- `fetch` para consumo de API externa
- Tratamento de erros com `try/catch` e classes de erro customizadas
- Métodos de array: `map`, `filter`, `find`, `some`, `every`, `reduce`, `forEach`
- Programação Orientada a Objetos (classes, atributos, métodos, modificadores de acesso)
- Persistência local com `node:fs/promises`
- Arquitetura modular em camadas (controllers, services, models, utils)
- GitHub e GitFlow

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia   | Versão  | Uso                             |
| ------------ | ------- | ------------------------------- |
| Node.js      | 18+     | Runtime back-end                |
| TypeScript   | ^5.8.3  | Tipagem estática                |
| TSX          | ^4.19.0 | Execução direta de `.ts` em dev |
| PokeAPI      | —       | Fonte de dados externa          |
| Git / GitHub | —       | Versionamento                   |

---

## 📋 Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/) (v18 ou superior)
- npm (incluso com o Node.js)
- Git

---

## 🚀 Como Instalar

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/api-pokemon-ts.git
```

Acesse a pasta do projeto:

```bash
cd api-pokemon-ts
```

Instale as dependências de desenvolvimento:

```bash
npm install
```

---

## ▶️ Como Executar

Execute o projeto em modo desenvolvimento (recomendado):

```bash
npm start
```

Ou em modo watch (reinicia automaticamente ao salvar):

```bash
npm run dev
```

Para compilar o TypeScript para JavaScript:

```bash
npm run build
```

---

## 🗂️ Estrutura do Projeto

```
api-pokemon-ts/
│
├── src/
│   ├── main.ts                      # Ponto de entrada — menu interativo e orquestração
│   │
│   ├── controllers/
│   │   └── TerminalController.ts    # Classe CatalogoPokemon — lógica do catálogo
│   │
│   ├── services/
│   │   ├── PokeApiService.ts        # Integração com a PokeAPI via fetch
│   │   └── BoxService.ts            # Leitura e escrita no pc_box.json
│   │
│   ├── models/
│   │   ├── Pokemon.ts               # Interfaces PokemonResumo e PokemonApiResponse
│   │   └── CustomErrors.ts          # Classes APIError e LocalBoxError
│   │
│   └── utils/
│       └── textFormatters.ts        # Funções utilitárias de formatação de mensagens
│
├── pc_box.json                      # Banco de dados local (persistência em JSON)
├── tsconfig.json                    # Configuração do compilador TypeScript
├── package.json                     # Manifesto do projeto e scripts
└── README.md
```

---

## ✨ Funcionalidades

- **Buscar Pokémon** por nome ou ID via PokeAPI
- **Adicionar ao catálogo** com proteção contra duplicatas
- **Listar catálogo** com todos os dados do Pokémon
- **Remover Pokémon** do catálogo por ID
- **Ver Estatísticas**: peso total acumulado, validação de nomes e filtro por tipo
- **Persistência entre sessões**: dados salvos em `pc_box.json`
- **Tratamento de erros**: mensagens claras para Pokémon inexistente ou falha na API

---

## 🧪 Exemplos de Execução

### Menu principal

```
════════════════════════════════════════
         Pokédex TypeScript
════════════════════════════════════════
1. Adicionar Pokémon (PokeAPI)
2. Listar Catálogo
3. Remover Pokémon
4. Ver Estatísticas & Filtros
5. Sair
════════════════════════════════════════
Escolha uma opção (1-5):
```

---

### ✅ Busca válida

**Entrada:**

```
1
pikachu
```

**Saída:**

```
[OK] Pokémon encontrado: pikachu
[OK] pikachu adicionado ao catálogo.
```

---

### ❌ Busca inválida

**Entrada:**

```
1
pokemon-inexistente
```

**Saída:**

```
[ERRO] Pokémon não encontrado: pokemon-inexistente
```

---

### ⚠️ Tentativa de duplicata

**Entrada:**

```
1
pikachu
(segunda vez)
```

**Saída:**

```
[AVISO] pikachu já está no catálogo.
```

---

### 📋 Listar catálogo

**Entrada:**

```
2
```

**Saída:**

```
📋 Catálogo atual:
──────────────────────────────────────────────────────────────────────
#2 - ivysaur | Tipos: grass, poison | Altura: 10 | Peso: 130 | HP: 60 | ATK: 62 | DEF: 63
#25 - pikachu | Tipos: electric | Altura: 4 | Peso: 60 | HP: 35 | ATK: 55 | DEF: 40
──────────────────────────────────────────────────────────────────────
Total: 2 Pokémon(s)
```

---

### 🗑️ Remoção

**Entrada:**

```
3
25
```

**Saída:**

```
[OK] Pokémon #25 (pikachu) removido do catálogo.
```

**Caso ID não exista:**

```
[AVISO] Nenhum Pokémon encontrado com esse ID.
```

---

### 📊 Estatísticas & Filtros

**Entrada:**

```
4
electric
```

**Saída:**

```
 --- Estatísticas do Catálogo ---
 Todos têm nome válido? Sim
 Peso total acumulado: 190
 Pokémon do tipo [electric]: pikachu
```

---

## 💡 Conceitos Aplicados

### TypeScript e Interfaces

Foram criadas duas interfaces no arquivo `Pokemon.ts`:

- **`PokemonResumo`**: representa o objeto simplificado salvo no catálogo, com `id`, `nome`, `tipos`, `altura`, `peso`, `hp`, `ataque` e `defesa` — todos tipados explicitamente.
- **`PokemonApiResponse`**: mapeia apenas os campos necessários da resposta da PokeAPI (`id`, `name`, `height`, `weight`, `types` e `stats`), evitando dependência de campos irrelevantes da API.

Todas as funções possuem parâmetros e retornos tipados explicitamente (ex: `Promise<PokemonResumo | null>`).

### Fetch e async/await

A função `buscarPokemon` em `PokeApiService.ts` utiliza o `fetch` nativo disponível no Node.js 18+ com `async/await` para consultar o endpoint `https://pokeapi.co/api/v2/pokemon/{nomeOuId}`. O retorno da API é convertido para `PokemonApiResponse` via `as` e então mapeado para `PokemonResumo`.

### Tratamento de Erros

Foram criadas duas classes de erro customizadas em `CustomErrors.ts`, ambas estendendo `Error`:

- **`APIError`**: lançada quando o status da resposta é 404 ou diferente de `ok`.
- **`LocalBoxError`**: lançada quando ocorre falha ao salvar o arquivo `pc_box.json`.

O `main.ts` possui um bloco `try/catch` global em cada execução de ação do menu, exibindo mensagens amigáveis sem encerrar a aplicação.

### Métodos de Array Utilizados

| Método    | Arquivo                 | Uso                                           |
| --------- | ----------------------- | --------------------------------------------- |
| `map`     | `PokeApiService.ts`     | Extrair nomes dos tipos da resposta da API    |
| `some`    | `TerminalController.ts` | Verificar duplicidade antes de adicionar      |
| `find`    | `TerminalController.ts` | Buscar Pokémon por ID antes de remover        |
| `filter`  | `TerminalController.ts` | Remover Pokémon por ID do array               |
| `forEach` | `TerminalController.ts` | Iterar e exibir cada Pokémon no catálogo      |
| `every`   | `TerminalController.ts` | Verificar se todos os Pokémon têm nome válido |
| `reduce`  | `TerminalController.ts` | Calcular peso total acumulado do catálogo     |

### Classe CatalogoPokemon

Definida em `TerminalController.ts`, a classe possui:

- **Atributo privado** `pokemons: PokemonResumo[]` — array interno do catálogo
- **`inicializar()`** — carrega os dados do `pc_box.json` via `BoxService`
- **`adicionar(pokemon)`** — adiciona ao catálogo verificando duplicidade
- **`listar()`** — exibe todos os Pokémon formatados no terminal
- **`remover(id)`** — remove pelo ID com verificação prévia
- **`filtrarPorTipo(tipo)`** — retorna Pokémon filtrados por tipo
- **`todosTemNome()`** — valida se todos têm nome preenchido
- **`pesoTotal()`** — calcula o peso total com `reduce`
- **getter `total`** — retorna a quantidade de Pokémon no catálogo

---

## 📁 Descrição dos Arquivos

| Arquivo                                 | Responsabilidade                                          |
| --------------------------------------- | --------------------------------------------------------- |
| `src/main.ts`                           | Ponto de entrada, menu interativo e orquestração do fluxo |
| `src/controllers/TerminalController.ts` | Classe `CatalogoPokemon` com toda a lógica do catálogo    |
| `src/services/PokeApiService.ts`        | Integração com a PokeAPI via `fetch`                      |
| `src/services/BoxService.ts`            | Leitura e escrita do `pc_box.json` com `node:fs/promises` |
| `src/models/Pokemon.ts`                 | Interfaces `PokemonResumo` e `PokemonApiResponse`         |
| `src/models/CustomErrors.ts`            | Classes `APIError` e `LocalBoxError`                      |
| `src/utils/textFormatters.ts`           | Funções puras de formatação de mensagens do terminal      |
| `pc_box.json`                           | Banco de dados local — persistência entre sessões         |

---

## 📌 Organização do Kanban

O planejamento do projeto foi realizado via GitHub Projects.

🔗 **Link do Kanban:** [GitHub Projects — Pokédex TypeScript Lite](https://github.com/users/DayanadoValle/projects/4)

Colunas utilizadas:

- **Backlog** — tarefas identificadas
- **A Fazer** — tarefas priorizadas para a sprint
- **Em Andamento** — tarefas em desenvolvimento
- **Concluído** — tarefas finalizadas

---

## 🌿 Branches Utilizadas

| Branch         | Finalidade                                     |
| -------------- | ---------------------------------------------- |
| `main`         | Versão estável de produção                     |
| `develop`      | Integração das features                        |
| `feat/pokedex` | Desenvolvimento das funcionalidades principais |
| `docs/readme`  | Documentação do projeto                        |

---

## 🔮 Melhorias Futuras

- Filtro por múltiplos tipos
- Ordenação do catálogo por nome, HP ou peso
- Exibir sprite do Pokémon como URL no terminal
- Exportar catálogo em formato CSV
- Criar uma API própria com Express ou Fastify
- Testes automatizados com Vitest

---

## 👩‍💻 Autora

**Dayana do Valle**  
Projeto desenvolvido como Mini-Projeto Avaliativo do Módulo 01 — Back-end Node.js.
