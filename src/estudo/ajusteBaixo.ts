// O baixo da pessoa: 4, 5 ou 6 cordas, e a afinação. As lições leem daqui na hora. Puro.
import * as M from './musica'

export type NumeroDeCordas = 4 | 5 | 6
export type Afinacao = 'padrao' | 'meio' | 'um' | 'solta' | 'grave' | 'livre'
export interface AjusteBaixo { cordas: NumeroDeCordas; afinacao: Afinacao; /** Só na livre: semitons a mais ou a menos em cada corda, da 1ª à mais grossa. */ livre?: number[] }
/** Da 1ª, a mais fina, à mais grossa. */
const PADRAO: Record<NumeroDeCordas, number[]> = { 4: [43, 38, 33, 28], 5: [43, 38, 33, 28, 23], 6: [48, 43, 38, 33, 28, 23] }
export const AFINACOES: { id: Afinacao; nome: string; so?: NumeroDeCordas }[] = [
  { id: 'padrao', nome: 'Padrão' }, { id: 'meio', nome: 'Meio tom abaixo' }, { id: 'um', nome: '1 tom abaixo' },
  { id: 'solta', nome: 'Só a mais grossa, 1 tom abaixo' }, { id: 'grave', nome: 'Grave: Ré, Lá, Mi, Si', so: 4 }, { id: 'livre', nome: 'Do meu jeito' }
]
/** Mais grave que isto, a corda fica frouxa e o afinador não ouve. */
export const MENOR = 21

export function soltasDe(a: AjusteBaixo): number[] {
  const p = PADRAO[a.cordas]
  if (a.afinacao === 'livre') return p.map((m, i) => m + (a.livre?.[i] ?? 0))
  if (a.afinacao === 'solta') return p.map((m, i) => (i === p.length - 1 ? m - 2 : m))
  const d = { padrao: 0, meio: -1, um: -2, grave: -5 }[a.afinacao]
  return p.map((m) => m + d)
}
/** Cada corda tem de ser mais grave que a de cima, e nenhuma pode passar do que a corda aguenta. */
export const serve = (s: number[]) => s.every((m, i) => m >= MENOR && (i === 0 || (s[i - 1] - m >= 1 && s[i - 1] - m <= 10)))
/** Muda uma corda em um semitom. Null se não der. */
export function mudarCorda(a: AjusteBaixo, i: number, d: number): AjusteBaixo | null {
  const s = soltasDe(a), p = PADRAO[a.cordas], livre = s.map((m, k) => m - p[k] + (k === i ? d : 0))
  if (Math.abs(livre[i]) > 7) return null
  const novo: AjusteBaixo = { cordas: a.cordas, afinacao: 'livre', livre }
  return serve(soltasDe(novo)) ? novo : null
}
/** Aceita o que estiver guardado, mesmo de outra versão ou estragado. */
export function lerAjuste(x: unknown, padrao: AjusteBaixo): AjusteBaixo {
  const a = x as Partial<AjusteBaixo> | null
  if (!a || ![4, 5, 6].includes(a.cordas!) || !AFINACOES.some((f) => f.id === a.afinacao && (!f.so || f.so === a.cordas))) return padrao
  if (a.afinacao === 'livre' && !(Array.isArray(a.livre) && a.livre.length === a.cordas && a.livre.every(Number.isInteger) && serve(soltasDe(a as AjusteBaixo)))) return { cordas: a.cordas!, afinacao: 'padrao' }
  return a as AjusteBaixo
}
let atual: AjusteBaixo = { cordas: 4, afinacao: 'padrao' }
export const ajuste = () => atual
export const usar = (a: AjusteBaixo) => { atual = a }
export const soltas = () => soltasDe(atual)
/** "Sol", "Mi bemol". As cordas baixadas se leem com bemol. */
export const nomeDaCorda = (midi: number) => M.porExtenso(M.nomeDoMidi(midi, true))
export const resumo = (a = atual) => `Baixo de ${a.cordas} cordas: ${soltasDe(a).map(nomeDaCorda).join(', ')}`
