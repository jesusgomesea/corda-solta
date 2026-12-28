// A aula que vem antes dos exercícios. Regra: nenhuma pergunta cobra o que a aula não explicou.
import type { Figura, Som } from './exercicios'
import * as M from './musica'

export interface Passo { titulo: string; texto: string; figura?: Figura; som?: Som }
export interface Aula { /** Para que serve, em uma frase de conversa. */ para: string; passos: Passo[]; /** Um caso resolvido, passo a passo. */ exemplo?: string }
type P = [titulo: string, texto: string, figura?: Figura, som?: Som]
export const aula = (para: string, passos: P[], exemplo?: string): Aula => ({ para, exemplo, passos: passos.map(([titulo, texto, figura, som]) => ({ titulo, texto, figura, som })) })

// ---------- figuras curtas
/** "6-3 5-2" são corda e casa; o nome da nota sai sozinho. */
export const noBraco = (lugares: string, ate = 5, textos?: string[]): Figura => ({ tipo: 'braco', ate, marcas: lugares.split(' ').map((l, i) => { const [corda, casa] = l.split('-').map(Number); return { corda, casa, texto: textos?.[i] ?? M.nomeEm(corda, casa) } }) })
export const forma = (cifra: string): Figura => ({ tipo: 'acorde', nome: cifra, forma: M.FORMAS[cifra] })
export const nasTeclas = (midis: number[], textos?: (string | number)[], de = 60, ate = 72): Figura => ({ tipo: 'teclas', de, ate, marcas: midis.map((midi, i) => ({ midi, texto: String(textos?.[i] ?? M.nomeDoMidi(midi)) })) })
export const linha = (itens: string, graus?: string): Figura => ({ tipo: 'cifras', itens: itens.split(' ').map((cifra, i) => ({ cifra, grau: graus?.split(' ')[i] })) })
export const bate = (toques: string, contagem = '1 e 2 e 3 e 4 e'): Figura => ({ tipo: 'batida', toques, contagem: contagem.split(' ') })
export const notas = (l: number[], passo = 0.45): Som => ({ grupos: l.map((x) => [x]), passo })
export const blocos = (cifras: string, passo = 1, base = 48): Som => ({ grupos: cifras.split(' ').map((c) => M.alturas(c, base)), passo })
