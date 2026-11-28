// 01_insercao.js
use("ecommerce_db");

db.produtos.drop(); // Limpa a coleção caso o script seja executado novamente

db.produtos.insertMany([
  {
    sku: "CAM-001",
    titulo: "Camiseta Básica Algodão",
    descricao: "Camiseta leve de malha 100% algodão para o dia a dia",
    preco: 79.9,
    tags: ["vestuário", "básicos", "promoção"],
    fabricante: {
      nome: "Malharia Norte",
      pais: "Brasil"
    },
    variacoes: [
      { tamanho: "M", cor: "Azul", estoque: 15 },
      { tamanho: "G", cor: "Preto", estoque: 8 }
    ]
  },
  {
    sku: "FON-002",
    titulo: "Fone Bluetooth Over-Ear",
    descricao: "Fone sem fio com cancelamento de ruído e bateria de 30 horas",
    preco: 349.0,
    tags: ["eletrônicos", "áudio", "bluetooth"],
    fabricante: {
      nome: "SonicWave",
      pais: "Coreia do Sul"
    },
    variacoes: [
      { tamanho: "Único", cor: "Preto", estoque: 22 },
      { tamanho: "Único", cor: "Branco", estoque: 10 }
    ]
  },
  {
    sku: "MOCH-003",
    titulo: "Mochila Notebook Impermeável",
    descricao: "Mochila reforçada com compartimento acolchoado para notebook 15 polegadas",
    preco: 199.5,
    tags: ["acessórios", "trabalho", "promoção"],
    fabricante: {
      nome: "UrbanoPack",
      pais: "Brasil"
    },
    variacoes: [
      { tamanho: "G", cor: "Cinza", estoque: 12 },
      { tamanho: "M", cor: "Azul", estoque: 5 }
    ]
  }
]);

print("Documentos inseridos com sucesso!");