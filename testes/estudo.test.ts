import assert from 'node:assert/strict'
import { test } from 'node:test'
import { corrigir, corrigirCaminho, corrigirTeclas, distanciaDaNota, respostaCerta, sorteDe, type Exercicio } from '../src/estudo/exercicios'
import { explicar } from '../src/estudo/explicar'
import { acordeSoa, notasNoSom } from '../src/estudo/escuta'
import * as M from '../src/estudo/musica'
import * as P from '../src/estudo/progresso'
import { conferirRitmo, instantes } from '../src/estudo/ritmo'
import { corda, tecla } from '../src/estudo/som'
import { CURSOS, LICOES, TRILHA as TUDO, aulaDa, cursoDa, exerciciosDa } from '../src/estudo/trilha'

// ---------- teoria, conferida com as tabelas e os gabaritos da apostila
test('escalas maiores, com a letra certa em cada nota', () => {
  const certas = { C: 'C D E F G A B', G: 'G A B C D E F♯', D: 'D E F♯ G A B C♯', E: 'E F♯ G♯ A B C♯ D♯', 'F♯': 'F♯ G♯ A♯ B C♯ D♯ E♯', 'D♭': 'D♭ E♭ F G♭ A♭ B♭ C', 'E♭': 'E♭ F G A♭ B♭ C D', F: 'F G A B♭ C D E' }
  for (const [t, e] of Object.entries(certas)) assert.equal(M.escala(t, 'maior').join(' '), e)
  assert.deepEqual(M.TONS.map(M.armadura), [0, 1, 2, 3, 4, 5, 6, -5, -4, -3, -2, -1])
  assert.deepEqual(M.TONS.map(M.relativaMenor).join(' '), 'Am Em Bm F♯m C♯m G♯m D♯m B♭m Fm Cm Gm Dm')
})
test('menores e modos', () => {
  assert.equal(M.escala('E', 'harmonica').join(' '), 'E F♯ G A B C D♯')
  assert.equal(M.escala('A', 'melodica').join(' '), 'A B C D E F♯ G♯')
  assert.equal(M.escala('A', 'pentaMenor').join(' '), 'A C D E G')
  assert.equal(M.escala('G', 'dorico').join(' '), 'G A B♭ C D E F') // as notas de Fá maior
  assert.equal(M.escala('F', 'lidio').join(' '), 'F G A B C D E')
})
test('notas dos acordes do gabarito', () => {
  const certos = { D: 'D F♯ A', Fm: 'F A♭ C', A7: 'A C♯ E G', G7M: 'G B D F♯', 'Bm7(♭5)': 'B D F A', G7: 'G B D F', 'C°7': 'C E♭ G♭ B♭♭', 'C+': 'C E G♯', Cadd9: 'C E G D' }
  for (const [c, x] of Object.entries(certos)) assert.equal(M.notasDoAcorde(c).join(' '), x, c)
})
test('campo harmônico, progressões e empréstimos', () => {
  assert.equal(M.campo('A').join(' '), 'A Bm C♯m D E F♯m G♯°')
  assert.equal(M.campoComSetima('F').join(' '), 'F7M Gm7 Am7 B♭7M C7 Dm7 Em7(♭5)')
  assert.equal(M.progressao('E', ['I', 'VIm', 'IV', 'V']).join(' '), 'E C♯m A B')
  assert.equal(M.progressao('B♭', ['IIm7', 'V7', 'I7M']).join(' '), 'Cm7 F7 B♭7M')
  assert.equal(M.progressao('G', ['I', 'IV', 'IVm', 'I', '♭VII']).join(' '), 'G C Cm G F')
})
test('braço: notas e oitavas do gabarito', () => {
  assert.deepEqual([M.nomeEm(6, 8), M.nomeEm(5, 7), M.nomeEm(3, 5), M.nomeEm(2, 1), M.nomeEm(1, 0)], ['C', 'E', 'C', 'C', 'E'])
  assert.deepEqual(M.lugaresDe(0), [{ corda: 6, casa: 8 }, { corda: 5, casa: 3 }, { corda: 4, casa: 10 }, { corda: 3, casa: 5 }, { corda: 2, casa: 1 }, { corda: 1, casa: 8 }])
})
test('todo desenho de acorde tem só notas do acorde, com a terça e a tônica no baixo', () => {
  for (const [cifra, forma] of Object.entries(M.FORMAS)) {
    const notas = M.notasDoAcorde(cifra).map(M.classeDe), som = M.midisDaForma(forma)
    assert.ok(som.every((x) => notas.includes(M.mod12(x))), cifra)
    assert.equal(M.mod12(som[0]), notas[0], `baixo de ${cifra}`)
    assert.ok(som.some((x) => M.mod12(x) === notas[1]), `terça de ${cifra}`)
  }
})

