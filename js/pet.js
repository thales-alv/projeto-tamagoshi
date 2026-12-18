// Dados dos pets: como um pet é criado e a coleção de todos eles.

// Quantos pets podem ficar ativos (na tela) ao mesmo tempo
const LIMITE_ATIVOS = 3;

// A coleção: todos os pets do jogador, ativos e guardados
let pets = [];

// Cria um pet novo com os valores iniciais e devolve o objeto
function criarPet(nome) {
    return {
        nome: nome,

        idade: 0,
        estagio: "bebê",

        // true = na tela e simulando; false = guardado e pausado
        ativo: false,

        necessidades: {
            fome: 100,
            sede: 100,
            energia: 100,
            higiene: 100
        },

        emocoes: {
            felicidade: 100,
            estresse: 0
        },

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
