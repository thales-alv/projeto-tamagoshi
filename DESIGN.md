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

### Tela principal
- A tela principal é a **área onde os pets ativos ficam**, andando de forma aleatória.
- Ao lado ficam os botões **Pets** (estatísticas dos ativos), **Box** e **Inventário**: cada um abre a sua tela ao lado.
- Embaixo da área fica o **registro**: os acontecimentos importantes, com o horário (os últimos 300).
  Mostra os itens encontrados, o que os pets comeram, as cestas que ficaram vazias
  e quando fome, higiene ou energia ficam críticas (inclusive o que aconteceu com o jogo fechado).
- O cenário atual é **provisório**. Depois: área melhor, mais movimentos e interações entre os pets.

### Coleção, pets ativos e Box
- O jogador pode ter muitos pets, mas só **até 3 ficam ativos**.
- **Só os ativos simulam**: gastam necessidades e coletam. Com o jogo fechado, tudo isso continua, mas a coleta
  só encontra comida (ver "Coleta").
- Os pets inativos ficam no **Box**, **pausados**: necessidades e atributos congelados até voltarem a ficar ativos.
- O Box começa com **1 aba de 30 slots**. No futuro, novas abas podem ser desbloqueadas para aumentar a capacidade.

### Inventário
- Estoque **compartilhado** por todos os pets.
- Quatro abas: **consumíveis, equipáveis, comida e diversos**, em quadrados com o **ícone** e a quantidade de cada item.
  Os ícones atuais são **provisórios**. O inventário não tem limite.
- Itens **consumíveis** e **comidas** ficam empilhados, com quantidade (ex.: "Maçã ×12").
- Itens **diversos** não têm uso imediato: no futuro, são materiais para **receitas e fabricação** de outros itens.
- Itens **equipáveis** ficam separados, um a um, porque cada um pode estar equipado num pet diferente.

### Necessidades e independência
- Necessidades exibidas: **fome, higiene, energia e felicidade**. (A sede foi juntada à fome.)
- Fome, higiene e energia são **físicas**: mudam com o tempo e com as atividades.
- A **felicidade** começa em **50** (a base) e **não muda com o tempo**: só quando algo acontece.
  Hoje, comer uma comida favorita faz subir e uma necessidade crítica (20 ou menos) faz cair **2 por hora**.
- Ritmo atual: fome vai de 100 a 0 em 6 h, energia em 16 h e higiene em 24 h.
  Modificadores podem acelerar ou frear a perda de higiene e de energia.
- O pet **nunca morre de fome**, mas sofre **penalidades**, como perder felicidade.

### Comida e cestas
- O pet **não acessa o inventário**. Cada pet tem uma **cesta própria de 6 espaços**, que o jogador enche.
- Com fome (30 ou menos), ele come sozinho da cesta, **começando pelas favoritas**.
- Cada pet nasce com um **tipo favorito sorteado**, escondido até ele comer algo desse tipo.
  Comida favorita dá **+1** de felicidade; as outras não dão nada.
- Tipos atuais: carne, fruta e doce. Cada comida define a sua fome, felicidade e chance de ser encontrada.

### Coleta
- Cada pet ativo encontra algo a cada **30 minutos**.
- Com o jogo **aberto**, pode encontrar de tudo. Com ele **fechado**, só **comida**, e **4 vezes mais devagar** (a cada 2 horas).
- Com o jogo **fechado**, se o pet estiver com fome e a cesta vazia, ele **come na hora** a comida que achou.
- A felicidade muda esse tempo: 100 = metade (15 min), 75 = 50% mais rápido (20 min), 50 = normal,
  25 = demora 50% a mais (45 min), 0 = o dobro (60 min). Os valores entre eles são proporcionais.
- O achado sai em **dois sorteios**: primeiro a categoria (diverso 50%, comida 30%, consumível 15%, equipável 5%),
  depois o item dentro dela, pela sua `chance`. Categorias sem itens não entram na conta.
- **No futuro:** os itens terão **raridades**, e o sorteio terá três etapas: **categoria → raridade → item**.
- **Sorte:** a cada **50 pontos**, o pet sorteia um item a mais e fica só com o **mais raro** deles.
- A velocidade muda **em tempo real** com os modificadores (felicidade, habilidades, equipáveis e, no futuro, outros).

### Atributos
- **Vida, ataque, defesa, magia, velocidade e sorte.**
- Mudam raramente (nível, itens, modificadores), ao contrário das necessidades.
- Ficam numa **aba separada** do painel, mas sempre visíveis ao jogador.
- A **sorte** liga o lado ocioso ao de batalha: influencia itens raros na coleta (ver "Coleta") e golpes críticos.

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
- **Aparência:** cada espécie tem um desenho de 16×16 pixels. Cada pet nasce com uma pequena variação de cor
  (matiz ±15, luz ±6), que é fixa e fica salva. Os desenhos atuais são **provisórios**.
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

Itens atuais (catálogo em `itens.js`):

| Item | Tipo | Efeito | Quem usa |
|---|---|---|---|
| Energético | Consumível | +20 de energia | Todos |
| Desodorante | Consumível | +20 de higiene | Todos |
| Bolinha | Consumível | +1 de felicidade, -10 de energia | Todos |
| Carvão | Equipável | +1 de energia a cada hora | Só fogo |
| Trevo de 4 folhas | Equipável | +5 de sorte | Só planta |
| Esponja de banho | Equipável | +1 de higiene a cada hora | Todos |
| Madeira, Pedra, Folha | Diverso | Nenhum ainda (materiais) | — |

- Cada pet pode ter **1 item equipado** por vez.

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
3.1 ✅ Espécies, elementos, atributos com variação, felicidade
3.2 ✅ Abas no painel (necessidades / atributos), Box com 30 slots, inventário
4. ✅ Aparência em pixel art (canvas), com cores por pet
4.1 ✅ Comida, cestas, coleta e abas do inventário
4.2 ✅ Tela principal com os pets andando e telas ao lado
4.3 ✅ Registro do jogo e primeiros consumíveis e equipáveis
5. ⬜ Sistema de modificadores (a base existe e já age na coleta)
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
- Penalidades exatas quando o pet passa fome ou sujeira por muito tempo.