const TRILHA = CURSOS[0].unidades // as contas do progresso valem para cada curso; o de violão serve de exemplo

// ---------- trilha
test('quatro cursos, com quatro módulos cada, em ordem e completos', () => {
  assert.deepEqual(CURSOS.map((c) => c.id), ['violao', 'baixo', 'teclado', 'canto'])
  for (const c of CURSOS) {
    assert.deepEqual(c.modulos.map((m) => m.n), [1, 2, 3, 4])
    assert.deepEqual([...new Set(c.unidades.map((u) => u.modulo))], [1, 2, 3, 4], c.id)
    assert.deepEqual(c.unidades.map((u) => u.modulo), c.unidades.map((u) => u.modulo).sort(), c.id)
    for (const m of c.modulos) assert.ok(c.unidades.filter((u) => u.modulo === m.n).length >= (c.id === 'baixo' ? 2 : 3), `${c.id} ${m.n}`)
  }
  for (const c of CURSOS.slice(1)) assert.deepEqual(c.modulos.map((m) => m.titulo), ['Teoria', 'Iniciante', 'Médio', 'Avançado'])
  assert.equal(cursoDa('ar.apoio')?.id, 'canto')
})
test('nada cita a apostila nem o aplicativo de computador', () => assert.ok(!/apostila|pedaleira|Estúdio/i.test(JSON.stringify(TUDO))))
test('ids únicos e unidades completas', () => {
  assert.equal(new Set(LICOES.map((l) => l.id)).size, LICOES.length)
  assert.equal(new Set(TUDO.map((u) => u.id)).size, TUDO.length)
  for (const u of TUDO) { assert.ok(u.licoes.length >= 3, u.id); for (const l of u.licoes) { assert.ok(l.id.startsWith(`${u.id}.`)); assert.ok(l.ideias.length > 0) } }
})
test('todo exercício de toda lição tem resposta, em cem sorteios', () => {
  const erro = (l: string, s: number, e: Exercicio) => `${l} (${s}): ${JSON.stringify(e)}`
  for (const l of LICOES) for (let s = 1; s <= 100; s++) {
    const lista = l.exercicios(sorteDe(s * 7919))
    assert.ok(lista.length >= 5, l.id)
    assert.ok(lista.filter((e) => e.tipo !== 'tocar' && e.tipo !== 'missao' && e.tipo !== 'cantar').length >= 2, `${l.id} quase só com instrumento`)
    for (const e of lista) {
      const q = erro(l.id, s, e)
      assert.ok(e.pergunta && !/undefined|NaN/.test(JSON.stringify(e)), q)
      if (e.som) assert.ok(e.som.grupos.length && e.som.grupos.flat().every((x) => x >= 21 && x <= 90), q)
      switch (e.tipo) {
        case 'escolha': assert.ok(e.opcoes.length >= 2 && new Set(e.opcoes).size === e.opcoes.length && e.certa >= 0 && e.certa < e.opcoes.length && corrigir(e, e.certa), q); break
        case 'montar': { const p = [...e.pecas]; for (const x of e.certa) { const i = p.indexOf(x); assert.ok(i >= 0, q); p.splice(i, 1) } assert.ok(!p.some((x) => e.certa.includes(x)), `sobra ambígua: ${q}`); assert.notEqual(e.pecas.join(), e.certa.join(), q); assert.ok(corrigir(e, e.certa)); break }
        case 'pares': assert.ok(e.pares.length >= 2 && new Set(e.pares.map((x) => x[0])).size === e.pares.length && new Set(e.pares.map((x) => x[1])).size === e.pares.length, q); break
        case 'braco': assert.ok(e.certos.length && e.certos.every((x) => x.casa <= e.ate && (!e.corda || x.corda === e.corda)), q); break
        case 'desenhar': assert.equal(e.forma.length, 6, q); break
        case 'tocar': assert.ok(e.nota !== undefined || M.notasDoAcorde(e.acorde!).length >= 3, q); break
        case 'teclas': {
          assert.ok(e.certos.length && e.certos.every((m) => m >= e.de && m <= e.ate) && !M.ehPreta(e.de) && !M.ehPreta(e.ate), q)
          assert.ok(corrigirTeclas(e, e.modo === 'uma' ? [e.certos[0]] : e.certos), q); assert.ok(!corrigirTeclas(e, [e.certos[0] + 1]), q)
          assert.ok(e.modo !== 'todas' || new Set(e.certos).size === e.certos.length, q); break
        }
        case 'caminho': assert.ok(e.certos.length >= 4 && e.certos.every((l) => l.casa >= e.de && l.casa <= e.ate && l.corda >= 1 && l.corda <= 6) && corrigirCaminho(e, e.certos) && !corrigirCaminho(e, [...e.certos].reverse()), q); break
        case 'cantar': assert.ok(e.notas.length && e.segura >= 0.4 && e.segura <= 3 && (!e.silabas || e.silabas.length === e.notas.length) && e.notas.every((m) => m >= 48 && m <= 76), q); break
        case 'ritmo': assert.ok(e.toques.length && e.toques.every((t) => t < e.tempos) && e.contagem.length, q); break
        case 'missao': assert.ok(e.segundos >= 30, q); break
      }
    }
  }
})

