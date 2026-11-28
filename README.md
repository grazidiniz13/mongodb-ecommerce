# Modelagem NoSQL com MongoDB – Catálogo de E-commerce

Projeto prático de modelagem orientada a documentos no MongoDB (`ecommerce_db`, coleção `produtos`), aplicando inserção de dados com arrays e subdocumentos, criação de índices, consultas variadas, `$elemMatch` e análise de performance com `.explain("executionStats")`.

## Estrutura do Projeto

- `01_insercao.js` – Cria o banco `ecommerce_db` e insere 3 produtos na coleção `produtos` via `insertMany()`, contendo array (`tags`), subdocumento (`fabricante`) e array de subdocumentos (`variacoes`).
- `02_indices_e_consultas.js` – Cria índice simples (`preco`) e índice de texto (`titulo` e `descricao`), executa consultas com `$gt`, filtro em array e `$text`, e verifica o uso do índice com `.explain("executionStats")` (`totalKeysExamined`).
- `03_desafio_elemMatch.js` – Filtra variações de produtos que possuem `tamanho: "M"` e `cor: "Azul"` no mesmo subdocumento usando `$elemMatch`.

## Como Executar

Com o serviço do MongoDB rodando e o `mongosh` instalado, execute no terminal dentro da pasta do projeto:

```powershell
mongosh --file 01_insercao.js
mongosh --file 02_indices_e_consultas.js
mongosh --file 03_desafio_elemMatch.js

```

## Reflexão: Embedding vs. Referencing

- **Diferença de arquitetura:**
  - **Embedding (incorporar):** armazena dados relacionados dentro do próprio documento (subdocumentos e arrays). Permite ler tudo em uma única consulta sem `JOIN`s e garante atualizações atômicas no documento, mas pode gerar duplicação e aproximar o documento do limite de **16 MB** se crescer sem controle.
  - **Referencing (referenciar):** armazena os dados em coleções separadas ligadas por `_id` (`ObjectId`). Evita duplicação quando os dados mudam com frequência ou têm relação **muitos-para-muitos**, exigindo consultas adicionais (ou `$lookup`) para juntar os dados.

- **Quando usar cada um:**
  - **Embedding:** ideal para dados lidos sempre juntos e que mudam pouco — como `fabricante`, `variacoes` e itens fechados de um `pedido` no e-commerce, ou dados básicos do `autor` e `tags` em um blog.
  - **Referencing:** ideal para relacionamentos muitos-para-muitos, dados alterados com frequência ou listas que crescem indefinidamente — como `clientes`, `categorias` e `avaliacoes` no e-commerce, ou `comentarios` de posts populares em um blog.
