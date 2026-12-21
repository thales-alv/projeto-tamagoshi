// Ponto de entrada: conecta os sistemas.
carregar();

// Primeira vez jogando (nenhum save): a coleção começa com o Pip, já ativo
if (pets.length === 0) {
    const pip = criarPet("Pip", "brasinha");
    pets.push(pip);
    ativarPet(pip);
}

// Progresso offline: simula cada segundo que o jogo ficou fechado.
// O "false" diz que o jogo estava fechado: os pets só encontram comida.
const tempoOcioso = segundosFora();
avancarTempo(tempoOcioso, false);

// Define o tamanho da área e monta a tela pela primeira vez, sem nenhuma tela aberta ao lado
areaPrincipal.style.width = AREA_LARGURA + "px";
areaPrincipal.style.height = AREA_ALTURA + "px";
areaPrincipal.style.setProperty("--horizonte", AREA_HORIZONTE + "px");
renderizarTudo();

// Só avisa se o jogo ficou fechado por pelo menos 10 segundos
if (tempoOcioso >= 10) {
    mostrarModal("Você ficou fora " + formatarTempo(tempoOcioso));
}

// O navegador atrasa o setInterval quando a aba está em segundo plano.
// Por isso o jogo olha no relógio quantos segundos passaram de verdade.
let ultimoTick = Date.now();

// Um intervalo maior do que este quer dizer que o computador estava suspenso:
// conta como jogo fechado
const MAXIMO_JOGO_ABERTO = 120;

setInterval(() => {
    const segundos = Math.floor((Date.now() - ultimoTick) / 1000);
    ultimoTick = ultimoTick + segundos * 1000;

    const mudou = avancarTempo(segundos, segundos <= MAXIMO_JOGO_ABERTO);

    if (mudou) {
        renderizarTudo();
    } else {
        atualizarTela();
    }
    salvar();
}, 1000);

// Animação da área: o navegador chama esta função antes de desenhar cada quadro,
// cerca de 60 vezes por segundo. "agora" vem em milissegundos.
let ultimoQuadro = null;

function animar(agora) {
    if (ultimoQuadro !== null) {
        const segundos = (agora - ultimoQuadro) / 1000;
        for (const pet of petsAtivos()) {
            moverPet(pet, segundos);
        }
        atualizarArea();
    }
    ultimoQuadro = agora;
    requestAnimationFrame(animar);
}
requestAnimationFrame(animar);

// Botões do menu: abrem e fecham as telas
for (const aba of NOMES_ABAS) {
    const botao = document.getElementById("btn-aba-" + aba);
    botao.addEventListener("click", () => alternarAba(aba));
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

// Temporário: coloca um item no inventário, só para testar.
// Aqui todos têm a mesma chance, para os raros aparecerem logo.
const botaoNovoItem = document.getElementById("btn-novo-item");
botaoNovoItem.addEventListener("click", () => {
    const ids = Object.keys(comidas).concat(Object.keys(itens));
    guardarItem(ids[Math.floor(Math.random() * ids.length)]);
    renderizarTudo();
});

// Fechar o modal: pelo botão OK ou clicando no fundo escuro
const botaoFecharModal = document.getElementById("btn-fechar-modal");
botaoFecharModal.addEventListener("click", esconderModal);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        esconderModal();
    }
});
