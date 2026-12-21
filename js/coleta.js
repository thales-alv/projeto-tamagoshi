// Coleta: os pets ativos encontram itens enquanto o jogo está aberto.

// Tempo para encontrar um item, em segundos, sem nenhum modificador
const TEMPO_COLETA = 30 * 60;

// A coleta nunca fica mais lenta do que 10% da velocidade normal
const VELOCIDADE_MINIMA = 0.1;

// Velocidade de coleta do pet AGORA: 1 = normal, 1.5 = 50% mais rápido
function velocidadeColeta(pet) {
    return Math.max(VELOCIDADE_MINIMA, 1 + somarModificadores(pet, "coleta"));
}

// Quantos segundos faltam para o próximo achado, na velocidade atual
function tempoParaAchar(pet) {
    return (TEMPO_COLETA - pet.progressoColeta) / velocidadeColeta(pet);
}

// Junta em uma lista tudo que pode ser encontrado: comidas e itens
function listarAchados() {
    const achados = [];
    for (const id in comidas) {
        achados.push({ id: id, chance: comidas[id].chance });
    }
    for (const id in itens) {
        achados.push({ id: id, chance: itens[id].chance });
    }
    return achados;
}

// Sorteia um achado, respeitando a chance de cada um
function sortearAchado() {
    const achados = listarAchados();

    let total = 0;
    for (const achado of achados) {
        total = total + achado.chance;
    }

    // Sorteia um ponto entre 0 e o total e vê em qual achado ele caiu
    let ponto = Math.random() * total;
    for (const achado of achados) {
        ponto = ponto - achado.chance;
        if (ponto < 0) {
            return achado.id;
        }
    }
    return achados[achados.length - 1].id;
}

// Avança 1 segundo da coleta de UM pet.
// Devolve true se ele encontrou alguma coisa.
function coletar(pet) {
    pet.progressoColeta = pet.progressoColeta + velocidadeColeta(pet);

    if (pet.progressoColeta < TEMPO_COLETA) {
        return false;
    }
    pet.progressoColeta = 0;
    guardarItem(sortearAchado());
    return true;
}
