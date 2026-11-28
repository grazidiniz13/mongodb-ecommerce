// 03_desafio_elemMatch.js
use("ecommerce_db");

print("--- Produtos com variacao tamanho M e cor Azul no mesmo item ---");
const resultado = db.produtos.find({
  variacoes: {
    $elemMatch: { tamanho: "M", cor: "Azul" }
  }
}).toArray();

printjson(resultado);