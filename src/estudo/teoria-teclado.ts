// Teoria do curso de teclado, com texto próprio.
import { aula, bate, blocos, linha, nasTeclas, notas, type Aula } from './aula'

const ESCALA = [60, 62, 64, 65, 67, 69, 71, 72]
export const TEORIA_TECLADO: Record<string, Aula> = {
  'teclas.grupos': aula('O teclado assusta porque parece tudo igual. Mas há um desenho que se repete, e ele mostra onde você está.', [
    ['Olhe só as pretas', 'Elas vêm em grupinhos: duas, depois três, depois duas, depois três. São cinco pretas em cada repetição.', nasTeclas([61, 63, 66, 68, 70], [2, 2, 3, 3, 3])],
    ['Ache o Dó', 'Vá até um grupo de duas pretas. A tecla branca colada à esquerda dele é o Dó. Sempre, em qualquer lugar do teclado.', nasTeclas([60], ['Dó'], 60, 76), notas([60, 72], 0.9)],
    ['Ache o Fá', 'Agora o grupo de três. A branca colada à esquerda dele é o Fá.', nasTeclas([65], ['Fá'], 60, 76)],
    ['Grave e agudo', 'Para a esquerda, os sons ficam graves, como um trovão. Para a direita, agudos, como um passarinho.', undefined, notas([36, 84], 0.9)]
  ], 'Pediram o Dó. Você olha as pretas, acha duas juntas, e toca a branca logo à esquerda. Dois segundos.'),
  'teclas.brancas': aula('São só sete nomes. Com o Dó achado, o resto é seguir a fila.', [
    ['A fila', 'Dó, ré, mi, fá, sol, lá, si. Depois do si vem outro dó. Cada branca é uma nota, sem pular.', nasTeclas(ESCALA, ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó']), notas(ESCALA, 0.35)],
    ['As letras', 'Músicos também usam letras. C é Dó, D é Ré, E é Mi, F é Fá, G é Sol, A é Lá e B é Si. As letras começam no Lá: A, B, C…', nasTeclas(ESCALA)],
    ['Atalhos', 'O Ré fica no meio das duas pretas. O Mi, à direita delas. O Fá abre o grupo de três, e o Si fica à direita dele. Sol e Lá ficam entre as três.']
  ], 'Onde está o Lá? Grupo de três pretas: Fá à esquerda; Sol entre a 1ª e a 2ª; Lá entre a 2ª e a 3ª.'),
  'teclas.pretas': aula('As pretas são as notas do meio. Cada uma tem dois nomes, conforme o lado de onde você vem.', [
    ['♯ sobe, ♭ desce', '♯ se lê sustenido: vá para a tecla vizinha da direita. ♭ se lê bemol: vá para a vizinha da esquerda.', nasTeclas([60, 61, 62], ['C', '♯', 'D']), notas([60, 61, 62], 0.5)],
    ['Uma tecla, dois nomes', 'A preta entre Dó e Ré é C♯, se você vem do Dó, ou D♭, se vem do Ré. As cinco: C♯ ou D♭, D♯ ou E♭, F♯ ou G♭, G♯ ou A♭, A♯ ou B♭.', linha('C♯ D♯ F♯ G♯ A♯', 'D♭ E♭ G♭ A♭ B♭')],
    ['Semitom', 'De uma tecla para a vizinha, contando as pretas, é um semitom: a menor distância. Dois semitons formam um tom.'],
    ['Onde falta preta', 'Entre Mi e Fá e entre Si e Dó não há preta. Essas brancas já são vizinhas de verdade.', nasTeclas([64, 65, 71, 72])]
  ], 'Achar o B♭. Ache o Si, B. O ♭ manda descer uma tecla: a preta à esquerda dele. É a mesma que A♯.'),
  'teclas.oitava': aula('O teclado é um desenho de doze teclas repetido várias vezes. Cada repetição é uma oitava.', [
    ['Oitava', 'De um Dó ao próximo Dó. Contando as brancas, são oito; por isso o nome. Contando todas, são 12 semitons. As duas notas parecem a mesma, uma mais aguda.', nasTeclas([60, 72]), { grupos: [[60], [72], [60, 72]], passo: 0.8 }],
    ['Dó central', 'É o Dó mais perto do meio do teclado. Serve de ponto de encontro: a mão direita costuma ficar dele para a direita, e a esquerda, para a esquerda.'],
    ['Como reconhecer de ouvido', 'Toque as duas juntas. Se elas se misturam em um som só, é oitava. Se brigam, não é.', undefined, { grupos: [[60, 72], [60, 71]], passo: 1.2 }]
  ], 'Você está no Dó central e quer a oitava acima. Vá para a direita até o próximo grupo de duas pretas: o Dó à esquerda dele.'),
  'tempo.duracao': aula('Saber que tecla apertar é metade. A outra metade é por quanto tempo.', [
    ['O tempo', 'Bata o pé de forma regular. Cada batida é um tempo.', bate('T·T·T·T·')],
    ['As figuras', 'Semibreve: 4 tempos. Mínima: 2. Semínima: 1. Colcheia: meio, ou duas por batida. Cada uma vale metade da anterior.', linha('4 2 1 ½', 'semibreve mínima semínima colcheia')],
    ['O ponto', 'Um ponto ao lado soma metade do valor. A mínima vale 2. Com ponto: 2 + 1 = 3 tempos.'],
    ['Segure a tecla', 'O som dura enquanto o dedo está embaixo. Soltar na hora certa faz parte da nota.']
  ], 'Quantas semínimas cabem em uma semibreve? A semibreve tem 4 tempos, e cada semínima ocupa 1. Cabem 4.'),
  'tempo.compasso': aula('Agrupar os tempos dá a cara da música: valsa, balada, marcha.', [
    ['O que é compasso', 'É um grupo de tempos que se repete, com o primeiro mais forte: UM, dois, três, quatro. O número de cima diz quantos tempos há; o de baixo, que figura vale um tempo.'],
    ['4/4', 'Conte até quatro. É o do pop, do rock e da balada. Ouça um grave e três agudos.', undefined, { grupos: [[48], [64, 67], [64, 67], [64, 67], [48], [64, 67], [64, 67], [64, 67]], passo: 0.45 }],
    ['3/4', 'Conte até três: é a valsa. A mão esquerda toca o baixo, a nota grave, no 1. A direita toca o acorde no 2 e no 3.', undefined, { grupos: [[48], [64, 67], [64, 67], [48], [64, 67], [64, 67]], passo: 0.45 }]
  ], 'Para descobrir o compasso de ouvido, espere o grave e conte até ele voltar. Voltou depois de três? 3/4. De quatro? 4/4.'),
  'tempo.maos': aula('Tocar com as duas mãos parece mágica. É só organização.', [
    ['Separe', 'Toque a direita sozinha até sair fácil. Depois a esquerda sozinha. Só então junte, na metade da velocidade.'],
    ['Encontre os encontros', 'Marque os tempos em que as duas mãos caem juntas. Eles são os pregos que seguram a parede.'],
    ['Nada de pressa', 'O erro também se aprende. Quem começa rápido treina o tropeço.'],
    ['Como ler o desenho', 'Cada bolinha é um toque. O ponto é silêncio. Os números são os tempos, e o "e" é o meio deles.', bate('T·TTT·TT')]
  ], 'Direita: 1, 2, "e", 3. Esquerda: 1 e 3. Compare as listas: o 1 e o 3 aparecem nas duas. São os encontros.'),
  'claves.sol': aula('A partitura parece um código secreto, mas cabe em uma regra: mais alto na folha, mais agudo no som.', [
    ['Cinco linhas, quatro espaços', 'Conte de baixo para cima. A nota fica em cima de uma linha ou dentro de um espaço. Cada passo para cima é a próxima tecla branca.'],
    ['A clave de Sol', 'O desenho no começo enrola na 2ª linha e avisa: aqui é o Sol. É a clave da mão direita.', { tipo: 'pauta', passo: 2 }],
    ['Linhas e espaços', 'Linhas: mi, sol, si, ré, fá. Espaços: fá, lá, dó, mi. Comece por essas nove.', { tipo: 'pauta', passo: 1 }],
    ['O Dó central', 'Fica abaixo da pauta, com uma linhinha só dele.', { tipo: 'pauta', passo: -2 }]
  ], 'A nota está no 2º espaço. Espaços: fá (1º), lá (2º). É o Lá, ou A.'),
  'claves.fa': aula('A mão esquerda toca notas graves, que não cabem na clave de Sol. Por isso ela tem a própria clave.', [
    ['A clave de Fá', 'Os dois pontinhos cercam a 4ª linha e avisam: aqui é o Fá.', { tipo: 'pauta', passo: 6, clave: 'fa' }],
    ['Linhas e espaços', 'Linhas, de baixo para cima: sol, si, ré, fá, lá. Espaços: lá, dó, mi, sol.', { tipo: 'pauta', passo: 0, clave: 'fa' }],
    ['O mesmo Dó central', 'Aqui ele fica logo acima da pauta. É a mesma tecla do Dó que aparece abaixo da clave de Sol.', { tipo: 'pauta', passo: 10, clave: 'fa' }]
  ], 'A nota está na 3ª linha da clave de Fá. Sol (1ª), si (2ª), ré (3ª). É o Ré.'),
  'claves.juntas': aula('Quem lê rápido não lê nota por nota: lê o caminho.', [
    ['Duas pautas, duas mãos', 'Em cima, clave de Sol, mão direita. Embaixo, clave de Fá, mão esquerda.'],
    ['Passo', 'De uma linha para o espaço vizinho é um passo: a próxima tecla branca. Subiu na folha, vá para a direita.', undefined, notas([64, 65], 0.6)],
    ['Salto', 'De uma linha para a linha seguinte, você pula uma tecla. São duas brancas de distância.', undefined, notas([64, 67], 0.6)]
  ], 'A primeira nota é Sol. A seguinte está um espaço acima: é um passo. Toque o Lá, sem precisar contar as linhas.'),
  'maos.postura': aula('Cinco minutos de postura agora evitam dor depois.', [
    ['O banco', 'Sente na metade da frente, com os pés no chão. O antebraço deve ficar na altura das teclas: nem subindo, nem descendo.'],
    ['Braços e punho', 'Ombros caídos. O punho fica solto, na altura da mão. A força vem do peso do braço, e não de ombro erguido.'],
    ['Os dedos', 'Curvos, como quem segura uma laranja. Toque com a ponta. O polegar toca de lado.'],
    ['Se doer', 'Dor ou formigamento é sinal de parar, descansar e rever a postura.']
  ], 'Teste: largue o braço no colo, solto. Agora leve essa mão mole até as teclas. É essa a sensação certa.'),
  'maos.dedos': aula('Cada dedo tem um número. É assim que a partitura diz com que dedo tocar.', [
    ['1 a 5', 'Polegar 1, indicador 2, médio 3, anelar 4, mínimo 5. Igual nas duas mãos.'],
    ['Posição de Dó, mão direita', 'Polegar no Dó e um dedo em cada branca: 1 dó, 2 ré, 3 mi, 4 fá, 5 sol.', nasTeclas([60, 62, 64, 65, 67], [1, 2, 3, 4, 5]), notas([60, 62, 64, 65, 67], 0.4)],
    ['Na esquerda é um espelho', 'O mínimo, dedo 5, fica no Dó, e o polegar, no Sol.', nasTeclas([48, 50, 52, 53, 55], [5, 4, 3, 2, 1], 48, 60)]
  ], 'Mão direita em Dó. Que nota o dedo 4 toca? 1 dó, 2 ré, 3 mi, 4 fá. É o Fá.'),
  'maos.melodia': aula('Com cinco notas já dá para tocar músicas de verdade.', [
    ['Três movimentos', 'Uma melodia só pode repetir a nota, andar para a vizinha ou saltar. Ouça os três.', undefined, { grupos: [[64], [64], [64], [60], [62], [64], [60], [67], [60]], passo: 0.5 }],
    ['Tocar de ouvido', 'Ouça poucas notas por vez. Pergunte: subiu ou desceu? Foi para a vizinha ou pulou? Depois procure na tecla.'],
    ['Termine em casa', 'Em Dó, a melodia parece completa quando acaba no Dó. Experimente terminar em outra nota: dá vontade de continuar.']
  ], 'Você ouve: igual, igual, desce, desce. Se a primeira é Mi: mi, mi, ré, dó.'),
  'maos.esquerda': aula('A mão esquerda é o chão da música. Uma nota grave já muda tudo.', [
    ['O baixo', 'É a nota mais grave. Nas primeiras músicas, toque a que dá nome ao acorde: em C, dó; em F, fá; em Am, lá; em G, sol.', nasTeclas([48, 53, 55], ['C', 'F', 'G'], 48, 60)],
    ['Longa e calma', 'Uma nota por compasso, segurada até o fim. Ela dá segurança para a direita passear.', undefined, { grupos: [[48, 60], [48, 64], [53, 65], [53, 69]], passo: 0.8 }],
    ['A clave', 'Na partitura, essa mão lê a clave de Fá.']
  ], 'A cifra diz C – F – G – C. A esquerda toca dó, fá, sol, dó, uma em cada compasso.'),
  'triades.maiores': aula('Acorde são três notas tocadas juntas. No teclado, o truque é visual.', [
    ['Toca uma, pula uma', 'Ponha o polegar no Dó. Toque o Dó, pule o Ré, toque o Mi, pule o Fá, toque o Sol. Dó, mi, sol: é o acorde de C.', nasTeclas([60, 64, 67]), { grupos: [[60], [64], [67], [60, 64, 67]], passo: 0.6 }],
    ['O mesmo desenho em F e G', 'Comece no Fá: fá, lá, dó. Comece no Sol: sol, si, ré.', nasTeclas([65, 69, 72], undefined, 60, 76)],
    ['Os dedos', 'Direita: 1, 3 e 5. Esquerda: 5, 3 e 1.']
  ], 'Monte G. Sol, pula lá, si, pula dó, ré. Três teclas: sol, si, ré.'),
  'triades.menores': aula('Mude uma única tecla e o acorde passa de alegre a triste.', [
    ['Maior e menor', 'O maior soa alegre. O menor, triste. Na cifra, o menor leva um "m": Am, Dm, Em.', undefined, blocos('C Cm', 1.4, 60)],
    ['Só nas brancas', 'O desenho "toca uma, pula uma" a partir do Lá, do Ré e do Mi dá Am (lá, dó, mi), Dm (ré, fá, lá) e Em (mi, sol, si).', nasTeclas([57, 60, 64], undefined, 53, 72)],
    ['Transformar maior em menor', 'Desça a nota do meio um semitom, uma tecla para a esquerda. Em C, o mi vira mi♭.', nasTeclas([60, 63, 67], ['C', 'E♭', 'G'])]
  ], 'C é dó, mi, sol. Para Cm, o mi desce para a preta ao lado: dó, mi♭, sol.'),
  'triades.trocar': aula('Agora os acordes viram música. O segredo está em olhar antes.', [
    ['Olhe para a frente', 'Enquanto toca um acorde, já olhe onde fica o próximo. Solte os três dedos juntos e pouse os três juntos.'],
    ['Quatro acordes mágicos', 'C, G, Am e F, um por compasso. Com eles dá para cantar dezenas de músicas.', linha('C G Am F'), { grupos: [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], passo: 1.1 }],
    ['Notas que ficam', 'De C (dó, mi, sol) para Am (lá, dó, mi), o dó e o mi se repetem. Quanto mais notas em comum, mais fácil a troca.']
  ], 'De C para F: C tem dó, mi, sol; F tem fá, lá, dó. O dó está nos dois. Use-o como apoio.'),
  'escala.polegar': aula('Oito notas e só cinco dedos. A solução é o polegar passar por baixo.', [
    ['Mão direita', 'Toque dó, ré, mi com 1, 2, 3. Enquanto o 3 está no mi, o polegar passa por baixo e pega o fá. Siga: 1, 2, 3, 4, 5.', nasTeclas(ESCALA, [1, 2, 3, 1, 2, 3, 4, 5]), notas(ESCALA, 0.35)],
    ['Mão esquerda', 'Subindo: 5, 4, 3, 2, 1. Aí o dedo 3 passa por cima do polegar e pega o lá: 3, 2, 1.', nasTeclas(ESCALA, [5, 4, 3, 2, 1, 3, 2, 1])],
    ['Sem solavanco', 'O braço acompanha a mão, deslizando. O cotovelo não pula.']
  ], 'Treine só a passagem: mi (3), fá (1), mi (3), fá (1). Dez vezes, devagar. É ali que todos tropeçam.'),
  'escala.sol': aula('A escala de Dó usa só brancas. As outras precisam de uma ou mais pretas para soar igual.', [
    ['O mesmo desenho sonoro', 'Toda escala maior sobe assim: tom, tom, semitom, tom, tom, tom, semitom. As pretas entram para manter essas distâncias.'],
    ['Sol maior', 'G A B C D E F♯ G. O fá vira F♯, para ficar colado no sol.', nasTeclas([67, 69, 71, 72, 74, 76, 78, 79], undefined, 65, 81), notas([67, 69, 71, 72, 74, 76, 78, 79], 0.33)],
    ['Fá maior', 'F G A B♭ C D E F. O si vira B♭, para ficar colado no lá.', nasTeclas([65, 67, 69, 70, 72, 74, 76, 77], ['F', 'G', 'A', 'B♭', 'C', 'D', 'E', 'F'], 65, 77), notas([65, 67, 69, 70, 72, 74, 76, 77], 0.33)],
    ['Os dedos do Fá', 'Na direita, use 1, 2, 3, 4 antes de passar o polegar: assim ele cai no dó, uma branca, e não na preta.']
  ], 'Sem o F♯, a escala de Sol soa "errada" no fim. Toque das duas formas e compare: o ouvido reconhece.'),
  'escala.estudo': aula('Quinze ou vinte minutos bem usados valem mais que uma tarde inteira.', [
    ['Todo dia um pouco', 'A mão aprende por repetição espaçada. Vinte minutos diários ganham de duas horas no domingo.'],
    ['Um roteiro de 20 minutos', 'Escala, devagar. Troca de acordes. O trecho difícil da semana. E, no fim, uma música inteira, para se divertir.'],
    ['Metrônomo', 'Um clique que marca o tempo. "bpm" são batidas por minuto. Acertou três vezes seguidas, suba 4. Errou duas, desça.'],
    ['Trecho que trava', 'Estude só aquele compasso, devagar, com as mãos separadas. E grave-se: você ouve o que não percebe tocando.']
  ], 'Está a 60 bpm e acertou três vezes. Próximo passo: 64. Subir para 100 de uma vez é pedir para errar.'),
  'inversoes.tres': aula('O mesmo acorde pode ser tocado em três posições. Isso deixa a mão quase parada.', [
    ['Quem fica embaixo', 'C são dó, mi e sol, em qualquer ordem. Com o dó embaixo, é a posição fundamental.', nasTeclas([60, 64, 67], undefined, 60, 79)],
    ['1ª inversão', 'Leve o dó para cima: mi, sol, dó. A nota mais grave é a terça, a do meio do acorde.', nasTeclas([64, 67, 72], undefined, 60, 79)],
    ['2ª inversão', 'Leve também o mi: sol, dó, mi. A mais grave é a quinta.', nasTeclas([67, 72, 76], undefined, 60, 79), { grupos: [[60, 64, 67], [64, 67, 72], [67, 72, 76]], passo: 1 }]
  ], 'F é fá, lá, dó. Na 1ª inversão, o fá vai para cima: lá, dó, fá. O nome continua F.'),
  'inversoes.perto': aula('Com as inversões, a mão para de pular pelo teclado.', [
    ['Procure o mais perto', 'De C (dó, mi, sol) para F (fá, lá, dó): segure o dó, e o mi sobe para fá, o sol sobe para lá. Dó, fá, lá.', nasTeclas([60, 65, 69])],
    ['Para G', 'De C para G, o sol fica. O dó desce para si, e o mi desce para ré. Si, ré, sol.', nasTeclas([59, 62, 67], undefined, 59, 72)],
    ['Ouça a diferença', 'Primeiro os acordes andam pouco e soam ligados. Depois eles pulam, e a música fica picada.', undefined, { grupos: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67], [60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], passo: 0.75 }]
  ], 'De C para Am: Am é lá, dó, mi. O dó e o mi já estão ali. Só o sol sobe para lá.'),
  'inversoes.baixo': aula('Aquela barrinha na cifra, como em C/E, não é divisão. É um recado para a mão esquerda.', [
    ['Acorde / baixo', 'Antes da barra, o acorde da direita. Depois, a nota grave da esquerda. G/B: acorde de Sol na direita, si na esquerda.'],
    ['Para que serve', 'Para o baixo andar em fila. C – G/B – Am: dó, si, lá. Desce como uma escada.', linha('C G/B Am G'), { grupos: [[48, 64, 67, 72], [47, 62, 67, 71], [45, 60, 64, 69], [43, 59, 62, 67]], passo: 1.1 }],
    ['Parecido com inversão', 'C/E tem o mi embaixo, igual a C na 1ª inversão.']
  ], 'D/F♯: a direita faz D, que é ré, fá♯, lá. A esquerda toca o fá♯.'),
  'tons.formula': aula('Uma receita só gera a escala maior de qualquer tom.', [
    ['Tom e semitom', 'Semitom é ir para a tecla vizinha. Tom são duas teclas à frente, contando as pretas.'],
    ['A receita', 'T T S T T T S. Em Dó, os semitons caem entre mi e fá e entre si e dó, justo onde não há preta.', nasTeclas(ESCALA), notas(ESCALA, 0.33)],
    ['Alguns tons prontos', 'G tem 1♯. D tem 2♯: F♯ e C♯. A tem 3♯. E tem 4♯. F tem 1♭. B♭ tem 2♭. Cada letra aparece uma vez só.', linha('F C G D A E', '1♭ 0 1♯ 2♯ 3♯ 4♯')]
  ], 'Ré maior: D, tom E, tom F♯, semitom G, tom A, tom B, tom C♯, semitom D.'),
  'tons.campo': aula('Por que C combina com Am e não com F♯? Porque eles são da mesma família.', [
    ['Sete acordes', 'Faça "toca uma, pula uma" a partir de cada branca. Saem C, Dm, Em, F, G, Am e B°. É o campo harmônico de Dó.', linha('C Dm Em F G Am B°', 'I IIm IIIm IV V VIm VII°'), blocos('C Dm Em F G Am B°', 0.75, 60)],
    ['A ordem vale para todos os tons', 'Maior, menor, menor, maior, maior, menor, diminuto. O diminuto, com °, soa tenso.'],
    ['Os números', 'Em romanos, dizem o lugar na família: I é a casa, V é o quinto. O "m" é de menor.']
  ], 'Família de F. Escala: F G A B♭ C D E. Com a ordem: F, Gm, Am, B♭, C, Dm, E°.'),
  'tons.menor': aula('Cada tom maior tem um parente menor que usa as mesmas teclas.', [
    ['Mesmas teclas, outra casa', 'Toque só brancas do Dó ao Dó: alegre. Do Lá ao Lá: triste. É Lá menor.', nasTeclas([57, 59, 60, 62, 64, 65, 67, 69], undefined, 57, 69), notas([57, 59, 60, 62, 64, 65, 67, 69], 0.33)],
    ['Achar a relativa', 'Desça três semitons, contando as pretas. De Dó: si, si♭, lá. De G chega-se a Em. De D, a Bm. De F, a Dm. De A, a F♯m. De B♭, a Gm.'],
    ['Menor harmônica', 'Suba o sol para sol♯: A B C D E F G♯. Agora o acorde de Mi vira E7, que puxa de volta para Am.', undefined, { grupos: [[57], [59], [60], [62], [64], [65], [68], [69], [52, 56, 59, 62], [57, 60, 64]], passo: 0.4 }]
  ], 'Relativa de G: desça três semitons. F♯, F, E. É Em.'),
  'tons.funcoes': aula('Música é passear e voltar para casa. Três acordes contam essa história.', [
    ['Os três papéis', 'I é repouso, a casa. IV é afastamento. V é tensão, quer voltar. Em Dó: C, F e G.', linha('C F G C', 'repouso afastamento tensão repouso'), { grupos: [[48, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67]], passo: 1.1 }],
    ['Acabou ou não?', 'Se termina no I, parece ponto final. Se para no V, ficou no ar, como uma pergunta.', undefined, { grupos: [[48, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67]], passo: 1.1 }],
    ['Em outros tons', 'O IV é a 4ª nota da escala; o V, a 5ª. Em G: C e D. Em D: G e A. Em F: B♭ e C. Em A: D e E.']
  ], 'I – V – VIm – IV em G. Escala: G A B C D E F♯. I é G, V é D, VIm é Em, IV é C.'),
  'acompanhar.arpejo': aula('Tocar o acorde aos pedaços dá movimento sem dar trabalho.', [
    ['Arpejo', 'São as notas do acorde, uma de cada vez. C arpejado: dó, mi, sol, mi. Soa leve.', undefined, notas([60, 64, 67, 64, 60, 64, 67, 64], 0.3)],
    ['Grave, agudo, meio, agudo', 'Dó, sol, mi, sol. Esse desenho clássico da mão esquerda se chama baixo de Alberti.', undefined, notas([48, 55, 52, 55, 48, 55, 52, 55], 0.3)],
    ['O ritmo', 'Oito colcheias iguais por compasso. Mantenha todas no mesmo volume. Junto, o acorde soa cheio e parado; arpejado, soa leve e em movimento.', bate('TTTTTTTT')]
  ], 'Am arpejado: as notas são lá, dó, mi. Toque lá, dó, mi, dó. É o mesmo gesto do C.'),
  'acompanhar.pop': aula('Uma levada simples já acompanha alguém cantando.', [
    ['Cada mão, um papel', 'Esquerda: a tônica, a nota que dá nome ao acorde, no 1 e no 3. Direita: o acorde nos quatro tempos.', undefined, { grupos: [[48, 64, 67, 72], [64, 67, 72], [48, 64, 67, 72], [64, 67, 72]], passo: 0.6 }],
    ['Dar um empurrão', 'No pop, um toque cai antes do tempo, no "e". No desenho, é a bolinha embaixo do "e".', bate('T··T·T··')],
    ['Deixe espaço para a voz', 'Quando alguém canta, toque menos. Preencha quando a voz respira.']
  ], 'C – G, balada. Esquerda: dó, dó, sol, sol. Direita: C quatro vezes, G quatro vezes.'),
  'acompanhar.pedal': aula('O pedal da direita faz o som continuar depois que você solta as teclas. Bem usado, liga tudo; mal usado, embola.', [
    ['A cada acorde, troque', 'Toque o acorde novo e, no mesmo instante, suba o pé: o som antigo some. Pise de novo logo depois: o novo fica preso.'],
    ['Por que embola', 'Sem trocar, os acordes se somam. Nos graves isso fica sujo mais rápido.', undefined, { grupos: [[48, 52, 55, 53, 57, 60, 55, 59, 62]], passo: 2 }],
    ['Ficou sujo?', 'Troque o pedal mais vezes. Se não resolver, toque sem ele.']
  ], 'C – F: toque C, pise. Toque F e, junto, solte o pé. Pise de novo. O C sumiu e o F ficou.'),
  'setimas.tres': aula('Some uma quarta nota ao acorde e ele ganha cor de bossa, jazz e pop moderno.', [
    ['Mais um pulo', 'C é dó, mi, sol. Continue: pule o lá e toque o si. Dó, mi, sol, si é C7M, macio.', nasTeclas([60, 64, 67, 71])],
    ['Três tipos', '7M: fórmula 1 3 5 7. 7: a sétima desce um semitom, 1 3 5 ♭7; em C7 é o si♭, e pede para seguir. m7: 1 ♭3 5 ♭7, aveludado.', undefined, blocos('C7M C7 Cm7', 1.4, 60)],
    ['Nas brancas', 'Am7 é lá, dó, mi, sol. Dm7 é ré, fá, lá, dó. Em7 é mi, sol, si, ré. G7 é sol, si, ré, fá.']
  ], 'Monte G7: sol, pula, si, pula, ré, pula, fá. Só brancas: sol, si, ré, fá.'),
  'setimas.v7': aula('Existe um acorde que aponta para casa como uma seta.', [
    ['O V7', 'É o quinto acorde do tom, com sétima. Em Dó, é G7. Ele quase obriga a ir para C.', undefined, { grupos: [[43, 59, 62, 65], [48, 60, 64, 67]], passo: 1.3 }],
    ['As duas notas inquietas', 'Em G7 há si e fá. O si sobe para dó. O fá desce para mi. Dó e mi já são C.', nasTeclas([59, 65], undefined, 59, 72), { grupos: [[59, 65], [60, 64]], passo: 1.2 }],
    ['Em outros tons', 'Conte cinco notas a partir da casa. Para F, é C7. Para G, D7. Para D, A7. Para B♭, F7.']
  ], 'O que leva a F? Conte: F, G, A, B♭, C. O quinto é C: C7.'),
  'setimas.campo': aula('A família inteira, agora de roupa nova.', [
    ['Os sete com sétima', 'Em Dó: C7M, Dm7, Em7, F7M, G7, Am7 e Bm7(♭5).', linha('C7M Dm7 Em7 F7M G7 Am7', 'I II III IV V VI'), blocos('C7M Dm7 Em7 F7M G7 Am7', 0.8, 60)],
    ['A regra', 'I e IV são 7M. II, III e VI são m7. O V é o único com 7 simples. O VII é m7(♭5).'],
    ['O V denuncia o tom', 'Como só ele tem 7 simples, achar um D7 na música é pista de que o tom é G: D é a quinta nota de G.']
  ], 'Tom de F: notas F G A B♭ C D E. O V é C: C7. O II é G: Gm7. O IV é B♭: B♭7M.'),
  'aberturas.casca': aula('Pianistas tocam menos notas do que você imagina. Eles escolhem as que contam.', [
    ['Quais contam', 'A 3ª diz se é maior ou menor. A 7ª diz o tipo. A 5ª justa quase não faz falta: é a primeira a sair. A tônica fica com a mão esquerda.'],
    ['A casca', 'Dm7: fá e dó. G7: si e fá. C7M: mi e si. Só duas notas na direita.', undefined, { grupos: [[50, 60, 65], [43, 59, 65], [48, 59, 64]], passo: 1.3 }],
    ['Elas andam pouco', 'De Dm7 para G7, o fá fica e o dó desce para si. De G7 para C7M, o si fica e o fá desce para mi.']
  ], 'Casca de Am7: as notas são A, C, E, G. A 3ª é C, a 7ª é G. Direita: dó e sol. Esquerda: lá.'),
  'aberturas.nonas': aula('Uma nota de brilho, e o acorde simples fica com som de estúdio.', [
    ['A nona', 'Continue contando depois do 8: a 9 é a 2 uma oitava acima. Em C, é o ré. Em F, o sol. Cadd9: dó, mi, sol, ré.', nasTeclas([60, 64, 67, 74], undefined, 60, 76), { grupos: [[60, 64, 67], [60, 64, 67, 74]], passo: 1.3 }],
    ['Suspenso', 'Tire a terça. No sus4, ponha a 4ª: Gsus4 é sol, dó, ré. No sus2, a 2ª: Dsus2 é ré, mi, lá. O som fica no ar.', nasTeclas([67, 72, 74], undefined, 60, 76), { grupos: [[67, 72, 74], [67, 71, 74]], passo: 1.3 }]
  ], 'Csus4: C é dó, mi, sol. Sai o mi, a terça; entra o fá, a quarta. Dó, fá, sol.'),
  'aberturas.abertas': aula('Afastar as notas faz o acorde respirar.', [
    ['Fechado e aberto', 'As notas são as mesmas; muda a distância entre elas. Fechado: dó, mi, sol grudados. Aberto: leve o mi uma oitava acima: dó, sol, mi.', nasTeclas([48, 55, 64], undefined, 48, 67), { grupos: [[48, 52, 55], [48, 55, 64]], passo: 1.4 }],
    ['Cuidado com os graves', 'Lá embaixo, notas próximas embolam. Use quinta ou oitava. Deixe as terças para a região do meio.'],
    ['Com um baixista', 'Ele já cuida dos graves. Suba a mão esquerda ou toque menos.']
  ], 'G fechado: sol, si, ré. Aberto: sol, ré, si, com o si uma oitava acima.'),
  'tensoes.secundarios': aula('O truque do V7 não serve só para a casa. Serve para qualquer acorde da família.', [
    ['Anunciar o próximo', 'Quer chegar em Dm com força? Conte cinco a partir do ré: ré, mi, fá, sol, lá. Toque A7 antes.', linha('C A7 Dm G7'), { grupos: [[48, 60, 64, 67], [45, 61, 64, 67], [50, 62, 65, 69], [43, 59, 62, 65], [48, 60, 64, 67]], passo: 1.1 }],
    ['Em Dó', 'A7 chama Dm. B7 chama Em. C7 chama F. D7 chama G. E7 chama Am.'],
    ['De onde vem a graça', 'Ele traz uma tecla preta de fora do tom. A7 tem dó♯, que quer subir para ré. E7 tem sol♯, que quer subir para lá.']
  ], 'C – ? – Am. O quinto de lá: lá, si, dó, ré, mi. É E7.'),
  'tensoes.emprestimo': aula('Um acorde do tom menor, no meio do maior, dá aquele aperto no peito.', [
    ['Fm em Dó maior', 'F é fá, lá, dó. Fm é fá, lá♭, dó. O lá desce para lá♭ e depois para o sol, do C.', nasTeclas([65, 68, 72], ['F', 'A♭', 'C'], 60, 76), { grupos: [[60, 64, 67], [60, 65, 69], [60, 65, 68], [60, 64, 67]], passo: 1.1 }],
    ['Final épico', 'A♭, B♭, C. Os dois primeiros vêm do Dó menor e sobem para casa.', linha('A♭ B♭ C'), { grupos: [[44, 60, 63, 68], [46, 62, 65, 70], [48, 64, 67, 72]], passo: 1.1 }],
    ['Em outro tom', 'É o IV que vira IVm. Em G: C e Cm. Em D: G e Gm. Em F: B♭ e B♭m.']
  ], 'I – IV – IVm – I em G: G, C, Cm, G.'),
  'tensoes.modos': aula('Só com as brancas dá para viajar pelo mundo. Basta mudar onde começa e termina.', [
    ['Sete começos', 'De Dó: jônio. De Ré: dórico. De Mi: frígio. De Fá: lídio. De Sol: mixolídio. De Lá: eólio. De Si: lócrio.'],
    ['A cor de cada um', 'Dórico: menor com a 6 maior, elegante. Frígio: tem a ♭2, espanhol. Lídio: tem a ♯4, flutua. Mixolídio: é maior com a 7ª menor, blues e baião.', undefined, notas([64, 65, 67, 69, 71, 72, 74, 76], 0.33)],
    ['Como ouvir', 'Segure a nota de partida na esquerda enquanto toca a escala. Sem ela, tudo volta a soar como Dó.']
  ], 'Segure o Mi grave e toque as brancas de mi a mi. Aquele som de guitarra espanhola é o fá logo depois do mi: a ♭2.'),
  'palco.blues': aula('Doze compassos, três acordes e um balanço. É a porta do rock, do jazz e do gospel.', [
    ['O mapa', 'Quatro de C7. Dois de F7, o 5 e o 6. Dois de C7. Um de G7, um de F7, dois de C7. São o I7, o IV7 e o V7.', linha('C7 C7 C7 C7 F7 F7 C7 C7 G7 F7 C7 C7', '1 2 3 4 5 6 7 8 9 10 11 12')],
    ['A esquerda', 'Toque dó com sol, duas vezes; dó com lá, duas vezes. Balance: longo, curto, longo, curto.', nasTeclas([48, 55, 57], ['C', 'G', 'A'], 48, 60), { grupos: [[48, 55], [48, 55], [48, 57], [48, 57]], passo: 0.4 }],
    ['A escala de blues', '1 ♭3 4 ♭5 5 ♭7. Em Dó: C, E♭, F, G♭, G, B♭.', nasTeclas([60, 63, 65, 66, 67, 70], ['C', 'E♭', 'F', 'G♭', 'G', 'B♭']), notas([60, 63, 65, 66, 67, 70, 72], 0.33)]
  ], 'Blues em G: I é G7, o IV é a quarta nota, C7, e o V, a quinta, D7.'),
  'palco.improviso': aula('Improvisar é falar com poucas palavras. Comece com cinco notas que não brigam com ninguém.', [
    ['Pentatônica maior', 'São os graus 1, 2, 3, 5 e 6. Em Dó: dó, ré, mi, sol, lá. Saem o fá e o si, que são os que dão atrito.', nasTeclas([60, 62, 64, 67, 69]), notas([60, 62, 64, 67, 69, 72], 0.33)],
    ['Conte uma frase', 'Toque dois compassos e respire dois. Repita a ideia mudando o final. O silêncio faz parte.'],
    ['Onde pousar', 'Termine em uma nota do acorde que está tocando. Sobre F, que é fá, lá, dó, pouse em uma dessas três.']
  ], 'Pentatônica de G. Escala: G A B C D E F♯. Tire a 4ª e a 7ª: G, A, B, D, E.'),
  'palco.banda': aula('Na banda, tocar bem é achar o espaço que está vazio.', [
    ['Três papéis', 'Cama: segura o som, por baixo de tudo. Brilho: poucas notas agudas. Ritmo: acordes curtos, marcados. Escolha um por vez.'],
    ['A cama que nunca erra', 'Segure a tônica e a quinta do tom. Em C, dó e sol. Em G, sol e ré. Em D, ré e lá. Em F, fá e dó. Combina com quase todos os acordes.', undefined, { grupos: [[48, 60, 67, 72], [45, 60, 67, 72], [41, 60, 67, 72], [43, 60, 67, 71]], passo: 1.2 }],
    ['Crescer', 'Comece só com a cama. Depois, poucas notas. Depois, acordes marcados. No fim, as duas mãos cheias.'],
    ['Embolou?', 'Tire os graves e toque menos. E o botão Transpose muda o tom sem mudar os dedos: volte-o a zero depois.']
  ], 'Tom de D, primeiro verso: segure ré e lá e não faça mais nada. No refrão, entre com os acordes.')
}
