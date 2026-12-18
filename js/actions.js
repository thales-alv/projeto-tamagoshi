// Ações do jogador. Cada ação recebe o pet que vai receber o cuidado.

function alimentar(pet) {
    pet.necessidades.fome = Math.min(100, pet.necessidades.fome + 40);
    console.log(pet.nome + " comeu! Fome:", pet.necessidades.fome);
}

function beber(pet) {
    pet.necessidades.sede = Math.min(100, pet.necessidades.sede + 60);
    console.log(pet.nome + " bebeu! Sede:", pet.necessidades.sede);
}

function banho(pet) {
    pet.necessidades.higiene = 100;
    console.log(pet.nome + " tomou banho! Higiene:", pet.necessidades.higiene);
}
