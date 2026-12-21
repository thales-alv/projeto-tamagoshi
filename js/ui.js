// Interface: cria e atualiza o que aparece na tela.
// Regra: a tela pode chamar a lógica (ações, ativar, guardar),
// mas a lógica nunca mexe na tela.

const areaPrincipal = document.getElementById("area-principal");
const caixaRegistro = document.getElementById("caixa-registro");
const areaAtivos = document.getElementById("area-ativos");
const txtBoxInfo = document.getElementById("txt-box-info");
const abasBoxEl = document.getElementById("abas-box");
const gradeBox = document.getElementById("grade-box");
const abasInventarioEl = document.getElementById("abas-inventario");
const areaInventario = document.getElementById("area-inventario");
const modal = document.getElementById("modal");
const txtModal = document.getElementById("txt-modal");

// Nomes dos atributos para mostrar na tela
const NOMES_ATRIBUTOS = {
    vida: "Vida",
    ataque: "Ataque",
    defesa: "Defesa",
    magia: "Magia",
    velocidade: "Velocidade",
    sorte: "Sorte"
};

// Guarda os elementos do painel de cada pet ativo, pelo id do pet.
// Ex.: paineis["pet-123"].estado é o texto de estado do painel desse pet.
let paineis = {};

// Guarda os elementos de cada pet que está andando na área, pelo id do pet
let petsNaArea = {};

// Estado da interface (o que está aberto). Não é salvo: é só da tela.
let abaPrincipal = null;       // "pets", "box", "inventario" ou null (nenhuma aberta)
let abaBoxAtual = 0;           // qual aba do Box está aberta (0 = a primeira)
let abaInventarioAtual = "comidas";   // "consumiveis", "equipaveis", "comidas" ou "diversos"
let abaDoPainel = {};          // id do pet -> "necessidades", "cesta", "itens" ou "atributos"

// ---------- Peças reutilizáveis ----------

// Cria um elemento com uma classe e um texto (os dois são opcionais)
function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe !== undefined) {
        elemento.className = classe;
    }
    if (texto !== undefined) {
        elemento.textContent = texto;
    }
    return elemento;
}

// Cria um botão com um texto e uma função para o clique
function criarBotao(texto, aoClicar) {
    const botao = criarElemento("button", undefined, texto);
    botao.addEventListener("click", aoClicar);
    return botao;
}

// Cria um canvas vazio de 16x16, pronto para receber um desenho
function criarCanvas(classe) {
    const canvas = criarElemento("canvas", "sprite " + classe);
    canvas.width = TAMANHO_SPRITE;
    canvas.height = TAMANHO_SPRITE;
    return canvas;
}

// Cria o canvas com o desenho de um pet. A classe define o tamanho na tela.
function criarSprite(pet, classe) {
    const canvas = criarCanvas(classe);
    desenharPet(canvas, pet);
    return canvas;
}

// Cria o rótulo, o número e a barra de UMA necessidade.
// Coloca tudo dentro do recipiente e devolve as partes que mudam.
function criarBarra(recipiente, rotulo) {
    const linha = criarElemento("p", undefined, rotulo + ": ");
    const numero = criarElemento("span");
    linha.appendChild(numero);

    const fundo = criarElemento("div", "barra");
    const preenchimento = criarElemento("div", "barra-preenchimento");
    fundo.appendChild(preenchimento);

    recipiente.appendChild(linha);
    recipiente.appendChild(fundo);

    return { numero: numero, preenchimento: preenchimento };
}

// ---------- Telas ao lado da área ----------

const NOMES_ABAS = ["pets", "box", "inventario"];

// Abre uma tela e fecha as outras. Com null, fecha todas.
function mostrarAba(nome) {
    abaPrincipal = nome;

    for (const aba of NOMES_ABAS) {
        const secao = document.getElementById("aba-" + aba);
        const botao = document.getElementById("btn-aba-" + aba);

        if (aba === nome) {
            secao.classList.remove("escondido");
            botao.classList.add("aba-selecionada");
        } else {
            secao.classList.add("escondido");
            botao.classList.remove("aba-selecionada");
        }
    }
}

// Clique em um botão do menu: abre a tela ou, se ela já está aberta, fecha
function alternarAba(nome) {
    if (abaPrincipal === nome) {
        mostrarAba(null);
    } else {
        mostrarAba(nome);
    }
}

// ---------- Área principal ----------

