# Modelagem NoSQL com MongoDB – Catálogo de E-commerce

Projeto prático de modelagem orientada a documentos no MongoDB (`ecommerce_db`, coleção `produtos`), contemplando inserção de documentos com arrays e subdocumentos, criação de índices, consultas com operadores, `$elemMatch` e análise com `.explain("executionStats")`.

## Como executar os scripts

Com o MongoDB rodando e o `mongosh` instalado, abra o terminal na pasta do projeto e execute:

```powershell
Get-Content 01_insercao.js | mongosh
Get-Content 02_indices_e_consultas.js | mongosh
Get-Content 03_desafio_elemMatch.js | mongosh