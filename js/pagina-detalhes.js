/*
  js/pagina-detalhes.js
  Mostra as informações de um título. Qual título aparece é decidido pelo
  endereço da página: detalhes.html?id=3 mostra o título de id 3.
  Depende de dados/catalogo.js e js/comum.js (carregados antes, no detalhes.html).
*/

montarCabecalho("");
montarRodape();

// Lê o "id" que vem no endereço, depois do "?".
const parametros = new URLSearchParams(window.location.search);
const titulo = buscarConteudo(parametros.get("id"));
const areaConteudo = document.getElementById("conteudo");

if (!titulo) {
  // Id ausente ou inexistente: mostra um aviso em vez de uma página quebrada.
  document.title = "UniFlix - Título não encontrado";
  areaConteudo.innerHTML = `
    <div class="nao-encontrado">
      <h1>Título não encontrado</h1>
      <p>Não existe nenhum conteúdo com esse endereço no catálogo.</p>
      <a class="botao botao-secundario" href="catalogo.html">Voltar ao catálogo</a>
    </div>`;
} else {
  document.title = `UniFlix - ${titulo.titulo}`;
  areaConteudo.innerHTML = `
    <article class="detalhes">
      <div class="detalhes-poster" aria-hidden="true">${criarPoster(titulo)}</div>
      <div class="detalhes-texto">
        <span data-indicador="Serviço de Catálogo"></span>
        <h1>${titulo.titulo}</h1>
        <p class="meta">
          <span>${rotuloTipo(titulo)}</span>
          <span>${titulo.genero}</span>
          <span>${titulo.ano}</span>
          <span>${infoSecundaria(titulo)}</span>
        </p>
        <p class="sinopse">${titulo.sinopse}</p>
        <div class="acoes">
          <a class="botao botao-primario" href="player.html?id=${titulo.id}">Assistir</a>
          <a class="botao botao-secundario" href="catalogo.html">Voltar ao catálogo</a>
        </div>
      </div>
    </article>`;
}

preencherIndicadores();