// Coloca na área um desenho para cada pet ativo
function renderizarArea() {
    areaPrincipal.innerHTML = "";
    petsNaArea = {};

    for (const pet of petsAtivos()) {
        const elemento = criarElemento("div", "pet-na-area");
        const sprite = criarSprite(pet, "sprite-area");
        const sono = criarElemento("span", "sono escondido", "Zzz");
        elemento.title = pet.nome;   // o nome aparece ao parar o mouse em cima
        elemento.appendChild(sono);
        elemento.appendChild(sprite);
        areaPrincipal.appendChild(elemento);

        petsNaArea[pet.id] = { elemento: elemento, sprite: sprite, sono: sono };
    }
    atualizarArea();
}

// Coloca cada pet na sua posição atual (a cada quadro)
function atualizarArea() {
    for (const pet of petsAtivos()) {
        const partes = petsNaArea[pet.id];
        const posicao = posicaoDoPet(pet);

        partes.elemento.style.left = Math.round(posicao.x) + "px";
        partes.elemento.style.top = Math.round(posicao.y) + "px";

        // Quem está mais embaixo está mais perto: aparece na frente
        partes.elemento.style.zIndex = Math.round(posicao.y);

        partes.sprite.classList.toggle("virado", posicao.viradoEsquerda);
        partes.elemento.classList.toggle("andando", posicao.andando);
        partes.sono.classList.toggle("escondido", pet.estado !== "dormindo");
    }
}

// ---------- Painel de um pet ativo ----------

// Cria o painel completo de um pet ativo
function criarPainel(pet) {
    const especie = especies[pet.especie];
    const painel = criarElemento("div", "painel-pet");

    painel.appendChild(criarSprite(pet, "sprite-painel"));
    painel.appendChild(criarElemento("h3", undefined, pet.nome));
    painel.appendChild(criarElemento("p", undefined, especie.nome + " · " + elementos[especie.elemento].nome));

    // Abas do painel: quatro botões e quatro conteúdos
    const barraAbas = criarElemento("div", "abas");
    const conteudoNecessidades = criarElemento("div");
    const conteudoCesta = criarElemento("div");
    const conteudoItens = criarElemento("div");
    const conteudoAtributos = criarElemento("div");

    const botaoNecessidades = criarBotao("Necessidades", () => selecionarAbaPainel(pet, "necessidades"));
    const botaoCesta = criarBotao("Cesta", () => selecionarAbaPainel(pet, "cesta"));
    const botaoItens = criarBotao("Itens", () => selecionarAbaPainel(pet, "itens"));
    const botaoAtributos = criarBotao("Atributos", () => selecionarAbaPainel(pet, "atributos"));
    botaoNecessidades.className = "aba";
    botaoCesta.className = "aba";
    botaoItens.className = "aba";
    botaoAtributos.className = "aba";
    barraAbas.appendChild(botaoNecessidades);
    barraAbas.appendChild(botaoCesta);
    barraAbas.appendChild(botaoItens);
    barraAbas.appendChild(botaoAtributos);

    painel.appendChild(barraAbas);
    painel.appendChild(conteudoNecessidades);
    painel.appendChild(conteudoCesta);
    painel.appendChild(conteudoItens);
    painel.appendChild(conteudoAtributos);

    // Conteúdo da aba Necessidades: estado, resumo da cesta, próximo achado, barras e ações
    const estado = criarElemento("p");
    conteudoNecessidades.appendChild(estado);
    conteudoNecessidades.appendChild(criarElemento("p", undefined, textoCesta(pet)));
    const achado = criarElemento("p");
    conteudoNecessidades.appendChild(achado);

    paineis[pet.id] = {
        estado: estado,
        achado: achado,
        fome: criarBarra(conteudoNecessidades, "Fome"),
        higiene: criarBarra(conteudoNecessidades, "Higiene"),
        energia: criarBarra(conteudoNecessidades, "Energia"),
        felicidade: criarBarra(conteudoNecessidades, "Felicidade"),
        abas: {
            necessidades: { botao: botaoNecessidades, conteudo: conteudoNecessidades },
            cesta: { botao: botaoCesta, conteudo: conteudoCesta },
            itens: { botao: botaoItens, conteudo: conteudoItens },
            atributos: { botao: botaoAtributos, conteudo: conteudoAtributos }
        }
    };

    conteudoNecessidades.appendChild(criarBotao("Banho", () => { banho(pet); atualizarTela(); }));

    // Conteúdo das outras abas
    preencherCesta(conteudoCesta, pet);
    preencherItens(conteudoItens, pet);
    preencherAtributos(conteudoAtributos, pet);

    // Fora das abas: guardar no Box
    painel.appendChild(criarBotao("Guardar no Box", () => {
        if (guardarPet(pet)) {
            renderizarTudo();
        } else {
            mostrarModal("O Box está cheio. Libere um espaço antes de guardar outro pet.");
        }
    }));

    areaAtivos.appendChild(painel);

    // Abre a aba que estava aberta antes (ou Necessidades, na primeira vez)
    selecionarAbaPainel(pet, abaDoPainel[pet.id] || "necessidades");
}

