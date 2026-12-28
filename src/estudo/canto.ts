// Curso de canto. O `id` da lição faz parte do progresso guardado: não mude.
// Saúde da voz: só orientação geral e prudente. Dor ou rouquidão que não passa é caso de médico, e o texto diz isso.
import { alguns, escolha, junto, montar, pares, seguidas, um, verdade, type Cantar, type Exercicio, type Figura, type Som, type Sorte } from './exercicios'
import * as M from './musica'
import { intervalo, ouvirIntervalo, ritmo, type Unidade } from './pecas'

// ---------- peças que se repetem
/** As alturas são só referência: o exercício aceita qualquer oitava. */
const cante = (pergunta: string, notas: number[], segura = 0.8, silabas?: string[], porque?: string): Cantar => ({ tipo: 'cantar', pergunta, notas, segura, silabas, porque, som: seguidas(notas, Math.max(0.7, segura)) })
const missao = (pergunta: string, segundos: number, bpm?: number, figura?: Figura, porque?: string): Exercicio => ({ tipo: 'missao', pergunta, segundos, bpm, figura, porque })
const respire = (pergunta: string, segundos: number, fases: [string, number][], porque?: string): Exercicio => ({ tipo: 'missao', pergunta, segundos, fases: fases.map(([nome, s]) => ({ nome, segundos: s })), porque })
const SOLFEJO = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si', 'dó'], ESCALA = [60, 62, 64, 65, 67, 69, 71, 72]
/** Começos confortáveis para a maioria, porque vale em qualquer oitava. */
const comeco = (r: Sorte) => um(r, [57, 58, 59, 60, 62])
const subiu = (r: Sorte, pergunta: string, quanto: number[]): Exercicio => {
  const a = 60 + Math.floor(r() * 6), d = um(r, quanto) * (r() < 0.5 ? 1 : -1)
  return escolha(r, pergunta, d > 0 ? 'Subiu' : 'Desceu', ['Subiu', 'Desceu'], { som: seguidas([a, a + d], 0.8) })
}
/** Uma nota fora por `erro` de semitom: treina o ouvido que corrige a voz. */
const afinado = (r: Sorte, erro: number): Exercicio => {
  const a = 60 + Math.floor(r() * 8), d = um(r, [0, erro, -erro])
  return escolha(r, 'A segunda nota está igual à primeira?', d === 0 ? 'Igual' : d > 0 ? 'Mais alta' : 'Mais baixa', ['Igual', 'Mais alta', 'Mais baixa'], { som: seguidas([a, a + d], 0.9), porque: d === 0 ? 'As duas são a mesma nota.' : 'A diferença é pequena: é assim que soa desafinar.' })
}
const acorde = (c: string): Som => junto(M.alturas(c, 60))

