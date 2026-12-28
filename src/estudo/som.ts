// Som de corda para os exercícios: sintetizado, sem nenhum arquivo.
import type { Som } from './exercicios'

/** Corda dedilhada (Karplus-Strong). Puro: dá para medir a afinação. */
export function corda(midi: number, taxa: number, segundos = 2.4): Float32Array<ArrayBuffer> {
  const n = Math.round(taxa * segundos), x = new Float32Array(n)
  const periodo = taxa / (440 * 2 ** ((midi - 69) / 12)) - 0.5 // o filtro da volta atrasa meia amostra
  const inteiro = Math.floor(periodo), resto = periodo - inteiro
  let s = Math.round(midi * 7919) + 1, antes = 0
  for (let i = 0; i <= inteiro; i++) { s = (s * 16807) % 2147483647; const r = s / 1073741824 - 1; antes = x[i] = antes * 0.45 + r * 0.55 } // ataque menos áspero
  // Corda grave soa mais tempo.
  const perda = 0.5 ** (periodo / taxa / (midi < 52 ? 0.9 : 0.55))
  for (let i = inteiro + 2; i < n; i++) {
    const ler = (k: number) => x[i - k] * (1 - resto) + (i - k - 1 >= 0 ? x[i - k - 1] : 0) * resto
    x[i] = (perda * (ler(inteiro) + (i - inteiro - 1 >= 1 ? ler(inteiro + 1) : 0))) / 2
  }
  let pico = 0, media = 0
  for (const v of x) media += v / n
  for (let i = 0; i < n; i++) { x[i] -= media; pico = Math.max(pico, Math.abs(x[i])) }
  const solta = Math.round(taxa * 0.08)
  for (let i = 0; i < n; i++) x[i] = (x[i] / (pico || 1)) * Math.min(1, (n - i) / solta)
  return x
}

export class Sons {
  private prontas = new Map<string, AudioBuffer>()
  private fontes = new Set<AudioScheduledSourceNode>()
  private saida: GainNode
  /** Muda a cada parada: um pedido que ainda esperava o som ligar desiste. */
  private pedido = 0
  constructor(readonly ctx: AudioContext) { this.saida = ctx.createGain(); this.saida.gain.value = 0.5; this.saida.connect(ctx.destination) }

  private tocarNota(midi: number, quando: number, volume: number, dura: number) {
    const chave = midi.toFixed(2)
    let b = this.prontas.get(chave)
    if (!b) { const x = corda(midi, this.ctx.sampleRate); b = this.ctx.createBuffer(1, x.length, this.ctx.sampleRate); b.copyToChannel(x, 0); this.prontas.set(chave, b) }
    const f = this.ctx.createBufferSource(), g = this.ctx.createGain()
    f.buffer = b
    g.gain.setValueAtTime(volume, quando)
    g.gain.setValueAtTime(volume, quando + Math.max(0.05, dura - 0.06))
    g.gain.linearRampToValueAtTime(0, quando + dura)
    f.connect(g).connect(this.saida)
    f.start(quando); f.stop(quando + dura)
    this.guardar(f)
  }
  private guardar(f: AudioScheduledSourceNode) { this.fontes.add(f); f.onended = () => this.fontes.delete(f) }

  /** Devolve quando cada grupo soa, no relógio de áudio. */
  async tocar(s: Som): Promise<number[]> {
    this.parar()
    const pedido = this.pedido
    if (this.ctx.state !== 'running') await this.ctx.resume()
    if (pedido !== this.pedido) return []
    const passo = s.passo ?? 0.6, inicio = this.ctx.currentTime + 0.08
    return s.grupos.map((g, i) => {
      const quando = inicio + i * passo, ultimo = i === s.grupos.length - 1
      // As cordas de um acorde não soam no mesmo instante: a mão passa por elas.
      g.forEach((m, k) => this.tocarNota(m, quando + (g.length > 1 ? k * 0.016 : 0), 0.9 / Math.sqrt(g.length), ultimo ? 2.2 : passo + (g.length > 1 ? 0.05 : 0.12)))
      return quando
    })
  }
  /** Clique do metrônomo. */
  clique(quando: number, forte: boolean) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain()
    o.frequency.value = forte ? 1600 : 1050
    g.gain.setValueAtTime(0.35, quando); g.gain.exponentialRampToValueAtTime(0.001, quando + 0.05)
    o.connect(g).connect(this.saida); o.start(quando); o.stop(quando + 0.06)
    this.guardar(o)
  }
  /** Resposta curta, para não precisar ler a tela. */
  sinal(certo: boolean) {
    const t = this.ctx.currentTime + 0.01
    ;(certo ? [76, 81] : [45, 44]).forEach((m, i) => this.tocarNota(m, t + i * 0.09, 0.35, 0.5))
  }
  parar() { this.pedido++; for (const f of this.fontes) { try { f.stop() } catch { /* ainda não tinha começado */ } } this.fontes.clear() }
}
