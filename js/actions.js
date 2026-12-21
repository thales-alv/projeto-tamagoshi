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

// Diz por que um consumível não pode ser usado agora, ou null se pode.
// Evita gastar um item à toa.
function motivoParaNaoUsar(pet, idItem) {
    const efeitos = itens[idItem].efeitos;
    let ajuda = false;

    for (const nome in efeitos) {
        // Efeito ruim: o pet precisa ter o suficiente para gastar
        if (efeitos[nome] < 0 && pet.necessidades[nome] < -efeitos[nome]) {
            return pet.nome + " não tem " + nome + " suficiente.";
        }
        // Efeito bom: precisa haver espaço para subir
        if (efeitos[nome] > 0 && pet.necessidades[nome] < 100) {
            ajuda = true;
        }
    }

    if (!ajuda) {
        return pet.nome + " não precisa disso agora.";
    }
    return null;
}

// Usa um consumível em um pet. Devolve true se conseguiu.
function usarConsumivel(pet, idItem) {
    if (motivoParaNaoUsar(pet, idItem) !== null) {
        return false;
    }
    if (!tirarDaPilha(inventario.consumiveis, idItem)) {
        return false;
    }
    aplicarEfeitos(pet, itens[idItem].efeitos);
    return true;
}

// Diz se o elemento do pet permite equipar um item
function podeEquipar(pet, idItem) {
    const elemento = itens[idItem].elemento;
    return elemento === undefined || elemento === especies[pet.especie].elemento;
}

// Equipa um item no pet. Devolve false se o elemento não permite.
// Se o pet já está no limite, o item mais antigo volta ao inventário.
function equipar(pet, equipavel) {
    if (!podeEquipar(pet, equipavel.item)) {
        return false;
    }
    const equipados = itensEquipados(pet);
    if (equipados.length >= LIMITE_EQUIPADOS) {
        desequipar(equipados[0]);
    }
    equipavel.equipadoEm = pet.id;
    equipavel.segundos = 0;
    return true;
}

// Tira o item do pet. A contagem da hora recomeça do zero.
function desequipar(equipavel) {
    equipavel.equipadoEm = null;
    equipavel.segundos = 0;
}
