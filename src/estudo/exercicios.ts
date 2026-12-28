// Tipos de exercício e como montar cada um. Puro: o acaso vem de fora, para dar para testar.
import * as M from './musica'

export type Sorte = () => number
/** Sorteio que se repete com a mesma semente. */
export function sorteDe(semente: number): Sorte {
  let s = (Math.abs(Math.floor(semente)) % 2147483646) + 1
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
export const um = <T>(r: Sorte, l: readonly T[]): T => l[Math.min(l.length - 1, Math.floor(r() * l.length))]
export function embaralhar<T>(r: Sorte, l: readonly T[]): T[] {
  const x = [...l]
  for (let i = x.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [x[i], x[k]] = [x[k], x[i]] }
  return x
}
export const alguns = <T>(r: Sorte, l: readonly T[], n: number) => embaralhar(r, l).slice(0, n)

/** Grupos de alturas (MIDI), um depois do outro; as de um grupo soam juntas. */
export interface Som { grupos: number[][]; /** Segundos entre um grupo e outro. */ passo?: number }
export interface Marca extends M.Lugar { texto?: string; forte?: boolean }
export interface MarcaTecla { midi: number; texto?: string; forte?: boolean }
/** Figura que acompanha a pergunta ou a explicação. */
export type Figura =
  | { tipo: 'braco'; marcas: Marca[]; de?: number; ate?: number; /** Ordem de tocar: as notas acendem junto com o som. */ caminho?: (M.Lugar | null)[]; /** Cordas soltas, da 1ª à mais grossa. Sem isto, é a guitarra. */ soltas?: number[] }
  | { tipo: 'tab'; passos: (M.Lugar | null)[]; soltas?: number[] }
  | { tipo: 'acorde'; nome?: string; forma: M.Forma }
  | { tipo: 'pauta'; /** Passos a partir da 1ª linha: Mi na clave de Sol, Sol na de Fá. De -2 a 10. */ passo: number; clave?: 'sol' | 'fa' }
  | { tipo: 'teclas'; marcas: MarcaTecla[]; de?: number; ate?: number }
  | { tipo: 'batida'; /** D baixo, U cima, · passa sem tocar, X abafado, P só o baixo, T um toque ou uma sílaba. */ toques: string; contagem: string[] }
  | { tipo: 'cifras'; itens: { cifra: string; grau?: string }[] }

interface Comum { pergunta: string; figura?: Figura; som?: Som; /** Aparece depois da resposta. */ porque?: string }
export interface Escolha extends Comum { tipo: 'escolha'; opcoes: string[]; certa: number; /** Cada opção toca um som, em vez de mostrar texto. */ sons?: Som[] }
export interface Montar extends Comum { tipo: 'montar'; pecas: string[]; certa: string[] }
export interface Pares extends Comum { tipo: 'pares'; pares: [string, string][] }
/** Clicar no braço. Vale qualquer lugar da lista. */
export interface NoBraco extends Comum { tipo: 'braco'; certos: M.Lugar[]; ate: number; corda?: number; soltas?: number[] }
/** Marcar as casas de um acorde. */
export interface Desenhar extends Comum { tipo: 'desenhar'; nome: string; forma: M.Forma }
/** Tocar no instrumento, com o aplicativo ouvindo. */
export interface Tocar extends Comum { tipo: 'tocar'; nota?: number; acorde?: string }
/** Bater no tempo. `toques` em tempos, a partir do começo do compasso. */
export interface Ritmo extends Comum { tipo: 'ritmo'; toques: number[]; tempos: number; bpm: number; voltas: number; contagem: string[] }
/** Com o instrumento na mão, sem o aplicativo conferir. */
export interface Missao extends Comum { tipo: 'missao'; segundos: number; bpm?: number; /** Pergunta quantas vezes, ao acabar. */ conta?: string; meta?: number
  /** Etapas que se repetem até o tempo acabar, como inspirar e soltar o ar. */
  fases?: { nome: string; segundos: number }[] }
/** Tocar nas teclas da tela. `uma`: vale qualquer das certas; `todas`: o acorde inteiro; `ordem`: uma melodia.
    Com `oitava`, a nota vale em qualquer altura. */
export interface NasTeclas extends Comum { tipo: 'teclas'; modo: 'uma' | 'todas' | 'ordem'; certos: number[]; oitava?: boolean; de: number; ate: number
  /** Grafia certa das notas: em Cm é Mi♭, e não Ré♯. */
  notas?: string[] }
/** Tocar no braço da tela, na ordem certa. Com `mostra`, as casas aparecem e falta só a ordem. */
export interface Caminho extends Comum { tipo: 'caminho'; certos: M.Lugar[]; de: number; ate: number; mostra?: boolean; soltas?: number[] }
/** Cantar cada nota, em ordem, com o aplicativo ouvindo. Vale em qualquer oitava: cada voz tem a sua. */
export interface Cantar extends Comum { tipo: 'cantar'; notas: number[]; /** Segundos na nota. */ segura: number; silabas?: string[] }
export type Exercicio = Escolha | Montar | Pares | NoBraco | Desenhar | Tocar | Ritmo | Missao | NasTeclas | Cantar | Caminho
/** Precisa do instrumento na mão. */
export const comInstrumento = (e: Exercicio) => e.tipo === 'tocar' || e.tipo === 'missao' || e.tipo === 'cantar'

type Mais = Partial<Comum>
/** Até quatro opções, sem repetir e em ordem sorteada. */
export function escolha(r: Sorte, pergunta: string, certa: string, erradas: readonly string[], mais: Mais = {}): Escolha {
  const outras = alguns(r, [...new Set(erradas)].filter((x) => x !== certa), 3)
  const opcoes = embaralhar(r, [certa, ...outras])
  return { tipo: 'escolha', pergunta, opcoes, certa: opcoes.indexOf(certa), ...mais }
}
export function verdade(pergunta: string, certo: boolean, porque: string): Escolha {
  return { tipo: 'escolha', pergunta, opcoes: ['Verdadeiro', 'Falso'], certa: certo ? 0 : 1, porque }
}
/** `sobras` são peças que não entram na resposta. */
export function montar(r: Sorte, pergunta: string, certa: string[], sobras: string[] = [], mais: Mais = {}): Montar {
  let pecas = embaralhar(r, [...certa, ...sobras])
  // Vir já na ordem certa não ensina nada.
  if (pecas.join() === certa.join()) pecas = [...pecas.slice(1), pecas[0]]
  return { tipo: 'montar', pergunta, pecas, certa, ...mais }
}
export const pares = (r: Sorte, pergunta: string, lista: readonly (readonly [string, string])[], n = 4, mais: Mais = {}): Pares => {
  // Dois pares com o mesmo lado teriam duas respostas certas.
  const usados = new Set<string>()
  const unicos = embaralhar(r, lista).filter(([a, b]) => { if (usados.has(a) || usados.has(b)) return false; usados.add(a); usados.add(b); return true })
  return { tipo: 'pares', pergunta, pares: unicos.slice(0, n).map(([a, b]) => [a, b]), ...mais }
}

// ---------- sons
export const seguidas = (notas: number[], passo = 0.5): Som => ({ grupos: notas.map((n) => [n]), passo })
export const junto = (notas: number[]): Som => ({ grupos: [notas] })
export const somDoAcorde = (cifra: string): Som => {
  const f = M.FORMAS[cifra]
  return junto(f ? M.midisDaForma(f) : M.alturas(cifra))
}
export const somDosAcordes = (cifras: string[], passo = 0.9): Som => ({ grupos: cifras.map((c) => somDoAcorde(c).grupos[0]), passo })

// ---------- correção
export type Resposta = number | string[] | M.Lugar | M.Forma
const classes = (l: number[]) => [...new Set(l.map(M.mod12))].sort((a, b) => a - b).join()
/** `tocadas` na ordem em que foram apertadas. */
export function corrigirTeclas(e: NasTeclas, tocadas: number[]): boolean {
  if (e.modo === 'uma') return tocadas.length === 1 && e.certos.some((c) => (e.oitava ? M.mod12(c) === M.mod12(tocadas[0]) : c === tocadas[0]))
  if (e.modo === 'ordem') return tocadas.length === e.certos.length && tocadas.every((t, i) => (e.oitava ? M.mod12(t) === M.mod12(e.certos[i]) : t === e.certos[i]))
  return e.oitava ? classes(tocadas) === classes(e.certos) : [...tocadas].sort().join() === [...e.certos].sort().join()
}
/** Quanto a voz está longe da nota, em semitons, de -6 a 6: a oitava não conta. */
export function distanciaDaNota(frequencia: number, alvo: number): number {
  const d = 69 + 12 * Math.log2(frequencia / 440) - alvo
  return d - 12 * Math.round(d / 12)
}
const mesmoLugar = (a: M.Lugar, b: M.Lugar) => a.corda === b.corda && a.casa === b.casa
export const corrigirCaminho = (e: Caminho, l: M.Lugar[]) => l.length === e.certos.length && l.every((x, i) => mesmoLugar(x, e.certos[i]))
export function corrigir(e: Escolha | Montar | NoBraco | Desenhar, resposta: Resposta): boolean {
  switch (e.tipo) {
    case 'escolha': return resposta === e.certa
    // Duas peças com o mesmo texto são a mesma resposta: compara o que está escrito.
    case 'montar': return (resposta as string[]).join('\n') === e.certa.join('\n')
    case 'braco': return e.certos.some((x) => mesmoLugar(x, resposta as M.Lugar))
    case 'desenhar': return (resposta as M.Forma).every((casa, i) => casa === e.forma[i])
  }
}
/** Nome da tecla como o exercício escreve. */
export const nomeNoExercicio = (e: NasTeclas, midi: number) => e.notas?.find((n) => M.classeDe(n) === M.mod12(midi)) ?? M.nomeDoMidi(midi)
export function respostaCerta(e: Exercicio): string {
  switch (e.tipo) {
    case 'escolha': return e.sons ? `O som ${e.certa + 1}` : e.opcoes[e.certa]
    case 'montar': return e.certa.join('  ')
    case 'braco': { const c = e.certos[0]; return `${c.corda}ª corda, ${c.casa ? `casa ${c.casa}` : 'solta'}` }
    case 'desenhar': return e.forma.map((c) => (c < 0 ? '×' : c)).join(' ')
    case 'caminho': return e.certos.map((l) => `${l.corda}ª/${l.casa}`).join('  ')
    case 'pares': return e.pares.map(([a, b]) => `${a} = ${b}`).join('; ')
    case 'teclas': return (e.modo === 'uma' ? [e.certos[0]] : e.certos).map((m) => nomeNoExercicio(e, m)).join('  ')
    default: return ''
  }
}
