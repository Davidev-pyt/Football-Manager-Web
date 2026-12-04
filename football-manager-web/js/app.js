// 1. Estado inicial do jogo
const EstadoJogo = {
  saldo: 50.0,
  elenco: [
    { id: 1, nome: "Gabriel Barbosa", posicao: "ATA", overall: 82, valor: 12.0 }
  ],
  mercado: [
    { id: 2, nome: "Arrascaeta", posicao: "MEI", overall: 86, valor: 20.0 },
    { id: 3, nome: "Léo Ortiz", posicao: "ZAG", overall: 81, valor: 10.5 },
    { id: 4, nome: "Gerson", posicao: "VOL", overall: 84, valor: 18.0 }
  ]
};

// 2. Função central que sincroniza os dados com o HTML
function atualizarTela() {
  const elSaldo = document.getElementById("saldo-clube");
  if (elSaldo) {
    elSaldo.innerText = `R$ ${EstadoJogo.saldo.toFixed(1)}M`;
  }

  renderizarElenco();
  renderizarMercado();
}

// 3. Renderização do Elenco
function renderizarElenco() {
  const lista = document.getElementById("lista-elenco");
  lista.innerHTML = "";

  EstadoJogo.elenco.forEach((jogador) => {
    lista.innerHTML += `
      <div class="bg-slate-800 border border-slate-700 rounded-lg p-4 flex items-center justify-between shadow-sm">
        <div>
          <div class="flex items-center gap-2">
            <span class="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded uppercase">
              ${jogador.posicao}
            </span>
            <h3 class="text-white font-semibold text-base">${jogador.nome}</h3>
          </div>
          <p class="text-slate-400 text-sm mt-1">
            Valor de mercado: <span class="text-emerald-400 font-medium">R$ ${jogador.valor.toFixed(1)}M</span>
          </p>
        </div>

        <div class="text-center bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-md">
          <span class="block text-[10px] text-slate-400 uppercase tracking-wider">OVR</span>
          <span class="text-lg font-bold text-amber-400">${jogador.overall}</span>
        </div>
      </div>
    `;
  });
}

// 4. Renderização do Mercado
function renderizarMercado() {
  const lista = document.getElementById("lista-mercado");
  lista.innerHTML = "";

  EstadoJogo.mercado.forEach((jogador) => {
    lista.innerHTML += `
      <div class="bg-slate-800 border border-slate-700 rounded-lg p-4 flex items-center justify-between shadow-sm">
        <div>
          <div class="flex items-center gap-2">
            <span class="bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded uppercase">
              ${jogador.posicao}
            </span>
            <h3 class="text-white font-semibold text-base">${jogador.nome}</h3>
          </div>
          <p class="text-slate-400 text-sm mt-1">
            Valor: <span class="text-emerald-400 font-medium">R$ ${jogador.valor.toFixed(1)}M</span>
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="text-center bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-md">
            <span class="block text-[10px] text-slate-400 uppercase tracking-wider">OVR</span>
            <span class="text-lg font-bold text-amber-400">${jogador.overall}</span>
          </div>

          <button 
            onclick="contratarJogador(${jogador.id})" 
            class="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition cursor-pointer">
            Contratar
          </button>
        </div>
      </div>
    `;
  });
}

// 5. Lógica de Contratação
function contratarJogador(idJogador) {
  const jogador = EstadoJogo.mercado.find((item) => item.id === idJogador);
  if (!jogador) return;

  if (EstadoJogo.saldo < jogador.valor) {
    alert("Saldo insuficiente em caixa!");
    return;
  }

  EstadoJogo.saldo -= jogador.valor;
  EstadoJogo.elenco.push(jogador);
  EstadoJogo.mercado = EstadoJogo.mercado.filter((item) => item.id !== idJogador);

  atualizarTela();
}

// 6. Inicia o jogo ao carregar o script
atualizarTela();
