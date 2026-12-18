// Dados dos pets: como um pet é criado e a coleção de todos eles.

// Quantos pets podem ficar ativos (na tela) ao mesmo tempo
const LIMITE_ATIVOS = 3;

// A coleção: todos os pets do jogador, ativos e guardados
let pets = [];

// Gera um identificador único, como "pet-1765912345678-4821".
// Dois pets podem ter o mesmo nome, mas nunca o mesmo id.
function gerarId() {
    return "pet-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

// Sorteia um multiplicador entre 0.90 e 1.10, com 2 casas decimais
function sortearMultiplicador() {
    const sorteado = 0.9 + Math.random() * 0.2;
    return Math.round(sorteado * 100) / 100;
}

// Sorteia um multiplicador para cada atributo da espécie.
// Ex.: { vida: 1.04, ataque: 0.93, defesa: 1.10, ... }
function sortearMultiplicadores(especie) {
    const multiplicadores = {};
    for (const atributo in especie.atributosBase) {
        multiplicadores[atributo] = sortearMultiplicador();
    }
    return multiplicadores;
}

// Monta a lista de habilidades do pet a partir da espécie, todas ativas.
// Ex.: [{ id: "pele-quente", ativa: true }]
function habilidadesDaEspecie(especie) {
    const lista = [];
    for (const id of especie.habilidades) {
        lista.push({ id: id, ativa: true });
    }
    return lista;
}

// Cria um pet novo de uma espécie e devolve o objeto
function criarPet(nome, idEspecie) {
    const especie = especies[idEspecie];

    return {
        id: gerarId(),
        nome: nome,

        // Fixa: decidida aqui e nunca mais alterada
        especie: idEspecie,

        idade: 0,
        estagio: "bebê",

        // true = na tela e simulando; false = guardado no Box e pausado
        ativo: false,

        necessidades: {
            fome: 100,
            higiene: 100,
            energia: 100,
            felicidade: 100
        },

        // Escondidos do jogador: a variação individual de cada atributo
        multiplicadores: sortearMultiplicadores(especie),

        habilidades: habilidadesDaEspecie(especie),

        personalidade: {
            curiosidade: 50,
            sociabilidade: 50,
            preguica: 50,
            agressividade: 20,
            inteligencia: 40
        },

        // O que o pet está fazendo agora: ocioso, dormindo, procurando comida...
        estado: "ocioso"
    };
}

// Calcula o valor de um atributo do pet: base da espécie x multiplicador.
// Ex.: ataque base 14 x 1.07 = 14.98, que vira 15.
function calcularAtributo(pet, atributo) {
    const base = especies[pet.especie].atributosBase[atributo];
    return Math.round(base * pet.multiplicadores[atributo]);
}

// Devolve só os pets que estão ativos
function petsAtivos() {
    return pets.filter((pet) => pet.ativo);
}

// Tenta ativar um pet. Devolve true se conseguiu, false se já há 3 ativos.
function ativarPet(pet) {
    if (petsAtivos().length >= LIMITE_ATIVOS) {
        return false;
    }
    pet.ativo = true;
    return true;
}

// Guarda um pet: ele sai da tela e para de simular
function guardarPet(pet) {
    pet.ativo = false;
}
