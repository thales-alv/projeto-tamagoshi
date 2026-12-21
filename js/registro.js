// Registro (log): os acontecimentos importantes do jogo, com o horário.
// Para registrar algo novo, basta chamar registrar("texto") de qualquer sistema.

// Quantos acontecimentos ficam guardados. Os mais antigos são apagados.
const LIMITE_REGISTRO = 300;

// Do mais antigo para o mais novo.
// Ex.: [{ horario: 1765912345678, texto: "Pip encontrou: Maçã" }]
let registro = [];

// O horário do segundo que está sendo simulado (ver avancarTempo, em needs.js).
// Com o jogo fechado, a simulação passa por horários do passado:
// assim, cada acontecimento é registrado na hora em que realmente aconteceu.
// null = nenhuma simulação rodando: vale o horário do relógio.
let horarioSimulado = null;

function registrar(texto) {
    let horario = Date.now();
    if (horarioSimulado !== null) {
        horario = horarioSimulado;
    }
    registro.push({ horario: horario, texto: texto });

    if (registro.length > LIMITE_REGISTRO) {
        registro.shift();
    }
}
