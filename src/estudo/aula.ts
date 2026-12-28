// A aula que vem antes dos exercícios. Regra: nenhuma pergunta cobra o que a aula não explicou.
import type { Figura, Som } from './exercicios'
import * as M from './musica'

export interface Passo { titulo: string; texto: string; figura?: Figura; som?: Som; /** Algo para mexer, no meio da aula. */ testar?: 'compasso' }
export interface Aula { /** Para que serve, em uma frase de conversa. */ para: string; passos: Passo[]; /** Um caso resolvido, passo a passo. */ exemplo?: string }
type P = [titulo: string, texto: string, figura?: Figura, som?: Som, testar?: 'compasso']
export const aula = (para: string, passos: P[], exemplo?: string): Aula => ({ para, exemplo, passos: passos.map(([titulo, texto, figura, som, testar]) => ({ titulo, texto, figura, som, testar })) })

// ---------- figuras curtas
/** "6-3 5-2" são corda e casa; o nome da nota sai sozinho. */
export const noBraco = (lugares: string, ate = 5, textos?: string[]): Figura => ({ tipo: 'braco', ate, marcas: lugares.split(' ').map((l, i) => { const [corda, casa] = l.split('-').map(Number); return { corda, casa, texto: textos?.[i] ?? M.nomeEm(corda, casa) } }) })
export const forma = (cifra: string): Figura => ({ tipo: 'acorde', nome: cifra, forma: M.FORMAS[cifra] })
export const nasTeclas = (midis: number[], textos?: (string | number)[], de = 60, ate = 72): Figura => ({ tipo: 'teclas', de, ate, marcas: midis.map((midi, i) => ({ midi, texto: String(textos?.[i] ?? M.nomeDoMidi(midi)) })) })
export const linha = (itens: string, graus?: string): Figura => ({ tipo: 'cifras', itens: itens.split(' ').map((cifra, i) => ({ cifra, grau: graus?.split(' ')[i] })) })
export const bate = (toques: string, contagem = '1 e 2 e 3 e 4 e'): Figura => ({ tipo: 'batida', toques, contagem: contagem.split(' ') })
export const notas = (l: number[], passo = 0.45): Som => ({ grupos: l.map((x) => [x]), passo })
export const blocos = (cifras: string, passo = 1, base = 48): Som => ({ grupos: cifras.split(' ').map((c) => M.alturas(c, base)), passo })
const ler = (t: string): (M.Lugar | null)[] => t.split(' ').map((l) => { if (l === '.') return null; const [corda, casa] = l.split('-').map(Number); return { corda, casa } })
const somDe = (l: (M.Lugar | null)[], passo: number): Som => ({ grupos: l.map((x) => (x ? [M.midiEm(x.corda, x.casa)] : [])), passo })
/** Escala para ver e ouvir: as notas acendem na ordem. `textos` são os dedos; sem eles, o nome das notas. */
export function passeio(lugares: string, textos?: string, passo = 0.55): [Figura, Som] {
  const l = ler(lugares) as M.Lugar[], t = textos?.split(' '), casas = l.map((x) => x.casa), min = Math.min(...casas)
  const marcas = l.flatMap((x, i) => (l.findIndex((y) => y.corda === x.corda && y.casa === x.casa) === i ? [{ ...x, texto: t?.[i] ?? M.nomeEm(x.corda, x.casa), forte: M.nomeEm(x.corda, x.casa) === M.nomeEm(l[0].corda, l[0].casa) }] : []))
  return [{ tipo: 'braco', marcas, caminho: l, de: min > 2 ? min - 1 : 0, ate: Math.max(...casas) + 1 }, somDe(l, passo)]
}
/** Riff em tablatura; "." é silêncio. */
export const riff = (lugares: string, passo = 0.3): [Figura, Som] => { const l = ler(lugares); return [{ tipo: 'tab', passos: l }, somDe(l, passo)] }
