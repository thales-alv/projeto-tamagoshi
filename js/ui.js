// Interface: cria e atualiza o que aparece na tela.
// Regra: a tela pode chamar a lógica (ações, ativar, guardar),
// mas a lógica nunca mexe na tela.

const areaAtivos = document.getElementById("area-ativos");
const txtBoxInfo = document.getElementById("txt-box-info");
const abasBoxEl = document.getElementById("abas-box");
const gradeBox = document.getElementById("grade-box");
const areaInventario = document.getElementById("area-inventario");
const modal = document.getElementById("modal");
const txtModal = document.getElementById("txt-modal");

// Nomes dos atributos para mostrar na tela
const NOMES_ATRIBUTOS = {
    vida: "Vida",
    ataque: "Ataque",
    defesa: "Defesa",
    magia: "Magia",
    velocidade: "Velocidade",
    sorte: "Sorte"
};

// Guarda os elementos do painel de cada pet ativo, pelo id do pet.
// Ex.: paineis["pet-123"].estado é o texto de estado do painel desse pet.
let paineis = {};

// Estado da interface (o que está aberto). Não é salvo: é só da tela.
let abaPrincipal = "ativos";   // "ativos", "box" ou "inventario"
let abaBoxAtual = 0;           // qual aba do Box está aberta (0 = a primeira)
let abaDoPainel = {};          // id do pet -> "necessidades" ou "atributos"

// ---------- Peças reutilizáveis ----------

// Cria um elemento com uma classe e um texto (os dois são opcionais)
function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe !== undefined) {
        elemento.className = classe;
    }
    if (texto !== undefined) {
        elemento.textContent = texto;
    }
    return elemento;
}

// Cria um botão com um texto e uma função para o clique
function criarBotao(texto, aoClicar) {
    const botao = criarElemento("button", undefined, texto);
    botao.addEventListener("click", aoClicar);
    return botao;
}

// Cria o rótulo, o número e a barra de UMA necessidade.
// Coloca tudo dentro do recipiente e devolve as partes que mudam.
function criarBarra(recipiente, rotulo) {
    const linha = criarElemento("p", undefined, rotulo + ": ");
    const numero = criarElemento("span");
    linha.appendChild(numero);

    const fundo = criarElemento("div", "barra");
    const preenchimento = criarElemento("div", "barra-preenchimento");
    fundo.appendChild(preenchimento);

    recipiente.appendChild(linha);
    recipiente.appendChild(fundo);

    return { numero: numero, preenchimento: preenchimento };
}

// ---------- Abas principais ----------

const NOMES_ABAS = ["ativos", "box", "inventario"];

// Mostra uma aba principal e esconde as outras
function mostrarAba(nome) {
    abaPrincipal = nome;

    for (const aba of NOMES_ABAS) {
        const secao = document.getElementById("aba-" + aba);
        const botao = document.getElementById("btn-aba-" + aba);

        if (aba === nome) {
            secao.classList.remove("escondido");
            botao.classList.add("aba-selecionada");
        } else {
            secao.classList.add("escondido");
            botao.classList.remove("aba-selecionada");
        }
    }
}

// ---------- Painel de um pet ativo ----------

