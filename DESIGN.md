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

### Coleção, pets ativos e Box
- O jogador pode ter muitos pets, mas só **até 3 ficam ativos**.
- **Só os ativos simulam**: gastam necessidades, coletam e progridem, inclusive offline.
- Os pets inativos ficam no **Box**, **pausados**: necessidades e atributos congelados até voltarem a ficar ativos.
- O Box começa com **1 aba de 30 slots**. No futuro, novas abas podem ser desbloqueadas para aumentar a capacidade.

### Inventário
- Estoque **compartilhado** por todos os pets.
- Itens **consumíveis** ficam empilhados, com quantidade (ex.: "Maçã ×12").
- Itens **equipáveis** ficam separados, um a um, porque cada um pode estar equipado num pet diferente.

### Necessidades e independência
- Necessidades exibidas: **fome, higiene, energia e felicidade**. (A sede foi juntada à fome.)
- Fome, higiene e energia são **físicas**: mudam com o tempo e com as atividades.
- A **felicidade é consequência**: não cai sozinha. Cai quando alguma necessidade física fica crítica
  e sobe quando todas estão bem. No futuro, ela afeta o desempenho (ex.: pet feliz coleta mais).
- O pet **come sozinho** do estoque compartilhado e **nunca morre de fome**.
- Se o estoque acabar, ele consegue se virar com o mínimo, mas sofre **penalidades**,
  como perder felicidade. Necessidades negligenciadas pesam, mas não são fatais.

### Atributos
- **Vida, ataque, defesa, magia, velocidade e sorte.**
- Mudam raramente (nível, itens, modificadores), ao contrário das necessidades.
- Ficam numa **aba separada** do painel, mas sempre visíveis ao jogador.
- A **sorte** liga o lado ocioso ao de batalha: influencia itens raros na coleta e golpes críticos.

### Obtenção de pets
- **Ovos** são recompensas de **missões e expedições**.
- Um ovo precisa **chocar** por um tempo antes de virar pet.
- No futuro: **breeding**, com filhotes herdando características dos pais.

### Espécies e habilidades
- A espécie é decidida **na criação do pet** e **nunca pode ser alterada**.
- No futuro, o **tipo do ovo** decide a espécie.
- Cada espécie tem um **elemento**: começamos com **fogo, água e planta**. A tabela de vantagens entre elementos fica para depois.
- Cada **espécie** define os **atributos base** e as **habilidades** que seus pets têm.
- **Variação individual:** cada atributo do pet é o valor base da espécie vezes um **multiplicador sorteado
  entre 0,90 e 1,10** (2 casas decimais) na criação. Pets da mesma espécie são parecidos, mas nunca idênticos.
- Os multiplicadores ficam **escondidos** do jogador. No futuro, itens poderão revelá-los.
- As espécies criadas até agora são **só para teste**. O design das espécies definitivas é do autor do jogo.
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
3. ✅ Vários pets (array) e até 3 ativos
3.1 ⬜ Espécies, elementos, atributos com variação, felicidade
3.2 ⬜ Abas no painel (necessidades / atributos), Box com 30 slots, inventário
4. ⬜ Aparência em pixel art (canvas), com cores por pet
5. ⬜ Sistema de modificadores
6. ⬜ Espécies, habilidades e personalidades
7. ⬜ Inventário, coleta e itens
8. ⬜ Mundo e ambientes
9. ⬜ Missões, expedições e ovos
10. ⬜ Electron: janela flutuante e executável
11. ⬜ Breeding

## Em aberto
- Tabela de vantagens entre elementos.
- Quantas abas do Box podem existir e como são desbloqueadas.
- Duração das missões e expedições; como os ovos são chocados.
- Penalidades exatas quando o pet passa fome, sede ou sujeira por muito tempo.