function textoCesta(pet) {
    return "Cesta: " + pet.cesta.length + " / " + LIMITE_CESTA;
}

// Coloca a cesta de um pet dentro do recipiente:
// os 6 espaços e, embaixo, as comidas do inventário que podem ir para ela
function preencherCesta(recipiente, pet) {
    recipiente.appendChild(criarElemento("p", undefined, textoCesta(pet)));

    let favorita = "???";
    if (pet.favoritaRevelada) {
        favorita = tiposComida[pet.comidaFavorita].nome;
    }
    recipiente.appendChild(criarElemento("p", undefined, "Comida favorita: " + favorita));

    // Os espaços da cesta: clicar em uma comida devolve ela ao inventário
    const grade = criarElemento("div", "grade-cesta");
    for (let i = 0; i < LIMITE_CESTA; i++) {
        if (i < pet.cesta.length) {
            const botao = criarBotao("", () => {
                tirarDaCesta(pet, i);
                renderizarTudo();
            });
            botao.className = "quadrado";
            preencherQuadrado(botao, pet.cesta[i], 1);
            botao.title = botao.title + " (clique para devolver ao inventário)";
            grade.appendChild(botao);
        } else {
            grade.appendChild(criarElemento("div", "quadrado quadrado-vazio"));
        }
    }
    recipiente.appendChild(grade);

    // As comidas do inventário: clicar coloca uma na cesta
    recipiente.appendChild(criarElemento("p", undefined, "Colocar na cesta:"));
    const gradeComidas = criarElemento("div", "grade-cesta");
    let temComida = false;

    for (const idComida in comidas) {
        const quantidade = inventario.comidas[idComida];
        if (quantidade !== undefined) {
            temComida = true;
            const botao = criarBotao("", () => {
                if (colocarNaCesta(pet, idComida)) {
                    renderizarTudo();
                } else {
                    mostrarModal("A cesta de " + pet.nome + " está cheia.");
                }
            });
            botao.className = "quadrado";
            preencherQuadrado(botao, idComida, quantidade);
            gradeComidas.appendChild(botao);
        }
    }

    if (temComida) {
        recipiente.appendChild(gradeComidas);
    } else {
        recipiente.appendChild(criarElemento("p", undefined, "Nenhuma comida no inventário."));
    }
}

// Coloca a aba Itens de um pet dentro do recipiente:
// o que ele tem equipado, os equipáveis livres e os consumíveis
function preencherItens(recipiente, pet) {
    // Equipado: clicar tira o item do pet
    recipiente.appendChild(criarElemento("p", undefined, "Equipado:"));
    const gradeEquipado = criarElemento("div", "grade-cesta");
    const equipados = itensEquipados(pet);

    for (let i = 0; i < LIMITE_EQUIPADOS; i++) {
        if (i < equipados.length) {
            const botao = criarBotao("", () => {
                desequipar(equipados[i]);
                renderizarTudo();
            });
            botao.className = "quadrado";
            preencherQuadrado(botao, equipados[i].item, 1);
            botao.title = botao.title + " (clique para tirar)";
            gradeEquipado.appendChild(botao);
        } else {
            gradeEquipado.appendChild(criarElemento("div", "quadrado quadrado-vazio"));
        }
    }
    recipiente.appendChild(gradeEquipado);

    // Equipáveis que não estão em nenhum pet: clicar equipa
    const gradeEquipar = criarElemento("div", "grade-cesta");
    for (const equipavel of inventario.equipaveis) {
        if (equipavel.equipadoEm === null && itens[equipavel.item] !== undefined) {
            const botao = criarBotao("", () => {
                if (equipar(pet, equipavel)) {
                    renderizarTudo();
                } else {
                    const elemento = elementos[itens[equipavel.item].elemento].nome;
                    mostrarModal(nomeDoItem(equipavel.item) + " só pode ser equipado por pets do elemento " + elemento + ".");
                }
            });
            botao.className = "quadrado";
            preencherQuadrado(botao, equipavel.item, 1);
            if (!podeEquipar(pet, equipavel.item)) {
                botao.classList.add("quadrado-bloqueado");
            }
            gradeEquipar.appendChild(botao);
        }
    }
    mostrarGrade(recipiente, "Equipar:", gradeEquipar, "Nenhum equipável livre.");

    // Consumíveis: clicar usa um no pet
    const gradeUsar = criarElemento("div", "grade-cesta");
    for (const idItem in inventario.consumiveis) {
        if (itens[idItem] !== undefined) {
            const botao = criarBotao("", () => {
                const motivo = motivoParaNaoUsar(pet, idItem);
                if (motivo !== null) {
                    mostrarModal(motivo);
                    return;
                }
                usarConsumivel(pet, idItem);
                renderizarTudo();
            });
            botao.className = "quadrado";
            preencherQuadrado(botao, idItem, inventario.consumiveis[idItem]);
            gradeUsar.appendChild(botao);
        }
    }
    mostrarGrade(recipiente, "Usar:", gradeUsar, "Nenhum consumível.");
}

