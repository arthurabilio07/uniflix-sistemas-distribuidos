/*
  js/pagina-catalogo.js
  Monta a tela do catálogo e aplica o filtro por tipo (todos, filmes ou séries).
  Depende de dados/catalogo.js e js/comum.js (carregados antes, no catalogo.html).
*/

montarCabecalho("catalogo");
montarRodape();

const botoesFiltro = document.querySelectorAll("[data-filtro]");
const areaLista = document.getElementById("lista-catalogo");
const textoContagem = document.getElementById("contagem");

// Mostra os títulos do tipo escolhido: "todos", "filme" ou "serie".
function mostrarCatalogo(filtro) {
  const lista =
    filtro === "todos"
      ? CATALOGO
      : CATALOGO.filter((item) => item.tipo === filtro);

  areaLista.innerHTML = lista
    .map((item) => criarCard(item, `${rotuloTipo(item)}, ${item.genero}, ${item.ano}`))
    .join("");

  textoContagem.textContent = lista.length + (lista.length === 1 ? " título" : " títulos");

  // Marca visualmente (e para leitores de tela) qual botão está ativo.
  botoesFiltro.forEach((botao) => {
    botao.setAttribute("aria-pressed", botao.dataset.filtro === filtro ? "true" : "false");
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => mostrarCatalogo(botao.dataset.filtro));
});

mostrarCatalogo("todos");
preencherIndicadores();
