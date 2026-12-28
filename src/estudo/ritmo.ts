// Confere toques no tempo. Conta pura, em segundos.
export interface NotaRitmo { /** De 0 a 1. */ acerto: number; /** Positivo: atrasado. */ tendencia: number; faltaram: number; sobraram: number; certo: boolean }
const PERTO = 0.13

/** Cada toque esperado fica com o batido mais próximo. Uma demora igual em todos é do aparelho, e é descontada. */
export function conferirRitmo(esperados: number[], batidos: number[]): NotaRitmo {
  const casar = (desconto: number, folga: number) => {
    const livres = batidos.map((b) => b - desconto)
    const usados = new Set<number>()
    const desvios: number[] = []
    for (const e of esperados) {
      let melhor = -1
      livres.forEach((b, i) => { if (!usados.has(i) && Math.abs(b - e) <= folga && (melhor < 0 || Math.abs(b - e) < Math.abs(livres[melhor] - e))) melhor = i })
      if (melhor >= 0) { usados.add(melhor); desvios.push(livres[melhor] - e) }
    }
    return { desvios, sobraram: batidos.length - usados.size }
  }
  const meio = (l: number[]) => (l.length ? [...l].sort((a, b) => a - b)[l.length >> 1] : 0)
  const geral = Math.max(-0.12, Math.min(0.12, meio(casar(0, 0.22).desvios)))
  const { desvios, sobraram } = casar(geral, PERTO)
  const faltaram = esperados.length - desvios.length
  const acerto = Math.max(0, (desvios.length - sobraram * 0.5) / Math.max(1, esperados.length))
  return { acerto, tendencia: meio(desvios), faltaram, sobraram, certo: acerto >= 0.75 }
}
/** Instantes de cada toque, repetindo o padrão. */
export const instantes = (toques: number[], tempos: number, bpm: number, voltas: number) =>
  Array.from({ length: voltas }, (_, v) => toques.map((t) => ((v * tempos + t) * 60) / bpm)).flat()
