// Itens: o catálogo de consumíveis, equipáveis e diversos.
// (As comidas têm um catálogo próprio, em comidas.js.)
//
// Campos de todo item:
//   nome, descricao: o que aparece na tela
//   tipo: a categoria do item
//     "consumivel": gasta ao usar
//     "equipavel": fica preso a um pet
//     "diverso": sem uso imediato; no futuro, material para receitas e fabricação
//   chance: o peso no sorteio, comparado SÓ com os itens da mesma categoria.
//     Quanto menor, mais raro. O peso de cada categoria fica em coleta.js.
//
// O que um item pode fazer (use só o que precisar):
//   efeitos: muda necessidades na hora de usar. Ex.: { energia: 20 }
//   efeitosPorHora: muda necessidades a cada 1 hora equipado. Ex.: { higiene: 1 }
//   modificadores: agem enquanto estiver equipado (ver modificadores.js)
//   elemento: só pets deste elemento podem equipar. Sem este campo, qualquer um pode.
const itens = {
    // ---------- Consumíveis ----------
    energetico: {
        nome: "Energético",
        tipo: "consumivel",
        descricao: "+20 de energia",
        chance: 1,
        efeitos: { energia: 20 }
    },
    desodorante: {
        nome: "Desodorante",
        tipo: "consumivel",
        descricao: "+20 de higiene",
        chance: 1,
        efeitos: { higiene: 20 }
    },
    bolinha: {
        nome: "Bolinha",
        tipo: "consumivel",
        descricao: "+1 de felicidade, -10 de energia",
        chance: 1,
        efeitos: { felicidade: 1, energia: -10 }
    },

    // ---------- Equipáveis ----------
    carvao: {
        nome: "Carvão",
        tipo: "equipavel",
        descricao: "+1 de energia a cada hora",
        chance: 1,
        elemento: "fogo",
        efeitosPorHora: { energia: 1 }
    },
    trevo: {
        nome: "Trevo de 4 folhas",
        tipo: "equipavel",
        descricao: "+5 de sorte",
        chance: 1,
        elemento: "planta",
        modificadores: [{ atributo: "sorte", valor: 5 }]
    },
    esponja: {
        nome: "Esponja de banho",
        tipo: "equipavel",
        descricao: "+1 de higiene a cada hora",
        chance: 1,
        efeitosPorHora: { higiene: 1 }
    },

    // ---------- Diversos ----------
    // Ainda sem uso no jogo: no futuro, materiais para receitas e fabricação
    madeira: {
        nome: "Madeira",
        tipo: "diverso",
        descricao: "Material",
        chance: 1
    },
    pedra: {
        nome: "Pedra",
        tipo: "diverso",
        descricao: "Material",
        chance: 1
    },
    folha: {
        nome: "Folha",
        tipo: "diverso",
        descricao: "Material",
        chance: 1
    }
};
