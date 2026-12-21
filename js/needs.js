// Necessidades: como elas mudam com o tempo e o que o pet faz sobre isso.

const HORA = 3600;   // uma hora, em segundos

// Quanto cada necessidade muda por segundo.
// "100 / (6 * HORA)" quer dizer: vai de 100 a 0 em 6 horas.
const PERDA_FOME = 100 / (6 * HORA);
const PERDA_HIGIENE = 100 / (24 * HORA);
const PERDA_ENERGIA = 100 / (16 * HORA);
const GANHO_ENERGIA_DORMINDO = PERDA_ENERGIA * 3;

// Felicidade
const FELICIDADE_BASE = 50;                  // com quanto o pet nasce; não muda a coleta
const PERDA_FELICIDADE = 2 / HORA;          // 2 por hora, só enquanto algo está crítico

// Neste nível ou abaixo, a necessidade é crítica
const NIVEL_CRITICO = 20;

// Com a fome neste nível ou abaixo, o pet vai até a cesta
const NIVEL_COM_FOME = 30;

// Velocidade de uma perda com os modificadores: 1 = normal, 0.5 = metade.
// Nunca fica negativa: um modificador não faz a necessidade subir sozinha.
function velocidadePerda(pet, atributo) {
    return Math.max(0, 1 + somarModificadores(pet, atributo));
}

// Atualiza as necessidades de UM pet (1 segundo)
function atualizarNecessidades(pet) {
    const n = pet.necessidades;

    n.fome = Math.max(0, n.fome - PERDA_FOME);
    n.higiene = Math.max(0, n.higiene - PERDA_HIGIENE * velocidadePerda(pet, "perdaHigiene"));

    if (pet.estado === "dormindo") {
        n.energia = Math.min(100, n.energia + GANHO_ENERGIA_DORMINDO);
    } else {
        n.energia = Math.max(0, n.energia - PERDA_ENERGIA * velocidadePerda(pet, "perdaEnergia"));
    }

    atualizarFelicidade(n);
}

// O tempo sozinho não muda a felicidade: ela só cai enquanto
// alguma necessidade está crítica. Comer uma comida favorita faz ela subir.
function atualizarFelicidade(n) {
    const algumaCritica = n.fome <= NIVEL_CRITICO || n.higiene <= NIVEL_CRITICO || n.energia <= NIVEL_CRITICO;

    if (algumaCritica) {
        n.felicidade = Math.max(0, n.felicidade - PERDA_FELICIDADE);
    }
}

// Escolhe a posição da comida que o pet vai comer:
// a primeira favorita ou, se não houver, a primeira da cesta.
function escolherDaCesta(pet) {
    for (let i = 0; i < pet.cesta.length; i++) {
        if (ehFavorita(pet, pet.cesta[i])) {
            return i;
        }
    }
    return 0;
}

// Se o pet está com fome e a cesta tem comida, ele come UMA.
// Devolve true se comeu.
function comerDaCesta(pet) {
    if (pet.necessidades.fome > NIVEL_COM_FOME || pet.cesta.length === 0) {
        return false;
    }

    const posicao = escolherDaCesta(pet);
    const idComida = pet.cesta[posicao];
    const comida = comidas[idComida];
    pet.cesta.splice(posicao, 1);

    let felicidade = comida.felicidade;
    if (ehFavorita(pet, idComida)) {
        felicidade = felicidade + BONUS_FAVORITA;
        pet.favoritaRevelada = true;
    }

    const n = pet.necessidades;
    n.fome = Math.min(100, n.fome + comida.fome);
    n.felicidade = Math.min(100, n.felicidade + felicidade);
    return true;
}

// Decide o que UM pet está fazendo, com base nas necessidades dele
function estadoPet(pet) {
    if (pet.necessidades.fome <= NIVEL_COM_FOME) {
        pet.estado = "com fome";
    } else if (pet.necessidades.energia <= 20) {
        pet.estado = "dormindo";
    } else if (pet.necessidades.energia < 100 && pet.estado === "dormindo") {
        pet.estado = "dormindo";
    } else {
        pet.estado = "ocioso";
    }
}

// Avança 1 segundo da simulação para TODOS os pets ativos.
// Os guardados não entram aqui, por isso ficam pausados.
// jogoAberto: com o jogo fechado, os pets comem mas não encontram itens.
// Devolve true se alguém comeu ou encontrou algo (a tela precisa ser refeita).
function simularSegundo(jogoAberto) {
    let mudou = false;

    for (const pet of petsAtivos()) {
        atualizarNecessidades(pet);

        if (comerDaCesta(pet)) {
            mudou = true;
        }
        if (jogoAberto && coletar(pet)) {
            mudou = true;
        }
        estadoPet(pet);
    }
    return mudou;
}

// Avança vários segundos de uma vez
function avancarTempo(segundos, jogoAberto) {
    let mudou = false;
    for (let i = 0; i < segundos; i++) {
        if (simularSegundo(jogoAberto)) {
            mudou = true;
        }
    }
    return mudou;
}
