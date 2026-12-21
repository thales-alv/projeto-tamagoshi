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

// O texto do registro quando cada necessidade fica crítica
const AVISOS_CRITICOS = {
    fome: "está com muita fome",
    higiene: "precisa de um banho",
    energia: "está quase sem energia"
};

// Registra as necessidades que ACABARAM de ficar críticas neste segundo.
// "antes" são os valores do segundo anterior: sem essa comparação,
// o aviso se repetiria a cada segundo. Devolve true se registrou algo.
function avisarCriticas(pet, antes) {
    let avisou = false;
    for (const nome in AVISOS_CRITICOS) {
        if (antes[nome] > NIVEL_CRITICO && pet.necessidades[nome] <= NIVEL_CRITICO) {
            registrar(pet.nome + " " + AVISOS_CRITICOS[nome]);
            avisou = true;
        }
    }
    return avisou;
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

function estaComFome(pet) {
    return pet.necessidades.fome <= NIVEL_COM_FOME;
}

// Aplica no pet os efeitos de uma comida, venha ela da cesta ou de um achado
function comerComida(pet, idComida) {
    const comida = comidas[idComida];

    let felicidade = comida.felicidade;
    if (ehFavorita(pet, idComida)) {
        felicidade = felicidade + BONUS_FAVORITA;
        pet.favoritaRevelada = true;
    }

    const n = pet.necessidades;
    n.fome = Math.min(100, n.fome + comida.fome);
    n.felicidade = Math.min(100, n.felicidade + felicidade);
}

// Se o pet está com fome e a cesta tem comida, ele come UMA.
// Devolve true se comeu.
function comerDaCesta(pet) {
    if (!estaComFome(pet) || pet.cesta.length === 0) {
        return false;
    }

    const posicao = escolherDaCesta(pet);
    const idComida = pet.cesta[posicao];
    pet.cesta.splice(posicao, 1);
    comerComida(pet, idComida);

    registrar(pet.nome + " comeu: " + nomeDoItem(idComida));
    if (pet.cesta.length === 0) {
        registrar("A cesta de " + pet.nome + " ficou vazia");
    }
    return true;
}

// Soma efeitos às necessidades do pet, sempre entre 0 e 100.
// Ex.: { felicidade: 1, energia: -10 }
function aplicarEfeitos(pet, efeitos) {
    const n = pet.necessidades;
    for (const nome in efeitos) {
        n[nome] = Math.max(0, Math.min(100, n[nome] + efeitos[nome]));
    }
}

// Conta 1 segundo de uso dos itens equipados no pet.
// A cada hora completa, aplica os "efeitosPorHora" do item.
function usarEquipados(pet) {
    for (const equipavel of itensEquipados(pet)) {
        equipavel.segundos = (equipavel.segundos || 0) + 1;

        if (equipavel.segundos >= HORA) {
            equipavel.segundos = 0;
            const modelo = itens[equipavel.item];
            if (modelo !== undefined && modelo.efeitosPorHora !== undefined) {
                aplicarEfeitos(pet, modelo.efeitosPorHora);
            }
        }
    }
}

// Decide o que UM pet está fazendo, com base nas necessidades dele
function estadoPet(pet) {
    if (estaComFome(pet)) {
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
// jogoAberto: com o jogo fechado, os pets só encontram comida (ver coleta.js).
// Devolve true se alguém comeu, encontrou algo ou ficou mal (a tela precisa ser refeita).
function simularSegundo(jogoAberto) {
    let mudou = false;

    for (const pet of petsAtivos()) {
        const antes = { ...pet.necessidades };   // uma cópia dos valores
        atualizarNecessidades(pet);
        usarEquipados(pet);

        if (comerDaCesta(pet)) {
            mudou = true;
        }
        if (coletar(pet, jogoAberto)) {
            mudou = true;
        }
        if (avisarCriticas(pet, antes)) {
            mudou = true;
        }
        estadoPet(pet);
    }
    return mudou;
}

// Avança vários segundos de uma vez, terminando no horário de agora
function avancarTempo(segundos, jogoAberto) {
    let mudou = false;
    const agora = Date.now();

    for (let i = 1; i <= segundos; i++) {
        horarioSimulado = agora - (segundos - i) * 1000;
        if (simularSegundo(jogoAberto)) {
            mudou = true;
        }
    }
    horarioSimulado = null;
    return mudou;
}
