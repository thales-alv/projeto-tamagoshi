// Ícones: o desenho em pixel art de cada item e comida, no mesmo formato
// dos pets (ver sprites.js): 16 linhas com 16 letras, e o ponto é transparente.
//
// ATENÇÃO: os ícones abaixo são PROVISÓRIOS.
// O id de cada ícone é o mesmo id da comida (comidas.js) ou do item (inventario.js).

const icones = {
    bife: {
        cores: {
            "#": { matiz: 0, saturacao: 50, luz: 15 },    // contorno
            "r": { matiz: 4, saturacao: 65, luz: 48 },    // carne
            "g": { matiz: 30, saturacao: 70, luz: 82 },   // gordura
            "b": { matiz: 30, saturacao: 35, luz: 65 },   // borda do osso
            "w": { matiz: 45, saturacao: 60, luz: 94 }    // osso
        },
        desenho: [
            "................",
            "......#####.....",
            "....##rrrrr##...",
            "...#rrrrrrrrr#..",
            "..#rrrrrbbrrrr#.",
            "..#rrrrbwwbrrr#.",
            ".#rrrrrbwwbrrr#.",
            ".#rrrrrrbbrrrg#.",
            ".#rrrrrrrrrrrg#.",
            ".#grrrrrrrrrg#..",
            ".#ggrrrrrrrgg#..",
            "..#gggrrrggg#...",
            "...##ggggg##....",
            ".....#####......",
            "................",
            "................"
        ]
    },
    maca: {
        cores: {
            "#": { matiz: 350, saturacao: 50, luz: 14 },  // contorno
            "m": { matiz: 355, saturacao: 80, luz: 50 },  // casca
            "s": { matiz: 350, saturacao: 75, luz: 37 },  // sombra
            "b": { matiz: 5, saturacao: 100, luz: 82 },   // brilho
            "t": { matiz: 28, saturacao: 50, luz: 34 },   // cabinho
            "f": { matiz: 110, saturacao: 55, luz: 45 }   // folha
        },
        desenho: [
            "................",
            "........#.###...",
            ".......#t#fff#..",
            ".......tt#ff#...",
            "...####tt####...",
            "..#mmmm##mmmm#..",
            ".#mbbmmmmmmmms#.",
            ".#mbmmmmmmmmss#.",
            ".#mbmmmmmmmmss#.",
            ".#mmmmmmmmmmss#.",
            ".#mmmmmmmmmmss#.",
            "..#mmmmmmmmss#..",
            "..#mmmmmmmsss#..",
            "...#mmmmssss#...",
            "....########....",
            "................"
        ]
    },
    pirulito: {
        cores: {
            "#": { matiz: 320, saturacao: 45, luz: 17 },  // contorno
            "p": { matiz: 330, saturacao: 85, luz: 62 },  // doce
            "w": { matiz: 340, saturacao: 100, luz: 94 }, // espiral
            "s": { matiz: 40, saturacao: 45, luz: 88 }    // palito
        },
        desenho: [
            "................",
            ".....#####......",
            "...##ppwww##....",
            "..#pppppwwww#...",
            "..#pwwwwpppw#...",
            ".#pwwppwwpppw#..",
            ".#pwwpwpwwppw#..",
            ".#pwwppppwppw#..",
            "..#pwwwwwwpp#...",
            "..#ppppppppp#...",
            "...##ppppp##....",
            ".....##s##......",
            "......#s#.......",
            "......#s#.......",
            "......#s#.......",
            "......###......."
        ]
    }
};
