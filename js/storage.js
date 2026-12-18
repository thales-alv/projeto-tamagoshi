// Salvamento: guarda e recupera a coleção de pets no localStorage.

function salvar() {
    localStorage.setItem("pets", JSON.stringify(pets));
    localStorage.setItem("ultimoSave", Date.now());
}

function carregar() {
    const textoSalvo = localStorage.getItem("pets");

    if (textoSalvo !== null) {
        pets = JSON.parse(textoSalvo);
        return;
    }

    // Migração: saves antigos guardavam UM pet na chave "pet".
    // Se existir um, ele vira o primeiro pet da coleção, já ativo.
    const saveAntigo = localStorage.getItem("pet");
    if (saveAntigo !== null) {
        const petAntigo = JSON.parse(saveAntigo);
        petAntigo.ativo = true;
        pets = [petAntigo];
        localStorage.removeItem("pet");
    }
}

function segundosFora() {
    const ultimoSave = localStorage.getItem("ultimoSave");

    if (ultimoSave === null) {
        return 0;
    }

    const milissegundos = Date.now() - Number(ultimoSave);
    return Math.floor(milissegundos / 1000);
}