// Coloca um título e uma grade no recipiente. Se a grade está vazia, mostra um aviso.
function mostrarGrade(recipiente, titulo, grade, aviso) {
    recipiente.appendChild(criarElemento("p", undefined, titulo));
    if (grade.children.length > 0) {
        recipiente.appendChild(grade);
    } else {
        recipiente.appendChild(criarElemento("p", "aviso-vazio", aviso));
    }
}

// Coloca os atributos e as habilidades de um pet dentro do recipiente
function preencherAtributos(recipiente, pet) {
    for (const atributo in especies[pet.especie].atributosBase) {
        const linha = criarElemento("div", "linha-atributo");
        linha.appendChild(criarElemento("span", undefined, NOMES_ATRIBUTOS[atributo]));

        // Com modificador, mostra quanto ele soma. Ex.: "15 (+5)"
        let valor = calcularAtributo(pet, atributo);
        const bonus = somarModificadores(pet, atributo);
        if (bonus > 0) {
            valor = valor + " (+" + bonus + ")";
        } else if (bonus < 0) {
            valor = valor + " (" + bonus + ")";
        }
        linha.appendChild(criarElemento("strong", undefined, valor));
        recipiente.appendChild(linha);
    }

    recipiente.appendChild(criarElemento("p", undefined, "Habilidades:"));

    for (const habilidadeDoPet of pet.habilidades) {
        const modelo = habilidades[habilidadeDoPet.id];
        const linha = criarElemento("div", undefined, "• " + modelo.nome);

        // A descrição aparece ao parar o mouse em cima
        linha.title = modelo.descricao;

        if (!habilidadeDoPet.ativa) {
            linha.className = "habilidade-inativa";
        }
        recipiente.appendChild(linha);
    }
}

// Mostra uma aba do painel de um pet e esconde as outras
function selecionarAbaPainel(pet, nome) {
    abaDoPainel[pet.id] = nome;
    const abas = paineis[pet.id].abas;

    for (const nomeAba in abas) {
        if (nomeAba === nome) {
            abas[nomeAba].conteudo.classList.remove("escondido");
            abas[nomeAba].botao.classList.add("aba-selecionada");
        } else {
            abas[nomeAba].conteudo.classList.add("escondido");
            abas[nomeAba].botao.classList.remove("aba-selecionada");
        }
    }
}

// ---------- Box ----------

// Desenha a grade do Box: a aba aberta, com os seus 30 slots
function renderizarBox() {
    const noBox = petsNoBox();
    txtBoxInfo.textContent = "Pets no Box: " + noBox.length + " / " + capacidadeBox();

    // Garante que a aba aberta existe (caso o número de abas mude)
    if (abaBoxAtual >= abasBox) {
        abaBoxAtual = 0;
    }

    // Botões das abas do Box: "Aba 1", "Aba 2"...
    abasBoxEl.innerHTML = "";
    abasBoxEl.className = "abas";
    for (let i = 0; i < abasBox; i++) {
        const botao = criarBotao("Aba " + (i + 1), () => {
            abaBoxAtual = i;
            renderizarBox();
        });
        botao.className = "aba";
        if (i === abaBoxAtual) {
            botao.classList.add("aba-selecionada");
        }
        abasBoxEl.appendChild(botao);
    }

    // Os 30 slots da aba aberta
    gradeBox.innerHTML = "";
    const primeiro = abaBoxAtual * SLOTS_POR_ABA;

    for (let i = 0; i < SLOTS_POR_ABA; i++) {
        const pet = noBox[primeiro + i];

        if (pet === undefined) {
            gradeBox.appendChild(criarElemento("div", "slot slot-vazio", "vazio"));
        } else {
            gradeBox.appendChild(criarSlot(pet));
        }
    }
}

