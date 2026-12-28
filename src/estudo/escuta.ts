// Reconhece se um acorde pedido está soando. Puro: recebe o espectro e compara com os 24 acordes maiores e menores e com o pedido.
import { ACORDES, classeDe, lerCifra, mod12, semitonsDoGrau } from './musica'

/** Quanto de cada uma das 12 notas há no som. `db` vai de 0 Hz à metade da taxa. */
export function notasNoSom(db: ArrayLike<number>, taxa: number): number[] {
  const porCasa = taxa / 2 / db.length
  const notas = new Array<number>(12).fill(0)
  const de = Math.max(1, Math.ceil(75 / porCasa)), ate = Math.min(db.length - 2, Math.floor(1100 / porCasa))
  for (let i = de; i <= ate; i++) {
    if (db[i] < -75 || db[i] < db[i - 1] || db[i] <= db[i + 1]) continue // só o topo de cada pico
    const d = (db[i - 1] - db[i + 1]) / (2 * (db[i - 1] - 2 * db[i] + db[i + 1]) || 1)
    const f = (i + d) * porCasa
    const m = 69 + 12 * Math.log2(f / 440)
    // Pico no meio do caminho entre duas notas é ruído ou corda desafinada demais.
    const longe = Math.abs(m - Math.round(m))
    if (longe > 0.4) continue
    // Os harmônicos altos enganam: valem menos.
    notas[mod12(Math.round(m))] += 10 ** (db[i] / 40) * Math.min(1, 330 / f) * (1 - longe)
  }
  const maior = Math.max(...notas)
  return maior > 0 ? notas.map((n) => n / maior) : notas
}
const modelo = (cifra: string) => { const { tonica, tipo } = lerCifra(cifra); return ACORDES[tipo].graus.map((g) => mod12(classeDe(tonica) + semitonsDoGrau(g))) }
function semelhanca(notas: number[], classes: number[]): number {
  const dentro = classes.reduce((s, c) => s + notas[c], 0) / Math.sqrt(classes.length)
  const tudo = Math.sqrt(notas.reduce((s, n) => s + n * n, 0))
  return tudo ? dentro / tudo : 0
}
const TODOS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'].flatMap((n) => [n, `${n}m`])
export function acordeSoa(notas: number[], pedido: string): boolean {
  const alvo = modelo(pedido), valor = semelhanca(notas, alvo)
  if (valor < 0.72 || alvo.some((c) => notas[c] < 0.08)) return false
  const chave = [...alvo].sort().join()
  return TODOS.every((c) => { const m = modelo(c); return [...m].sort().join() === chave || semelhanca(notas, m) <= valor + 0.02 })
}
