// Aparência: os desenhos em pixel art de cada espécie e a função que os desenha.
//
// ATENÇÃO: os desenhos e as cores abaixo são PROVISÓRIOS, só para teste.
// A aparência definitiva será decidida pelo autor do jogo.

// Todo desenho tem 16 linhas com 16 letras: cada letra é um pixel
const TAMANHO_SPRITE = 16;

// Um sprite por espécie (o mesmo id usado em especies.js).
//
// cores: o que cada letra significa. O ponto (.) é sempre transparente.
//   matiz: a cor, de 0 a 360 (0 vermelho, 120 verde, 240 azul)
//   saturacao: de 0 (cinza) a 100 (cor viva)
//   luz: de 0 (preto) a 100 (branco)
//   varia: true = muda um pouco de um pet para outro
const sprites = {
    brasinha: {
        cores: {
            "#": { matiz: 10, saturacao: 50, luz: 14, varia: false },  // contorno e boca
            "o": { matiz: 10, saturacao: 50, luz: 14, varia: false },  // olhos
            "d": { matiz: 14, saturacao: 88, luz: 48, varia: true },   // chama
            "c": { matiz: 32, saturacao: 95, luz: 58, varia: true },   // corpo
            "b": { matiz: 48, saturacao: 100, luz: 76, varia: true }   // barriga
        },
        desenho: [
            "................",
            ".......#........",
            "......#d#.......",
            "......#dd#.#....",
            ".....#dddd#d#...",
            "....#ddccdddd#..",
            "...#ddccccccd#..",
            "...#dccccccccd#.",
            "..#dcccccccccd#.",
            "..#dccoccccocd#.",
            "..#dccoccccocd#.",
            "..#dcccb##bccd#.",
            "..#dccbbbbbbcd#.",
            "...#dcbbbbbbd#..",
            "....#dddddddd#..",
            ".....########..."
        ]
    },
    gotinha: {
        cores: {
            "#": { matiz: 220, saturacao: 55, luz: 16, varia: false }, // contorno e boca
            "o": { matiz: 220, saturacao: 55, luz: 16, varia: false }, // olhos
            "c": { matiz: 205, saturacao: 85, luz: 60, varia: true },  // corpo
            "s": { matiz: 215, saturacao: 75, luz: 46, varia: true },  // sombra
            "b": { matiz: 195, saturacao: 95, luz: 82, varia: true }   // brilho
        },
        desenho: [
            "................",
            ".......##.......",
            "......#bc#......",
            "......#cc#......",
            ".....#bccc#.....",
            "....#bccccc#....",
            "...#bccccccc#...",
            "..#bccccccccs#..",
            "..#bccccccccs#..",
            ".#bccoccccoccs#.",
            ".#bccoccccoccs#.",
            ".#ccccc##cccss#.",
            ".#cccccccccsss#.",
            "..#cccccccsss#..",
            "...#ssssssss#...",
            "....########...."
        ]
    },
    brotinho: {
        cores: {
            "#": { matiz: 110, saturacao: 35, luz: 13, varia: false }, // contorno e boca
            "o": { matiz: 110, saturacao: 35, luz: 13, varia: false }, // olhos
            "d": { matiz: 115, saturacao: 55, luz: 48, varia: true },  // folhas
            "s": { matiz: 100, saturacao: 45, luz: 36, varia: true },  // caule e sombra
            "c": { matiz: 80, saturacao: 60, luz: 68, varia: true },   // corpo
            "b": { matiz: 70, saturacao: 75, luz: 84, varia: true }    // brilho
        },
        desenho: [
            "..###......###..",
            ".#dds#....#sdd#.",
            ".#ddds#..#sddd#.",
            "..#ddds##sddd#..",
            "...###dssd###...",
            "......#ss#......",
            "....###ss###....",
            "...#bccccccs#...",
            "..#bccccccccs#..",
            "..#bcoccccocs#..",
            "..#bcoccccocs#..",
            "..#cccc##cccs#..",
            "..#ccccccccss#..",
            "...#ccccccss#...",
            "....########....",
            "....##....##...."
        ]
    }
};

// Transforma uma cor da tabela em texto de cor do CSS, como "hsl(32, 95%, 58%)".
// Se a cor varia, soma a variação individual do pet.
function corDoPixel(cor, variacao) {
    let matiz = cor.matiz;
    let luz = cor.luz;

    if (cor.varia) {
        matiz = matiz + variacao.matiz;
        luz = luz + variacao.luz;
    }
    return "hsl(" + matiz + ", " + cor.saturacao + "%, " + luz + "%)";
}

// Desenha um pet no canvas, com a variação de cor dele
function desenharPet(canvas, pet) {
    desenharSprite(canvas, sprites[pet.especie], pet.variacaoCor);
}

// Desenha qualquer sprite (pet ou ícone de item) no canvas, pixel por pixel.
// A variação só é usada pelas cores com "varia: true": os ícones não precisam dela.
function desenharSprite(canvas, sprite, variacao) {
    const pincel = canvas.getContext("2d");
    pincel.clearRect(0, 0, TAMANHO_SPRITE, TAMANHO_SPRITE);

    // Ainda não tem desenho: o canvas fica vazio
    if (sprite === undefined) {
        return;
    }

    for (let y = 0; y < TAMANHO_SPRITE; y++) {
        for (let x = 0; x < TAMANHO_SPRITE; x++) {
            const letra = sprite.desenho[y][x];

            if (letra !== ".") {
                pincel.fillStyle = corDoPixel(sprite.cores[letra], variacao);
                pincel.fillRect(x, y, 1, 1);
            }
        }
    }
}