export const CANTO: Unidade[] = [
  // ------------------------------------------------------------------ teoria
  {
    id: 'voz', modulo: 1, titulo: 'A sua voz', resumo: 'Como ela funciona, como cuidar e que voz é a sua.', cor: '#ef4487', licoes: [
      { id: 'voz.funciona', titulo: 'De onde sai o som', ideias: [
        { titulo: 'Ar, vibração, espaço', texto: 'O ar dos pulmões passa pelas pregas vocais, no pescoço, e elas vibram. A garganta, a boca e o nariz dão corpo a esse som. É um instrumento de sopro dentro de você.' },
        { titulo: 'Agudo e grave', texto: 'Pregas mais esticadas vibram mais rápido: som agudo. Mais soltas, vibram devagar: som grave.', som: seguidas([48, 72], 0.9) }
      ], exercicios: (r) => [
        montar(r, 'O caminho do som.', ['pulmões', 'pregas vocais', 'garganta e boca']), pares(r, 'Ligue a parte ao que ela faz.', [['Pulmões', 'mandam o ar'], ['Pregas vocais', 'vibram'], ['Boca e garganta', 'dão corpo ao som']], 3),
        escolha(r, 'O que acontece com as pregas vocais no agudo?', 'Esticam e vibram mais rápido', ['Param de vibrar', 'Vibram mais devagar', 'Se abrem de vez']),
        escolha(r, 'Uma mesma nota soa diferente em "a" e em "u". O que mudou?', 'O formato da boca', ['A altura', 'O tempo', 'O pulmão']), subiu(r, 'O som subiu ou desceu?', [5, 7, 9]), subiu(r, 'E agora?', [3, 4, 5])
      ] },
      { id: 'voz.cuidado', titulo: 'Cuidar da voz', ideias: [
        { titulo: 'Água, sono e aquecimento', texto: 'Beba água ao longo do dia, não só na hora de cantar. Durma bem. Aqueça de 5 a 10 minutos antes e descanse a voz depois de usar muito.' },
        { titulo: 'Cantar não dói', texto: 'Dor, ardência ou rouquidão é sinal de parar. Rouquidão por mais de 15 dias pede um otorrinolaringologista. Para reeducar a voz, existe o fonoaudiólogo.' }
      ], exercicios: (r) => [
        escolha(r, 'Doeu ao cantar. O que fazer?', 'Parar e descansar a voz', ['Cantar mais alto', 'Continuar até passar', 'Sussurrar o resto']),
        escolha(r, 'Rouquidão por mais de 15 dias:', 'procurar um otorrino', ['esperar mais um mês', 'cantar para soltar', 'tomar café']),
        verdade('Sussurrar descansa a voz cansada.', false, 'O sussurro também pode forçar. Melhor falar pouco, baixo e com a voz natural, ou ficar em silêncio.'),
        verdade('Pigarrear toda hora irrita as pregas vocais.', true, 'Prefira um gole de água ou engolir em seco.'),
        escolha(r, 'Quando beber água?', 'Ao longo do dia', ['Só depois de cantar', 'Nunca antes de cantar', 'Só se estiver rouco']), montar(r, 'Um bom dia de ensaio.', ['aquecer', 'cantar', 'descansar a voz'])
      ] },
      { id: 'voz.tipos', titulo: 'Tipos de voz', ideias: [
        { titulo: 'Do agudo ao grave', texto: 'Vozes femininas: soprano, mezzo-soprano e contralto. Masculinas: tenor, barítono e baixo. É só um mapa: muita gente fica entre dois.' },
        { titulo: 'Extensão e conforto', texto: 'Extensão é tudo o que você alcança. Tessitura é onde canta bem e sem esforço. Escolha as músicas pela segunda.' }
      ], exercicios: (r) => [
        montar(r, 'Vozes femininas, da mais aguda à mais grave.', ['soprano', 'mezzo-soprano', 'contralto']), montar(r, 'Vozes masculinas, da mais aguda à mais grave.', ['tenor', 'barítono', 'baixo']),
        escolha(r, 'Tessitura é…', 'a região em que você canta com conforto', ['a nota mais aguda que alcança', 'o volume da voz', 'o tipo de microfone']),
        escolha(r, 'A música ficou aguda demais. O melhor é…', 'baixar o tom', ['gritar', 'desistir', 'forçar até alcançar']), verdade('Quem começa já precisa saber se é tenor ou soprano.', false, 'A voz muda com o estudo. No começo, basta achar onde é confortável.'),
        cante('Cante qualquer "ah" confortável em Dó. Use a sua oitava.', [60], 0.8, ['ah'], 'Grave ou aguda, a nota é a mesma: cada voz canta na sua oitava.')
      ] }
    ]
  },
  {
    id: 'ouvido', modulo: 1, titulo: 'Notas no ouvido', resumo: 'Subir, descer, dar um passo ou um salto.', cor: '#4aa8ff', licoes: [
      { id: 'ouvido.solfejo', titulo: 'Dó, ré, mi…', ideias: [
        { titulo: 'Uma escada de sete degraus', texto: 'Dó, ré, mi, fá, sol, lá, si, e volta ao dó, uma oitava acima. Dar nome às notas ajuda a voz a achar o lugar.', som: seguidas(ESCALA, 0.4) }
      ], exercicios: (r) => [
        montar(r, 'Suba a escada.', SOLFEJO.slice(0, 7)), escolha(r, 'Que nota vem depois de mi?', 'Fá', ['Ré', 'Sol', 'Lá']), escolha(r, 'Descendo, que nota vem depois de sol?', 'Fá', ['Lá', 'Mi', 'Si']),
        ...[0, 1].map(() => { const sobe = r() < 0.5; return escolha(r, 'A escada subiu ou desceu?', sobe ? 'Subiu' : 'Desceu', ['Subiu', 'Desceu'], { som: seguidas(sobe ? ESCALA : [...ESCALA].reverse(), 0.28) }) }),
        cante('Cante com o nome das notas: dó, ré, mi.', [60, 62, 64], 0.5, ['dó', 'ré', 'mi'])
      ] },
      { id: 'ouvido.passos', titulo: 'Passo ou salto', ideias: [
        { titulo: 'Duas maneiras de andar', texto: 'Passo é ir para a nota vizinha: dó, ré. Salto é pular uma ou mais: dó, sol. Saltos pedem que você ouça a nota por dentro antes de cantar.', som: { grupos: [[60], [62], [60], [67]], passo: 0.7 } }
      ], exercicios: (r) => [
        ...[0, 1, 2].map(() => { const p = r() < 0.5, a = 60 + Math.floor(r() * 5); return escolha(r, 'Passo ou salto?', p ? 'Passo' : 'Salto', ['Passo', 'Salto'], { som: seguidas([a, a + (p ? 2 : um(r, [5, 7, 9]))], 0.7) }) }),
        escolha(r, 'De dó para mi é…', 'salto', ['passo', 'repetição']), escolha(r, 'O que ajuda a acertar um salto?', 'Imaginar a nota antes de cantar', ['Cantar mais forte', 'Escorregar até ela', 'Prender o ar']),
        cante('Um passo: dó, ré, dó.', [60, 62, 60], 0.5, ['dó', 'ré', 'dó']), cante('Um salto: dó, sol.', [60, 67], 0.6, ['dó', 'sol'])
      ] },
      { id: 'ouvido.tom', titulo: 'Tom, semitom e o tom da música', ideias: [
        { titulo: 'A menor distância', texto: 'Semitom é o passo mais curto, como de mi para fá. Tom são dois semitons, como de dó para ré.', som: { grupos: [[64], [65], [60], [62]], passo: 0.7 } },
        { titulo: 'O tom da música', texto: 'É a nota de repouso, onde ela parece acabar. Mudar o tom leva a melodia inteira para cima ou para baixo, sem mudar o desenho.' }
      ], exercicios: (r) => [
        ...[0, 1].map(() => { const s = r() < 0.5, a = 60 + Math.floor(r() * 6); return escolha(r, 'Semitom ou tom?', s ? 'Semitom' : 'Tom', ['Semitom', 'Tom'], { som: seguidas([a, a + (s ? 1 : 2), a], 0.6) }) }),
        escolha(r, 'De mi para fá é…', 'um semitom', ['um tom', 'uma oitava']), escolha(r, 'Baixar o tom da música muda…', 'a altura de todas as notas, por igual', ['só as agudas', 'a letra', 'a velocidade']),
        ...[0, 1].map(() => { const f = r() < 0.5; return escolha(r, 'A melodia descansou no fim?', f ? 'Sim' : 'Não', ['Sim', 'Não'], { som: seguidas(f ? [67, 65, 64, 62, 60] : [60, 62, 64, 65, 62], 0.45) }) }),
        cante('Um semitom: mi, fá, mi.', [64, 65, 64], 0.5, ['mi', 'fá', 'mi'])
      ] }
    ]
  },
  {
    id: 'pulso', modulo: 1, titulo: 'Ritmo de quem canta', resumo: 'O pulso, a sílaba e a hora de respirar.', cor: '#f5c02c', licoes: [
      { id: 'pulso.tempo', titulo: 'Sentir o pulso', ideias: [
        { titulo: 'O coração da música', texto: 'Pulso é a batida que não para, aquela em que o pé bate sozinho. A letra pode ir mais rápido ou mais devagar por cima dele.' },
        { titulo: 'O primeiro é mais forte', texto: 'Em 4/4 contamos um, dois, três, quatro. Em 3/4, um, dois, três, girando como valsa.' }
      ], exercicios: (r) => [
        ritmo('Bata o pulso.', 'T·T·T·T·', 76), ritmo('Valsa.', 'T·T·T·', 96, ['1', 'e', '2', 'e', '3', 'e']), escolha(r, 'A valsa conta até…', '3', ['4', '2', '6']),
        escolha(r, 'O pulso de uma música é…', 'a batida regular por baixo de tudo', ['a letra', 'o volume', 'a nota mais aguda']),
        escolha(r, 'Que compasso é este?', '3/4', ['4/4'], { som: { grupos: [[48], [64, 67], [64, 67], [48], [64, 67], [64, 67]], passo: 0.42 } }), verdade('Todo pulso leva uma sílaba.', false, 'Uma sílaba pode durar vários pulsos, e várias podem caber em um.')
      ] },
      { id: 'pulso.silabas', titulo: 'Sílabas no tempo', ideias: [
        { titulo: 'Fale antes de cantar', texto: 'Fale a letra no ritmo, batendo o pulso com a mão. Só depois ponha as notas. Sílabas fortes gostam de cair em tempos fortes.' }
      ], exercicios: (r) => [
        ritmo('Uma sílaba por tempo: can–tar–é–bom.', 'T·T·T·T·', 72), ritmo('Duas por tempo: ca–da–vez–que–eu–can–to–mais.', 'TTTTTTTT', 62), ritmo('Com pausa: dei–xa… dei–xa…', 'TT··TT··', 68),
        montar(r, 'Aprender uma letra.', ['falar no ritmo', 'cantar sem a letra', 'juntar letra e notas']), escolha(r, 'Onde a sílaba forte costuma cair?', 'No tempo forte', ['Na pausa', 'Sempre no fim']),
        escolha(r, 'Trocou as palavras de lugar com o ritmo. O que treinar?', 'Falar a letra batendo o pulso', ['Cantar mais alto', 'Decorar em silêncio'])
      ] },
      { id: 'pulso.respirar', titulo: 'Onde respirar', ideias: [
        { titulo: 'Respiração tem lugar', texto: 'Respire onde a frase acaba, como a vírgula de quem fala. Marque na letra. Respirar no meio de uma palavra quebra a ideia.' }
      ], exercicios: (r) => [
        escolha(r, '"Quando a noite chega / eu volto a cantar." Onde respirar?', 'Depois de "chega"', ['Depois de "a"', 'No meio de "volto"', 'Em cada palavra']),
        escolha(r, 'O ar acaba antes do fim da frase. O que fazer?', 'Marcar uma respiração antes, em lugar natural', ['Cantar o fim sem ar', 'Acelerar sempre', 'Prender o ar']),
        verdade('A respiração rápida, entre frases, pode ser silenciosa.', true, 'Boca e garganta soltas deixam o ar entrar sem barulho.'), ritmo('Cante nos três primeiros tempos e respire no 4.', 'T·T·T···', 66),
        escolha(r, 'Um bom sinal para marcar a respiração na letra:', 'uma vírgula ou um traço', ['apagar a palavra', 'trocar a letra']), respire('Treine a respiração curta.', 48, [['Solte o ar', 5], ['Respire', 1]])
      ] }
    ]
  },
  // ------------------------------------------------------------------ iniciante
  {
    id: 'ar', modulo: 2, titulo: 'Corpo e respiração', resumo: 'A base de tudo: postura solta e ar que sai devagar.', cor: '#22c7c0', licoes: [
      { id: 'ar.postura', titulo: 'Postura', ideias: [
        { titulo: 'Alto e solto', texto: 'Pés na largura do quadril, joelhos destravados, peito aberto sem estufar, ombros caídos. O queixo fica paralelo ao chão, também no agudo.' },
        { titulo: 'Solte antes de cantar', texto: 'Gire os ombros, boceje, mexa o maxilar, faça vibrar os lábios. Pescoço duro é voz dura.' }
      ], exercicios: (r) => [
        escolha(r, 'No agudo, o queixo deve…', 'ficar paralelo ao chão', ['subir', 'encostar no peito', 'ir para a frente']), escolha(r, 'Os joelhos ficam…', 'destravados', ['travados para trás', 'bem dobrados']),
        verdade('Ombros altos ajudam a pegar mais ar.', false, 'Eles endurecem o pescoço. O ar que serve abre as costelas e a barriga.'), escolha(r, 'O que solta o maxilar?', 'Bocejar e massagear de leve', ['Apertar os dentes', 'Mascar rápido']),
        montar(r, 'Preparar o corpo, dos pés para cima.', ['pés', 'joelhos', 'ombros', 'queixo']), missao('Gire os ombros, boceje e solte o maxilar. Sem pressa.', 45)
      ] },
      { id: 'ar.baixa', titulo: 'Respirar baixo', ideias: [
        { titulo: 'A barriga se mexe', texto: 'Ponha a mão na barriga e as costas da outra na cintura. Ao inspirar, as duas se afastam. Os ombros não sobem.' },
        { titulo: 'O diafragma', texto: 'É um músculo embaixo dos pulmões. Quando você inspira, ele desce e empurra a barriga para fora. Por isso ela é o melhor sinal.' }
      ], exercicios: (r) => [
        escolha(r, 'Ao inspirar para cantar, a barriga…', 'vai para fora', ['vai para dentro', 'não se mexe']), escolha(r, 'O que o diafragma faz quando você inspira?', 'Desce', ['Sobe', 'Para']),
        escolha(r, 'Os ombros subiram ao respirar. Sinal de…', 'respiração alta, no peito', ['respiração certa', 'voz aguda']), verdade('Encher o pulmão até o limite dá mais controle.', false, 'Ar demais vira pressão e pescoço duro. Pegue o que a frase pede.'),
        respire('Respire baixo, sentindo a cintura abrir.', 60, [['Inspire', 4], ['Solte', 6]]), escolha(r, 'Ficou tonto no exercício. O que fazer?', 'Parar e respirar normalmente', ['Inspirar mais fundo', 'Prender o ar'])
      ] },
      { id: 'ar.apoio', titulo: 'Soltar devagar', ideias: [
        { titulo: 'Apoio', texto: 'Cantar é gastar pouco ar por vez. Ao soltar, tente manter a cintura aberta: ela se fecha aos poucos, e não de uma vez. Essa firmeza se chama apoio.' },
        { titulo: 'O treino do "s"', texto: 'Inspire e solte um "sss" fininho e igual, como um pneu furando. Conte quantos segundos dura sem tremer.' }
      ], exercicios: (r) => [
        escolha(r, 'Apoio é…', 'controlar a saída do ar', ['apertar a garganta', 'encostar na parede', 'cantar alto']), escolha(r, 'O "sss" começou forte e morreu. O que faltou?', 'Dividir o ar por igual', ['Mais volume', 'Prender a garganta']),
        respire('Solte em "sss", igual do começo ao fim.', 72, [['Inspire', 4], ['Segure solto', 2], ['Solte em sss', 12]]), { tipo: 'missao', pergunta: 'Um "sss" só, o mais longo que sair sem tremer e sem sobrar aperto. Conte os segundos.', segundos: 40, conta: 'Quantos segundos durou?', meta: 15, porque: 'O número sobe com as semanas. Igual vale mais que longo.' },
        cante('Agora com som: um "uh" firme, no mesmo volume.', [60], 2.5, ['uh']), verdade('Apoio é empurrar a barriga com força.', false, 'É firmeza que cede devagar. Força demais aperta a garganta.')
      ] }
    ]
  },
  {
    id: 'afinar', modulo: 2, titulo: 'Afinar', resumo: 'Ouvir, imaginar, cantar e corrigir.', cor: '#2bb673', licoes: [
      { id: 'afinar.ouvir', titulo: 'Ouça antes', ideias: [
        { titulo: 'Ouvir, imaginar, cantar', texto: 'Afinação começa no ouvido. Ouça a nota inteira, cante-a na cabeça por um segundo e só então solte a voz.' },
        { titulo: 'A sua oitava', texto: 'Se a nota estiver aguda ou grave demais, cante a mesma nota na sua oitava. No exercício, troque a referência entre grave e aguda.' }
      ], exercicios: (r) => [
        montar(r, 'A ordem de quem afina.', ['ouvir', 'imaginar', 'cantar', 'corrigir']), afinado(r, 1), afinado(r, 1), afinado(r, 0.6),
        cante('Ouça e cante a nota.', [comeco(r)], 0.8, ['uh']), cante('Outra.', [comeco(r) + 2], 0.8, ['uh']), escolha(r, 'Homem e mulher cantam a mesma melodia juntos. Em geral, as vozes ficam…', 'a uma oitava de distância', ['na mesma altura exata', 'a uma terça'])
      ] },
      { id: 'afinar.segurar', titulo: 'Segurar a nota', ideias: [
        { titulo: 'Reta como um fio', texto: 'Nota longa mostra tudo: se o ar acaba, ela cai; se a garganta aperta, ela sobe. Procure o mesmo volume e a mesma altura do começo ao fim.' }
      ], exercicios: (r) => [
        cante('Segure por 2 segundos.', [comeco(r)], 2, ['ah']), cante('Agora com a boca fechada, sentindo vibrar os lábios.', [comeco(r)], 2, ['mmm']), cante('Mais longa.', [comeco(r)], 3, ['oh']),
        escolha(r, 'A nota cai no fim da frase. A causa mais comum é…', 'falta de ar controlado', ['excesso de água', 'o microfone']), escolha(r, 'Segurando a nota, a altura sobe e a garganta aperta. Tente…', 'soltar o maxilar e cantar mais leve', ['empurrar mais ar', 'levantar o queixo']),
        ...[0, 1].map(() => { const f = r() < 0.5; return escolha(r, 'A nota ficou firme ou caiu?', f ? 'Firme' : 'Caiu', ['Firme', 'Caiu'], { som: { grupos: (f ? [64, 64, 64, 64] : [64, 63.8, 63.5, 63.1]).map((x) => [x]), passo: 0.4 } }) })
      ] },
      { id: 'afinar.escorregar', titulo: 'Escorregar até a nota', ideias: [
        { titulo: 'A sirene', texto: 'Com "uuu", suba e desça como uma sirene, sem degraus e sem força. Ela solta a voz e ensina o caminho entre as notas.' },
        { titulo: 'Corrija ouvindo', texto: 'Está baixo? Imagine a nota um pouco acima e deixe subir. Está alto? Relaxe e deixe pousar. Não corrija aumentando o volume.' }
      ], exercicios: (r) => [
        missao('Sirene em "uuu": do grave ao agudo e de volta, só até onde for fácil.', 45), afinado(r, 0.6), afinado(r, 0.5), escolha(r, 'Você está um pouco abaixo da nota. O que fazer?', 'Imaginar a nota mais acima e deixar subir', ['Cantar mais forte', 'Parar o ar', 'Trocar de música']),
        cante('Duas notas ligadas, sem parar o som.', [60, 64], 0.7, ['nu', 'u']), cante('E descendo.', [67, 60], 0.7, ['nu', 'u']), verdade('Quem desafina nunca vai afinar.', false, 'Para quase todo mundo é treino de ouvido e de controle. São muito raras as pessoas que não percebem as alturas.')
      ] }
    ]
  },
  {
    id: 'cantarescala', modulo: 2, titulo: 'Cantar a escala', resumo: 'Cinco notas, oito notas e o arpejo do aquecimento.', cor: '#ff9330', licoes: [
      { id: 'cantarescala.cinco', titulo: 'Cinco notas', ideias: [
        { titulo: 'O exercício de todo dia', texto: 'Dó, ré, mi, fá, sol, fá, mi, ré, dó. Cante leve. Depois repita começando meio tom acima, até onde for confortável.', som: seguidas([60, 62, 64, 65, 67, 65, 64, 62, 60], 0.35) }
      ], exercicios: (r) => [
        cante('Suba cinco notas.', [60, 62, 64, 65, 67], 0.45, ['dó', 'ré', 'mi', 'fá', 'sol']), cante('Agora desça.', [67, 65, 64, 62, 60], 0.45, ['sol', 'fá', 'mi', 'ré', 'dó']), cante('Meio tom acima, em "nu".', [61, 63, 65, 66, 68], 0.45, ['nu', 'nu', 'nu', 'nu', 'nu']),
        montar(r, 'As cinco notas, descendo.', ['sol', 'fá', 'mi', 'ré', 'dó']), escolha(r, 'Até onde subir no aquecimento?', 'Até onde for confortável', ['Até doer', 'Até a nota mais aguda da música, sempre']), escolha(r, 'Que volume usar para aquecer?', 'Leve', ['O máximo', 'Sussurro'])
      ] },
      { id: 'cantarescala.oito', titulo: 'A escala inteira', ideias: [
        { titulo: 'Os dois degraus curtos', texto: 'Entre mi e fá, e entre si e dó, o passo é de meio tom. O si é o que mais desafina: pense nele alto, quase encostado no dó.', som: seguidas(ESCALA, 0.4) }
      ], exercicios: (r) => [
        cante('A escala inteira, subindo.', ESCALA, 0.4, SOLFEJO), cante('E descendo.', [...ESCALA].reverse(), 0.4, [...SOLFEJO].reverse()), cante('Só o fim: lá, si, dó.', [69, 71, 72], 0.6, ['lá', 'si', 'dó'], 'O si pede para subir: deixe ele alto.'),
        escolha(r, 'Que nota da escala mais costuma sair baixa?', 'O si', ['O dó', 'O sol', 'O fá']), escolha(r, 'Onde estão os semitons?', 'Mi–fá e si–dó', ['Dó–ré e fá–sol', 'Ré–mi e lá–si']),
        ...[0, 1].map(() => { const p = um(r, [2, 4, 5]); return escolha(r, 'Ouça a escada desde o dó. Em que nota ela parou?', SOLFEJO[p], ['mi', 'sol', 'lá', 'ré'], { som: seguidas(ESCALA.slice(0, p + 1), 0.4) }) })
      ] },
      { id: 'cantarescala.arpejo', titulo: 'Arpejo', ideias: [
        { titulo: 'As notas do acorde', texto: 'Dó, mi, sol, dó: são saltos. Eles acostumam o ouvido ao acorde que a banda toca por baixo de você.', som: { grupos: [[60], [64], [67], [72], [60, 64, 67, 72]], passo: 0.5 } }
      ], exercicios: (r) => [
        cante('Dó, mi, sol.', [60, 64, 67], 0.6, ['dó', 'mi', 'sol']), cante('Com volta: dó, mi, sol, mi, dó.', [60, 64, 67, 64, 60], 0.5, ['dó', 'mi', 'sol', 'mi', 'dó']), cante('Meio tom acima, em "ia".', [61, 65, 68, 65, 61], 0.5, ['ia', 'ia', 'ia', 'ia', 'ia']),
        ...[0, 1].map(() => { const a = r() < 0.5; return escolha(r, 'Escala ou arpejo?', a ? 'Arpejo' : 'Escala', ['Arpejo', 'Escala'], { som: seguidas(a ? [60, 64, 67, 72] : [60, 62, 64, 65], 0.4) }) }), montar(r, 'As notas do acorde de Dó.', ['dó', 'mi', 'sol'], ['fá']),
        missao('Arpejo em "ia", subindo meio tom por vez. Pare quando deixar de ser fácil.', 90)
      ] }
    ]
  },
  // ------------------------------------------------------------------ médio
  {
    id: 'registros', modulo: 3, titulo: 'Peito, cabeça e a passagem', resumo: 'Os jeitos da voz e como ligar um ao outro.', cor: '#c255e8', licoes: [
      { id: 'registros.dois', titulo: 'Dois registros', ideias: [
        { titulo: 'Onde vibra', texto: 'Na voz de peito, mais grave, você sente o peito vibrar: é a da fala. Na de cabeça, mais aguda e leve, a sensação sobe para o rosto. O som nasce sempre nas pregas; muda o jeito de elas vibrarem.' },
        { titulo: 'Falsete', texto: 'É um som agudo, leve e com mais ar. É um recurso de estilo, e não um erro.' }
      ], exercicios: (r) => [
        pares(r, 'Ligue o registro à sensação.', [['Peito', 'vibra embaixo, como na fala'], ['Cabeça', 'leve, sensação no rosto'], ['Falsete', 'agudo e com mais ar']], 3), escolha(r, 'Que registro você usa para falar, em geral?', 'Peito', ['Cabeça', 'Falsete']),
        verdade('A voz de cabeça nasce na cabeça.', false, 'Ela nasce nas pregas vocais. A cabeça é só onde a gente sente.'), cante('Uma nota grave e falada, em "ei". Sinta o peito.', [55], 1, ['ei']), cante('Uma aguda e leve, em "uu".', [69], 1, ['uu']),
        escolha(r, 'Mão no peito: ela vibra mais no…', 'grave', ['agudo'])
      ] },
      { id: 'registros.passagem', titulo: 'A quebra', ideias: [
        { titulo: 'Passagem', texto: 'É a região em que a voz quer trocar de registro e às vezes quebra. Todo mundo tem. Cante mais leve antes de chegar nela, e não mais forte.' },
        { titulo: 'Exercícios que ligam', texto: 'Vibrar os lábios, "uuu" e "nnn" deixam a voz passar sem travar. Vá e volte devagar por essa região.' }
      ], exercicios: (r) => [
        escolha(r, 'A voz quebra quando sobe. O que tentar?', 'Subir mais leve', ['Subir gritando', 'Prender o ar', 'Levantar o queixo']), escolha(r, 'Que exercício ajuda a passar sem travar?', 'Vibrar os lábios', ['Gritar "ah"', 'Tossir']),
        verdade('Quebrar a voz no estudo é sinal de fracasso.', false, 'É informação: mostra onde trabalhar, com calma.'), missao('Vibre os lábios subindo e descendo, passando pela região que quebra.', 60), cante('Suba leve, em "nu": quatro notas.', [60, 64, 67, 69], 0.5, ['nu', 'nu', 'nu', 'nu']),
        montar(r, 'Ligar os registros.', ['lábios vibrando', 'em "uuu"', 'com uma vogal aberta', 'com a letra'])
      ] },
      { id: 'registros.mista', titulo: 'Voz mista', ideias: [
        { titulo: 'Um pouco de cada', texto: 'Misturar é levar a clareza do peito para cima, com a leveza da cabeça. Parece uma fala animada no agudo, sem esforço no pescoço.' },
        { titulo: 'Sem pressa', texto: 'Isso leva meses. Se o pescoço apertar ou a voz sair rouca depois, volte ao exercício leve. Aqui um professor faz muita diferença.' }
      ], exercicios: (r) => [
        escolha(r, 'Na voz mista, o pescoço fica…', 'solto', ['duro', 'esticado']), escolha(r, 'Que som ajuda a começar?', 'Um "nei" falado, como quem chama alguém', ['Um grito', 'Um sussurro']), cante('Em "nei", como uma fala animada.', [64, 67], 0.6, ['nei', 'nei']),
        escolha(r, 'A voz ficou rouca depois do treino. Isso quer dizer…', 'foi força demais: descanse e volte mais leve', ['está funcionando', 'precisa de mais volume']), verdade('Dá para aprender voz mista em um dia.', false, 'É coordenação fina: pede repetição leve por bastante tempo.'),
        cante('Cinco notas em "nei", sem apertar.', [60, 62, 64, 65, 67], 0.45, ['nei', 'nei', 'nei', 'nei', 'nei'])
      ] }
    ]
  },
  {
    id: 'palavra', modulo: 3, titulo: 'Vogais, consoantes e brilho', resumo: 'Fazer a letra chegar clara a quem ouve.', cor: '#4aa8ff', licoes: [
      { id: 'palavra.vogais', titulo: 'A nota mora na vogal', ideias: [
        { titulo: 'Vogal longa, consoante curta', texto: 'Só a vogal sustenta a nota. Em "amor", segure o "o" e deixe o "r" para o último instante.' },
        { titulo: 'Mesmo espaço', texto: 'Passe por a, e, i, o, u sem mudar o tamanho de dentro da boca. Assim o volume e a cor ficam parelhos.' }
      ], exercicios: (r) => [
        escolha(r, 'Em "coração", na nota longa do fim, você segura…', 'o "ã"', ['o "ç"', 'o "r"', 'nada']), escolha(r, 'Quando fechar a consoante final?', 'No último instante', ['Logo no começo', 'Nunca']), cante('A mesma nota, trocando de vogal: a, e, i, o, u.', [60, 60, 60, 60, 60], 0.6, ['a', 'e', 'i', 'o', 'u']),
        escolha(r, 'O "i" agudo sai apertado. Tente…', 'abrir um pouco, perto de "ê"', ['fechar os dentes', 'sorrir mais']), montar(r, 'As vogais, da boca mais aberta à mais fechada, com os lábios arredondando.', ['a', 'ó', 'ô', 'u']), verdade('Consoantes atrapalham o canto e devem sumir.', false, 'Elas dão o ritmo e o sentido. Só precisam ser curtas.')
      ] },
      { id: 'palavra.diccao', titulo: 'Dicção', ideias: [
        { titulo: 'Exagere no estudo', texto: 'Fale a letra devagar, mexendo bem os lábios e a língua. Trava-línguas aquecem. Na hora de cantar, volte ao natural.' }
      ], exercicios: (r) => [
        missao('Diga cinco vezes, acelerando aos poucos: "O rato roeu a roupa do rei de Roma".', 45), escolha(r, 'Ninguém entendeu a letra. O primeiro ajuste é…', 'articular mais as consoantes', ['cantar mais alto', 'cantar mais agudo']), escolha(r, 'O "s" ficou chiando no microfone. Tente…', 'encurtar o "s" e cantar um pouco de lado', ['repetir o "s"', 'engolir o microfone']),
        escolha(r, 'O "p" estoura no microfone porque…', 'solta um jato de ar', ['é agudo', 'é uma vogal']), montar(r, 'Trabalhar a dicção.', ['falar devagar e exagerado', 'falar no ritmo', 'cantar exagerado', 'cantar natural']), verdade('Dicção clara pede maxilar solto.', true, 'Maxilar duro prende a língua e fecha as vogais.')
      ] },
      { id: 'palavra.dinamica', titulo: 'Forte e fraco', ideias: [
        { titulo: 'Volume com ar, e não com garganta', texto: 'Para crescer, mande o ar com mais firmeza e abra a boca. Para diminuir, mantenha o apoio: a nota fica baixinha, e não caída.' },
        { titulo: 'Guarde algo', texto: 'Se o verso já está no máximo, o refrão não tem para onde crescer.' }
      ], exercicios: (r) => [
        cante('Comece baixinho e cresça na mesma nota.', [60], 3, ['ah']), cante('Agora comece firme e diminua sem deixar a nota cair.', [62], 3, ['ah']), montar(r, 'Faça a música crescer.', ['primeiro verso', 'segundo verso', 'refrão', 'último refrão']),
        escolha(r, 'Ao cantar baixinho, a nota tende a…', 'cair, se o apoio sumir', ['subir sozinha sempre', 'ficar mais longa']), escolha(r, 'De onde deve vir o volume?', 'Do ar firme e da boca aberta', ['Da garganta apertada', 'Do pescoço esticado']), verdade('Cantar baixinho dispensa apoio.', false, 'É quando ele mais faz falta.')
      ] }
    ]
  },
  {
    id: 'saltos', modulo: 3, titulo: 'Cantar intervalos', resumo: 'Acertar os saltos de primeira.', cor: '#5b78f0', licoes: [
      { id: 'saltos.tercas', titulo: 'Terças', ideias: [
        { titulo: 'Clara e escura', texto: 'Terça maior, dó–mi, soa clara. Terça menor, dó–mi♭, soa escura. São as distâncias da segunda voz.', som: { grupos: [[60], [64], [60], [63]], passo: 0.7 } }
      ], exercicios: (r) => [
        ouvirIntervalo(r, [3, 4]), ouvirIntervalo(r, [3, 4]), cante('Terça maior: dó, mi.', [60, 64], 0.7, ['dó', 'mi']), cante('Terça menor: dó, mi♭.', [60, 63], 0.7, ['nu', 'nu']), cante('Subindo de duas em duas: dó, mi, ré, fá, mi, sol.', [60, 64, 62, 65, 64, 67], 0.45, ['dó', 'mi', 'ré', 'fá', 'mi', 'sol']),
        escolha(r, 'Terça maior tem quantos semitons?', '4', ['3', '5', '7'])
      ] },
      { id: 'saltos.quintas', titulo: 'Quartas e quintas', ideias: [
        { titulo: 'Abertas e fortes', texto: 'A quarta, dó–fá, abre muitos hinos e chamadas. A quinta, dó–sol, soa larga e firme.', som: { grupos: [[60], [65], [60], [67]], passo: 0.7 } }
      ], exercicios: (r) => [
        ouvirIntervalo(r, [5, 7]), ouvirIntervalo(r, [4, 5, 7]), ouvirIntervalo(r, [3, 7]), cante('Quarta: dó, fá.', [60, 65], 0.7, ['dó', 'fá']), cante('Quinta: dó, sol.', [60, 67], 0.7, ['dó', 'sol']), cante('Quinta descendo: sol, dó.', [67, 60], 0.7, ['sol', 'dó']),
        pares(r, 'Ligue o salto aos semitons.', [3, 4, 5, 7].map((s) => [intervalo(s).nome, String(s)] as const))
      ] },
      { id: 'saltos.oitava', titulo: 'Oitava e sexta', ideias: [
        { titulo: 'O salto grande', texto: 'Na oitava, a nota é a mesma e a energia muda. Prepare a boca e o ar da nota de cima antes de sair da de baixo. Não estique o pescoço.', som: { grupos: [[60], [72], [60], [69]], passo: 0.8 } }
      ], exercicios: (r) => [
        ouvirIntervalo(r, [7, 9, 12]), ouvirIntervalo(r, [9, 12]), ouvirIntervalo(r, [4, 9, 12]), cante('Sexta maior: dó, lá.', [60, 69], 0.7, ['dó', 'lá']), escolha(r, 'Antes de um salto grande para cima…', 'prepare a boca e o ar da nota de cima', ['levante o queixo', 'solte todo o ar']),
        escolha(r, 'Cantar a oitava de uma nota é cantar…', 'a mesma nota, mais aguda ou mais grave', ['oito vezes a nota', 'a nota vizinha']), missao('Deslize do dó grave ao dó agudo em "uuu" e depois salte direto, sem deslizar.', 45)
      ] }
    ]
  },
  {
    id: 'musica', modulo: 3, titulo: 'Estudar uma música', resumo: 'Do primeiro contato à interpretação.', cor: '#ff5a4f', licoes: [
      { id: 'musica.tom', titulo: 'O tom certo para você', ideias: [
        { titulo: 'Teste pelo refrão', texto: 'Cante a parte mais aguda. Se aperta, baixe um ou dois tons. Se o verso some no grave, suba. O tom do cantor original é dele, e não uma regra.' }
      ], exercicios: (r) => [
        escolha(r, 'O refrão aperta a garganta. O que fazer?', 'Baixar o tom', ['Cantar mais forte', 'Pular o refrão']), escolha(r, 'O verso ficou grave demais e some. O que fazer?', 'Subir o tom', ['Baixar mais', 'Encostar no microfone sempre']),
        ...alguns(r, [['C', 'B♭'], ['G', 'F'], ['D', 'C'], ['A', 'G']] as const, 2).map(([a, b]) => escolha(r, `A música está em ${a}. Um tom abaixo fica em…`, b, ['B♭', 'F', 'C', 'G', 'D', 'E'])), escolha(r, 'Que parte testar primeiro?', 'A mais aguda', ['A introdução', 'A mais lenta']), verdade('Cantar em outro tom é trapaça.', false, 'Cantores mudam o tom o tempo todo. O que importa é soar bem em você.')
      ] },
      { id: 'musica.metodo', titulo: 'Estudar por partes', ideias: [
        { titulo: 'Uma camada por vez', texto: 'Ouça várias vezes. Fale a letra no ritmo. Cante a melodia em "nu", sem a letra. Junte tudo devagar. Só depois pense na emoção.' },
        { titulo: 'Grave e ouça', texto: 'O ouvido de quem canta engana. Grave no celular, ouça no dia seguinte e anote uma coisa só para melhorar.' }
      ], exercicios: (r) => [
        montar(r, 'Aprender uma música.', ['ouvir', 'falar no ritmo', 'cantar em "nu"', 'juntar a letra', 'interpretar']), escolha(r, 'Uma frase sempre desafina. O que estudar?', 'Só ela, devagar, em "nu"', ['A música inteira, dez vezes', 'Outra música']), escolha(r, 'Por que cantar sem a letra?', 'Para cuidar só das notas', ['Para decorar a letra', 'Para cansar menos']),
        escolha(r, 'Sua voz gravada parece estranha porque…', 'você se ouve também por dentro da cabeça', ['a gravação está sempre errada', 'você desafinou']), missao('Escolha uma frase de uma música sua. Cante em "nu" cinco vezes e depois com a letra.', 120), verdade('Melhor anotar dez defeitos por vez.', false, 'Um por vez anda mais rápido.')
      ] },
      { id: 'musica.frase', titulo: 'Dizer a frase', ideias: [
        { titulo: 'Conte para alguém', texto: 'Escolha para quem você está cantando e o que quer dizer. Destaque uma palavra por frase. Se todas são importantes, nenhuma é.' }
      ], exercicios: (r) => [
        escolha(r, '"Eu nunca mais voltei." Para mostrar arrependimento, uma boa palavra para destacar é…', 'nunca', ['eu', 'mais nada']), escolha(r, 'Quantas palavras destacar em uma frase?', 'Uma, em geral', ['Todas', 'Nenhuma']), montar(r, 'Preparar a interpretação.', ['entender a letra', 'escolher para quem cantar', 'destacar uma palavra', 'cantar']),
        verdade('Emoção forte pede garganta apertada.', false, 'O apoio deixa a emoção sair sem machucar.'), escolha(r, 'Um silêncio antes da palavra importante…', 'chama a atenção para ela', ['é erro', 'atrasa a banda sempre']), missao('Fale a letra de uma música como se contasse a um amigo. Depois cante com a mesma intenção.', 120)
      ] }
    ]
  },
  // ------------------------------------------------------------------ avançado
  {
    id: 'segundavoz', modulo: 4, titulo: 'Segunda voz e coral', resumo: 'Cantar uma linha enquanto o outro canta a dele.', cor: '#22c7c0', licoes: [
      { id: 'segundavoz.tercas', titulo: 'Uma terça acima', ideias: [
        { titulo: 'O caminho mais comum', texto: 'Se a melodia faz dó, ré, mi, a segunda voz faz mi, fá, sol: duas notas da escala acima. A distância muda entre terça maior e menor para não sair do tom.', som: { grupos: [[60], [62], [64], [60, 64], [62, 65], [64, 67]], passo: 0.6 } }
      ], exercicios: (r) => [
        ...alguns(r, [['dó', 'mi'], ['ré', 'fá'], ['mi', 'sol'], ['fá', 'lá'], ['sol', 'si']] as const, 3).map(([a, b]) => escolha(r, `No tom de Dó, a terça acima de ${a} é…`, b, ['mi', 'fá', 'sol', 'lá', 'si', 'ré'])),
        montar(r, 'A melodia é dó, ré, mi, fá. Monte a terça acima.', ['mi', 'fá', 'sol', 'lá'], ['ré']), cante('Cante a segunda voz: mi, fá, sol.', [64, 65, 67], 0.6, ['mi', 'fá', 'sol']), escolha(r, 'Uma voz ou duas?', 'Duas', ['Uma'], { som: { grupos: [[60, 64], [62, 65], [64, 67]], passo: 0.7 } })
      ] },
      { id: 'segundavoz.acorde', titulo: 'Achar a nota no acorde', ideias: [
        { titulo: 'Três lugares', texto: 'Quando o acorde soa, há três notas esperando voz: a 1ª, a 3ª e a 5ª. Ouça as três e escolha a que ninguém está cantando.', som: { grupos: [[60, 64, 67], [60], [64], [67]], passo: 0.8 } }
      ], exercicios: (r) => [
        ...[0, 1].map(() => { const c = um(r, ['C', 'F', 'G', 'Am']), a = M.alturas(c, 60), q = Math.floor(r() * 3); return escolha(r, 'Soou o acorde e depois uma nota dele. Qual?', ['A 1ª', 'A 3ª', 'A 5ª'][q], ['A 1ª', 'A 3ª', 'A 5ª'], { som: { grupos: [a, [a[0]], [a[1]], [a[2]], [a[q]]], passo: 0.7 } }) }),
        { ...cante('Ouça o acorde de C e cante a 3ª: mi.', [64], 1, ['mi']), som: { grupos: [[60, 64, 67], [64]], passo: 1 } }, { ...cante('Agora a 5ª: sol.', [67], 1, ['sol']), som: { grupos: [[60, 64, 67], [67]], passo: 1 } },
        ...alguns(r, ['F', 'G', 'Am', 'D'], 2).map((c) => escolha(r, `Qual é a 3ª de ${c}?`, M.notasDoAcorde(c)[1], M.NATURAIS.concat('F♯'), { som: acorde(c) }))
      ] },
      { id: 'segundavoz.manter', titulo: 'Não ser puxado', ideias: [
        { titulo: 'Segure a sua linha', texto: 'O ouvido quer ir para a melodia. Aprenda a sua linha sozinha, até ela virar uma música. Depois cante com a outra voz baixinha, e aumente aos poucos.' },
        { titulo: 'Misture', texto: 'Em grupo, se você não ouve o vizinho, está alto demais. Combine as vogais e o fim das palavras.' }
      ], exercicios: (r) => [
        montar(r, 'Aprender a segunda voz.', ['a linha sozinha', 'com a melodia baixinha', 'com a melodia igual', 'sem apoio']), { ...cante('A melodia fica em dó. Cante mi, por cima.', [64], 2, ['mi']), som: { grupos: [[60, 64], [60]], passo: 1.2 } }, escolha(r, 'Você não ouve a pessoa ao lado. O que fazer?', 'Cantar mais baixo', ['Cantar mais alto', 'Tapar os ouvidos']),
        escolha(r, 'O que o grupo combina para soar junto?', 'As vogais e o fim das palavras', ['A roupa', 'O volume máximo']), escolha(r, 'Você sempre cai na melodia. O melhor treino é…', 'cantar a sua linha sozinha até decorar', ['cantar mais forte', 'desistir da segunda voz']), verdade('No coral, a voz que mais aparece é a melhor.', false, 'O objetivo é soar como uma voz só.')
      ] }
    ]
  },
  {
    id: 'estilo', modulo: 4, titulo: 'Estilo', resumo: 'Vibrato, enfeites e a sua cor.', cor: '#ef4487', licoes: [
      { id: 'estilo.vibrato', titulo: 'Vibrato', ideias: [
        { titulo: 'Uma onda pequena', texto: 'É a nota balançando de leve e por igual em volta da altura. Aparece quando há apoio e garganta solta. Primeiro segure a nota reta; o vibrato vem no fim dela.' }
      ], exercicios: (r) => [
        cante('Nota reta, 3 segundos.', [60], 3, ['ah']), escolha(r, 'O vibrato saudável vem de…', 'apoio e garganta solta', ['tremer o queixo', 'apertar a barriga em socos']), escolha(r, 'Onde ele costuma soar bem?', 'No fim das notas longas', ['Em toda nota curta', 'Na respiração']), verdade('Sem vibrato a voz é ruim.', false, 'É escolha de estilo. Muita música pop usa pouco.'),
        ...[0, 1].map(() => { const v = r() < 0.5; return escolha(r, 'Nota reta ou balançando?', v ? 'Balançando' : 'Reta', ['Reta', 'Balançando'], { som: { grupos: Array.from({ length: 10 }, (_, i) => [v ? 64 + (i % 2 ? 0.4 : -0.4) : 64]), passo: 0.12 } }) }), missao('Segure uma nota confortável e balance devagar entre ela e meio tom acima. Acelere aos poucos.', 60)
      ] },
      { id: 'estilo.melisma', titulo: 'Melismas', ideias: [
        { titulo: 'Muitas notas, uma sílaba', texto: 'Comum no gospel e no R&B. Parece improviso, mas quase sempre é a pentatônica. Aprenda devagar, nota por nota, e só depois acelere.', som: seguidas([72, 69, 67, 64, 62, 60], 0.22) }
      ], exercicios: (r) => [
        montar(r, 'A pentatônica de Dó, que serve de base.', ['dó', 'ré', 'mi', 'sol', 'lá'], ['fá']), cante('Devagar, em um "ah" só: sol, mi, ré, dó.', [67, 64, 62, 60], 0.45, ['a', 'a', 'a', 'a']), cante('Com volta: mi, sol, mi, ré, dó.', [64, 67, 64, 62, 60], 0.4, ['a', 'a', 'a', 'a', 'a']),
        escolha(r, 'Melisma embolado é sinal de…', 'velocidade antes da hora', ['falta de volume', 'voz grave']), escolha(r, 'Quantos enfeites pôr na música?', 'Poucos, onde a letra pede', ['Um por palavra', 'O máximo possível']), ...[0].map(() => { const m = r() < 0.5; return escolha(r, 'Uma nota ou melisma?', m ? 'Melisma' : 'Uma nota', ['Melisma', 'Uma nota'], { som: seguidas(m ? [72, 69, 67, 64, 62, 60] : [64], 0.2) }) })
      ] },
      { id: 'estilo.cor', titulo: 'A sua cor', ideias: [
        { titulo: 'Copie para aprender', texto: 'Imite três cantores diferentes na mesma frase. Repare no que cada um faz com o ar, as vogais e o tempo. Depois cante do seu jeito: vai sobrar um pouco de cada um.' },
        { titulo: 'Efeitos com cuidado', texto: 'Drive e voz rasgada pedem técnica. Sem orientação, podem machucar. Se arde ou deixa rouco, não está certo.' }
      ], exercicios: (r) => [
        escolha(r, 'Imitar outros cantores serve para…', 'descobrir recursos novos', ['perder a própria voz', 'nada']), escolha(r, 'O drive ardeu a garganta. O que fazer?', 'Parar e procurar orientação', ['Insistir', 'Beber algo gelado e seguir']), pares(r, 'Ligue o recurso ao efeito.', [['Mais ar', 'intimidade'], ['Som firme', 'segurança'], ['Atrasar a palavra', 'conversa']], 3),
        escolha(r, 'Atrasar um pouco a letra, sobre um pulso firme, soa…', 'relaxado', ['errado, sempre', 'mais agudo']), verdade('Existe uma única voz bonita.', false, 'As vozes mais lembradas são justamente as diferentes.'), missao('Cante a mesma frase de três jeitos: íntima, firme e brincando com o tempo.', 90)
      ] }
    ]
  },
  {
    id: 'aovivo', modulo: 4, titulo: 'Microfone e palco', resumo: 'Cantar com banda sem perder a voz.', cor: '#f5c02c', licoes: [
      { id: 'aovivo.microfone', titulo: 'Microfone', ideias: [
        { titulo: 'Perto e na direção da boca', texto: 'A poucos dedos da boca, para um som cheio. Afaste um pouco nas notas fortes. Segure pelo corpo, sem tapar a cabeça do microfone.' },
        { titulo: 'O apito', texto: 'Microfonia acontece quando o microfone ouve a caixa. Não aponte para ela, e peça para abaixar o retorno.' }
      ], exercicios: (r) => [
        escolha(r, 'Na nota mais forte, o microfone…', 'vai um pouco para longe', ['encosta na boca', 'vai para a caixa']), escolha(r, 'Apitou. A primeira coisa é…', 'tirar o microfone da frente da caixa', ['tapar com a mão', 'aumentar o volume']), escolha(r, 'Tapar a cabeça do microfone…', 'piora o som e pode dar microfonia', ['melhora o grave sempre', 'protege a voz']),
        escolha(r, 'Longe demais, a voz fica…', 'fina e baixa', ['mais grave', 'mais alta']), verdade('Com microfone, não preciso de apoio.', false, 'Ele aumenta tudo, também o ar escapando e a nota caindo.'), escolha(r, 'Na passagem de som, cante também…', 'a parte mais forte da música', ['só a mais baixinha', 'nada: basta falar "som, som"'], { porque: 'Assim o volume já fica certo para o refrão.' })
      ] },
      { id: 'aovivo.banda', titulo: 'Com a banda', ideias: [
        { titulo: 'Ouça a sua voz', texto: 'Sem se ouvir, a gente grita. Peça mais voz no retorno, ou menos banda. Combine com um músico quem dá a primeira nota.' },
        { titulo: 'A entrada', texto: 'Ache a sua primeira nota dentro do acorde da introdução e guarde-a na cabeça até a hora de entrar.', som: { grupos: [[48, 60, 64, 67], [64]], passo: 1.3 } }
      ], exercicios: (r) => [
        escolha(r, 'Você não se ouve no palco. O que pedir?', 'Mais voz no retorno', ['Mais bateria', 'Que apaguem a luz']), ...alguns(r, ['C', 'G', 'F', 'Am'], 1).map((c) => escolha(r, `A introdução acaba em ${c}. Uma boa primeira nota é…`, M.notasDoAcorde(c)[0], M.escala('C', 'maior').filter((x) => !M.notasDoAcorde(c).includes(x)), { som: acorde(c) })),
        { ...cante('Ouça o acorde e entre em mi.', [64], 1, ['mi']), som: { grupos: [[48, 60, 64, 67]], passo: 1 } }, escolha(r, 'A banda está em G e você quer meio tom abaixo. Fica em…', 'F♯', ['F', 'A', 'G♯']), escolha(r, 'O que combinar com a banda antes de começar?', 'O tom, a velocidade e o final', ['Só o volume', 'Nada: tudo se acerta na hora']), verdade('Se eu não me ouço, devo cantar mais forte.', false, 'É o caminho mais curto para a rouquidão.')
      ] },
      { id: 'aovivo.rotina', titulo: 'Aguentar o ensaio', ideias: [
        { titulo: 'Poupar também é técnica', texto: 'No ensaio longo, cante leve nas repetições e deixe a força para uma passada. Faça pausas. Fale pouco entre as músicas, em especial onde há barulho.' },
        { titulo: 'Desacelerar', texto: 'Depois, cinco minutos de lábios vibrando e "mmm" descendo ajudam a voz a voltar ao normal.' }
      ], exercicios: (r) => [
        escolha(r, 'Quinta repetição do refrão no ensaio. Como cantar?', 'Leve, guardando a voz', ['Com força total', 'Gritando']), montar(r, 'O dia do show.', ['dormir bem', 'aquecer', 'cantar', 'desaquecer']), escolha(r, 'No intervalo, o melhor é…', 'água e pouca conversa', ['gritar com os amigos', 'pigarrear']), respire('Desacelere: solte em "mmm" descendo.', 60, [['Inspire', 3], ['mmm descendo', 7]]),
        verdade('Remédio para garganta resolve a rouquidão antes do show.', false, 'Ele pode esconder a dor e deixar você se machucar. Rouquidão pede descanso e, se continuar, médico.'), escolha(r, 'Quem procurar para cuidar da técnica no dia a dia?', 'Professor de canto ou fonoaudiólogo', ['Ninguém', 'O técnico de som'])
      ] }
    ]
  }
]
