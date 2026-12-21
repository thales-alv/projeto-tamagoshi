// Ponto de entrada: conecta os sistemas.
carregar();

// Primeira vez jogando (nenhum save): a coleção começa com o Pip, já ativo
if (pets.length === 0) {
    const pip = criarPet("Pip", "brasinha");
    pets.push(pip);
    ativarPet(pip);
}

// Progresso offline: simula cada segundo que o jogo ficou fechado
const tempoOcioso = segundosFora();
for (let i = 0; i < tempoOcioso; i++) {
    simularSegundo();
}

// Monta a tela pela primeira vez, com a aba Ativos aberta
renderizarTudo();
mostrarAba("ativos");

// Só avisa se o jogo ficou fechado por pelo menos 10 segundos
if (tempoOcioso >= 10) {
    mostrarModal("Você ficou fora " + formatarTempo(tempoOcioso));
}

setInterval(() => {
    simularSegundo();
    atualizarTela();
    salvar();
}, 1000);

// Abas principais
for (const aba of NOMES_ABAS) {
    const botao = document.getElementById("btn-aba-" + aba);
    botao.addEventListener("click", () => mostrarAba(aba));
}

// Temporário: cria um pet novo no Box, só para testar.
// Vai ser substituído pelos ovos das missões e expedições.
const nomesTeste = ["Bolinha", "Brasa", "Nuvem", "Pipoca", "Tico", "Mel"];
const botaoNovoPet = document.getElementById("btn-novo-pet");
botaoNovoPet.addEventListener("click", () => {
    const nome = nomesTeste[Math.floor(Math.random() * nomesTeste.length)];

    // Sorteia uma espécie. No futuro, quem decide é o tipo do ovo.
    const idsEspecies = Object.keys(especies);
    const especie = idsEspecies[Math.floor(Math.random() * idsEspecies.length)];

    if (adicionarAoBox(criarPet(nome, especie))) {
        renderizarTudo();
    } else {
        mostrarModal("O Box está cheio. Não há espaço para um pet novo.");
    }
});

// Fechar o modal: pelo botão OK ou clicando no fundo escuro
const botaoFecharModal = document.getElementById("btn-fechar-modal");
botaoFecharModal.addEventListener("click", esconderModal);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        esconderModal();
    }
});
