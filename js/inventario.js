// Inventário: o estoque de itens compartilhado por todos os pets.

// Catálogo dos itens que existem no jogo (os "modelos").
// Vazio por enquanto: os itens serão criados pelo autor do jogo.
// Formato planejado:
//   "maca": { nome: "Maçã", tipo: "consumivel", descricao: "..." }
const itens = {};

// O que o jogador tem guardado (a "instância", que é salva)
let inventario = {
    // Consumíveis ficam empilhados: id do item -> quantidade
    // Ex.: { "maca": 12, "pocao": 3 }
    consumiveis: {},

    // Equipáveis ficam um a um, porque cada um pode estar num pet diferente
    // Ex.: [{ item: "mochila", equipadoEm: null }]
    equipaveis: []
};

// Devolve o nome de um item para mostrar na tela
function nomeDoItem(idItem) {
    if (itens[idItem] !== undefined) {
        return itens[idItem].nome;
    }
    return idItem;
}

// Diz se o inventário está completamente vazio
function inventarioVazio() {
    return Object.keys(inventario.consumiveis).length === 0 && inventario.equipaveis.length === 0;
}
