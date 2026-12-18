// Interface: cria e atualiza o que aparece na tela.
// Regra: a tela pode chamar a lógica (ações, ativar, guardar),
// mas a lógica nunca mexe na tela.

const areaAtivos = document.getElementById("area-ativos");
const listaColecao = document.getElementById("lista-colecao");
const modal = document.getElementById("modal");
const txtModal = document.getElementById("txt-modal");

// Guarda os elementos do painel de cada pet ativo, pelo id do pet.
// Ex.: paineis["pet-123"].estado é o texto de estado do painel desse pet.
let paineis = {};

// ---------- Criação dos elementos ----------

// Cria um botão com um texto e uma função para o clique
function criarBotao(texto, aoClicar) {
    const botao = document.createElement("button");
    botao.textContent = texto;
    botao.addEventListener("click", aoClicar);
    return botao;
}

// Cria o rótulo, o número e a barra de UMA necessidade.
// Coloca tudo dentro do painel e devolve as partes que mudam.
function criarBarra(painel, rotulo) {
    const linha = document.createElement("p");
    linha.textContent = rotulo + ": ";

    const numero = document.createElement("span");
    linha.appendChild(numero);

    const fundo = document.createElement("div");
    fundo.className = "barra";

    const preenchimento = document.createElement("div");
    preenchimento.className = "barra-preenchimento";
    fundo.appendChild(preenchimento);

    painel.appendChild(linha);
    painel.appendChild(fundo);

    return { numero: numero, preenchimento: preenchimento };
}

// Cria o painel completo de um pet ativo
function criarPainel(pet) {
    const painel = document.createElement("div");
    painel.className = "painel-pet";

    const titulo = document.createElement("h3");
    titulo.textContent = pet.nome;
    painel.appendChild(titulo);

    // Espécie e elemento, ex.: "Brasinha · Fogo"
    const especie = especies[pet.especie];
    const subtitulo = document.createElement("p");
    subtitulo.textContent = especie.nome + " · " + elementos[especie.elemento].nome;
    painel.appendChild(subtitulo);

    const estado = document.createElement("p");
    painel.appendChild(estado);

    // Guarda as partes que mudam a cada segundo
    paineis[pet.id] = {
        estado: estado,
        fome: criarBarra(painel, "Fome"),
        higiene: criarBarra(painel, "Higiene"),
        energia: criarBarra(painel, "Energia"),
        felicidade: criarBarra(painel, "Felicidade")
    };

    // Botões: cada um já "sabe" de qual pet ele cuida
    painel.appendChild(criarBotao("Alimentar", () => { alimentar(pet); atualizarTela(); }));
    painel.appendChild(criarBotao("Banho", () => { banho(pet); atualizarTela(); }));
    painel.appendChild(criarBotao("Guardar", () => { guardarPet(pet); renderizarTudo(); }));

    areaAtivos.appendChild(painel);
}

// Cria a linha de um pet guardado na coleção
function criarItemColecao(pet) {
    const item = document.createElement("div");
    item.className = "item-colecao";

    const nome = document.createElement("span");
    nome.textContent = pet.nome + " (" + especies[pet.especie].nome + ")";
    item.appendChild(nome);

    item.appendChild(criarBotao("Ativar", () => {
        const conseguiu = ativarPet(pet);
        if (conseguiu) {
            renderizarTudo();
        } else {
            mostrarModal("Você já tem " + LIMITE_ATIVOS + " pets ativos. Guarde um antes de ativar outro.");
        }
    }));

    listaColecao.appendChild(item);
}

// ---------- Desenhar e atualizar ----------

// Apaga e recria TODOS os painéis e a coleção.
// Usado quando a coleção muda: ativar, guardar, novo pet.
function renderizarTudo() {
    areaAtivos.innerHTML = "";
    listaColecao.innerHTML = "";
    paineis = {};

    for (const pet of pets) {
        if (pet.ativo) {
            criarPainel(pet);
        } else {
            criarItemColecao(pet);
        }
    }

    if (petsAtivos().length === 0) {
        areaAtivos.textContent = "Nenhum pet ativo. Ative um pela coleção.";
    }

    if (petsAtivos().length === pets.length) {
        listaColecao.textContent = "Nenhum pet guardado.";
    }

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
