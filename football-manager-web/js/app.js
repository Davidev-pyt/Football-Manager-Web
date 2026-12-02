// 1. Mantém a sua função do topo
function atualizarCabecalho() {
  document.getElementById("clube-nome").textContent = EstadoJogo.nomeClube;
  document.getElementById("clube-saldo").textContent = `R$ ${EstadoJogo.saldo.toFixed(1)}M`;
  document.getElementById("clube-rodada").textContent = EstadoJogo.rodada;
  document.getElementById("clube-pontos").textContent = EstadoJogo.pontos;
}

// 2. Você cria esta função para desenhar os jogadores de EstadoJogo.elenco dentro de #lista-elenco
function renderizarElenco() {
  // capture #lista-elenco, limpe o innerHTML e use .forEach()
}

//Você cria esta função para desenhar os jogadores de EstadoJogo.mercado dentro de #lista-mercado
function renderizarMercado() {
}

// 4. Função mestra que chama as 3 juntas
function atualizarTela() {
  atualizarCabecalho();
  renderizarElenco();
  renderizarMercado();
}

// Inicia o jogo
atualizarTela();
