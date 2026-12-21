// Movimento: por onde os pets ativos andam na área principal.
// É só visual: não muda nada no pet e não é salvo.

// Tamanhos em pixels da tela
const AREA_LARGURA = 480;
const AREA_ALTURA = 360;
const AREA_HORIZONTE = 120;   // altura do céu: os pets só andam abaixo dele
const TAMANHO_PET = 64;       // 16 x 4

const VELOCIDADE_ANDAR = 40;  // pixels por segundo
const ESPERA_MINIMA = 1;      // segundos parado entre uma caminhada e outra
const ESPERA_MAXIMA = 5;

// Onde cada pet está, pelo id do pet
let posicoes = {};

// Sorteia um número entre o mínimo e o máximo
function sortearEntre(minimo, maximo) {
    return minimo + Math.random() * (maximo - minimo);
}

// Sorteia um ponto do chão. O ponto é o canto de cima, à esquerda, do pet,
// por isso o limite desconta o tamanho dele: assim ele nunca sai da área.
function sortearPonto() {
    return {
        x: sortearEntre(0, AREA_LARGURA - TAMANHO_PET),
        y: sortearEntre(AREA_HORIZONTE - TAMANHO_PET / 2, AREA_ALTURA - TAMANHO_PET)
    };
}

// Devolve a posição de um pet. Na primeira vez, sorteia onde ele aparece.
function posicaoDoPet(pet) {
    if (posicoes[pet.id] === undefined) {
        const ponto = sortearPonto();
        posicoes[pet.id] = {
            x: ponto.x,
            y: ponto.y,
            destino: sortearPonto(),
            espera: sortearEntre(0, ESPERA_MAXIMA),
            andando: false,
            viradoEsquerda: false
        };
    }
    return posicoes[pet.id];
}

// Move UM pet. "segundos" é o tempo desde o último quadro (ex.: 0.016)
function moverPet(pet, segundos) {
    const posicao = posicaoDoPet(pet);
    posicao.andando = false;

    // Dormindo, ele fica parado
    if (pet.estado === "dormindo") {
        return;
    }

    // Ainda está descansando entre duas caminhadas
    if (posicao.espera > 0) {
        posicao.espera = posicao.espera - segundos;
        return;
    }

    const distanciaX = posicao.destino.x - posicao.x;
    const distanciaY = posicao.destino.y - posicao.y;
    const distancia = Math.hypot(distanciaX, distanciaY);
    const passo = VELOCIDADE_ANDAR * segundos;

    // Chegou: descansa um pouco e escolhe o próximo destino
    if (distancia <= passo) {
        posicao.x = posicao.destino.x;
        posicao.y = posicao.destino.y;
        posicao.destino = sortearPonto();
        posicao.espera = sortearEntre(ESPERA_MINIMA, ESPERA_MAXIMA);
        return;
    }

    // Anda um passo na direção do destino
    posicao.x = posicao.x + (distanciaX / distancia) * passo;
    posicao.y = posicao.y + (distanciaY / distancia) * passo;
    posicao.andando = true;
    posicao.viradoEsquerda = distanciaX < 0;
}
