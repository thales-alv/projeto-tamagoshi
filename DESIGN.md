# Desktop Pet — Documento de Design

Um jogo de **coleção e gestão** de criaturas em pixel art que vivem na área de trabalho.
Os pets são independentes e se viram sozinhos. O papel do jogador é **criar as condições**
para eles prosperarem: melhorar o mundo, escolher os itens e decidir quem acompanha você.

---

## Pilares

| Pilar | Resumo |
|---|---|
| **Coleção** | Vários pets; até **3 ativos** na tela acompanhando o jogador |
| **Independência** | Os pets coletam comida e itens sozinhos, pelo progresso ocioso |
| **Mundo** | O jogador melhora o ambiente, que dá modificadores aos atributos |
| **Itens** | Consumíveis e equipáveis que melhoram ou pioram detalhes de cada pet |
| **Unicidade** | Espécie, habilidades e personalidade tornam cada pet único |

## Ciclo de jogo

1. Abrir o app e ver o **resumo** do que os pets ativos fizeram e coletaram.
2. Usar os recursos para **melhorar o mundo** e **equipar ou usar itens**.
3. Mandar pets em **missões e expedições** e chocar os ovos recebidos.
4. Escolher os **3 pets ativos**.
5. Deixar o jogo rodando na área de trabalho ou fechar. O tempo continua passando.

---

## Sistemas

### Coleção e pets ativos
- O jogador pode ter muitos pets, mas só **até 3 ficam ativos**.
- **Só os ativos simulam**: gastam necessidades, coletam e progridem, inclusive offline.
- Os pets **guardados ficam pausados**: necessidades e atributos congelados até voltarem a ficar ativos.

### Necessidades e independência
- O pet **come sozinho** do estoque compartilhado e **nunca morre de fome**.
- Se o estoque acabar, ele consegue se virar com o mínimo, mas sofre **penalidades**,
  como perder felicidade. Necessidades negligenciadas pesam, mas não são fatais.

### Obtenção de pets
- **Ovos** são recompensas de **missões e expedições**.
- Um ovo precisa **chocar** por um tempo antes de virar pet.
- No futuro: **breeding**, com filhotes herdando características dos pais.

### Espécies e habilidades
- Cada **espécie** define as **habilidades** que seus pets têm.
- Habilidades podem ser **benéficas ou maléficas**.
- Habilidades podem ser **ativadas e desativadas** por itens ou outros mecanismos.

### Personalidade
- Cada pet tem uma **personalidade** própria, independente da espécie.
- A personalidade também aplica **modificadores**.
- Dois pets da mesma espécie podem se comportar de formas diferentes.

### Itens
| Tipo | Raridade | Força | Uso |
|---|---|---|---|
| **Consumível** | Comum | Efeito menor | Número limitado de usos |
| **Equipável** | Raro | Efeito poderoso | Preso a um pet enquanto equipado |

### Mundo
- Ambientes e melhorias dão **modificadores** aos atributos dos pets ativos.
- Exemplo: um jardim melhorado aumenta a coleta.

---

## Regra central: modificadores

Mundo, itens, habilidades e personalidade **funcionam do mesmo jeito**: todos mudam um número do pet.
Por isso existe **um único sistema de modificadores**:

```
atributo final = atributo base + soma de todos os modificadores ativos
```

Cada modificador é só um dado, por exemplo:

```js
{ atributo: "coleta", valor: +5, origem: "Mochila" }
```

Adicionar um item, um cômodo ou uma habilidade nova é **adicionar dados**, sem mudar a lógica.

## Modelo de dados

- **Modelos** (tabelas fixas do jogo): `especies`, `habilidades`, `personalidades`, `itens`, `ambientes`.
- **Instâncias** (o que muda e é salvo): cada pet do jogador aponta para a sua espécie e personalidade,
  guarda as próprias necessidades e atributos e a lista de itens equipados.
- **Estado do jogador**: lista de pets, quais estão ativos, inventário, mundo, ovos chocando.

---

## Ordem de desenvolvimento

1. ✅ Necessidades, estados, ações, interface com barras
2. ✅ Salvamento e progresso offline
3. ⬜ Vários pets (array) e até 3 ativos
4. ⬜ Aparência em pixel art (canvas), com cores por pet
5. ⬜ Sistema de modificadores
6. ⬜ Espécies, habilidades e personalidades
7. ⬜ Inventário, coleta e itens
8. ⬜ Mundo e ambientes
9. ⬜ Missões, expedições e ovos
10. ⬜ Electron: janela flutuante e executável
11. ⬜ Breeding

## Em aberto
- Quais atributos existem além das necessidades (coleta, sorte, ataque, defesa...)?
- Duração das missões e expedições; como os ovos são chocados.
- Penalidades exatas quando o pet passa fome, sede ou sujeira por muito tempo.
