// Curso de violão e guitarra. O `id` da lição faz parte do progresso guardado: não mude.
import { alguns, embaralhar, escolha, junto, montar, pares, seguidas, somDoAcorde, somDosAcordes, um, verdade, type Exercicio, type Marca, type Sorte } from './exercicios'
import { linha, noBraco } from './aula'
import * as M from './musica'
import { comNome, n, ouvirQual, intervalo, ouvirIntervalo, batida, ritmo, TONS_FACEIS, cifras, type Licao, type Unidade } from './pecas'

// ---------- peças que se repetem
const lugar = (l: M.Lugar) => `${l.corda}ª corda, ${l.casa ? `casa ${l.casa}` : 'solta'}`
const naturais = (corda: number, ate = 12): M.Lugar[] => Array.from({ length: ate + 1 }, (_, casa) => ({ corda, casa })).filter((l) => M.NATURAIS.includes(M.nomeEm(l.corda, l.casa)))
const marcas = (l: M.Lugar[], forte?: string): Marca[] => l.map((x) => ({ ...x, texto: M.nomeEm(x.corda, x.casa), forte: M.nomeEm(x.corda, x.casa) === forte }))
const qualNota = (r: Sorte, l: M.Lugar): Exercicio => {
  const nome = M.nomeEm(l.corda, l.casa)
  return escolha(r, 'Que nota é esta?', comNome(nome), (nome.length > 1 ? M.SUSTENIDOS : M.NATURAIS).map(comNome), { figura: { tipo: 'braco', marcas: [{ ...l, texto: '?', forte: true }], ate: 12 }, som: seguidas([M.midiEm(l.corda, l.casa)]), porque: `${lugar(l)}: ${n(nome)}.` })
}
const acheNota = (corda: number, nome: string): Exercicio => ({
  tipo: 'braco', pergunta: `Ache ${n(nome)} na ${corda}ª corda.`, corda, ate: 12,
  certos: M.lugaresDe(M.classeDe(nome)).filter((l) => l.corda === corda), porque: `${nome} fica em ${M.lugaresDe(M.classeDe(nome)).filter((l) => l.corda === corda).map((l) => (l.casa ? `casa ${l.casa}` : 'corda solta')).join(' e ')}.`
})
const toque = (corda: number, casa: number): Exercicio => ({ tipo: 'tocar', nota: M.midiEm(corda, casa), pergunta: `Toque ${n(M.nomeEm(corda, casa))}: ${lugar({ corda, casa })}.`, figura: { tipo: 'braco', marcas: [{ corda, casa, texto: M.nomeEm(corda, casa), forte: true }], ate: Math.max(5, casa + 1) } })
const toqueAcorde = (cifra: string): Exercicio => ({ tipo: 'tocar', acorde: cifra, pergunta: `Toque o acorde ${cifra} e deixe soar.`, figura: { tipo: 'acorde', nome: cifra, forma: M.FORMAS[cifra] } })
const desenhe = (cifra: string): Exercicio => ({ tipo: 'desenhar', nome: cifra, forma: M.FORMAS[cifra], pergunta: `Marque as casas do acorde ${cifra}.`, som: somDoAcorde(cifra), porque: `Notas de ${cifra}: ${M.notasDoAcorde(cifra).join(', ')}.` })
const queAcorde = (r: Sorte, cifra: string, outros: string[]): Exercicio => escolha(r, 'Que acorde é este?', cifra, outros, { figura: { tipo: 'acorde', forma: M.FORMAS[cifra] }, som: somDoAcorde(cifra) })
const trocas = (a: string, b: string): Exercicio => ({ tipo: 'missao', pergunta: `Quantas trocas limpas de ${a} para ${b} cabem em um minuto?`, segundos: 60, conta: 'Quantas trocas você fez?', meta: 30, figura: cifras([a, b]), porque: '30 trocas por minuto já servem para músicas lentas; 60 dão folga.' })

const lug = (t: string) => t.split(' ').map((l) => { if (l === '.') return null; const [corda, casa] = l.split('-').map(Number); return { corda, casa } })
const SOL_MAIOR = '6-3 6-5 5-2 5-3 5-5 4-2 4-4 4-5', LA_MENOR = '6-5 6-7 6-8 5-5 5-7 5-8 4-5 4-7', PENTA = '6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7 2-5 2-8 1-5 1-8'
/** Tocar no braço da tela, na ordem. Com `mostra`, as casas já aparecem. */
const percorra = (pergunta: string, lugares: string, mostra: boolean, porque: string, de?: number, ate?: number): Exercicio => {
  const certos = lug(lugares) as M.Lugar[], casas = certos.map((l) => l.casa), min = Math.min(...casas)
  return { tipo: 'caminho', pergunta, certos, mostra, porque, de: de ?? (min > 2 ? min - 1 : 0), ate: ate ?? Math.max(...casas) + 1, som: { grupos: certos.map((l) => [M.midiEm(l.corda, l.casa)]), passo: 0.32 } }
}

