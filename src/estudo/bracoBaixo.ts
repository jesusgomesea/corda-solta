// Peças das lições de baixo: tudo sai da afinação escolhida na hora. Puro.
import { nomeDaCorda, soltas } from './ajusteBaixo'
import type { Caminho, Figura, Som } from './exercicios'
import * as M from './musica'

export type Passo = readonly [semitons: number, /** Quantas cordas para cima. */ cordas: number]
export const TONICA_QUINTA: Passo[] = [[0, 0], [7, 1]], OITAVA: Passo[] = [[0, 0], [12, 2]], BLOCO: Passo[] = [[0, 0], [7, 1], [12, 2]]
export const MAIOR: Passo[] = [[0, 0], [2, 0], [4, 1], [5, 1], [7, 1], [9, 2], [11, 2], [12, 2]], MENOR: Passo[] = [[0, 0], [2, 0], [3, 0], [5, 1], [7, 1], [8, 1], [10, 2], [12, 2]]
export const PENTA: Passo[] = [[0, 0], [3, 0], [5, 1], [7, 1], [10, 2], [12, 2]], ARPEJO_MAIOR: Passo[] = [[0, 0], [4, 1], [7, 1], [12, 2]], ARPEJO_MENOR: Passo[] = [[0, 0], [3, 0], [7, 1], [12, 2]]

/** A corda que faz o papel do Mi no baixo de 4: dela saem os desenhos, com três cordas para cima. */
export const grave = () => (soltas().length === 6 ? 5 : 4)
export const nota = (l: M.Lugar) => M.nomeEm(l.corda, l.casa, false, soltas())
export const onde = (l: M.Lugar) => `${l.corda}ª corda, ${l.casa ? `casa ${l.casa}` : 'solta'}`
export const alturaDe = (l: M.Lugar) => M.midiEm(l.corda, l.casa, soltas())
/** Põe o desenho no braço, com a tônica na primeira casa, a partir de `casa`, em que tudo cabe. */
export function por(passos: readonly Passo[], casa = 3, corda = grave()): M.Lugar[] {
  const s = soltas()
  for (let c = casa; ; c++) {
    const l = passos.map(([x, k]) => ({ corda: corda - k, casa: s[corda - 1] + c + x - s[corda - k - 1] }))
    if (l.every((x) => x.casa >= 0)) return l
  }
}
/** Lugares agrupados por corda: "4ª corda, casas 3 e 5; 3ª corda, casas 2, 3 e 5". */
export function roteiro(l: M.Lugar[]): string {
  const grupos: { corda: number; casas: number[] }[] = []
  for (const x of l) { if (grupos.at(-1)?.corda !== x.corda) grupos.push({ corda: x.corda, casas: [] }); grupos.at(-1)!.casas.push(x.casa) }
  const diz = (c: number[]) => (c.length === 1 ? (c[0] ? `casa ${c[0]}` : 'solta') : `casas ${c.slice(0, -1).join(', ')} e ${c.at(-1)}`)
  return grupos.map((g) => `${g.corda}ª corda, ${diz(g.casas)}`).join('; ')
}
const janela = (l: M.Lugar[]) => { const c = l.map((x) => x.casa), min = Math.min(...c); return { de: min > 2 ? min - 1 : 0, ate: Math.max(...c) + 1 } }
export const figura = (l: M.Lugar[], textos?: string[]): Figura => ({ tipo: 'braco', soltas: soltas(), ...janela(l), marcas: l.map((x, i) => ({ ...x, texto: textos?.[i] ?? nota(x), forte: nota(x) === nota(l[0]) })) })
export const som = (l: (M.Lugar | null)[], passo = 0.45): Som => ({ grupos: l.map((x) => (x ? [alturaDe(x)] : [])), passo })
/** Desenho para ver e ouvir: as notas acendem na ordem. */
export const passeio = (l: M.Lugar[], textos?: string[], passo = 0.5): [Figura, Som] => [{ ...figura(l, textos), caminho: l } as Figura, som(l, passo)]
/** Levada em tablatura. `ordem` são posições do desenho; null é silêncio. */
export function levada(l: M.Lugar[], ordem: (number | null)[], passo = 0.28): [Figura, Som] { const p = ordem.map((i) => (i === null ? null : l[i])); return [{ tipo: 'tab', passos: p, soltas: soltas() }, som(p, passo)] }
export const percorra = (pergunta: string, l: M.Lugar[], mostra: boolean, porque = `O caminho é: ${roteiro(l)}.`): Caminho => ({ tipo: 'caminho', pergunta, certos: l, mostra, porque, soltas: soltas(), ...janela(l), som: som(l, 0.35) })
/** "Sol, Ré, Lá, Mi e Si". */
export const emOrdem = (s = soltas()) => { const n = s.map(nomeDaCorda); return `${n.slice(0, -1).join(', ')} e ${n.at(-1)}` }
