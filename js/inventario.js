// Inventário: os itens do jogador, compartilhados por todos os pets.

// O que o jogador tem:
// - consumiveis, comidas e diversos são empilhados: id -> quantidade. Ex.: { "maca": 12 }
// - equipaveis são guardados um a um: { item: "mochila", equipadoEm: null ou id do pet }
let inventario = {
    consumiveis: {},
    equipaveis: [],
    comidas: {},
    diversos: {}
};

// Nome de um item para mostrar na tela.
// Se ele não estiver no catálogo, mostra o próprio id.
function nomeDoItem(idItem) {
    if (comidas[idItem] !== undefined) {
        return comidas[idItem].nome;
    }
    if (itens[idItem] !== undefined) {
        return itens[idItem].nome;
    }
    return idItem;
}

// Soma 1 em uma pilha de itens. Se o item ainda não existe nela, começa do 0.
function somarNaPilha(pilha, idItem) {
    pilha[idItem] = (pilha[idItem] || 0) + 1;
}

// Tira 1 de uma pilha. Quando acaba, o item sai da pilha.
// Devolve true se conseguiu, false se não havia nenhum.
function tirarDaPilha(pilha, idItem) {
    if (pilha[idItem] === undefined) {
        return false;
    }
    pilha[idItem] = pilha[idItem] - 1;
    if (pilha[idItem] <= 0) {
        delete pilha[idItem];
    }
    return true;
}

// Guarda um item encontrado no lugar certo do inventário
function guardarItem(idItem) {
    if (comidas[idItem] !== undefined) {
        somarNaPilha(inventario.comidas, idItem);
    } else if (itens[idItem].tipo === "equipavel") {
        inventario.equipaveis.push({ item: idItem, equipadoEm: null });
    } else if (itens[idItem].tipo === "diverso") {
        somarNaPilha(inventario.diversos, idItem);
    } else {
        somarNaPilha(inventario.consumiveis, idItem);
    }
}

// Os itens equipados em um pet
function itensEquipados(pet) {
    return inventario.equipaveis.filter((equipavel) => equipavel.equipadoEm === pet.id);
}
