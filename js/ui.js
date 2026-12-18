
const txtEstado = document.getElementById("txt-estado");
const txtFome = document.getElementById("txt-fome");
const txtSede = document.getElementById("txt-sede");
const txtEnergia = document.getElementById("txt-energia");
const txtHigiene = document.getElementById("txt-higiene");
const txtNome = document.getElementById("txt-nome");
const barraFome = document.getElementById("barra-fome");
const barraSede = document.getElementById("barra-sede");
const barraEnergia = document.getElementById("barra-energia");
const barraHigiene = document.getElementById("barra-higiene");
const modal = document.getElementById("modal");
const txtModal = document.getElementById("txt-modal");

// Por enquanto a tela mostra só um pet: o primeiro ativo.
// Na parte 2, cada pet ativo vai ganhar o seu próprio painel.
function petNaTela() {
    return petsAtivos()[0];
}

function atualizarTela() {
    const pet = petNaTela();

    // Se nenhum pet estiver ativo, não há o que mostrar
    if (pet === undefined) {
        return;
    }

    txtNome.textContent = pet.nome;
    txtEstado.textContent = pet.estado;
    txtFome.textContent = pet.necessidades.fome;
    txtSede.textContent = pet.necessidades.sede;
    txtEnergia.textContent = pet.necessidades.energia;
    txtHigiene.textContent = pet.necessidades.higiene;
    barraFome.style.width = pet.necessidades.fome + "%";
    barraSede.style.width = pet.necessidades.sede + "%";
    barraEnergia.style.width = pet.necessidades.energia + "%";
    barraHigiene.style.width = pet.necessidades.higiene + "%";
    corBarra(barraFome, pet.necessidades.fome);
    corBarra(barraSede, pet.necessidades.sede);
    corBarra(barraEnergia, pet.necessidades.energia);
    corBarra(barraHigiene, pet.necessidades.higiene);
}

function corBarra(barra, valor) {
    if (valor <= 30) {
        barra.style.backgroundColor = "#e53935";
    } else if (valor < 50) {
        barra.style.backgroundColor = "#e5a735";
    } else {
        barra.style.backgroundColor = "#4caf50";
    }
}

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
