// Ouve o instrumento pelo microfone. O som é analisado aqui mesmo: não é gravado nem enviado.
import type { Ouvido } from './estudo/ouvido'

export class Microfone implements Ouvido {
  readonly convite = 'Posso ouvir você pelo microfone. O som não é gravado nem sai do seu aparelho.'
  readonly botao = 'Usar o microfone'
  private fluxo: MediaStream | null = null
  private pedido = 0
  analisador: AnalyserNode | null = null
  constructor(private readonly ctx: () => AudioContext) {}
  get aberto() { return this.analisador !== null }

  async abrir() {
    if (this.analisador) return
    const pedido = ++this.pedido
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('Este navegador não deixa usar o microfone aqui.')
    let fluxo: MediaStream
    // Os filtros de voz do celular apagam o som do violão.
    try { fluxo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }) } catch (erro) {
      const nome = erro instanceof DOMException ? erro.name : ''
      throw new Error(nome === 'NotAllowedError' ? 'O microfone está bloqueado. Libere nas permissões do site, no navegador.' : nome === 'NotFoundError' ? 'Não achei nenhum microfone.' : 'Não consegui abrir o microfone.')
    }
    if (pedido !== this.pedido) { fluxo.getTracks().forEach((t) => t.stop()); return } // saiu da lição enquanto o navegador perguntava
    const ctx = this.ctx(), a = ctx.createAnalyser()
    if (ctx.state !== 'running') await ctx.resume()
    a.fftSize = 8192; a.smoothingTimeConstant = 0.5
    ctx.createMediaStreamSource(fluxo).connect(a)
    this.fluxo = fluxo; this.analisador = a
  }
  nivel(): number {
    if (!this.analisador) return 0
    const x = new Float32Array(1024)
    this.analisador.getFloatTimeDomainData(x)
    return x.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
  }
  /** Solta o microfone: a luz de gravação do aparelho apaga. */
  fechar() { this.pedido++; this.fluxo?.getTracks().forEach((t) => t.stop()); this.fluxo = null; this.analisador = null }
}
