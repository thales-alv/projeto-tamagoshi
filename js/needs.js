// Sistema de necessidades: como cada pet gasta e recupera as necessidades.

// Avança 1 segundo das necessidades de UM pet
function atualizarNecessidades(pet) {
    pet.necessidades.fome = Math.max(0, pet.necessidades.fome - 2);
    pet.necessidades.sede = Math.max(0, pet.necessidades.sede - 3);

    if (pet.estado === "dormindo") {
        pet.necessidades.energia = Math.min(100, pet.necessidades.energia + 3);
    } else {
        pet.necessidades.energia = Math.max(0, pet.necessidades.energia - 1);
    }

    pet.necessidades.higiene = Math.max(0, pet.necessidades.higiene - 1);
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