// Cria o slot de um pet guardado: desenho, nome, espécie e botão Ativar
function criarSlot(pet) {
    const slot = criarElemento("div", "slot");
    slot.appendChild(criarSprite(pet, "sprite-slot"));
    slot.appendChild(criarElemento("strong", undefined, pet.nome));
    slot.appendChild(criarElemento("span", undefined, especies[pet.especie].nome));

    slot.appendChild(criarBotao("Ativar", () => {
        if (ativarPet(pet)) {
            renderizarTudo();
        } else {
            mostrarModal("Você já tem " + LIMITE_ATIVOS + " pets ativos. Guarde um antes de ativar outro.");
        }
    }));

    return slot;
}

// ---------- Inventário ----------

// Tamanho mínimo da grade do inventário (as colunas também estão no style.css)
const COLUNAS_INVENTARIO = 10;
const LINHAS_INVENTARIO = 4;

const ABAS_INVENTARIO = {
    consumiveis: "Consumíveis",
    equipaveis: "Equipáveis",
    comidas: "Comida",
    diversos: "Diversos"
};

// Desenha os botões das abas do inventário e o conteúdo da aba aberta
function renderizarInventario() {
    abasInventarioEl.innerHTML = "";
    for (const aba in ABAS_INVENTARIO) {
        const botao = criarBotao(ABAS_INVENTARIO[aba], () => {
            abaInventarioAtual = aba;
            renderizarInventario();
        });
        botao.className = "aba";
        if (aba === abaInventarioAtual) {
            botao.classList.add("aba-selecionada");
        }
        abasInventarioEl.appendChild(botao);
    }

    // Os quadrados: primeiro os itens, depois os vazios até completar a grade
    areaInventario.innerHTML = "";
    const conteudo = conteudoDaAba(abaInventarioAtual);
    const total = quadradosDoInventario(conteudo.length);

    for (let i = 0; i < total; i++) {
        if (i < conteudo.length) {
            const quadrado = criarQuadradoItem(conteudo[i].id, conteudo[i].quantidade);

            // Equipado em algum pet: marca com "E" e diz em qual
            const dono = pets.find((pet) => pet.id === conteudo[i].equipadoEm);
            if (dono !== undefined) {
                quadrado.appendChild(criarElemento("span", "quantidade", "E"));
                quadrado.title = quadrado.title + " (equipado em " + dono.nome + ")";
            }
            areaInventario.appendChild(quadrado);
        } else {
            areaInventario.appendChild(criarElemento("div", "quadrado quadrado-vazio"));
        }
    }
}

// Devolve o que há em uma aba, sempre no mesmo formato: [{ id, quantidade }]
function conteudoDaAba(aba) {
    const conteudo = [];

    if (aba === "equipaveis") {
        for (const equipavel of inventario.equipaveis) {
            conteudo.push({ id: equipavel.item, quantidade: 1, equipadoEm: equipavel.equipadoEm });
        }
        return conteudo;
    }

    // Consumíveis, comidas e diversos são pilhas: id -> quantidade
    for (const id in inventario[aba]) {
        conteudo.push({ id: id, quantidade: inventario[aba][id] });
    }
    return conteudo;
}

// Quantos quadrados desenhar: pelo menos 4 linhas de 10.
// O inventário não tem limite: se passar disso, a grade ganha mais linhas.
function quadradosDoInventario(quantosItens) {
    const linhas = Math.max(LINHAS_INVENTARIO, Math.ceil(quantosItens / COLUNAS_INVENTARIO));
    return linhas * COLUNAS_INVENTARIO;
}

// Cria o quadrado de um item no inventário
function criarQuadradoItem(idItem, quantidade) {
    const quadrado = criarElemento("div", "quadrado");
    preencherQuadrado(quadrado, idItem, quantidade);
    return quadrado;
}

