// Dados dos pets: como um pet é criado e a coleção de todos eles.

// Quantos pets podem ficar ativos (na tela) ao mesmo tempo
const LIMITE_ATIVOS = 3;

// Quantos slots cada aba do Box tem
const SLOTS_POR_ABA = 30;

// Quantas comidas cabem na cesta de cada pet
const LIMITE_CESTA = 6;

// Quanto a cor de um pet pode se afastar da cor da espécie, para mais ou para menos
const VARIACAO_MATIZ = 15;
const VARIACAO_LUZ = 6;

// A coleção: todos os pets do jogador, ativos e guardados no Box
let pets = [];

// Quantas abas do Box o jogador tem (no futuro, dá para desbloquear mais)
let abasBox = 1;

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

// Sorteia um número inteiro entre -limite e +limite.
// Ex.: com limite 15, pode sair -15, -3, 0, 8, 15...
function sortearDesvio(limite) {
    return Math.floor(Math.random() * (limite * 2 + 1)) - limite;
}

// Sorteia a variação de cor do pet. Ex.: { matiz: -8, luz: 3 }
function sortearVariacaoCor() {
    return {
        matiz: sortearDesvio(VARIACAO_MATIZ),
        luz: sortearDesvio(VARIACAO_LUZ)
    };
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
            felicidade: FELICIDADE_BASE
        },

        // As comidas que o jogador separou para este pet. Ex.: ["maca", "bife"]
        cesta: [],

        // O tipo favorito é sorteado e fica escondido até o pet comer algo desse tipo
        comidaFavorita: sortearTipoFavorito(),
        favoritaRevelada: false,

        // Quanto já andou até o próximo achado (ver coleta.js)
        progressoColeta: 0,

        // Escondidos do jogador: a variação individual de cada atributo
        multiplicadores: sortearMultiplicadores(especie),

        // A diferença de cor deste pet em relação à cor da espécie
        variacaoCor: sortearVariacaoCor(),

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

// Quantos itens um pet pode ter equipados ao mesmo tempo
const LIMITE_EQUIPADOS = 1;

// Calcula o valor de um atributo do pet:
// base da espécie x multiplicador + modificadores (itens, habilidades...).
// Ex.: sorte base 10 x 1.04 = 10.4, que vira 10. Com um trevo (+5), 15.
function calcularAtributo(pet, atributo) {
    const base = especies[pet.especie].atributosBase[atributo];
    return Math.round(base * pet.multiplicadores[atributo]) + somarModificadores(pet, atributo);
}

// Devolve só os pets que estão ativos
function petsAtivos() {
    return pets.filter((pet) => pet.ativo);
}

// Devolve só os pets guardados no Box
function petsNoBox() {
    return pets.filter((pet) => !pet.ativo);
}

// Quantos pets cabem no Box, somando todas as abas
function capacidadeBox() {
    return abasBox * SLOTS_POR_ABA;
}

function boxCheio() {
    return petsNoBox().length >= capacidadeBox();
}

// Coloca um pet novo na coleção, direto no Box.
// Devolve true se conseguiu, false se o Box está cheio.
function adicionarAoBox(pet) {
    if (boxCheio()) {
        return false;
    }
    pet.ativo = false;
    pets.push(pet);
    return true;
}

// Tenta ativar um pet. Devolve true se conseguiu, false se já há 3 ativos.
function ativarPet(pet) {
    if (petsAtivos().length >= LIMITE_ATIVOS) {
        return false;
    }
    pet.ativo = true;
    return true;
}

// Guarda um pet no Box: ele sai da tela e para de simular.
// Devolve true se conseguiu, false se o Box está cheio.
function guardarPet(pet) {
    if (boxCheio()) {
        return false;
    }
    pet.ativo = false;
    return true;
}