// Cria o painel completo de um pet ativo
function criarPainel(pet) {
    const especie = especies[pet.especie];
    const painel = criarElemento("div", "painel-pet");

    painel.appendChild(criarElemento("h3", undefined, pet.nome));
    painel.appendChild(criarElemento("p", undefined, especie.nome + " · " + elementos[especie.elemento].nome));

    // Abas do painel: dois botões e dois conteúdos
    const barraAbas = criarElemento("div", "abas");
    const conteudoNecessidades = criarElemento("div");
    const conteudoAtributos = criarElemento("div");

    const botaoNecessidades = criarBotao("Necessidades", () => selecionarAbaPainel(pet, "necessidades"));
    const botaoAtributos = criarBotao("Atributos", () => selecionarAbaPainel(pet, "atributos"));
    botaoNecessidades.className = "aba";
    botaoAtributos.className = "aba";
    barraAbas.appendChild(botaoNecessidades);
    barraAbas.appendChild(botaoAtributos);

    painel.appendChild(barraAbas);
    painel.appendChild(conteudoNecessidades);
    painel.appendChild(conteudoAtributos);

    // Conteúdo da aba Necessidades: estado, barras e ações
    const estado = criarElemento("p");
    conteudoNecessidades.appendChild(estado);

    paineis[pet.id] = {
        estado: estado,
        fome: criarBarra(conteudoNecessidades, "Fome"),
        higiene: criarBarra(conteudoNecessidades, "Higiene"),
        energia: criarBarra(conteudoNecessidades, "Energia"),
        felicidade: criarBarra(conteudoNecessidades, "Felicidade"),
        abas: {
            necessidades: { botao: botaoNecessidades, conteudo: conteudoNecessidades },
            atributos: { botao: botaoAtributos, conteudo: conteudoAtributos }
        }
    };

    conteudoNecessidades.appendChild(criarBotao("Alimentar", () => { alimentar(pet); atualizarTela(); }));
    conteudoNecessidades.appendChild(criarBotao("Banho", () => { banho(pet); atualizarTela(); }));

    // Conteúdo da aba Atributos
    preencherAtributos(conteudoAtributos, pet);

    // Fora das abas: guardar no Box
    painel.appendChild(criarBotao("Guardar no Box", () => {
        if (guardarPet(pet)) {
            renderizarTudo();
        } else {
            mostrarModal("O Box está cheio. Libere um espaço antes de guardar outro pet.");
        }
    }));

    areaAtivos.appendChild(painel);

    // Abre a aba que estava aberta antes (ou Necessidades, na primeira vez)
    selecionarAbaPainel(pet, abaDoPainel[pet.id] || "necessidades");
}

// Coloca os atributos e as habilidades de um pet dentro do recipiente
function preencherAtributos(recipiente, pet) {
    for (const atributo in especies[pet.especie].atributosBase) {
        const linha = criarElemento("div", "linha-atributo");
        linha.appendChild(criarElemento("span", undefined, NOMES_ATRIBUTOS[atributo]));
        linha.appendChild(criarElemento("strong", undefined, calcularAtributo(pet, atributo)));
        recipiente.appendChild(linha);
    }

    recipiente.appendChild(criarElemento("p", undefined, "Habilidades:"));

    for (const habilidadeDoPet of pet.habilidades) {
        const modelo = habilidades[habilidadeDoPet.id];
        const linha = criarElemento("div", undefined, "• " + modelo.nome);

        // A descrição aparece ao parar o mouse em cima
        linha.title = modelo.descricao;

        if (!habilidadeDoPet.ativa) {
            linha.className = "habilidade-inativa";
        }
        recipiente.appendChild(linha);
    }
}

// Mostra uma aba do painel de um pet e esconde a outra
function selecionarAbaPainel(pet, nome) {
    abaDoPainel[pet.id] = nome;
    const abas = paineis[pet.id].abas;

    for (const nomeAba in abas) {
        if (nomeAba === nome) {
            abas[nomeAba].conteudo.classList.remove("escondido");
            abas[nomeAba].botao.classList.add("aba-selecionada");
        } else {
            abas[nomeAba].conteudo.classList.add("escondido");
            abas[nomeAba].botao.classList.remove("aba-selecionada");
        }
    }
}

// ---------- Box ----------

// Desenha a grade do Box: a aba aberta, com os seus 30 slots
function renderizarBox() {
    const noBox = petsNoBox();
    txtBoxInfo.textContent = "Pets no Box: " + noBox.length + " / " + capacidadeBox();

    // Garante que a aba aberta existe (caso o número de abas mude)
    if (abaBoxAtual >= abasBox) {
        abaBoxAtual = 0;
    }

    // Botões das abas do Box: "Aba 1", "Aba 2"...
    abasBoxEl.innerHTML = "";
    abasBoxEl.className = "abas";
    for (let i = 0; i < abasBox; i++) {
        const botao = criarBotao("Aba " + (i + 1), () => {
            abaBoxAtual = i;
            renderizarBox();
        });
        botao.className = "aba";
        if (i === abaBoxAtual) {
            botao.classList.add("aba-selecionada");
        }
        abasBoxEl.appendChild(botao);
    }

    // Os 30 slots da aba aberta
    gradeBox.innerHTML = "";
    const primeiro = abaBoxAtual * SLOTS_POR_ABA;

    for (let i = 0; i < SLOTS_POR_ABA; i++) {
        const pet = noBox[primeiro + i];

        if (pet === undefined) {
            gradeBox.appendChild(criarElemento("div", "slot slot-vazio", "vazio"));
        } else {
            gradeBox.appendChild(criarSlot(pet));
        }
    }
}