const semAcento = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
test('toda lição tem aula de verdade', () => {
  for (const l of LICOES) {
    const a = aulaDa(l.id)
    assert.ok(a.para && a.passos.length >= 2 && a.exemplo, l.id)
    const palavras = [a.para, a.exemplo, ...a.passos.map((p) => p.texto)].join(' ').split(/\s+/).length
    assert.ok(palavras >= 70, `${l.id}: só ${palavras} palavras`)
    for (const p of a.passos) for (const g of p.som?.grupos ?? []) assert.ok(g.every((x) => x >= 21 && x <= 96), l.id)
    for (const p of a.passos) if (p.figura?.tipo === 'teclas') { const f = p.figura; assert.ok(!M.ehPreta(f.de!) && !M.ehPreta(f.ate!) && f.marcas.every((m) => m.midi >= f.de! && m.midi <= f.ate!), l.id) }
  }
})
test('nenhuma pergunta cobra o que ainda não foi ensinado', () => {
  const faltam = new Set<string>()
  for (const c of CURSOS) {
    let ensinado = ''
    for (const l of c.unidades.flatMap((u) => u.licoes)) {
      ensinado += ' ' + semAcento(JSON.stringify(aulaDa(l.id)))
      const sabe = (t: string) => { const p = semAcento(t).match(/[a-z]{5,}/g) ?? []; return !p.length || p.some((x) => ensinado.includes(x.slice(0, 5))) }
      for (let s = 1; s <= 12; s++) for (const e of exerciciosDa(l.id, sorteDe(s * 7919), true)) {
        // Do verdadeiro ou falso, o que precisa ter sido dito é o assunto da frase.
        const cobra = e.tipo === 'escolha' ? [/^(Verdadeiro|Falso)$/.test(e.opcoes[e.certa]) ? e.pergunta : e.opcoes[e.certa]] : e.tipo === 'pares' ? e.pares.flat() : e.tipo === 'montar' ? e.certa : []
        for (const t of cobra) if (!sabe(t)) faltam.add(`${l.id}: ${e.pergunta} => ${t}`)
      }
    }
  }
  assert.deepEqual([...faltam], [])
})
test('todo erro é explicado: o que respondeu, por que não e onde reler', () => {
  let comTrecho = 0, total = 0
  for (const l of LICOES) for (let s = 1; s <= 25; s++) for (const e of exerciciosDa(l.id, sorteDe(s * 7919), false)) {
    const errada = e.tipo === 'escolha' ? (e.certa + 1) % e.opcoes.length : e.tipo === 'montar' ? [...e.certa].reverse() : e.tipo === 'braco' ? { corda: e.certos[0].corda, casa: e.certos[0].casa + 1 } : e.tipo === 'desenhar' ? e.forma.map((c) => c + 1) : e.tipo === 'teclas' ? e.certos.map((m) => m + 1) : e.tipo === 'caminho' ? [...e.certos].reverse() : e.tipo === 'pares' ? [[e.pares[0][0], e.pares[1][1], e.pares[0][1]]] : null
    if (errada === null || (Array.isArray(errada) && e.tipo === 'montar' && errada.join() === e.certa.join())) continue
    const x = explicar(e, errada, respostaCerta(e), l.id, aulaDa(l.id)), q = `${l.id}: ${e.pergunta} ${JSON.stringify(x)}`
    assert.ok(x.voce && (x.porque || e.tipo === 'pares') && !/undefined|NaN|null/.test(x.voce + x.porque), q)
    assert.ok((x.voce + x.porque).length < 420, q)
    total++; if (x.passo !== null) comTrecho++
  }
  assert.ok(comTrecho / total > 0.8, `${comTrecho}/${total}`)
})
test('explica com as palavras certas', () => {
  const e = { tipo: 'escolha', pergunta: 'E agora, várias notas juntas?', opcoes: ['Melodia', 'Harmonia'], certa: 1 } as const, a = aulaDa('sons.propriedades')
  const x = explicar({ ...e, opcoes: [...e.opcoes] }, 0, 'Harmonia', 'sons.propriedades', a)
  assert.equal(x.voce, 'Você respondeu "Melodia": são notas uma depois da outra. Não é o caso aqui.'); assert.match(x.porque, /Notas ao mesmo tempo/); assert.equal(a.passos[x.passo!].titulo, 'Melodia, harmonia e ritmo')
  const t = { tipo: 'teclas', pergunta: 'Monte Cm nas teclas.', modo: 'todas', certos: [60, 63, 67], oitava: true, de: 60, ate: 84, notas: ['C', 'E♭', 'G'] } as const
  assert.equal(explicar({ ...t, certos: [...t.certos], notas: [...t.notas] }, [60, 64, 67], '', 'triades.menores', null).voce, 'Sobrou Mi. Faltou Mi bemol.')
})
test('sem instrumento, toda aula continua completa', () => {
  for (const l of LICOES) for (let s = 1; s <= 30; s++) {
    const sem = exerciciosDa(l.id, sorteDe(s * 7919), false), com = exerciciosDa(l.id, sorteDe(s * 7919), true)
    if (cursoDa(l.id)!.pratica) assert.ok(sem.every((e) => e.tipo !== 'tocar' && e.tipo !== 'missao'), l.id)
    assert.ok(sem.length >= 5, `${l.id}: só ${sem.length}`); assert.ok(com.length >= 5, l.id)
    assert.ok(!sem.some((e) => /no seu teclado|no seu instrumento/i.test(e.pergunta)), l.id)
  }
})
test('figuras do teclado cabem no desenho', () => {
  for (const l of LICOES) for (const f of [...l.ideias.map((i) => i.figura), ...Array.from({ length: 20 }, (_, k) => l.exercicios(sorteDe(k * 977 + 3))).flat().map((e) => e.figura)]) if (f?.tipo === 'teclas') assert.ok(!M.ehPreta(f.de ?? 60) && !M.ehPreta(f.ate ?? 72) && f.marcas.every((m) => m.midi >= (f.de ?? 60) && m.midi <= (f.ate ?? 72)), `${l.id} ${JSON.stringify(f)}`)
})
test('teclado: inversões, qualquer oitava e melodia em ordem', () => {
  assert.deepEqual([0, 1, 2].map((q) => M.inversao('C', q)), [[60, 64, 67], [64, 67, 72], [67, 72, 76]])
  const e = { tipo: 'teclas', pergunta: '', de: 60, ate: 84 } as const
  assert.ok(corrigirTeclas({ ...e, modo: 'todas', certos: [60, 64, 67], oitava: true }, [67, 72, 64]))
  assert.ok(!corrigirTeclas({ ...e, modo: 'todas', certos: [64, 67, 72] }, [60, 64, 67]))
  assert.ok(!corrigirTeclas({ ...e, modo: 'todas', certos: [60, 64, 67], oitava: true }, [60, 64, 67, 71]))
  assert.ok(!corrigirTeclas({ ...e, modo: 'ordem', certos: [60, 62] }, [62, 60]))
})
test('canto: a oitava não conta, e a direção do ajuste está certa', () => {
  const f = (m: number) => 440 * 2 ** ((m - 69) / 12)
  for (const o of [-24, -12, 0, 12]) assert.ok(Math.abs(distanciaDaNota(f(60 + o), 60)) < 1e-9)
  assert.ok(distanciaDaNota(f(47.5), 60) < 0 && distanciaDaNota(f(48.7), 60) > 0)
})
test('os dois timbres soam na nota certa', () => {
  const nivel = (x: Float32Array, hz: number) => { let a = 0, b = 0; for (let i = 0; i < 16000; i++) { const w = (2 * Math.PI * hz * i) / 48000; a += x[i + 2400] * Math.cos(w); b += x[i + 2400] * Math.sin(w) } return Math.hypot(a, b) }
  for (const som of [corda, tecla]) for (const m of [48, 60, 72]) { const x = som(m, 48000), hz = 440 * 2 ** ((m - 69) / 12); assert.ok(x.every(Number.isFinite) && nivel(x, hz) > 3 * nivel(x, hz * 1.04) && nivel(x, hz) > 3 * nivel(x, hz * 0.96), `${som.name} ${m}`) }
})

