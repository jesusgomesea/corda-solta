// Como percorrer uma escala no braço: que casa, em que ordem e com que dedo. E riffs feitos dela. Puro.
import * as M from './musica'

export interface Percurso { id: string; nome: string; /** Do grave ao agudo. */ caminho: M.Lugar[]; dedos: number[]; dica: string }
const chaveDe = (l: M.Lugar) => `${l.corda}-${l.casa}`
export { chaveDe }
/** Alturas da escala, a partir de uma nota, até o limite. */
function alturas(tonica: string, escala: M.NomeEscala, de: number, ate: number): number[] {
  const classes = new Set(M.escala(tonica, escala).map(M.classeDe)), l: number[] = []
  for (let m = de; m <= ate; m++) if (classes.has(M.mod12(m))) l.push(m)
  return l
}
/** Um dedo por casa, a partir da casa em que o indicador fica. */
function dedosPara(caminho: M.Lugar[], tonicaNa: number): number[] {
  // No desenho maior, a mão fica uma casa atrás da tônica; no menor, o indicador fica nela.
  const atras = caminho.filter((l) => l.casa === tonicaNa - 1).length >= 2, base = atras ? tonicaNa - 1 : tonicaNa
  return caminho.map((l) => (l.casa === 0 ? 0 : Math.min(4, Math.max(1, l.casa - (base || 1) + 1))))
}
/** Se a mão anda, cada corda recomeça a conta dos dedos. */
const porCorda = (l: M.Lugar[]) => l.map((x) => (x.casa ? Math.min(4, x.casa - Math.min(...l.filter((y) => y.corda === x.corda && y.casa).map((y) => y.casa)) + 1) : 0))
/** Sobe a escala sem sair da região: troca de corda quando a próxima nota ficaria longe da mão. */
function naPosicao(tonica: string, escala: M.NomeEscala, corda: number, S: number[]): { caminho: M.Lugar[]; casa: number; /** A mão saiu do lugar no caminho. */ andou: boolean } {
  const casa = M.mod12(M.classeDe(tonica) - S[corda - 1])
  const caminho: M.Lugar[] = []
  let atual = corda, mao = casa
  for (const m of alturas(tonica, escala, M.midiEm(corda, casa, S), M.midiEm(1, casa + 3, S))) {
    const cabe = (c: number) => { const x = m - S[c - 1]; return x >= Math.max(0, mao - 1) && x <= mao + 3 }
    // Na mesma corda, se couber; senão, na de baixo. Sem nenhuma, estica na mesma.
    const c = cabe(atual) ? atual : atual > 1 && m - S[atual - 2] >= 0 ? atual - 1 : atual
    // Com a corda grossa solta, a vizinha está longe: a mão recua junto.
    if (c !== atual && m - S[c - 1] < mao - 2) mao = m - S[c - 1] + 1
    // A nota ainda não existe na corda vizinha: só resta esticar nesta.
    else if (c === atual && atual > 1 && m < S[atual - 2]) mao = Math.max(mao, m - S[c - 1] - 4)
    if (m - S[c - 1] > mao + 4) break
    caminho.push({ corda: c, casa: m - S[c - 1] }); atual = c
  }
  return { caminho, casa, andou: mao !== casa }
}
/** Os cinco desenhos da pentatônica: duas notas em cada corda. */
export function caixa(tonica: string, escala: 'pentaMenor' | 'pentaMaior', qual: number, S = M.SOLTAS): M.Lugar[] {
  const n = S.length
  const f = M.mod12(M.classeDe(tonica) - S[n - 1]), notas = alturas(tonica, escala, M.midiEm(n, f, S), 100)
  // O desenho seguinte pode cair antes do capo: aí ele aparece uma oitava abaixo.
  const inicio = notas[qual], desce = inicio - S[n - 1] > 12 ? 12 : 0
  return notas.slice(qual, qual + 2 * n).map((m, i) => { const corda = n - Math.floor(i / 2); return { corda, casa: m - desce - S[corda - 1] } })
}
export const ehPenta = (e: M.NomeEscala): e is 'pentaMenor' | 'pentaMaior' => e === 'pentaMenor' || e === 'pentaMaior'

