// Teoria do curso de canto, com texto próprio. Saúde da voz: só orientação geral e prudente.
import { aula, bate, linha, notas, type Aula } from './aula'

const ESCALA = [60, 62, 64, 65, 67, 69, 71, 72]
export const TEORIA_CANTO: Record<string, Aula> = {
  'voz.funciona': aula('Sua voz é um instrumento que mora em você. Entender como ele funciona evita força e dor.', [
    ['1. O ar', 'Tudo começa nos pulmões. Eles mandam o ar para cima, como o sopro em uma flauta.'],
    ['2. A vibração', 'No pescoço, o ar passa por duas dobrinhas, as pregas vocais. Elas vibram, e nasce o som. Ponha a mão no pescoço e diga "zzz": é isso que você sente.'],
    ['3. O espaço', 'A garganta e a boca dão corpo ao som. Mude o formato da boca, de "a" para "u", e a mesma nota muda de cor.'],
    ['Grave e agudo', 'Pregas esticadas vibram mais rápido: agudo. Soltas, mais devagar: grave. É como esticar um elástico. Se o segundo som ficou mais agudo, ele subiu. Se ficou mais grave, desceu.', undefined, notas([48, 72], 1)]
  ], 'Cante "aaa" e vá fechando a boca até "uuu", sem mudar a nota. O que mudou foi só o espaço.'),
  'voz.cuidado': aula('Violão quebrado a gente troca. Voz, não. Por isso, cuidado vem antes de técnica.', [
    ['Antes de cantar', 'Beba água aos poucos ao longo do dia; na hora não dá tempo de fazer efeito. Durma bem. Aqueça de 5 a 10 minutos, leve.'],
    ['Depois', 'Descanse a voz. Fale pouco e no volume normal. Sussurrar parece descanso, mas também pode forçar.'],
    ['Pigarro', 'Pigarrear bate uma prega na outra e irrita. Prefira um gole de água, ou engolir.'],
    ['Quando parar', 'Cantar não dói. Dor, ardência ou rouquidão: pare. Rouquidão por mais de 15 dias é caso de otorrinolaringologista, o médico da garganta.']
  ], 'Ensaio às 20h. À tarde, água. Às 19h50, aquecer leve. Depois do ensaio, conversa baixa e pouca.'),
  'voz.tipos': aula('Não existe voz melhor: existem lugares diferentes onde cada uma se sente bem.', [
    ['Os nomes', 'Vozes femininas, da mais aguda à mais grave: soprano, mezzo-soprano, contralto. Masculinas: tenor, barítono, baixo.', undefined, notas([72, 67, 60, 57, 52, 45], 0.6)],
    ['Extensão', 'É tudo o que você alcança, da nota mais grave à mais aguda, mesmo com esforço.'],
    ['Tessitura', 'É a parte onde você canta com conforto. É ela que importa para escolher músicas.'],
    ['E se a música não couber?', 'Muda-se o tom: a música inteira sobe ou desce. Cantor profissional faz isso sempre. E não tenha pressa de se dar um nome: a voz muda com o estudo.']
  ], 'Você alcança aquela nota aguda, mas o pescoço aperta. Ela está na sua extensão, e não na sua tessitura. Baixe o tom.'),
  'ouvido.solfejo': aula('Dar nome às notas ajuda a voz a encontrá-las, como dar nome às ruas ajuda a andar na cidade.', [
    ['Uma escada', 'Dó, ré, mi, fá, sol, lá, si. Cada nota é um degrau mais agudo: a escada subiu. Depois do si, vem outro dó, mais alto.', undefined, notas(ESCALA, 0.45)],
    ['Descendo', 'De volta: dó, si, lá, sol, fá, mi, ré, dó. Treine também de trás para a frente.', undefined, notas([...ESCALA].reverse(), 0.45)],
    ['Cante o nome', 'Cantar a nota dizendo o nome dela se chama solfejo.'],
    ['Como o aplicativo ouve', 'Ele toca a nota, espera acabar e escuta você. Pode cantar mais grave ou mais agudo: vale a mesma nota em qualquer altura.']
  ], 'Que nota vem depois de mi, subindo? Dó, ré, mi, fá. E descendo, depois de sol? Sol, fá.'),
  'ouvido.passos': aula('Toda melodia é feita de passos e saltos. Perceber qual é qual é meio caminho para afinar.', [
    ['Passo', 'Ir para a nota vizinha: dó, ré. O som quase não se afasta.', undefined, notas([60, 62, 60], 0.6)],
    ['Salto', 'Pular uma ou mais notas: de dó para mi, para sol. O som dá um pulo.', undefined, notas([60, 64, 60, 67], 0.6)],
    ['Como acertar um salto', 'Imagine a nota de chegada antes de cantar. Quem pula sem olhar tropeça. Não escorregue até ela nem empurre com volume.']
  ], 'De dó para fá: pulou ré e mi. É salto. De mi para fá: é vizinha. É passo.'),
  'ouvido.tom': aula('Duas palavras parecidas confundem todo mundo: "um tom" de distância e "o tom" da música.', [
    ['Semitom e tom, a distância', 'Semitom é o menor degrau, como de mi para fá ou de si para dó. Tom é o dobro, como de dó para ré.', undefined, { grupos: [[64], [65], [64], [60], [62], [60]], passo: 0.6 }],
    ['O tom da música', 'É a nota de casa, onde ela descansa. Cante o fim de "Parabéns": a última nota é a casa.', undefined, notas([67, 65, 64, 62, 60], 0.5)],
    ['Mudar o tom', 'É levar a música inteira para cima ou para baixo. O desenho é o mesmo; todas as notas mudam por igual.', undefined, { grupos: [[60], [62], [64], [60], [57], [59], [61], [57]], passo: 0.45 }]
  ], 'Se a melodia para no ré, em uma música em dó, fica uma sensação de "e aí?". Ela não chegou em casa.'),
  'pulso.tempo': aula('Quem canta também é percussão. A voz precisa cair no lugar certo.', [
    ['O pulso', 'É a batida regular que faz o pé mexer. Continua até nas pausas.', bate('T·T·T·T·')],
    ['O compasso', 'O pulso se agrupa. UM, dois, três, quatro é 4/4, do pop. UM, dois, três é 3/4, da valsa. O UM é mais forte.', undefined, { grupos: [[48], [64, 67], [64, 67], [48], [64, 67], [64, 67]], passo: 0.45 }],
    ['A letra é livre', 'Uma sílaba pode durar vários pulsos. E várias sílabas podem caber em um só.']
  ], 'Ouça uma música e bata o pé. Conte até o acento forte voltar. Três? Valsa. Quatro? Quase todo o resto.'),
  'pulso.silabas': aula('Antes de cantar, fale. O ritmo da letra vem primeiro.', [
    ['O "e"', 'Entre uma batida e outra existe o "e": um e dois e três e quatro e. Ali cabe mais uma sílaba.', bate('TTTTTTTT')],
    ['Falar no ritmo', 'Bata o pulso com a mão e fale a letra em cima, sem notas. Só depois cante sem a letra. Por fim, junte os dois.'],
    ['Sílaba forte, tempo forte', 'Em "canto", a força está em "can". Ela gosta de cair no tempo forte. Trocada, a palavra soa estranha.']
  ], '"Can-tar é bom", uma sílaba por batida: can (1), tar (2), é (3), bom (4).'),
  'pulso.respirar': aula('Respirar no lugar certo é tão importante quanto cantar a nota certa.', [
    ['Como quem fala', 'Ninguém respira no meio de uma palavra. Respire onde a frase acaba, onde haveria uma vírgula.'],
    ['Marque na letra', 'Ponha um traço ou uma vírgula onde vai respirar. Decida antes; na hora, a gente esquece.'],
    ['Faltou ar?', 'Marque mais uma respiração, em um lugar natural.'],
    ['Rápida e quieta', 'Entre frases, abra a boca e solte a garganta: o ar entra sozinho, sem barulho.']
  ], '"Quando a noite chega / eu volto a cantar." O traço mostra o lugar: depois de "chega".'),
  'ar.postura': aula('O corpo é a caixa do instrumento. Se ele está torto ou duro, o som também fica.', [
    ['De baixo para cima', 'Pés na largura do quadril. Joelhos soltos, sem travar. Peito aberto. Ombros caídos. Queixo paralelo ao chão.'],
    ['O queixo no agudo', 'A vontade é levantar. Não levante: isso estica o pescoço e aperta a garganta.'],
    ['Ombros', 'Se sobem quando você respira, endurecem o pescoço e quase não trazem ar.'],
    ['Soltar o maxilar', 'Boceje e massageie de leve as bochechas, perto da orelha.']
  ], 'Imagine um fio puxando o alto da cabeça para cima, e o resto do corpo pendurado nele.'),
  'ar.baixa': aula('Bebê respira do jeito certo. A gente desaprende. Vamos reaprender.', [
    ['O diafragma', 'É um músculo embaixo dos pulmões. Quando você inspira, ele desce e empurra a barriga para fora.'],
    ['Sinta', 'Deite, com um livro na barriga. Ao inspirar, o livro sobe. Em pé, ponha as mãos na cintura: ela deve abrir.'],
    ['Só o necessário', 'Encher até o limite vira pressão. Pegue o ar que a frase pede.'],
    ['Se ficar tonto', 'Pare e respire normalmente. É só ar demais, rápido demais.']
  ], 'Teste no espelho: inspire. Se os ombros subiram, foi alto demais. Se a barriga foi para fora, está certo.'),
  'ar.apoio': aula('Qualquer um enche o pulmão. O segredo de quem canta é soltar devagar.', [
    ['O que é apoio', 'É controlar a saída do ar. As costelas ficam abertas e a cintura se fecha aos poucos. É uma firmeza, e não um empurrão.'],
    ['O exercício do "s"', 'Inspire e solte um "sss" fino e igual, como pneu furando. Se começa forte e morre, você gastou o ar no começo. Divida por igual.'],
    ['Na nota', 'Com apoio, a nota longa não treme nem cai no fim.']
  ], 'Imagine um balão. Se você solta a boca, ele esvazia de uma vez. Segurando com os dedos, sai um fio de ar. Apoio são os dedos.'),
  'afinar.ouvir': aula('Afinar não é dom: é ouvir, imaginar e só depois cantar.', [
    ['A ordem', 'Ouça a nota inteira. Cante na cabeça, em silêncio. Só então solte a voz. Por fim, compare e corrija.'],
    ['Igual, alta ou baixa', 'Se a sua nota passou, está alta. Se não chegou, está baixa. Ouça: iguais; depois, a segunda um pouco alta; depois, um pouco baixa.', undefined, { grupos: [[64], [64], [64], [65], [64], [63]], passo: 0.8 }],
    ['A sua oitava', 'Homens e mulheres cantam a mesma melodia em alturas diferentes, em geral a uma oitava, e soa igual. Cante onde for confortável.', undefined, { grupos: [[60], [48], [48, 60]], passo: 0.9 }]
  ], 'Quando a barra do exercício vai para a direita, você está alto: desça um pouco. Para a esquerda, suba.'),
  'afinar.segurar': aula('Segurar uma nota parada é o melhor exame de saúde da voz.', [
    ['Reta como um fio', 'Mesmo volume e mesma altura do começo ao fim.', undefined, notas([64], 2)],
    ['Por que cai', 'Quase sempre é o ar: acabou, ou saiu todo no começo. Volte ao apoio.'],
    ['Por que sobe', 'Garganta apertada estica as pregas. Solte o maxilar e cante mais leve.'],
    ['Boca fechada', 'Cante "mmm". Você sente os lábios vibrarem, e a voz se ajeita sozinha.']
  ], 'Grave uma nota de cinco segundos. Ouça só o fim. Se ela caiu, comece com menos ar da próxima vez.'),
  'afinar.escorregar': aula('Entre uma nota e outra não há um buraco. Há um caminho, e a voz precisa conhecê-lo.', [
    ['A sirene', 'Com "uuu", suba e desça devagar, como uma ambulância. Sem força e sem degraus.', undefined, { grupos: Array.from({ length: 13 }, (_, i) => [60 + (i < 7 ? i : 12 - i)]), passo: 0.12 }],
    ['Corrigir para cima', 'Está baixo? Imagine a nota mais no alto e deixe a voz subir. Não aumente o volume.'],
    ['Corrigir para baixo', 'Está alto? Relaxe e deixe pousar.'],
    ['Todo mundo aprende', 'São raras as pessoas que não percebem as alturas. Para as outras, é treino.']
  ], 'Cante uma nota errada de propósito e escorregue até a certa. Quando encaixa, dá para sentir: o som "trava" no lugar.'),
  'cantarescala.cinco': aula('Este é o exercício mais usado do mundo. Cabe em um banho.', [
    ['Cinco degraus', 'Dó, ré, mi, fá, sol. E volta: fá, mi, ré, dó.', undefined, notas([60, 62, 64, 65, 67, 65, 64, 62, 60], 0.42)],
    ['Subir meio tom', 'Acabou? Repita tudo começando um semitom acima. Vá subindo até onde for confortável, e então desça.', undefined, notas([61, 63, 65, 66, 68, 66, 65, 63, 61], 0.42)],
    ['Leve', 'É aquecimento, e não apresentação. Use volume de conversa. Se a garganta apertou, você passou do ponto: volte dois degraus e termine por ali.']
  ], 'Descendo as cinco: sol, fá, mi, ré, dó. Diga em voz alta antes de cantar.'),
  'cantarescala.oito': aula('Agora a escada inteira, com dois degraus mais curtos que derrubam muita gente.', [
    ['Os degraus curtos', 'De mi para fá e de si para dó é só um semitom. Os outros são de um tom.', undefined, { grupos: [[64], [65], [71], [72]], passo: 0.7 }],
    ['O si', 'É a nota que mais sai baixa. Pense nele alto, quase encostado no dó.', undefined, notas([69, 71, 72], 0.7)],
    ['Um fôlego só', 'Tente cantar a escala inteira sem respirar. Se faltar ar, respire depois do sol.']
  ], 'Ouviu dó, ré, mi, fá, sol e parou. Conte os degraus: cinco. Parou no sol.'),
  'cantarescala.arpejo': aula('Arpejo é o acorde cantado aos pedaços. Ele ensina o ouvido a morar dentro da harmonia.', [
    ['Pular de dois em dois', 'Dó, pula ré, mi, pula fá, sol. Dó, mi, sol: as notas do acorde de Dó.', undefined, { grupos: [[60], [64], [67], [60, 64, 67]], passo: 0.6 }],
    ['Escala ou arpejo', 'A escala anda em passos. O arpejo dá saltos.', undefined, notas([60, 62, 64, 65, 60, 64, 67, 72], 0.4)],
    ['Prepare o salto', 'Imagine o sol enquanto ainda está no mi. Se errar, volte e cante a escada até ele: dó, ré, mi, fá, sol. Depois tente o salto de novo.']
  ], 'Cante "ia, ia, ia" em dó, mi, sol. Depois suba meio tom e repita.'),
  'registros.dois': aula('Você já usa duas vozes: uma para falar, outra para imitar um bebê. São os registros.', [
    ['Voz de peito', 'Mais grave e cheia, a da fala. Ponha a mão no peito e diga "ei!": ele vibra.', undefined, notas([52], 1)],
    ['Voz de cabeça', 'Mais aguda e leve. A sensação sobe para o rosto. O som continua nascendo nas pregas vocais; só muda o jeito de elas vibrarem.', undefined, notas([69], 1)],
    ['Falsete', 'Agudo, leve, com mais ar. Usado por estilo, de propósito.']
  ], 'Diga "ei, você!" com firmeza: peito. Agora imite uma coruja, "uuu": cabeça.'),
  'registros.passagem': aula('Aquela hora em que a voz "quebra" tem nome e tem solução.', [
    ['O que é', 'É a região onde a voz troca de peito para cabeça. Todo mundo tem. Chama-se passagem.'],
    ['O erro comum', 'Empurrar mais forte ao chegar nela. A quebra só aumenta. Faça o contrário: vá ficando mais leve antes.'],
    ['Exercícios que ajudam', 'Vibrar os lábios, como quem imita um motor, "uuu" e "nnn". Eles não deixam apertar.'],
    ['Do fácil ao difícil', 'Primeiro lábios vibrando; depois "uuu"; depois uma vogal aberta; por último, a letra.']
  ], 'Achou a nota em que quebra? Comece três notas antes, leve, vibrando os lábios, e atravesse sem parar.'),
  'registros.mista': aula('É a voz da maioria das músicas de hoje: aguda, mas parecendo conversa.', [
    ['O que é misturar', 'É levar a clareza da voz de peito para cima, com a leveza da de cabeça. O pescoço fica solto.'],
    ['Um bom começo', 'Diga "nei", meio manhoso, como quem chama alguém no corredor. Agora cante nesse jeito.'],
    ['Sinais de alerta', 'Pescoço duro ou voz rouca depois do treino quer dizer força demais. Descanse e volte mais leve.'],
    ['Tempo', 'Leva meses. Um professor faz muita diferença aqui.']
  ], 'Fale "nei, nei, nei" animado. Sem mudar nada, suba a nota aos poucos. Isso já é o começo da mista.'),
  'palavra.vogais': aula('Quando você segura uma nota, está segurando uma vogal. É nela que a voz mora.', [
    ['Vogal longa, consoante curta', 'Em "amor", segure o "o". O "r" entra no último instante.'],
    ['Da aberta à fechada', 'Diga a, ó, ô, u. A boca vai fechando e os lábios vão arredondando. Por dentro, mantenha o mesmo espaço.'],
    ['Vogais difíceis no agudo', 'O "i" aperta. Abra um pouco, na direção do "ê". Quem ouve continua entendendo "i".'],
    ['E as consoantes?', 'Elas dão o ritmo e o sentido. São curtas, mas não somem.']
  ], '"Coração", com a última nota longa: co-ra-çããã. Segure o "ã".'),
  'palavra.diccao': aula('De que adianta a voz bonita se ninguém entende a letra?', [
    ['Exagere no treino', 'Fale devagar, mexendo muito os lábios e a língua. Depois no ritmo. Depois cante exagerado. Na hora valendo, volte ao natural.'],
    ['Se ninguém entendeu', 'Articule mais as consoantes. Cantar mais alto não resolve.'],
    ['No microfone', 'O "p" e o "b" soltam um jato de ar, que estoura. O "s" chia. Cante um pouco de lado e encurte o "s".'],
    ['Maxilar solto', 'Maxilar duro prende a língua.']
  ], 'Diga "O rato roeu a roupa" com uma rolha imaginária entre os dentes. Tire a rolha: a fala sai clara.'),
  'palavra.dinamica': aula('Cantar tudo no mesmo volume é como contar uma história gritando.', [
    ['Crescer', 'Mande o ar com mais firmeza e abra a boca. O volume vem daí, e não da garganta.'],
    ['Diminuir', 'É o mais difícil. Sem apoio, a nota cai. Diminua o som, e não a firmeza.'],
    ['Um plano', 'Primeiro verso baixinho, segundo um pouco mais, refrão cheio, último refrão no máximo. Se começa no máximo, não há para onde ir.']
  ], 'Pegue uma nota e conte até oito: cresça até o quatro, diminua até o oito, sem mudar a altura.'),
  'saltos.tercas': aula('A terça é o salto que decide se a música é alegre ou triste.', [
    ['Contar semitons', 'O semitom é o menor degrau da música, como de mi para fá. Conte quantos há no salto: a terça maior tem 4, e a menor tem 3. Um só de diferença.'],
    ['Maior: clara', 'De dó para mi.', undefined, { grupos: [[60], [64], [60, 64]], passo: 0.7 }],
    ['Menor: escura', 'De dó para mi♭, um semitom abaixo do mi.', undefined, { grupos: [[60], [63], [60, 63]], passo: 0.7 }],
    ['Treino em escadinha', 'Dó–mi, ré–fá, mi–sol: suba dois degraus, desça um.', undefined, notas([60, 64, 62, 65, 64, 67], 0.45)]
  ], 'Em dúvida? Cante a segunda nota e pergunte: soou aberta, feliz? Maior. Fechada, séria? Menor.'),
  'saltos.quintas': aula('Dois saltos fortes, que aparecem em hinos e refrões.', [
    ['Quarta: 5 semitons', 'De dó para fá. Soa como uma chamada, um "atenção!", que quer continuar.', undefined, { grupos: [[60], [65], [60, 65]], passo: 0.7 }],
    ['Quinta: 7 semitons', 'De dó para sol. Larga, firme, sem alegria nem tristeza. Cante as duas notas devagar e sinta o espaço entre elas.', undefined, { grupos: [[60], [67], [60, 67]], passo: 0.7 }],
    ['Comparar', 'Terça menor, 3. Terça maior, 4. Quarta justa, 5. Quinta justa, 7. Quanto maior o número, maior o salto.', linha('3 4 5 7', 'terça-menor terça-maior quarta quinta')]
  ], 'Truque: cante dó, ré, mi, fá, sol por dentro e pare no degrau. Quatro degraus: quarta. Cinco: quinta.'),
  'saltos.oitava': aula('O maior salto comum. Assusta, mas a nota é a mesma.', [
    ['Oitava: 12 semitons', 'De dó a dó. Mesma nota, mais aguda.', undefined, { grupos: [[60], [72], [60, 72]], passo: 0.8 }],
    ['Sexta maior: 9 semitons', 'De dó para lá. Doce, romântica.', undefined, { grupos: [[60], [69], [60, 69]], passo: 0.8 }],
    ['Prepare em cima', 'Antes de sair da nota de baixo, já arrume a boca e o ar da de cima. O queixo fica no lugar. Chegue leve: a nota aguda não precisa ser a mais forte.']
  ], 'Escorregue do dó grave ao agudo em "uuu". Depois faça sem escorregar. O corpo já sabe onde é.'),
  'musica.tom': aula('O tom do cantor original serve para ele. O seu pode ser outro.', [
    ['Teste pelo refrão', 'É quase sempre a parte mais aguda. Apertou? Baixe o tom. O verso ficou grave e sumiu? Suba.'],
    ['Os nomes dos tons', 'Letras: C é dó, D ré, E mi, F fá, G sol, A lá, B si. O ♭ quer dizer um pouco abaixo.'],
    ['Um tom abaixo', 'Volte uma letra. D vira C. A vira G. G vira F. C vira B♭: do dó para o si é só meio tom, e por isso é preciso o ♭.', linha('C D G A', 'B♭ C F G')],
    ['Não é trapaça', 'Todo cantor escolhe o tom.']
  ], 'A música está em A e aperta. Um tom abaixo: G. Ainda aperta? Mais um: F.'),
  'musica.metodo': aula('Cantar dez vezes do começo ao fim não é estudar. É repetir os mesmos erros.', [
    ['Uma camada por vez', 'Ouça várias vezes. Fale a letra no ritmo. Cante a melodia em "nu", sem a letra. Junte. Por último, a interpretação.'],
    ['Por que sem a letra', 'Assim você cuida só das notas.'],
    ['Trecho difícil', 'Pegue só a frase que desafina, devagar, em "nu".'],
    ['Grave-se', 'Você se ouve também pelos ossos da cabeça; por isso a gravação parece estranha. Ouça no dia seguinte e escolha um ponto só para melhorar.']
  ], 'Hoje: ouvir e falar a letra. Amanhã: melodia em "nu". Depois de amanhã: juntar. Três dias, e a música é sua.'),
  'musica.frase': aula('Duas pessoas cantam a mesma nota. Uma conta uma história.', [
    ['Entenda a letra', 'Quem fala? Com quem? O que quer? Escolha uma pessoa de verdade para quem cantar.'],
    ['Uma palavra por frase', 'Destaque a mais importante, com um pouco mais de som ou de tempo. Se tudo é importante, nada é.'],
    ['O silêncio', 'Uma pequena pausa antes da palavra chama a atenção para ela.'],
    ['Sem apertar', 'Emoção com garganta fechada machuca. O apoio segura, e a emoção passa.']
  ], '"Eu nunca mais voltei." Diga três vezes, destacando "eu", depois "nunca", depois "voltei". São três histórias. O arrependimento mora no "nunca".'),
  'segundavoz.tercas': aula('Aquela voz que canta junto, um pouco acima, quase sempre faz a mesma coisa: uma terça.', [
    ['Dois degraus acima', 'Conte na escala: sobre o dó, mi. Sobre o ré, fá. Sobre o mi, sol. Sobre o fá, lá. Sobre o sol, si.', linha('mi fá sol lá si', 'dó ré mi fá sol')],
    ['Ouça junto', 'Primeiro a melodia, depois a segunda voz, depois as duas.', undefined, { grupos: [[60], [62], [64], [64], [65], [67], [60, 64], [62, 65], [64, 67]], passo: 0.55 }],
    ['Por que muda de cor', 'Às vezes a terça é maior, às vezes menor. É assim que ela fica dentro do tom.']
  ], 'Melodia: mi, ré, dó. Dois degraus acima de cada uma: sol, fá, mi.'),
  'segundavoz.acorde': aula('Sem saber que nota cantar? O acorde da banda oferece três.', [
    ['1ª, 3ª e 5ª', 'O acorde de C tem dó, mi e sol: a 1ª, que dá o nome, a 3ª e a 5ª.', undefined, { grupos: [[60, 64, 67], [60], [64], [67]], passo: 0.9 }],
    ['Como contar', 'Da nota do nome, conte três letras: é a 3ª. Conte cinco: é a 5ª. F: fá, sol, lá; a 3ª é A. G: sol, lá, si; é B. Am: lá, si, dó; é C. D: ré, mi, fá♯; é F♯.'],
    ['Escolha a que falta', 'Se alguém já canta a 1ª, cante a 3ª ou a 5ª.']
  ], 'O acorde é G: sol, si, ré. A melodia está no sol. Você pode cantar o si, que é a 3ª.'),
  'segundavoz.manter': aula('O difícil da segunda voz não é achar a nota: é não ser levado pela melodia.', [
    ['Por que acontece', 'O ouvido gosta da melodia e vai atrás dela.'],
    ['Como resolver', 'Aprenda a sua linha sozinha, até virar uma música. Depois ponha a melodia baixinha. Vá aumentando. No fim, cante sem apoio.'],
    ['Soar como uma voz só', 'Se não ouve o vizinho, você está alto demais. Combinem as vogais e o fim das palavras.', undefined, { grupos: [[60, 64], [60, 64, 67]], passo: 1.4 }]
  ], 'Tampe um ouvido com o dedo, de leve: você se ouve melhor. Bom para treinar; depois, tire o dedo.'),
  'estilo.vibrato': aula('Vibrato é aquela ondinha no fim da nota. Não se força: ela aparece.', [
    ['O que é', 'A nota balança um pouco para cima e para baixo, por igual.', undefined, { grupos: Array.from({ length: 14 }, (_, i) => [i < 4 ? 64 : 64 + (i % 2 ? 0.35 : -0.35)]), passo: 0.12 }],
    ['De onde vem', 'De apoio e garganta solta. Tremer o queixo ou dar socos com a barriga não é vibrato.'],
    ['Onde usar', 'No fim das notas longas. Comece reta e deixe balançar. No pop, muita gente usa pouco, e fica ótimo.']
  ], 'Segure uma nota por quatro tempos: dois retos, dois balançando.'),
  'estilo.melisma': aula('Aquelas "voltinhas" do gospel e do R&B parecem mágica. São escala, bem ensaiada.', [
    ['Muitas notas, uma sílaba', 'Em vez de um "a" parado, o "a" passeia.', undefined, notas([72, 69, 67, 64, 62, 60], 0.24)],
    ['De onde saem as notas', 'Da pentatônica: cinco notas, sem o fá e o si. Em dó: dó, ré, mi, sol, lá.', undefined, notas([60, 62, 64, 67, 69], 0.4)],
    ['Devagar primeiro', 'Uma nota por vez, bem separada. Se embolar, você acelerou cedo demais.'],
    ['Com moderação', 'Poucos, onde a letra pede.']
  ], 'Sol, mi, ré, dó em um "ah" só. Cante como quatro degraus. Dez vezes devagar, e só então ligue.'),
  'estilo.cor': aula('Ninguém precisa soar como outra pessoa. Mas copiar é um ótimo professor.', [
    ['Imite para descobrir', 'Escolha três cantores e cante a mesma frase como cada um. Repare no ar, nas vogais e no tempo.'],
    ['Os recursos', 'Mais ar na voz dá intimidade. Som firme, segurança. Atrasar um pouco a palavra, com o pulso firme, soa como conversa, relaxado.'],
    ['Efeitos', 'Drive, a voz rasgada, pede técnica. Se arde, pare e procure orientação.']
  ], 'Cante "boa noite" com muito ar, como segredo. Depois firme, como apresentador. A nota é a mesma; a história, não.'),
  'aovivo.microfone': aula('O microfone é parte do instrumento. Dois minutos aqui melhoram qualquer apresentação.', [
    ['Distância', 'Uns poucos dedos da boca, apontado para ela. Longe demais, a voz fica fina e baixa. Na nota forte, afaste um pouco.'],
    ['Como segurar', 'Pelo corpo. Tapar a cabeça piora o som e pode causar apito.'],
    ['Microfonia', 'É o apito. Acontece quando o microfone ouve a própria caixa. Tire-o da frente dela.'],
    ['Ele aumenta tudo', 'Também a nota caindo e o ar escapando. O apoio continua necessário. Na passagem de som, cante a parte mais forte da música.']
  ], 'Vem um refrão forte: no fim do verso, já comece a afastar o microfone uns dedos.'),
  'aovivo.banda': aula('Com banda, o maior inimigo é não se ouvir.', [
    ['Retorno', 'É a caixa, ou o fone, virada para você. Peça mais voz nele, ou menos banda. Quem não se ouve grita, e fica rouco.'],
    ['Combine antes', 'O tom, a velocidade e como termina.'],
    ['A primeira nota', 'Ache-a no último acorde da introdução. Se o acorde é C, dó, mi e sol estão ali. Guarde-a na cabeça.', undefined, { grupos: [[48, 60, 64, 67], [60]], passo: 1.3 }],
    ['Meio tom abaixo', 'De G, meio tom abaixo é F♯. De A, G♯.']
  ], 'A introdução acaba em G. A nota do nome é sol. Cante um sol por dentro e entre.'),
  'aovivo.rotina': aula('Voz é como perna de corredor: precisa de aquecimento, dose e descanso.', [
    ['No ensaio', 'Nas repetições, cante leve, só marcando. Deixe a força para uma passada. Nos intervalos, água e pouca conversa, ainda mais em lugar barulhento.'],
    ['No dia', 'Dormir bem, aquecer, cantar, desaquecer.'],
    ['Desaquecer', 'Cinco minutos de lábios vibrando e "mmm" descendo.', undefined, notas([67, 65, 64, 62, 60], 0.5)],
    ['Sem atalho', 'Remédio para garganta pode esconder a dor, e você se machuca sem perceber. No dia a dia, quem ajuda é o professor de canto ou o fonoaudiólogo. Rouquidão que não passa, o médico.']
  ], 'Ensaio de duas horas: cada música, uma vez para valer e as outras marcando. A voz chega inteira no fim.')
}
