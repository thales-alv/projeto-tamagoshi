// Ponto de entrada: conecta os sistemas.
carregar();

// Primeira vez jogando (nenhum save): a coleção começa com o Pip, já ativo
if (pets.length === 0) {
    const pip = criarPet("Pip");
    pets.push(pip);
    ativarPet(pip);
}

// Progresso offline: simula cada segundo que o jogo ficou fechado
const tempoOcioso = segundosFora();
for (let i = 0; i < tempoOcioso; i++) {
    simularSegundo();
}

// Só avisa se o jogo ficou fechado por pelo menos 10 segundos
if (tempoOcioso >= 10) {
    mostrarModal("Você ficou fora " + formatarTempo(tempoOcioso));
}

setInterval(() => {
    simularSegundo();
    atualizarTela();
    salvar();
}, 1000);

const botaoAlimentar = document.getElementById("btn-alimentar");
const botaoBeber = document.getElementById("btn-beber");
const botaoBanho = document.getElementById("btn-banho");

// Por enquanto os botões cuidam do pet que está na tela
botaoAlimentar.addEventListener("click", () => { alimentar(petNaTela()); atualizarTela(); });
botaoBeber.addEventListener("click", () => { beber(petNaTela()); atualizarTela(); });
botaoBanho.addEventListener("click", () => { banho(petNaTela()); atualizarTela(); });

// Fechar o modal: pelo botão OK ou clicando no fundo escuro
const botaoFecharModal = document.getElementById("btn-fechar-modal");
botaoFecharModal.addEventListener("click", esconderModal);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        esconderModal();
    }
});

atualizarTela();
