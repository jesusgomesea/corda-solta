// Por que a resposta certa é a certa, nas perguntas de conceito. As de conta saem de `explicar.ts`.
// Uma por linha: pergunta || explicação. Com "lição|" na frente, vale só para aquela lição.
const TEXTO = `
Você ouve notas uma depois da outra. O que é?||Uma nota de cada vez, em fila, é melodia: é a parte que você assobia. Se soassem todas juntas, seria harmonia.
E agora, várias notas juntas?||Notas ao mesmo tempo formam harmonia: são os acordes. Melodia seria uma nota de cada vez.
Perto da ponte o som fica brilhante; perto do braço, aveludado. O que mudou?||A nota é a mesma e dura o mesmo tempo. Só a "cor" mudou, e a cor do som se chama timbre.
Monte a sequência, começando no Dó.||C é Dó, e dali segue a fila: C, D, E, F, G, A, B. As letras só começam no A porque o A é o Lá.
Ponha as cordas em ordem, da 6ª para a 1ª.||Da mais grossa para a mais fina: Mi, Lá, Ré, Sol, Si, Mi. As duas pontas são Mi.
Qual corda é a mais grossa?||Contamos da mais fina para a mais grossa: a 1ª é a fininha, embaixo, e a 6ª é a mais grossa, em cima.
A corda passou da nota. O que fazer?||A corda segura melhor a afinação quando chega à nota subindo. Por isso você solta um pouco além e sobe de novo.
A 6ª corda na casa 5 tem o mesmo som de qual corda solta?||A 6ª solta é Mi. Na casa 5 ela vira Lá, e Lá é a 5ª corda solta.
Para afinar a 2ª corda pela 3ª, aperte a casa…||As outras cordas usam a casa 5. Só da 3ª para a 2ª é a casa 4: de Sol até Si são 4 semitons, e não 5.
As duas cordas estão iguais?||Quando estão iguais, as duas notas parecem uma só. Se a segunda soa um pouco acima ou abaixo, ainda falta afinar.
Da mais longa para a mais curta.||Cada figura vale metade da anterior: 4, 2, 1, meio e um quarto de tempo.
Quantas colcheias cabem em um compasso de 4/4?||Cada tempo leva 2 colcheias, e o compasso tem 4 tempos: 4 × 2 = 8.
No 3/4, o que o 3 quer dizer?||O número de cima diz quantos tempos há em cada compasso. O de baixo é que fala da figura.
Como se conta o 6/8?||São seis colcheias em dois grupos: UM dois três, QUATRO cinco seis. O corpo sente dois balanços.
Tocar no "e", com pausa no tempo, é…||No contratempo, o número fica em silêncio e o som vem no "e". A síncope é parecida, mas começa no fraco e segura por cima do tempo forte.
Três notas no espaço de duas são uma…||Três notas iguais espremidas no lugar de duas formam a tercina: "tri-o-la".
Um tom são quantas casas?||Uma casa é um semitom. O tom é o dobro: duas casas.
Semitom ou tom?||No semitom, as duas notas quase se encostam: uma casa. No tom, a distância é o dobro, como de dó para ré.
Quantas notas diferentes existem?||São 7 naturais, de dó a si, e mais 5 do meio, com ♯ ou ♭: 12. Depois tudo se repete.
É uma oitava?||Na oitava as duas notas parecem a mesma, uma mais aguda. Se a segunda soa como outra nota, não é oitava.
A 2ª corda na casa 12 é que nota?||Na casa 12 toda corda volta ao nome dela solta, uma oitava acima. A 2ª solta é Si.
Na tablatura, a linha de cima é…||É como ver o violão deitado no colo: a corda mais fina, a 1ª, aparece em cima.
O que quer dizer 0?||O número é a casa apertada. Zero quer dizer nenhuma: a corda toca solta.
Números empilhados na mesma coluna…||Lemos da esquerda para a direita. O que está na mesma coluna acontece no mesmo instante.
No diagrama, × em cima da corda quer dizer…||× é "não toque". Corda solta que soa é o ○.
E o ○?||○ é corda solta: toque sem apertar nada. Para não tocar, o sinal é ×.
Uma barra ligando várias cordas é…||A barra mostra um dedo deitado apertando todas aquelas cordas de uma vez: a pestana.
As linhas, de baixo para cima.||As linhas pulam uma nota por vez: mi, (fá), sol, (lá), si, (dó), ré, (mi), fá.
Os espaços, de baixo para cima.||O primeiro espaço fica logo acima da linha do mi: é o fá. Dali, pulando uma por vez: fá, lá, dó, mi.
Onde apertar para o som sair limpo?||Perto do traste a corda encosta com pouca força. No meio da casa ela trasteja, e em cima dele o som abafa.
De onde vem o movimento da batida?||O punho solto é rápido e cansa pouco. Com o ombro ou o cotovelo, o braço endurece.
Sentiu formigamento na mão. O que fazer?||Formigamento é aviso do corpo. Continuar ou apertar mais pode machucar.
O que muda de E para Em?||E tem um dedo na casa 1 da 3ª corda. Tirando só ele, a terça desce e o acorde fica menor.
Em D, de que corda você começa a tocar?||A tônica de D é o Ré, que é a 4ª corda solta. As duas mais grossas não fazem parte do acorde.
Que diferença há entre C7 e C7M?||As três primeiras notas são iguais. C7 leva o si♭, a sétima menor; C7M leva o si, a sétima maior.
De E para Am, o desenho dos dedos…||Os três dedos mantêm a mesma posição entre si. Você só leva a mão uma corda para o lado.
Quantas trocas por minuto bastam para músicas lentas?||30 trocas em 60 segundos dão uma a cada 2 segundos, tempo de sobra em música lenta. Com 60 você toca com folga.
Um trecho de dois segundos trava. O que estudar?||Repetir a música toda treina o que já sai bem. O que falta são aqueles dois segundos.
Nos tempos (1, 2, 3, 4) a mão vai…||A mão é um pêndulo: desce nos números e sobe nos "e".
Em que ordem estudar uma batida nova?||Do mais simples ao mais difícil: primeiro o ritmo na fala, depois na mão, depois com um acorde, e só no fim trocando.
De que estilo é esta batida?||Só setas para cima, no "e", é reggae. Tudo para baixo é rock reto. Com baixo no 1 e acorde no 2 e no 3 é valsa. A mistura de baixo e cima é a pop.
Na valsa, o baixo cai no tempo…||O 1 é o tempo forte, e o baixo marca o forte. O acorde responde no 2 e no 3.
Monte o arpejo que sobe e desce.||Os dedos sobem do grave ao agudo, p, i, m, a, e voltam pelo caminho: m, i.
Para que serve se gravar?||Tocando, a atenção está nas mãos. Na gravação você ouve de fora e percebe o que passou.
Você tocou três vezes sem erro a 60 bpm. E agora?||Três acertos seguidos mostram que já está firme. Suba só 4: 60 + 4 = 64.
Errou duas vezes a 72 bpm. O que fazer?||Dois erros mostram que está rápido demais. Desça 8: 72 − 8 = 64.
Monte uma rotina de 30 minutos.||Aqueça primeiro, treine as partes separadas e deixe a música inteira para o fim, quando tudo já está solto.
Que nota falta no power chord?||Ele tem só tônica e quinta, às vezes com a oitava. Sem a terça, não dá para dizer se é maior ou menor.
Maior, menor ou nenhum?||Falta a terça, que é a nota da alegria ou da tristeza. O som fica neutro: power chord.
Monte a pentatônica de Lá menor.||A escala menor de Lá é A B C D E F G. Tire a 2ª, B, e a 6ª, F. Sobram A, C, D, E e G.
Quantas notas por corda ela tem?||São 12 notas em 6 cordas: duas em cada uma.
A pentatônica de Lá menor tem as mesmas notas de qual maior?||Lá menor é a relativa de Dó maior: as mesmas notas, com outro ponto de descanso.
Qual destas notas NÃO está nela?||A pentatônica de Lá menor tem A, C, D, E e G. O si e o fá ficam de fora.
Em G, Cadd9 e Em7, o que não se mexe?||Os dedos 3 e 4 ficam presos na casa 3 das duas cordas finas. Os outros é que mudam o baixo.
O sus4 troca a terça por qual nota?||O nome já diz: sus4 leva a 4ª no lugar da 3ª. Com a 2ª no lugar, seria sus2.
Depois de um sus4, o ouvido espera…||A 4ª fica suspensa e quer cair para a 3ª. Quando cai, vira o acorde maior.
O trítono tem quantos semitons?||Trítono quer dizer três tons: 3 × 2 = 6 semitons. A quarta tem 5 e a quinta, 7.
Monte a fórmula da escala maior.||Os semitons ficam entre 3 e 4 e entre 7 e 8. Por isso o S aparece na 3ª e na última posição: T T S T T T S.
Os semitons da escala maior ficam entre quais graus?||Em Dó é fácil ver: mi–fá são os graus 3 e 4, e si–dó são 7 e 8.
Que nota tem sustenido em Sol maior?||De mi para a próxima nota precisa ser um tom. Fá ficaria a só um semitom, então sobe para F♯.
Os sustenidos entram nesta ordem.||Cada novo sustenido está uma quinta acima do anterior: F, C, G, D, A.
A quinta de D é…||Conte cinco letras a partir do D: D, E, F♯, G, A.
A relativa menor começa em que grau da maior?||Em Dó maior, o Lá é a 6ª nota: dó, ré, mi, fá, sol, lá. E Lá menor é a relativa.
Maior ou menor?||A maior soa clara e alegre; a menor, escura e triste. A diferença está na terceira nota, mais baixa na menor.
Monte Lá menor harmônica.||É a menor natural com a 7ª um semitom acima: o G vira G♯. O F continua natural.
Monte Lá menor melódica.||Aqui sobem duas: a 6ª e a 7ª. F vira F♯ e G vira G♯.
Para que serve a 7ª maior da harmônica?||Com o G♯, o acorde de Mi vira E7, que puxa para Am. Com o G natural, essa vontade de voltar some.
Que tipo de acorde é?||Maior é alegre; menor, triste. O diminuto é tenso, de suspense, e o aumentado parece flutuar, sem chão.
Que acorde tem as notas G, B, D e F?||A 1ª é G. B é a terça maior e F é a sétima menor: G7. Com F♯ no lugar do F seria G7M.
O que é G/B?||Antes da barra vem o acorde; depois, a nota mais grave. É um Sol com o Si embaixo.
Em D/F♯, o contrabaixo toca…||O baixo toca sempre a nota depois da barra.
Qual linha de baixo desce passo a passo?||Olhe só os baixos: Dó, Si, Lá. São vizinhos, descendo. Nas outras, o baixo pula.
Monte a ordem do campo maior.||Em Dó: C maior, Dm e Em menores, F e G maiores, Am menor, B diminuto. A ordem é a mesma em todos os tons.
A ordem do campo maior.||Em Dó: C maior, Dm e Em menores, F e G maiores, Am menor, B diminuto. A ordem é a mesma em todos os tons.
Que cadência é esta?||Ela sai da tensão do V7 e cai no I: ponto final. Isso é a perfeita. A plagal vem do IV, e a suspensiva para no V.
E esta, a do "amém"?||O "amém" das igrejas vai do IV para o I, sem passar pelo V. É a plagal.
O trítono de G7 são as notas…||De B a F são 6 semitons: o trítono. São essas duas que pedem para resolver.
Quer cantar em B♭ usando desenhos de G. Capo na casa…||De G até B♭ são três semitons: G♯, A, B♭. Uma casa por semitom: casa 3.
Am – F – C – G descansando em Am. Qual é o tom?||Esses acordes servem para Dó maior e Lá menor. Quem decide é o descanso: se é no Am, o tom é Lá menor.
As formas, na ordem do braço.||O próprio nome é a ordem: C, A, G, E, D.
Dó maior na forma de A: a tônica fica na 5ª corda, casa…||Na 5ª corda: Lá solta, Si na 2, Dó na 3.
Dó maior na forma de E: tônica na 6ª corda, casa…||Na 6ª corda: Mi solta, Fá 1, Sol 3, Lá 5, Si 7, Dó 8.
Que nota transforma a pentatônica menor em blues?||A blue note fica entre a 4 e a 5: é a ♭5. Ela dá o "arranhado" do blues.
Sobre A7, que pentatônica soa blues?||No blues em Lá, usamos a pentatônica menor do próprio Lá. O choque da terça menor com o acorde maior é o som do estilo.
Pentatônica maior ou menor?||A maior soa ensolarada, de música country. A menor é mais séria, de rock e blues.
No pull-off, o que faz a segunda nota soar?||A palheta não toca de novo. O próprio dedo, ao sair, belisca a corda.
Como conferir se o bend chegou na nota?||Só o ouvido diz. Toque a nota-alvo antes, guarde o som e empurre até ficar igual.
O vibrato vem de um movimento…||Se o balanço não é regular, parece nervosismo. O punho consegue manter o mesmo vai e vem.
Que acordes formam o blues em Lá?||São o I, o IV e o V, todos com 7: A7, D7 e E7.
Os três acordes do blues em C:||São o I, o IV e o V, todos com 7: C7, F7 e G7.
Nos compassos 5 e 6 do blues tocamos o…||O mapa: 1 a 4, I7; 5 e 6, IV7; 7 e 8, I7; 9, V7; 10, IV7; e volta ao I7.
No compasso 5 do blues entra o…||O mapa: 1 a 4, I7; 5 e 6, IV7; 7 e 8, I7; 9, V7; 10, IV7; e volta ao I7.
No shuffle, a primeira colcheia dura…||O balanço é longo-curto: taaa-ta. A primeira ocupa dois terços do tempo, o dobro da segunda.
O que separa um solo de uma escala?||Velocidade e quantidade não contam a história. O que dá sentido é a frase pousar em uma nota do acorde.
Pergunta e resposta quer dizer…||É como conversa: você diz uma ideia em dois compassos e responde nos dois seguintes.
Os modos, na ordem dos graus.||Cada modo começa em um grau da escala maior: 1 jônio, 2 dórico, 3 frígio, 4 lídio, 5 mixolídio, 6 eólio, 7 lócrio.
Que modo tem as notas de Fá maior começando em Sol?||Sol é a 2ª nota de Fá maior, e o modo do 2º grau é o dórico.
Que modo você ouve?||Frígio tem a segunda nota coladinha na primeira: som espanhol. Dórico é menor, mas elegante. Mixolídio é alegre, com jeito de blues.
Ponha um dominante secundário antes do Dm.||Quem chama o Dm é o quinto grau dele, com 7: A7. Ele vem logo antes.
Que acorde emprestado deixa C – F – ? – C mais triste?||É o próprio F em versão menor, emprestado do Dó menor. O lá desce para lá♭ e depois para o sol do C.
O final épico em Dó.||A♭ e B♭ são emprestados do Dó menor. Eles sobem em degraus de um tom até a casa: A♭, B♭, C.
Dois dominantes separados por um trítono têm em comum…||G7 tem si e fá; D♭7 também. A 3ª de um é a 7ª do outro.
Cercar a nota-alvo (enclosure) é…||Você passa por uma nota de cada lado antes de chegar: cria expectativa, como dar a volta na porta antes de entrar.
Monte a ordem mais comum.||Primeiro iguala (compressor), depois distorce (drive), depois balança (modulação), e por fim repete e põe na sala (delay e reverb).
Com muito ganho, o que mais ajuda a limpar o som?||O ganho aumenta tudo, também o barulho das cordas soltas. Abafar as que não tocam resolve na origem.
Do mais vazio ao mais cheio.||Conte os ataques: um por compasso, depois um pulso, a batida pop, as semicolcheias e, no fim, tudo para baixo com força.
Intensidade 1 no violão é…||1 é quase nada: um toque e silêncio em volta. Assim sobra espaço para crescer até o 6.
Ninguém entende a letra. O que fazer?||O problema é excesso. Subir volumes só aumenta a disputa; tirar elementos abre lugar para a voz.
O que dá o som "aberto" desses acordes?||Algumas notas agudas continuam soando enquanto o baixo muda. É essa cola que dá o brilho.
De onde vem o tamanho do som?||Ganho alto deixa o som sujo, e não grande. Quem cria espaço são o reverb e o delay.
Onde a guitarra ambiente costuma ficar?||Nas cordas finas, da casa 5 para cima, ela não briga com o baixo nem com o violão.
Para não embolar com o baixo, corte…||Os graves são do baixo. Se a guitarra também os ocupa, os dois viram uma massa só.
Que trechos merecem mais repetição no ensaio?||O meio da música costuma sair. A banda se perde é na hora de começar, acabar e passar de uma para outra.
Monte o ensaio.||Primeiro todos se ouvem, depois combinam, depois treinam os pontos difíceis. O repertório corrido fica para o fim.
O baixo segue que nota em D/F♯?||O baixo toca a nota depois da barra.
Que notas o teclado pode segurar sob todos os acordes do tom?||A tônica e a quinta combinam com quase todos os acordes da família. Terça e sétima brigariam com alguns.
O Dó fica à esquerda de qual grupo?||Ache duas pretas juntas: a branca colada à esquerda delas é o Dó. À esquerda das três fica o Fá.
E o Fá?||Ache três pretas juntas: a branca colada à esquerda delas é o Fá. À esquerda das duas fica o Dó.
Que nota fica no meio das duas pretas?||Dó à esquerda das duas pretas, Ré no meio, Mi à direita.
De uma tecla para a vizinha, contando as pretas, é…||A menor distância do teclado é o semitom. O tom já são duas teclas.
Onde NÃO há tecla preta no meio?||Entre mi e fá e entre si e dó as brancas são vizinhas de verdade. Em todas as outras há uma preta no meio.
Uma oitava tem quantos semitons?||Conte todas as teclas, brancas e pretas, de um Dó ao próximo: 12. São 8 só quando você conta as brancas.
O Dó central é…||Há vários Dós no teclado. O central é o que fica mais perto do meio, na sua frente.
Quantas semínimas cabem em uma semibreve?||A semibreve dura 4 tempos, e cada semínima dura 1.
tempo.compasso|Que compasso é este?||O grave volta depois de três batidas: um, dois, três. É 3/4, a valsa.
pulso.tempo|Que compasso é este?||O grave volta depois de três batidas: um, dois, três. É 3/4, a valsa.
E este?||Conte até o grave voltar: um, dois, três, quatro. É 4/4.
Na valsa, o que a mão esquerda toca no tempo 1?||A esquerda faz a nota grave no 1. O acorde vem no 2 e no 3, com a direita.
Em que ordem juntar as mãos?||Cada mão precisa saber a parte dela antes. Só então junte, devagar, e por último na velocidade.
Direita: 1, 2, "e", 3. Esquerda: 1 e 3. Onde elas caem juntas?||Procure o que aparece nas duas listas: o 1 e o 3. No 2 e no "e", só a direita toca.
As linhas da clave de Fá, de baixo para cima.||Na clave de Fá tudo muda de lugar. A 4ª linha é o fá, e as cinco são sol, si, ré, fá, lá.
O Dó central, na clave de Fá, fica…||Os graves moram dentro da clave de Fá. O Dó central é agudo para ela, e por isso fica acima.
A nota passou de uma linha para o espaço logo acima. O que fazer?||Linha para espaço vizinho é um passo. Subiu na folha, vá para a próxima branca à direita.
De uma linha para a linha seguinte são…||Entre duas linhas há um espaço, que também é nota. Por isso você pula uma tecla.
Que clave a mão esquerda lê, em geral?||A esquerda toca os graves, e a clave dos graves é a de Fá. A de Sol é da direita.
Que clave guia essa mão?||A esquerda toca os graves, e a clave dos graves é a de Fá. A de Sol é da direita.
A altura certa do banco deixa o antebraço…||Com o antebraço na altura das teclas, o punho fica reto. Alto ou baixo demais, ele dobra e cansa.
Com que parte do dedo tocar?||A ponta, com o dedo curvo, tem força e controle. O dedo esticado escorrega e cansa.
O punho deve ficar…||Punho travado ou caído aperta os tendões. Solto e na altura da mão, a força passa.
Sentiu dor no punho. E agora?||Dor é aviso. Continuar ou apertar mais pode machucar de verdade.
O que esta melodia faz?||Compare cada nota com a anterior: a mesma é repetição; a tecla ao lado é passo; mais longe é salto.
Qual destes sons é o baixo?||Baixo é o som grave. O primeiro é grave, e o segundo, agudo.
Que dedos da mão direita tocam a tríade?||As teclas ficam uma sim, uma não. Os dedos também: 1, 3 e 5.
O que muda de C para Cm?||Só a terça, a nota do meio, muda: o mi desce para mi♭. Dó e sol ficam.
Ponha na ordem que você ouviu na explicação.||A sequência é C, G, Am, F. Ouça os baixos: dó, sol, lá, fá.
De C para Am, quantas notas ficam iguais?||C tem dó, mi e sol. Am tem lá, dó e mi. O dó e o mi estão nos dois.
Quando olhar para o próximo acorde?||Se você só olha depois de soltar, a música para. O olho vai na frente da mão.
Dedos da mão direita na escala de Dó, subindo.||Depois do 3 o polegar passa por baixo: 1, 2, 3 e recomeça 1, 2, 3, 4, 5.
Na direita, depois do dedo 3 no Mi, quem toca o Fá?||O polegar passa por baixo e pega o Fá. Com o 4, faltariam dedos para chegar ao Dó.
Na esquerda, subindo, que dedo passa por cima do polegar?||Você já usou 5, 4, 3, 2, 1. Faltam três notas, então o 3 passa por cima: 3, 2, 1.
Na escala de Fá, quantos dedos antes de passar o polegar?||Com 4 dedos, o polegar cai no dó, uma branca. Com 3, ele cairia no si♭, uma preta, o que é incômodo.
Que preta aparece em Sol maior?||De mi para a próxima nota precisa ser um tom: F♯. Com o fá natural seria só um semitom.
Monte um estudo de 20 minutos.||Comece leve, treine as partes e o trecho difícil enquanto está descansado, e termine com a música.
Um compasso sempre trava. O que estudar?||Tocar tudo de novo repete o tropeço. Isole só aquele compasso, devagar.
Acertou três vezes a 60 bpm. E agora?||Suba pouco: 60 + 4 = 64. Pular para 100 traz os erros de volta.
Na 1ª inversão, a nota mais grave é…||A tônica foi para cima, e quem sobrou embaixo foi a segunda nota do acorde, a terça.
Inverter muda o nome do acorde?||O nome vem das notas, e elas são as mesmas. Só a ordem mudou.
De C (dó, mi, sol) para F, que nota não sai do lugar?||F tem fá, lá e dó. O dó é o único que está nos dois.
De C para G, qual nota os dois têm?||C tem dó, mi e sol. G tem sol, si e ré. Só o sol aparece nos dois.
De C para Am, que nota muda?||C tem dó, mi e sol; Am tem lá, dó e mi. O dó e o mi ficam, e o sol sobe para o lá.
Os acordes andam pouco ou pulam?||Quando andam pouco, os sons parecem ligados. Quando pulam, o agudo dá saltos grandes de um para o outro.
Em G/B, a mão esquerda toca…||A nota depois da barra é a do baixo, na esquerda.
Em D/F♯, a direita toca o acorde de…||Antes da barra está o acorde, D. O F♯ é só o baixo.
Faça o baixo descer: dó, si, lá, sol.||Olhe o baixo de cada um: C é dó, G/B é si, Am é lá, G é sol.
C/E e C na 1ª inversão têm em comum…||Nos dois, a nota mais grave é o mi, a terça.
Um tom são quantas teclas, contando as pretas?||Uma tecla à frente é o semitom. O tom são duas.
Que acorde puxa para Am?||A quinta nota de Lá é Mi. Com o sol♯, ele vira E7 e puxa para Am. G7 puxa para C.
tons.funcoes|Parece que acabou?||Terminou em C, o I: a casa. Por isso soa como ponto final.
tons.funcoes|E agora?||Parou em G, o V, que é tensão. Fica uma pergunta no ar.
Junto ou arpejado?||Junto, as notas soam de uma vez. Arpejado, uma depois da outra.
Que clima o arpejo costuma dar?||Uma nota por vez cria movimento sem peso.
A cantora entrou. O que o teclado faz?||A voz é a estrela. Se o teclado enche tudo, a letra some.
Na balada, a tônica cai em…||A tônica é o baixo, na esquerda, e marca os tempos mais fortes: 1 e 3.
A troca de pedal, em ordem.||O pé sobe no instante em que o acorde novo soa, para apagar o antigo, e pisa de novo para segurar o novo.
Quando trocar o pedal?||Sem trocar, o acorde antigo se mistura ao novo. Por isso é a cada mudança.
Onde o som embola mais?||Os sons graves duram mais e se atropelam. No agudo a mistura incomoda menos.
O som ficou sujo. O que tentar primeiro?||A sujeira vem de acordes somados. Trocar o pedal mais vezes limpa na hora.
setimas.tres|Qual você ouve?||7M é macio, sonhador. 7 é inquieto, pede para seguir. m7 é aveludado, um pouco triste.
montagem.setimas|Qual você ouve?||7M é macio, sonhador. 7 é inquieto, pede para seguir. m7 é aveludado, um pouco triste.
aberturas.nonas|Qual você ouve?||C é o simples, com três notas. Cadd9 tem uma nota de brilho a mais. Csus4 fica no ar, esperando resolver.
Que notas dão a tensão de G7?||São si e fá: o si quer subir para dó e o fá quer descer para mi.
Que nota pode sair primeiro?||A terça diz se é maior ou menor, e a sétima diz o tipo. A quinta justa não muda o caráter: pode sair.
II – V – I em Dó.||Na família de Dó, o II é Dm7, o V é G7 e o I é C7M.
A 9ª de C é…||A 9 é a 2, uma oitava acima. A 2ª nota de Dó é Ré.
A 9ª de F é…||A 9 é a 2, uma oitava acima. A 2ª nota de Fá é Sol.
Que nota sai no sus4?||A 4ª entra no lugar da terça. Tônica e quinta ficam.
Aberto ou fechado?||Fechado, as notas estão grudadas. Aberto, há espaço entre elas, e o som parece mais largo.
Que intervalo soa limpo nos graves?||Lá embaixo, notas próximas embolam. Quinta e oitava estão longe o bastante.
Há um baixista tocando. A mão esquerda…||Dois instrumentos no mesmo grave brigam. Deixe esse lugar para ele.
Chame o Am com o V7 dele.||O quinto grau de Lá é Mi: E7. Ele vem logo antes do Am.
Que preta o A7 traz para o tom de Dó?||A7 é lá, dó♯, mi e sol. O dó♯ não existe em Dó maior e puxa para o ré.
De F para Fm, que nota muda?||F é fá, lá, dó. Para ficar menor, desce a terça: o lá vira lá♭.
O terceiro acorde é F ou Fm?||Compare com o segundo acorde, que é F. Se ficou igual, é F; se escureceu, é Fm.
A nota que dá a cor do lídio é…||O lídio é a escala maior com a 4ª um semitom acima. ♭2 é do frígio, e ♭7, do mixolídio.
O mixolídio é a escala maior com…||É a maior com uma nota mudada: a 7ª desce. A 4ª aumentada é a marca do lídio.
A escala de blues de Dó.||A fórmula é 1 ♭3 4 ♭5 5 ♭7: C, E♭, F, G♭, G, B♭. O E natural e o A não entram.
Silêncio no improviso é…||Quem fala sem parar não é entendido. A pausa separa as ideias.
O som da banda embolou. O teclado deve…||Embolar é ter gente demais no mesmo lugar. Tirar graves e tocar menos abre espaço.
Faça a música crescer.||Vá somando aos poucos. Se as duas mãos entram cheias no começo, não há para onde crescer.
O caminho do som.||O ar sai dos pulmões, faz vibrar as pregas vocais e ganha corpo na garganta e na boca.
O que acontece com as pregas vocais no agudo?||É como um elástico: esticado, vibra mais rápido e soa mais agudo.
Uma mesma nota soa diferente em "a" e em "u". O que mudou?||A altura é a mesma. O que mudou foi o espaço por onde o som passa: a forma da boca.
O som subiu ou desceu?||Subiu quando o segundo som é mais agudo, mais "fino". Desceu quando é mais grave, mais "grosso".
voz.funciona|E agora?||Subiu quando o segundo som é mais agudo, mais "fino". Desceu quando é mais grave, mais "grosso".
Doeu ao cantar. O que fazer?||Cantar não dói. Dor é sinal de força demais, e sussurrar também força.
Rouquidão por mais de 15 dias:||Rouquidão que não passa precisa ser examinada por quem enxerga as pregas vocais: o otorrinolaringologista.
Quando beber água?||A água leva horas para hidratar o corpo por dentro. Por isso conta o dia todo, e não só o gole antes de cantar.
Um bom dia de ensaio.||Como no esporte: aquecer, fazer e descansar.
Vozes femininas, da mais aguda à mais grave.||Soprano é a mais aguda, contralto a mais grave, e a mezzo, "meio" em italiano, fica entre as duas.
Vozes masculinas, da mais aguda à mais grave.||Tenor é a mais aguda, baixo a mais grave, e o barítono fica entre os dois.
Tessitura é…||Alcançar uma nota é extensão. Cantar bem e sem esforço é tessitura.
A música ficou aguda demais. O melhor é…||Forçar machuca. Baixar o tom mantém a música igual, só que no seu lugar.
Suba a escada.||A ordem é sempre dó, ré, mi, fá, sol, lá, si.
Descendo, que nota vem depois de sol?||Descendo, a escada anda ao contrário: si, lá, sol, fá, mi, ré, dó.
A escada subiu ou desceu?||Se cada nota soa mais aguda que a anterior, subiu. Se soa mais grave, desceu.
Passo ou salto?||No passo, a segunda nota é vizinha e quase não se afasta. No salto, o som dá um pulo.
De dó para mi é…||Entre dó e mi existe o ré, que foi pulado. Se pulou alguma, é salto.
O que ajuda a acertar um salto?||A voz segue o ouvido. Quem já ouviu a nota por dentro chega nela; força e escorregão não ajudam.
De mi para fá é…||É um dos dois degraus curtos da escala. O outro é de si para dó.
Baixar o tom da música muda…||A melodia inteira desce junto, com o mesmo desenho. A letra e a velocidade ficam.
A melodia descansou no fim?||Se terminou no dó, a casa, parece ponto final. Se parou em outra nota, dá vontade de continuar.
A valsa conta até…||Um, dois, três, um, dois, três: a valsa gira em três.
O pulso de uma música é…||É aquilo que o pé marca sozinho. Letra e volume mudam; o pulso continua.
Aprender uma letra.||Primeiro o ritmo, falando. Depois as notas, sem letra. Por último, as duas coisas juntas.
Onde a sílaba forte costuma cair?||A força da palavra casa com a força da música. Trocadas, a palavra soa torta.
Trocou as palavras de lugar com o ritmo. O que treinar?||O problema é de ritmo, e não de nota. Falar a letra com o pulso resolve isso separado.
"Quando a noite chega / eu volto a cantar." Onde respirar?||Ali a ideia acaba, como em uma vírgula. Respirar em outro lugar corta a frase.
O ar acaba antes do fim da frase. O que fazer?||Melhor uma respiração a mais, planejada, do que chegar ao fim sem ar e desafinar.
Um bom sinal para marcar a respiração na letra:||Na hora de cantar a gente esquece. O sinal no papel lembra por você.
No agudo, o queixo deve…||Levantar o queixo estica o pescoço e aperta a garganta, justo quando ela precisa de espaço.
Os joelhos ficam…||Joelho travado endurece as costas e a barriga, e a respiração sente.
O que solta o maxilar?||O bocejo abre e relaxa. Apertar os dentes faz o contrário.
Preparar o corpo, dos pés para cima.||É só subir pelo corpo: pés, joelhos, ombros, queixo.
Ao inspirar para cantar, a barriga…||O diafragma desce e empurra a barriga para fora. Se ela entra, o ar ficou no peito.
O que o diafragma faz quando você inspira?||Ele desce para dar lugar ao ar nos pulmões. Ao soltar o ar, sobe.
Os ombros subiram ao respirar. Sinal de…||Se os ombros sobem, o ar está indo só para a parte alta do peito. A barriga é que deve se mexer.
Ficou tonto no exercício. O que fazer?||A tontura vem de ar demais, rápido demais. Respirar mais fundo pioraria.
Apoio é…||Apertar a garganta e cantar alto não são apoio. É a saída do ar bem dosada.
O "sss" começou forte e morreu. O que faltou?||O ar foi quase todo no começo. Dividido por igual, o "sss" fica do mesmo jeito até o fim.
A ordem de quem afina.||Primeiro o ouvido, depois a imaginação, depois a voz. Corrigir vem por último, comparando.
Homem e mulher cantam a mesma melodia juntos. Em geral, as vozes ficam…||A voz masculina costuma ser cerca de uma oitava mais grave. É a mesma nota, em outra altura.
A nota cai no fim da frase. A causa mais comum é…||Quando o ar acaba, a nota perde o sustento e desce. Guarde ar para o fim.
Segurando a nota, a altura sobe e a garganta aperta. Tente…||O aperto estica as pregas e faz a nota subir. Soltando o maxilar, ela volta ao lugar.
A nota ficou firme ou caiu?||Compare o começo com o fim. Se o fim soa um pouco mais grave, ela caiu.
Você está um pouco abaixo da nota. O que fazer?||A altura não vem do volume. Imaginar a nota mais no alto faz a voz subir.
As cinco notas, descendo.||É a subida ao contrário: sol, fá, mi, ré, dó.
Até onde subir no aquecimento?||Aquecer é preparar, e não testar o limite. Doeu ou apertou, passou do ponto.
Que volume usar para aquecer?||A voz fria se machuca com volume. E o sussurro também força.
Que nota da escala mais costuma sair baixa?||O si fica a só um semitom do dó, e a voz costuma parar antes. Pense nele alto.
Onde estão os semitons?||São os dois degraus curtos da escada: mi–fá e si–dó. Os outros são de um tom.
Ouça a escada desde o dó. Em que nota ela parou?||Conte os degraus enquanto ouve: dó 1, ré 2, mi 3, fá 4, sol 5, lá 6.
Escala ou arpejo?||A escala anda de vizinha em vizinha. O arpejo dá pulos entre as notas do acorde.
As notas do acorde de Dó.||Pule de uma em uma: dó, (ré), mi, (fá), sol. O fá fica de fora.
Que registro você usa para falar, em geral?||A fala da maioria das pessoas é na voz de peito. A de cabeça aparece quando se imita uma coruja.
Mão no peito: ela vibra mais no…||As notas graves, na voz de peito, fazem o peito vibrar. No agudo a sensação sobe para o rosto.
A voz quebra quando sobe. O que tentar?||Empurrar aumenta a quebra. Mais leve, a voz troca de registro sem tropeçar.
Que exercício ajuda a passar sem travar?||Com os lábios vibrando não dá para apertar a garganta. Gritar faz o contrário.
Ligar os registros.||Do mais fácil, que não deixa apertar, ao mais difícil, que é a letra de verdade.
Na voz mista, o pescoço fica…||Se o pescoço endurece, é força, e não mistura.
Que som ajuda a começar?||O "nei" falado já traz clareza e leveza juntas. O grito força, e o sussurro não tem corpo.
A voz ficou rouca depois do treino. Isso quer dizer…||Rouquidão é cansaço das pregas, e não sinal de progresso.
Em "coração", na nota longa do fim, você segura…||Só a vogal sustenta o som. O "ç" e o "r" são consoantes, curtas.
Quando fechar a consoante final?||Fechando cedo, a nota acaba antes da hora. Deixe-a para o último instante.
O "i" agudo sai apertado. Tente…||O "i" fecha a boca. Abrindo um pouco, sobra espaço, e quem ouve continua entendendo "i".
As vogais, da boca mais aberta à mais fechada, com os lábios arredondando.||Diga devagar no espelho: a, ó, ô, u. A boca vai fechando.
Ninguém entendeu a letra. O primeiro ajuste é…||Quem dá o sentido da palavra são as consoantes. Volume não deixa a fala mais clara.
O "s" ficou chiando no microfone. Tente…||O chiado vem do jato de ar do "s". Mais curto e um pouco de lado, ele não bate direto.
O "p" estoura no microfone porque…||Ponha a mão na frente da boca e diga "p": você sente o sopro. O microfone também.
Trabalhar a dicção.||Do falado ao cantado, e do exagerado ao natural.
musica|Faça a música crescer.||Cada parte um pouco mais cheia que a anterior, e o ponto alto fica para o último refrão.
Ao cantar baixinho, a nota tende a…||Com pouco som, a gente relaxa o apoio sem perceber, e a nota desce.
De onde deve vir o volume?||Garganta apertada dá grito e rouquidão. Ar firme e boca aberta dão volume.
Terça maior tem quantos semitons?||De dó a mi: dó♯, ré, ré♯, mi. São 4. A menor tem 3.
Antes de um salto grande para cima…||A nota de cima precisa de espaço e ar prontos. Queixo erguido aperta a garganta.
Cantar a oitava de uma nota é cantar…||Dó e o dó de cima têm o mesmo nome e se misturam. Só a altura muda.
O refrão aperta a garganta. O que fazer?||O problema é a altura. Cantar mais forte aumenta o aperto; baixar o tom resolve.
O verso ficou grave demais e some. O que fazer?||A nota está abaixo do seu conforto. Subindo o tom, ela volta para onde a voz soa.
Que parte testar primeiro?||Se a parte mais aguda couber, o resto costuma caber.
Aprender uma música.||Uma coisa por vez: ouvido, ritmo, notas, letra e, no fim, emoção.
Uma frase sempre desafina. O que estudar?||Repetir a música toda repete o erro. Isole a frase, devagar e sem letra.
Por que cantar sem a letra?||Sem as palavras, a atenção fica toda na altura das notas.
Sua voz gravada parece estranha porque…||Ao cantar, você ouve também a vibração dos ossos, que deixa a voz mais grave. A gravação só tem o som do ar.
"Eu nunca mais voltei." Para mostrar arrependimento, uma boa palavra para destacar é…||É no "nunca" que está o peso da frase. Destacar o "eu" contaria outra história.
Quantas palavras destacar em uma frase?||Se todas são destacadas, nenhuma se destaca.
Preparar a interpretação.||Primeiro entender, depois escolher para quem e o que destacar. Cantar vem por último.
Um silêncio antes da palavra importante…||A pausa cria expectativa, e quem ouve presta atenção no que vem.
Uma voz ou duas?||Uma voz soa como uma linha. Aqui há duas alturas ao mesmo tempo, separadas por uma terça.
Soou o acorde e depois uma nota dele. Qual?||A 1ª é a mais grave das três, a 3ª é a do meio e a 5ª, a mais aguda. Compare com a sequência que tocou.
A melodia é dó, ré, mi, fá. Monte a terça acima.||Suba dois degraus em cada: dó→mi, ré→fá, mi→sol, fá→lá.
Aprender a segunda voz.||Primeiro firme na sua linha, depois com a melodia chegando aos poucos, até não precisar mais de ajuda.
Você não ouve a pessoa ao lado. O que fazer?||Se você só se ouve, está cobrindo os outros.
O que o grupo combina para soar junto?||Com a mesma vogal e o mesmo final de palavra, várias vozes parecem uma.
Você sempre cai na melodia. O melhor treino é…||Quando a sua linha está decorada, a melodia deixa de puxar.
O vibrato saudável vem de…||Tremer o queixo ou dar socos com a barriga imita o vibrato, mas com tensão. O de verdade aparece na voz solta.
Onde ele costuma soar bem?||A onda precisa de tempo para aparecer. Em nota curta, só parece tremor.
Nota reta ou balançando?||A reta fica parada no mesmo lugar. Balançando, ela oscila um pouco para cima e para baixo.
A pentatônica de Dó, que serve de base.||São cinco notas: tire o fá e o si da escala. Ficam dó, ré, mi, sol, lá.
Melisma embolado é sinal de…||Se as notas não saem separadas devagar, rápido elas viram um borrão.
Quantos enfeites pôr na música?||Enfeite em tudo cansa e esconde a letra.
Uma nota ou melisma?||Se a voz passeia por várias alturas, é melisma. Se fica parada, é uma nota só.
Imitar outros cantores serve para…||Copiando, você descobre o que cada um faz com ar, vogal e tempo. Depois usa do seu jeito.
O drive ardeu a garganta. O que fazer?||Ardor quer dizer que está raspando no lugar errado. Insistir machuca.
Atrasar um pouco a letra, sobre um pulso firme, soa…||Como em uma conversa, as palavras não caem todas no tique-taque. O pulso firme é que segura.
Na nota mais forte, o microfone…||O som já sai mais alto. Afastando um pouco, o volume fica parecido e não estoura.
Apitou. A primeira coisa é…||O apito é o microfone ouvindo a caixa. Tapar com a mão costuma piorar.
Tapar a cabeça do microfone…||A mão muda o jeito como ele capta: o som fica abafado, e a microfonia, mais fácil.
Longe demais, a voz fica…||Ao se afastar, ele capta menos da sua voz, e os graves são os primeiros a sumir.
Você não se ouve no palco. O que pedir?||O retorno é a caixa virada para você. Com mais voz nele, ninguém precisa gritar.
O que combinar com a banda antes de começar?||É no tom, na velocidade e no final que a banda se perde.
A banda está em G e você quer meio tom abaixo. Fica em…||Meio tom é um semitom: a nota logo abaixo do Sol é F♯. F seria um tom inteiro.
Quinta repetição do refrão no ensaio. Como cantar?||A voz tem um limite por dia. Marcando leve, ela chega inteira na passada para valer.
O dia do show.||O sono vem antes de tudo. Depois aquecer, cantar e, no fim, desaquecer.
No intervalo, o melhor é…||Conversar alto em lugar barulhento cansa tanto quanto cantar. Pigarrear irrita.
Quem procurar para cuidar da técnica no dia a dia?||O professor cuida do canto, e o fonoaudiólogo, da voz. O técnico cuida do som da sala.
`
export const PORQUES = new Map(TEXTO.trim().split('\n').map((l) => { const [p, t] = l.split('||'); return [p, t] as const }))

