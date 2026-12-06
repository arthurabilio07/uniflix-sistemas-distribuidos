/*
  js/comum.js
  Funções usadas por todas as telas do UniFlix.
  Precisa ser carregado depois de dados/catalogo.js, porque usa a lista CATALOGO.
*/

// Nome da "gaveta" do LocalStorage onde o histórico fica guardado.
// Simula o Serviço de Histórico: na arquitetura real, isso estaria no banco de dados.
const CHAVE_HISTORICO = "uniflix_historico";

/* ---------- Catálogo ---------- */

// Procura um título pelo id. Devolve undefined se não existir.
function buscarConteudo(id) {
  return CATALOGO.find((item) => item.id === Number(id));
}

function rotuloTipo(item) {
  return item.tipo === "filme" ? "Filme" : "Série";
}

// Duração (filmes) ou número de temporadas (séries).
function infoSecundaria(item) {
  if (item.tipo === "filme") {
    return item.duracao;
  }
  return item.temporadas + (item.temporadas > 1 ? " temporadas" : " temporada");
}

/* ---------- Histórico (LocalStorage) ---------- */

// Devolve a lista de itens assistidos, do mais recente para o mais antigo.
// Cada item tem o formato { id, data }.
function lerHistorico() {
  try {
    const texto = localStorage.getItem(CHAVE_HISTORICO);
    return texto ? JSON.parse(texto) : [];
  } catch (erro) {
    return [];
  }
}

// Registra que um título foi assistido. Se já estava na lista, sobe para o topo.
// Será chamada pela tela do player (etapa 4).
function registrarHistorico(id) {
  try {
    const lista = lerHistorico().filter((registro) => registro.id !== Number(id));
    lista.unshift({ id: Number(id), data: new Date().toISOString() });
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(lista.slice(0, 10)));
  } catch (erro) {
    console.warn("Não foi possível salvar o histórico.", erro);
  }
}

// Apaga todo o histórico. Útil para testes.
function limparHistorico() {
  try {
    localStorage.removeItem(CHAVE_HISTORICO);
  } catch (erro) {
    console.warn("Não foi possível limpar o histórico.", erro);
  }
}

function formatarData(dataIso) {
  return new Date(dataIso).toLocaleDateString("pt-BR");
}

/* ---------- Pedaços de tela reutilizáveis ---------- */

// Capa do título, desenhada em CSS com as cores definidas no catálogo.
function criarPoster(item) {
  return `
    <div class="poster" style="--cor1:${item.cores[0]}; --cor2:${item.cores[1]}">
      <span class="poster-titulo">${item.titulo}</span>
    </div>`;
}

// Cartão clicável que leva para a tela de detalhes.
// "legenda" é opcional: se vier preenchida, substitui o texto padrão abaixo da capa.
function criarCard(item, legenda) {
  const texto = legenda ? legenda : `${item.genero}, ${item.ano}`;
  return `
    <a class="card" href="detalhes.html?id=${item.id}">
      ${criarPoster(item)}
      <span class="card-meta">${texto}</span>
    </a>`;
}

// Rótulo que mostra qual serviço da arquitetura responderia àquele conteúdo.
function criarIndicador(servico) {
  return `<span class="indicador" title="No protótipo, este serviço é simulado no navegador.">${servico}</span>`;
}

// Troca cada <span data-indicador="Nome do serviço"> pelo rótulo pronto.
function preencherIndicadores() {
  document.querySelectorAll("[data-indicador]").forEach((elemento) => {
    elemento.innerHTML = criarIndicador(elemento.dataset.indicador);
  });
}

/* ---------- Cabeçalho e rodapé ---------- */

function montarCabecalho(paginaAtiva) {
  const links = [
    { chave: "inicio", texto: "Início", destino: "index.html" },
    { chave: "catalogo", texto: "Catálogo", destino: "catalogo.html" }
  ];

  const menu = links
    .map((link) => {
      const atual = link.chave === paginaAtiva ? ' aria-current="page"' : "";
      return `<a href="${link.destino}"${atual}>${link.texto}</a>`;
    })
    .join("");

  document.getElementById("cabecalho").innerHTML = `
    <div class="container cabecalho-interno">
      <a class="logo" href="index.html">UniFlix</a>
      <nav class="menu" aria-label="Principal">${menu}</nav>
      <span class="perfil">Olá, Aluno</span>
    </div>`;
}

function montarRodape() {
  document.getElementById("rodape").innerHTML = `
    <div class="container">
      <p>UniFlix é um protótipo demonstrativo da avaliação A3 de Sistemas Distribuídos (UniSociesc). Os títulos são fictícios, exceto Big Buck Bunny, filme aberto usado como vídeo de demonstração.</p>
      <p>O rótulo ${criarIndicador("Serviço de Catálogo")} indica qual serviço da arquitetura responderia àquele conteúdo. Aqui, os serviços são simulados no navegador.</p>
    </div>`;
}
