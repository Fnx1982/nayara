window.IMOVEIS = [
  // ↓↓↓ COLE CADA CASA NOVA AQUI, LOGO ABAIXO DESTA LINHA ↓↓↓

   {
    id: "teste-02",
    publicado: true,
    categoria: "aluguel",
    cidade: "Orlando",
    titulo: "SEGUNDA CASA DE TESTE",
    titulo_en: "SECOND TEST HOME",
    preco: 2400,
    quartos: 3,
    banheiros: 2,
    area_sqft: 1600,
    fotos: ["teste-01-b.webp"],
    descricao: "Teste de aluguel.",
    descricao_en: "Rental test.",
  },

];

/* ================================================================
   COMO ADICIONAR UMA CASA
   1. Suba as fotos na pasta "fotos".
   2. Copie o bloco de uma casa lá de cima, do { até o },
   3. Cole logo abaixo da linha "COLE CADA CASA NOVA AQUI".
   4. Troque os dados, principalmente o id e as fotos.

   Daqui para baixo é só explicação: nada colado aqui aparece no site.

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