/** O que quer dizer cada resposta de conceito, para explicar a que foi escolhida. */
const TERMOS = `
Harmonia||são várias notas ao mesmo tempo
Melodia||são notas uma depois da outra
Timbre||é a cor do som
O timbre||é a cor do som
Intensidade||é a força: forte ou fraco
Altura||é grave ou agudo
A altura||é grave ou agudo
Duração||é por quanto tempo o som fica
A duração||é por quanto tempo o som fica
O ritmo||é a organização no tempo
síncope||é começar no tempo fraco e segurar por cima do forte
tercina||são três notas no espaço de duas
contratempo||é tocar no "e", com silêncio no número
Reggae||toca só no "e", para cima
Rock reto||é tudo para baixo
Valsa||tem três tempos, com o baixo no 1
Pop universal||mistura setas para baixo e para cima
Maior||soa clara e alegre
Menor||soa escura e triste
Diminuto||soa tenso, de suspense
Aumentado||parece flutuar
Semitom||é a menor distância, uma casa ou tecla
Tom||são dois semitons
Passo||é ir para a nota vizinha
Salto||é pular uma ou mais notas
Arpejo||são as notas do acorde, em saltos
Escala||anda de vizinha em vizinha
Peito||é a voz da fala, mais grave
Cabeça||é a voz leve do agudo
Falsete||é agudo, leve e com mais ar
Dórico||é menor com a 6ª maior
Frígio||tem a segunda nota coladinha na primeira
Mixolídio||é maior com a 7ª menor
3/4||tem três tempos
4/4||tem quatro tempos
2/4||tem dois tempos
6/8||tem dois grupos de três
`
export const TERMO = new Map(TERMOS.trim().split('\n').map((l) => { const [p, t] = l.split('||'); return [p, t] as const }))
