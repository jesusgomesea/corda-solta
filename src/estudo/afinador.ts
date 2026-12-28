// Acha a nota que está soando. Puro: recebe amostras e devolve a frequência.
const NOMES = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si']

export const CORDAS = [
  { nome: 'Mi', numero: 6, midi: 40 }, { nome: 'Lá', numero: 5, midi: 45 }, { nome: 'Ré', numero: 4, midi: 50 },
  { nome: 'Sol', numero: 3, midi: 55 }, { nome: 'Si', numero: 2, midi: 59 }, { nome: 'Mi', numero: 1, midi: 64 }
]

/** As cordas de outro instrumento, da 1ª à mais grossa, na ordem em que o afinador mostra. */
export const cordasDe = (soltas: number[]) => soltas.map((midi, i) => ({ nome: NOMES[((midi % 12) + 12) % 12], numero: i + 1, midi })).reverse()

export interface Nota { nome: string; midi: number; /** Centésimos de semitom: negativo é grave demais. */ cents: number }
export function notaDe(frequencia: number, la = 440): Nota {
  const m = 69 + 12 * Math.log2(frequencia / la)
  const midi = Math.round(m)
  return { nome: NOMES[((midi % 12) + 12) % 12], midi, cents: (m - midi) * 100 }
}
/** Corda solta mais próxima, até três semitons de distância. */
export function cordaDe(n: Nota, cordas = CORDAS) {
  const altura = n.midi + n.cents / 100
  const c = cordas.reduce((a, b) => (Math.abs(b.midi - altura) < Math.abs(a.midi - altura) ? b : a))
  return Math.abs(c.midi - altura) <= 3 ? { ...c, cents: (altura - c.midi) * 100 } : null
}

/** Compara o som com ele mesmo deslocado (NSDF). Devolve null se não há uma nota clara. */
export function acharFrequencia(x: ArrayLike<number>, taxa: number): number | null {
  let energia = 0
  for (let i = 0; i < x.length; i++) energia += x[i] * x[i]
  if (Math.sqrt(energia / x.length) < 0.001) return null
  const menor = Math.floor(taxa / 1300), maior = Math.min(Math.floor(taxa / 24), x.length >> 1)
  const n = x.length - maior
  const r = new Float64Array(maior + 1)
  let a = 0, b = 0
  for (let i = 0; i < n; i++) a += x[i] * x[i]
  b = a
  for (let k = 0; k <= maior; k++) {
    let s = 0
    for (let i = 0; i < n; i++) s += x[i] * x[i + k]
    r[k] = (2 * s) / (a + b || 1)
    b += x[n + k] !== undefined ? x[n + k] * x[n + k] - x[k] * x[k] : 0
  }
  let k = 1
  while (k < maior && r[k] > 0) k++ // passa do pico do zero
  let melhor = 0
  for (let i = Math.max(k, menor); i < maior; i++) if (r[i] > melhor) melhor = r[i]
  if (melhor < 0.8) return null
  for (let i = Math.max(k, menor, 1); i < maior; i++) {
    if (r[i] < melhor * 0.93 || r[i] < r[i - 1] || r[i] < r[i + 1]) continue
    const d = (r[i - 1] - r[i + 1]) / (2 * (r[i - 1] - 2 * r[i] + r[i + 1]) || 1)
    return taxa / (i + d)
  }
  return null
}
