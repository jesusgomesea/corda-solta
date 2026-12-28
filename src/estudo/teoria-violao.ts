// Teoria do curso de violão e guitarra, a partir do roteiro das apostilas do Jesus, com texto próprio.
import { aula, bate, blocos, forma, linha, noBraco, notas, passeio, riff, type Aula } from './aula'

export const TEORIA_VIOLAO: Record<string, Aula> = {
  'sons.propriedades': aula('Antes de tocar, vale saber o que você está ouvindo. Todo som, de uma buzina a um violão, pode ser descrito por quatro coisas.', [
    ['Altura: grave ou agudo', 'Não é volume. Um trovão é grave; um apito é agudo. Quanto mais rápido algo vibra, mais agudo é o som. No violão, as cordas grossas são graves e as finas, agudas.', undefined, notas([40, 64], 0.9)],
    ['Duração e intensidade', 'Duração é por quanto tempo o som fica: longo ou curto. Intensidade é a força dele: forte ou fraco. Tocar com mais força deixa o som mais forte, mas não mais agudo.'],
    ['Timbre: a cor do som', 'É o que faz você reconhecer a voz da sua mãe no telefone. No violão, tocar perto da ponte, a peça onde as cordas ficam presas no corpo, dá um som brilhante. Perto do braço, aveludado. A nota é a mesma; muda o timbre.'],
    ['Melodia, harmonia e ritmo', 'Melodia são notas uma depois da outra: o que você assobia. Harmonia são várias notas juntas: os acordes. Ritmo é a organização no tempo: a batida que faz o pé mexer.', undefined, { grupos: [[60], [62], [64], [67], [48, 55, 60, 64]], passo: 0.5 }]
  ], 'Pense em "Parabéns pra você". O que você canta é a melodia. O que o violão faz por baixo é a harmonia. As palmas são o ritmo.'),
  'sons.cifras': aula('Músico escreve as notas com letras, porque é mais rápido. Aprenda este código e você lê qualquer cifra.', [
    ['Só sete nomes', 'As notas são dó, ré, mi, fá, sol, lá e si. Depois do si, começa tudo de novo no dó, só que mais agudo. É como os dias da semana.', undefined, notas([60, 62, 64, 65, 67, 69, 71, 72], 0.35)],
    ['As letras começam no Lá', 'A primeira letra, A, é o Lá. Dali em diante é só seguir: B é Si, C é Dó, D é Ré, E é Mi, F é Fá, G é Sol.', linha('A B C D E F G', 'Lá Si Dó Ré Mi Fá Sol')],
    ['Truques para guardar', 'A de Lá. F de Fá. D é Ré, e as duas se parecem no som: "dê" e "ré". G lembra "gol", que rima com Sol. C é Dó: a letra parece uma ferradura aberta, e o Dó abre a escala.']
  ], 'Na cifra está escrito "G D C". Lê-se Sol, Ré, Dó. Que nota vem depois de Ré? Siga a fila: dó, ré, mi. É o Mi, ou E.'),
  'sons.cordas': aula('Cada corda solta, sem apertar nada, já é uma nota. Saber o nome delas é o seu mapa.', [
    ['Conte da mais fina para a mais grossa', 'A 1ª corda é a mais fina e fica embaixo, perto do chão. A 6ª é a mais grossa e fica em cima, perto do seu rosto. Parece ao contrário, mas é assim em todo livro.'],
    ['Os nomes, da 6ª para a 1ª', 'Mi, Lá, Ré, Sol, Si, Mi. Em letras: E, A, D, G, B, E. A primeira e a última têm o mesmo nome: são dois Mis, um grave e um agudo.', noBraco('6-0 5-0 4-0 3-0 2-0 1-0', 3), notas([40, 45, 50, 55, 59, 64])],
    ['Uma frase para lembrar', 'Invente uma com as iniciais M, L, R, S, S, M. Por exemplo: "Minha Lua Reflete Sol Sem Medo".']
  ], 'Que nota é a 4ª corda solta? Conte da 6ª: 6 é Mi, 5 é Lá, 4 é Ré. Resposta: Ré, ou D.'),
  'sons.afinar': aula('Violão desafinado faz o acorde certo parecer errado. Afinar é o primeiro gesto de todo dia.', [
    ['O que é afinar', 'É girar a tarraxa, a peça na ponta do braço, até a corda soar na nota certa. Apertar deixa a corda mais esticada e aguda. Soltar deixa mais grave.'],
    ['Sempre subindo', 'Chegue à nota por baixo, apertando. Se passar, solte um pouco além e suba de novo. A corda que chega subindo segura melhor a afinação.'],
    ['De ouvido, com a casa 5', 'Casa é o espaço entre dois ferrinhos do braço. Aperte a 6ª corda na casa 5: ela soa igual à 5ª solta. A mesma regra serve para as outras, menos uma: da 3ª para a 2ª, use a casa 4.', noBraco('6-5 5-0', 6), notas([45, 45], 0.9)],
    ['Como ouvir se está igual', 'Toque as duas. Se parecerem uma só, está afinado. Se uma "puxa" para cima ou para baixo, ou o som treme, estão diferentes: ainda falta.', undefined, { grupos: [[50, 50.3], [50, 50]], passo: 1.6 }]
  ], 'Para afinar a 4ª corda pela 5ª: aperte a 5ª na casa 5, toque, e gire a tarraxa da 4ª até as duas soarem iguais.'),
  'ritmo.figuras': aula('As figuras dizem quanto tempo cada nota dura. São como moedas: cada uma vale metade da anterior.', [
    ['O que é um tempo', 'Bata o pé de forma regular, como quem anda. Cada batida é um tempo. É essa a régua que mede as notas.', bate('T·T·T·T·')],
    ['As cinco figuras', 'Semibreve dura 4 tempos. Mínima, 2. Semínima, 1. Colcheia, meio tempo: cabem duas em cada batida do pé. Semicolcheia, um quarto: cabem quatro.', linha('4 2 1 ½ ¼', 'semibreve mínima semínima colcheia semicolcheia')],
    ['Fazer a conta', 'Descubra quantas cabem em um tempo e multiplique. Duas colcheias por tempo, em quatro tempos, dão oito.'],
    ['O ponto', 'Um ponto ao lado da figura soma metade do valor dela. A mínima vale 2; com ponto, 2 mais 1, dá 3. Chama-se ponto de aumento.']
  ], 'Quantas semicolcheias cabem em uma mínima? A mínima tem 2 tempos. Cada tempo leva 4 semicolcheias. Então 2 × 4 = 8.'),
  'ritmo.compasso': aula('Compasso é o jeito de agrupar as batidas. É ele que faz a valsa girar e o rock andar reto.', [
    ['Uma caixa de tempo', 'Conte UM, dois, três, quatro, UM, dois… O primeiro sai mais forte sozinho: é o tempo forte. Cada volta dessa contagem é um compasso. Pense em uma caixa: as notas entram nela até encher, e aí começa outra igual.'],
    ['Ler 4/4 e 3/4', 'O número de cima diz quantos tempos há no compasso. O de baixo diz que figura vale um tempo: 4 é a semínima, 8 é a colcheia. No 3/4, o 3 quer dizer três tempos.'],
    ['Teste você', 'Escolha o compasso e encha a caixa com as figuras. Se uma não couber, é porque dura mais do que o espaço que sobrou. Quando fechar, ouça. O clique mais agudo é o tempo forte.', undefined, undefined, 'compasso'],
    ['Onde cada um aparece', '4/4 é o do pop e do rock: estável. 3/4 é a valsa: gira. 2/4 é a marcha, o samba e o baião. 6/8 é a balada que embala.'],
    ['O 6/8 por dentro', 'São seis colcheias em dois grupos de três: UM dois três, QUATRO cinco seis. O corpo sente só dois balanços, no 1 e no 4.', bate('T··T··', '1 2 3 4 5 6')]
  ], 'Está escrito 3/4. Conte UM, dois, três, UM, dois, três, batendo as três. Você está em uma valsa.'),
  'ritmo.colcheias': aula('Entre uma batida do pé e outra existe um meio do caminho. É lá que mora o balanço.', [
    ['O "e"', 'Conte "um e dois e três e quatro e". O pé desce nos números e sobe no "e". Isso divide cada tempo em dois.', bate('TTTTTTTT')],
    ['Ler o desenho', 'Seta para baixo é tocar descendo. Seta para cima, subindo. O ponto quer dizer que a mão passa sem tocar. Bata só onde há seta ou bolinha.', bate('D·DU·UDU')],
    ['Contratempo', 'É tocar só no "e", com silêncio no número. É a marca do reggae.', bate('·U·U·U·U')],
    ['Síncope e tercina', 'Síncope é começar no "e" e segurar por cima do tempo seguinte. Tercina são três notas iguais no espaço de duas: diga "tri-o-la" em uma batida.']
  ], 'No exercício, primeiro aperte Ouvir. Depois Começar: ele conta um compasso, e então é a sua vez. Bata junto com o que está marcado.'),
  'braco.semitom': aula('A distância entre as notas é a base de tudo o que vem depois: escalas, acordes e solos.', [
    ['Casa por casa', 'Cada casa do braço muda o som um pouquinho. Esse pouquinho é o semitom, a menor distância. Uma casa, um semitom.', undefined, notas([60, 61, 62, 63], 0.45)],
    ['Dois semitons fazem um tom', 'De Dó para Ré são duas casas: um tom. A maior parte das notas vizinhas está a um tom.'],
    ['As duas exceções', 'Mi e Fá são vizinhas de casa: só um semitom. Si e Dó também. Não há nada entre elas. Decore só essas duas; todas as outras estão a duas casas.', noBraco('6-0 6-1 5-2 5-3')]
  ], 'De Lá para Si, quantas casas? Não é Mi–Fá nem Si–Dó, então são duas. De Si para Dó? É a exceção: uma casa.'),
  'braco.acidentes': aula('Se há duas casas entre Dó e Ré, que nota fica no meio? É para isso que existem o sustenido e o bemol.', [
    ['♯ sobe, ♭ desce', 'O sustenido (♯) sobe uma casa. O bemol (♭) desce uma casa. Dó sustenido, C♯, é a casa logo depois do Dó.', noBraco('2-1 2-2 2-3')],
    ['Dois nomes para a mesma casa', 'Subindo do Dó, a casa do meio é C♯. Descendo do Ré, a mesma casa é D♭. Som igual, nome diferente. Isso se chama enarmonia.', linha('C♯ D♯ F♯ G♯ A♯', 'D♭ E♭ G♭ A♭ B♭')],
    ['São doze no total', 'Sete naturais mais cinco do meio: 12 notas. Entre Mi e Fá e entre Si e Dó não há nota do meio, porque já são vizinhas.'],
    ['O bequadro', 'O sinal ♮ anula: a nota volta ao natural.']
  ], 'Uma casa acima de Sol é G♯. Uma casa abaixo de Lá é A♭. Olhe no braço: é a mesma casa.'),
  'braco.corda6': aula('Muitos acordes e solos partem da corda mais grossa. Com a regra das casas você não precisa decorar: dá para calcular.', [
    ['Ande a partir do Mi', 'A corda solta é Mi. Fá é vizinho: casa 1. Sol está a duas casas: casa 3. Lá, mais duas: casa 5. Si, casa 7. Dó é vizinho do Si: casa 8. Ré, 10. E na 12 volta o Mi.', noBraco('6-0 6-1 6-3 6-5 6-7 6-8 6-10 6-12', 12)],
    ['As placas do braço', 'O instrumento tem bolinhas nas casas 3, 5, 7, 9 e 12. Use como placas: 3 é Sol, 5 é Lá, 7 é Si.'],
    ['A casa 12', 'É a corda solta de novo, uma oitava acima: a mesma nota, mais aguda.']
  ], 'Achar o Ré na 6ª corda: do Mi conte Fá (1), Sol (3), Lá (5), Si (7), Dó (8), Ré (10). Casa 10.'),
  'braco.corda5': aula('A 5ª corda guarda a outra metade dos baixos. O jeito de achar é o mesmo; muda só o ponto de partida.', [
    ['Ande a partir do Lá', 'Solta é Lá. Si está a duas casas: casa 2. Dó é vizinho do Si: casa 3. Ré, 5. Mi, 7. Fá é vizinho do Mi: 8. Sol, 10. E Lá outra vez na 12.', noBraco('5-0 5-2 5-3 5-5 5-7 5-8 5-10 5-12', 12)],
    ['Âncoras', 'Guarde três: casa 3 é Dó, casa 5 é Ré, casa 7 é Mi. As outras ficam coladas nelas.']
  ], 'Que nota está na 5ª corda, casa 8? Você sabe que a 7 é Mi. A vizinha do Mi é o Fá. Então é Fá.'),
  'braco.oitavas': aula('Se você sabe a 5ª e a 6ª cordas, um desenho simples mostra a mesma nota no resto do braço.', [
    ['O que é uma oitava', 'É a mesma nota, mais aguda ou mais grave: um homem e uma criança cantando juntos. São 12 semitons.', undefined, { grupos: [[43], [55], [43, 55]], passo: 0.8 }],
    ['O desenho', 'Da 6ª corda, pule uma corda e ande duas casas: você está na 4ª, com a mesma nota. Da 5ª para a 3ª, a mesma coisa: duas cordas, duas casas à frente.', noBraco('6-3 4-5 5-3 3-5', 7)],
    ['Quando vira três casas', 'Da 4ª para a 2ª e da 3ª para a 1ª são três casas. É porque a 2ª corda é afinada um pouquinho diferente das outras.', noBraco('4-5 2-8', 9)]
  ], 'Sol na 6ª corda, casa 3. A oitava está na 4ª corda: 3 + 2 = casa 5.'),
  'braco.todo': aula('Agora junte tudo. Ninguém decora 78 casas: a gente usa atalhos.', [
    ['Calcule em qualquer corda', 'Comece pela corda solta e ande com a regra: Mi–Fá e Si–Dó, uma casa; o resto, duas. Na 4ª corda: Ré solta, Mi 2, Fá 3, Sol 5, Lá 7, Si 9, Dó 10.', noBraco('4-0 4-2 4-3 4-5 4-7 4-9 4-10 4-12', 12)],
    ['As cordas finas', 'Na 3ª: Sol solta, Lá 2, Si 4, Dó 5, Ré 7. Na 2ª: Si solta, Dó 1, Ré 3, Mi 5, Fá 6. A 1ª é igual à 6ª, porque as duas são Mi.', noBraco('3-0 3-2 3-4 3-5 2-0 2-1 2-3 2-5', 7)],
    ['Na 12, tudo repete', 'Qualquer corda na casa 12 tem o nome dela solta. A 2ª na casa 12 é Si.']
  ], 'Que nota é a 2ª corda, casa 5? Si solta, Dó na 1, Ré na 3, Mi na 5. É Mi.'),
  'leitura.tab': aula('A tablatura mostra onde pôr o dedo. Dá para tocar um riff sem saber ler partitura.', [
    ['Seis linhas, seis cordas', 'Imagine o violão deitado no seu colo, visto de cima. A linha de cima é a 1ª corda, a mais fina. A de baixo é a 6ª, a mais grossa.'],
    ['Os números', 'O número diz a casa. 3 na linha de baixo: aperte a casa 3 da 6ª corda. O 0 é corda solta, sem apertar. Leia da esquerda para a direita. Números um em cima do outro soam juntos.'],
    ['Letras no caminho', 'H, hammer-on: martele o dedo na casa seguinte, sem tocar de novo com a outra mão. P, pull-off: tire o dedo puxando a corda. "sl." é slide: deslize. "x" é nota abafada, um som seco.']
  ], 'Há um 1 na linha da 2ª corda. A 2ª solta é Si; uma casa acima é Dó. Você toca um Dó.'),
  'leitura.diagrama': aula('O diagrama é a foto do acorde. Em dez segundos você sabe onde vai cada dedo.', [
    ['O braço em pé', 'Imagine o violão em pé, de frente para você. As linhas que descem são as cordas: a 6ª, grossa, à esquerda, e a 1ª à direita. As linhas deitadas separam as casas; a primeira de cima é a casa 1.', forma('Em')],
    ['Os sinais', 'Bolinha cheia: aperte ali. ○ em cima da corda: toque solta. × em cima: não toque essa corda.'],
    ['Pestana', 'Uma barra ligando várias cordas é um dedo só apertando todas. Chama-se pestana.'],
    ['Os três primeiros', 'Em: casa 2 na 5ª e na 4ª corda; o resto solto. E: o mesmo, mais a casa 1 na 3ª corda. Am: não toque a 6ª; casa 2 na 4ª e na 3ª, casa 1 na 2ª.', forma('Am'), blocos('Em E Am', 1.1)]
  ], 'Para marcar E: toque a casa 2 da 5ª corda, a casa 2 da 4ª e a casa 1 da 3ª. As outras ficam com ○. Seis números: 0 2 2 1 0 0.'),
  'leitura.pauta': aula('A pauta é a escrita que serve para qualquer instrumento. Comece com calma: são só nove lugares.', [
    ['Linhas e espaços', 'São cinco linhas, contadas de baixo para cima. As notas ficam em cima das linhas ou entre elas, nos espaços. Quanto mais alto, mais aguda.'],
    ['A clave dá o ponto de partida', 'O desenho no começo, a clave de Sol, enrola na 2ª linha e avisa: aqui é o Sol. Dali, suba: o espaço seguinte é Lá, a linha seguinte é Si.', { tipo: 'pauta', passo: 2 }],
    ['As cinco linhas', 'De baixo para cima: mi, sol, si, ré, fá. Repare que pula uma nota de cada vez.'],
    ['Os quatro espaços', 'De baixo para cima: fá, lá, dó, mi.', { tipo: 'pauta', passo: 1 }]
  ], 'Uma nota está na 3ª linha. Linhas: mi (1ª), sol (2ª), si (3ª). É o Si, ou B.'),
  'acordes.maos': aula('Um minuto de postura poupa meses de dor e de som abafado.', [
    ['Sentado', 'Coluna reta, ombros soltos, o violão encostado no corpo. O braço dele aponta um pouco para cima.'],
    ['Mão esquerda', 'O polegar fica atrás do braço. Aperte com a ponta do dedo, bem perto do ferrinho, que se chama traste, mas sem subir nele. Longe do traste a corda trasteja: faz "bzzz". Unha comprida atrapalha.'],
    ['Mão direita', 'A batida vem do punho, solto, como quem sacode água da mão. No dedilhado cada dedo tem uma letra: p é o polegar, i o indicador, m o médio e a o anelar.'],
    ['Dor', 'Ponta do dedo sensível é normal nas primeiras semanas. Dor no punho ou formigamento não é: pare, descanse e reveja a postura. Se continuar, procure um profissional de saúde.']
  ], 'A nota saiu abafada? Leve o dedo para mais perto do traste e deixe-o mais em pé. Quase sempre resolve sem apertar mais.'),
  'acordes.em': aula('Três acordes parecidos para começar. Com Em e Am você já acompanha uma música inteira.', [
    ['O que é um acorde', 'São três ou mais notas diferentes ao mesmo tempo. O "m" minúsculo quer dizer menor: um som mais triste. Sem o "m", é maior: mais alegre.', undefined, blocos('Em E', 1.4)],
    ['Em e E', 'Em: dedos na casa 2 da 5ª e da 4ª. Toque as seis cordas. Para virar E, some um dedo na casa 1 da 3ª corda. Tirou esse dedo, voltou a ser Em.', forma('E')],
    ['Am', 'É o desenho do E, com os três dedos uma corda para baixo. Comece a tocar da 5ª corda.', forma('Am')],
    ['Teste do minuto', 'Troque de um acorde para outro por 60 segundos e conte as trocas limpas. 30 já é ótimo.']
  ], 'Para achar o erro: toque uma corda de cada vez, devagar. A que não soar tem um dedo encostado. Ajuste só ela.'),
  'acordes.ad': aula('Aqui aparece uma novidade: há cordas que não devem soar.', [
    ['A', 'Três dedos em fila na casa 2, nas cordas 4, 3 e 2. Toque a partir da 5ª corda, que é o próprio Lá.', forma('A')],
    ['D', 'Casa 2 na 3ª corda, casa 3 na 2ª e casa 2 na 1ª: um triângulo. Toque só as quatro cordas finas, a partir da 4ª, que é o Ré.', forma('D'), blocos('A D', 1.2)],
    ['Dm', 'Parecido com D, mas a 1ª corda desce para a casa 1. O som fica triste: é menor.', forma('Dm')]
  ], 'Por que não tocar a 6ª corda em D? Ela é um Mi grave, que não faz parte do acorde e embola o som.'),
  'acordes.gc': aula('Com G, C e D você toca centenas de músicas. São os que mais pedem paciência.', [
    ['G', 'Casa 3 na 6ª corda, casa 2 na 5ª e casa 3 na 1ª. Usa as seis cordas.', forma('G')],
    ['C', 'Uma escadinha: casa 3 na 5ª corda, casa 2 na 4ª, casa 1 na 2ª. Comece da 5ª corda, que é o Dó.', forma('C'), blocos('G C D G', 1)],
    ['De C para Am sem sofrer', 'Os dois têm o dedo 1 na casa 1 da 2ª corda e o dedo 2 na casa 2 da 4ª. Esses não saem do lugar. Só o dedo 3 se move.']
  ], 'Errando o C? Monte de cima para baixo: primeiro o dedo 3 na 5ª corda, depois o 2, depois o 1. Com o tempo, os três caem juntos.'),
  'acordes.setima': aula('Um dedo a mais, ou a menos, e o acorde muda de humor.', [
    ['O que é o 7', 'É uma quarta nota somada ao acorde. E7, A7, D7, G7 e B7 soam inquietos: parecem pedir outro acorde depois.', forma('E7'), blocos('E7 A', 1.3)],
    ['Dois tipos de sétima', 'C7 tem a sétima menor, mais tensa. C7M, com M maiúsculo, tem a sétima maior, mais macia. Uma letrinha muda tudo.', forma('C7M'), blocos('C7 C7M', 1.4)],
    ['Os desenhos', 'E7 é E sem o dedo da 4ª corda. A7 é A sem o dedo do meio, o da 3ª corda. Am7 é Am sem o dedo da 3ª corda.', forma('A7')]
  ], 'Toque E7 e pare. Sentiu que faltou algo? Agora toque A. Pronto, resolveu.'),
  'acordes.troca': aula('Trocar de acorde não é questão de força: é de mover menos.', [
    ['Dedo pivô', 'É o dedo que fica parado, porque os dois acordes usam o mesmo lugar. De C para Am, os dedos 1 e 2 são pivôs.'],
    ['Dedo-guia', 'É o que desliza na mesma corda, sem soltar. De D para E, o dedo 1 anda da casa 2 para a casa 1 da 3ª corda.'],
    ['Forma no ar', 'Monte o desenho antes de encostar e pouse todos os dedos juntos. Mantenha os dedos perto das cordas: quanto menor a distância, mais rápida a troca.'],
    ['Estude só o que trava', 'Se dois segundos da música travam, repita esses dois segundos, devagar. A meta para músicas lentas é 30 trocas limpas em um minuto.']
  ], 'De E para Am: é o mesmo desenho, uma corda para o lado. Não desmanche a mão; leve-a inteira.'),
  'batidas.mao': aula('O segredo da batida é que a mão nunca para, mesmo quando não toca.', [
    ['Um pêndulo', 'A mão desce nos números (1, 2, 3, 4) e sobe nos "e". Sempre. Quando o desenho mostra um ponto, ela passa sem encostar nas cordas.', bate('D·D·D·D·')],
    ['A batida pop universal', 'Serve para quase tudo: baixo, baixo, cima, cima, baixo, cima. Diga em voz alta antes: "um, dois-e, e, quatro-e".', bate('D·DU·UDU')],
    ['Em que ordem estudar', 'Primeiro fale a contagem, batendo a mão na perna. Depois toque com as cordas abafadas. Então ponha um acorde só. Por último, troque de acorde.']
  ], 'Perdeu-se no meio? Não pare a mão. Deixe-a balançar vazia até o próximo 1 e entre de novo.'),
  'batidas.estilos': aula('O mesmo acorde vira reggae, rock ou valsa só pela mão direita.', [
    ['Rock reto', 'Tudo para baixo, oito vezes, abafando de leve com a palma.', bate('DDDDDDDD')],
    ['Reggae', 'Só no "e", para cima, curto e seco. Nos números, silêncio.', bate('·U·U·U·U')],
    ['Valsa', 'Conte três. No 1, só a corda grave, que é o baixo. No 2 e no 3, o acorde. O P no desenho é o baixo.', bate('P·D·D·', '1 e 2 e 3 e')],
    ['6/8', 'Seis toques em dois grupos de três. Embala como balada.', bate('D··D·D', '1 2 3 4 5 6')]
  ], 'Viu um desenho com setas só para cima, todas no "e"? É reggae. Oito setas para baixo? Rock.'),
  'batidas.dedilhado': aula('Em vez de bater em tudo, você toca uma corda por vez. Fica suave e bonito com voz.', [
    ['Cada dedo tem a sua corda', 'Polegar (p): cordas 6, 5 e 4. Indicador (i): 3ª. Médio (m): 2ª. Anelar (a): 1ª.'],
    ['O polegar toca a tônica', 'Tônica é a nota que dá nome ao acorde. Em E, Em e G, ela está na 6ª corda. Em A, Am e C, na 5ª. Em D e Dm, na 4ª.'],
    ['Um desenho para começar', 'p, i, m, a, m, i: sobe e desce, como uma onda.', undefined, notas([48, 55, 60, 64, 60, 55], 0.3)]
  ], 'O acorde é C. A tônica, Dó, está na 5ª corda. Então o polegar toca a 5ª, e os outros dedos fazem i, m, a, m, i.'),
  'batidas.estudo': aula('Estudar bem vale mais do que estudar muito.', [
    ['Pouco e todo dia', 'Vinte minutos diários rendem mais que duas horas no domingo. A mão aprende enquanto você dorme.'],
    ['Metrônomo', 'É um clique que marca o tempo. "bpm" quer dizer batidas por minuto. Comece em 60. Acertou três vezes seguidas, suba 4. Errou duas, desça 8.'],
    ['Uma rotina de meia hora', 'Afinar e aquecer; trocas de acorde; a batida da semana; e, no fim, uma música inteira.'],
    ['Grave-se', 'Uma vez por semana, com o celular. Você vai ouvir o que não percebe tocando.']
  ], 'Está em 60 e acertou três vezes: 60 + 4 = 64. Está em 72 e errou duas: 72 − 8 = 64.'),
  'pestana.power': aula('Um desenho de dois ou três dedos que serve para o braço inteiro. É a base do rock.', [
    ['Do que ele é feito', 'Um acorde comum tem três notas: a tônica, a terça e a quinta. A terça é a que diz se ele é alegre ou triste. O power chord não tem terça. Por isso não é maior nem menor.'],
    ['O desenho', 'Dedo 1 na 6ª corda; dedos 3 e 4 duas casas à frente, na 5ª e na 4ª. Leve esse desenho para qualquer casa.', forma('G5'), blocos('E5 G5 A5', 1, 40)],
    ['O nome', 'Vem da nota em que está o dedo 1. Casa 3 da 6ª corda é Sol: G5. Casa 5 é Lá: A5.']
  ], 'Dedo 1 na 6ª corda, casa 8. Que nota é? Mi, Fá 1, Sol 3, Lá 5, Si 7, Dó 8. É C5.'),
  'pestana.moveis': aula('Com dois desenhos e uma pestana você toca qualquer acorde. Demora umas semanas; vale cada uma.', [
    ['O indicador vira a pestana', 'Pestana é um dedo deitado apertando várias cordas. Ele faz o papel da peça branca no fim do braço, e o desenho aberto pode andar.'],
    ['Forma de E', 'Pestana mais o desenho de E. O nome vem da 6ª corda. Na casa 1 é F; na 3, G; na 5, A.', forma('F')],
    ['Forma de A', 'Pestana mais o desenho de A. O nome vem da 5ª corda. Na casa 2 é B; na 3, C; na 5, D. Com o desenho de Am, vira menor: na casa 2, Bm.', forma('Bm')],
    ['Para doer menos', 'Use a lateral do dedo, colada no traste. Comece na casa 5, onde a corda cede mais, e vá descendo.']
  ], 'Forma de E na casa 8: a 6ª corda na casa 8 é Dó, então é C. Forma de Em na mesma casa: Cm.'),
  'pestana.penta': aula('A escala mais usada nos solos. São só cinco notas, e é difícil soar mal com ela.', [
    ['Penta quer dizer cinco', 'A pentatônica de Lá menor tem A, C, D, E e G: lá, dó, ré, mi e sol. As outras duas notas, si e fá, ficam de fora.', undefined, notas([45, 48, 50, 52, 55, 57], 0.35)],
    ['O desenho na casa 5', 'Duas notas em cada corda. O Lá está na 6ª corda, casa 5: é a tônica, a casa da escala. Comece e termine nela.', noBraco('6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7 2-5 2-8 1-5 1-8', 9)],
    ['Serve para dois tons', 'Lá menor e Dó maior usam as mesmas notas. Por isso ela funciona nos dois.']
  ], 'A música tem C, G, Am e F. É Dó maior. Toque a pentatônica de Lá menor por cima: combina.'),
  'pestana.parados': aula('O som "aberto" do pop vem de um truque simples: deixar dois dedos parados.', [
    ['Os dedos 3 e 4 não saem', 'Eles ficam na casa 3 das duas cordas finas. Você muda só os outros. G, Cadd9 e Em7 ficam ligados por essas notas.', { tipo: 'acorde', nome: 'Cadd9', forma: [-1, 3, 2, 0, 3, 3] }],
    ['Suspenso', 'No acorde sus4, a quarta nota da escala entra no lugar da terça. No sus2, entra a segunda. Fica no ar, esperando voltar para o acorde maior.', forma('Dsus4'), blocos('Dsus4 D Dsus2 D', 0.9)],
    ['Na prática', 'Em D, some o mindinho na casa 3 da 1ª corda: Dsus4. Tire o dedo da 1ª corda: Dsus2.', forma('Dsus2')]
  ], 'Toque Dsus4 e espere um segundo. Volte para D. Esse alívio é a "resolução".'),
  'escalabraco.uma': aula('Escala é uma escada de notas. Antes dos desenhos, veja a escada inteira em uma corda só: assim você entende de onde eles saem.', [
    ['A receita da escala maior', 'Tom são duas casas. Semitom é uma casa. A escala maior sobe sempre assim: tom, tom, semitom, tom, tom, tom, semitom. Em casas: 2, 2, 1, 2, 2, 2, 1.', linha('2 2 1 2 2 2 1', 'tom tom semitom tom tom tom semitom')],
    ['Faça na 6ª corda', 'A corda solta é Mi: comece nela. Some 2 casas: casa 2. Mais 2: casa 4. Mais 1: casa 5. Mais 2, 2, 2: casas 7, 9 e 11. Mais 1: casa 12, o Mi de novo. Aperte Ouvir e ver, e acompanhe com o dedo.', ...passeio('6-0 6-2 6-4 6-5 6-7 6-9 6-11 6-12')],
    ['A tônica', 'A primeira nota dá nome à escala e se chama tônica. É a casa: a escala soa pronta quando volta a ela. Se você para uma nota antes, o som fica incompleto, como uma frase cortada no meio. No desenho, é a bolinha cheia.'],
    ['Começou em outra nota?', 'A receita não muda. Comece na casa 3, que é Sol, e ande 2, 2, 1, 2, 2, 2, 1: você fez a escala de Sol maior.']
  ], 'Escala maior a partir da casa 1, Fá: 1, 3, 5, 6, 8, 10, 12, 13. Confira as distâncias: 2, 2, 1, 2, 2, 2, 1.'),
  'escalabraco.posicao': aula('Correr a corda inteira é lento. O jeito de tocar rápido é ficar no lugar e trocar de corda.', [
    ['Um dedo para cada casa', 'Escolha quatro casas seguidas. O indicador, dedo 1, cuida da primeira; o médio, 2, da segunda; o anelar, 3, da terceira; o mínimo, 4, da quarta. A mão não anda.'],
    ['Sol maior, passo a passo', 'Ponha o dedo 2 na 6ª corda, casa 3: é o Sol, a tônica. A mão cobre as casas 2 a 5. Toque: 6ª corda, casas 3 e 5. 5ª corda, casas 2, 3 e 5. 4ª corda, casas 2, 4 e 5.', ...passeio('6-3 6-5 5-2 5-3 5-5 4-2 4-4 4-5', '2 4 1 2 4 1 3 4', 0.7)],
    ['As mesmas notas, com nome', 'G, A, B, C, D, E, F♯, G. São oito notas: uma oitava completa.', ...passeio('6-3 6-5 5-2 5-3 5-5 4-2 4-4 4-5', undefined, 0.5)],
    ['Como estudar', 'Diga o número do dedo em voz alta. Suba, desça pelo mesmo caminho e pare na tônica. Uma nota por batida, a 60 bpm.']
  ], 'Por que o Si não é na 6ª corda, casa 7? Porque a mão teria de sair do lugar. Ele também existe na 5ª corda, casa 2, bem embaixo do dedo 1.'),
  'escalabraco.menor': aula('A escala menor é a dos sons mais sérios. O jeito de percorrer é o mesmo; muda a receita.', [
    ['A receita da menor', 'Tom, semitom, tom, tom, semitom, tom, tom. Em casas: 2, 1, 2, 2, 1, 2, 2.', linha('2 1 2 2 1 2 2', 'tom semitom tom tom semitom tom tom')],
    ['Lá menor na casa 5', 'Agora é o dedo 1 que fica na tônica: 6ª corda, casa 5. Toque: 6ª corda, casas 5, 7 e 8. 5ª corda, casas 5, 7 e 8. 4ª corda, casas 5 e 7.', ...passeio('6-5 6-7 6-8 5-5 5-7 5-8 4-5 4-7', '1 3 4 1 3 4 1 3', 0.7)],
    ['Compare', 'Ouça a maior e, em seguida, a menor, a partir da mesma nota. A diferença está logo na terceira nota: na menor, ela vem uma casa antes.', undefined, notas([45, 47, 49, 50, 52, 54, 56, 57, 45, 47, 48, 50, 52, 53, 55, 57], 0.32)]
  ], 'Para lembrar com que dedo começar: escala maior, dedo 2 na tônica; escala menor, dedo 1. No resto, um dedo por casa.'),
  'escalabraco.mudar': aula('Você aprendeu dois desenhos. Com eles já sabe as escalas dos doze tons: basta mudar de casa.', [
    ['O desenho anda inteiro', 'No violão, o desenho não muda quando você o leva para outra casa. Só o nome muda. O nome é o da tônica, a primeira nota.'],
    ['Ache a tônica na 6ª corda', 'Fá na casa 1, Sol na 3, Lá na 5, Si na 7, Dó na 8, Ré na 10. Ponha ali o dedo certo e toque o desenho.', noBraco('6-1 6-3 6-5 6-7 6-8 6-10', 12)],
    ['Dó maior na casa 8', 'É o desenho de Sol maior, cinco casas à frente. O dedo 2 vai para a casa 8.', ...passeio('6-8 6-10 5-7 5-8 5-10 4-7 4-9 4-10', '2 4 1 2 4 1 3 4', 0.55)],
    ['Na tela de acordes e escalas', 'Em "Como tocar", escolha qualquer tônica e qualquer escala: o desenho, os dedos e a tablatura aparecem prontos.']
  ], 'Quero Si menor. Menor: dedo 1 na tônica. Si na 6ª corda está na casa 7. Ponho o dedo 1 na casa 7 e toco o desenho da menor.'),
  'riffs.desenho': aula('A maioria dos riffs de rock e blues sai de cinco notas. Este é o desenho mais usado da guitarra, passo a passo.', [
    ['De onde vêm as cinco notas', 'Pegue a escala menor e tire a 2ª e a 6ª notas. São justamente as que criam atrito. Em Lá menor, saem o si e o fá. Sobram A, C, D, E e G: a pentatônica menor.', linha('A C D E G', '1 ♭3 4 5 ♭7')],
    ['Só as duas cordas graves', 'Mão na casa 5. Na 6ª corda, dedo 1 na casa 5 e dedo 4 na casa 8. Na 5ª corda, dedo 1 na casa 5 e dedo 3 na casa 7. Repita até sair sem olhar.', ...passeio('6-5 6-8 5-5 5-7', '1 4 1 3', 0.7)],
    ['O desenho inteiro', 'São duas notas em cada corda. O dedo 1 fica sempre na casa 5. O outro muda: nas cordas 6, 2 e 1 é o dedo 4, na casa 8; nas cordas 5, 4 e 3 é o dedo 3, na casa 7.', ...passeio('6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7 2-5 2-8 1-5 1-8', '1 4 1 3 1 3 1 3 1 4 1 4', 0.5)],
    ['A mesma coisa em tablatura', 'Leia da esquerda para a direita. A linha de baixo é a 6ª corda, a mais grossa.', ...riff('6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7 2-5 2-8 1-5 1-8', 0.45)]
  ], 'Truque para decorar: 5 e 8, depois três vezes 5 e 7, depois duas vezes 5 e 8. Diga enquanto toca: "cinco-oito, cinco-sete, cinco-sete, cinco-sete, cinco-oito, cinco-oito".'),
  'riffs.tom': aula('Aprendido um desenho, você tem a pentatônica de todos os tons. E a mais fácil de todas nem precisa de dedo 1.', [
    ['O dedo 1 diz o tom', 'A nota da 6ª corda sob o dedo 1 é a tônica. Casa 5, Lá menor. Casa 3, Sol menor. Casa 7, Si menor. Casa 8, Dó menor. Casa 10, Ré menor.', noBraco('6-3 6-5 6-7 6-8 6-10', 12)],
    ['Mi menor, com cordas soltas', 'Leve o desenho até o começo do braço: as notas do dedo 1 viram cordas soltas. É o tom preferido do rock, porque o Mi grave solto soa enorme.', ...passeio('6-0 6-3 5-0 5-2 4-0 4-2', '0 3 0 2 0 2', 0.6)],
    ['Combinar com a música', 'Se a música está em Lá menor, use Lá menor. Se está em um tom maior, use a relativa menor, três casas para trás: música em Dó maior, pentatônica de Lá menor.']
  ], 'A música está em Sol maior. Três casas para trás do Sol é o Mi. Use a pentatônica de Mi menor, com as cordas soltas.'),
  'riffs.frase': aula('Tocar a escala subindo e descendo ainda não é um riff. Riff é uma frase curta, que se repete e gruda na cabeça.', [
    ['Poucas notas', 'Use três ou quatro, nas cordas graves. A tônica é a principal: comece nela e volte a ela.'],
    ['O ritmo é a alma', 'Com uma nota só já dá para fazer um riff, se o ritmo for bom. Bata este com a mão antes de tocar.', bate('T·TT·T··')],
    ['Deixe um buraco', 'O silêncio faz a cabeça balançar. Ouça: a tônica duas vezes, um espaço, a resposta.', ...riff('6-5 6-5 . 6-8 6-5 . 5-5 .', 0.3)],
    ['Repita e mude o final', 'Toque a frase três vezes igual. Na quarta, mude o fim. É a receita de milhares de músicas.', ...riff('6-5 6-8 5-5 . 6-5 6-8 5-5 . 6-5 6-8 5-5 . 5-7 5-5 6-8 6-5', 0.28)]
  ], 'Faça o seu em quatro passos. 1: escolha A, C e D (casas 5, 8 e a 5 da 5ª corda). 2: bata um ritmo curto. 3: encaixe as notas, começando no A. 4: repita três vezes e mude o fim.'),
  'riffs.tempero': aula('O mesmo riff pode soar como exercício ou como disco. A diferença está em três temperos.', [
    ['A blue note', 'É uma nota a mais, entre a 4 e a 5 da escala. No desenho da casa 5, fica na 5ª corda, casa 6, entre a 5 e a 7. Passe por ela sem parar: parada, soa errada.', ...passeio('6-5 6-8 5-5 5-6 5-7', '1 4 1 2 3', 0.6)],
    ['Em um riff', 'Ouça a subida "escorregar" pela blue note.', ...riff('6-5 6-8 5-5 5-6 5-7 . 6-8 6-5', 0.28)],
    ['Abafar com a palma', 'Encoste a lateral da mão direita nas cordas, junto à ponte, a peça onde elas ficam presas no corpo. O som fica curto e pesado. Chama-se palm mute.'],
    ['Ligar as notas', 'Toque a primeira e martele a segunda com o dedo, sem tocar de novo com a mão direita: é o hammer-on. A frase fica mais solta.']
  ], 'Toque o mesmo riff de quatro jeitos: limpo; abafado; com a blue note; com hammer-on da casa 5 para a 7. Grave e escolha o melhor.'),
  'riffs.ligar': aula('Preso em um desenho só, todo riff fica parecido. O segundo desenho abre a porta para o resto do braço.', [
    ['Cinco desenhos, as mesmas notas', 'A pentatônica cabe em cinco desenhos que se encaixam como tijolos. A parte de cima de um é a parte de baixo do seguinte.'],
    ['O segundo desenho', 'Em Lá menor, começa na casa 8. 6ª corda: 8 e 10. 5ª, 4ª corda: 7 e 10. 3ª corda: 7 e 9. 2ª e 1ª: 8 e 10. As notas são as mesmas: A, C, D, E e G.', ...passeio('6-8 6-10 5-7 5-10 4-7 4-10 3-7 3-9 2-8 2-10 1-8 1-10', undefined, 0.45)],
    ['A ponte entre os dois', 'A casa 8 da 6ª corda está nos dois desenhos. Suba pelo primeiro e, em vez de trocar de corda, deslize o dedo para a casa 10.', ...riff('6-5 6-8 6-10 5-7 5-10 . 5-7 6-10 6-8 6-5', 0.32)],
    ['Riff em cima, base embaixo', 'Toque o riff grave no primeiro desenho e responda no agudo, com o segundo. Parecem duas guitarras.']
  ], 'Para achar o segundo desenho em qualquer tom: a primeira nota dele é a segunda do primeiro. Em Lá menor, a casa 8. Em Sol menor, duas casas antes: a casa 6.'),
  'intervalos.nomes': aula('Intervalo é a distância entre duas notas. Quem sabe intervalos entende acordes, escalas e melodias.', [
    ['Conte os semitons', 'Semitom é uma casa. Suba da primeira nota até a segunda e conte as casas.'],
    ['Os cinco que mais importam', 'Terça menor: 3. Terça maior: 4. Quarta justa: 5. Quinta justa: 7. Oitava: 12.', undefined, { grupos: [[48], [51], [48], [52], [48], [53], [48], [55], [48], [60]], passo: 0.5 }],
    ['Os outros', 'Segunda menor: 1. Segunda maior: 2. Trítono: 6, o mais instável. Sexta menor: 8. Sexta maior: 9. Sétima menor: 10. Sétima maior: 11.'],
    ['Os símbolos', 'O número diz o nome: 3 é terça, 5 é quinta. O ♭ na frente diz que é a menor: ♭3 é terça menor, ♭7 é sétima menor, ♭2 é segunda menor, ♭5 é o trítono.']
  ], 'De Lá até Dó: Lá → Si são 2, Si → Dó é 1. Total 3: terça menor. De Dó até Mi: 2 + 2 = 4, terça maior.'),
  'intervalos.ouvir1': aula('Agora o ouvido. Não tente acertar por sorte: ligue cada som a uma sensação.', [
    ['Terça maior e menor', 'A maior é clara, aberta. A menor é escura, triste. Ouça primeiro a maior e depois a menor, várias vezes.', undefined, { grupos: [[48], [52], [48, 52], [48], [51], [48, 51]], passo: 0.7 }],
    ['Quinta', 'Forte e neutra, sem alegria nem tristeza. É o som do power chord.', undefined, { grupos: [[48], [55], [48, 55]], passo: 0.8 }],
    ['Oitava', 'Parece a mesma nota duas vezes. Se as duas se misturam em uma, é oitava.', undefined, { grupos: [[48], [60], [48, 60]], passo: 0.8 }]
  ], 'Cante a primeira nota e suba até a segunda. Se o caminho foi curto, é terça. Se foi longo e firme, quinta.'),
  'intervalos.braco': aula('No braço, cada intervalo é um desenho. Ache a tônica e o resto está sempre no mesmo lugar.', [
    ['Quinta', 'Uma corda para baixo no desenho, duas casas à frente. Tônica na 6ª, casa 3: a quinta está na 5ª, casa 5.', noBraco('6-3 5-5', 7, ['1', '5'])],
    ['Quarta e terça maior', 'A quarta fica na corda seguinte, na mesma casa. A terça maior, na corda seguinte, uma casa para trás.', noBraco('5-3 4-3 4-2', 5, ['1', '4', '3'])],
    ['Inversão', 'Inverter é passar a nota de baixo para cima. Um intervalo e a inversão dele somam 9: a terça vira sexta, a quarta vira quinta, a segunda vira sétima. E o que era maior vira menor.']
  ], 'Tônica Dó, na 5ª corda, casa 3. Terça maior: 4ª corda, casa 2. É Mi. Confere: Dó, Mi.'),
  'intervalos.ouvir2': aula('Faltam os de personalidade forte. Eles aparecem em trilha de filme, blues e jazz.', [
    ['Os tensos', 'Segunda menor, 1 semitom: arranha, é o tema de tubarão. Trítono, 6: instável, de suspense. Segunda maior, 2: um passo de escala.', undefined, { grupos: [[48], [49], [48, 49], [48], [54], [48, 54]], passo: 0.7 }],
    ['Sexta e sétimas', 'Sexta maior, 9: doce. Sétima menor, 10: tem cara de blues. Sétima maior, 11: quase a oitava, soa sofisticada e pede para subir.', undefined, { grupos: [[48], [57], [48], [58], [48], [59]], passo: 0.7 }]
  ], 'Em dúvida entre sétima maior e oitava? A oitava descansa. A sétima maior parece que falta um passinho.'),
  'escalas.formula': aula('Escala é uma escada de notas. A maior é a do "dó, ré, mi, fá, sol, lá, si".', [
    ['A receita', 'T é tom, duas casas. S é semitom, uma casa. A escala maior segue sempre T T S T T T S. Comece em qualquer nota.', undefined, notas([48, 50, 52, 53, 55, 57, 59, 60], 0.35)],
    ['Os degraus têm número', 'Cada nota é um grau: 1, 2, 3, 4, 5, 6, 7, e o 8 é o 1 de novo. Os semitons ficam entre 3 e 4 e entre 7 e 8.'],
    ['Uma letra de cada', 'A escala usa as sete letras, sem repetir. Por isso em Sol maior dizemos F♯, e não G♭: a letra F ainda não tinha aparecido.']
  ], 'Sol maior. G, tom → A, tom → B, semitom → C, tom → D, tom → E, tom → F♯, semitom → G. O F precisou do ♯ para dar um tom.'),
  'escalas.armadura': aula('Alguns tons têm sustenidos, outros bemóis. Há uma ordem, e ela economiza muita decoreba.', [
    ['O que é armadura', 'É o conjunto de ♯ ou ♭ de um tom, escrito no começo da pauta. Assim não é preciso repetir a cada nota.'],
    ['De quinta em quinta', 'Dó não tem nenhum. Suba uma quinta, sete semitons, e ganhe um ♯: G tem 1, D tem 2, A tem 3, E tem 4. Para o outro lado, ganhe um ♭: F tem 1, B♭ tem 2, E♭ tem 3.', linha('E♭ B♭ F C G D A E', '3♭ 2♭ 1♭ 0 1♯ 2♯ 3♯ 4♯')],
    ['A ordem dos sustenidos', 'Entram sempre assim: F, C, G, D, A, E, B. O tom maior está um semitom acima do último.'],
    ['Tons vizinhos', 'Vizinhos nesse círculo têm seis das sete notas em comum. Por isso soam parecidos e é fácil passar de um para outro.']
  ], 'A armadura tem F♯, C♯ e G♯. O último é G♯; um semitom acima é A. O tom é Lá maior.'),
  'escalas.relativa': aula('Todo tom alegre tem um irmão triste que usa exatamente as mesmas notas.', [
    ['O mesmo material, outra casa', 'Dó maior e Lá menor têm as mesmas sete notas. O que muda é onde a música descansa: no Dó, soa alegre; no Lá, triste.', undefined, notas([48, 50, 52, 53, 55, 57, 59, 60, 57, 59, 60, 62, 64, 65, 67, 69], 0.24)],
    ['Como achar', 'A relativa menor é o 6º grau da escala maior. Atalho: três casas para trás da tônica. De G, três para trás é E: Em.'],
    ['Os pares mais usados', 'C e Am. G e Em. D e Bm. A e F♯m. E e C♯m. F e Dm. B♭ e Gm.']
  ], 'Relativa menor de Ré maior: conte seis graus. D, E, F♯, G, A, B. É Bm. Para voltar, três casas para a frente de B: D.'),
  'escalas.menores': aula('O tom menor tem três versões da escala. Elas mudam só o final.', [
    ['Natural', 'É a relativa: 1 2 ♭3 4 5 ♭6 ♭7. Em Lá: A B C D E F G.', undefined, notas([45, 47, 48, 50, 52, 53, 55, 57], 0.33)],
    ['Harmônica', 'Sobe a sétima: o G vira G♯. Com isso, a escala fica com vontade de voltar para casa, e surge o acorde E7, o V7, que puxa para Am.', undefined, notas([45, 47, 48, 50, 52, 53, 56, 57], 0.33)],
    ['Melódica', 'Sobe a sexta e a sétima: F♯ e G♯. Suaviza o salto entre F e G♯. É muito usada no jazz.', undefined, notas([45, 47, 48, 50, 52, 54, 56, 57], 0.33)]
  ], 'Para saber qual está ouvindo, repare na penúltima nota. Colada na última? É a harmônica. A um tom de distância? É a natural.'),
  'montagem.triades': aula('Acorde não é um desenho para decorar: é uma receita de três notas.', [
    ['Pule de duas em duas', 'Escreva a escala maior da tônica e pegue os graus 1, 3 e 5. Em Dó: C, D, E, F, G. Ficam C, E e G. É o acorde de C.'],
    ['Mudar a terça ou a quinta', 'Maior: 1 3 5. Menor: desça a terça uma casa, 1 ♭3 5. Diminuto: desça também a quinta, 1 ♭3 ♭5. Aumentado: suba a quinta, 1 3 ♯5.', undefined, blocos('C Cm C° C+', 1.3)],
    ['Como soam', 'Maior, alegre. Menor, triste. Diminuto, tenso, de suspense. Aumentado, estranho, flutuando.'],
    ['A escala de cada um', 'Você vai precisar destas: G A B C D; D E F♯ G A; A B C♯ D E; E F♯ G♯ A B; F G A B♭ C. São os cinco primeiros graus.']
  ], 'Monte Am. Lá maior: A B C♯ D E. Graus 1, 3 e 5: A, C♯, E. Para ser menor, desça a terça: C. Resultado: A, C, E.'),
  'montagem.setimas': aula('Some mais uma nota à tríade, e o acorde ganha cor de jazz, blues ou bossa.', [
    ['Mais um salto', 'Continue pulando: 1, 3, 5 e 7. A sétima é que dá o nome.'],
    ['Três receitas', '7M: 1 3 5 7, com a sétima da escala, macio. 7: 1 3 5 ♭7, a sétima desce uma casa, pede para seguir. m7: 1 ♭3 5 ♭7, aveludado.', undefined, blocos('C7M C7 Cm7', 1.4)],
    ['Meio-diminuto', 'm7(♭5): 1 ♭3 ♭5 ♭7. É o menor com sétima com a quinta abaixada. Soa tenso.', undefined, blocos('Cm7(♭5)')]
  ], 'Monte G7. Sol maior: G A B C D E F♯. Graus 1, 3, 5, 7: G B D F♯. Para o 7, desça a sétima: F. Fica G, B, D, F.'),
  'montagem.cifras': aula('A mesma cifra pode ser escrita de vários jeitos. Aqui estão as que mais confundem.', [
    ['Grafias iguais', 'C7M e Cmaj7. C4 e Csus4. C° e Cdim. Cm7(♭5) e Cø. São a mesma coisa.'],
    ['A barra', 'C/E lê-se "Dó com baixo em Mi": acorde de C com a nota mais grave Mi. Em G/B, o baixo é Si. O contrabaixo toca sempre a nota depois da barra.', linha('C G/B Am'), { grupos: [[48, 55, 60, 64], [47, 55, 59, 62], [45, 57, 60, 64]], passo: 1.1 }],
    ['A nona', 'C9 em cifra simples costuma ser Cadd9: o acorde de C mais a 9ª, que é o Ré. Notas: C, E, G, D.'],
    ['Falta dedo?', 'Pode tirar a quinta justa: é a que menos faz falta. A terça e a sétima ficam, porque são elas que dizem que acorde é.']
  ], 'C – G/B – Am: olhe só os baixos. Dó, Si, Lá. Eles descem passo a passo, e por isso soa tão bem.'),
  'campo.ordem': aula('Por que C, F, G e Am sempre aparecem juntos? Porque são da mesma família: o campo harmônico.', [
    ['Um acorde em cada degrau', 'Pegue a escala de Dó. Em cima de cada nota, monte um acorde pulando de duas em duas, só com notas da escala. Saem sete acordes.', linha('C Dm Em F G Am B°', 'I IIm IIIm IV V VIm VII°'), blocos('C Dm Em F G Am B°', 0.75)],
    ['A ordem nunca muda', 'Maior, menor, menor, maior, maior, menor, diminuto. Vale para qualquer tom.'],
    ['Números romanos', 'I, II, III, IV, V, VI, VII são os graus. O "m" ao lado diz que é menor. Assim a gente fala da música sem depender do tom.']
  ], 'Tom de G. Escala: G A B C D E F♯. Ponha a ordem: G, Am, Bm, C, D, Em, F♯°. O VIm é Em.'),
  'campo.funcoes': aula('Música é sair de casa e voltar. Cada acorde tem um papel nesse passeio.', [
    ['Três papéis', 'Tônica é repouso: a casa. Subdominante é afastamento: saiu para passear. Dominante é tensão: quer voltar. Em Dó: C é casa, F se afasta, G quer voltar.', linha('C F G C', 'repouso afastamento tensão repouso'), blocos('C F G7 C', 1.1)],
    ['Cadências: jeitos de terminar', 'Perfeita: V7 para I, ponto final. Plagal: IV para I, o "amém" da igreja. Deceptiva: V7 para VIm, uma surpresa. Suspensiva: para no V, uma pergunta.', undefined, { grupos: [[41, 53, 57, 60], [48, 55, 60, 64]], passo: 1.4 }],
    ['O motivo da tensão', 'Dentro de G7 há si e fá. O si quer subir para o dó; o fá quer descer para o mi. É o trítono que se resolve em C.'],
    ['Achar o V7', 'É a quinta nota da escala, com 7. Para C, G7. Para G, D7. Para D, A7. Para A, E7. Para F, C7.']
  ], 'Que acorde resolve em D? Escala de D: D E F♯ G A. O quinto é A. Então é A7.'),
  'campo.progressoes': aula('Progressão é uma sequência de acordes. Meia dúzia delas está por trás de milhares de músicas.', [
    ['A mais famosa', 'I – V – VIm – IV. Em Dó: C, G, Am, F. Em Sol: G, D, Em, C.', linha('G D Em C', 'I V VIm IV'), blocos('G D Em C', 1)],
    ['Comece no menor', 'Os mesmos acordes a partir do VIm: VIm – IV – I – V. Fica mais triste.', linha('Em C G D', 'VIm IV I V'), blocos('Em C G D', 1)],
    ['II – V – I', 'A base do jazz e da bossa: IIm7, V7, I7M. Em Dó: Dm7, G7, C7M.', undefined, blocos('Dm7 G7 C7M', 1.1)],
    ['Descobrir os acordes em qualquer tom', 'Escreva a escala do tom, numere e pegue os graus. Não esqueça o "m" do II, do III e do VI.']
  ], 'I – V – VIm – IV em Lá. Escala: A B C♯ D E F♯ G♯. I é A, V é E, VI é F♯, com m: F♯m. IV é D. Fica A, E, F♯m, D.'),
  'campo.transpor': aula('A música está alta demais para você cantar? Mude o tom. Os números fazem o trabalho.', [
    ['Troque pelos graus', 'Escreva cada acorde como grau e refaça no tom novo. Menor continua menor, maior continua maior, sempre.', linha('G D Em C', 'I V VIm IV')],
    ['Capotraste', 'É o grampo que aperta todas as cordas em uma casa. Você faz o mesmo desenho, e o som sobe um semitom por casa.'],
    ['Conta do capo', 'Desenho de G na casa 1 soa A♭; na 2, A; na 3, B♭; na 4, B; na 5, C. Conte uma casa por semitom a partir do desenho.']
  ], 'Quer soar em B♭ com desenhos de G. De G a B♭: G♯, A, A♯, que é B♭. São três semitons: capo na casa 3.'),
  'campo.tom': aula('Descobrir o tom é brincar de detetive: os acordes deixam pistas.', [
    ['Pista 1: maiores vizinhos', 'Dois acordes maiores a um tom de distância costumam ser o IV e o V. Viu F e G? O tom é C. Viu C e D? O tom é G. D e E? A.'],
    ['Pista 2: o acorde com 7', 'Um maior com 7 costuma ser o V. Conte cinco notas para trás, ou quatro para a frente: D7 leva a G; G7 leva a C.'],
    ['Pista 3: onde descansa', 'Am, F, C e G servem para Dó maior e para Lá menor. Se a música descansa no C, é Dó maior. Se descansa no Am, é Lá menor.']
  ], 'Acordes: D, A, Bm, G. Os maiores vizinhos são G e A: IV e V. O tom é D. Confere: D é o I, e Bm é o VIm.'),
  'intermediario.caged': aula('Os acordes abertos que você já sabe escondem o mapa do braço inteiro.', [
    ['Cinco formas', 'Os desenhos de C, A, G, E e D podem andar pelo braço com pestana. O nome CAGED é a ordem em que eles se encaixam.', linha('C A G E D')],
    ['O mesmo acorde em cinco lugares', 'Dó maior: forma de C, aberta; forma de A na casa 3; forma de G na casa 5; forma de E na casa 8; forma de D na casa 10.'],
    ['Como se achar', 'Nas formas de A e C, a tônica está na 5ª corda. Nas de E e G, na 6ª. Na de D, na 4ª. Ache a tônica e encaixe o desenho.']
  ], 'Quero G na forma de E. A tônica fica na 6ª corda. Sol na 6ª está na casa 3. Pestana ali e desenho de E.'),
  'intermediario.penta': aula('Você já toca a pentatônica na casa 5. Agora ela anda, muda de tom e ganha tempero de blues.', [
    ['A receita', 'Pentatônica menor: 1 ♭3 4 5 ♭7. A maior: 1 2 3 5 6. Em Mi menor: E, G, A, B, D.', undefined, notas([45, 48, 50, 52, 55, 57, 45, 47, 49, 52, 54, 57], 0.28)],
    ['A relativa ajuda', 'Pentatônica de Mi menor e de Sol maior são as mesmas notas. No tom de G, use a de Mi menor.'],
    ['A blue note', 'Ponha uma nota entre a 4 e a 5: a ♭5. Vira a escala de blues. Passe por ela, sem parar.', undefined, notas([45, 48, 50, 51, 52, 55, 57], 0.33)],
    ['Sobre A7', 'No blues em Lá, a pentatônica de Lá menor soa bem mesmo com o acorde maior. Esse choque é o som do blues.']
  ], 'Pentatônica menor de Ré. Escala de Ré menor: D E F G A B♭ C. Tire a 2ª e a 6ª: D, F, G, A, C.'),
  'intermediario.expressao': aula('Duas pessoas tocam as mesmas notas, e uma emociona. A diferença está nestas técnicas.', [
    ['Ligados', 'Hammer-on: martele o dedo perto do traste, rápido, sem palhetar de novo. Pull-off: ao sair, o dedo puxa a corda de lado, e a nota de baixo soa.'],
    ['Bend', 'Empurre a corda com o dedo 3, apoiado pelo 2 e pelo 1. O som sobe. Toque antes a nota-alvo, a que você quer alcançar, e compare.'],
    ['Vibrato', 'Balance a nota com um movimento regular do punho. Comece lento.'],
    ['Palm mute', 'Encoste a lateral da mão direita nas cordas, junto à ponte. O som fica curto e pesado. Quanto mais longe da ponte, mais abafado.']
  ], 'Bend de um tom na 3ª corda, casa 7: toque a casa 9 e guarde o som. Volte à 7 e empurre até ficar igual.'),
  'intermediario.blues': aula('Doze compassos e três acordes. Quem aprende essa forma toca com desconhecidos no mundo todo.', [
    ['Os acordes', 'I7, IV7 e V7. Em Lá: A7, D7 e E7. Todos com sétima, até o de casa.', undefined, blocos('A7 D7 E7 A7', 1, 45)],
    ['O mapa', 'Quatro compassos de I7. Dois de IV7, o 5 e o 6. Dois de I7. Um de V7. Um de IV7. Dois de I7. No último, dá para tocar V7 e recomeçar.', linha('A7 A7 A7 A7 D7 D7 A7 A7 E7 D7 A7 E7', '1 2 3 4 5 6 7 8 9 10 11 12')],
    ['Shuffle', 'É o balanço: em cada tempo, a primeira nota dura o dobro da segunda. Taaa-ta, taaa-ta.', undefined, { grupos: [[45], [], [45], [45], [], [45], [45], [], [45], [45]].filter((x) => x.length), passo: 0.3 }]
  ], 'Blues em Mi: I é E7. O IV: E F♯ G♯ A, então A7. O V: B7. Pronto: E7, A7, B7.'),
  'intermediario.improviso': aula('Improvisar não é tocar qualquer coisa: é conversar com poucas palavras.', [
    ['Comece com três notas', 'Escolha três da pentatônica e brinque dois minutos só mudando o ritmo. Limite solta a criatividade.'],
    ['Pergunta e resposta', 'Toque uma ideia por dois compassos. Nos dois seguintes, responda, como em uma conversa.'],
    ['Termine em casa', 'A frase soa pronta quando acaba em uma nota do acorde que está tocando: a 1, a 3 ou a 5. É o que separa um solo de uma escala.'],
    ['Respire', 'Silêncio também é nota. Cante a frase antes de tocar.']
  ], 'O acorde é F: notas F, A e C. Sua frase pode passar por qualquer nota, mas pouse em fá, lá ou dó.'),
  'avancado.modos': aula('As mesmas sete notas podem soar espanholas, nordestinas ou espaciais. Depende de onde você começa.', [
    ['Sete pontos de partida', 'Toque a escala de Dó começando em cada grau. Cada começo é um modo: jônio (1), dórico (2), frígio (3), lídio (4), mixolídio (5), eólio (6) e lócrio (7).'],
    ['A nota que dá a cor', 'Dórico: menor com a 6 maior. Frígio: menor com a ♭2, espanhol. Lídio: maior com a ♯4, flutua. Mixolídio: maior com a ♭7, blues e baião.', undefined, notas([50, 52, 53, 55, 57, 59, 60, 62], 0.33)],
    ['Achar a escala de origem', 'Dórico é o 2º grau. Sol dórico: de que escala maior o Sol é o segundo? Fá. Então são as notas de Fá maior, começando em Sol.']
  ], 'Lá mixolídio. Mixolídio é o 5º grau. Lá é o quinto de Ré. Use as notas de Ré maior a partir do Lá: A B C♯ D E F♯ G.'),
  'avancado.secundarios': aula('Quer que um acorde chegue com mais força? Anuncie-o com o V7 dele.', [
    ['Todo acorde pode ser casa por um segundo', 'Em Dó, G7 leva a C. Mas dá para usar o mesmo truque com os outros: o quinto grau do Dm é A, então A7 leva a Dm.', linha('C A7 Dm G7', 'I V7/II IIm V7'), blocos('C A7 Dm G7 C', 1.1)],
    ['A tabela em Dó', 'A7 chama Dm. B7 chama Em. C7 chama F. D7 chama G. E7 chama Am.'],
    ['Por que chama atenção', 'Ele traz uma nota de fora do tom. A7 tem C♯, que quer subir para o Ré. O VII grau não se usa, porque é diminuto e não serve de casa.']
  ], 'No tom de G, quero anunciar o VIm. O VIm é Em. O quinto de E é B. Uso B7: G – B7 – Em.'),
  'avancado.sub': aula('Duas trocas de acorde que surpreendem sem sair do lugar.', [
    ['SubV7: o vizinho de cima', 'G7 contém si e fá. D♭7 também: as mesmas duas notas, trocadas de papel. São a 3ª e a 7ª dos dois. Então D♭7 pode entrar no lugar de G7. Ele fica a um trítono, seis casas.', undefined, blocos('Dm7 D♭7 C7M', 1.2)],
    ['O baixo desliza', 'Dm7 – D♭7 – C7M: ré, ré bemol, dó. Desce de semitom em semitom.'],
    ['Empréstimo do menor', 'Pegue um acorde do Dó menor e ponha no Dó maior. Fm no lugar de F deixa triste. A♭ e B♭ antes de C dão um final épico.', undefined, blocos('F Fm C A♭ B♭ C', 1)]
  ], 'SubV7 de D7: seis casas acima de D: D♯, E, F, F♯, G, G♯. É G♯, que se escreve A♭7.'),
  'avancado.guia': aula('Existe um fio que passa por dentro dos acordes. Siga-o, e o solo conta a harmonia.', [
    ['Quem define o acorde', 'A 3ª diz se é maior ou menor. A 7ª diz que tipo de sétima. Essas duas são as notas-guia.'],
    ['Elas quase não andam', 'Dm7: fá e dó. G7: si e fá. C7M: mi e si. De um acorde para outro, uma fica e a outra desce meio tom.', undefined, { grupos: [[50, 60, 65], [43, 59, 65], [48, 59, 64]], passo: 1.3 }],
    ['Cercar o alvo', 'Antes da nota-guia, toque uma nota acima e uma abaixo. Chama-se enclosure, ou cerco. Cria expectativa.']
  ], 'Notas-guia de Am7: A C E G. A 3ª é C, a 7ª é G. No D7 seguinte (D F♯ A C), o C fica e o G desce para F♯.'),
  'avancado.timbre': aula('O som da guitarra é metade mão, metade equipamento. A ordem das coisas importa.', [
    ['A fila dos pedais', 'Afinador, compressor, drive, modulação, delay, reverb. Compressor iguala o volume. Drive distorce. Modulação balança. Delay repete, como eco. Reverb põe em uma sala.', linha('compressor drive modulação delay reverb', '1 2 3 4 5')],
    ['Delay no tempo da música', '60.000 dividido pelo bpm dá a duração de um tempo, em milissegundos. Vezes 0,75 dá o delay pontuado, o do worship e do U2.'],
    ['Quatro pontos de partida', 'Limpo pop: ganho baixo e reverb curto. Base rock: captador da ponte. Solo: mais médios e um pouco de delay. Ambiente: delay pontuado e reverb longo.'],
    ['Muito ganho, muito ruído', 'Abafe as cordas que não está tocando. Metade do som limpo é o que não soa.']
  ], 'Música a 100 bpm: 60.000 ÷ 100 = 600. 600 × 0,75 = 450 ms. É o tempo do delay.'),
  'worship.intensidade': aula('No worship os acordes são simples. O que emociona é a música crescer.', [
    ['O mapa de 1 a 6', 'Combinem um número para cada parte. 1 é quase nada; 6, a banda inteira.'],
    ['No violão', '1: um ataque por compasso, deixando soar. 2: pulso leve. 3 e 4: a batida pop. 5: semicolcheias, bem cheias. 6: tudo para baixo, com força.', bate('D·····DU')],
    ['Camadas', 'Os instrumentos entram um a um. Se todos começam juntos, não há para onde crescer.'],
    ['A voz na frente', 'Se ninguém entende a letra, está cheio demais. Tire elementos antes de aumentar volumes.']
  ], 'Intro 1, verso 2, refrão 4, verso 2, refrão 5, ponte cresce de 3 a 6, final 1. Só com isso a música já conta uma história.'),
  'worship.ressoam': aula('O som largo do worship vem de notas que continuam soando enquanto o resto muda.', [
    ['Família de G', 'Dedos 3 e 4 presos na casa 3 das cordas finas: G, Cadd9, Em7, D. O baixo muda, o alto fica igual.', undefined, { grupos: [[43, 47, 50, 55, 62, 67], [48, 52, 55, 62, 67], [40, 47, 50, 55, 62, 67], [50, 57, 62, 67]], passo: 1.3 }],
    ['Outro tom, mesmo brilho', 'Use o capotraste. Família de G: casa 2 soa A, casa 4 soa B, casa 5 soa C. Família de D: casa 2 soa E.'],
    ['O ciclo', 'VIm – IV – I – V, repetido quantas vezes for preciso. Em Sol: Em, C, G, D.', linha('Em C G D', 'VIm IV I V')]
  ], 'O ciclo em Ré: VIm é Bm, IV é G, I é D, V é A. Fica Bm, G, D, A.'),
  'worship.guitarra': aula('A guitarra ambiente é um tapete: a gente sente mais do que ouve.', [
    ['Pouco ganho, muito espaço', 'O tamanho não vem da distorção. Vem do delay e do reverb.'],
    ['Onde tocar', 'Duas ou três notas nas cordas 1, 2 e 3, da casa 5 para cima. Corte os graves, para não brigar com o baixo.'],
    ['Duas notas que servem para tudo', 'A tônica e a quinta do tom. Em C: dó e sol. Em G: sol e ré. Em D: ré e lá. Em A: lá e mi. Em E: mi e si.'],
    ['Volume como pincel', 'Toque com o botão de volume fechado e abra devagar. Some o ataque, e a nota nasce como um violino.']
  ], 'Tom de E: quinta de E é B. Segure mi e si nas cordas finas enquanto a banda passa pelos acordes.'),
  'worship.ensaio': aula('Um bom ensaio não é tocar tudo três vezes. É resolver o que costuma dar errado.', [
    ['A ordem', 'Passar o som. Combinar tons e intensidade. Ensaiar começos, finais e transições. E só então o repertório corrido.'],
    ['Transições', 'É onde a banda mais se perde. Combine um ciclo que todos sabem, como VIm – IV – I – V, para quando a música acaba e o momento continua.'],
    ['Cada um no seu lugar', 'O baixo toca a nota depois da barra: em D/F♯, F♯. O teclado segura a tônica e a quinta do tom. O baixo cresce assim: 1, silêncio; 2, uma nota por acorde; 3 e 4, pulso com o bumbo; 5 e 6, colcheias.']
  ], 'Tom de G, e a música acabou. O guitarrista segue em Em, C, G, D. O teclado segura sol e ré. Ninguém precisou falar nada.')
}
