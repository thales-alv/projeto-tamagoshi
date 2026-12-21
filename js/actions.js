// Ações do jogador. Cada ação recebe o pet que vai receber o cuidado.

// Passa uma comida do inventário para a cesta do pet.
// Devolve true se conseguiu, false se a cesta está cheia ou a comida acabou.
function colocarNaCesta(pet, idComida) {
    if (pet.cesta.length >= LIMITE_CESTA) {
        return false;
    }
    if (!tirarDaPilha(inventario.comidas, idComida)) {
        return false;
    }
    pet.cesta.push(idComida);
    return true;
}

// Devolve ao inventário a comida que está em uma posição da cesta
function tirarDaCesta(pet, posicao) {
    const idComida = pet.cesta[posicao];
    pet.cesta.splice(posicao, 1);
    somarNaPilha(inventario.comidas, idComida);
}

function banho(pet) {
    pet.necessidades.higiene = 100;
    console.log(pet.nome + " tomou banho! Higiene:", pet.necessidades.higiene);
}
