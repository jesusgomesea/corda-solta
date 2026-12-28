// Curso de teclado e piano. O `id` da lição faz parte do progresso guardado: não mude.
import { alguns, embaralhar, escolha, junto, montar, pares, seguidas, um, verdade, type Exercicio, type Figura, type MarcaTecla, type NasTeclas, type Som, type Sorte } from './exercicios'
import * as M from './musica'
import { TONS_FACEIS, batida, cifras, comNome, n, ritmo, type Unidade } from './pecas'

// ---------- peças que se repetem
const BRANCAS = [60, 62, 64, 65, 67, 69, 71]
const PRETAS = [61, 63, 66, 68, 70]
const nome = (m: number, bemol = false) => M.nomeDoMidi(m, bemol)
const marcas = (l: number[], textos?: (string | number)[]): MarcaTecla[] => l.map((midi, i) => ({ midi, texto: String(textos?.[i] ?? nome(midi)) }))
const fig = (l: number[], textos?: (string | number)[], de = 60, ate = 72): Figura => ({ tipo: 'teclas', marcas: marcas(l, textos), de, ate })
/** Vale em qualquer oitava. */
const ache = (nota: string): NasTeclas => ({ tipo: 'teclas', modo: 'uma', certos: [60 + M.classeDe(nota)], oitava: true, de: 60, ate: 76, pergunta: `Ache ${n(nota)}.` })
const melodia = (pergunta: string, notas: number[], porque?: string, de = 60, ate = 72): NasTeclas => ({ tipo: 'teclas', modo: 'ordem', certos: notas, de, ate, pergunta, porque, som: seguidas(notas, 0.45) })
const monte = (cifra: string, pergunta = `Monte ${cifra} nas teclas.`): NasTeclas => ({ tipo: 'teclas', modo: 'todas', certos: M.alturas(cifra, 60), oitava: true, notas: M.notasDoAcorde(cifra), de: 60, ate: 84, pergunta, porque: `Notas de ${cifra}: ${M.notasDoAcorde(cifra).join(', ')}.` })
const INVERSOES = ['posição fundamental', '1ª inversão', '2ª inversão', '3ª inversão']
const inverta = (cifra: string, qual: number): NasTeclas => ({ tipo: 'teclas', modo: 'todas', certos: M.inversao(cifra, qual), notas: M.notasDoAcorde(cifra), de: 60, ate: 84, pergunta: `Monte ${cifra} na ${INVERSOES[qual]}, a partir de ${n(nome(M.inversao(cifra, qual)[0]))}.`, porque: `De baixo para cima: ${M.inversao(cifra, qual).map((x) => nome(x)).join(', ')}.` })
const queTecla = (r: Sorte, midi: number, bemol = false): Exercicio => escolha(r, 'Que nota é esta?', comNome(nome(midi, bemol)), (M.ehPreta(midi) ? PRETAS.map((x) => nome(x, bemol)) : M.NATURAIS).map(comNome), { figura: { tipo: 'teclas', marcas: [{ midi, texto: '?' }], de: 60, ate: 72 }, som: seguidas([midi]) })
const queAcorde = (r: Sorte, cifra: string, outros: string[], qual = 0): Exercicio => escolha(r, 'Que acorde é este?', cifra, outros, { figura: fig(M.inversao(cifra, qual), undefined, 60, 84), som: junto(M.inversao(cifra, qual)) })
const toque = (midi: number): Exercicio => ({ tipo: 'tocar', nota: midi, pergunta: `No seu teclado, toque ${n(nome(midi))}${midi === 60 ? ', o Dó central' : ''}.`, figura: fig([midi], undefined, 60, 76) })
const toqueAcorde = (cifra: string): Exercicio => ({ tipo: 'tocar', acorde: cifra, pergunta: `No seu teclado, toque ${cifra} e deixe soar.`, figura: fig(M.alturas(cifra, 60), undefined, 60, 84) })
const missao = (pergunta: string, segundos: number, bpm?: number, figura?: Figura, porque?: string): Exercicio => ({ tipo: 'missao', pergunta, segundos, bpm, figura, porque })
/** A tônica na mão esquerda e o acorde na direita. */
const comBaixo = (c: string) => [36 + M.classeDe(M.lerCifra(c).tonica), ...M.alturas(c, 60)]
const acordes = (l: string[], passo = 1): Som => ({ grupos: l.map(comBaixo), passo })
const naPauta = (r: Sorte, passo: number, clave: 'sol' | 'fa'): Exercicio => {
  const nota = M.NATURAIS[(((clave === 'sol' ? 2 : 4) + passo) % 7 + 7) % 7]
  return escolha(r, 'Que nota está escrita?', comNome(nota), M.NATURAIS.map(comNome), { figura: { tipo: 'pauta', passo, clave }, porque: `É ${n(nota)}.` })
}
const CINCO = [60, 62, 64, 65, 67], ESCALA = [60, 62, 64, 65, 67, 69, 71, 72]

