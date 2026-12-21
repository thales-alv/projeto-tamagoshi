// Coleta: os pets ativos encontram itens.
// Com o jogo aberto, encontram de tudo. Com ele fechado, só comida.

// Tempo para encontrar um item, em segundos, sem nenhum modificador
const TEMPO_COLETA = 30 * 60;

// A coleta nunca fica mais lenta do que 10% da velocidade normal
const VELOCIDADE_MINIMA = 0.1;

// Com o jogo fechado, a coleta anda a 1/4 da velocidade: um achado a cada 2 horas
const VELOCIDADE_JOGO_FECHADO = 0.25;

// Velocidade de coleta do pet AGORA: 1 = normal, 1.5 = 50% mais rápido
function velocidadeColeta(pet) {
    return Math.max(VELOCIDADE_MINIMA, 1 + somarModificadores(pet, "coleta"));
}

// Quantos segundos faltam para o próximo achado, na velocidade atual
function tempoParaAchar(pet) {
    return (TEMPO_COLETA - pet.progressoColeta) / velocidadeColeta(pet);
}

// Peso de cada categoria no sorteio dos achados. Somam 100: são porcentagens.
// Categoria sem nenhum item não entra na conta: as outras dividem o total.
const PESO_CATEGORIAS = {
    diverso: 50,
    comida: 30,
    consumivel: 15,
    equipavel: 5
};

// A cada tantos pontos de sorte, o pet sorteia um item a mais e fica com o mais raro
const SORTE_POR_ITEM_EXTRA = 50;

// Monta a lista do que pode ser encontrado, separada por categoria.
// Ex.: { comida: [{ id: "bife", chance: 1 }, ...], equipavel: [...] }
// Com o jogo fechado, só existe a categoria comida.
function achadosPorCategoria(jogoAberto) {
    const categorias = { comida: [] };
    for (const id in comidas) {
        categorias.comida.push({ id: id, chance: comidas[id].chance });
    }

    if (jogoAberto) {
        for (const id in itens) {
            const tipo = itens[id].tipo;
            if (categorias[tipo] === undefined) {
                categorias[tipo] = [];
            }
            categorias[tipo].push({ id: id, chance: itens[id].chance });
        }
    }
    return categorias;
}

function somarChances(lista) {
    let total = 0;
    for (const achado of lista) {
        total = total + achado.chance;
    }
    return total;
}

// Calcula a probabilidade REAL de cada item, de 0 a 1:
//   probabilidade = parte da categoria x parte do item dentro dela
// Ex.: equipável é 5% e o carvão é 1/3 dos equipáveis: 0.05 x 0.333 = 0.0167 (1,67%)
function listarAchados(jogoAberto) {
    const categorias = achadosPorCategoria(jogoAberto);

    let pesoTotal = 0;
    for (const nome in categorias) {
        // Só conta a categoria se algum item dela puder sair
        if (somarChances(categorias[nome]) > 0) {
            pesoTotal = pesoTotal + PESO_CATEGORIAS[nome];
        }
    }

    const achados = [];
    for (const nome in categorias) {
        const parteCategoria = PESO_CATEGORIAS[nome] / pesoTotal;
        const total = somarChances(categorias[nome]);

        for (const achado of categorias[nome]) {
            if (achado.chance > 0) {
                achados.push({ id: achado.id, probabilidade: parteCategoria * (achado.chance / total) });
            }
        }
    }
    return achados;
}

// Sorteia UM item da lista, respeitando a probabilidade de cada um
function sortearUm(achados) {
    // As probabilidades somam 1. Sorteia um ponto e vê em qual item ele caiu.
    let ponto = Math.random();
    for (const achado of achados) {
        ponto = ponto - achado.probabilidade;
        if (ponto < 0) {
            return achado;
        }
    }
    return achados[achados.length - 1];
}

// Quantos itens o pet sorteia em cada achado: 1, mais 1 a cada 50 de sorte
function quantidadeSorteios(pet) {
    return 1 + Math.max(0, Math.floor(calcularAtributo(pet, "sorte") / SORTE_POR_ITEM_EXTRA));
}

// Sorteia o que o pet encontra e devolve o id.
// Com sorte alta, sorteia vários itens e fica só com o mais raro.
function sortearAchado(pet, jogoAberto) {
    const achados = listarAchados(jogoAberto);
    let escolhido = sortearUm(achados);

    for (let i = 1; i < quantidadeSorteios(pet); i++) {
        const outro = sortearUm(achados);
        if (outro.probabilidade < escolhido.probabilidade) {
            escolhido = outro;
        }
    }
    return escolhido.id;
}

// Avança 1 segundo da coleta de UM pet.
// Devolve true se ele encontrou alguma coisa.
function coletar(pet, jogoAberto) {
    let avanco = velocidadeColeta(pet);
    if (!jogoAberto) {
        avanco = avanco * VELOCIDADE_JOGO_FECHADO;
    }
    pet.progressoColeta = pet.progressoColeta + avanco;

    if (pet.progressoColeta < TEMPO_COLETA) {
        return false;
    }
    pet.progressoColeta = 0;

    const idItem = sortearAchado(pet, jogoAberto);

    // Jogo fechado e pet com fome: ele come o que achou, em vez de guardar.
    // A cesta vem antes: se chegou aqui com fome, ela já está vazia.
    if (!jogoAberto && estaComFome(pet)) {
        comerComida(pet, idItem);
        registrar(pet.nome + " encontrou e comeu: " + nomeDoItem(idItem));
        return true;
    }

    guardarItem(idItem);
    registrar(pet.nome + " encontrou: " + nomeDoItem(idItem));
    return true;
}
