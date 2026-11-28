## Reflexão: Embedding vs. Referencing

No MongoDB, a principal diferença de arquitetura entre **Embedding** (incorporar dados dentro do próprio documento, como subdocumentos e arrays) e **Referencing** (armazenar o `_id` de um documento de outra coleção, semelhante a uma chave estrangeira) está na **localidade de leitura, atomicidade e duplicação de dados**:

- **Embedding** guarda os dados relacionados juntos no mesmo documento. Permite ler tudo em uma única consulta, mantém atualizações do documento atômicas e evita `JOIN`s, mas duplica informações se o subdocumento aparecer em vários lugares e pode aproximar o documento do limite de **16 MB** se um array crescer sem controle.
- **Referencing** separa os dados em coleções distintas e liga por referência (`ObjectId`). Evita duplicação excessiva quando os dados mudam com frequência ou participam de relacionamentos **muitos-para-muitos**, em troca de exigir mais de uma consulta (ou `$lookup`) para reunir as informações.

### Quando usar cada um em um e-commerce ou blog

- **No e-commerce:**
  - **Embedding:** usar para dados lidos sempre junto com o produto e que mudam pouco no contexto daquele item, como `fabricante` (nome e país) ou `variacoes` (tamanho, cor e estoque) dentro de `produtos`, ou o snapshot dos itens comprados dentro de um `pedido` (para manter o preço histórico da compra).
  - **Referencing:** usar para `categorias` compartilhadas por centenas de produtos, `usuarios`/`clientes` (que mudam endereço, e-mail ou nome e aparecem em vários pedidos) ou `avaliacoes`/`pedidos` que podem crescer muito ao longo do tempo.
- **Em um blog:**
  - **Embedding:** usar para `autor` (quando dados básicos como nome exibido são lidos junto ao post e não exigem sincronização constante) ou `tags` curtas e limitadas de um artigo.
  - **Referencing:** usar para `comentarios` de posts populares (evitando estourar o limite de 16 MB com arrays infinitos e facilitando paginação/moderação) ou para relacionamentos muitos-para-muitos entre posts e categorias/autores gerenciados separadamente.
