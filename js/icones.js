// Ícones: o desenho em pixel art de cada item e comida, no mesmo formato
// dos pets (ver sprites.js): 16 linhas com 16 letras, e o ponto é transparente.
//
// ATENÇÃO: os ícones abaixo são PROVISÓRIOS.
// O id de cada ícone é o mesmo id da comida (comidas.js) ou do item (itens.js).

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
    },
    energetico: {
        cores: {
            "#": { matiz: 220, saturacao: 50, luz: 14 },
            "c": { matiz: 215, saturacao: 80, luz: 52 },
            "s": { matiz: 220, saturacao: 75, luz: 38 },
            "y": { matiz: 50, saturacao: 100, luz: 60 },
            "l": { matiz: 210, saturacao: 15, luz: 78 }
        },
        desenho: [
            "................",
            ".....######.....",
            "....#llllll#....",
            "....########....",
            "....#cccccs#....",
            "....#cccycs#....",
            "....#ccyycs#....",
            "....#cyyccs#....",
            "....#yyyyys#....",
            "....#ccyycs#....",
            "....#cyyccs#....",
            "....#cycccs#....",
            "....#cccccs#....",
            "....########....",
            "....#llllll#....",
            ".....######....."
        ]
    },
    desodorante: {
        cores: {
            "#": { matiz: 180, saturacao: 45, luz: 14 },
            "g": { matiz: 170, saturacao: 55, luz: 50 },
            "s": { matiz: 175, saturacao: 55, luz: 37 },
            "w": { matiz: 0, saturacao: 0, luz: 97 },
            "p": { matiz: 175, saturacao: 20, luz: 80 },
            "t": { matiz: 0, saturacao: 0, luz: 88 },
            "v": { matiz: 195, saturacao: 80, luz: 72 }
        },
        desenho: [
            "................",
            ".v.v..####......",
            "v.v.v.#tt#......",
            ".v.v..#tt#......",
            ".....######.....",
            "....#pppppp#....",
            "....########....",
            "....#gggggs#....",
            "....#gwwwgs#....",
            "....#gwgwgs#....",
            "....#gwwwgs#....",
            "....#gggggs#....",
            "....#gggggs#....",
            "....#gggggs#....",
            "....#gggggs#....",
            "....########...."
        ]
    },
    bolinha: {
        cores: {
            "#": { matiz: 0, saturacao: 40, luz: 15 },
            "r": { matiz: 2, saturacao: 80, luz: 55 },
            "b": { matiz: 5, saturacao: 100, luz: 82 },
            "w": { matiz: 45, saturacao: 50, luz: 95 },
            "y": { matiz: 48, saturacao: 95, luz: 58 }
        },
        desenho: [
            "................",
            ".....######.....",
            "...##rrrrww##...",
            "..#rrrrrrwwww#..",
            "..#rbrrrrwwww#..",
            ".#rbrrrrrwwwww#.",
            ".#rrrrrryywwww#.",
            ".#rrrrryyyywww#.",
            ".#wwwwwyyyyrrr#.",
            ".#wwwwwwyyrrrr#.",
            ".#wwwwwwwrrrrr#.",
            "..#wwwwwwrrrr#..",
            "..#wwwwwwrrrr#..",
            "...##wwwwrr##...",
            ".....######.....",
            "................"
        ]
    },
    carvao: {
        cores: {
            "#": { matiz: 250, saturacao: 20, luz: 8 },
            "k": { matiz: 240, saturacao: 8, luz: 24 },
            "g": { matiz: 230, saturacao: 10, luz: 42 },
            "e": { matiz: 16, saturacao: 95, luz: 50 },
            "o": { matiz: 42, saturacao: 100, luz: 65 }
        },
        desenho: [
            "................",
            "................",
            "......#####.....",
            "....##kkkkk##...",
            "...#kkgkkkkkk#..",
            "..#kkgkkkeekk#..",
            "..#kkkkkeoekkk#.",
            ".#kkkkkkkeekkk#.",
            ".#keekkkkkkkkk#.",
            ".#keoekkkkgkkk#.",
            ".#kkeekkkgkkkk#.",
            "..#kkkkkkkkkkk#.",
            "..#kkkkeekkkk#..",
            "...##kkkkkk##...",
            ".....######.....",
            "................"
        ]
    },
    trevo: {
        cores: {
            "#": { matiz: 130, saturacao: 45, luz: 13 },
            "f": { matiz: 125, saturacao: 55, luz: 45 },
            "b": { matiz: 110, saturacao: 65, luz: 70 },
            "d": { matiz: 130, saturacao: 55, luz: 30 },
            "t": { matiz: 110, saturacao: 45, luz: 36 }
        },
        desenho: [
            "................",
            "...###...###....",
            "..#fff#.#fff#...",
            ".#fbfff#fbfff#..",
            ".#ffffdfdffff#..",
            "..#ffffdffff#...",
            "...##ffdff##....",
            "..#ffffdffff#...",
            ".#fbffdfdfbff#..",
            ".#fffff#fffff#..",
            "..#fff#t#fff#...",
            "...###.#t###....",
            ".......#tt#.....",
            "........#tt#....",
            ".........##.....",
            "................"
        ]
    },
    esponja: {
        cores: {
            "#": { matiz: 35, saturacao: 55, luz: 16 },
            "y": { matiz: 48, saturacao: 95, luz: 62 },
            "h": { matiz: 42, saturacao: 80, luz: 45 },
            "g": { matiz: 140, saturacao: 45, luz: 42 },
            "v": { matiz: 195, saturacao: 80, luz: 70 }
        },
        desenho: [
            "................",
            "..v.......vv....",
            ".v.v.....v..v...",
            "..v.......vv....",
            "..############..",
            ".#yyyyyyyyyyyy#.",
            ".#yhyyyyhyyyyy#.",
            ".#yyyyhyyyyhyy#.",
            ".#yyyyyyyyyyyy#.",
            ".#yhyyyyhhyyyy#.",
            ".#yyyhyyhhyyhy#.",
            ".#yyyyyyyyyyyy#.",
            ".#gggggggggggg#.",
            ".#gggggggggggg#.",
            "..############..",
            "................"
        ]
    },
    madeira: {
        cores: {
            "#": { matiz: 22, saturacao: 55, luz: 13 },
            "m": { matiz: 25, saturacao: 50, luz: 40 },
            "d": { matiz: 22, saturacao: 50, luz: 28 },
            "s": { matiz: 22, saturacao: 52, luz: 30 },
            "l": { matiz: 35, saturacao: 60, luz: 72 },
            "r": { matiz: 30, saturacao: 50, luz: 52 }
        },
        desenho: [
            "................",
            "................",
            "................",
            "....##########..",
            "...#llmmmmmmmm#.",
            "..#lrrlmmmdmmm#.",
            ".#lrllrlmmmmmm#.",
            ".#lrlrrlmddmmm#.",
            ".#lrlrrlmmmmdm#.",
            ".#lrllrlmmmmmm#.",
            "..#lrrlmmdmmmm#.",
            "...#llssssssss#.",
            "....##########..",
            "................",
            "................",
            "................"
        ]
    },
    pedra: {
        cores: {
            "#": { matiz: 220, saturacao: 15, luz: 15 },
            "g": { matiz: 215, saturacao: 8, luz: 60 },
            "b": { matiz: 210, saturacao: 15, luz: 80 },
            "s": { matiz: 220, saturacao: 10, luz: 44 },
            "d": { matiz: 220, saturacao: 12, luz: 36 }
        },
        desenho: [
            "................",
            "................",
            "................",
            "......#####.....",
            "....##bbggg##...",
            "...#bbgggggggg#.",
            "..#bbggggggggs#.",
            "..#bgggggdgggs#.",
            ".#gggggggddggss#",
            ".#ggdgggggggsss#",
            ".#gggggggggssss#",
            ".#sggggggsssss#.",
            "..#ssssssssss#..",
            "...##########...",
            "................",
            "................"
        ]
    },
    folha: {
        cores: {
            "#": { matiz: 95, saturacao: 50, luz: 13 },
            "f": { matiz: 90, saturacao: 55, luz: 47 },
            "b": { matiz: 80, saturacao: 65, luz: 68 },
            "d": { matiz: 95, saturacao: 55, luz: 30 },
            "t": { matiz: 30, saturacao: 45, luz: 32 }
        },
        desenho: [
            "................",
            "..........####..",
            "........##ffb#..",
            ".......#fffbf#..",
            "......#fffdff#..",
            ".....#fffdfff#..",
            "....#fffdffff#..",
            "...#fffdfffff#..",
            "...#ffdfffff#...",
            "...#fdfffff#....",
            "...#dffff##.....",
            "...t#####.......",
            "..t.............",
            ".t..............",
            "................",
            "................"
        ]
    }
};
