// 02_indices_e_consultas.js
use("ecommerce_db");

// 1. Índice simples em campo de alta consulta (preço)
db.produtos.createIndex({ preco: 1 });

// 2. Índice de texto para busca textual (título e descrição)
db.produtos.createIndex({ titulo: "text", descricao: "text" });

// 3. Consulta com operador de comparação (produtos com preço maior que 100)
print("--- Produtos com preco > 100 ---");
printjson(db.produtos.find({ preco: { $gt: 100 } }).toArray());

// 4. Consulta buscando valor dentro de um array (tag "promoção")
print("--- Produtos com tag promocao ---");
printjson(db.produtos.find({ tags: "promoção" }).toArray());

// 5. Consulta utilizando o índice de texto
print("--- Busca textual por bluetooth ---");
printjson(db.produtos.find({ $text: { $search: "bluetooth" } }).toArray());

// Bônus: Comprovando o uso do índice de preço com explain("executionStats")
print("--- Explain executionStats (preco > 100) ---");
const explicacao = db.produtos.find({ preco: { $gt: 100 } }).explain("executionStats");
print("totalKeysExamined:", explicacao.executionStats.totalKeysExamined);
print("totalDocsExamined:", explicacao.executionStats.totalDocsExamined);
print("winningPlan stage:", explicacao.executionStats.winningPlan.stage);