// Coloca um item dentro de um quadrado: ícone, quantidade e os detalhes
// ao parar o mouse. Usado no inventário (div) e na cesta (botões).
function preencherQuadrado(quadrado, idItem, quantidade) {
    quadrado.title = descricaoDoItem(idItem);

    if (icones[idItem] !== undefined) {
        const canvas = criarCanvas("sprite-item");
        desenharSprite(canvas, icones[idItem]);
        quadrado.appendChild(canvas);
    } else {
        // Item que ainda não tem ícone: mostra o nome
        quadrado.appendChild(criarElemento("span", undefined, nomeDoItem(idItem)));
    }

    if (quantidade > 1) {
        quadrado.appendChild(criarElemento("span", "quantidade", quantidade));
    }
}

// Texto com os detalhes de um item. Ex.: "Maçã · Fruta · +40 de fome"
function descricaoDoItem(idItem) {
    const comida = comidas[idItem];
    if (comida !== undefined) {
        return comida.nome + " · " + tiposComida[comida.tipo].nome + " · +" + comida.fome + " de fome";
    }

    const item = itens[idItem];
    if (item === undefined) {
        return nomeDoItem(idItem);
    }
    let texto = item.nome + " · " + item.descricao;
    if (item.elemento !== undefined) {
        texto = texto + " · só para " + elementos[item.elemento].nome;
    }
    return texto;
}

// ---------- Registro ----------

// Mostra os acontecimentos, com o mais novo em cima
function renderizarRegistro() {
    caixaRegistro.innerHTML = "";

    if (registro.length === 0) {
        caixaRegistro.appendChild(criarElemento("p", undefined, "Nada aconteceu ainda."));
        return;
    }

    for (let i = registro.length - 1; i >= 0; i--) {
        const linha = criarElemento("p");
        linha.appendChild(criarElemento("span", "horario", formatarHorario(registro[i].horario)));
        linha.appendChild(criarElemento("span", undefined, registro[i].texto));
        caixaRegistro.appendChild(linha);
    }
}

// Transforma um horário em "14:32" ou, se não foi hoje, em "20/12 14:32"
function formatarHorario(horario) {
    const data = new Date(horario);
    const hora = data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

    if (data.toDateString() === new Date().toDateString()) {
        return hora;
    }
    return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) + " " + hora;
}

// ---------- Desenhar e atualizar ----------

// Apaga e recria a área, os painéis, o Box, o inventário e o registro.
// Usado quando algo muda de lugar: ativar, guardar, novo pet, comida.
function renderizarTudo() {
    areaAtivos.innerHTML = "";
    paineis = {};

    for (const pet of petsAtivos()) {
        criarPainel(pet);
    }

    if (petsAtivos().length === 0) {
        areaAtivos.textContent = "Nenhum pet ativo. Ative um pelo Box.";
    }

    renderizarArea();
    renderizarBox();
    renderizarInventario();
    renderizarRegistro();
    atualizarTela();
}

// Atualiza só os valores dos painéis que já existem (a cada segundo)
function atualizarTela() {
    for (const pet of petsAtivos()) {
        const painel = paineis[pet.id];

        painel.estado.textContent = "Estado: " + pet.estado;
        painel.achado.textContent = "Próximo achado: ~" + Math.ceil(tempoParaAchar(pet) / 60) + " min";
        atualizarBarra(painel.fome, pet.necessidades.fome);
        atualizarBarra(painel.higiene, pet.necessidades.higiene);
        atualizarBarra(painel.energia, pet.necessidades.energia);
        atualizarBarra(painel.felicidade, pet.necessidades.felicidade);
    }
}

// Atualiza o número, a largura e a cor de uma barra
function atualizarBarra(barra, valor) {
    // O valor tem casas decimais: na tela, aparece arredondado
    barra.numero.textContent = Math.round(valor);
    barra.preenchimento.style.width = valor + "%";

    if (valor <= 30) {
        barra.preenchimento.style.backgroundColor = "#e53935";
    } else if (valor < 50) {
        barra.preenchimento.style.backgroundColor = "#e5a735";
    } else {
        barra.preenchimento.style.backgroundColor = "#4caf50";
    }
}

// ---------- Modal ----------

// Transforma segundos em um texto como "1 h 2 min e 5 s"
function formatarTempo(segundos) {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor(segundos / 60) % 60;
    const resto = segundos % 60;
    return horas + " h " + minutos + " min e " + resto + " s";
}

function mostrarModal(texto) {
    txtModal.textContent = texto;
    modal.classList.remove("escondido");
}

function esconderModal() {
    modal.classList.add("escondido");
}
