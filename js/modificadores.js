// Modificadores: tudo que aumenta ou diminui um número do pet passa por aqui.
// Formato: { atributo: "coleta", valor: 0.2, origem: "Mochila" }
//
// Atributos de batalha (vida, ataque, defesa, magia, velocidade, sorte):
// o valor são PONTOS. Ex.: 5 = +5 de sorte.
//
// Os outros usam PORCENTAGEM: 0.2 = +20%, -0.5 = -50%.
//   "coleta": velocidade para encontrar itens
//   "perdaHigiene": velocidade com que a higiene cai (-0.5 = cai na metade da velocidade)
//   "perdaEnergia": velocidade com que a energia cai

// Junta TODOS os modificadores que agem sobre um pet neste momento.
// Para uma novidade (mundo, personalidade, consumíveis) agir sobre os pets,
// basta colocar os modificadores dela nesta lista.
function modificadoresDoPet(pet) {
    const lista = [];

    // Felicidade: muda a velocidade da coleta
    lista.push({
        atributo: "coleta",
        valor: bonusFelicidade(pet.necessidades.felicidade),
        origem: "Felicidade"
    });

    // Habilidades ativas
    for (const habilidade of pet.habilidades) {
        if (habilidade.ativa) {
            juntarModificadores(lista, habilidades[habilidade.id]);
        }
    }

    // Itens equipados neste pet
    for (const equipavel of itensEquipados(pet)) {
        juntarModificadores(lista, itens[equipavel.item]);
    }

    return lista;
}

// Quanto a felicidade muda a velocidade da coleta:
//   100 -> 2x mais rápido (metade do tempo)
//    75 -> 50% mais rápido
//    50 -> não muda nada
//    25 -> demora 50% a mais
//     0 -> demora o dobro
function bonusFelicidade(felicidade) {
    // Distância até a base: 1 em felicidade 100, 0 em 50, -1 em 0
    const distancia = (felicidade - FELICIDADE_BASE) / 50;

    if (distancia >= 0) {
        return distancia;
    }
    // Abaixo da base, quem cresce é o TEMPO: em 0, ele é 2x maior.
    // Tempo 2x maior = metade da velocidade = modificador de -0.5
    const tempo = 1 - distancia;
    return 1 / tempo - 1;
}

// Copia para a lista os modificadores de um modelo (se ele tiver algum)
function juntarModificadores(lista, modelo) {
    if (modelo === undefined || modelo.modificadores === undefined) {
        return;
    }
    for (const modificador of modelo.modificadores) {
        lista.push({
            atributo: modificador.atributo,
            valor: modificador.valor,
            origem: modelo.nome
        });
    }
}

// Soma os modificadores de UM atributo. Ex.: 0.3 + 0.2 = 0.5 (+50%)
function somarModificadores(pet, atributo) {
    let soma = 0;
    for (const modificador of modificadoresDoPet(pet)) {
        if (modificador.atributo === atributo) {
            soma = soma + modificador.valor;
        }
    }
    return soma;
}
