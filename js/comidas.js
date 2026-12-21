// Comidas: os tipos e o catálogo de comidas do jogo.
//
// Para criar uma comida nova, basta adicionar um bloco em "comidas".
// Para criar um tipo novo, basta adicionar uma linha em "tiposComida".

const tiposComida = {
    carne: { nome: "Carne" },
    fruta: { nome: "Fruta" },
    doce: { nome: "Doce" }
};

// fome: quanto recupera de fome
// felicidade: quanto dá de felicidade para qualquer pet (0 nas comidas comuns)
// chance: o peso no sorteio dos achados, comparado só com as outras comidas.
//         Uma comida com chance 2 aparece duas vezes mais do que uma com chance 1.
const comidas = {
    bife: { nome: "Bife", tipo: "carne", fome: 40, felicidade: 0, chance: 1 },
    maca: { nome: "Maçã", tipo: "fruta", fome: 40, felicidade: 0, chance: 1 },
    pirulito: { nome: "Pirulito", tipo: "doce", fome: 40, felicidade: 0, chance: 1 }
};

// Felicidade a mais quando a comida é do tipo favorito do pet
const BONUS_FAVORITA = 1;

// Sorteia um dos tipos de comida. Usado quando o pet é criado.
function sortearTipoFavorito() {
    const tipos = Object.keys(tiposComida);
    return tipos[Math.floor(Math.random() * tipos.length)];
}

// Diz se uma comida é do tipo favorito de um pet
function ehFavorita(pet, idComida) {
    return comidas[idComida].tipo === pet.comidaFavorita;
}
