/* ================================================================
   CADASTRO DE IMÓVEIS — este é o único arquivo que você edita
   para adicionar, alterar ou tirar uma casa do site.

   COMO ADICIONAR UMA CASA
   1. Suba as fotos na pasta "fotos".
   2. Copie o MODELO abaixo (do { até o },).
   3. Cole entre os colchetes [ ] lá embaixo e troque os dados.

   MODELO:
  {
    id: "winter-garden-01",
    publicado: true,
    categoria: "venda",
    cidade: "Winter Garden",
    titulo: "Casa com piscina perto do lago",
    titulo_en: "Pool home near the lake",
    preco: 450000,
    quartos: 4,
    banheiros: 2.5,
    area_sqft: 2150,
    fotos: ["winter-garden-01-a.jpg"],
    descricao: "Texto em português.",
    descricao_en: "Text in English.",
  },
  {
    id: "winter-garden-01",
    publicado: true,
    categoria: "venda",
    cidade: "Winter Garden",
    titulo: "Casa com piscina perto do lago",
    titulo_en: "Pool home near the lake",
    preco: 450000,
    quartos: 4,
    banheiros: 2.5,
    area_sqft: 2150,
    fotos: ["winter-garden-01-a.jpg", "winter-garden-01-b.jpg"],
    descricao: "Texto em português.",
    descricao_en: "Text in English.",
  },

   REGRAS
   - id: único para cada casa, sem espaço e sem acento.
   - categoria: "venda", "aluguel" ou "investimento".
     Para aparecer em duas: ["venda", "investimento"]
   - cidade: escreva como no filtro do site: Orlando, Davenport,
     St. Cloud, Clermont, Minneola, Winter Garden, Windermere.
   - números sem ponto, vírgula de milhar ou $: 450000
     Meio banheiro usa ponto: 2.5
   - preco: null mostra "Sob consulta".
   - fotos: a primeira é a capa. O nome tem que ser idêntico ao do
     arquivo, incluindo maiúsculas (.JPG é diferente de .jpg).
   - aspas dentro do texto: use aspas simples ' no lugar de ".
   - para esconder sem apagar: publicado: false
   ================================================================ */

window.IMOVEIS = [

  // cole as casas aqui

];