export function percursosDe(tonica: string, escala: M.NomeEscala, S = M.SOLTAS): Percurso[] {
  const nomes = `${M.porExtenso(tonica)}`, saida: Percurso[] = []
  for (const corda of [S.length, S.length - 1]) {
    const { caminho, casa, andou } = naPosicao(tonica, escala, corda, S)
    const casas = caminho.map((l) => l.casa)
    if (caminho.length < 5 || Math.max(...casas) - Math.min(...casas) > 6) continue // em afinação livre pode não haver posição que sirva
    saida.push({ id: `t${corda}`, nome: `Tônica na ${corda}ª corda`, caminho, dedos: andou ? porCorda(caminho) : dedosPara(caminho, casa), dica: `Ache o ${nomes} na ${corda}ª corda${casa ? `, casa ${casa}` : ' solta'}: é a tônica, o começo e o fim. Suba uma corda por vez, sem tirar a mão da região. Depois volte pelo mesmo caminho.` })
  }
  if (ehPenta(escala)) for (let q = 1; q < 5; q++) {
    const caminho = caixa(tonica, escala, q, S), casas = caminho.map((l) => l.casa), base = Math.min(...casas)
    // Com a corda grossa solta, um desenho pode ficar largo demais para a mão.
    if (base >= 0 && Math.max(...casas) - base <= 5) saida.push({ id: `c${q + 1}`, nome: `Desenho ${q + 1}`, caminho, dedos: caminho.map((l) => (l.casa ? Math.min(4, Math.max(1, l.casa - (base || 1) + 1)) : 0)), dica: 'São as mesmas cinco notas em outra região do braço. O fim de um desenho é o começo do seguinte: é assim que se anda pelo braço todo.' })
  }
  // Em uma corda só, vê-se a receita da escala: as distâncias aparecem em casas.
  const corda = S.map((_, i) => S.length - i).reduce((a, b) => (M.mod12(M.classeDe(tonica) - S[b - 1]) < M.mod12(M.classeDe(tonica) - S[a - 1]) ? b : a))
  const c0 = M.mod12(M.classeDe(tonica) - S[corda - 1]), uma = alturas(tonica, escala, M.midiEm(corda, c0, S), M.midiEm(corda, c0 + 12, S)).map((m) => ({ corda, casa: m - S[corda - 1] }))
  saida.push({ id: 'uma', nome: 'Em uma corda só', caminho: uma, dedos: uma.map(() => 1), dica: `Bom para enxergar a receita. As distâncias, em casas, são ${uma.slice(1).map((l, i) => l.casa - uma[i].casa).join(', ')}. Deslize um dedo só.` })
  return saida
}

// ---------- riffs
/** Um riff é uma lista de posições no desenho 1 da pentatônica; null é silêncio. */
export interface Riff { nome: string; ideia: string; passos: (M.Lugar | null)[] }
const MODELOS: { nome: string; ideia: string; notas: (number | null)[]; blues?: number }[] = [
  { nome: 'Pulso na tônica', ideia: 'A tônica volta o tempo todo, e as outras notas só dão a resposta. É o jeito mais simples de um riff soar firme.', notas: [0, 0, null, 1, 0, null, 2, null] },
  { nome: 'Sobe e responde', ideia: 'Quatro notas sobem, e a frase volta para casa. O silêncio no meio é o que faz a cabeça balançar.', notas: [0, 1, 2, 3, null, 2, 1, 0] },
  { nome: 'Oitava', ideia: 'Pula da tônica grave para a tônica aguda. O salto chama a atenção; a descida resolve.', notas: [0, null, 5, null, 3, 2, 1, 0] },
  { nome: 'Com a blue note', ideia: 'Uma nota a mais, entre a 4 e a 5, só de passagem. É o tempero do blues e do rock.', notas: [0, 1, 2, -1, 3, null, 1, 0] }
]
/** Riffs originais, no tom pedido, a partir da pentatônica menor com a tônica na corda mais grossa. */
export function riffsEm(tonica: string, S = M.SOLTAS): Riff[] {
  let c = caixa(tonica, 'pentaMenor', 0, S).slice(0, 6)
  if (c.some((l) => l.casa < 0)) c = c.map((l) => ({ ...l, casa: l.casa + 12 }))
  return MODELOS.map((r) => ({ nome: r.nome, ideia: r.ideia, passos: r.notas.map((n) => (n === null ? null : n === -1 ? { corda: c[2].corda, casa: c[2].casa + 1 } : c[n])) }))
}
export const midisDe = (l: (M.Lugar | null)[], S = M.SOLTAS) => l.map((x) => (x ? [M.midiEm(x.corda, x.casa, S)] : []))
