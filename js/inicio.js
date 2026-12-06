/*
  js/inicio.js
  Monta a página inicial: destaque principal, outros destaques e histórico.
  Depende de dados/catalogo.js e js/comum.js (carregados antes, no index.html).
*/

montarCabecalho("inicio");
montarRodape();

// O primeiro título marcado como destaque vira o destaque principal.
const destaques = CATALOGO.filter((item) => item.destaque);
const principal = destaques[0];
const demais = destaques.slice(1);

document.getElementById("hero").innerHTML = `
  <div class="hero">
    <div class="hero-texto">
      <span data-indicador="Serviço de Catálogo"></span>
      <h1>${principal.titulo}</h1>
      <p class="meta">
        <span>${rotuloTipo(principal)}</span>
        <span>${principal.genero}</span>
        <span>${principal.ano}</span>
        <span>${infoSecundaria(principal)}</span>
      </p>
      <p>${principal.sinopse}</p>
      <div class="acoes">
        <a class="botao botao-primario" href="player.html?id=${principal.id}">Assistir</a>
        <a class="botao botao-secundario" href="detalhes.html?id=${principal.id}">Mais informações</a>
      </div>
    </div>
    <div class="hero-poster" aria-hidden="true">${criarPoster(principal)}</div>
  </div>`;

document.getElementById("lista-destaques").innerHTML =
  demais.map((item) => criarCard(item)).join("");

// Histórico: junta cada registro salvo com os dados do catálogo.
const itensAssistidos = lerHistorico()
  .map((registro) => ({ registro: registro, item: buscarConteudo(registro.id) }))
  .filter((entrada) => entrada.item);

const areaHistorico = document.getElementById("lista-historico");

if (itensAssistidos.length === 0) {
  areaHistorico.innerHTML =
    '<p class="vazio">Você ainda não assistiu nada. Escolha um título para começar.</p>';
} else {
  areaHistorico.innerHTML = itensAssistidos
    .map((entrada) => criarCard(entrada.item, "Assistido em " + formatarData(entrada.registro.data)))
    .join("");
}

preencherIndicadores();