// ---------- ritmo
test('ritmo: certo, com demora igual do aparelho, e errado', () => {
  const certo = instantes([0, 1, 1.5, 2.5, 3, 3.5], 4, 70, 2)
  assert.equal(certo.length, 12)
  assert.equal(conferirRitmo(certo, certo).acerto, 1)
  assert.equal(conferirRitmo(certo, certo.map((t) => t + 0.09)).acerto, 1)
  assert.ok(conferirRitmo(certo, certo.map((t, i) => t + (i % 2 ? 0.04 : -0.04))).certo)
  assert.ok(!conferirRitmo(certo, instantes([0, 1, 2, 3], 4, 70, 2)).certo)
  assert.ok(!conferirRitmo(certo, []).certo)
  assert.ok(!conferirRitmo(instantes([0, 1, 2, 3], 4, 70, 2), instantes([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], 4, 70, 2)).certo) // bater em tudo não vale
})

// ---------- escuta
/** Acorde com harmônicos, como uma corda de verdade, visto pelo espectro de 8192 pontos. */
function espectro(midis: number[], ruido = 0): Float32Array {
  const taxa = 48000, n = 8192, re = new Float64Array(n), im = new Float64Array(n)
  let z = 7
  for (let i = 0; i < n; i++) {
    let v = 0
    for (const m of midis) for (let h = 1; h <= 7; h++) v += Math.sin((2 * Math.PI * 440 * 2 ** ((m - 69) / 12) * h * (1 + 0.00008 * h * h) * i) / taxa + m * h) / h ** 1.3
    z = (z * 16807) % 2147483647
    re[i] = (v / midis.length + ruido * (z / 1073741824 - 1)) * (0.42 - 0.5 * Math.cos((2 * Math.PI * i) / n) + 0.08 * Math.cos((4 * Math.PI * i) / n))
  }
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]] } }
  for (let t = 2; t <= n; t <<= 1) for (let i = 0; i < n; i += t) for (let k = 0; k < t / 2; k++) {
    const a = (-2 * Math.PI * k) / t, x = i + k, y = x + t / 2, r = re[y] * Math.cos(a) - im[y] * Math.sin(a), s = re[y] * Math.sin(a) + im[y] * Math.cos(a)
    re[y] = re[x] - r; im[y] = im[x] - s; re[x] += r; im[x] += s
  }
  return Float32Array.from({ length: n / 2 }, (_, i) => 20 * Math.log10(Math.hypot(re[i], im[i]) / n + 1e-9))
}
test('reconhece cada acorde aberto e não aceita outro no lugar', () => {
  const abertos = ['C', 'D', 'E', 'G', 'A', 'Am', 'Dm', 'Em', 'F', 'Bm']
  for (const c of abertos) {
    const notas = notasNoSom(espectro(M.midisDaForma(M.FORMAS[c]), 0.02), 48000)
    for (const pedido of abertos) assert.equal(acordeSoa(notas, pedido), pedido === c, `soando ${c}, pedido ${pedido}`)
  }
  assert.equal(acordeSoa(notasNoSom(espectro([40]), 48000), 'Em'), false) // uma corda só não é acorde
  assert.equal(acordeSoa(new Array(12).fill(0), 'C'), false)
})

