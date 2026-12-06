/*
  dados/catalogo.js
  Dados do UniFlix, escritos no formato JSON (lista de objetos). Os títulos são
  fictícios, exceto "Big Buck Bunny" (id 1), o filme aberto usado como vídeo de demonstração.
  No protótipo, este arquivo simula o que o Serviço de Catálogo devolveria
  ao navegador. Na arquitetura proposta, esses dados ficariam no PostgreSQL.

  "cores" guarda duas cores usadas para desenhar a capa de cada título:
  a primeira é o fundo e a segunda é o círculo decorativo.
*/
const CATALOGO = [
  {
    "id": 1,
    "titulo": "Big Buck Bunny",
    "tipo": "filme",
    "genero": "Animação",
    "ano": 2008,
    "duracao": "10min",
    "sinopse": "Um coelho enorme e pacato começa o dia em paz na floresta, até que três roedores implicantes estragam a sua manhã. Ele decide dar o troco com uma série de armadilhas.",
    "destaque": true,
    "cores": ["#26431f", "#e9d46a"]
  },
  {
    "id": 2,
    "titulo": "Código Zero",
    "tipo": "filme",
    "genero": "Ação",
    "ano": 2023,
    "duracao": "1h 55min",
    "sinopse": "Um engenheiro de segurança tem uma noite para impedir que um ataque paralise o sistema de energia de uma metrópole.",
    "destaque": true,
    "cores": ["#4a1620", "#d0475a"]
  },
  {
    "id": 3,
    "titulo": "O Jardim de Prata",
    "tipo": "filme",
    "genero": "Fantasia",
    "ano": 2022,
    "duracao": "1h 36min",
    "sinopse": "Em um jardim que só aparece durante a lua cheia, duas irmãs enfrentam o guardião das estações.",
    "destaque": false,
    "cores": ["#2b1d4a", "#9b82d6"]
  },
  {
    "id": 4,
    "titulo": "Linha do Horizonte",
    "tipo": "filme",
    "genero": "Documentário",
    "ano": 2024,
    "duracao": "1h 18min",
    "sinopse": "Cinco viajantes atravessam um continente seguindo apenas a direção do pôr do sol.",
    "destaque": false,
    "cores": ["#5a3a0f", "#e8a24a"]
  },
  {
    "id": 5,
    "titulo": "Mistério na Torre",
    "tipo": "filme",
    "genero": "Suspense",
    "ano": 2021,
    "duracao": "1h 47min",
    "sinopse": "Quando o relógio de uma torre histórica para às 3h17, um restaurador percebe que alguém o espera lá dentro.",
    "destaque": false,
    "cores": ["#1d2a2e", "#7d9aa3"]
  },
  {
    "id": 6,
    "titulo": "Circuito",
    "tipo": "serie",
    "genero": "Ficção científica",
    "ano": 2023,
    "temporadas": 3,
    "sinopse": "Em uma cidade onde tudo é conectado, uma equipe de técnicos investiga falhas que parecem ter vontade própria.",
    "destaque": true,
    "cores": ["#0e3b38", "#2fbfa6"]
  },
  {
    "id": 7,
    "titulo": "Cozinha em Cena",
    "tipo": "serie",
    "genero": "Culinária",
    "ano": 2022,
    "temporadas": 2,
    "sinopse": "Cozinheiros amadores de todo o país disputam receitas inspiradas em memórias de família.",
    "destaque": false,
    "cores": ["#5d2a10", "#e07b39"]
  },
  {
    "id": 8,
    "titulo": "Vale dos Ventos",
    "tipo": "serie",
    "genero": "Aventura",
    "ano": 2024,
    "temporadas": 2,
    "sinopse": "Um grupo de jovens exploradores mapeia um vale onde o clima muda a cada capítulo.",
    "destaque": true,
    "cores": ["#1c4429", "#6cc17f"]
  }
];
