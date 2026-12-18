// Espécies e habilidades: os "modelos" fixos do jogo.
// Um pet não copia esses dados: ele só guarda o id da sua espécie.
//
// ATENÇÃO: as espécies e habilidades abaixo são SÓ PARA TESTE.
// Nomes, números e habilidades definitivos serão decididos pelo autor do jogo.

// Os elementos que existem no jogo: id (usado no código) e nome (mostrado na tela).
// A tabela de vantagens vem depois.
const elementos = {
    fogo: { nome: "Fogo" },
    agua: { nome: "Água" },
    planta: { nome: "Planta" }
};

// Habilidades: por enquanto só nome e descrição, sem efeito no jogo
const habilidades = {
    "pele-quente": {
        nome: "Pele Quente",
        descricao: "Teste: no futuro, aumenta o ataque."
    },
    "casca-dura": {
        nome: "Casca Dura",
        descricao: "Teste: no futuro, aumenta a defesa."
    },
    "fotossintese": {
        nome: "Fotossíntese",
        descricao: "Teste: no futuro, recupera energia durante o dia."
    }
};

// Espécies: elemento, atributos base e habilidades de cada uma
const especies = {
    brasinha: {
        nome: "Brasinha",
        elemento: "fogo",
        atributosBase: { vida: 44, ataque: 14, defesa: 8, magia: 10, velocidade: 12, sorte: 6 },
        habilidades: ["pele-quente"]
    },
    gotinha: {
        nome: "Gotinha",
        elemento: "agua",
        atributosBase: { vida: 45, ataque: 8, defesa: 14, magia: 10, velocidade: 9, sorte: 8 },
        habilidades: ["casca-dura"]
    },
    brotinho: {
        nome: "Brotinho",
        elemento: "planta",
        atributosBase: { vida: 42, ataque: 9, defesa: 9, magia: 14, velocidade: 10, sorte: 10 },
        habilidades: ["fotossintese"]
    }
};
