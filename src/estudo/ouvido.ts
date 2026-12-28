/** Como a lição ouve o instrumento ou a voz: no site é o microfone; no gravador, a entrada da interface. */
export interface Ouvido {
  readonly aberto: boolean
  /** Com fftSize de 8192. */
  readonly analisador: AnalyserNode | null
  nivel(): number
  abrir(): Promise<void>
  fechar(): void
  /** O que dizer antes de abrir, e no botão. */
  readonly convite: string
  readonly botao: string
}
