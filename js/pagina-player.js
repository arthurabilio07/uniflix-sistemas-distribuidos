/*
  js/pagina-player.js
  Tela de reprodução. Qual título está sendo assistido vem do endereço da
  página: player.html?id=3. O vídeo é sempre o mesmo arquivo de demonstração.
  Depende de dados/catalogo.js e js/comum.js (carregados antes, no player.html).
*/

// Arquivo de vídeo de demonstração (usado em todos os títulos).
const CAMINHO_VIDEO = "videos/video_filme.mp4";

// Crédito do vídeo, exibido abaixo do player quando preenchido.
const CREDITO_VIDEO = "Big Buck Bunny, © 2008 Blender Foundation (bigbuckbunny.org), licença Creative Commons Attribution 3.0";

// Id do título do catálogo que corresponde ao vídeo real (Big Buck Bunny).
const ID_TITULO_DO_VIDEO = 1;

montarCabecalho("");
montarRodape();

const parametrosPlayer = new URLSearchParams(window.location.search);
const tituloAtual = buscarConteudo(parametrosPlayer.get("id"));
const areaConteudo = document.getElementById("conteudo");

if (!tituloAtual) {
  document.title = "UniFlix - Título não encontrado";
  areaConteudo.innerHTML = `
    <div class="nao-encontrado">
      <h1>Título não encontrado</h1>
      <p>Não existe nenhum conteúdo com esse endereço no catálogo.</p>
      <a class="botao botao-secundario" href="catalogo.html">Voltar ao catálogo</a>
    </div>`;
} else {
  document.title = `UniFlix - Assistindo ${tituloAtual.titulo}`;

  const credito = CREDITO_VIDEO ? `<span>Crédito: ${CREDITO_VIDEO}</span>` : "";
  const textoLegenda =
    tituloAtual.id === ID_TITULO_DO_VIDEO
      ? "Vídeo do próprio filme."
      : "Vídeo de demonstração, o mesmo em todos os títulos.";

  areaConteudo.innerHTML = `
    <div class="player-topo">
      <h1>${tituloAtual.titulo}</h1>
      <span data-indicador="Serviço de Reprodução"></span>
    </div>

    <div class="player-moldura">
      <video id="video" class="player-video" controls preload="metadata" src="${CAMINHO_VIDEO}"></video>

      <div class="player-legenda">
        <span data-indicador="CDN"></span>
        <span>${textoLegenda}</span>
        ${credito}
      </div>

      <p class="aviso-erro" id="aviso-video" hidden></p>
      <p class="status-historico" id="status-historico" aria-live="polite"></p>
    </div>

    <div class="player-info">
      <p class="meta">
        <span>${rotuloTipo(tituloAtual)}</span>
        <span>${tituloAtual.genero}</span>
        <span>${tituloAtual.ano}</span>
        <span>${infoSecundaria(tituloAtual)}</span>
      </p>
      <p class="sinopse">${tituloAtual.sinopse}</p>
      <div class="acoes">
        <a class="botao botao-secundario" href="detalhes.html?id=${tituloAtual.id}">Voltar aos detalhes</a>
      </div>
    </div>`;

  const video = document.getElementById("video");
  const avisoVideo = document.getElementById("aviso-video");
  const areaStatus = document.getElementById("status-historico");

  // Se o arquivo de vídeo não for encontrado ou não puder ser lido, avisa na tela.
  video.addEventListener("error", () => {
    avisoVideo.hidden = false;
    avisoVideo.textContent =
      `Não foi possível carregar o vídeo. Confira se o arquivo ${CAMINHO_VIDEO} existe e se o nome está exatamente igual.`;
  });

  // Na primeira vez que o usuário aperta play, registra o título no histórico.
  // Simula o Serviço de Reprodução avisando o Serviço de Histórico.
  video.addEventListener(
    "play",
    () => {
      registrarHistorico(tituloAtual.id);
      areaStatus.innerHTML =
        criarIndicador("Serviço de Histórico") +
        `<span>Adicionado ao histórico em ${new Date().toLocaleString("pt-BR")}.</span>`;
    },
    { once: true }
  );
}

preencherIndicadores();
