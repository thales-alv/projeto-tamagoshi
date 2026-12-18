// Sistema de necessidades: como cada pet gasta e recupera as necessidades.

// Abaixo deste valor, uma necessidade física é considerada crítica
const NIVEL_CRITICO = 20;

// A partir deste valor, uma necessidade física é considerada boa
const NIVEL_BOM = 50;

// Avança 1 segundo das necessidades de UM pet
function atualizarNecessidades(pet) {
    const n = pet.necessidades;

    // Necessidades físicas: mudam com o tempo
    n.fome = Math.max(0, n.fome - 2);
    n.higiene = Math.max(0, n.higiene - 1);

    if (pet.estado === "dormindo") {
        n.energia = Math.min(100, n.energia + 3);
    } else {
        n.energia = Math.max(0, n.energia - 1);
    }

    // Felicidade: consequência das físicas, não cai sozinha
    const algumaCritica = n.fome <= NIVEL_CRITICO || n.higiene <= NIVEL_CRITICO || n.energia <= NIVEL_CRITICO;
    const todasBoas = n.fome >= NIVEL_BOM && n.higiene >= NIVEL_BOM && n.energia >= NIVEL_BOM;

    if (algumaCritica) {
        n.felicidade = Math.max(0, n.felicidade - 1);
    } else if (todasBoas) {
        n.felicidade = Math.min(100, n.felicidade + 1);
    }
}

// Decide o que UM pet está fazendo, com base nas necessidades dele
function estadoPet(pet) {
    if (pet.necessidades.fome <= 30) {
        pet.estado = "procurando comida";
    } else if (pet.necessidades.energia <= 20) {
        pet.estado = "dormindo";
    } else if (pet.necessidades.energia < 100 && pet.estado === "dormindo") {
        pet.estado = "dormindo";
    } else {
        pet.estado = "ocioso";
    }
}

// Avança 1 segundo da simulação para TODOS os pets ativos.
// Os guardados não entram aqui, por isso ficam pausados.
function simularSegundo() {
    for (const pet of petsAtivos()) {
        atualizarNecessidades(pet);
        estadoPet(pet);
    }
}
