// A aula de cada lição de baixo. São funções porque o texto e o braço seguem as cordas e a afinação da pessoa.
import { nomeDaCorda, soltas } from './ajusteBaixo'
import { aula, bate, linha, type Aula } from './aula'
import * as B from './bracoBaixo'
import * as M from './musica'

const nome = (l: M.Lugar) => M.porExtenso(B.nota(l))
const abertas = () => soltas().map((_, i) => ({ corda: i + 1, casa: 0 })).reverse()
/** Só vale dizer "cinco casas" se as cordas estiverem mesmo nessa distância. */
const emQuartas = () => { const s = soltas(); return s.every((m, i) => !i || s[i - 1] - m === 5) }

export const TEORIA_BAIXO: Record<string, () => Aula> = {
  'bxinicio.papel': () => aula('O baixo é o instrumento que quase ninguém nota, até ele parar. Aí a música fica oca. É o chão onde os outros pisam.', [
    ['A ponte da banda', 'A bateria faz o ritmo: as batidas no tempo. Guitarra e teclado fazem a harmonia: várias notas juntas, os acordes. O baixo liga os dois. Toca no ritmo da bateria e escolhe as notas dos acordes.'],
    ['Um som grave', 'As cordas são grossas e compridas. Vibram devagar, e por isso o som é grave. Ouça: cada nota é mais grave que a anterior.', undefined, { grupos: [[40], [33], [28]], passo: 0.7 }],
    ['As notas e as letras', 'São sete notas: dó, ré, mi, fá, sol, lá, si. No papel elas viram letras, a partir do Lá: A é Lá, B é Si, C é Dó, D é Ré, E é Mi, F é Fá, G é Sol.', linha('A B C D E F G', 'Lá Si Dó Ré Mi Fá Sol')],
    ['Letra na folha, nota no baixo', 'A folha diz C? O baixo toca Dó. Diz G? Toca Sol. Com isso você já acompanha uma música simples.']
  ], 'A folha traz: C, G, F, C. A bateria marca o tempo. Você toca Dó, Sol, Fá e Dó, cada nota na hora da troca. Isso já é uma linha de baixo.'),
  'bxinicio.cordas': () => { const s = soltas(), n = s.length; return aula('Antes de tocar, conheça as cordas do seu baixo. Esta aula segue o que você escolheu em "Meu baixo". Se o seu for outro, troque lá.', [
    ['Contar as cordas', 'A 1ª corda é a mais fina e aguda. Daí se conta até a mais grossa, que é a mais grave. No colo, a mais fina fica embaixo, perto do chão.'],
    ['As cordas do seu', `O seu tem ${n} cordas. Soltas, sem apertar nada, da 1ª à mais grossa: ${B.emOrdem()}.`, { ...B.figura(abertas()), ate: 5 } as never, B.som(abertas(), 0.7)],
    ['O de 4 cordas', 'É o mais comum. Da fina à grossa: Sol, Ré, Lá, Mi.'],
    ['O de 5 cordas', 'São as mesmas quatro e mais uma, bem grossa: Sol, Ré, Lá, Mi e Si. A corda a mais é grave.'],
    ['O de 6 cordas', 'Tem o Si grave e ganha ainda um Dó fino, agudo, antes do Sol: Dó, Sol, Ré, Lá, Mi e Si.']
  ], `Pedem a ${n}ª corda solta do seu baixo. É a mais grossa: ${nomeDaCorda(s[n - 1])}. Pedem a 1ª: é a mais fina, ${nomeDaCorda(s[0])}.`) },
  'bxinicio.afinar': () => { const s = soltas(), n = s.length, d = s[n - 2] - s[n - 1]; return aula('Baixo desafinado estraga a banda inteira, porque os outros se apoiam nele. Afinar leva um minuto.', [
    ['Apertar sobe, soltar desce', 'Tarraxa é a peça que você gira na ponta do braço. Som grave demais: aperte a tarraxa, e ele sobe. Som agudo demais: solte. Passou? Desça um pouco e volte subindo, que a corda segura melhor.'],
    ['Com o afinador', `Aperte "Meu baixo", no alto do curso, e ligue o afinador. Toque uma corda por vez. As suas, da 1ª à mais grossa, são ${B.emOrdem()}.`],
    ['Com a corda vizinha', `Aperte a ${n}ª corda na casa ${d}. Ela tem de soar igual à ${n - 1}ª solta. ${emQuartas() ? 'Entre todas as cordas do seu baixo é assim: casa 5.' : 'Na sua afinação, essa casa muda de uma corda para outra.'}`],
    ['Afinar mais baixo', 'Um tom são duas casas. Afinação 1 tom abaixo quer dizer que toda corda desce duas casas: Sol, Ré, Lá e Mi viram Fá, Dó, Sol e Ré. O desenho dos dedos continua igual, porque a distância entre as cordas não mudou. O nome da nota em cada casa é que muda.']
  ], 'Você toca a corda e o afinador diz que ela está grave demais. Aperte a tarraxa bem devagar, tocando de novo a cada giro, até a agulha parar no meio.') },
  'bxbraco.casas': () => { const c = B.grave(), s = soltas()[c - 1], l = [0, 1, 2, 3, 4, 5].map((casa) => ({ corda: c, casa })); return aula('Cada casa do braço é um degrau. Sabendo a nota da corda solta, você acha todas as outras contando.', [
    ['O semitom', 'Casa é o espaço entre dois ferrinhos, os trastes. Andar uma casa muda o som um semitom, a menor distância. Duas casas formam um tom.', ...B.passeio(l)],
    ['As vizinhas', 'Mi e Fá ficam em casas vizinhas. Si e Dó também. Todas as outras notas naturais ficam a duas casas uma da outra.'],
    ['Sustenido e bemol', 'A casa que sobra no meio tem dois nomes. Sustenido (♯) sobe uma casa: Fá♯ é uma casa depois do Fá. Bemol (♭) desce uma casa.'],
    ['Conte você', `A ${c}ª corda do seu baixo, solta, é ${nomeDaCorda(s)}. ${M.andar(c, 8, soltas())}`],
    ['A casa 12', 'Doze casas são doze semitons, a volta inteira. Na casa 12 a nota é a mesma da corda solta, de novo, só que mais agudo o som.']
  ], `Que nota está na casa 5 da ${c}ª corda? Comece na solta, ${nomeDaCorda(s)}, e suba cinco casas, uma por uma. Dá ${nome({ corda: c, casa: 5 })}.`) },
  'bxbraco.graves': () => { const c = B.grave(), nats = (k: number) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((casa) => ({ corda: k, casa })).filter((l) => B.nota(l).length === 1); return aula('Você não precisa decorar o braço todo. Duas cordas resolvem quase todas as músicas.', [
    ['Por que duas cordas', 'O baixo toca a tônica, a nota que dá nome ao acorde. Qualquer tônica cabe em duas cordas graves, até a casa 8.'],
    [`A ${c}ª corda`, `As notas naturais dela, casa por casa. Toque e diga o nome em voz alta.`, { ...B.figura(nats(c)), de: 0 } as never, B.som(nats(c), 0.5)],
    [`A ${c - 1}ª corda`, 'O mesmo, uma corda acima. Muitas notas aparecem nas duas: escolha a que está mais perto da mão.', { ...B.figura(nats(c - 1)), de: 0 } as never, B.som(nats(c - 1), 0.5)],
    ['As bolinhas ajudam', 'Quase todo braço tem marcas nas casas 3, 5, 7 e 9. Guarde a nota de cada marca e conte dali: é mais rápido do que partir da corda solta.']
  ], `Preciso de ${nome({ corda: c, casa: 5 })}. Na ${c}ª corda, está na casa 5, em cima de uma marca. Achei sem contar desde o começo.`) },
  'bxbraco.oitava': () => { const l = B.por(B.OITAVA, 3), d = l[1].casa - l[0].casa; return aula('Achou uma nota? Então você já achou outra igual, mais aguda, ali do lado. Esse atalho abre o braço inteiro.', [
    ['O que é oitava', 'É a mesma nota, com o mesmo nome, só que mais aguda. Ouça: as duas se misturam, como a voz de um adulto e a de uma criança cantando a mesma coisa.', ...B.passeio(l, undefined, 0.8)],
    ['O desenho', `Da tônica, suba duas cordas e ${d === 0 ? 'fique na mesma casa' : `ande ${Math.abs(d)} ${Math.abs(d) === 1 ? 'casa' : 'casas'} para ${d > 0 ? 'a frente' : 'trás'}`}. ${nome(l[0])} na ${B.onde(l[0])}, vira ${nome(l[1])} de novo na ${B.onde(l[1])}.`],
    ['Vale em qualquer casa', 'O desenho anda inteiro. Leve a mão duas casas para a frente e as duas notas mudam juntas.'],
    ['Na mesma corda', 'Também dá para achar a oitava sem trocar de corda: são 12 casas para a frente.']
  ], 'Você sabe onde está o Sol grave e quer um Sol mais agudo no refrão. Suba duas cordas, siga o desenho, e pronto: sim, é a mesma nota. Não há como errar o acorde.') },
  'bxmaos.direita': () => aula('A mão direita é a sua voz. Dois dedos bem treinados valem mais do que muita velocidade.', [
    ['Indicador, médio, indicador', 'Toque com a ponta do indicador e depois com a do médio, sempre trocando, como quem anda com os dedos. Assim um descansa enquanto o outro trabalha.'],
    ['Apoie', 'O dedo puxa a corda e para encostado na corda de cima. É o toque apoiado: o som sai cheio e essa corda já fica calada.'],
    ['O polegar', 'Deixe o polegar apoiado no captador ou em uma corda grave. Quando for tocar as cordas finas, desça o polegar junto: ele cala as graves.'],
    ['Abafar', 'Corda que ninguém toca também vibra e zumbe. Encostar um dedo nela, sem apertar, chama-se abafar. Vale para as duas mãos.'],
    ['Onde tocar', 'Perto da ponte, onde as cordas ficam presas no corpo, o som é seco e definido. Perto do braço, é redondo e macio. Verdadeiro também para guitarra.']
  ], 'Toque oito vezes a mesma corda: indicador, médio, indicador, médio… Se dois toques saírem com o mesmo dedo, recomece mais devagar.'),
  'bxmaos.esquerda': () => { const c = B.grave(); return aula('O baixo tem casas largas e cordas grossas. Com o jeito certo, pouca força basta.', [
    ['Logo atrás do traste', 'Traste é o ferrinho do braço. Aperte com a ponta do dedo bem perto dele, do lado de trás. Longe do traste, a corda trasteja: faz um zumbido de metal.'],
    ['O número dos dedos', 'Indicador é 1, médio é 2, anelar é 3, mínimo é 4. O polegar fica atrás do braço, reto, sem esmagar.'],
    ['Um dedo por casa', 'Escolha quatro casas seguidas e dê uma para cada dedo. A mão fica parada, e só os dedos descem.', ...B.passeio([5, 6, 7, 8].map((casa) => ({ corda: c, casa })), ['1', '2', '3', '4'])],
    ['Casas largas', 'Perto da ponta do braço, abrir quatro dedos cansa. Use 1, 2 e 4: o anelar ajuda o mínimo, e a mão cobre três casas.'],
    ['Dor é aviso', 'A ponta do dedo fica sensível no começo, e passa. Dor no punho ou no braço não é normal: parar e descansar é a regra.']
  ], 'Saiu um zumbido na casa 5. Antes de apertar mais, chegar o dedo mais perto do traste. Quase sempre resolve.') },
  'bxmaos.pulso': () => aula('O maior elogio para um baixista é "ele segura". Segurar é estar no tempo, nota após nota.', [
    ['O pé marca', 'Bata o pé de forma regular. Cada batida é um tempo. Um grupo de quatro tempos forma um compasso de 4/4, o mais comum.', bate('T·T·T·T·')],
    ['Semínima e colcheia', 'A nota que dura um tempo se chama semínima. A que dura meio tempo é a colcheia: cabem 2 em cada batida do pé.', bate('TTTTTTTT')],
    ['Um e dois e', 'Conte "um e dois e três e quatro e". O pé desce no número e sobe no "e", que é a metade do tempo.'],
    ['Primeiro o tempo', 'Uma nota só, tocada no tempo certo, segura a banda. Muitas notas fora do tempo derrubam. Por isso, estar no tempo vem antes de tudo.']
  ], 'Toque a corda solta em semínimas por um minuto. Depois dobre: colcheias, sem mudar a velocidade do pé. O pé é o mesmo; a mão é que toca o dobro.'),
  'bxtonica.tonica': () => { const c = B.grave(), onde = (n: string, k: number) => ({ corda: k, casa: M.mod12(M.classeDe(n) - soltas()[k - 1]) }); return aula('Aqui você já toca uma música inteira. A receita: leia a letra do acorde e toque essa nota.', [
    ['O que é a tônica', 'É a nota que dá nome ao acorde e soa como a casa dele. Acorde C, tônica Dó. Acorde G, tônica Sol.'],
    ['Ignore o que vem depois da letra', 'Am, A7, A7M: tudo isso tem tônica Lá. O "m" e os números falam das outras notas do acorde. Fique com a letra.'],
    ['Uma sequência famosa', 'C, G, Am, F vira Dó, Sol, Lá, Fá. Procure as quatro nas duas cordas graves, perto umas das outras.', ...B.passeio([onde('C', c - 1), onde('G', c), onde('A', c), onde('F', c)], undefined, 0.8)],
    ['Na hora da troca', 'Quando o acorde troca, a tônica entra firme, bem no tempo 1 do compasso. É você que avisa a banda que mudou.']
  ], 'A folha diz Dm. A letra é D, e D é Ré. Ache o Ré, espere o tempo 1 e toque. O "m" fica por conta da guitarra.') },
  'bxtonica.quinta': () => { const l = B.por(B.TONICA_QUINTA, 3), d = l[1].casa - l[0].casa; return aula('Só a tônica já funciona, mas cansa. A quinta é a segunda nota mais útil do baixo.', [
    ['Contar até cinco', 'Comece na tônica e conte cinco notas da escala. De Dó: dó, ré, mi, fá, sol. A quinta de Dó é Sol. De Ré é Lá. De Sol é Ré. De Lá é Mi. De Fá é Dó.'],
    ['No braço', `A quinta fica na corda seguinte, ${d === 0 ? 'na mesma casa' : `${Math.abs(d)} ${Math.abs(d) === 1 ? 'casa' : 'casas'} para ${d > 0 ? 'a frente' : 'trás'}`}. ${nome(l[0])} na ${B.onde(l[0])}; ${nome(l[1])} na ${B.onde(l[1])}.`, ...B.passeio([...l, ...l], ['1', '5', '1', '5'], 0.6)],
    ['Serve em todo acorde', 'O acorde maior e o menor têm a mesma quinta: ela é igual nos dois. Se você só leu a letra, pode usar a quinta sem medo.'],
    ['Quem vem primeiro', 'A tônica vem no tempo 1 e diz o acorde. A quinta responde, em geral no tempo 3.']
  ], 'Acorde C por um compasso: Dó no 1, Sol no 3. Acorde G: Sol no 1, Ré no 3. Já parece música, com duas notas.') },
  'bxtonica.bloco': () => { const l = B.por(B.BLOCO, 3), m = B.por(B.BLOCO, 5); return aula('Junte tônica, quinta e oitava e você tem um bloco que cabe na mão e serve em qualquer acorde.', [
    ['O desenho', `Tônica, quinta na corda seguinte, oitava na outra. Em ${nome(l[0])}: ${B.roteiro(l)}.`, ...B.passeio([...l, l[1]], ['1', '5', '8', '5'], 0.5)],
    ['Da mais grave à mais aguda', 'A tônica é a mais grave. A quinta fica a 7 semitons dela. A oitava, a 12: é a tônica de novo, mais aguda.'],
    ['Anda inteiro', `Um tom acima são duas casas para a frente. O bloco de ${nome(l[0])}, levado duas casas adiante, vira ${nome(m[0])}: ${B.roteiro(m)}.`],
    ['Distinguir de ouvido', 'A oitava parece a mesma nota. A quinta é outra nota, que soa apoiada na primeira.', undefined, { grupos: [[33], [40], [33], [45]], passo: 0.7 }]
  ], `Música com ${nome(l[0])} e ${nome(m[0])}. Toque o bloco no primeiro, leve a mão duas casas para a frente e toque o mesmo desenho. Nenhum dedo mudou de lugar na mão.`) },
  'bxescalas.maior': () => { const l = B.por(B.MAIOR, 3); return aula('A escala é o mapa das notas que combinam em um tom. A maior é a de som claro, e dela saem os acordes.', [
    ['A receita', 'Tom são duas casas, semitom é uma. A escala maior anda assim: tom, tom, semitom, tom, tom, tom, semitom. Em casas: 2, 2, 1, 2, 2, 2, 1.', linha('2 2 1 2 2 2 1', 'tom tom semitom tom tom tom semitom')],
    ['Sem sair do lugar', `Em vez de correr por uma corda, passe para a seguinte. ${nome(l[0])} maior: ${B.roteiro(l)}.`, ...B.passeio(l)],
    ['Os dedos', 'O dedo 2 fica na tônica. O 1 cuida da casa de trás, e o 4, da última da mão. A mão não anda.'],
    ['Quantas notas', 'São 7 notas diferentes. A oitava nota é a tônica outra vez.']
  ], 'Dó maior: a partir de C, ande 2, 2, 1, 2, 2, 2, 1. Sai C, D, E, F, G, A, B. Em Sol, a mesma conta dá G, A, B, C, D, E, F♯.') },
  'bxescalas.menor': () => { const l = B.por(B.MENOR, 5); return aula('A escala menor é a dos climas mais escuros. Muda pouco no braço e muito no ouvido.', [
    ['A receita', 'Em casas: 2, 1, 2, 2, 1, 2, 2. O primeiro semitom chega logo na segunda distância.', linha('2 1 2 2 1 2 2', 'tom semitom tom tom semitom tom tom')],
    ['No braço', `${nome(l[0])} menor: ${B.roteiro(l)}.`, ...B.passeio(l)],
    ['Os dedos', 'Agora é o dedo 1 que fica na tônica. O 3 e o 4 fazem o resto, e a mão não anda.'],
    ['A terceira nota', 'Primeira e segunda notas são iguais nas duas escalas. A terceira é que separa: na menor, vem uma casa antes. Ouça a maior e depois a menor.', undefined, { grupos: [...B.MAIOR, ...B.MENOR].map(([x]) => [36 + x]), passo: 0.3 }]
  ], 'Para decidir com que dedo começar: escala maior, dedo 2; escala menor, dedo 1. Depois é só um dedo por casa.') },
  'bxescalas.penta': () => { const l = B.por(B.PENTA, 5); return aula('Cinco notas que quase não erram. A maioria dos riffs de baixo de rock, funk e blues mora aqui.', [
    ['De onde vem', '"Penta" quer dizer cinco. É a escala menor sem a 2ª e a 6ª notas. Em Lá menor saem B e F, e ficam A, C, D, E e G.', linha('A C D E G', '1 ♭3 4 5 ♭7')],
    ['Duas por corda', `No baixo são duas notas em cada corda. ${nome(l[0])} menor: ${B.roteiro(l)}.`, ...B.passeio(l)],
    ['O que é um riff', 'É uma frase curta que se repete e gruda. Não basta tocar a escala em fila: escolha três notas, um ritmo curto que se repete, e um silêncio.', ...B.levada(l, [0, 0, 1, null, 0, null, 2, null])],
    ['A tônica segura', 'Comece na tônica e volte a ela. É ela que faz o riff soar resolvido.']
  ], 'Riff em quatro passos: tônica duas vezes, a segunda nota, um silêncio, e a tônica de novo. Repita três vezes. Na quarta, troque a última nota.') },
  'bxacordes.maior': () => { const l = B.por(B.ARPEJO_MAIOR, 3); return aula('A guitarra toca o acorde de uma vez. O baixo conta o mesmo acorde em pedaços, uma nota por vez.', [
    ['Arpejo', 'É o acorde com as notas em fila, em vez de juntas.', undefined, { grupos: [[48, 52, 55], [36], [40], [43], [48]], passo: 0.7 }],
    ['1ª, 3ª e 5ª', 'Na escala, pegue uma nota sim e outra não: a 1ª, a 3ª e a 5ª. Em Dó: C, E, G. Em Sol: G, B, D. Em Fá: F, A, C. Em Ré: D, F♯, A.'],
    ['No braço', `${nome(l[0])} maior, até a oitava: ${B.roteiro(l)}.`, ...B.passeio(l, ['1', '3', '5', '8'])],
    ['Para que serve', 'Com as três notas do acorde você faz linhas que combinam sempre, porque são as mesmas que a guitarra está tocando.']
  ], 'Acorde F. Escala de Fá: F, G, A, B♭, C… Pegue a 1ª, a 3ª e a 5ª: F, A, C. Toque as três em fila e volte ao F.') },
  'bxacordes.menor': () => { const l = B.por(B.ARPEJO_MENOR, 5); return aula('Uma única nota decide se o acorde é claro ou escuro. No baixo, você escolhe quando mostrar essa nota.', [
    ['A terça', 'A 3ª nota do acorde se chama terça. No menor ela vem uma casa antes: terça menor. A tônica, a quinta e a oitava não mudam.'],
    ['No braço', `${nome(l[0])} menor, até a oitava: ${B.roteiro(l)}.`, ...B.passeio(l, ['1', '♭3', '5', '8'])],
    ['Ouça os dois', 'Primeiro o maior, depois o menor. Repare só na segunda nota.', undefined, { grupos: [...B.ARPEJO_MAIOR, ...B.ARPEJO_MENOR].map(([x]) => [36 + x]), passo: 0.42 }],
    ['Alguns menores', 'Am é A, C, E. Dm é D, F, A. Em é E, G, B.'],
    ['Na dúvida', 'Não sabe se é maior ou menor? Fique na tônica e na quinta, que são iguais nos dois.']
  ], 'A folha diz Am. Tônica A, terça menor C, quinta E. Se você tocasse C♯, a terça maior, brigaria com a guitarra.') },
  'bxacordes.ligar': () => { const b = B.por([[0, 0], [2, 0], [3, 0], [4, 0], [5, 0]], 3); return aula('Um baixista bom não pula de um acorde para outro: ele chega. É uma nota só, na hora certa.', [
    ['A nota de passagem', 'Na última batida antes da troca, toque uma nota vizinha da próxima tônica. O ouvido sente que algo vem aí, e ela puxa para o próximo acorde.'],
    ['Por semitom', 'O jeito mais forte é chegar a uma casa de distância. Para Fá, use Mi. Para Dó, use Si. Também dá para chegar por cima.', undefined, { grupos: [[36], [36], [36], [40], [41]], passo: 0.5 }],
    ['Pode ser de fora', 'Ela não precisa ser do acorde nem do tom. É curta e se resolve logo na tônica seguinte.'],
    ['No braço', `Aqui você sobe para ${nome(b[4])}, passando pelas vizinhas.`, ...B.passeio(b, undefined, 0.45)]
  ], 'Quatro batidas em Dó, depois Fá. Toque Dó, Dó, Dó, Mi… e Fá na primeira batida do compasso seguinte.') },
  'bxlevadas.rock': () => { const l = B.por(B.OITAVA, 3); return aula('No rock e no pop, o baixo é constância. Parece simples, e é justamente por isso que exige cuidado.', [
    ['Colcheias iguais', 'Oito notas por compasso, todas do mesmo tamanho e com a mesma força. Se uma sai fraca ou curta, o balanço falha.', ...B.levada(l, [0, 0, 0, 0, 0, 0, 0, 0], 0.32)],
    ['Colado no bumbo', 'Bumbo é o tambor grave que o baterista toca com o pé. Baixo e bumbo soando juntos viram um som só. Escute o bumbo e toque com ele.', bate('T···TT··')],
    ['Espaço', 'Nem sempre é preciso preencher tudo. No verso, deixe silêncios; no refrão, volte às colcheias.', bate('T··TT···')],
    ['Crescer sem errar', 'Quer abrir o refrão? Suba para a oitava. A nota é a mesma, então serve no acorde.', ...B.levada(l, [0, 0, 1, 0, 0, 0, 1, 0], 0.32)]
  ], 'Verso: tônica no 1 e no 3, junto com o bumbo. Refrão: colcheias na tônica, com a oitava no fim de cada compasso. Mesmo acorde, outra energia.') },
  'bxlevadas.brasil': () => { const l = B.por(B.TONICA_QUINTA, 3); return aula('Aqui o que manda é o balanço. As notas são duas, tônica e quinta; a graça está em onde elas caem.', [
    ['Samba', 'O compasso tem dois tempos, e o segundo é o mais forte. O baixo imita o surdo, o tambor grande: leve no primeiro, firme no segundo.', ...B.levada(l, [0, null, null, 0, 1, null, null, 1], 0.24)],
    ['Baião', 'Conte três, três, dois: longa, longa, curta. O zabumba faz o mesmo desenho.', ...B.levada(l, [0, null, null, 0, null, null, 1, null], 0.24)],
    ['Reggae', 'Poucas notas e muito silêncio. Às vezes o tempo 1 fica vazio, e é isso que faz o corpo balançar.', ...B.levada(l, [null, null, 0, null, 0, null, 1, null], 0.36)],
    ['Tônica e quinta', 'Nos três, essas duas notas bastam: uma pergunta, a outra responde. Só depois acrescente mais.']
  ], 'Baião em Sol: Sol longo, Sol longo, Ré curto. Fale "lon-ga, lon-ga, cur" enquanto toca. Quando a fala sair sozinha, a mão acompanha.') },
  'bxlevadas.caminha': () => { const l = B.por([[0, 0], [4, 1], [7, 1], [6, 1], [5, 1]], 3); return aula('No jazz e no blues, o baixo anda sem parar, uma nota por tempo, como passos. Em inglês chama-se walking bass.', [
    ['Quatro passos', 'Em um compasso de quatro tempos são 4 notas, todas iguais em duração.', bate('T·T·T·T·')],
    ['O que pôr em cada um', 'Tempo 1: a tônica, para dizer o acorde. Tempos 2 e 3: notas do acorde, como terça e quinta. Tempo 4: uma nota vizinha da próxima tônica.'],
    ['Um caminho', `De ${nome(l[0])} até ${nome(l[4])}: ${l.map(nome).join(', ')}.`, ...B.passeio(l, undefined, 0.5)],
    ['Soa como conversa', 'Não há um caminho certo. Se a primeira diz o acorde e a última prepara o próximo, as do meio podem mudar a cada volta.']
  ], 'De Dó para Fá: Dó no 1, Mi no 2, Sol no 3 e Sol bemol no 4. O Fá chega no tempo 1 seguinte, a uma casa de distância.') },
  'bxmais.cinco': () => aula('O baixo de 5 cordas parece outro instrumento, mas é o de 4 com uma corda grave a mais. Tudo o que você sabe continua valendo.', [
    ['A corda Si', 'Da fina à grossa: Sol, Ré, Lá, Mi e Si. O Si é a 5ª corda. Antes do Mi, ela dá Si, Dó, Dó♯, Ré e Ré♯, da solta à casa 4. Na casa 5 aparece o Mi, igual à corda Mi solta.', { tipo: 'braco', soltas: [43, 38, 33, 28, 23], de: 0, ate: 5, marcas: [['B', 0], ['C', 1], ['D', 3], ['E', 5]].map(([texto, casa]) => ({ corda: 5, casa: casa as number, texto: texto as string })) }, { grupos: [[23], [24], [26], [28]], passo: 0.7 }],
    ['Os desenhos são iguais', 'Entre o Si e o Mi há cinco casas, como entre as outras cordas. A escala e o bloco começam na corda Si do mesmo jeito.'],
    ['Abafar', 'É a corda que mais vibra sozinha. Deixe o polegar apoiado nela quando não for usada.'],
    ['Com 4 cordas', 'Dá para ter esse grave em um baixo de 4: afina-se em Ré, Lá, Mi e Si, com cordas mais grossas. Perde-se a corda Sol.']
  ], 'A música está em Ré e pede um Ré bem grave. No baixo de 4 ele não existe na afinação padrão. No de 5, é a corda Si na casa 3. Sim, igual ao que você faria nas outras.'),
  'bxmais.seis': () => aula('Com 6 cordas, o baixo ganha também um lado agudo. É muito usado por quem faz solos e acordes.', [
    ['A corda Dó', 'Ela é a mais fina e vira a 1ª. A ordem fica: Dó, Sol, Ré, Lá, Mi e Si.', { tipo: 'braco', soltas: [48, 43, 38, 33, 28, 23], de: 0, ate: 5, marcas: ['C', 'G', 'D', 'A', 'E', 'B'].map((texto, i) => ({ corda: i + 1, casa: 0, texto })) }, { grupos: [[48], [43], [38], [33], [28], [23]], passo: 0.6 }],
    ['Os números mudam', 'Como entrou uma corda antes, todas andam um número. O Mi, que era a 4ª, vira a 5ª corda. O Si é a 6ª.'],
    ['Não é uma guitarra', 'No baixo, todas as cordas têm a mesma distância: cinco casas. Na guitarra há um degrau diferente entre Sol e Si. Por isso, no baixo, um desenho serve em qualquer corda.'],
    ['Para que usar', 'Solos e acordes ficam na mão, sem correr para o fim do braço. Para acompanhar, as graves continuam mandando.']
  ], 'Quero o Mi agudo. Na corda Dó: solta Dó, casa 2 Ré, casa 4 Mi. No baixo de 4, ele estaria na corda Sol, lá na casa 9.'),
  'bxmais.abaixo': () => aula('Muita banda afina mais baixo, para o som ficar mais pesado ou para ajudar a voz de quem canta. Você só precisa de uma conta.', [
    ['Se todos descem juntos', 'Use os mesmos desenhos de sempre. Tudo soa mais grave, para todo mundo, e ninguém precisa pensar.'],
    ['Se só você desceu', 'Seu baixo está 1 tom abaixo e a banda, no normal? Toque duas casas à frente. Meio tom abaixo? Uma casa, só 1.'],
    ['Um exemplo no braço', 'Na afinação padrão, Sol fica na casa 3 da corda Mi. Com tudo 1 tom abaixo, essa corda soa Ré, e o Sol passa para a casa 5: 3 mais 2.', linha('3 +2 5', 'antes desceu agora')],
    ['Só a corda mais grossa', 'Alguns descem apenas a mais grave. Aí os desenhos que usam essa corda mudam, porque a distância até a vizinha passou de cinco para sete casas. O resto fica igual.']
  ], 'Pediram Dó, e o seu baixo está 1 tom abaixo. No padrão, Dó é a casa 8 da corda Mi. Some duas: casa 10. Confira de ouvido com a guitarra.')
}