// Cria o slot de um pet guardado: nome, espécie e botão Ativar
function criarSlot(pet) {
    const slot = criarElemento("div", "slot");
    slot.appendChild(criarElemento("strong", undefined, pet.nome));
    slot.appendChild(criarElemento("span", undefined, especies[pet.especie].nome));

    slot.appendChild(criarBotao("Ativar", () => {
        if (ativarPet(pet)) {
            renderizarTudo();
        } else {
            mostrarModal("Você já tem " + LIMITE_ATIVOS + " pets ativos. Guarde um antes de ativar outro.");
        }
    }));

    return slot;
}

// ---------- Inventário ----------

function renderizarInventario() {
    areaInventario.innerHTML = "";

    if (inventarioVazio()) {
        areaInventario.appendChild(criarElemento("p", undefined, "O inventário está vazio. Os itens ainda vão ser criados."));
        return;
    }

    areaInventario.appendChild(criarElemento("h3", undefined, "Consumíveis"));
    for (const idItem in inventario.consumiveis) {
        const quantidade = inventario.consumiveis[idItem];
        areaInventario.appendChild(criarElemento("p", undefined, nomeDoItem(idItem) + " ×" + quantidade));
    }

    areaInventario.appendChild(criarElemento("h3", undefined, "Equipáveis"));
    for (const equipavel of inventario.equipaveis) {
        areaInventario.appendChild(criarElemento("p", undefined, nomeDoItem(equipavel.item)));
    }
}

// ---------- Desenhar e atualizar ----------

// Apaga e recria os painéis, o Box e o inventário.
// Usado quando algo muda de lugar: ativar, guardar, novo pet.
function renderizarTudo() {
    areaAtivos.innerHTML = "";
    paineis = {};

    for (const pet of petsAtivos()) {
        criarPainel(pet);
    }

    if (petsAtivos().length === 0) {
        areaAtivos.textContent = "Nenhum pet ativo. Ative um pelo Box.";
    }

    renderizarBox();
    renderizarInventario();
    atualizarTela();
}

// Atualiza só os valores dos painéis que já existem (a cada segundo)
function atualizarTela() {
    for (const pet of petsAtivos()) {
        const painel = paineis[pet.id];

        painel.estado.textContent = "Estado: " + pet.estado;
        atualizarBarra(painel.fome, pet.necessidades.fome);
        atualizarBarra(painel.higiene, pet.necessidades.higiene);
        atualizarBarra(painel.energia, pet.necessidades.energia);
        atualizarBarra(painel.felicidade, pet.necessidades.felicidade);
    }
}

// Atualiza o número, a largura e a cor de uma barra
function atualizarBarra(barra, valor) {
    barra.numero.textContent = valor;
    barra.preenchimento.style.width = valor + "%";

    if (valor <= 30) {
        barra.preenchimento.style.backgroundColor = "#e53935";
    } else if (valor < 50) {
        barra.preenchimento.style.backgroundColor = "#e5a735";
    } else {
        barra.preenchimento.style.backgroundColor = "#4caf50";
    }
}

// ---------- Modal ----------

// Transforma segundos em um texto como "1 h 2 min e 5 s"
function formatarTempo(segundos) {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor(segundos / 60) % 60;
    const resto = segundos % 60;
    return horas + " h " + minutos + " min e " + resto + " s";
}

function mostrarModal(texto) {
    txtModal.textContent = texto;
    modal.classList.remove("escondido");
}

function esconderModal() {
    modal.classList.add("escondido");
}