export const TECLADO: Unidade[] = [
  // ------------------------------------------------------------------ teoria
  {
    id: 'teclas', modulo: 1, titulo: 'Conhecer as teclas', resumo: 'O desenho que se repete e o nome de cada tecla.', cor: '#22c7c0', licoes: [
      { id: 'teclas.grupos', titulo: 'O desenho que se repete', ideias: [
        { titulo: 'Duas pretas, três pretas', texto: 'As teclas pretas vêm em grupos de duas e de três. É por elas que você se localiza, sem precisar contar.', figura: fig(PRETAS, ['2', '2', '3', '3', '3']) },
        { titulo: 'Onde mora o Dó', texto: 'O Dó é a tecla branca logo à esquerda do grupo de duas pretas. O Fá fica à esquerda do grupo de três.', figura: fig([60, 65]), som: seguidas([60, 65], 0.7) }
      ], exercicios: (r) => [
        escolha(r, 'O Dó fica à esquerda de qual grupo?', 'Das duas pretas', ['Das três pretas', 'De nenhum', 'Muda em cada oitava'], { figura: fig([], [], 60, 76) }),
        escolha(r, 'E o Fá?', 'Das três pretas', ['Das duas pretas', 'Do Dó', 'Da ponta do teclado']),
        ache('C'), ache('F'), queTecla(r, 60), queTecla(r, 65),
        escolha(r, 'Quantas teclas pretas há entre um Dó e o Dó seguinte?', '5', ['7', '3', '12'], { porque: 'Um grupo de duas e um de três.' }),
        verdade('Para a direita, o som fica mais agudo.', true, 'Esquerda é grave, direita é aguda.')
      ] },
      { id: 'teclas.brancas', titulo: 'As sete brancas', ideias: [
        { titulo: 'Dó, ré, mi, fá, sol, lá, si', texto: 'As brancas seguem a ordem das notas, e depois do Si vem outro Dó. Em letras: C, D, E, F, G, A e B.', figura: fig(BRANCAS), som: seguidas(ESCALA, 0.32) },
        { titulo: 'Use os vizinhos', texto: 'O Ré fica no meio das duas pretas. O Mi, à direita delas. O Si, à direita das três.' }
      ], exercicios: (r) => [
        pares(r, 'Ligue a letra à nota.', M.NATURAIS.map((x) => [x, M.porExtenso(x)] as const), 5),
        ...alguns(r, [62, 64, 67, 69, 71], 3).map((m) => queTecla(r, m)), ...alguns(r, ['D', 'E', 'G', 'A', 'B'], 3).map(ache),
        escolha(r, 'Que nota fica no meio das duas pretas?', 'Ré', ['Dó', 'Mi', 'Sol']),
        melodia('Toque dó, ré, mi, nesta ordem.', [60, 62, 64])
      ] },
      { id: 'teclas.pretas', titulo: 'As pretas têm dois nomes', ideias: [
        { titulo: 'Sustenido e bemol', texto: '♯ sobe para a tecla vizinha da direita. ♭ desce para a da esquerda. A preta entre Dó e Ré é C♯ e também D♭.', figura: fig([61], ['C♯']) },
        { titulo: 'Brancas vizinhas', texto: 'Entre Mi e Fá e entre Si e Dó não há preta: elas já estão a um semitom.', figura: fig([64, 65, 71, 72]), som: seguidas([64, 65, 71, 72], 0.5) }
      ], exercicios: (r) => [
        pares(r, 'Ligue os dois nomes da mesma tecla.', [['C♯', 'D♭'], ['D♯', 'E♭'], ['F♯', 'G♭'], ['G♯', 'A♭'], ['A♯', 'B♭']]),
        ...alguns(r, PRETAS, 2).map((m) => queTecla(r, m)), ...alguns(r, PRETAS, 1).map((m) => queTecla(r, m, true)),
        ache(um(r, ['F♯', 'C♯', 'G♯'])), ache(um(r, ['B♭', 'E♭', 'A♭'])),
        escolha(r, 'De uma tecla para a vizinha, contando as pretas, é…', 'um semitom', ['um tom', 'uma oitava', 'uma terça']),
        escolha(r, 'Onde NÃO há tecla preta no meio?', 'Entre Mi e Fá', ['Entre Dó e Ré', 'Entre Sol e Lá', 'Entre Fá e Sol'])
      ] },
      { id: 'teclas.oitava', titulo: 'Oitavas e o Dó central', ideias: [
        { titulo: 'A mesma nota, mais longe', texto: 'De um Dó ao Dó seguinte são oito teclas brancas: uma oitava. Soam parecidos, um mais agudo.', figura: fig([60, 72]), som: { grupos: [[60], [72], [60, 72]], passo: 0.7 } },
        { titulo: 'O ponto de encontro', texto: 'O Dó central é o que fica mais perto do meio do teclado. A mão direita costuma ficar dali para a direita, e a esquerda, dali para a esquerda.' }
      ], exercicios: (r) => [
        escolha(r, 'Uma oitava tem quantos semitons?', '12', ['8', '7', '10']),
        ...[0, 1].map(() => { const s = r() < 0.5, b = um(r, BRANCAS); return escolha(r, 'É uma oitava?', s ? 'Sim' : 'Não', ['Sim', 'Não'], { som: seguidas([b, b + (s ? 12 : um(r, [9, 10, 11]))], 0.7) }) }),
        { tipo: 'teclas', modo: 'todas', certos: [60, 72], de: 60, ate: 76, pergunta: 'Marque o Dó central e o Dó uma oitava acima.', porque: 'Os dois ficam à esquerda de um grupo de duas pretas.' },
        escolha(r, 'O Dó central é…', 'o Dó mais perto do meio do teclado', ['a primeira tecla', 'o Dó mais agudo', 'uma tecla preta']),
        queTecla(r, um(r, [...BRANCAS, ...PRETAS])), toque(60), toque(67)
      ] }
    ]
  },
  {
    id: 'tempo', modulo: 1, titulo: 'Ritmo nas duas mãos', resumo: 'Quanto dura cada nota e como dividir o tempo.', cor: '#f5c02c', licoes: [
      { id: 'tempo.duracao', titulo: 'Segurar a tecla', ideias: [
        { titulo: 'O som dura enquanto você segura', texto: 'No órgão, o som fica igual até você soltar. No piano, ele vai sumindo. A figura escrita diz quantos tempos segurar.' },
        { titulo: 'Sempre a metade', texto: 'Semibreve vale 4 tempos; mínima, 2; semínima, 1; colcheia, meio.', som: { grupos: [[60], [60], [60], [60], [64], [64], [67]], passo: 0.5 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue a figura ao tempo.', [['Semibreve', '4 tempos'], ['Mínima', '2 tempos'], ['Semínima', '1 tempo'], ['Colcheia', '½ tempo']]),
        escolha(r, 'Quantas semínimas cabem em uma semibreve?', '4', ['2', '3', '8']),
        escolha(r, 'Uma mínima com ponto dura…', '3 tempos', ['2 tempos e meio', '4 tempos', '1 tempo'], { porque: 'O ponto soma metade: 2 + 1.' }),
        ritmo('Uma nota em cada tempo.', 'T·T·T·T·', 72), ritmo('Mínimas: no 1 e no 3.', 'T···T···', 72), ritmo('Colcheias.', 'TTTTTTTT', 64)
      ] },
      { id: 'tempo.compasso', titulo: 'O compasso', ideias: [
        { titulo: 'O tempo forte', texto: 'O compasso junta tempos em grupos. O primeiro é o mais forte: é nele que a mão esquerda costuma entrar.' },
        { titulo: '4/4 e 3/4', texto: 'Em 4/4 contamos até quatro: pop, rock e balada. Em 3/4, até três: é a valsa, com o baixo no 1 e o acorde no 2 e no 3.', som: { grupos: [[48], [64, 67], [64, 67], [43], [62, 65], [62, 65], [48], [64, 67], [64, 67]], passo: 0.42 } }
      ], exercicios: (r) => [
        escolha(r, 'Que compasso é este?', '3/4', ['4/4', '2/4'], { som: { grupos: [[48], [64, 67], [64, 67], [48], [64, 67], [64, 67]], passo: 0.42 } }),
        escolha(r, 'E este?', '4/4', ['3/4', '6/8'], { som: { grupos: [[48], [64, 67], [64, 67], [64, 67], [48], [64, 67], [64, 67], [64, 67]], passo: 0.42 } }),
        escolha(r, 'Na valsa, o que a mão esquerda toca no tempo 1?', 'O baixo', ['O acorde', 'Nada', 'A melodia']),
        ritmo('Valsa: os três tempos.', 'T·T·T·', 96, ['1', 'e', '2', 'e', '3', 'e']), ritmo('Só o tempo 1 da valsa.', 'T·····', 96, ['1', 'e', '2', 'e', '3', 'e']),
        verdade('No 3/4, o número de cima diz que há três tempos.', true, 'O de baixo diz que figura vale um tempo.')
      ] },
      { id: 'tempo.maos', titulo: 'Uma mão de cada vez', ideias: [
        { titulo: 'Junte devagar', texto: 'Primeiro a direita sozinha, depois a esquerda sozinha. Só então as duas, na metade da velocidade.' },
        { titulo: 'Ache os encontros', texto: 'Antes de tocar, olhe em que tempos as mãos caem juntas. Esses pontos seguram o resto.', figura: batida('T·TTT·TT') }
      ], exercicios: (r) => [
        verdade('Tocar as duas mãos na velocidade final desde o começo ensina mais rápido.', false, 'O erro também se aprende. Devagar, as mãos gravam o certo.'),
        montar(r, 'Em que ordem juntar as mãos?', ['direita sozinha', 'esquerda sozinha', 'as duas, devagar', 'na velocidade certa']),
        ritmo('A direita desta música.', 'T·TTT·TT', 66), ritmo('A esquerda: só no 1 e no 3.', 'T···T···', 66),
        escolha(r, 'Direita: 1, 2, "e", 3. Esquerda: 1 e 3. Onde elas caem juntas?', 'No 1 e no 3', ['Só no 1', 'No 2 e no "e"', 'Em todos']),
        missao('Mão esquerda no 1 e no 3, direita em todos os tempos, na mesa mesmo.', 60, 60)
      ] }
    ]
  },
  {
    id: 'claves', modulo: 1, titulo: 'Ler as duas claves', resumo: 'Sol para a mão direita, Fá para a esquerda.', cor: '#c255e8', licoes: [
      { id: 'claves.sol', titulo: 'Clave de Sol', ideias: [
        { titulo: 'A mão direita', texto: 'A clave de Sol enrola na 2ª linha: ali é o Sol. As linhas, de baixo para cima, são mi, sol, si, ré e fá. Os espaços são fá, lá, dó e mi.', figura: { tipo: 'pauta', passo: 2 } },
        { titulo: 'O Dó central', texto: 'Ele fica logo abaixo da pauta, com uma linha só dele.', figura: { tipo: 'pauta', passo: -2 } }
      ], exercicios: (r) => [
        ...alguns(r, [0, 1, 2, 3, 4, 5, 6, 7, 8], 4).map((p) => naPauta(r, p, 'sol')), naPauta(r, -2, 'sol'),
        montar(r, 'As linhas, de baixo para cima.', ['mi', 'sol', 'si', 'ré', 'fá']), montar(r, 'Os espaços, de baixo para cima.', ['fá', 'lá', 'dó', 'mi'])
      ] },
      { id: 'claves.fa', titulo: 'Clave de Fá', ideias: [
        { titulo: 'A mão esquerda', texto: 'Os dois pontos da clave cercam a 4ª linha: ali é o Fá. As linhas são sol, si, ré, fá e lá. Os espaços são lá, dó, mi e sol.', figura: { tipo: 'pauta', passo: 6, clave: 'fa' } },
        { titulo: 'O mesmo Dó, do outro lado', texto: 'Na clave de Fá, o Dó central fica logo acima da pauta. As duas claves se encontram nele.', figura: { tipo: 'pauta', passo: 10, clave: 'fa' } }
      ], exercicios: (r) => [
        ...alguns(r, [0, 1, 2, 3, 4, 5, 6, 7, 8], 4).map((p) => naPauta(r, p, 'fa')), naPauta(r, 10, 'fa'),
        montar(r, 'As linhas da clave de Fá, de baixo para cima.', ['sol', 'si', 'ré', 'fá', 'lá']),
        escolha(r, 'O Dó central, na clave de Fá, fica…', 'logo acima da pauta', ['logo abaixo da pauta', 'na 3ª linha', 'na 1ª linha'])
      ] },
      { id: 'claves.juntas', titulo: 'As duas juntas', ideias: [
        { titulo: 'Leia o caminho', texto: 'Não leia nota por nota. Ache a primeira e veja se a próxima sobe, desce ou repete: de uma linha para o espaço vizinho é uma tecla branca de distância.' }
      ], exercicios: (r) => [
        ...alguns(r, [-2, 0, 1, 2, 3, 4, 5], 2).map((p) => naPauta(r, p, 'sol')), ...alguns(r, [2, 3, 4, 5, 6, 7, 8, 10], 2).map((p) => naPauta(r, p, 'fa')),
        escolha(r, 'A nota passou de uma linha para o espaço logo acima. O que fazer?', 'Tocar a próxima branca à direita', ['Pular uma branca', 'Repetir a tecla', 'Tocar a branca à esquerda']),
        escolha(r, 'De uma linha para a linha seguinte são…', 'duas brancas: pula uma', ['uma branca', 'três brancas', 'uma preta']),
        escolha(r, 'Que clave a mão esquerda lê, em geral?', 'Fá', ['Sol', 'Dó', 'Nenhuma'])
      ] }
    ]
  },
  // ------------------------------------------------------------------ iniciante
  {
    id: 'maos', modulo: 2, titulo: 'Mãos no teclado', resumo: 'Postura, dedos e as primeiras melodias.', cor: '#4aa8ff', licoes: [
      { id: 'maos.postura', titulo: 'Sentar e apoiar', ideias: [
        { titulo: 'Corpo solto', texto: 'Sente na metade da frente do banco, com os pés no chão. O antebraço fica na altura das teclas, e os ombros, caídos.' },
        { titulo: 'Dedos curvos', texto: 'Imagine segurar uma laranja. Toque com a ponta dos dedos; o polegar toca de lado. Dor ou formigamento é sinal de parar.' }
      ], exercicios: (r) => [
        escolha(r, 'A altura certa do banco deixa o antebraço…', 'na altura das teclas', ['bem acima das teclas', 'abaixo das teclas', 'esticado']),
        escolha(r, 'Com que parte do dedo tocar?', 'A ponta, com o dedo curvo', ['A palma', 'O dedo esticado', 'A unha']),
        escolha(r, 'O punho deve ficar…', 'solto, na altura da mão', ['travado', 'bem abaixo das teclas', 'apoiado na madeira']),
        escolha(r, 'Sentiu dor no punho. E agora?', 'Parar, descansar e rever a postura', ['Tocar mais rápido', 'Apertar mais forte', 'Continuar até passar']),
        verdade('Os ombros devem subir quando a música fica forte.', false, 'A força vem do peso do braço; ombro erguido cansa e trava.')
      ] },
      { id: 'maos.dedos', titulo: 'Números dos dedos', ideias: [
        { titulo: 'O polegar é sempre o 1', texto: 'Nas duas mãos: polegar 1, indicador 2, médio 3, anelar 4 e mínimo 5. As mãos são um espelho.' },
        { titulo: 'Posição de Dó', texto: 'Polegar direito no Dó e um dedo em cada branca, até o Sol. Na esquerda, quem fica no Dó é o mínimo.', figura: fig(CINCO, [1, 2, 3, 4, 5]), som: seguidas(CINCO, 0.4) }
      ], exercicios: (r) => [
        pares(r, 'Ligue o dedo ao número.', [['Polegar', '1'], ['Indicador', '2'], ['Médio', '3'], ['Anelar', '4'], ['Mínimo', '5']], 5),
        ...alguns(r, [1, 2, 3, 4], 2).map((i) => escolha(r, `Mão direita na posição de Dó. O dedo ${i + 1} toca…`, M.porExtenso(nome(CINCO[i])), CINCO.map((m) => M.porExtenso(nome(m))))),
        escolha(r, 'Na mão esquerda, com a posição de Dó, que dedo toca o Dó?', '5', ['1', '3', '2'], { porque: 'A esquerda é um espelho: o mínimo fica no grave.' }),
        melodia('Toque os cinco dedos, do Dó ao Sol.', CINCO), melodia('Agora volte, do Sol ao Dó.', [...CINCO].reverse()),
        missao('Mão direita: suba e desça do Dó ao Sol, sem pressa e com o mesmo volume.', 60, 60, fig(CINCO, [1, 2, 3, 4, 5]))
      ] },
      { id: 'maos.melodia', titulo: 'Primeiras melodias', ideias: [
        { titulo: 'Passo, salto e repetição', texto: 'Uma melodia só faz três coisas: anda para a tecla vizinha, salta ou repete. Ouça e veja qual é.', som: seguidas([64, 64, 62, 60, 62, 64], 0.45) }
      ], exercicios: (r) => [
        ...embaralhar(r, [['anda para a vizinha', [60, 62, 64, 65]], ['salta', [60, 64, 67, 64]], ['repete', [64, 64, 64, 64]]] as [string, number[]][]).slice(0, 2).map(([certo, l]) => escolha(r, 'O que esta melodia faz?', certo, ['anda para a vizinha', 'salta', 'repete'], { som: seguidas(l, 0.45) })),
        melodia('Toque: mi, ré, dó, ré, mi.', [64, 62, 60, 62, 64]), melodia('Com um salto: dó, mi, sol, mi, dó.', [60, 64, 67, 64, 60]),
        { ...melodia('Ouça e repita as três notas. A primeira é Dó.', [60, ...alguns(r, [62, 64, 65, 67], 2)]), pergunta: 'Aperte Ouvir e repita as três notas. A primeira é Dó.', porque: 'Tocar de ouvido se aprende assim: poucas notas por vez.' },
        toque(64),
        missao('Invente uma melodia com as cinco notas. Termine no Dó.', 60, 70, fig(CINCO))
      ] },
      { id: 'maos.esquerda', titulo: 'A mão esquerda', ideias: [
        { titulo: 'O chão da música', texto: 'A esquerda toca os graves. Comece com uma nota longa por compasso: a que dá nome ao acorde.', figura: fig([48, 53, 55], undefined, 48, 60), som: seguidas([48, 53, 55, 48], 0.9) }
      ], exercicios: (r) => [
        { tipo: 'teclas', modo: 'ordem', certos: [48, 53, 55, 48], de: 48, ate: 60, pergunta: 'Toque os baixos: dó, fá, sol, dó, voltando ao mesmo Dó.', som: seguidas([48, 53, 55, 48], 0.7) },
        escolha(r, 'O acorde é F. Que nota a esquerda toca?', 'Fá', ['Dó', 'Lá', 'Sol']), escolha(r, 'O acorde é Am. E agora?', 'Lá', ['Dó', 'Mi', 'Ré']),
        escolha(r, 'Que clave guia essa mão?', 'Clave de Fá', ['Clave de Sol', 'Nenhuma']),
        escolha(r, 'Qual destes sons é o baixo?', 'O primeiro', ['O segundo'], { som: { grupos: [[48], [72]], passo: 0.9 } }),
        missao('Esquerda: uma nota longa por compasso, dó, fá, sol, dó. Direita: uma melodia de cinco notas.', 90, 60, cifras(['C', 'F', 'G', 'C']))
      ] }
    ]
  },
  {
    id: 'triades', modulo: 2, titulo: 'Primeiros acordes', resumo: 'Tocar uma, pular uma: seis acordes que já acompanham muita coisa.', cor: '#ff9330', licoes: [
      { id: 'triades.maiores', titulo: 'C, F e G', ideias: [
        { titulo: 'Toca uma, pula uma', texto: 'Do Dó, toque uma branca, pule uma, toque, pule, toque: dó, mi, sol. É o acorde de C. O mesmo desenho a partir do Fá dá F, e do Sol, G.', figura: fig([60, 64, 67]), som: acordes(['C', 'F', 'G', 'C']) },
        { titulo: 'Dedos 1, 3 e 5', texto: 'Na direita, polegar, médio e mínimo. Na esquerda, mínimo, médio e polegar.' }
      ], exercicios: (r) => [
        ...embaralhar(r, ['C', 'F', 'G']).map((c) => monte(c)), ...alguns(r, ['C', 'F', 'G'], 2).map((c) => queAcorde(r, c, ['C', 'F', 'G', 'Am', 'Dm'])),
        montar(r, 'As notas de G.', M.notasDoAcorde('G'), ['F', 'A']),
        escolha(r, 'Que dedos da mão direita tocam a tríade?', '1, 3 e 5', ['1, 2 e 3', '2, 3 e 4', '1, 4 e 5']), toqueAcorde('C')
      ] },
      { id: 'triades.menores', titulo: 'Am, Dm e Em', ideias: [
        { titulo: 'O mesmo desenho, outra cor', texto: 'Nas brancas, a partir de Lá, Ré e Mi, o acorde sai menor: a nota do meio fica um semitom mais perto da primeira.', figura: fig([57, 60, 64], undefined, 53, 72), som: acordes(['Am', 'Dm', 'Em', 'Am']) }
      ], exercicios: (r) => [
        ...embaralhar(r, ['Am', 'Dm', 'Em']).slice(0, 2).map((c) => monte(c)), queAcorde(r, um(r, ['Am', 'Dm', 'Em']), ['Am', 'Dm', 'Em', 'C', 'F']),
        ...[0, 1, 2].map(() => { const c = um(r, ['C', 'Cm', 'F', 'Fm', 'G', 'Gm']); return escolha(r, 'Maior ou menor?', c.endsWith('m') ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: { grupos: [M.alturas(c, 60), ...M.alturas(c, 60).map((x) => [x])], passo: 0.6 } }) }),
        escolha(r, 'O que muda de C para Cm?', 'A nota do meio desce um semitom', ['A primeira sobe', 'A última desce', 'Muda tudo'], { som: { grupos: [M.alturas('C'), M.alturas('Cm')], passo: 1.1 } }),
        monte('Cm', 'Transforme C em Cm: monte Cm.'), toqueAcorde('Am')
      ] },
      { id: 'triades.trocar', titulo: 'Trocar de acorde', ideias: [
        { titulo: 'Solte junto, pouse junto', texto: 'Olhe para o próximo acorde antes de sair do atual. Tire e ponha os três dedos ao mesmo tempo.' },
        { titulo: 'Quatro acordes', texto: 'C, G, Am e F, um por compasso, acompanham muitas músicas. A esquerda toca a nota que dá nome a cada um.', figura: cifras(['C', 'G', 'Am', 'F'], ['I', 'V', 'VIm', 'IV']), som: acordes(['C', 'G', 'Am', 'F']) }
      ], exercicios: (r) => [
        montar(r, 'Ponha na ordem que você ouviu na explicação.', ['C', 'G', 'Am', 'F'], [], { som: acordes(['C', 'G', 'Am', 'F'], 0.9) }), monte('G'), monte('F'), monte('Am'),
        escolha(r, 'De C para Am, quantas notas ficam iguais?', 'Duas: dó e mi', ['Nenhuma', 'Uma', 'Três']),
        escolha(r, 'Quando olhar para o próximo acorde?', 'Antes de soltar o atual', ['Depois de errar', 'Só no fim da música']),
        { tipo: 'missao', pergunta: 'Quantas trocas limpas de C para G cabem em um minuto?', segundos: 60, conta: 'Quantas trocas você fez?', meta: 30, figura: cifras(['C', 'G']) },
        missao('Toque C – G – Am – F em volta, um acorde por compasso.', 90, 66, cifras(['C', 'G', 'Am', 'F']))
      ] }
    ]
  },
  {
    id: 'escala', modulo: 2, titulo: 'A primeira escala', resumo: 'Passar o polegar e subir oito notas sem parar.', cor: '#2bb673', licoes: [
      { id: 'escala.polegar', titulo: 'Passar o polegar', ideias: [
        { titulo: 'Oito notas, cinco dedos', texto: 'Na direita: 1, 2, 3, e o polegar passa por baixo para o Fá. Depois 1, 2, 3, 4, 5. Prepare o polegar enquanto o 2 e o 3 tocam.', figura: fig(ESCALA, [1, 2, 3, 1, 2, 3, 4, 5]), som: seguidas(ESCALA, 0.32) },
        { titulo: 'Na esquerda', texto: 'Subindo: 5, 4, 3, 2, 1, e o dedo 3 passa por cima do polegar: 3, 2, 1.', figura: fig(ESCALA, [5, 4, 3, 2, 1, 3, 2, 1]) }
      ], exercicios: (r) => [
        montar(r, 'Dedos da mão direita na escala de Dó, subindo.', ['1', '2', '3', '1', '2', '3', '4', '5']), melodia('Toque a escala de Dó.', ESCALA),
        escolha(r, 'Na direita, depois do dedo 3 no Mi, quem toca o Fá?', 'O polegar', ['O dedo 4', 'O mínimo', 'O dedo 2']),
        escolha(r, 'Na esquerda, subindo, que dedo passa por cima do polegar?', 'O 3', ['O 5', 'O 2', 'O 4']),
        verdade('O cotovelo deve pular quando o polegar passa.', false, 'O braço acompanha a mão, sem solavanco.'),
        missao('Escala de Dó, mão direita, uma nota por tempo. Depois a esquerda.', 90, 60, fig(ESCALA, [1, 2, 3, 1, 2, 3, 4, 5]))
      ] },
      { id: 'escala.sol', titulo: 'Sol maior e Fá maior', ideias: [
        { titulo: 'Uma preta em cada', texto: 'Sol maior usa F♯. Fá maior usa B♭. O desenho de tons e semitons é o mesmo de Dó.', figura: fig([67, 69, 71, 72, 74, 76, 78, 79], undefined, 65, 81), som: seguidas([67, 69, 71, 72, 74, 76, 78, 79], 0.32) },
        { titulo: 'Fá pede outro dedo', texto: 'Na direita, a escala de Fá usa 1, 2, 3, 4 e só então o polegar passa, porque ele não gosta de teclas pretas.', figura: fig([65, 67, 69, 70, 72, 74, 76, 77], ['1', '2', '3', '4', '1', '2', '3', '4'], 65, 77) }
      ], exercicios: (r) => [
        montar(r, 'Monte a escala de Sol maior.', M.escala('G', 'maior'), ['F']), montar(r, 'Monte a escala de Fá maior.', M.escala('F', 'maior'), ['B']),
        melodia('Toque a escala de Sol, do Sol ao Sol.', [67, 69, 71, 72, 74, 76, 78, 79], 'A preta é o F♯.', 65, 81), melodia('Agora a de Fá.', [65, 67, 69, 70, 72, 74, 76, 77], 'A preta é o B♭.', 65, 77),
        escolha(r, 'Na escala de Fá, quantos dedos antes de passar o polegar?', '4', ['3', '5', '2']),
        escolha(r, 'Que preta aparece em Sol maior?', 'F♯', ['C♯', 'B♭', 'G♯'])
      ] },
      { id: 'escala.estudo', titulo: 'Como estudar', ideias: [
        { titulo: 'Pouco, todo dia', texto: 'Vinte minutos por dia valem mais que duas horas no domingo. Comece com cinco minutos de escala, passe aos acordes e termine com uma música.' },
        { titulo: 'Devagar é mais rápido', texto: 'Escolha a velocidade em que você não erra. Acertou três vezes seguidas? Suba um pouco. Errou duas? Desça.' }
      ], exercicios: (r) => [
        montar(r, 'Monte um estudo de 20 minutos.', ['escala, devagar', 'troca de acordes', 'trecho difícil', 'música inteira']),
        escolha(r, 'Um compasso sempre trava. O que estudar?', 'Só esse compasso, devagar', ['A música toda de novo', 'Outra música', 'Mais rápido']),
        escolha(r, 'Acertou três vezes a 60 bpm. E agora?', 'Suba para 64', ['Pule para 100', 'Desça para 40', 'Desligue o metrônomo']),
        verdade('Estudar as mãos separadas é perda de tempo.', false, 'É o caminho mais curto quando as duas juntas travam.'),
        escolha(r, 'Para que serve se gravar?', 'Ouvir o que não se percebe tocando', ['Tocar mais alto', 'Evitar o metrônomo', 'Nada']),
        missao('Escala de Dó com as duas mãos, separadas e depois juntas.', 120, 60)
      ] }
    ]
  },
  // ------------------------------------------------------------------ médio
  {
    id: 'inversoes', modulo: 3, titulo: 'Inversões', resumo: 'O mesmo acorde mais perto da mão.', cor: '#ef4487', licoes: [
      { id: 'inversoes.tres', titulo: 'Três jeitos de tocar C', ideias: [
        { titulo: 'Quem está embaixo', texto: 'Na posição fundamental, a tônica é a mais grave: dó, mi, sol. Leve o dó para cima e você tem a 1ª inversão: mi, sol, dó. Leve o mi, e é a 2ª: sol, dó, mi.', figura: fig(M.inversao('C', 1), undefined, 60, 79), som: { grupos: [0, 1, 2].map((i) => M.inversao('C', i)), passo: 1 } }
      ], exercicios: (r) => [
        inverta('C', 1), inverta('C', 2), inverta(um(r, ['F', 'G', 'Am']), 1),
        ...[0, 1].map(() => { const c = um(r, ['C', 'F', 'G', 'Am', 'Dm']), q = Math.floor(r() * 3); return escolha(r, `Isto é ${c}. Em que posição?`, INVERSOES[q], INVERSOES.slice(0, 3), { figura: fig(M.inversao(c, q), undefined, 60, 84), som: junto(M.inversao(c, q)), porque: `A mais grave é ${n(nome(M.inversao(c, q)[0]))}.` }) }),
        escolha(r, 'Na 1ª inversão, a nota mais grave é…', 'a terça', ['a tônica', 'a quinta', 'a sétima']), escolha(r, 'Inverter muda o nome do acorde?', 'Não: as notas são as mesmas', ['Sim', 'Só nos menores'])
      ] },
      { id: 'inversoes.perto', titulo: 'Andar pouco', ideias: [
        { titulo: 'A mão quase não sai do lugar', texto: 'De C para F, segure o dó e mova só duas notas: dó, fá, lá. É F na 2ª inversão. Para G, si, ré, sol. Fica mais fácil e soa mais ligado.', figura: fig([60, 65, 69], undefined, 59, 72), som: { grupos: [[48, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67]], passo: 1 } }
      ], exercicios: (r) => [
        escolha(r, 'De C (dó, mi, sol) para F, que nota não sai do lugar?', 'Dó', ['Mi', 'Sol', 'Nenhuma']), escolha(r, 'De C para G, qual nota os dois têm?', 'Sol', ['Dó', 'Mi', 'Ré']),
        escolha(r, 'De C para Am, que nota muda?', 'O sol vira lá', ['O dó vira ré', 'O mi vira fá', 'Todas']),
        { tipo: 'teclas', modo: 'todas', certos: [60, 65, 69], de: 60, ate: 72, pergunta: 'Você está em C: dó, mi, sol. Toque o F mais perto, sem mexer no dó.', porque: 'Dó, fá, lá: F na 2ª inversão.' },
        { tipo: 'teclas', modo: 'todas', certos: [60, 64, 69], de: 60, ate: 72, pergunta: 'De C, toque o Am mais perto.', porque: 'Dó, mi, lá: só uma nota se mexeu.' },
        ...[0, 1].map(() => { const perto = r() < 0.5; return escolha(r, 'Os acordes andam pouco ou pulam?', perto ? 'Andam pouco' : 'Pulam', ['Andam pouco', 'Pulam'], { som: { grupos: perto ? [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] : [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], passo: 0.8 } }) }),
        missao('C – F – G – C, sempre com o acorde mais perto na direita e a tônica na esquerda.', 90, 63, cifras(['C', 'F', 'G', 'C']))
      ] },
      { id: 'inversoes.baixo', titulo: 'Acordes com barra', ideias: [
        { titulo: 'C/E', texto: 'O que vem depois da barra é o baixo, na mão esquerda. C/E é C com mi no grave. Serve para o baixo andar passo a passo: C, G/B, Am.', figura: cifras(['C', 'G/B', 'Am', 'F']), som: { grupos: [[48, 64, 67, 72], [47, 62, 67, 71], [45, 60, 64, 69], [41, 60, 65, 69]], passo: 1.1 } }
      ], exercicios: (r) => [
        escolha(r, 'Em G/B, a mão esquerda toca…', 'Si', ['Sol', 'Ré', 'Lá']), escolha(r, 'Em D/F♯, a direita toca o acorde de…', 'D', ['F♯', 'Dm', 'G']),
        montar(r, 'Faça o baixo descer: dó, si, lá, sol.', ['C', 'G/B', 'Am', 'G']), escolha(r, 'C/E e C na 1ª inversão têm em comum…', 'o mi embaixo', ['o sol embaixo', 'nada', 'o fá']),
        { tipo: 'teclas', modo: 'ordem', certos: [60, 59, 57, 55], de: 53, ate: 60, pergunta: 'Toque o baixo de C – G/B – Am – G, descendo do Dó central.', som: seguidas([60, 59, 57, 55], 0.6) }, monte('D')
      ] }
    ]
  },
  {
    id: 'tons', modulo: 3, titulo: 'Tons e campo harmônico', resumo: 'Por que certos acordes combinam, em qualquer tom.', cor: '#5b78f0', licoes: [
      { id: 'tons.formula', titulo: 'A fórmula da escala', ideias: [
        { titulo: 'T T S T T T S', texto: 'Tom, tom, semitom, tom, tom, tom, semitom. Em Dó, os semitons caem justo onde não há preta. Nos outros tons, as pretas consertam o caminho.', figura: fig(ESCALA) }
      ], exercicios: (r) => [
        montar(r, 'Monte a fórmula da escala maior.', ['T', 'T', 'S', 'T', 'T', 'T', 'S']), ...alguns(r, ['D', 'A', 'B♭', 'E'], 2).map((t) => montar(r, `Escala de ${n(t)} maior.`, M.escala(t, 'maior'), [t === 'B♭' ? 'B' : 'F'])),
        melodia('Toque a escala de Ré, do Ré ao Ré.', M.ESCALAS.maior.graus.map((g) => 62 + M.semitonsDoGrau(g)).concat(74), 'As pretas são F♯ e C♯.', 60, 76),
        ...alguns(r, ['G', 'D', 'A', 'F', 'B♭'], 2).map((t) => { const q = (x: string) => `${Math.abs(M.armadura(x))}${M.armadura(x) > 0 ? '♯' : '♭'}`; return escolha(r, `Quantos acidentes tem ${n(t)} maior?`, q(t), ['G', 'D', 'A', 'F', 'B♭'].map(q)) }),
        escolha(r, 'Um tom são quantas teclas, contando as pretas?', 'Duas à frente', ['Uma à frente', 'Três à frente'])
      ] },
      { id: 'tons.campo', titulo: 'Sete acordes por tom', ideias: [
        { titulo: 'Só brancas, sete acordes', texto: 'Ande com o desenho "toca uma, pula uma" pelas brancas: C, Dm, Em, F, G, Am, B°. A ordem maior, menor, menor, maior, maior, menor, diminuto vale para todos os tons.', figura: cifras(M.campo('C'), M.GRAUS), som: { grupos: M.campo('C').map((c) => M.alturas(c, 60)), passo: 0.7 } }
      ], exercicios: (r) => [
        montar(r, 'A ordem do campo maior.', ['maior', 'menor', 'menor', 'maior', 'maior', 'menor', 'dim.']), ...alguns(r, ['G', 'F', 'D'], 1).map((t) => montar(r, `Os sete acordes de ${n(t)}.`, M.campo(t))),
        ...[0, 1, 2].map(() => { const t = um(r, TONS_FACEIS), i = 1 + Math.floor(r() * 5); return escolha(r, `No tom de ${t}, qual é o ${M.GRAUS[i]}?`, M.campo(t)[i], M.campo(t)) }), monte('Em'), monte('B°')
      ] },
      { id: 'tons.menor', titulo: 'A relativa menor', ideias: [
        { titulo: 'As mesmas teclas', texto: 'Lá menor usa as mesmas teclas de Dó maior, mas descansa no Lá. Todo tom maior tem a sua: conte seis notas para cima, ou três semitons para baixo.', som: seguidas([57, 59, 60, 62, 64, 65, 67, 69], 0.3) },
        { titulo: 'O sol que vira sol♯', texto: 'Na menor harmônica, a 7ª sobe. Com isso o acorde E7 puxa de volta para Am.', som: { grupos: [M.alturas('E7', 52), M.alturas('Am', 52)], passo: 1.2 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue o tom à relativa menor.', ['C', 'G', 'D', 'F', 'A', 'B♭'].map((t) => [t, M.relativaMenor(t)] as const), 5),
        melodia('Toque Lá menor natural, do Lá ao Lá.', [57, 59, 60, 62, 64, 65, 67, 69], 'Só brancas.', 57, 69), montar(r, 'Monte Lá menor harmônica.', M.escala('A', 'harmonica'), ['G']),
        ...[0, 1].map(() => { const m = r() < 0.5, b = 57 + Math.floor(r() * 5); return escolha(r, 'Maior ou menor?', m ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: seguidas(M.ESCALAS[m ? 'menor' : 'maior'].graus.map((g) => b + M.semitonsDoGrau(g)).concat(b + 12), 0.26) }) }),
        escolha(r, 'Que acorde puxa para Am?', 'E7', ['G7', 'D7', 'C']), monte('E')
      ] },
      { id: 'tons.funcoes', titulo: 'Sair e voltar para casa', ideias: [
        { titulo: 'Repouso, caminho, tensão', texto: 'C é a casa. F se afasta. G quer voltar. Quase toda música é um passeio entre os três.', som: acordes(['C', 'F', 'G', 'C'], 1.1) }
      ], exercicios: (r) => [
        pares(r, 'Ligue o grau à sensação.', [['I', 'repouso'], ['IV', 'afastamento'], ['V', 'tensão']], 3),
        escolha(r, 'Parece que acabou?', 'Sim: voltou para casa', ['Não: ficou no ar'], { som: acordes(['C', 'F', 'G', 'C'], 0.9) }), escolha(r, 'E agora?', 'Não: ficou no ar', ['Sim: voltou para casa'], { som: acordes(['C', 'Am', 'F', 'G'], 0.9) }),
        ...alguns(r, ['G', 'D', 'F', 'A'], 2).map((t) => montar(r, `I – IV – V – I no tom de ${t}.`, M.progressao(t, ['I', 'IV', 'V', 'I']), [], { som: acordes(M.progressao(t, ['I', 'IV', 'V', 'I']), 0.9) })),
        ...alguns(r, ['C', 'G', 'F'], 1).map((t) => montar(r, `I – V – VIm – IV no tom de ${t}.`, M.progressao(t, ['I', 'V', 'VIm', 'IV'])))
      ] }
    ]
  },
  {
    id: 'acompanhar', modulo: 3, titulo: 'Acompanhar', resumo: 'Transformar três notas em música.', cor: '#ff5a4f', licoes: [
      { id: 'acompanhar.arpejo', titulo: 'Quebrar o acorde', ideias: [
        { titulo: 'Arpejo', texto: 'Em vez de tocar tudo junto, toque uma nota de cada vez: dó, mi, sol, mi. Fica leve e cheio de movimento.', som: seguidas([60, 64, 67, 64, 60, 64, 67, 64], 0.28) },
        { titulo: 'Grave, agudo, meio, agudo', texto: 'Outro desenho antigo e muito usado na mão esquerda: dó, sol, mi, sol.', som: seguidas([48, 55, 52, 55, 48, 55, 52, 55], 0.28) }
      ], exercicios: (r) => [
        melodia('Arpejo de C: dó, mi, sol, mi.', [60, 64, 67, 64]), melodia('Grave, agudo, meio, agudo: dó, sol, mi, sol.', [60, 67, 64, 67]),
        ...[0, 1].map(() => { const j = r() < 0.5, c = M.alturas(um(r, ['C', 'F', 'G']), 60); return escolha(r, 'Junto ou arpejado?', j ? 'Junto' : 'Arpejado', ['Junto', 'Arpejado'], { som: j ? { grupos: [c, c], passo: 0.9 } : seguidas([c[0], c[1], c[2], c[1]], 0.3) }) }),
        escolha(r, 'Que clima o arpejo costuma dar?', 'Leve, com movimento', ['Pesado e seco', 'Silêncio']), ritmo('Colcheias iguais, como no arpejo.', 'TTTTTTTT', 70),
        missao('Arpeje C – Am – F – G, oito colcheias em cada.', 90, 63, cifras(['C', 'Am', 'F', 'G']))
      ] },
      { id: 'acompanhar.pop', titulo: 'Baixo e acorde', ideias: [
        { titulo: 'As mãos conversam', texto: 'A esquerda toca a tônica no 1 e no 3. A direita marca os quatro tempos. É a base de muita balada.', som: { grupos: [[48, 64, 67, 72], [64, 67, 72], [48, 64, 67, 72], [64, 67, 72], [45, 64, 69, 72], [64, 69, 72], [45, 64, 69, 72], [64, 69, 72]], passo: 0.6 } },
        { titulo: 'Espaço também é ritmo', texto: 'Se há voz, toque menos. Encha nos intervalos em que ela respira.' }
      ], exercicios: (r) => [
        ritmo('A direita da balada.', 'T·T·T·T·', 72), ritmo('Pop, com um empurrão antes do 3.', 'T··T·T··', 76), ritmo('A esquerda: 1, e o "e" do 2.', 'T··T····', 76),
        escolha(r, 'A cantora entrou. O que o teclado faz?', 'Toca menos e deixa espaço', ['Toca mais forte', 'Dobra a melodia o tempo todo', 'Acelera']),
        escolha(r, 'Na balada, a tônica cai em…', '1 e 3, na esquerda', ['2 e 4, na direita', 'nenhum tempo']),
        missao('Balada: esquerda no 1 e no 3, direita nos quatro tempos, em C – G – Am – F.', 120, 70, cifras(['C', 'G', 'Am', 'F']))
      ] },
      { id: 'acompanhar.pedal', titulo: 'O pedal', ideias: [
        { titulo: 'Ligar sem embolar', texto: 'O pedal da direita sustenta o som depois que você solta as teclas. Troque a cada acorde: o pé sobe quando a mão desce, e pisa de novo logo depois.' },
        { titulo: 'Menos é mais', texto: 'Nos graves o som embola mais rápido. Se ficou sujo, troque o pedal antes ou toque sem ele.' }
      ], exercicios: (r) => [
        montar(r, 'A troca de pedal, em ordem.', ['a mão toca o acorde novo', 'o pé sobe junto', 'o pé pisa de novo']), escolha(r, 'Quando trocar o pedal?', 'A cada mudança de acorde', ['Só no fim da música', 'Nunca', 'A cada dedo']),
        escolha(r, 'Onde o som embola mais?', 'Nos graves', ['Nos agudos', 'Em lugar nenhum']), verdade('Pisar no pedal deixa a música sempre melhor.', false, 'Sem trocar, os acordes se misturam.'),
        escolha(r, 'O som ficou sujo. O que tentar primeiro?', 'Trocar o pedal mais vezes', ['Tocar mais forte', 'Pisar com os dois pés', 'Aumentar o volume']),
        missao('C – F – G – C com pedal, limpando a cada acorde.', 90, 56, cifras(['C', 'F', 'G', 'C']))
      ] }
    ]
  },
  {
    id: 'setimas', modulo: 3, titulo: 'Acordes com sétima', resumo: 'Mais uma nota, muito mais cor.', cor: '#c255e8', licoes: [
      { id: 'setimas.tres', titulo: '7M, 7 e m7', ideias: [
        { titulo: 'Mais uma terça', texto: 'Continue o "toca uma, pula uma": dó, mi, sol, si é C7M, macio. Com si♭ é C7, que pede para seguir. Cm7 é aveludado.', figura: fig(M.alturas('C7M', 60)), som: { grupos: ['C7M', 'C7', 'Cm7'].map((c) => M.alturas(c, 60)), passo: 1.3 } }
      ], exercicios: (r) => [
        monte('C7M'), monte('C7'), monte(um(r, ['Am7', 'Dm7', 'Em7'])), montar(r, 'As notas de G7.', M.notasDoAcorde('G7'), ['F♯']),
        ...[0, 1].map(() => { const c = um(r, ['C7M', 'C7', 'Cm7']); return escolha(r, 'Qual você ouve?', c, ['C7M', 'C7', 'Cm7'], { som: { grupos: [M.alturas(c, 60), ...M.alturas(c, 60).map((x) => [x])], passo: 0.6 } }) }),
        pares(r, 'Ligue a cifra à fórmula.', [['C7M', '1 3 5 7'], ['C7', '1 3 5 ♭7'], ['Cm7', '1 ♭3 5 ♭7']], 3)
      ] },
      { id: 'setimas.v7', titulo: 'O V7 que resolve', ideias: [
        { titulo: 'Duas notas inquietas', texto: 'Em G7, o si quer subir para dó, e o fá quer descer para mi. É por isso que G7 leva a C.', figura: fig([59, 65], undefined, 59, 72), som: { grupos: [[59, 65], [60, 64], [43, 59, 62, 65], [48, 60, 64, 67]], passo: 1.1 } }
      ], exercicios: (r) => [
        ...alguns(r, ['C', 'F', 'G', 'D', 'B♭'], 3).map((t) => escolha(r, `Que acorde resolve em ${t}?`, `${M.grauDe(t, '5')}7`, ['G7', 'C7', 'D7', 'A7', 'F7'], { som: { grupos: [comBaixo(`${M.grauDe(t, '5')}7`), comBaixo(t)], passo: 1.2 } })),
        { tipo: 'teclas', modo: 'todas', certos: [60, 64], de: 59, ate: 72, pergunta: 'Você toca si e fá, de G7. Para onde elas vão em C?', som: { grupos: [[59, 65]] }, porque: 'O si sobe para dó, o fá desce para mi.' }, monte('G7'), monte('D7'),
        escolha(r, 'Que notas dão a tensão de G7?', 'Si e fá', ['Sol e ré', 'Sol e si', 'Ré e fá'])
      ] },
      { id: 'setimas.campo', titulo: 'O campo com sétimas', ideias: [
        { titulo: 'As sete cores', texto: 'Em Dó: C7M, Dm7, Em7, F7M, G7, Am7 e Bm7(♭5). Só o V tem a 7ª menor em um acorde maior: por isso ele aponta o tom.', figura: cifras(M.campoComSetima('C')), som: { grupos: M.campoComSetima('C').map((c) => M.alturas(c, 60)), passo: 0.75 } }
      ], exercicios: (r) => [
        ...alguns(r, ['C', 'G', 'F', 'D'], 1).map((t) => montar(r, `O campo de ${n(t)} com sétimas.`, M.campoComSetima(t))),
        ...[0, 1, 2].map(() => { const t = um(r, TONS_FACEIS), i = Math.floor(r() * 6); return escolha(r, `No tom de ${t}, o ${M.GRAUS[i].replace('m', '')} com sétima é…`, M.campoComSetima(t)[i], M.campoComSetima(t)) }),
        escolha(r, 'Uma música tem D7. O tom provável é…', 'G', ['D', 'C', 'A'], { porque: 'D7 é o V de G.' }), monte('F7M'), monte('Em7')
      ] }
    ]
  },
  // ------------------------------------------------------------------ avançado
  {
    id: 'aberturas', modulo: 4, titulo: 'Aberturas e cores', resumo: 'As mesmas cifras com som de disco.', cor: '#22c7c0', licoes: [
      { id: 'aberturas.casca', titulo: 'A casca do acorde', ideias: [
        { titulo: 'Terça e sétima bastam', texto: 'A 3ª diz se é maior ou menor; a 7ª, que tipo é. Com a tônica na esquerda, essas duas na direita já contam a harmonia. A 5ª justa pode sair.', som: { grupos: [[50, 60, 65], [43, 59, 65], [48, 59, 64]], passo: 1.2 } },
        { titulo: 'Elas quase não andam', texto: 'Em Dm7 – G7 – C7M, o dó desce para si e o fá desce para mi. O resto fica parado.' }
      ], exercicios: (r) => [
        ...alguns(r, ['Dm7', 'G7', 'C7M', 'Am7', 'F7M', 'D7'], 3).map((c) => { const x = M.notasDoAcorde(c); return montar(r, `A casca de ${c}: 3ª e 7ª.`, [x[1], x[3]], [x[0], x[2]], { som: junto(M.alturas(c, 60)) }) }),
        escolha(r, 'Que nota pode sair primeiro?', 'A quinta justa', ['A terça', 'A sétima', 'Nenhuma']),
        { tipo: 'teclas', modo: 'todas', certos: [59, 65], de: 59, ate: 72, pergunta: 'De Dm7 (fá e dó) para G7: toque si e fá, o mais perto.', porque: 'O fá ficou; o dó desceu para si.' },
        montar(r, 'II – V – I em Dó.', ['Dm7', 'G7', 'C7M'], ['Am7'], { som: { grupos: [[50, 60, 65], [43, 59, 65], [48, 59, 64]], passo: 1.1 } }),
        missao('Dm7 – G7 – C7M só com a casca na direita.', 90, 60, cifras(['Dm7', 'G7', 'C7M']))
      ] },
      { id: 'aberturas.nonas', titulo: 'Nonas e suspensos', ideias: [
        { titulo: 'Uma nota de brilho', texto: 'Some a 9ª, que é a 2ª uma oitava acima: Cadd9 é dó, mi, sol, ré. É o som aberto do pop e do worship.', figura: fig([60, 64, 67, 74], undefined, 60, 76), som: { grupos: [M.alturas('C', 60), M.alturas('Cadd9', 60)], passo: 1.2 } },
        { titulo: 'Suspenso', texto: 'No sus4, a 4ª entra no lugar da 3ª e o ouvido espera a volta.', som: { grupos: [M.alturas('Gsus4', 60), M.alturas('G', 60)], passo: 1.2 } }
      ], exercicios: (r) => [
        monte('Cadd9'), monte('Gsus4'), monte('Dsus2'), escolha(r, 'A 9ª de C é…', 'Ré', ['Si', 'Lá', 'Fá']), escolha(r, 'A 9ª de F é…', 'Sol', ['Lá', 'Mi', 'Ré']),
        escolha(r, 'Que nota sai no sus4?', 'A terça', ['A quinta', 'A tônica', 'A nona']),
        ...[0].map(() => { const c = um(r, ['C', 'Cadd9', 'Csus4']); return escolha(r, 'Qual você ouve?', c, ['C', 'Cadd9', 'Csus4'], { som: { grupos: [M.alturas(c, 60), ...M.alturas(c, 60).map((x) => [x])], passo: 0.55 } }) })
      ] },
      { id: 'aberturas.abertas', titulo: 'Abrir o acorde', ideias: [
        { titulo: 'Espaço entre as notas', texto: 'Tire a nota do meio e toque uma oitava acima ou abaixo: dó, sol, mi. O acorde aberto respira. Nos graves, deixe pelo menos uma quinta entre as notas, para não embolar.', figura: fig([48, 55, 64], undefined, 48, 67), som: { grupos: [[48, 52, 55], [48, 55, 64]], passo: 1.3 } }
      ], exercicios: (r) => [
        ...[0, 1].map(() => { const a = r() < 0.5; return escolha(r, 'Aberto ou fechado?', a ? 'Aberto' : 'Fechado', ['Aberto', 'Fechado'], { som: junto(a ? [48, 55, 64] : [60, 64, 67]) }) }),
        { tipo: 'teclas', modo: 'todas', certos: [48, 55, 64], de: 48, ate: 67, pergunta: 'Toque C aberto: dó, sol e mi, do grave para o agudo.', porque: 'O mi subiu uma oitava.' },
        escolha(r, 'Que intervalo soa limpo nos graves?', 'Quinta ou oitava', ['Terça', 'Segunda']), escolha(r, 'Há um baixista tocando. A mão esquerda…', 'evita os graves dele', ['dobra tudo mais alto', 'toca terças graves', 'para a música']), monte('Am7'),
        missao('C – G – Am – F com acordes abertos, usando as duas mãos.', 90, 60, cifras(['C', 'G', 'Am', 'F']))
      ] }
    ]
  },
  {
    id: 'tensoes', modulo: 4, titulo: 'Harmonia avançada', resumo: 'Acordes de fora do tom, com motivo.', cor: '#5b78f0', licoes: [
      { id: 'tensoes.secundarios', titulo: 'Um V7 para cada acorde', ideias: [
        { titulo: 'Chamar o próximo', texto: 'Qualquer acorde do tom pode ser chamado pelo próprio V7. Em Dó: A7 chama Dm, E7 chama Am, D7 chama G.', figura: cifras(['C', 'A7', 'Dm', 'G7']), som: acordes(['C', 'A7', 'Dm', 'G7', 'C']) }
      ], exercicios: (r) => [
        ...alguns(r, ['Dm', 'Em', 'F', 'G', 'Am'], 3).map((a) => escolha(r, `Quem chama ${a}?`, `${M.grauDe(a[0], '5')}7`, ['A7', 'B7', 'C7', 'D7', 'E7'], { som: { grupos: [comBaixo(`${M.grauDe(a[0], '5')}7`), comBaixo(a)], passo: 1.2 } })),
        montar(r, 'Chame o Am com o V7 dele.', ['C', 'E7', 'Am', 'F'], ['D7']), monte('A7'), monte('E7'), escolha(r, 'Que preta o A7 traz para o tom de Dó?', 'C♯', ['F♯', 'B♭', 'G♯'])
      ] },
      { id: 'tensoes.emprestimo', titulo: 'Emprestar do menor', ideias: [
        { titulo: 'Fm em Dó maior', texto: 'Troque F por Fm antes de voltar para C: o lá desce para lá♭, e depois para sol. Uma nota, e muda o clima inteiro.', som: { grupos: [[48, 60, 64, 67], [41, 60, 65, 69], [41, 60, 65, 68], [48, 60, 64, 67]], passo: 1.1 } },
        { titulo: 'Final épico', texto: 'A♭ – B♭ – C: dois acordes do Dó menor que sobem para casa.', som: { grupos: [[44, 60, 63, 68], [46, 62, 65, 70], [48, 64, 67, 72]], passo: 1.1 } }
      ], exercicios: (r) => [
        monte('Fm'), monte('A♭'), escolha(r, 'De F para Fm, que nota muda?', 'O lá desce para lá♭', ['O fá sobe', 'O dó desce', 'Todas']), montar(r, 'O final épico em Dó.', ['A♭', 'B♭', 'C'], ['G']),
        ...alguns(r, ['G', 'D', 'F'], 1).map((t) => montar(r, `I – IV – IVm – I em ${t}.`, M.progressao(t, ['I', 'IV', 'IVm', 'I']))),
        ...[0].map(() => { const m = r() < 0.5; return escolha(r, 'O terceiro acorde é F ou Fm?', m ? 'Fm' : 'F', ['F', 'Fm'], { som: { grupos: [M.alturas('C', 60), [60, 65, 69], [60, 65, m ? 68 : 69], M.alturas('C', 60)], passo: 0.9 } }) })
      ] },
      { id: 'tensoes.modos', titulo: 'Modos nas teclas brancas', ideias: [
        { titulo: 'Sete pontos de partida', texto: 'Toque só brancas começando em cada nota: de Ré é dórico; de Mi, frígio; de Fá, lídio; de Sol, mixolídio. As teclas são as mesmas, e o clima muda.', som: { grupos: [62, 64, 65, 67, 69, 71, 72, 74].map((x) => [x]), passo: 0.3 } }
      ], exercicios: (r) => [
        pares(r, 'Só brancas, começando em…', [['Ré', 'dórico'], ['Mi', 'frígio'], ['Fá', 'lídio'], ['Sol', 'mixolídio'], ['Lá', 'eólio']]), melodia('Toque Ré dórico, do Ré ao Ré.', [62, 64, 65, 67, 69, 71, 72, 74], undefined, 60, 76),
        escolha(r, 'A nota que dá a cor do lídio é…', 'a ♯4', ['a ♭2', 'a ♭7', 'a 6']), escolha(r, 'O mixolídio é a escala maior com…', 'a 7ª menor', ['a 4ª aumentada', 'a 2ª menor', 'a 3ª menor']),
        ...[0, 1].map(() => { const m = um(r, ['frigio', 'dorico', 'mixolidio'] as const); return escolha(r, 'Que modo você ouve?', M.ESCALAS[m].nome, ['Frígio', 'Dórico', 'Mixolídio'], { som: seguidas(M.ESCALAS[m].graus.map((g) => 60 + M.semitonsDoGrau(g)).concat(72), 0.3) }) })
      ] }
    ]
  },
  {
    id: 'palco', modulo: 4, titulo: 'Blues, improviso e banda', resumo: 'Tocar com os outros, criando na hora.', cor: '#ff9330', licoes: [
      { id: 'palco.blues', titulo: 'Blues na mão esquerda', ideias: [
        { titulo: 'Doze compassos', texto: 'Quatro de C7, dois de F7, dois de C7, um de G7, um de F7 e dois de C7.', figura: cifras(['C7', 'C7', 'C7', 'C7', 'F7', 'F7', 'C7', 'C7', 'G7', 'F7', 'C7', 'C7']) },
        { titulo: 'A esquerda anda', texto: 'Toque dó com sol, depois dó com lá, e repita. Mude o par para fá e sol nos outros acordes. O ritmo balança: longo, curto, longo, curto.', figura: fig([48, 55, 57], ['C', 'G', 'A'], 48, 60), som: { grupos: [[48, 55], [48, 55], [48, 57], [48, 57], [48, 55], [48, 55], [48, 57], [48, 57]], passo: 0.32 } }
      ], exercicios: (r) => [
        escolha(r, 'Os três acordes do blues em C:', 'C7, F7 e G7', ['C, Dm e Em', 'C7M, F7M e G7', 'Cm, Fm e Gm']), ...alguns(r, ['F', 'G', 'D', 'A'], 1).map((t) => montar(r, `Os três acordes do blues em ${t}.`, [t, M.grauDe(t, '4'), M.grauDe(t, '5')].map((x) => `${x}7`), [`${M.grauDe(t, '2')}7`])),
        montar(r, 'A escala de blues de Dó.', M.escala('C', 'blues'), ['E', 'A']), escolha(r, 'No compasso 5 do blues entra o…', 'IV7', ['V7', 'I7', 'VIm']),
        { tipo: 'teclas', modo: 'ordem', certos: M.ESCALAS.blues.graus.map((g) => 60 + M.semitonsDoGrau(g)), de: 60, ate: 72, pergunta: 'Toque a escala de blues de Dó, do Dó ao si♭.', porque: 'Dó, mi♭, fá, sol♭, sol, si♭.' },
        missao('Blues em C: só a esquerda, 12 compassos.', 60, 90, cifras(['C7', 'F7', 'G7']))
      ] },
      { id: 'palco.improviso', titulo: 'Improvisar', ideias: [
        { titulo: 'Cinco notas seguras', texto: 'A pentatônica de Dó maior é dó, ré, mi, sol e lá. Sobre C, Am, F e G ela não briga com ninguém.', figura: fig([60, 62, 64, 67, 69]), som: seguidas([60, 62, 64, 67, 69, 72], 0.3) },
        { titulo: 'Conte uma frase', texto: 'Toque dois compassos, respire dois. Repita uma ideia mudando o final. Termine em nota do acorde.' }
      ], exercicios: (r) => [
        ...alguns(r, ['C', 'G', 'F', 'D'], 2).map((t) => montar(r, `Pentatônica maior de ${n(t)}.`, M.escala(t, 'pentaMaior'), [M.grauDe(t, '4')])),
        ...alguns(r, ['C', 'F', 'G', 'Am'], 2).map((c) => { const d = M.notasDoAcorde(c), certa = um(r, d); return escolha(r, `A frase acaba sobre ${c}. Que nota descansa?`, certa, M.escala('C', 'maior').filter((x) => !d.includes(x)), { som: junto(M.alturas(c, 60)) }) }),
        { tipo: 'teclas', modo: 'ordem', certos: [60, 62, 64, 67, 69], de: 60, ate: 72, pergunta: 'Suba a pentatônica de Dó.', som: seguidas([60, 62, 64, 67, 69], 0.4) }, escolha(r, 'Silêncio no improviso é…', 'parte da frase', ['erro', 'falta de técnica']),
        missao('Esquerda: C – Am – F – G, uma nota por compasso. Direita: improvise com cinco notas.', 120, 70, cifras(['C', 'Am', 'F', 'G']))
      ] },
      { id: 'palco.banda', titulo: 'O teclado na banda', ideias: [
        { titulo: 'Cada um no seu lugar', texto: 'O baixo cuida dos graves e a guitarra, do meio. O teclado soma cama, brilho ou ritmo; escolha um de cada vez.' },
        { titulo: 'Cama', texto: 'No som sustentado, segure tônica e quinta do tom enquanto os acordes passam: em Dó, dó e sol servem em quase tudo.', som: { grupos: [[48, 60, 67, 72], [43, 60, 67, 71], [45, 60, 67, 72], [41, 60, 67, 69]], passo: 1.2 } }
      ], exercicios: (r) => [
        ...alguns(r, [['C', 'dó e sol'], ['G', 'sol e ré'], ['D', 'ré e lá'], ['F', 'fá e dó']] as const, 2).map(([t, x]) => escolha(r, `No tom de ${t}, que duas notas a cama pode segurar?`, x, ['dó e sol', 'sol e ré', 'ré e lá', 'fá e dó'])),
        escolha(r, 'O som da banda embolou. O teclado deve…', 'tirar graves e tocar menos', ['aumentar o volume', 'dobrar o baixo', 'usar mais pedal']), pares(r, 'Ligue o papel ao que ele faz.', [['Cama', 'segura o som'], ['Brilho', 'poucas notas agudas'], ['Ritmo', 'acordes curtos']], 3),
        montar(r, 'Faça a música crescer.', ['só cama', 'cama e poucas notas', 'acordes marcados', 'tudo, com as duas mãos']), verdade('Se o tom mudou, o botão Transpose resolve sem mudar os dedos.', true, 'Resolve, mas volte a zero depois: é um esquecimento clássico no palco.'),
        missao('Segure dó e sol na direita e mova só o baixo: C – Am – F – G.', 90, 66, cifras(['C', 'Am', 'F', 'G']))
      ] }
    ]
  }
]