// ---------- progresso
const dia = (n: number) => new Date(2026, 11, n, 20)
test('abre uma lição de cada vez, e a unidade seguinte quando a anterior acaba', () => {
  let p = P.NOVO
  const estado = (u: number, l: number, d = 28) => P.estadoDa(p, TRILHA, u, l, dia(d))
  assert.deepEqual([estado(0, 0), estado(0, 1), estado(1, 0)], ['agora', 'fechada', 'fechada'])
  for (const l of TRILHA[0].licoes) p = P.terminar(p, l.id, 1, dia(28))
  assert.deepEqual([estado(0, 0), estado(1, 0), estado(1, 1), estado(2, 0)], ['feita', 'agora', 'fechada', 'fechada'])
  assert.equal(estado(0, 0, 30), 'revisar')
  assert.equal(P.resumo(p, dia(28)).hoje, 15 * TRILHA[0].licoes.length)
})
test('módulos: quatro, em ordem, e o começo de cada um sempre aberto', () => {
  assert.deepEqual([...new Set(TRILHA.map((u) => u.modulo))], [1, 2, 3, 4])
  assert.deepEqual(TRILHA.map((u) => u.modulo), TRILHA.map((u) => u.modulo).sort())
  TRILHA.forEach((u, i) => assert.equal(P.unidadeAberta(P.NOVO, TRILHA, i), i === 0 || u.modulo !== TRILHA[i - 1].modulo, u.id))
})
test('continuar segue de onde a pessoa está', () => {
  assert.equal(P.proxima(P.NOVO, TRILHA)?.id, 'sons.propriedades')
  let p = P.terminar(P.NOVO, 'acordes.maos', 1, dia(28))
  assert.equal(P.proxima(p, TRILHA)?.id, 'acordes.em')
  p = P.passarNaProva(P.NOVO, TRILHA.find((u) => u.id === 'intervalos')!, 0.9, dia(28))
  assert.equal(P.proxima(p, TRILHA)?.id, 'escalas.formula')
  p = TRILHA.at(-1)!.licoes.reduce((x, l) => P.terminar(x, l.id, 1, dia(28)), P.NOVO)
  assert.equal(P.proxima(p, TRILHA)?.id, 'sons.propriedades') // acabou o fim: volta ao que ficou para trás
})
test('a revisão se espaça com os acertos e volta com os erros', () => {
  let p = P.terminar(P.NOVO, 'a', 1, dia(1))
  assert.deepEqual([P.paraRevisar(p, dia(1)), P.paraRevisar(p, dia(2))], [[], ['a']])
  p = P.terminar(p, 'a', 1, dia(1)) // no mesmo dia não conta
  assert.equal(p.licoes.a.nivel, 0)
  p = P.terminar(p, 'a', 1, dia(2)); p = P.terminar(p, 'a', 1, dia(4))
  assert.deepEqual([P.paraRevisar(p, dia(7)), P.paraRevisar(p, dia(8))], [[], ['a']])
  p = P.terminar(p, 'a', 0.3, dia(8))
  assert.equal(p.licoes.a.nivel, 1)
})
test('dias seguidos atravessam o ano e esperam o dia acabar', () => {
  let p = P.NOVO
  for (const d of [new Date(2026, 11, 30, 9), new Date(2026, 11, 31, 23), new Date(2027, 0, 1, 0, 10)]) p = P.somarPontos(p, 10, d)
  assert.equal(P.resumo(p, new Date(2027, 0, 2, 8)).seguidos, 3)
  assert.equal(P.resumo(p, new Date(2027, 0, 3, 8)).seguidos, 0)
  assert.deepEqual(P.resumo(p, new Date(2027, 0, 1, 22)).semana, [0, 0, 0, 0, 10, 10, 10])
})
test('juntar dois computadores guarda o maior avanço', () => {
  const a = P.terminar(P.terminar(P.NOVO, 'x', 0.8, dia(1)), 'x', 1, dia(3)), b = { ...P.terminar(P.NOVO, 'y', 1, dia(3)), abertas: ['campo'] }
  const m = P.mesclarProgressos(a, b)
  assert.deepEqual([Object.keys(m.licoes).sort(), m.abertas, m.licoes.x.melhor], [['x', 'y'], ['campo'], 1])
  assert.deepEqual(P.mesclarProgressos(m, b), m)
})
test('cópia do progresso: vai, volta e recusa o que é estranho', () => {
  const p = P.terminar(P.NOVO, 'sons.cordas', 0.8, dia(28))
  assert.deepEqual(P.conferir(JSON.stringify({ cordasolta: 1, estudo: p })), p)
  for (const ruim of ['', '[]', 'null', '{"cordasolta":1}', '{"estudo":{}}']) assert.equal(P.conferir(ruim), null, ruim)
  assert.deepEqual(P.conferir('{"cordasolta":1,"estudo":{"licoes":{"a":{"vezes":"x"},"<b>":{"vezes":1,"melhor":1,"nivel":0,"ultima":"2026-01-01"}},"dias":{"2026-01-01":-5},"meta":7}}'), P.NOVO)
})
