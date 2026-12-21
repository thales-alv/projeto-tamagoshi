// Salvamento: guarda e recupera os pets, o Box, o inventário e o registro no localStorage.

function salvar() {
    localStorage.setItem("pets", JSON.stringify(pets));
    localStorage.setItem("abasBox", abasBox);
    localStorage.setItem("inventario", JSON.stringify(inventario));
    localStorage.setItem("registro", JSON.stringify(registro));
    localStorage.setItem("ultimoSave", Date.now());
}

function carregar() {
    const textoSalvo = localStorage.getItem("pets");
    const saveAntigo = localStorage.getItem("pet");

    if (textoSalvo !== null) {
        pets = JSON.parse(textoSalvo);
    } else if (saveAntigo !== null) {
        // Saves bem antigos guardavam UM pet na chave "pet".
        // Ele vira o primeiro pet da coleção, já ativo.
        const petAntigo = JSON.parse(saveAntigo);
        petAntigo.ativo = true;
        pets = [petAntigo];
        localStorage.removeItem("pet");
    }

    // Atualiza pets salvos em versões antigas do jogo
    for (const pet of pets) {
        migrarPet(pet);
    }

    // Box e inventário: se ainda não existem no save, ficam os valores iniciais
    const abasSalvas = localStorage.getItem("abasBox");
    if (abasSalvas !== null) {
        abasBox = Number(abasSalvas);
    }

    const registroSalvo = localStorage.getItem("registro");
    if (registroSalvo !== null) {
        registro = JSON.parse(registroSalvo);
    }

    const inventarioSalvo = localStorage.getItem("inventario");
    if (inventarioSalvo !== null) {
        inventario = JSON.parse(inventarioSalvo);

        // Versão sem a aba de comidas
        if (inventario.comidas === undefined) {
            inventario.comidas = {};
        }

        // Versão sem a aba de diversos
        if (inventario.diversos === undefined) {
            inventario.diversos = {};
        }
    }
}

// Migração: completa o que falta em pets salvos antes de cada novidade.
// Cada bloco só age se o pet ainda não tiver aquela informação.
function migrarPet(pet) {
    // Versão sem id
    if (pet.id === undefined) {
        pet.id = gerarId();
    }

    // Versão sem espécie: sorteia uma das espécies existentes
    if (pet.especie === undefined) {
        const ids = Object.keys(especies);
        pet.especie = ids[Math.floor(Math.random() * ids.length)];
    }

    const especie = especies[pet.especie];

    if (pet.multiplicadores === undefined) {
        pet.multiplicadores = sortearMultiplicadores(especie);
    }

    // Versão sem aparência
    if (pet.variacaoCor === undefined) {
        pet.variacaoCor = sortearVariacaoCor();
    }

    if (pet.habilidades === undefined) {
        pet.habilidades = habilidadesDaEspecie(especie);
    }

    // Versão sem cesta de comida
    if (pet.cesta === undefined) {
        pet.cesta = [];
    }
    if (pet.progressoColeta === undefined) {
        pet.progressoColeta = 0;
    }

    // Se uma comida saiu do catálogo, ela sai da cesta
    pet.cesta = pet.cesta.filter((idComida) => comidas[idComida] !== undefined);

    // Sem favorita, ou com um tipo que não existe mais: sorteia um tipo
    if (tiposComida[pet.comidaFavorita] === undefined) {
        pet.comidaFavorita = sortearTipoFavorito();
        pet.favoritaRevelada = false;
    }

    // Versão com sede e com a felicidade dentro de "emocoes"
    if (pet.necessidades.felicidade === undefined) {
        if (pet.emocoes !== undefined) {
            pet.necessidades.felicidade = pet.emocoes.felicidade;
        } else {
            pet.necessidades.felicidade = FELICIDADE_BASE;
        }
    }
    delete pet.necessidades.sede;
    delete pet.emocoes;
}

function segundosFora() {
    const ultimoSave = localStorage.getItem("ultimoSave");

    if (ultimoSave === null) {
        return 0;
    }

    const milissegundos = Date.now() - Number(ultimoSave);
    return Math.floor(milissegundos / 1000);
}