export const VIOLAO: Unidade[] = [
  {
    id: 'sons', modulo: 1, titulo: 'Primeiros sons', resumo: 'O som, as cordas e o nome das notas.', cor: '#22c7c0', licoes: [
      { id: 'sons.propriedades', titulo: 'O que é um som', ideias: [
        { titulo: 'Quatro propriedades', texto: 'Todo som tem altura (grave ou agudo), duração (longo ou curto), intensidade (forte ou fraco) e timbre (a cor dele). No braço, a casa e a corda mudam a altura; a força da mão muda a intensidade.' },
        { titulo: 'Três partes da música', texto: 'Melodia são notas uma depois da outra. Harmonia são notas ao mesmo tempo. Ritmo é a organização no tempo.', som: { grupos: [[60], [64], [67], [60, 64, 67]], passo: 0.45 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue cada propriedade ao que ela diz.', [['Altura', 'grave ou agudo'], ['Duração', 'longo ou curto'], ['Intensidade', 'forte ou fraco'], ['Timbre', 'a cor do som']]),
        escolha(r, 'Você ouve notas uma depois da outra. O que é?', 'Melodia', ['Harmonia', 'Timbre', 'Intensidade'], { som: seguidas([60, 62, 64, 67, 64], 0.35) }),
        escolha(r, 'E agora, várias notas juntas?', 'Harmonia', ['Melodia', 'Duração', 'Altura'], { som: junto([48, 55, 60, 64, 67]) }),
        ...[0, 1].map(() => { const a = 55 + Math.floor(r() * 8), sobe = r() < 0.5, b = a + (sobe ? 1 : -1) * (7 + Math.floor(r() * 10)); return escolha(r, 'O segundo som é mais…', sobe ? 'agudo' : 'grave', ['agudo', 'grave'], { som: seguidas([a, b], 0.8), porque: sobe ? 'Ele vibra mais rápido: subiu.' : 'Ele vibra mais devagar: desceu.' }) }),
        escolha(r, 'Perto da ponte o som fica brilhante; perto do braço, aveludado. O que mudou?', 'O timbre', ['A altura', 'A duração', 'O ritmo']),
        verdade('A batida da música é o ritmo dela.', true, 'Ritmo é a organização das durações.')
      ] },
      { id: 'sons.cifras', titulo: 'Sete notas, sete letras', ideias: [
        { titulo: 'A começa no Lá', texto: 'As cifras são as notas em letras: A é Lá, B é Si, C é Dó, D é Ré, E é Mi, F é Fá e G é Sol. Depois do Sol, volta ao Lá.', som: seguidas([57, 59, 60, 62, 64, 65, 67], 0.35) }
      ], exercicios: (r) => [
        pares(r, 'Ligue a cifra à nota.', M.NATURAIS.map((x) => [x, M.porExtenso(x)] as const), 5),
        montar(r, 'Monte a sequência, começando no Dó.', ['C', 'D', 'E', 'F', 'G', 'A', 'B']),
        ...alguns(r, M.NATURAIS, 3).map((x) => escolha(r, `Qual é a cifra de ${M.porExtenso(x)}?`, x, M.NATURAIS)),
        ...alguns(r, M.NATURAIS, 2).map((x) => { const i = M.NATURAIS.indexOf(x); return escolha(r, `Que nota vem depois de ${M.porExtenso(x)}?`, M.porExtenso(M.NATURAIS[(i + 1) % 7]), M.NATURAIS.map(M.porExtenso)) }),
        pares(r, 'De novo, mais rápido.', M.NATURAIS.map((x) => [M.porExtenso(x), x] as const), 5)
      ] },
      { id: 'sons.cordas', titulo: 'As seis cordas', ideias: [
        { titulo: 'Conte de baixo para cima', texto: 'A 1ª corda é a mais fina e fica embaixo. A 6ª é a mais grossa e fica em cima. Soltas, da 6ª para a 1ª: Mi, Lá, Ré, Sol, Si, Mi.', figura: { tipo: 'braco', ate: 3, marcas: marcas([6, 5, 4, 3, 2, 1].map((corda) => ({ corda, casa: 0 }))) }, som: seguidas([40, 45, 50, 55, 59, 64], 0.45) },
        { titulo: 'Em cifras', texto: 'As mesmas notas em letras: E A D G B E. As duas pontas são Mi, com duas oitavas de distância.' }
      ], exercicios: (r) => [
        montar(r, 'Ponha as cordas em ordem, da 6ª para a 1ª.', ['Mi', 'Lá', 'Ré', 'Sol', 'Si', 'Mi'], [], { som: seguidas([40, 45, 50, 55, 59, 64], 0.4) }),
        pares(r, 'Ligue a corda à nota.', [['6ª', 'Mi grave'], ['5ª', 'Lá'], ['4ª', 'Ré'], ['3ª', 'Sol'], ['2ª', 'Si'], ['1ª', 'Mi agudo']], 5),
        ...alguns(r, [5, 4, 3, 2], 3).map((c) => escolha(r, `Que nota é a ${c}ª corda solta?`, comNome(M.nomeEm(c, 0)), M.NATURAIS.map(comNome), { som: seguidas([M.midiEm(c, 0)]) })),
        escolha(r, 'Qual corda é a mais grossa?', 'A 6ª', ['A 1ª', 'A 3ª', 'A 5ª']),
        toque(6, 0), toque(1, 0)
      ] },
      { id: 'sons.afinar', titulo: 'Afinar', ideias: [
        { titulo: 'Sempre subindo', texto: 'Afine subindo até a nota. Se passar, desça um pouco e suba de novo: a corda segura melhor.' },
        { titulo: 'De ouvido, pela casa 5', texto: 'A casa 5 de uma corda é igual à próxima corda solta. Da 3ª para a 2ª, use a casa 4.', figura: { tipo: 'braco', ate: 6, marcas: [{ corda: 6, casa: 5, texto: 'A' }, { corda: 5, casa: 5, texto: 'D' }, { corda: 4, casa: 5, texto: 'G' }, { corda: 3, casa: 4, texto: 'B', forte: true }, { corda: 2, casa: 5, texto: 'E' }] } }
      ], exercicios: (r) => [
        escolha(r, 'A corda passou da nota. O que fazer?', 'Descer um pouco e subir de novo', ['Deixar assim', 'Descer até a nota e parar', 'Trocar a corda']),
        escolha(r, 'A 6ª corda na casa 5 tem o mesmo som de qual corda solta?', '5ª', ['4ª', '3ª', '1ª'], { som: seguidas([45, 45], 0.8) }),
        escolha(r, 'Para afinar a 2ª corda pela 3ª, aperte a casa…', '4', ['5', '7', '3']),
        ...[0, 1].map(() => { const igual = r() < 0.5; return escolha(r, 'As duas cordas estão iguais?', igual ? 'Iguais' : 'Diferentes', ['Iguais', 'Diferentes'], { som: seguidas([50, igual ? 50 : 50 + um(r, [0.35, -0.35])], 0.8) }) }),
        toque(5, 0), toque(4, 0), toque(3, 0), toque(2, 0)
      ] }
    ]
  },
  {
    id: 'ritmo', modulo: 1, titulo: 'Ritmo', resumo: 'Figuras, compassos e bater no tempo.', cor: '#f5c02c', testar: 'compasso', licoes: [
      { id: 'ritmo.figuras', titulo: 'Quanto dura cada figura', ideias: [
        { titulo: 'Sempre a metade', texto: 'Semibreve vale 4 tempos, mínima 2, semínima 1, colcheia meio e semicolcheia um quarto. Cada uma vale metade da anterior.' }
      ], exercicios: (r) => [
        pares(r, 'Ligue a figura ao tempo.', [['Semibreve', '4 tempos'], ['Mínima', '2 tempos'], ['Semínima', '1 tempo'], ['Colcheia', '½ tempo'], ['Semicolcheia', '¼ de tempo']], 5),
        montar(r, 'Da mais longa para a mais curta.', ['Semibreve', 'Mínima', 'Semínima', 'Colcheia', 'Semicolcheia']),
        escolha(r, 'Quantas semicolcheias cabem em uma mínima?', '8', ['4', '2', '16'], { porque: 'Quatro em cada tempo, dois tempos.' }),
        escolha(r, 'Quantas colcheias cabem em um compasso de 4/4?', '8', ['4', '6', '16']),
        escolha(r, 'O ponto de aumento soma quanto à figura?', 'Metade do valor dela', ['O dobro', 'Um tempo', 'Nada'], { porque: 'Semínima pontuada: 1 tempo e meio.' }),
        ritmo('Bata uma semínima em cada tempo.', 'D·D·D·D·', 80)
      ] },
      { id: 'ritmo.compasso', titulo: 'Compassos', ideias: [
        { titulo: 'Os dois números', texto: 'O de cima diz quantos tempos há no compasso. O de baixo diz que figura vale um tempo: 4 é a semínima, 8 é a colcheia.' },
        { titulo: 'A sensação de cada um', texto: '4/4 é estável: pop e rock. 3/4 gira: valsa e guarânia. 2/4 marcha: samba, baião e xote. 6/8 embala, em dois grupos de três.' }
      ], exercicios: (r) => [
        pares(r, 'Ligue o compasso ao estilo.', [['4/4', 'pop e rock'], ['3/4', 'valsa'], ['2/4', 'samba e baião'], ['6/8', 'balada embalada']]),
        escolha(r, 'No 3/4, o que o 3 quer dizer?', 'Três tempos no compasso', ['Três compassos', 'Três notas por tempo', 'Três cordas']),
        escolha(r, 'Como se conta o 6/8?', 'Dois grupos de três', ['Três grupos de dois', 'Seis tempos iguais e fortes', 'Um grupo de seis']),
        ...alguns(r, [['4/4', 'Mínima Semínima', 4, 3], ['4/4', 'Semínima Semínima', 4, 2], ['3/4', 'Mínima', 3, 2], ['3/4', 'Semínima', 3, 1], ['4/4', 'Mínima Semínima Colcheia', 4, 3.5]] as const, 2).map(([c, figuras, cabe, tem]) => {
          const diz = (x: number) => (x === 0.5 ? 'Meio tempo' : x === 1 ? '1 tempo' : `${x} tempos`), valor: Record<string, string> = { Mínima: '2', Semínima: '1', Colcheia: '½' }, l = figuras.split(' ')
          return escolha(r, `Este compasso de ${c} já tem estas figuras. Quanto falta para fechar?`, diz(cabe - tem), [0.5, 1, 2, 3].map(diz), { figura: linha(figuras, l.map((x) => valor[x]).join(' ')), porque: `No ${c} cabem ${cabe} tempos. ${l.length > 1 ? `Já há ${l.map((x) => valor[x]).join(' + ')}` : `A figura vale ${valor[l[0]]}`}, então falta ${diz(cabe - tem).toLowerCase()}.` })
        }),
        ritmo('Valsa: bata nos três tempos.', 'P·D·D·', 100, ['1', 'e', '2', 'e', '3', 'e']),
        ritmo('6/8: bata só no 1 e no 4.', 'D··D··', 180, ['1', '2', '3', '4', '5', '6'], 1)
      ] },
      { id: 'ritmo.colcheias', titulo: 'Entre os tempos', ideias: [
        { titulo: 'Um e dois e', texto: 'As colcheias dividem o tempo em dois. Fale "um e dois e três e quatro e": o número é o tempo, o "e" é o contratempo.', figura: batida('DUDUDUDU') },
        { titulo: 'Fora do tempo', texto: 'Contratempo é tocar no "e" e deixar o tempo vazio. Síncope é começar no fraco e segurar por cima do forte.' }
      ], exercicios: (r) => [
        ritmo('Todas as colcheias.', 'DUDUDUDU', 70),
        ritmo('Agora com espaços.', 'D·DUD·DU', 70),
        ritmo('Só o contratempo.', '·U·U·U·U', 65),
        escolha(r, 'Tocar no "e", com pausa no tempo, é…', 'contratempo', ['síncope', 'tercina', 'ligadura']),
        escolha(r, 'Três notas no espaço de duas são uma…', 'tercina', ['síncope', 'semibreve', 'pausa']),
        ritmo('Pop universal, no compasso todo.', 'D·DU·UDU', 70)
      ] }
    ]
  },
  {
    id: 'braco', modulo: 1, titulo: 'As notas no braço', resumo: 'Ache qualquer nota, sem decorar tudo.', cor: '#4aa8ff', licoes: [
      { id: 'braco.semitom', titulo: 'Tom e semitom', ideias: [
        { titulo: 'Uma casa, um semitom', texto: 'Semitom é a menor distância: uma casa. Dois semitons formam um tom: duas casas.', figura: { tipo: 'braco', ate: 5, marcas: [{ corda: 2, casa: 1, texto: 'C' }, { corda: 2, casa: 3, texto: 'D' }] }, som: seguidas([60, 61, 62], 0.5) },
        { titulo: 'As vizinhas', texto: 'Mi–Fá e Si–Dó ficam em casas vizinhas. Todas as outras naturais ficam a duas casas. Com essa regra você acha qualquer nota.', figura: { tipo: 'braco', ate: 5, marcas: [{ corda: 6, casa: 0, texto: 'E' }, { corda: 6, casa: 1, texto: 'F' }, { corda: 5, casa: 2, texto: 'B' }, { corda: 5, casa: 3, texto: 'C' }] } }
      ], exercicios: (r) => [
        escolha(r, 'Um tom são quantas casas?', '2', ['1', '3', '4']),
        ...alguns(r, [['E', 'F', 1], ['B', 'C', 1], ['C', 'D', 2], ['G', 'A', 2], ['F', 'G', 2], ['A', 'B', 2]] as const, 4).map(([a, b, d]) => escolha(r, `Quantas casas entre ${n(a)} e ${n(b)}?`, d === 1 ? '1 casa' : '2 casas', ['1 casa', '2 casas'], { porque: d === 1 ? 'São vizinhas: não há nota entre elas.' : 'Há uma nota com acidente entre elas.' })),
        pares(r, 'Quais notas são vizinhas de casa?', [['Mi', 'Fá'], ['Si', 'Dó']], 2),
        ...[0, 1].map(() => { const s = um(r, [1, 2]), b = 55 + Math.floor(r() * 8); return escolha(r, 'Semitom ou tom?', s === 1 ? 'Semitom' : 'Tom', ['Semitom', 'Tom'], { som: seguidas([b, b + s, b], 0.55) }) })
      ] },
      { id: 'braco.acidentes', titulo: 'Sustenido e bemol', ideias: [
        { titulo: 'Sobe e desce', texto: '♯ (sustenido) sobe uma casa. ♭ (bemol) desce uma casa. ♮ (bequadro) anula os dois.' },
        { titulo: 'Dois nomes, um som', texto: 'C♯ e D♭ são a mesma casa. Isso se chama enarmonia. Com os acidentes, são 12 notas no total.', figura: { tipo: 'braco', ate: 4, marcas: [{ corda: 2, casa: 2, texto: 'C♯/D♭', forte: true }] } }
      ], exercicios: (r) => [
        pares(r, 'Ligue os nomes da mesma nota.', [['C♯', 'D♭'], ['D♯', 'E♭'], ['F♯', 'G♭'], ['G♯', 'A♭'], ['A♯', 'B♭']], 4),
        escolha(r, 'Quantas notas diferentes existem?', '12', ['7', '8', '10']),
        ...alguns(r, ['C', 'D', 'F', 'G', 'A'], 2).map((x) => escolha(r, `Uma casa acima de ${n(x)} fica…`, `${x}♯`, M.SUSTENIDOS)),
        ...alguns(r, ['D', 'E', 'G', 'A', 'B'], 2).map((x) => escolha(r, `Uma casa abaixo de ${n(x)} fica…`, `${x}♭`, M.BEMOIS)),
        verdade('Entre Mi e Fá há uma nota com sustenido.', false, 'Mi e Fá são vizinhas: não há nada entre elas.'),
        pares(r, 'Ligue o sinal ao que ele faz.', [['♯', 'sobe um semitom'], ['♭', 'desce um semitom'], ['♮', 'anula o acidente']], 3)
      ] },
      ...([6, 5] as const).map((corda): Licao => ({ id: `braco.corda${corda}`, titulo: `A ${corda}ª corda`, ideias: [
        { titulo: 'Onde moram os baixos', texto: corda === 6 ? 'Comece pela 6ª corda: é nela que ficam os baixos de metade dos acordes com pestana. Decore primeiro as casas 3, 5, 7, 8, 10 e 12.' : 'A 5ª corda guarda os baixos da outra metade. O Dó está na casa 3, e o Lá se repete na 12.', figura: { tipo: 'braco', ate: 12, marcas: marcas(naturais(corda), corda === 6 ? 'G' : 'C') } }
      ], exercicios: (r) => [
        ...alguns(r, naturais(corda).filter((l) => l.casa > 0 && l.casa < 12), 3).map((l) => qualNota(r, l)),
        ...alguns(r, M.NATURAIS, 3).map((x) => acheNota(corda, x)),
        montar(r, `Suba a ${corda}ª corda, da solta à casa 12.`, naturais(corda).map((l) => M.nomeEm(l.corda, l.casa)).slice(0, 5)),
        toque(corda, um(r, corda === 6 ? [3, 5, 8] : [3, 5, 7]))
      ] })),
      { id: 'braco.oitavas', titulo: 'O atalho das oitavas', ideias: [
        { titulo: 'Duas cordas, duas casas', texto: 'Da 6ª ou da 5ª corda, a mesma nota está duas cordas para baixo e duas casas à frente. Da 4ª ou da 3ª, são duas cordas e três casas.', figura: { tipo: 'braco', ate: 12, marcas: marcas([{ corda: 6, casa: 3 }, { corda: 4, casa: 5 }, { corda: 2, casa: 8 }, { corda: 5, casa: 10 }, { corda: 3, casa: 12 }], 'G') }, som: seguidas([43, 55, 67], 0.6) }
      ], exercicios: (r) => [
        ...alguns(r, [1, 3, 5, 7, 8], 2).map((casa): Exercicio => ({ tipo: 'braco', pergunta: `Você está na ${lugar({ corda: 6, casa })} (${M.nomeEm(6, casa)}). Ache a oitava na 4ª corda.`, corda: 4, ate: 12, certos: [{ corda: 4, casa: casa + 2 }], figura: undefined, porque: 'Duas cordas, duas casas à frente.' })),
        ...alguns(r, [2, 3, 5, 7], 2).map((casa): Exercicio => ({ tipo: 'braco', pergunta: `Da ${lugar({ corda: 5, casa })} (${M.nomeEm(5, casa)}), ache a oitava na 3ª corda.`, corda: 3, ate: 12, certos: [{ corda: 3, casa: casa + 2 }], porque: 'Duas cordas, duas casas à frente.' })),
        escolha(r, 'Da 4ª para a 2ª corda, a oitava fica quantas casas à frente?', '3', ['2', '4', '5'], { porque: 'Ao cruzar da 3ª para a 2ª corda, tudo anda uma casa a mais.' }),
        ...[0, 1].map(() => { const oitava = r() < 0.5, b = 43 + Math.floor(r() * 7); return escolha(r, 'É uma oitava?', oitava ? 'Sim' : 'Não', ['Sim', 'Não'], { som: seguidas([b, b + (oitava ? 12 : um(r, [10, 11, 7]))], 0.7) }) })
      ] },
      { id: 'braco.todo', titulo: 'O braço inteiro', ideias: [
        { titulo: 'Depois da 12, repete', texto: 'A casa 12 é a corda solta, uma oitava acima. As bolinhas do braço marcam as casas 3, 5, 7, 9 e 12: use-as como placas na estrada.', figura: { tipo: 'braco', ate: 12, marcas: marcas(M.lugaresDe(0), 'C') } }
      ], exercicios: (r) => [
        ...alguns(r, [1, 2, 3, 4], 3).map((c) => acheNota(c, um(r, M.NATURAIS))),
        ...[0, 1, 2].map(() => { const c = um(r, [1, 2, 3, 4]); return qualNota(r, um(r, naturais(c).filter((l) => l.casa > 0))) }),
        escolha(r, 'A 2ª corda na casa 12 é que nota?', comNome('B'), M.NATURAIS.map(comNome)),
        toque(4, um(r, [2, 3, 5]))
      ] }
    ]
  },
  {
    id: 'leitura', modulo: 1, titulo: 'Ler tablatura, acordes e pauta', resumo: 'Os três mapas da música escrita.', cor: '#c255e8', licoes: [
      { id: 'leitura.tab', titulo: 'Tablatura', ideias: [
        { titulo: 'O número é a casa', texto: 'As seis linhas são as cordas, com a 1ª em cima. O número diz a casa; 0 é corda solta. Números empilhados soam juntos.' },
        { titulo: 'Sinais', texto: 'H é martelar a segunda nota sem palhetar. P é soltar puxando. sl. é deslizar. x é nota abafada. A seta é bend: empurrar a corda.' }
      ], exercicios: (r) => [
        escolha(r, 'Na tablatura, a linha de cima é…', 'a 1ª corda, a mais fina', ['a 6ª corda, a mais grossa', 'a casa 1', 'o polegar']),
        escolha(r, 'O que quer dizer 0?', 'Corda solta', ['Não tocar', 'Casa 10', 'Abafar']),
        pares(r, 'Ligue o sinal à técnica.', [['H', 'hammer-on'], ['P', 'pull-off'], ['sl.', 'slide'], ['x', 'nota abafada']]),
        escolha(r, 'Números empilhados na mesma coluna…', 'soam juntos', ['soam em sequência', 'são dedos', 'são repetições']),
        ...alguns(r, [[6, 3], [5, 3], [3, 2], [2, 1], [1, 3], [4, 2]] as const, 3).map(([corda, casa]) => escolha(r, `Na tablatura há um ${casa} na linha da ${corda}ª corda. Que nota é?`, comNome(M.nomeEm(corda, casa)), M.NATURAIS.map(comNome), { som: seguidas([M.midiEm(corda, casa)]) }))
      ] },
      { id: 'leitura.diagrama', titulo: 'Diagrama de acorde', ideias: [
        { titulo: 'O braço em pé', texto: 'As linhas verticais são as cordas, com a 6ª à esquerda. As horizontais são os trastes. Bolinha é onde apertar; ○ em cima é corda solta que soa; × é corda que não soa.', figura: { tipo: 'acorde', nome: 'C', forma: M.FORMAS.C }, som: somDoAcorde('C') }
      ], exercicios: (r) => [
        escolha(r, 'No diagrama, × em cima da corda quer dizer…', 'não tocar essa corda', ['corda solta', 'usar o polegar', 'casa 10']),
        escolha(r, 'E o ○?', 'corda solta, que soa', ['corda abafada', 'dedo 1', 'pestana']),
        desenhe('Em'), desenhe('E'),
        escolha(r, 'Uma barra ligando várias cordas é…', 'uma pestana: um dedo aperta todas', ['um slide', 'uma pausa', 'uma corda quebrada']),
        desenhe('Am')
      ] },
      { id: 'leitura.pauta', titulo: 'Pauta', ideias: [
        { titulo: 'Linhas e espaços', texto: 'Na clave de Sol, as linhas são Mi, Sol, Si, Ré e Fá, de baixo para cima. Os espaços são Fá, Lá, Dó e Mi.', figura: { tipo: 'pauta', passo: 2 } },
        { titulo: 'Uma oitava abaixo', texto: 'Violão e guitarra soam uma oitava abaixo do que está escrito. É só para caber melhor na pauta.' }
      ], exercicios: (r) => [
        ...alguns(r, [0, 1, 2, 3, 4, 5, 6, 7, 8], 5).map((passo) => { const nome = M.NATURAIS[(2 + passo) % 7]; return escolha(r, 'Que nota está escrita?', comNome(nome), M.NATURAIS.map(comNome), { figura: { tipo: 'pauta', passo }, porque: `${passo % 2 ? 'Espaço' : 'Linha'} ${Math.floor(passo / 2) + 1}: ${n(nome)}.` }) }),
        montar(r, 'As linhas, de baixo para cima.', ['Mi', 'Sol', 'Si', 'Ré', 'Fá']),
        montar(r, 'Os espaços, de baixo para cima.', ['Fá', 'Lá', 'Dó', 'Mi'])
      ] }
    ]
  },
  {
    id: 'acordes', modulo: 2, titulo: 'Primeiros acordes', resumo: 'Oito desenhos que tocam centenas de músicas.', cor: '#ff9330', licoes: [
      { id: 'acordes.maos', titulo: 'Mãos e postura', ideias: [
        { titulo: 'Mão esquerda', texto: 'Polegar atrás do braço. Aperte com a ponta do dedo, bem perto do traste e sem ficar em cima dele.' },
        { titulo: 'Quando doer', texto: 'Ponta do dedo sensível é normal no começo. Dor no punho ou formigamento não é: pare, descanse e reveja a postura. Se continuar, procure um profissional de saúde.' }
      ], exercicios: (r) => [
        verdade('Unhas compridas na mão esquerda atrapalham os acordes.', true, 'Elas não deixam a ponta do dedo apertar a corda em pé.'),
        escolha(r, 'Onde apertar para o som sair limpo?', 'Perto do traste, sem subir nele', ['Em cima do traste', 'No meio da casa, com força', 'Perto do traste de trás']),
        escolha(r, 'De onde vem o movimento da batida?', 'Do punho', ['Do ombro', 'Dos dedos', 'Do cotovelo travado']),
        pares(r, 'Ligue o dedo da mão direita à letra.', [['Polegar', 'p'], ['Indicador', 'i'], ['Médio', 'm'], ['Anelar', 'a']]),
        escolha(r, 'Sentiu formigamento na mão. O que fazer?', 'Parar, descansar e rever a postura', ['Apertar mais forte', 'Tocar mais rápido', 'Continuar até passar']),
        { tipo: 'missao', pergunta: 'Aqueça: casas 5, 6, 7 e 8, um dedo por casa, da 6ª corda à 1ª e de volta.', segundos: 60, bpm: 60, porque: 'Devagar e limpo vale mais do que rápido.' }
      ] },
      { id: 'acordes.em', titulo: 'Em, Am e E', ideias: [
        { titulo: 'Comece pelo mais fácil', texto: 'Em usa só dois dedos e todas as cordas. Am e E são o mesmo desenho em cordas vizinhas.', figura: { tipo: 'acorde', nome: 'Em', forma: M.FORMAS.Em }, som: somDosAcordes(['Em', 'Am', 'E']) },
        { titulo: 'Corda por corda', texto: 'Toque uma corda de cada vez e corrija a que não soar. É assim que se descobre o dedo encostado no lugar errado.' }
      ], exercicios: (r) => [
        ...embaralhar(r, ['Em', 'Am', 'E']).map((c) => queAcorde(r, c, ['Em', 'Am', 'E', 'A', 'D'])), desenhe('Am'), desenhe('Em'),
        escolha(r, 'O que muda de E para Em?', 'Sai o dedo da 3ª corda', ['Muda a corda grave', 'Sai o dedo da 5ª corda', 'Nada'], { som: somDosAcordes(['E', 'Em']) }),
        toqueAcorde('Em'), toqueAcorde('Am'), trocas('Em', 'Am')
      ] },
      { id: 'acordes.ad', titulo: 'A, D e Dm', ideias: [
        { titulo: 'Cordas que não soam', texto: 'Em D e Dm, comece da 4ª corda: as duas mais graves ficam de fora. Em A, comece da 5ª.', figura: { tipo: 'acorde', nome: 'D', forma: M.FORMAS.D }, som: somDosAcordes(['A', 'D', 'Dm']) }
      ], exercicios: (r) => [
        ...embaralhar(r, ['A', 'D', 'Dm']).map((c) => queAcorde(r, c, ['A', 'D', 'Dm', 'E', 'Am'])), desenhe('D'), desenhe('A'),
        escolha(r, 'Em D, de que corda você começa a tocar?', 'Da 4ª', ['Da 6ª', 'Da 5ª', 'Da 3ª']),
        toqueAcorde('D'), toqueAcorde('A'), trocas('A', 'D')
      ] },
      { id: 'acordes.gc', titulo: 'G e C', ideias: [
        { titulo: 'Os dois grandes', texto: 'G usa as seis cordas; C começa na 5ª. Com G, C e D você já acompanha muita coisa.', figura: { tipo: 'acorde', nome: 'G', forma: M.FORMAS.G }, som: somDosAcordes(['G', 'C', 'D', 'G']) }
      ], exercicios: (r) => [
        ...embaralhar(r, ['G', 'C']).map((c) => queAcorde(r, c, ['G', 'C', 'D', 'Am', 'Em'])), desenhe('G'), desenhe('C'),
        escolha(r, 'De C para Am, quais dedos ficam parados?', 'O 1 e o 2', ['O 3 e o 4', 'Nenhum', 'Todos'], { porque: 'É o dedo pivô: só o 3 se move.' }),
        toqueAcorde('G'), toqueAcorde('C'), trocas('G', 'C')
      ] },
      { id: 'acordes.setima', titulo: 'Acordes com sétima', ideias: [
        { titulo: 'O 7 pede para seguir', texto: 'G7, A7, D7, E7 e B7 soam inquietos: querem ir para outro acorde. Am7 e Em7 são mais macios.', figura: { tipo: 'acorde', nome: 'E7', forma: M.FORMAS.E7 }, som: somDosAcordes(['E7', 'A']) }
      ], exercicios: (r) => [
        ...alguns(r, ['E7', 'A7', 'D7', 'G7', 'B7', 'Am7', 'C7M'], 4).map((c) => queAcorde(r, c, ['E7', 'A7', 'D7', 'G7', 'B7', 'Am7', 'C7M'])),
        desenhe('E7'), desenhe('A7'),
        escolha(r, 'Que diferença há entre C7 e C7M?', 'A sétima: menor em C7, maior em C7M', ['A terça', 'A tônica', 'Nenhuma'], { som: somDosAcordes(['C7', 'C7M'], 1.4) }),
        { tipo: 'missao', pergunta: 'Toque em volta, sem parar: E – A – B7 – E.', segundos: 60, bpm: 70, figura: cifras(['E', 'A', 'B7', 'E']) }
      ] },
      { id: 'acordes.troca', titulo: 'Trocar sem parar', ideias: [
        { titulo: 'Mover menos', texto: 'Dedo-guia desliza na mesma corda. Dedo pivô não sai do lugar. E a forma se monta no ar: pouse todos os dedos juntos.' }
      ], exercicios: (r) => [
        escolha(r, 'De E para Am, o desenho dos dedos…', 'é o mesmo, uma corda para o lado', ['muda por completo', 'vira uma pestana']), verdade('Levantar bem os dedos deixa a troca mais rápida.', false, 'Quanto mais perto das cordas eles ficam, menor o caminho.'),
        pares(r, 'Ligue a ideia ao que ela faz.', [['Dedo-guia', 'desliza na mesma corda'], ['Dedo pivô', 'fica parado'], ['Forma no ar', 'todos pousam juntos']], 3),
        escolha(r, 'Quantas trocas por minuto bastam para músicas lentas?', '30', ['10', '60', '100']),
        escolha(r, 'Um trecho de dois segundos trava. O que estudar?', 'Só esses dois segundos', ['A música inteira de novo', 'Outra música', 'Mais rápido']),
        trocas('C', 'Am'), trocas('D', 'G'), trocas('E', 'B7')
      ] }
    ]
  },
  {
    id: 'batidas', modulo: 2, titulo: 'Batidas e dedilhados', resumo: 'A mão que faz a música andar.', cor: '#ef4487', licoes: [
      { id: 'batidas.mao', titulo: 'A mão não para', ideias: [
        { titulo: 'Sobe e desce sempre', texto: 'A mão desce nos tempos e sobe nos "e", mesmo quando passa sem tocar. É ela que marca o tempo.', figura: batida('D·DUD·DU') },
        { titulo: 'Como estudar', texto: 'Primeiro fale a contagem. Depois toque com as cordas abafadas. Só então ponha um acorde e, por último, as trocas.' }
      ], exercicios: (r) => [
        escolha(r, 'Nos tempos (1, 2, 3, 4) a mão vai…', 'para baixo', ['para cima', 'tanto faz', 'fica parada']),
        ritmo('Só os tempos.', 'D·D·D·D·', 75), ritmo('Balada: com espaço para a voz.', 'D··U·UDU', 65), ritmo('Pop universal.', 'D·DU·UDU', 75),
        montar(r, 'Em que ordem estudar uma batida nova?', ['falar a contagem', 'cordas abafadas', 'um acorde', 'trocar acordes']),
        { tipo: 'missao', pergunta: 'Toque a batida pop com um acorde só, sem parar.', segundos: 60, bpm: 70, figura: batida('D·DU·UDU') }
      ] },
      { id: 'batidas.estilos', titulo: 'Uma batida para cada estilo', ideias: [
        { titulo: 'Só o contratempo', texto: 'No reggae, a mão só toca nos "e", curto e seco. No rock reto, é tudo para baixo, abafando com a palma.', figura: batida('·U·U·U·U') },
        { titulo: 'Baixo e acorde', texto: 'Na valsa, o baixo cai no 1 e o acorde no 2 e no 3. No folk, o baixo alterna a tônica e a 5ª.', figura: batida('P·D·D·', ['1', 'e', '2', 'e', '3', 'e']) }
      ], exercicios: (r) => [
        ...embaralhar(r, [['Reggae', '·U·U·U·U'], ['Rock reto', 'DDDDDDDD'], ['Pop universal', 'D·DU·UDU']] as const).map(([nome, t]) => escolha(r, 'De que estilo é esta batida?', nome, ['Reggae', 'Rock reto', 'Pop universal', 'Valsa'], { figura: batida(t) })),
        ritmo('Reggae.', '·U·U·U·U', 70), ritmo('Rock reto.', 'DDDDDDDD', 75),
        escolha(r, 'Na valsa, o baixo cai no tempo…', '1', ['2', '3', 'em todos']),
        ritmo('Balada em 6/8.', 'D··D·D', 160, ['1', '2', '3', '4', '5', '6'], 1)
      ] },
      { id: 'batidas.dedilhado', titulo: 'Dedilhado', ideias: [
        { titulo: 'Cada dedo, sua corda', texto: 'O polegar (p) cuida das cordas 6, 5 e 4. Indicador (i), médio (m) e anelar (a) cuidam da 3ª, da 2ª e da 1ª.', som: seguidas([48, 55, 60, 64, 60, 55], 0.28) },
        { titulo: 'O baixo é a tônica', texto: 'O polegar toca a tônica do acorde: 6ª corda em E e G, 5ª em A e C, 4ª em D.' }
      ], exercicios: (r) => [
        pares(r, 'Ligue o dedo à corda.', [['p', '6ª, 5ª e 4ª'], ['i', '3ª'], ['m', '2ª'], ['a', '1ª']]),
        ...alguns(r, [['C', '5ª'], ['G', '6ª'], ['D', '4ª'], ['Am', '5ª'], ['Em', '6ª']] as const, 3).map(([c, k]) => escolha(r, `No acorde ${c}, o polegar toca que corda?`, k, ['6ª', '5ª', '4ª', '3ª'], { som: somDoAcorde(c) })),
        montar(r, 'Monte o arpejo que sobe e desce.', ['p', 'i', 'm', 'a', 'm', 'i']),
        { tipo: 'missao', pergunta: 'Dedilhe p-i-m-a-m-i em C e Am, dois compassos de cada.', segundos: 60, bpm: 60, figura: cifras(['C', 'Am']) }
      ] },
      { id: 'batidas.estudo', titulo: 'Estudar bem', ideias: [
        { titulo: 'Pouco e todo dia', texto: 'Vinte minutos por dia rendem mais do que duas horas no domingo. Use metrônomo: comece em 60, suba 4 depois de três vezes sem erro e desça 8 depois de dois erros.' },
        { titulo: 'Grave-se', texto: 'O ouvido percebe o que a mão esconde. Grave uma vez por semana e compare com a anterior.' }
      ], exercicios: (r) => [
        escolha(r, 'Para que serve se gravar?', 'Ouvir o que não se percebe tocando', ['Tocar mais alto', 'Evitar o metrônomo', 'Gastar menos as cordas']),
        escolha(r, 'Você tocou três vezes sem erro a 60 bpm. E agora?', 'Suba para 64', ['Suba para 80', 'Fique em 60', 'Desligue o metrônomo']),
        escolha(r, 'Errou duas vezes a 72 bpm. O que fazer?', 'Desça para 64', ['Suba para 76', 'Repita dez vezes', 'Pule o trecho']),
        montar(r, 'Monte uma rotina de 30 minutos.', ['afinar e aquecer', 'trocas de acorde', 'batida da semana', 'uma música inteira']),
        verdade('Duas horas no domingo rendem mais que 20 minutos por dia.', false, 'Constância curta vence treino longo e raro.'),
        { tipo: 'missao', pergunta: 'Toque G – D – Em – C em volta, uma batida por tempo.', segundos: 90, bpm: 70, figura: cifras(['G', 'D', 'Em', 'C']) }
      ] }
    ]
  },
  {
    id: 'pestana', modulo: 2, titulo: 'Pestana, power chords e escala', resumo: 'Dois desenhos que abrem o braço inteiro.', cor: '#ff5a4f', licoes: [
      { id: 'pestana.power', titulo: 'Power chords', ideias: [
        { titulo: 'Tônica e quinta', texto: 'O power chord (C5, G5) não tem terça: não é maior nem menor. O mesmo desenho anda pelo braço todo.', figura: { tipo: 'acorde', nome: 'G5', forma: M.FORMAS.G5 }, som: somDosAcordes(['E5', 'G5', 'A5']) }
      ], exercicios: (r) => [
        escolha(r, 'Que nota falta no power chord?', 'A terça', ['A tônica', 'A quinta', 'A oitava']),
        ...alguns(r, [1, 3, 5, 7, 8, 10], 3).map((casa) => escolha(r, `Power chord com o dedo 1 na 6ª corda, casa ${casa}. Qual é?`, `${M.nomeEm(6, casa)}5`, M.NATURAIS.map((x) => `${x}5`), { som: junto([M.midiEm(6, casa), M.midiEm(5, casa + 2), M.midiEm(4, casa + 2)]) })),
        escolha(r, 'Maior, menor ou nenhum?', 'Nenhum: é power chord', ['Maior', 'Menor'], { som: somDoAcorde('A5') }),
        verdade('Um power chord serve no lugar de um acorde maior ou de um menor.', true, 'Sem a terça, ele não briga com nenhum dos dois.')
      ] },
      { id: 'pestana.moveis', titulo: 'Acordes móveis', ideias: [
        { titulo: 'O dedo 1 vira a pestana', texto: 'A forma de E com pestana tem a tônica na 6ª corda. A forma de A tem a tônica na 5ª. Ande com elas e você tem todos os acordes.', figura: { tipo: 'acorde', nome: 'F', forma: M.FORMAS.F }, som: somDoAcorde('F') },
        { titulo: 'Comece na casa 5', texto: 'Ali a corda cede mais. Use a lateral do indicador, junto ao traste, e vá descendo até a casa 1.' }
      ], exercicios: (r) => [
        ...alguns(r, [1, 3, 5, 7, 8], 2).map((c) => escolha(r, `Forma de E com pestana na casa ${c}. Que acorde é?`, M.nomeEm(6, c), M.NATURAIS)),
        ...alguns(r, [2, 3, 5, 7], 2).map((c) => escolha(r, `Forma de A com pestana na casa ${c}. Que acorde é?`, M.nomeEm(5, c), M.NATURAIS)),
        ...alguns(r, [1, 3, 5, 7], 1).map((c) => escolha(r, `Forma de Em com pestana na casa ${c}. Que acorde é?`, `${M.nomeEm(6, c)}m`, M.NATURAIS.map((x) => `${x}m`))),
        desenhe('F'), queAcorde(r, 'Bm', ['F', 'Gm', 'Bm', 'B']), trocas('C', 'F')
      ] },
      { id: 'pestana.penta', titulo: 'A primeira escala', ideias: [
        { titulo: 'Pentatônica de Lá menor', texto: 'Cinco notas, duas por corda, na casa 5: A, C, D, E e G. Serve para solos em Lá menor e em Dó maior.', figura: { tipo: 'braco', de: 4, ate: 9, marcas: desenhoPenta() }, som: seguidas([45, 48, 50, 52, 55, 57, 60], 0.28) }
      ], exercicios: (r) => [
        montar(r, 'Monte a pentatônica de Lá menor.', M.escala('A', 'pentaMenor'), ['B', 'F']),
        escolha(r, 'Quantas notas por corda ela tem?', '2', ['1', '3', '4']),
        escolha(r, 'A pentatônica de Lá menor tem as mesmas notas de qual maior?', 'Dó', ['Sol', 'Lá', 'Ré']),
        escolha(r, 'Qual destas notas NÃO está nela?', 'F', M.escala('A', 'pentaMenor')),
        { tipo: 'braco', pergunta: 'Toque na tônica (Lá) da 6ª corda.', corda: 6, ate: 9, certos: [{ corda: 6, casa: 5 }] },
        toque(6, 5), toque(5, 7),
        { tipo: 'missao', pergunta: 'Suba e desça a pentatônica, palhetando baixo e cima.', segundos: 60, bpm: 60, figura: { tipo: 'braco', de: 4, ate: 9, marcas: desenhoPenta() } }
      ] },
      { id: 'pestana.parados', titulo: 'Dedos parados', ideias: [
        { titulo: 'O truque do pop', texto: 'Deixe os dedos 3 e 4 presos na casa 3 das duas cordas finas e mova só os outros. G, Cadd9 e Em7 ficam ligados por um som que não muda.', figura: { tipo: 'acorde', nome: 'Cadd9', forma: [-1, 3, 2, 0, 3, 3] }, som: { grupos: [[43, 47, 50, 55, 62, 67], [48, 52, 55, 62, 67], [40, 47, 50, 55, 62, 67]], passo: 1.1 } },
        { titulo: 'Suspensos', texto: 'sus2 e sus4 trocam a terça pela 2ª ou pela 4ª. Ficam no ar e costumam voltar para o acorde maior.', som: somDosAcordes(['Dsus4', 'D', 'Dsus2', 'D'], 0.9) }
      ], exercicios: (r) => [
        escolha(r, 'Em G, Cadd9 e Em7, o que não se mexe?', 'Os dedos 3 e 4', ['O dedo 1', 'O polegar', 'A mão toda']),
        escolha(r, 'O sus4 troca a terça por qual nota?', 'A quarta', ['A quinta', 'A sétima', 'A sexta']),
        queAcorde(r, 'Dsus4', ['Dsus2', 'Dsus4', 'D', 'Dm']), queAcorde(r, 'Dsus2', ['Dsus2', 'Dsus4', 'D', 'Dm']),
        escolha(r, 'Depois de um sus4, o ouvido espera…', 'o acorde maior', ['silêncio', 'um diminuto', 'outro sus4'], { som: somDosAcordes(['Asus4', 'A'], 1.2) }),
        { tipo: 'missao', pergunta: 'Toque G – Cadd9 – Em7 – D com os dedos 3 e 4 parados nos três primeiros.', segundos: 60, bpm: 70, figura: cifras(['G', 'Cadd9', 'Em7', 'D']) }
      ] }
    ]
  },
  {
    id: 'escalabraco', modulo: 2, titulo: 'Escalas no braço', resumo: 'Percorrer uma escala do grave ao agudo, com o dedo certo, em qualquer tom.', cor: '#2bb673', licoes: [
      { id: 'escalabraco.uma', titulo: 'A escada em uma corda', ideias: [
        { titulo: 'A receita', texto: 'Escala maior, em casas: 2, 2, 1, 2, 2, 2, 1. Comece em qualquer nota da corda.' },
        { titulo: 'Tônica', texto: 'É a primeira nota: dá nome à escala e é onde ela descansa.' }
      ], exercicios: (r) => [
        montar(r, 'A receita da escala maior, em casas.', ['2', '2', '1', '2', '2', '2', '1'], [], { porque: 'Tom são duas casas e semitom, uma. O semitom aparece na 3ª e na última distância.' }),
        percorra('Faça a escala de Mi maior na 6ª corda, começando na corda solta. As casas estão marcadas.', '6-0 6-2 6-4 6-5 6-7 6-9 6-11 6-12', true, 'Some 2, 2, 1, 2, 2, 2, 1 a partir da corda solta: 0, 2, 4, 5, 7, 9, 11, 12.'),
        ...alguns(r, [1, 3, 5], 2).map((c) => montar(r, `Escala maior começando na casa ${c}. Em que casas ela passa?`, [0, 2, 4, 5, 7, 9, 11, 12].map((x) => String(x + c)), [], { porque: `Comece na ${c} e some 2, 2, 1, 2, 2, 2, 1.` })),
        escolha(r, 'Como se chama a primeira nota, que dá nome à escala?', 'Tônica', ['Quinta', 'Pestana', 'Blue note'], { porque: 'A tônica é a casa da escala: ela começa ali e soa pronta quando volta.' }),
        escolha(r, 'Tocar a escala subindo até quase o fim e parar antes da última nota soa…', 'incompleto', ['pronto', 'mais grave'], { som: seguidas([40, 42, 44, 45, 47, 49, 51], 0.35), porque: 'Falta voltar à tônica, a nota de descanso.' })
      ] },
      { id: 'escalabraco.posicao', titulo: 'Sem sair do lugar', ideias: [
        { titulo: 'Um dedo por casa', texto: 'Quatro casas, quatro dedos. A mão fica parada e você troca de corda.' },
        { titulo: 'Sol maior', texto: 'Dedo 2 na 6ª corda, casa 3. 6ª: 3 e 5. 5ª: 2, 3 e 5. 4ª: 2, 4 e 5.' }
      ], exercicios: (r) => [
        percorra('Toque Sol maior na ordem. As casas estão marcadas: comece na tônica.', SOL_MAIOR, true, 'Do grave ao agudo: 6ª corda, 3 e 5; 5ª, 2, 3 e 5; 4ª, 2, 4 e 5.'),
        percorra('Agora só até a 5ª corda, sem as marcas: as cinco primeiras notas.', '6-3 6-5 5-2 5-3 5-5', false, '6ª corda, casas 3 e 5. Depois 5ª corda, casas 2, 3 e 5.', 0, 6),
        escolha(r, 'A mão cobre as casas 2 a 5. Que dedo toca a casa 4?', 'O 3', ['O 1', 'O 2', 'O 4'], { porque: 'Um dedo por casa: 2 é do dedo 1, 3 do 2, 4 do 3 e 5 do 4.' }),
        escolha(r, 'Com que dedo começa o desenho da escala maior?', 'O 2', ['O 1', 'O 3', 'O 4'], { porque: 'Assim o dedo 1 fica livre para a casa de trás, que o desenho usa nas outras cordas.' }),
        escolha(r, 'Acabaram as notas ao alcance em uma corda. O que fazer?', 'Passar para a corda de baixo no desenho', ['Correr a mão para a frente', 'Voltar ao começo'], { porque: 'A próxima nota existe na corda seguinte, perto da mão.' }),
        montar(r, 'As notas de Sol maior, subindo.', M.escala('G', 'maior'), ['F'], { porque: 'G, A, B, C, D, E, F♯. A última sobe para F♯ para ficar a um semitom do Sol.' }),
        { tipo: 'missao', pergunta: 'Suba e desça a escala de Sol maior, uma nota por batida, dizendo o número do dedo.', segundos: 60, bpm: 60, figura: noBraco(SOL_MAIOR, 6) }
      ] },
      { id: 'escalabraco.menor', titulo: 'A escala menor', ideias: [
        { titulo: 'A receita', texto: 'Em casas: 2, 1, 2, 2, 1, 2, 2. O dedo 1 fica na tônica.' }
      ], exercicios: (r) => [
        montar(r, 'A receita da escala menor, em casas.', ['2', '1', '2', '2', '1', '2', '2'], [], { porque: 'Na menor, o primeiro semitom vem logo na 2ª distância: é ele que escurece o som.' }),
        percorra('Toque Lá menor na ordem, com as casas marcadas.', LA_MENOR, true, '6ª corda, 5, 7 e 8; 5ª, 5, 7 e 8; 4ª, 5 e 7.'),
        percorra('De memória: as seis primeiras notas de Lá menor.', '6-5 6-7 6-8 5-5 5-7 5-8', false, 'As duas cordas são iguais: 5, 7 e 8.', 4, 9),
        escolha(r, 'Com que dedo começa o desenho da escala menor?', 'O 1', ['O 2', 'O 3', 'O 4'], { porque: 'Na menor o desenho não usa a casa de trás, então o indicador fica na tônica.' }),
        ...[0, 1].map(() => { const m = r() < 0.5; return escolha(r, 'Escala maior ou menor?', m ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: seguidas((m ? [0, 2, 3, 5, 7, 8, 10, 12] : [0, 2, 4, 5, 7, 9, 11, 12]).map((x) => 45 + x), 0.3), porque: 'Repare na terceira nota: na menor ela vem uma casa antes, e o som escurece.' }) }),
        escolha(r, 'Que nota muda primeiro entre a maior e a menor?', 'A terceira', ['A primeira', 'A quinta', 'A oitava'], { porque: 'As duas primeiras são iguais. A terceira da menor vem uma casa antes.' })
      ] },
      { id: 'escalabraco.mudar', titulo: 'O mesmo desenho, outro tom', ideias: [
        { titulo: 'Leve inteiro', texto: 'O desenho é o mesmo em qualquer casa. O nome vem da tônica, na 6ª corda.' }
      ], exercicios: (r) => [
        ...alguns(r, [1, 3, 5, 7, 8, 10], 2).map((c) => escolha(r, `Desenho da maior com a tônica na 6ª corda, casa ${c}. Que escala é?`, `${M.porExtenso(M.nomeEm(6, c))} maior`, [1, 3, 5, 7, 8, 10].map((x) => `${M.porExtenso(M.nomeEm(6, x))} maior`), { porque: `A 6ª corda na casa ${c} é ${M.porExtenso(M.nomeEm(6, c))}, e a tônica dá o nome.` })),
        ...alguns(r, [3, 7, 8, 10], 1).map((c) => escolha(r, `Quero ${M.porExtenso(M.nomeEm(6, c))} menor. Onde ponho o dedo 1, na 6ª corda?`, `Casa ${c}`, [3, 5, 7, 8, 10].map((x) => `Casa ${x}`), { porque: `${M.porExtenso(M.nomeEm(6, c))} na 6ª corda fica na casa ${c}.` })),
        percorra('Faça Dó maior: é o desenho de Sol maior, com a tônica na casa 8.', '6-8 6-10 5-7 5-8 5-10 4-7 4-9 4-10', true, 'O mesmo desenho, cinco casas à frente: 8 e 10; 7, 8 e 10; 7, 9 e 10.'),
        escolha(r, 'Quando você leva o desenho para outra casa, o que muda?', 'Só o tom, o nome da escala', ['A ordem dos dedos', 'A receita', 'O número de notas'], { porque: 'As distâncias entre as casas são as mesmas em todo o braço. Por isso o desenho continua valendo.' }),
        escolha(r, 'De Sol maior, na casa 3, para Lá maior, quantas casas a mão anda?', '2', ['1', '3', '5'], { porque: 'De Sol a Lá é um tom: duas casas, da 3 para a 5.' })
      ] }
    ]
  },
  {
    id: 'riffs', modulo: 2, titulo: 'Pentatônica e riffs', resumo: 'O desenho mais usado da guitarra e como transformá-lo em riff.', cor: '#ef4487', licoes: [
      { id: 'riffs.desenho', titulo: 'O primeiro desenho', ideias: [
        { titulo: 'Duas notas por corda', texto: 'Dedo 1 sempre na casa 5. O outro: casa 8 nas cordas 6, 2 e 1; casa 7 nas cordas 5, 4 e 3.' },
        { titulo: 'As notas', texto: 'A, C, D, E e G: a escala menor sem a 2ª e a 6ª.' }
      ], exercicios: (r) => [
        percorra('Toque as duas cordas graves, na ordem. As casas estão marcadas.', '6-5 6-8 5-5 5-7', true, '6ª corda, 5 e 8; 5ª corda, 5 e 7.'),
        percorra('O desenho inteiro, da 6ª à 1ª corda.', PENTA, true, '5–8, depois 5–7 três vezes, depois 5–8 duas vezes.'),
        percorra('Sem as marcas: as três primeiras cordas, seis notas.', '6-5 6-8 5-5 5-7 4-5 4-7', false, '6ª: 5 e 8. 5ª: 5 e 7. 4ª: 5 e 7.', 4, 9),
        escolha(r, 'Que dedo fica sempre na casa 5?', 'O 1', ['O 2', 'O 3', 'O 4'], { porque: 'O indicador abre cada corda. Os outros alcançam a 7 e a 8.' }),
        escolha(r, 'Na 2ª corda, depois da casa 5 vem a casa…', '8', ['6', '7', '9'], { porque: 'Nas cordas 6, 2 e 1 é 5 e 8. Nas cordas 5, 4 e 3 é 5 e 7.' }),
        escolha(r, 'Que notas da escala menor saem para virar pentatônica?', 'A 2ª e a 6ª', ['A 1ª e a 5ª', 'A 3ª e a 4ª', 'A 7ª e a 8ª'], { porque: 'São as que criam atrito com os acordes. Sem elas, é difícil soar mal.' }),
        { tipo: 'missao', pergunta: 'Suba e desça o desenho, alternando palheta para baixo e para cima.', segundos: 60, bpm: 60, figura: noBraco(PENTA, 9) }
      ] },
      { id: 'riffs.tom', titulo: 'Em qualquer tom', ideias: [
        { titulo: 'O dedo 1 dá o nome', texto: 'Casa 3, Sol menor; 5, Lá menor; 7, Si menor; 8, Dó menor. Solta, Mi menor.' }
      ], exercicios: (r) => [
        ...alguns(r, [3, 5, 7, 8, 10], 2).map((c) => escolha(r, `Desenho da pentatônica com o dedo 1 na 6ª corda, casa ${c}. Qual é?`, `${M.porExtenso(M.nomeEm(6, c))} menor`, [3, 5, 7, 8, 10].map((x) => `${M.porExtenso(M.nomeEm(6, x))} menor`), { porque: `A 6ª corda na casa ${c} é ${M.porExtenso(M.nomeEm(6, c))}: é a tônica.` })),
        percorra('Mi menor com cordas soltas: 6ª, 5ª e 4ª cordas.', '6-0 6-3 5-0 5-2 4-0 4-2', true, 'É o mesmo desenho: o que era casa 5 virou solta, a 8 virou 3 e a 7 virou 2.'),
        ...alguns(r, [['Dó maior', 'Lá menor'], ['Sol maior', 'Mi menor'], ['Ré maior', 'Si menor']] as const, 2).map(([a, b]) => escolha(r, `A música está em ${a}. Que pentatônica menor usar?`, b, ['Lá menor', 'Mi menor', 'Si menor', 'Dó menor'], { porque: `É a relativa: três casas para trás da tônica. De ${a.replace(' maior', '')} chega-se a ${b.replace(' menor', '')}.` })),
        percorra('Leve o desenho para Sol menor, na casa 3: só as duas cordas graves.', '6-3 6-6 5-3 5-5', false, 'Duas casas antes de Lá menor: 3 e 6 na 6ª corda; 3 e 5 na 5ª.', 0, 8)
      ] },
      { id: 'riffs.frase', titulo: 'O que faz um riff', ideias: [
        { titulo: 'A receita', texto: 'Três ou quatro notas, um ritmo curto, um silêncio, repetição e um final diferente.' }
      ], exercicios: (r) => [
        montar(r, 'Os passos para criar um riff.', ['escolher três notas', 'bater um ritmo curto', 'encaixar as notas', 'repetir e mudar o final'], [], { porque: 'Primeiro o material, depois o ritmo, que é a alma, e por fim a repetição, que faz grudar.' }),
        percorra('Toque este riff na ordem da tablatura: casas 5, 8, depois 5 e 7 da 5ª corda, e volte à 5 da 6ª.', '6-5 6-8 5-5 5-7 6-5', false, 'Ele sobe quatro notas e volta para a tônica, na 6ª corda, casa 5.', 4, 9),
        ...[0, 1].map(() => { const s = r() < 0.5; return escolha(r, 'Isto é um riff ou só a escala?', s ? 'Só a escala' : 'Um riff', ['Um riff', 'Só a escala'], { figura: { tipo: 'tab', passos: s ? lug('6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7') : lug('6-5 6-5 . 6-8 6-5 . 5-5 .') }, som: s ? seguidas([45, 48, 50, 52, 55, 57, 60, 62], 0.3) : { grupos: [[45], [45], [], [48], [45], [], [50], []], passo: 0.3 }, porque: s ? 'As notas só sobem em fila, todas iguais. Falta frase.' : 'Há repetição, silêncio e volta à tônica: é uma frase.' }) }),
        ritmo('Bata o ritmo do riff.', 'T·TT·T··', 78),
        escolha(r, 'Que nota segura o riff e aparece mais vezes?', 'A tônica', ['A blue note', 'A mais aguda', 'Nenhuma'], { porque: 'Ela é a casa: a frase sai dela e volta para ela.' }),
        escolha(r, 'Para que serve o silêncio no riff?', 'Dar balanço e destacar a frase', ['Descansar a mão', 'Mudar o tom'], { porque: 'Sem buracos, tudo vira uma fila de notas. O espaço é que faz a cabeça balançar.' }),
        escolha(r, 'Você tocou a frase três vezes igual. E na quarta?', 'Mude o final', ['Mude tudo', 'Pare a música', 'Toque mais rápido'], { porque: 'Quem ouve já reconhece a frase, e o final novo surpreende.' }),
        { tipo: 'missao', pergunta: 'Crie um riff com as casas 5 e 8 da 6ª corda e a 5 da 5ª. Repita três vezes e mude o fim na quarta.', segundos: 120, bpm: 80, figura: noBraco('6-5 6-8 5-5', 9) }
      ] },
      { id: 'riffs.tempero', titulo: 'Blue note e pegada', ideias: [
        { titulo: 'Três temperos', texto: 'Blue note de passagem, palma abafando junto à ponte e notas ligadas com hammer-on.' }
      ], exercicios: (r) => [
        percorra('Suba com a blue note: 6ª corda, 5 e 8; 5ª corda, 5, 6 e 7.', '6-5 6-8 5-5 5-6 5-7', false, 'A blue note é a casa 6 da 5ª corda, entre a 5 e a 7.', 4, 9),
        { tipo: 'braco', pergunta: 'No desenho da casa 5, onde está a blue note da 5ª corda?', corda: 5, ate: 12, certos: [{ corda: 5, casa: 6 }], porque: 'Ela fica entre a 4 da escala, na casa 5, e a 5, na casa 7.' },
        ...[0, 1].map(() => { const b = r() < 0.5; return escolha(r, 'Com ou sem blue note?', b ? 'Com' : 'Sem', ['Com', 'Sem'], { som: seguidas(b ? [45, 48, 50, 51, 52, 48, 45] : [45, 48, 50, 52, 50, 48, 45], 0.28), porque: b ? 'Entre a terceira e a última nota da subida há uma que "escorrega": é ela.' : 'A subida vai direto, sem a nota que escorrega no meio.' }) }),
        escolha(r, 'Como usar a blue note?', 'De passagem, sem parar nela', ['Sempre no fim da frase', 'Segurando bastante', 'No lugar da tônica'], { porque: 'Ela é tensa. Passando, dá tempero; parada, parece erro.' }),
        escolha(r, 'No palm mute, onde a palma encosta?', 'Nas cordas, junto à ponte', ['No meio do braço', 'Na boca do violão', 'Nas tarraxas'], { porque: 'Ali as cordas mal se mexem: o som sai curto e pesado, sem sumir.' }),
        escolha(r, 'No hammer-on, a segunda nota soa porque…', 'o dedo martela a corda', ['a palheta toca de novo', 'a corda é empurrada para o lado'], { porque: 'A mão direita toca só a primeira. O dedo da esquerda, caindo rápido, faz a segunda.' })
      ] },
      { id: 'riffs.ligar', titulo: 'Andar pelo braço', ideias: [
        { titulo: 'Como tijolos', texto: 'São cinco desenhos com as mesmas notas. O fim de um é o começo do outro.' }
      ], exercicios: (r) => [
        percorra('O segundo desenho em Lá menor: as três cordas graves.', '6-8 6-10 5-7 5-10 4-7 4-10', true, '6ª: 8 e 10. 5ª e 4ª: 7 e 10.'),
        percorra('A ponte: suba a 6ª corda por 5, 8 e 10 e entre na 5ª, casa 7.', '6-5 6-8 6-10 5-7', false, 'Da casa 8 você desliza para a 10, e já está no segundo desenho.', 4, 12),
        escolha(r, 'O primeiro e o segundo desenho têm…', 'as mesmas cinco notas', ['notas diferentes', 'tons diferentes'], { porque: 'Mudou só a região do braço. Em Lá menor, os dois têm A, C, D, E e G.' }),
        escolha(r, 'Quantos desenhos a pentatônica tem no braço?', '5', ['2', '3', '7'], { porque: 'Um começando em cada uma das cinco notas.' }),
        escolha(r, 'Em Lá menor, em que casa da 6ª corda começa o segundo desenho?', '8', ['5', '7', '12'], { porque: 'Ele começa na segunda nota do primeiro: o C, na casa 8.' }),
        escolha(r, 'Como passar de um desenho para o outro sem buraco?', 'Deslizar por uma nota que está nos dois', ['Parar e recomeçar', 'Trocar de escala'], { porque: 'A casa 8 da 6ª corda pertence aos dois: ela é a porta.' }),
        { tipo: 'missao', pergunta: 'Suba pelo primeiro desenho e desça pelo segundo.', segundos: 90, bpm: 60, figura: noBraco('6-8 6-10 5-7 5-10 4-7 4-10 3-7 3-9 2-8 2-10 1-8 1-10', 12) }
      ] }
    ]
  },
  {
    id: 'intervalos', modulo: 3, titulo: 'Intervalos', resumo: 'A distância entre as notas, no papel e no ouvido.', cor: '#5b78f0', licoes: [
      { id: 'intervalos.nomes', titulo: 'Contar semitons', ideias: [
        { titulo: 'A peça básica', texto: 'Intervalo é a distância entre duas notas. Terça menor são 3 semitons, terça maior 4, quarta 5, quinta 7 e oitava 12.', som: { grupos: [[48], [51], [48], [52], [48], [55]], passo: 0.45 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue o intervalo aos semitons.', [3, 4, 5, 7, 12].map((s) => [intervalo(s).nome, String(s)] as const), 5),
        ...alguns(r, [['C', 'E'], ['A', 'C'], ['D', 'A'], ['G', 'C'], ['E', 'G'], ['F', 'A']] as const, 4).map(([a, b]) => { const s = M.mod12(M.classeDe(b) - M.classeDe(a)); return escolha(r, `De ${a} até ${b}, subindo, é uma…`, intervalo(s).nome, [3, 4, 5, 7].map((x) => intervalo(x).nome), { som: seguidas([48 + M.classeDe(a), 48 + M.classeDe(a) + s], 0.7), porque: `${s} semitons.` }) }),
        escolha(r, 'O trítono tem quantos semitons?', '6', ['5', '7', '4']),
        pares(r, 'Agora com os símbolos.', [1, 3, 4, 6, 10, 11].map((s) => [intervalo(s).simbolo, intervalo(s).nome] as const), 5)
      ] },
      { id: 'intervalos.ouvir1', titulo: 'De ouvido: terças e quintas', ideias: [
        { titulo: 'Escute a cor', texto: 'A terça maior é clara; a menor é escura. A quinta é forte e neutra. A oitava parece a mesma nota.', som: { grupos: [[48, 52], [48, 51], [48, 55], [48, 60]], passo: 1.1 } }
      ], exercicios: (r) => [...Array.from({ length: 3 }, () => ouvirIntervalo(r, [3, 4])), ...Array.from({ length: 3 }, () => ouvirIntervalo(r, [4, 7, 12])), ...Array.from({ length: 2 }, () => ouvirIntervalo(r, [3, 4, 7, 12]))] },
      { id: 'intervalos.braco', titulo: 'O desenho no braço', ideias: [
        { titulo: 'Sempre o mesmo desenho', texto: 'A quinta fica na corda de baixo, duas casas à frente. A quarta fica na mesma casa da corda de baixo. Só muda ao cruzar da 3ª para a 2ª corda.', figura: { tipo: 'braco', ate: 7, marcas: [{ corda: 6, casa: 3, texto: '1', forte: true }, { corda: 5, casa: 3, texto: '4' }, { corda: 5, casa: 5, texto: '5' }, { corda: 4, casa: 5, texto: '8' }, { corda: 5, casa: 2, texto: '3' }] } }
      ], exercicios: (r) => [
        ...alguns(r, [1, 3, 5, 6, 8], 2).map((c): Exercicio => ({ tipo: 'braco', pergunta: `Tônica na ${lugar({ corda: 6, casa: c })} (${M.nomeEm(6, c)}). Ache a quinta na 5ª corda.`, corda: 5, ate: 12, certos: [{ corda: 5, casa: c + 2 }], porque: `A quinta de ${M.nomeEm(6, c)} é ${M.nomeEm(5, c + 2)}.` })),
        ...alguns(r, [2, 3, 5, 7], 2).map((c): Exercicio => ({ tipo: 'braco', pergunta: `Tônica na ${lugar({ corda: 5, casa: c })} (${M.nomeEm(5, c)}). Ache a terça maior na 4ª corda.`, corda: 4, ate: 12, certos: [{ corda: 4, casa: c - 1 }], porque: 'Uma corda para baixo, uma casa para trás.' })),
        escolha(r, 'Um intervalo e a inversão dele somam…', '9', ['7', '8', '12'], { porque: 'A 3ª vira 6ª, a 4ª vira 5ª.' }),
        pares(r, 'Ligue cada intervalo à inversão.', [['Terça maior', 'Sexta menor'], ['Quarta justa', 'Quinta justa'], ['Segunda menor', 'Sétima maior']], 3)
      ] },
      { id: 'intervalos.ouvir2', titulo: 'De ouvido: os doze', ideias: [
        { titulo: 'Os tensos', texto: 'A segunda menor e o trítono são os mais tensos. A sétima menor é a cara do blues; a maior soa sofisticada.', som: { grupos: [[48, 49], [48, 54], [48, 58], [48, 59]], passo: 1.1 } }
      ], exercicios: (r) => [...Array.from({ length: 3 }, () => ouvirIntervalo(r, [1, 2, 6])), ...Array.from({ length: 2 }, () => ouvirIntervalo(r, [9, 10, 11])), ...Array.from({ length: 3 }, () => ouvirIntervalo(r, [2, 3, 4, 5, 7, 9, 10, 11]))] }
    ]
  },
  {
    id: 'escalas', modulo: 3, titulo: 'Escalas e tons', resumo: 'A fórmula que gera todos os tons.', cor: '#2bb673', licoes: [
      { id: 'escalas.formula', titulo: 'A fórmula da maior', ideias: [
        { titulo: 'T T S T T T S', texto: 'Tom, tom, semitom, tom, tom, tom, semitom. Comece em qualquer nota, siga a fórmula, e a escala maior aparece.', som: seguidas([48, 50, 52, 53, 55, 57, 59, 60], 0.3) }
      ], exercicios: (r) => [
        montar(r, 'Monte a fórmula da escala maior.', ['T', 'T', 'S', 'T', 'T', 'T', 'S']),
        ...alguns(r, ['G', 'D', 'F', 'A'], 3).map((t) => montar(r, `Monte a escala de ${n(t)} maior.`, M.escala(t, 'maior'), t === 'F' ? ['B'] : ['F'], { som: seguidas(M.ESCALAS.maior.graus.map((g) => 48 + M.classeDe(t) + M.semitonsDoGrau(g)), 0.28) })),
        escolha(r, 'Os semitons da escala maior ficam entre quais graus?', '3–4 e 7–8', ['1–2 e 5–6', '2–3 e 6–7', '4–5 e 7–8']),
        escolha(r, 'Que nota tem sustenido em Sol maior?', 'F♯', ['C♯', 'G♯', 'B♯'])
      ] },
      { id: 'escalas.armadura', titulo: 'Armaduras e círculo das quintas', ideias: [
        { titulo: 'De quinta em quinta', texto: 'Cada quinta para a frente ganha um sustenido: C, G, D, A, E. Para trás, ganha um bemol: F, B♭, E♭, A♭.', figura: cifras(['C', 'G', 'D', 'A', 'E'], ['0', '1♯', '2♯', '3♯', '4♯']) },
        { titulo: 'Ler a armadura', texto: 'Com sustenidos, o tom está um semitom acima do último. Com bemóis, é o penúltimo; com um só, é Fá.' }
      ], exercicios: (r) => [
        ...alguns(r, ['G', 'D', 'A', 'E', 'F', 'B♭', 'E♭'], 4).map((t) => { const a = M.armadura(t); const nome = (k: number) => `${Math.abs(k)}${k > 0 ? '♯' : '♭'}`; return escolha(r, `Quantos acidentes tem ${n(t)} maior?`, nome(a), [1, 2, 3, 4, -1, -2, -3].map(nome)) }),
        montar(r, 'Os sustenidos entram nesta ordem.', ['F', 'C', 'G', 'D', 'A'], ['B']),
        escolha(r, 'A armadura tem F♯, C♯ e G♯. Qual é o tom maior?', 'A', ['D', 'E', 'G'], { porque: 'Um semitom acima de G♯.' }),
        escolha(r, 'A quinta de D é…', 'A', ['G', 'E', 'B']),
        verdade('Tons vizinhos no círculo têm seis das sete notas em comum.', true, 'Por isso são os melhores para mudar de tom.')
      ] },
      { id: 'escalas.relativa', titulo: 'A relativa menor', ideias: [
        { titulo: 'Mesmas notas, outro repouso', texto: 'Toda escala maior tem uma menor com as mesmas notas, começando no 6º grau: Dó maior e Lá menor.', som: { grupos: [48, 50, 52, 53, 55, 57, 59, 60, 57, 59, 60, 62, 64, 65, 67, 69].map((x) => [x]), passo: 0.22 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue o tom à relativa menor.', ['C', 'G', 'D', 'A', 'E', 'F', 'B♭'].map((t) => [t, M.relativaMenor(t)] as const), 5),
        ...alguns(r, ['C', 'G', 'D', 'A', 'F'], 2).map((t) => escolha(r, `Qual é a relativa maior de ${M.relativaMenor(t)}?`, t, M.TONS)),
        escolha(r, 'A relativa menor começa em que grau da maior?', '6º', ['2º', '3º', '5º']),
        ...[0, 1, 2].map(() => { const menor = r() < 0.5, b = 45 + Math.floor(r() * 7); return escolha(r, 'Maior ou menor?', menor ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: seguidas(M.ESCALAS[menor ? 'menor' : 'maior'].graus.map((g) => b + M.semitonsDoGrau(g)).concat(b + 12), 0.26) }) })
      ] },
      { id: 'escalas.menores', titulo: 'As três menores', ideias: [
        { titulo: 'Natural, harmônica e melódica', texto: 'A natural é a base. A harmônica sobe a 7ª, e isso cria um V7 que puxa para casa. A melódica sobe a 6ª e a 7ª.', som: seguidas(M.ESCALAS.harmonica.graus.map((g) => 45 + M.semitonsDoGrau(g)).concat(57), 0.3) }
      ], exercicios: (r) => [
        montar(r, 'Monte Lá menor harmônica.', M.escala('A', 'harmonica'), ['G']),
        montar(r, 'Monte Lá menor melódica.', M.escala('A', 'melodica'), ['F', 'G']),
        pares(r, 'Ligue a escala ao que ela muda.', [['Natural', 'nada: ♭6 e ♭7'], ['Harmônica', 'sobe a 7ª'], ['Melódica', 'sobe a 6ª e a 7ª']], 3),
        escolha(r, 'Para que serve a 7ª maior da harmônica?', 'Criar um V7 que puxa para a tônica', ['Deixar a escala mais alegre', 'Tirar uma nota', 'Facilitar o dedo']),
        ...[0, 1, 2].map(() => { const t = um(r, ['menor', 'harmonica'] as const); return escolha(r, 'Qual menor você ouve?', M.ESCALAS[t].nome, [M.ESCALAS.menor.nome, M.ESCALAS.harmonica.nome], { som: seguidas(M.ESCALAS[t].graus.map((g) => 45 + M.semitonsDoGrau(g)).concat(57), 0.28), porque: 'Escute a penúltima nota: na harmônica ela cola na tônica.' }) })
      ] }
    ]
  },
  {
    id: 'montagem', modulo: 3, titulo: 'Montar acordes', resumo: 'De onde vem cada cifra.', cor: '#ff9330', licoes: [
      { id: 'montagem.triades', titulo: 'Os quatro tipos', ideias: [
        { titulo: 'Tônica, terça e quinta', texto: 'Maior: 1 3 5. Menor: 1 ♭3 5. Diminuto: 1 ♭3 ♭5. Aumentado: 1 3 ♯5. A terça decide se é claro ou escuro.', som: { grupos: ['C', 'Cm', 'C°', 'C+'].map((c) => M.alturas(c)), passo: 1.2 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue o tipo à fórmula.', [['Maior', '1 3 5'], ['Menor', '1 ♭3 5'], ['Diminuto', '1 ♭3 ♭5'], ['Aumentado', '1 3 ♯5']]),
        ...alguns(r, ['C', 'G', 'D', 'A', 'E', 'F'], 2).map((t) => montar(r, `Monte ${t} (maior).`, M.notasDoAcorde(t), [M.grauDe(t, '♭3'), M.grauDe(t, '4')], { som: junto(M.alturas(t)) })),
        ...alguns(r, ['Am', 'Em', 'Dm', 'Bm', 'Cm'], 2).map((c) => montar(r, `Monte ${c}.`, M.notasDoAcorde(c), [M.grauDe(c[0], '3')], { som: junto(M.alturas(c)) })),
        ...[0, 1, 2].map(() => { const c = um(r, ['C', 'Cm', 'C°', 'C+']); const nomes: Record<string, string> = { C: 'Maior', Cm: 'Menor', 'C°': 'Diminuto', 'C+': 'Aumentado' }; return escolha(r, 'Que tipo de acorde é?', nomes[c], Object.values(nomes), { som: { grupos: [M.alturas(c), ...M.alturas(c).map((x) => [x])], passo: 0.6 } }) })
      ] },
      { id: 'montagem.setimas', titulo: 'Sétimas', ideias: [
        { titulo: 'Mais uma terça em cima', texto: '7M é sofisticado (1 3 5 7). 7 pede resolução (1 3 5 ♭7). m7 é macio (1 ♭3 5 ♭7).', som: { grupos: ['C7M', 'C7', 'Cm7'].map((c) => M.alturas(c)), passo: 1.3 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue a cifra à fórmula.', [['C7M', '1 3 5 7'], ['C7', '1 3 5 ♭7'], ['Cm7', '1 ♭3 5 ♭7'], ['Cm7(♭5)', '1 ♭3 ♭5 ♭7']]),
        ...alguns(r, ['A7', 'D7', 'G7', 'E7', 'G7M', 'D7M', 'Am7', 'Em7'], 3).map((c) => montar(r, `Monte ${c}.`, M.notasDoAcorde(c), [M.grauDe(c[0], c.includes('7M') ? '♭7' : '7')], { som: junto(M.alturas(c)) })),
        escolha(r, 'Que acorde tem as notas G, B, D e F?', 'G7', ['G7M', 'Gm7', 'Bm7'], { som: junto(M.alturas('G7')) }),
        ...[0, 1].map(() => { const c = um(r, ['C7M', 'C7', 'Cm7']); return escolha(r, 'Qual você ouve?', c, ['C7M', 'C7', 'Cm7'], { som: { grupos: [M.alturas(c), ...M.alturas(c).map((x) => [x])], passo: 0.6 } }) })
      ] },
      { id: 'montagem.cifras', titulo: 'Ler cifras sem errar', ideias: [
        { titulo: 'As pegadinhas', texto: 'C7 tem a 7ª menor; C7M, a maior. C4 é o mesmo que Csus4. C9 em cifra simples costuma ser Cadd9. C/E é Dó com o baixo em Mi.', figura: cifras(['C', 'C/E', 'G/B', 'D/F♯']) }
      ], exercicios: (r) => [
        pares(r, 'Ligue as grafias iguais.', [['C7M', 'Cmaj7'], ['Cm7(♭5)', 'Cø'], ['Csus4', 'C4'], ['C°', 'Cdim']]),
        escolha(r, 'O que é G/B?', 'Sol com baixo em Si', ['Sol ou Si', 'Sol com sétima', 'Metade de um Sol']),
        escolha(r, 'Em D/F♯, o contrabaixo toca…', 'F♯', ['D', 'A', 'tanto faz']),
        escolha(r, 'Qual linha de baixo desce passo a passo?', 'C – G/B – Am', ['C – G – Am', 'C – F – G', 'C – D – Em'], { som: { grupos: [[48, 55, 60, 64], [47, 55, 59, 62], [45, 57, 60, 64]], passo: 1 } }),
        montar(r, 'Monte Cadd9.', M.notasDoAcorde('Cadd9'), ['B', 'F'], { som: junto(M.alturas('Cadd9')) }),
        escolha(r, 'Falta dedo para todas as notas. Qual sai primeiro?', 'A quinta justa', ['A terça', 'A sétima', 'Nenhuma pode sair'], { porque: 'A 3ª e a 7ª definem o acorde e ficam.' })
      ] }
    ]
  },
  {
    id: 'campo', modulo: 3, titulo: 'Campo harmônico', resumo: 'Por que certos acordes combinam.', cor: '#22c7c0', licoes: [
      { id: 'campo.ordem', titulo: 'Sete acordes por tom', ideias: [
        { titulo: 'Decore a ordem', texto: 'Maior, menor, menor, maior, maior, menor, diminuto. Com ela você sabe os acordes de qualquer tom.', figura: cifras(M.campo('C'), M.GRAUS), som: { grupos: M.campo('C').map((c) => M.alturas(c)), passo: 0.7 } }
      ], exercicios: (r) => [
        montar(r, 'Monte a ordem do campo maior.', ['maior', 'menor', 'menor', 'maior', 'maior', 'menor', 'dim.']),
        ...alguns(r, ['G', 'D', 'A', 'F'], 2).map((t) => montar(r, `Os sete acordes do tom de ${n(t)}.`, M.campo(t))),
        ...[0, 1, 2].map(() => { const t = um(r, TONS_FACEIS), i = 1 + Math.floor(r() * 5); return escolha(r, `No tom de ${t}, qual é o ${M.GRAUS[i]}?`, M.campo(t)[i], M.campo(t)) }),
        ...[0, 1].map(() => { const t = um(r, TONS_FACEIS), i = 1 + Math.floor(r() * 5); return escolha(r, `${M.campo(t)[i]} é que grau no tom de ${t}?`, M.GRAUS[i], M.GRAUS) })
      ] },
      { id: 'campo.funcoes', titulo: 'Repouso, afastamento, tensão', ideias: [
        { titulo: 'Três funções', texto: 'Tônica (I, IIIm, VIm) é repouso. Subdominante (IIm, IV) se afasta. Dominante (V, VII°) é tensão e quer voltar para casa.', som: somDosAcordes(['C', 'F', 'G7', 'C'], 1) },
        { titulo: 'Por que o V7 puxa', texto: 'Dentro de G7 há um trítono: B e F. O B sobe para C, o F desce para E, e você chega em Dó maior.', som: { grupos: [[59, 65], [60, 64]], passo: 1.1 } }
      ], exercicios: (r) => [
        pares(r, 'Ligue a função à sensação.', [['Tônica', 'repouso'], ['Subdominante', 'afastamento'], ['Dominante', 'tensão']], 3),
        pares(r, 'Ligue a cadência aos graus.', [['Perfeita', 'V7 → I'], ['Plagal', 'IV → I'], ['Deceptiva', 'V7 → VIm'], ['Suspensiva', 'termina no V']]),
        escolha(r, 'Que cadência é esta?', 'Perfeita: ponto final', ['Suspensiva: pergunta sem resposta', 'Plagal: o "amém"'], { som: somDosAcordes(['C', 'F', 'G7', 'C'], 0.9) }),
        escolha(r, 'E esta, a do "amém"?', 'Plagal', ['Perfeita', 'Suspensiva', 'Deceptiva'], { som: { grupos: [M.alturas('F', 45), M.alturas('C')], passo: 1.4 } }),
        ...alguns(r, ['C', 'G', 'D', 'A', 'F'], 2).map((t) => escolha(r, `Qual é o V7 que resolve em ${t}?`, `${M.grauDe(t, '5')}7`, M.NATURAIS.map((x) => `${x}7`), { som: { grupos: [M.alturas(`${M.grauDe(t, '5')}7`), M.alturas(t)], passo: 1.2 } })),
        escolha(r, 'O trítono de G7 são as notas…', 'B e F', ['G e D', 'G e B', 'D e F'])
      ] },
      { id: 'campo.progressoes', titulo: 'As progressões que se repetem', ideias: [
        { titulo: 'Quatro acordes, mil músicas', texto: 'I – V – VIm – IV é a mais usada do pop. Comece no VIm e ela fica mais melancólica: VIm – IV – I – V.', figura: cifras(['G', 'D', 'Em', 'C'], ['I', 'V', 'VIm', 'IV']), som: somDosAcordes(['G', 'D', 'Em', 'C'], 1) },
        { titulo: 'ii – V – I', texto: 'Dm7 – G7 – C7M: a base do jazz e da bossa.', som: { grupos: [M.alturas('Dm7'), M.alturas('G7', 43), M.alturas('C7M')], passo: 1.1 } }
      ], exercicios: (r) => [
        ...alguns(r, ['G', 'D', 'A', 'C', 'E'], 2).map((t) => montar(r, `I – V – VIm – IV no tom de ${t}.`, M.progressao(t, ['I', 'V', 'VIm', 'IV']), [], { som: somDosAcordes(M.progressao(t, ['I', 'V', 'VIm', 'IV']), 0.9) })),
        ...alguns(r, ['C', 'G', 'D'], 1).map((t) => montar(r, `VIm – IV – I – V no tom de ${t}.`, M.progressao(t, ['VIm', 'IV', 'I', 'V']))),
        ...alguns(r, ['F', 'G', 'B♭', 'D'], 1).map((t) => montar(r, `O ii – V – I de ${t}.`, M.progressao(t, ['IIm7', 'V7', 'I7M']), [`${M.grauDe(t, '4')}7M`])),
        ouvirQual(r, 'Que progressão é esta?', { nome: 'I – V – VIm – IV', som: somDosAcordes(['G', 'D', 'Em', 'C'], 1) }, [{ nome: 'VIm – IV – I – V' }, { nome: 'I – IV – V – IV' }], 'Começa no repouso e passa pelo menor no terceiro acorde.'),
        ouvirQual(r, 'E esta?', { nome: 'VIm – IV – I – V', som: somDosAcordes(['Em', 'C', 'G', 'D'], 1) }, [{ nome: 'I – V – VIm – IV' }, { nome: 'I – IV – V – IV' }], 'Começa no menor.'),
        { tipo: 'missao', pergunta: 'Toque I – V – VIm – IV em Sol, em volta.', segundos: 90, bpm: 72, figura: cifras(['G', 'D', 'Em', 'C'], ['I', 'V', 'VIm', 'IV']) }
      ] },
      { id: 'campo.transpor', titulo: 'Mudar de tom e capotraste', ideias: [
        { titulo: 'Troque pelo grau', texto: 'Escreva os graus e refaça no novo tom. G – D – Em – C é I – V – VIm – IV; em Lá, vira A – E – F♯m – D. Menor continua menor.' },
        { titulo: 'Capotraste', texto: 'Cada casa sobe um semitom sem mudar o desenho. Desenho de G com capo na casa 2 soa em A.' }
      ], exercicios: (r) => [
        ...alguns(r, [['C', 'E'], ['G', 'A'], ['D', 'C'], ['C', 'G']] as const, 2).map(([a, b]) => montar(r, `Passe ${M.progressao(a, ['I', 'VIm', 'IV', 'V']).join(' – ')} de ${a} para ${b}.`, M.progressao(b, ['I', 'VIm', 'IV', 'V']))),
        ...[0, 1, 2].map(() => { const d = um(r, ['C', 'G', 'D', 'A', 'E']), casa = 1 + Math.floor(r() * 5); const som = M.BEMOIS[M.mod12(M.classeDe(d) + casa)]; return escolha(r, `Desenho de ${d} com capo na casa ${casa}. Em que tom soa?`, som, M.BEMOIS) }),
        escolha(r, 'Quer cantar em B♭ usando desenhos de G. Capo na casa…', '3', ['1', '2', '5']),
        verdade('Ao transpor, um acorde menor pode virar maior.', false, 'A qualidade do acorde nunca muda.')
      ] },
      { id: 'campo.tom', titulo: 'Descobrir o tom', ideias: [
        { titulo: 'As pistas', texto: 'Dois maiores vizinhos costumam ser IV e V: com F e G, o tom é C. Um acorde com 7 costuma ser o V. E veja onde a música descansa.' }
      ], exercicios: (r) => [
        ...alguns(r, ['C', 'G', 'D', 'A', 'E'], 3).map((t) => { const p = M.progressao(t, um(r, [['I', 'V', 'VIm', 'IV'], ['VIm', 'IV', 'I', 'V'], ['IV', 'I', 'V', 'VIm']])); return escolha(r, `Em que tom maior está ${p.join(' – ')}?`, t, ['C', 'G', 'D', 'A', 'E'], { som: somDosAcordes(p, 0.9), figura: cifras(p) }) }),
        escolha(r, 'Uma música tem C, F e G maiores. O tom provável é…', 'C', ['F', 'G', 'D'], { porque: 'F e G são vizinhos: IV e V de C.' }),
        escolha(r, 'Achou um D7. Ele provavelmente resolve em…', 'G', ['A', 'D', 'C']),
        escolha(r, 'Am – F – C – G descansando em Am. Qual é o tom?', 'Lá menor', ['Dó maior', 'Fá maior', 'Sol maior'])
      ] }
    ]
  },
  {
    id: 'intermediario', modulo: 4, titulo: 'Braço aberto e expressão', resumo: 'CAGED, pentatônicas, blues e as primeiras frases.', cor: '#f5c02c', licoes: [
      { id: 'intermediario.caged', titulo: 'CAGED', ideias: [
        { titulo: 'Cinco formas, um acorde', texto: 'Os desenhos abertos de C, A, G, E e D se encaixam no braço nessa ordem. O mesmo Dó maior pode ser tocado nas cinco formas.', figura: { tipo: 'braco', ate: 12, marcas: M.notasDoAcorde('C').flatMap((x) => marcas(M.lugaresDe(M.classeDe(x)), 'C')) } }
      ], exercicios: (r) => [
        montar(r, 'As formas, na ordem do braço.', ['C', 'A', 'G', 'E', 'D']),
        escolha(r, 'Dó maior na forma de A: a tônica fica na 5ª corda, casa…', '3', ['1', '5', '8']),
        escolha(r, 'Dó maior na forma de E: tônica na 6ª corda, casa…', '8', ['3', '5', '10']),
        ...alguns(r, ['F', 'G', 'A', 'D'], 2).map((t): Exercicio => ({ tipo: 'braco', pergunta: `Você quer ${t} na forma de E. Onde fica a tônica na 6ª corda?`, corda: 6, ate: 12, certos: M.lugaresDe(M.classeDe(t)).filter((l) => l.corda === 6) })),
        ...alguns(r, ['D', 'E', 'B', 'G'], 1).map((t): Exercicio => ({ tipo: 'braco', pergunta: `E ${t} na forma de A, com a tônica na 5ª corda?`, corda: 5, ate: 12, certos: M.lugaresDe(M.classeDe(t)).filter((l) => l.corda === 5) })),
        { tipo: 'missao', pergunta: 'Escolha um acorde e toque-o nas cinco formas, dizendo onde está a tônica.', segundos: 90 }
      ] },
      { id: 'intermediario.penta', titulo: 'Pentatônica pelo braço', ideias: [
        { titulo: 'Cinco desenhos que se ligam', texto: 'A parte direita de um desenho é a esquerda do seguinte. Suba por um e desça pelo próximo.', figura: { tipo: 'braco', ate: 12, marcas: M.escala('A', 'pentaMenor').flatMap((x) => marcas(M.lugaresDe(M.classeDe(x)), 'A')) } },
        { titulo: 'A blue note', texto: 'Ponha a ♭5 na pentatônica menor e ela vira a escala de blues. Use essa nota de passagem.', som: seguidas([45, 48, 50, 51, 52, 55, 57], 0.3) }
      ], exercicios: (r) => [
        ...alguns(r, ['E', 'D', 'G', 'B'], 2).map((t) => montar(r, `Pentatônica menor de ${n(t)}.`, M.escala(t, 'pentaMenor'), [M.grauDe(t, '2')])),
        escolha(r, 'Que nota transforma a pentatônica menor em blues?', 'A ♭5', ['A 7', 'A 2', 'A ♭6']),
        escolha(r, 'Sobre A7, que pentatônica soa blues?', 'Lá menor', ['Dó menor', 'Mi maior', 'Ré menor']),
        escolha(r, 'Sobre o tom de G, a pentatônica que funciona é…', 'Mi menor', ['Lá menor', 'Sol menor', 'Dó menor'], { porque: 'É a relativa menor: tem as mesmas notas de Sol maior.' }),
        ...[0, 1].map(() => { const t = um(r, ['pentaMenor', 'pentaMaior'] as const); return escolha(r, 'Pentatônica maior ou menor?', M.ESCALAS[t].nome, ['Pentatônica menor', 'Pentatônica maior'], { som: seguidas(M.ESCALAS[t].graus.map((g) => 45 + M.semitonsDoGrau(g)).concat(57), 0.3) }) })
      ] },
      { id: 'intermediario.expressao', titulo: 'Fazer a nota falar', ideias: [
        { titulo: 'Ligados, bend e vibrato', texto: 'No hammer-on, a força vem da velocidade do dedo. No bend, empurre com o dedo 3 apoiado no 2 e no 1, e compare com a nota-alvo. O vibrato é regular, do punho.' },
        { titulo: 'Palm mute', texto: 'Apoie a lateral da mão direita nas cordas, junto à ponte. No violão de aço prefira bends de meio tom; no nylon, vibrato na direção da corda.' }
      ], exercicios: (r) => [
        escolha(r, 'No pull-off, o que faz a segunda nota soar?', 'O dedo puxa a corda ao sair', ['Uma nova palhetada', 'A mão direita abafa', 'O volume sobe']), verdade('No palm mute, quanto mais longe da ponte, mais abafado o som.', true, 'Bem na ponte ele quase não abafa; avançando sobre as cordas, a nota some.'),
        pares(r, 'Ligue a técnica ao gesto.', [['Hammer-on', 'martelar perto do traste'], ['Pull-off', 'puxar ao soltar'], ['Bend', 'empurrar a corda'], ['Palm mute', 'palma junto à ponte']]),
        escolha(r, 'Como conferir se o bend chegou na nota?', 'Tocar antes a nota-alvo e comparar', ['Olhar a casa', 'Empurrar até o fim', 'Usar mais volume']),
        escolha(r, 'O vibrato vem de um movimento…', 'regular do punho', ['rápido do dedo', 'do ombro', 'aleatório']),
        { tipo: 'missao', pergunta: 'Hammer-on e pull-off na 3ª corda, casas 5 e 7, sem palhetar a segunda nota.', segundos: 60, bpm: 60 },
        { tipo: 'missao', pergunta: 'Riff em Mi com palm mute, tudo para baixo.', segundos: 60, bpm: 80, figura: batida('DDDDDDDD') }
      ] },
      { id: 'intermediario.blues', titulo: 'Blues de 12 compassos', ideias: [
        { titulo: 'A forma', texto: 'Quatro compassos de I7, dois de IV7, dois de I7, um de V7, um de IV7 e dois de I7. Em Lá: A7, D7 e E7.', figura: cifras(['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7']) },
        { titulo: 'Shuffle', texto: 'A primeira colcheia dura o dobro da segunda. Pense "taaa-ta, taaa-ta".' }
      ], exercicios: (r) => [
        escolha(r, 'Que acordes formam o blues em Lá?', 'A7, D7 e E7', ['Am, Dm e Em', 'A, C e D', 'A7M, D7M e E7']),
        ...alguns(r, ['E', 'G', 'D', 'C'], 2).map((t) => montar(r, `Os três acordes do blues em ${t}.`, [t, M.grauDe(t, '4'), M.grauDe(t, '5')].map((x) => `${x}7`), [`${M.grauDe(t, '2')}7`])),
        escolha(r, 'Nos compassos 5 e 6 do blues tocamos o…', 'IV7', ['I7', 'V7', 'VIm']),
        escolha(r, 'No shuffle, a primeira colcheia dura…', 'o dobro da segunda', ['o mesmo que a segunda', 'metade da segunda', 'um compasso']),
        { tipo: 'missao', pergunta: 'Toque o blues de 12 compassos em Lá, um acorde por compasso.', segundos: 60, bpm: 80, figura: cifras(['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7']) }
      ] },
      { id: 'intermediario.improviso', titulo: 'Improvisar', ideias: [
        { titulo: 'Comece com três notas', texto: 'Limite-se a três notas por dois minutos e varie só o ritmo. Faça pergunta e resposta: dois compassos tocando, dois respondendo.' },
        { titulo: 'Solo não é escala', texto: 'Termine a frase em nota do acorde: 1, 3 ou 5. Cante antes de tocar. E respire: silêncio também é nota.' }
      ], exercicios: (r) => [
        ...alguns(r, ['C', 'F', 'G', 'Am'], 3).map((c) => { const dentro = M.notasDoAcorde(c), certa = um(r, dentro); return escolha(r, `A frase vai acabar sobre ${c}. Qual nota descansa?`, certa, M.escala('C', 'maior').filter((x) => !dentro.includes(x)), { som: junto(M.alturas(c)) }) }),
        escolha(r, 'O que separa um solo de uma escala?', 'Terminar em nota do acorde', ['Tocar mais rápido', 'Usar todas as notas', 'Nunca parar']),
        escolha(r, 'Pergunta e resposta quer dizer…', 'tocar dois compassos e responder em dois', ['tocar sem parar', 'usar duas guitarras', 'repetir igual']),
        { tipo: 'missao', pergunta: 'Improvise com três notas da pentatônica de Lá menor. Varie só o ritmo.', segundos: 120, bpm: 70, figura: cifras(['Am', 'F', 'C', 'G']) }
      ] }
    ]
  },
  {
    id: 'avancado', modulo: 4, titulo: 'Modos e harmonia avançada', resumo: 'Cores novas para os mesmos acordes.', cor: '#c255e8', licoes: [
      { id: 'avancado.modos', titulo: 'Modos gregos', ideias: [
        { titulo: 'A escala maior, de outro lugar', texto: 'Comece em cada grau da maior e você tem os sete modos: jônio, dórico, frígio, lídio, mixolídio, eólio e lócrio.' },
        { titulo: 'A nota que dá a cor', texto: 'Dórico: 6ª maior. Frígio: ♭2, espanhol. Lídio: ♯4, flutua. Mixolídio: ♭7, blues e baião.', som: seguidas(M.ESCALAS.lidio.graus.map((g) => 48 + M.semitonsDoGrau(g)).concat(60), 0.3) }
      ], exercicios: (r) => [
        montar(r, 'Os modos, na ordem dos graus.', ['Jônio', 'Dórico', 'Frígio', 'Lídio', 'Mixolídio', 'Eólio', 'Lócrio']),
        pares(r, 'Ligue o modo à nota característica.', [['Dórico', '6 maior'], ['Frígio', '♭2'], ['Lídio', '♯4'], ['Mixolídio', '♭7']]),
        ...alguns(r, [['D', 'dorico'], ['E', 'frigio'], ['F', 'lidio'], ['G', 'mixolidio']] as const, 2).map(([t, m]) => montar(r, `${M.ESCALAS[m].nome} de ${n(t)}.`, M.escala(t, m), ['F♯'])),
        escolha(r, 'Que modo tem as notas de Fá maior começando em Sol?', 'Sol dórico', ['Sol frígio', 'Sol mixolídio', 'Sol lídio']),
        ...[0, 1].map(() => { const m = um(r, ['mixolidio', 'dorico', 'frigio'] as const); return escolha(r, 'Que modo você ouve?', M.ESCALAS[m].nome, ['Mixolídio', 'Dórico', 'Frígio'], { som: seguidas(M.ESCALAS[m].graus.map((g) => 50 + M.semitonsDoGrau(g)).concat(62), 0.3) }) })
      ] },
      { id: 'avancado.secundarios', titulo: 'Dominantes secundários', ideias: [
        { titulo: 'Um V7 para cada acorde', texto: 'Qualquer acorde do campo, menos o VII, pode ser precedido pelo próprio V7. Em Dó, A7 chama Dm e E7 chama Am.', figura: cifras(['C', 'A7', 'Dm', 'G7'], ['I', 'V7 do II', 'IIm', 'V7']), som: { grupos: ['C', 'A7', 'Dm', 'G7', 'C'].map((c) => somDoAcorde(c).grupos[0]), passo: 1 } }
      ], exercicios: (r) => [
        ...alguns(r, ['Dm', 'Em', 'F', 'G', 'Am'], 3).map((alvo) => escolha(r, `Qual é o dominante de ${alvo}?`, `${M.grauDe(alvo[0], '5')}7`, ['A7', 'B7', 'C7', 'D7', 'E7'], { som: { grupos: [M.alturas(`${M.grauDe(alvo[0], '5')}7`), M.alturas(alvo)], passo: 1.2 } })),
        montar(r, 'Ponha um dominante secundário antes do Dm.', ['C', 'A7', 'Dm', 'G7'], ['E7']),
        escolha(r, 'Qual é o dominante do VIm no tom de G?', 'B7', ['D7', 'E7', 'A7'], { porque: 'O VIm é Em, e o V7 de Em é B7.' }),
        verdade('Um dominante secundário tem nota fora do tom.', true, 'Em Dó, o A7 traz o C♯: é ele que puxa para o Dm.')
      ] },
      { id: 'avancado.sub', titulo: 'SubV7 e empréstimo', ideias: [
        { titulo: 'O trítono é o mesmo', texto: 'G7 e D♭7 têm a mesma 3ª e a mesma 7ª, trocadas. Troque um pelo outro e o baixo desce de semitom em semitom: Dm7 – D♭7 – C7M.', som: { grupos: [M.alturas('Dm7'), M.alturas('D♭7'), M.alturas('C7M')], passo: 1.1 } },
        { titulo: 'Emprestado do menor', texto: 'Fm em Dó maior escurece o caminho: C – F – Fm – C. ♭VI e ♭VII dão um final épico: A♭ – B♭ – C.', som: { grupos: [M.alturas('C'), M.alturas('F', 45), M.alturas('Fm', 45), M.alturas('C')], passo: 1 } }
      ], exercicios: (r) => [
        ...alguns(r, [['G7', 'D♭7'], ['D7', 'A♭7'], ['A7', 'E♭7'], ['C7', 'G♭7']] as const, 2).map(([a, b]) => escolha(r, `Qual é o SubV7 de ${a}?`, b, ['D♭7', 'A♭7', 'E♭7', 'G♭7', 'B7'], { porque: 'Fica a um trítono de distância.' })),
        escolha(r, 'Que acorde emprestado deixa C – F – ? – C mais triste?', 'Fm', ['Dm', 'G', 'Am'], { som: { grupos: [M.alturas('F', 45), M.alturas('Fm', 45), M.alturas('C')], passo: 1.1 } }),
        ...alguns(r, ['G', 'D', 'A'], 1).map((t) => montar(r, `I – IV – IVm – I em ${t}.`, M.progressao(t, ['I', 'IV', 'IVm', 'I']), [M.grauDe(t, '5')])),
        montar(r, 'O final épico em Dó.', ['A♭', 'B♭', 'C'], ['G'], { som: { grupos: [M.alturas('A♭', 44), M.alturas('B♭', 46), M.alturas('C')], passo: 1 } }),
        escolha(r, 'Dois dominantes separados por um trítono têm em comum…', 'a 3ª e a 7ª', ['a tônica', 'a quinta', 'nada'])
      ] },
      { id: 'avancado.guia', titulo: 'Notas-guia', ideias: [
        { titulo: 'O fio que liga tudo', texto: 'A 3ª e a 7ª de cada acorde andam por semitom ou ficam paradas. No ii–V–I de Dó: F e C, F e B, E e B. Siga essa linha e o solo conta a harmonia.', som: { grupos: [[50, 60, 65], [43, 59, 65], [48, 59, 64]], passo: 1.2 } }
      ], exercicios: (r) => [
        ...alguns(r, ['Dm7', 'G7', 'C7M', 'Am7', 'D7', 'E7'], 4).map((c) => { const x = M.notasDoAcorde(c); return montar(r, `As notas-guia (3ª e 7ª) de ${c}.`, [x[1], x[3]], [x[0], x[2]], { som: junto(M.alturas(c)) }) }),
        escolha(r, 'De G7 para C7M, a nota F do G7 caminha para…', 'E', ['G', 'C', 'A'], { porque: 'A 7ª desce meio tom e vira a 3ª.' }),
        escolha(r, 'Cercar a nota-alvo (enclosure) é…', 'tocar uma acima e uma abaixo antes dela', ['repeti-la três vezes', 'tocá-la com palm mute', 'evitá-la'])
      ] },
      { id: 'avancado.timbre', titulo: 'Timbre e efeitos', ideias: [
        { titulo: 'A ordem dos pedais', texto: 'Afinador, compressor, drive, modulação, delay, reverb. Mudar a ordem muda o som.' },
        { titulo: 'Delay pontuado', texto: '60.000 dividido pelo bpm, vezes 0,75, dá o tempo em milissegundos. Em 80 bpm: 562 ms.' }
      ], exercicios: (r) => [
        montar(r, 'Monte a ordem mais comum.', ['compressor', 'drive', 'modulação', 'delay', 'reverb']),
        ...alguns(r, [100, 120, 75, 60], 2).map((b) => { const ms = (x: number) => `${Math.round(60000 / x * 0.75)} ms`; return escolha(r, `Delay pontuado a ${b} bpm?`, ms(b), [ms(80), `${Math.round(60000 / b)} ms`, `${Math.round(30000 / b)} ms`, ms(90)], { porque: `60.000 ÷ ${b} × 0,75.` }) }),
        pares(r, 'Ligue o som ao ajuste.', [['Limpo pop', 'ganho baixo e reverb curto'], ['Base rock', 'captador da ponte'], ['Solo', 'mais médios e delay'], ['Ambiente', 'delay pontuado e reverb longo']]),
        escolha(r, 'Com muito ganho, o que mais ajuda a limpar o som?', 'Abafar as cordas que não tocam', ['Mais reverb', 'Mais agudo', 'Tocar mais forte'])
      ] }
    ]
  },
  {
    id: 'worship', modulo: 4, titulo: 'Banda e worship', resumo: 'Tocar com os outros, na hora certa.', cor: '#4aa8ff', licoes: [
      { id: 'worship.intensidade', titulo: 'Mapa de intensidade', ideias: [
        { titulo: 'De 1 a 6', texto: 'A harmonia é simples; a força está na dinâmica. Combine números de 1 a 6 para cada parte: começa em 1 no violão e chega a 6 na última ponte.' },
        { titulo: 'Servir à voz', texto: 'Se ninguém entende a letra, está cheio demais. Cada instrumento entra em um momento.' }
      ], exercicios: (r) => [
        montar(r, 'Do mais vazio ao mais cheio.', ['um ataque por compasso', 'pulso leve', 'batida pop', 'semicolcheias', 'tudo para baixo']),
        escolha(r, 'Intensidade 1 no violão é…', 'um ataque por compasso, deixando soar', ['tocar mais rápido', 'só o baixo abafado', 'parar']),
        escolha(r, 'Ninguém entende a letra. O que fazer?', 'Tirar elementos do arranjo', ['Aumentar o volume da voz e o resto', 'Tocar mais agudo', 'Acelerar']),
        verdade('Todos os instrumentos devem entrar desde o começo.', false, 'As camadas entram uma a uma: é isso que faz a música crescer.'),
        ritmo('Intensidade 2: pulso, com um empurrão no fim.', 'D·····DU', 72)
      ] },
      { id: 'worship.ressoam', titulo: 'Acordes que ressoam', ideias: [
        { titulo: 'Notas que não mudam', texto: 'Na família de G, os dedos 3 e 4 ficam parados. Na de E, as duas cordas finas ficam soltas. O baixo se move e o resto flutua.', som: { grupos: [[43, 47, 50, 55, 62, 67], [48, 52, 55, 62, 67], [40, 47, 50, 55, 62, 67], [50, 57, 62, 67]], passo: 1.2 } },
        { titulo: 'Mude o tom com o capo', texto: 'Família de G com capo na casa 2 soa em A; na 4, soa em B. O desenho e o brilho continuam.' }
      ], exercicios: (r) => [
        escolha(r, 'Família de G com capo na casa 4 soa em…', 'B', ['A', 'C', 'D']),
        escolha(r, 'Família de D com capo na casa 2 soa em…', 'E', ['F', 'C', 'G']),
        ...alguns(r, ['G', 'D', 'A', 'E'], 2).map((t) => montar(r, `O ciclo VIm – IV – I – V em ${t}.`, M.progressao(t, ['VIm', 'IV', 'I', 'V']), [], { som: somDosAcordes(M.progressao(t, ['VIm', 'IV', 'I', 'V']), 0.9) })),
        escolha(r, 'O que dá o som "aberto" desses acordes?', 'Cordas que soam iguais em todos', ['Muita distorção', 'Pestana em tudo', 'Acordes com quinta aumentada'])
      ] },
      { id: 'worship.guitarra', titulo: 'Guitarra ambiente', ideias: [
        { titulo: 'Poucas notas, muito espaço', texto: 'Comece pelo delay pontuado. Toque duas ou três notas nas cordas finas, da casa 5 para cima, com ganho baixo.' },
        { titulo: 'Volume como pincel', texto: 'Ataque com o volume fechado e abra depois: o som surge sem ataque, como um tapete.' }
      ], exercicios: (r) => [
        escolha(r, 'De onde vem o tamanho do som?', 'Do reverb e do delay', ['Do ganho alto', 'Das cordas graves', 'De tocar rápido']),
        escolha(r, 'Onde a guitarra ambiente costuma ficar?', 'Cordas 1, 2 e 3, da casa 5 para cima', ['Cordas 5 e 6, casas 1 a 3', 'Só na 6ª corda', 'Em todas ao mesmo tempo']),
        ...alguns(r, [['C', 'G e C'], ['D', 'A e D'], ['E', 'B e E'], ['G', 'D e G'], ['A', 'E e A']] as const, 2).map(([t, x]) => escolha(r, `No tom de ${t}, que duas notas servem em quase tudo?`, x, ['G e C', 'A e D', 'B e E', 'D e G', 'E e A'], { porque: 'São a quinta e a tônica do tom.' })),
        escolha(r, 'Para não embolar com o baixo, corte…', 'os graves da guitarra', ['os agudos do violão', 'o reverb', 'a voz'])
      ] },
      { id: 'worship.ensaio', titulo: 'Ensaio e transições', ideias: [
        { titulo: 'O ciclo espontâneo', texto: 'Quando a música acaba e o momento continua, a banda precisa de um ciclo que todos sabem: VIm – IV – I – V, por exemplo.' },
        { titulo: 'Um ensaio que rende', texto: 'Afine e passe o som, combine tons e intensidade, ensaie só começos, finais e transições, e deixe o repertório corrido para o fim.' }
      ], exercicios: (r) => [
        escolha(r, 'Que trechos merecem mais repetição no ensaio?', 'Começos, finais e transições', ['Só os refrões', 'Só os solos', 'A música inteira, sempre']),
        montar(r, 'Monte o ensaio.', ['passar o som', 'combinar tons', 'começos e finais', 'repertório corrido']),
        escolha(r, 'O baixo segue que nota em D/F♯?', 'F♯', ['D', 'A', 'E']),
        escolha(r, 'Que notas o teclado pode segurar sob todos os acordes do tom?', 'Tônica e quinta', ['Terça e sétima', 'Todas', 'Segunda menor']),
        pares(r, 'Ligue a intensidade ao baixo.', [['1', 'silêncio'], ['2', 'uma nota por acorde'], ['3 e 4', 'pulso com o bumbo'], ['5 e 6', 'colcheias constantes']]),
        { tipo: 'missao', pergunta: 'Toque o ciclo Em – C – G – D e vá de 1 a 6 em intensidade.', segundos: 120, bpm: 72, figura: cifras(['Em', 'C', 'G', 'D'], ['VIm', 'IV', 'I', 'V']) }
      ] }
    ]
  }
]


/** Desenho 1 da pentatônica de Lá menor, na casa 5. */
function desenhoPenta(): Marca[] {
  return ([[6, 5], [6, 8], [5, 5], [5, 7], [4, 5], [4, 7], [3, 5], [3, 7], [2, 5], [2, 8], [1, 5], [1, 8]] as const).map(([corda, casa]) => ({ corda, casa, texto: M.nomeEm(corda, casa), forte: M.nomeEm(corda, casa) === 'A' }))
}
