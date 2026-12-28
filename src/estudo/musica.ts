// Teoria musical em contas: notas, intervalos, escalas, acordes e braço. Puro.
/** Classe de altura: 0 é Dó, 11 é Si. */
export type Classe = number
const LETRAS = 'CDEFGAB'
const DA_LETRA = [0, 2, 4, 5, 7, 9, 11]
export const SUSTENIDOS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']
export const BEMOIS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']
export const NATURAIS = [...LETRAS]
const EM_PORTUGUES: Record<string, string> = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' }

export const mod12 = (n: number) => ((n % 12) + 12) % 12
const alteracao = (nome: string) => [...nome.slice(1)].reduce((s, c) => s + (c === '♯' ? 1 : c === '♭' ? -1 : 0), 0)
export const classeDe = (nome: string): Classe => mod12(DA_LETRA[LETRAS.indexOf(nome[0])] + alteracao(nome))
/** "F♯" → "Fá sustenido". */
export function porExtenso(nome: string): string {
  const n = alteracao(nome)
  return `${EM_PORTUGUES[nome[0]]}${n > 1 ? ' dobrado sustenido' : n === 1 ? ' sustenido' : n === -1 ? ' bemol' : n < -1 ? ' dobrado bemol' : ''}`
}
/** Escreve a nota usando a letra pedida: em Mi maior a terça é G♯, e não A♭. */
function comLetra(letra: number, classe: Classe): string {
  const l = ((letra % 7) + 7) % 7
  let d = mod12(classe - DA_LETRA[l])
  if (d > 6) d -= 12
  return LETRAS[l] + (d > 0 ? '♯' : '♭').repeat(Math.abs(d))
}

// ---------- intervalos
export interface Intervalo { semitons: number; simbolo: string; nome: string; carater: string }
export const INTERVALOS: Intervalo[] = [
  { semitons: 0, simbolo: '1', nome: 'Uníssono', carater: 'repouso' }, { semitons: 1, simbolo: '♭2', nome: 'Segunda menor', carater: 'tensão máxima' },
  { semitons: 2, simbolo: '2', nome: 'Segunda maior', carater: 'passo de escala' }, { semitons: 3, simbolo: '♭3', nome: 'Terça menor', carater: 'escuro, triste' },
  { semitons: 4, simbolo: '3', nome: 'Terça maior', carater: 'claro, alegre' }, { semitons: 5, simbolo: '4', nome: 'Quarta justa', carater: 'suspenso' },
  { semitons: 6, simbolo: '♭5', nome: 'Trítono', carater: 'instável' }, { semitons: 7, simbolo: '5', nome: 'Quinta justa', carater: 'forte, neutro' },
  { semitons: 8, simbolo: '♭6', nome: 'Sexta menor', carater: 'dramático' }, { semitons: 9, simbolo: '6', nome: 'Sexta maior', carater: 'doce' },
  { semitons: 10, simbolo: '♭7', nome: 'Sétima menor', carater: 'blues' }, { semitons: 11, simbolo: '7', nome: 'Sétima maior', carater: 'sofisticado' },
  { semitons: 12, simbolo: '8', nome: 'Oitava', carater: 'a mesma nota, mais aguda' }
]
const MAIOR = [0, 2, 4, 5, 7, 9, 11]
/** "♭3" → 3 semitons; "9" → 14. */
export function semitonsDoGrau(grau: string): number {
  const n = Number(/\d+/.exec(grau)![0]) - 1
  const sinal = [...grau].reduce((s, c) => s + (c === '♯' ? 1 : c === '♭' ? -1 : 0), 0)
  return MAIOR[n % 7] + 12 * Math.floor(n / 7) + sinal
}
/** Nota que fica neste grau a partir da tônica, com a letra certa. */
export function grauDe(tonica: string, grau: string): string {
  const n = Number(/\d+/.exec(grau)![0]) - 1
  return comLetra(LETRAS.indexOf(tonica[0]) + n, mod12(classeDe(tonica) + semitonsDoGrau(grau)))
}

// ---------- escalas
export const ESCALAS = {
  maior: { nome: 'Maior', graus: ['1', '2', '3', '4', '5', '6', '7'] },
  menor: { nome: 'Menor natural', graus: ['1', '2', '♭3', '4', '5', '♭6', '♭7'] },
  harmonica: { nome: 'Menor harmônica', graus: ['1', '2', '♭3', '4', '5', '♭6', '7'] },
  melodica: { nome: 'Menor melódica', graus: ['1', '2', '♭3', '4', '5', '6', '7'] },
  pentaMenor: { nome: 'Pentatônica menor', graus: ['1', '♭3', '4', '5', '♭7'] },
  pentaMaior: { nome: 'Pentatônica maior', graus: ['1', '2', '3', '5', '6'] },
  blues: { nome: 'Blues', graus: ['1', '♭3', '4', '♭5', '5', '♭7'] },
  dorico: { nome: 'Dórico', graus: ['1', '2', '♭3', '4', '5', '6', '♭7'] },
  frigio: { nome: 'Frígio', graus: ['1', '♭2', '♭3', '4', '5', '♭6', '♭7'] },
  lidio: { nome: 'Lídio', graus: ['1', '2', '3', '♯4', '5', '6', '7'] },
  mixolidio: { nome: 'Mixolídio', graus: ['1', '2', '3', '4', '5', '6', '♭7'] },
  locrio: { nome: 'Lócrio', graus: ['1', '♭2', '♭3', '4', '♭5', '♭6', '♭7'] }
} as const
export type NomeEscala = keyof typeof ESCALAS
export const escala = (tonica: string, tipo: NomeEscala) => ESCALAS[tipo].graus.map((g) => grauDe(tonica, g))

/** Tons maiores na ordem do círculo das quintas, a partir de seis bemóis. */
export const TONS = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'D♭', 'A♭', 'E♭', 'B♭', 'F']
export const relativaMenor = (tom: string) => `${grauDe(tom, '6')}m`
/** Acidentes da armadura: positivo é sustenido, negativo é bemol. */
export const armadura = (tom: string) => escala(tom, 'maior').reduce((s, n) => s + alteracao(n), 0)

// ---------- acordes
export const ACORDES = {
  '': { nome: 'maior', graus: ['1', '3', '5'] }, m: { nome: 'menor', graus: ['1', '♭3', '5'] },
  '°': { nome: 'diminuto', graus: ['1', '♭3', '♭5'] }, '+': { nome: 'aumentado', graus: ['1', '3', '♯5'] },
  5: { nome: 'power chord', graus: ['1', '5'] }, sus2: { nome: 'suspenso com 2ª', graus: ['1', '2', '5'] }, sus4: { nome: 'suspenso com 4ª', graus: ['1', '4', '5'] },
  7: { nome: 'com 7ª menor', graus: ['1', '3', '5', '♭7'] }, m7: { nome: 'menor com 7ª', graus: ['1', '♭3', '5', '♭7'] }, '7M': { nome: 'com 7ª maior', graus: ['1', '3', '5', '7'] },
  'm7(♭5)': { nome: 'meio-diminuto', graus: ['1', '♭3', '♭5', '♭7'] }, '°7': { nome: 'diminuto com 7ª', graus: ['1', '♭3', '♭5', '♭♭7'] },
  6: { nome: 'com 6ª', graus: ['1', '3', '5', '6'] }, add9: { nome: 'com 9ª', graus: ['1', '3', '5', '9'] }, 'm7(9)': { nome: 'menor com 7ª e 9ª', graus: ['1', '♭3', '5', '♭7', '9'] }
} as const
export type TipoAcorde = keyof typeof ACORDES
export function lerCifra(cifra: string): { tonica: string; tipo: TipoAcorde } {
  const [, tonica, resto] = /^([A-G][♯♭]*)(.*)$/.exec(cifra)!
  if (!Object.hasOwn(ACORDES, resto)) throw new Error(`Não conheço o acorde ${cifra}.`)
  return { tonica, tipo: resto as TipoAcorde }
}
export function notasDoAcorde(cifra: string): string[] {
  const { tonica, tipo } = lerCifra(cifra)
  return ACORDES[tipo].graus.map((g) => grauDe(tonica, g))
}
/** Alturas para ouvir, a partir do Dó 3 (48). */
export function alturas(cifra: string, base = 48): number[] {
  const { tonica, tipo } = lerCifra(cifra)
  const t = base + mod12(classeDe(tonica) - base)
  return ACORDES[tipo].graus.map((g) => t + semitonsDoGrau(g))
}

// ---------- campo harmônico
export const GRAUS = ['I', 'IIm', 'IIIm', 'IV', 'V', 'VIm', 'VII°']
const TRIADES = ['', 'm', 'm', '', '', 'm', '°'], TETRADES = ['7M', 'm7', 'm7', '7M', '7', 'm7', 'm7(♭5)']
export const campo = (tom: string) => escala(tom, 'maior').map((n, i) => n + TRIADES[i])
export const campoComSetima = (tom: string) => escala(tom, 'maior').map((n, i) => n + TETRADES[i])
/** "VIm" em Sol → "Em". Aceita também IVm e ♭VII, emprestados do tom menor. */
export function acordeDoGrau(tom: string, grau: string): string {
  const [, sinal, romano, resto] = /^(♭?)(IV|VI{0,2}|I{1,3})(.*)$/.exec(grau)!
  return grauDe(tom, sinal + (['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(romano) + 1)) + resto
}
export const progressao = (tom: string, graus: string[]) => graus.map((g) => acordeDoGrau(tom, g))

// ---------- teclado
/** 60 é o Dó central. */
export const nomeDoMidi = (midi: number, bemol = false) => (bemol ? BEMOIS : SUSTENIDOS)[mod12(midi)]
export const ehPreta = (midi: number) => [1, 3, 6, 8, 10].includes(mod12(midi))
/** Acorde fechado em cada inversão: 0 é a tônica embaixo. */
export function inversao(cifra: string, qual: number, base = 60): number[] {
  const l = alturas(cifra, base)
  return [...l.slice(qual), ...l.slice(0, qual).map((x) => x + 12)]
}

// ---------- braço
/** Corda solta da guitarra, da 1ª (fina) à 6ª (grossa). O baixo passa as dele em `soltas`. */
export const SOLTAS = [64, 59, 55, 50, 45, 40]
export const midiEm = (corda: number, casa: number, soltas = SOLTAS) => soltas[corda - 1] + casa
export const nomeEm = (corda: number, casa: number, bemol = false, soltas = SOLTAS) => (bemol ? BEMOIS : SUSTENIDOS)[mod12(midiEm(corda, casa, soltas))]
export interface Lugar { corda: number; casa: number }
export function lugaresDe(classe: Classe, ate = 12, soltas = SOLTAS): Lugar[] {
  const l: Lugar[] = []
  for (let corda = soltas.length; corda >= 1; corda--) for (let casa = 0; casa <= ate; casa++) if (mod12(midiEm(corda, casa, soltas)) === classe) l.push({ corda, casa })
  return l
}
/** Caminho pela corda, nota por nota, até a casa: é a conta que a aula ensina. */
export function andar(corda: number, casa: number, soltas = SOLTAS): string {
  const l: string[] = []
  for (let c = 0; c <= casa; c++) { const x = nomeEm(corda, c, c === 0, soltas); if (x.length === 1 || c === casa || c === 0) l.push(`${porExtenso(x)} ${c ? `na ${c}` : 'solta'}`) }
  return `Ande pela ${corda}ª corda: ${l.join(', ')}.`
}

/** Casa em cada corda, da 6ª para a 1ª. -1 é corda que não soa. */
export type Forma = number[]
export const FORMAS: Record<string, Forma> = {
  C: [-1, 3, 2, 0, 1, 0], D: [-1, -1, 0, 2, 3, 2], E: [0, 2, 2, 1, 0, 0], F: [1, 3, 3, 2, 1, 1], G: [3, 2, 0, 0, 0, 3], A: [-1, 0, 2, 2, 2, 0], B: [-1, 2, 4, 4, 4, 2],
  Am: [-1, 0, 2, 2, 1, 0], Bm: [-1, 2, 4, 4, 3, 2], Cm: [-1, 3, 5, 5, 4, 3], Dm: [-1, -1, 0, 2, 3, 1], Em: [0, 2, 2, 0, 0, 0], Fm: [1, 3, 3, 1, 1, 1], 'F♯m': [2, 4, 4, 2, 2, 2], Gm: [3, 5, 5, 3, 3, 3],
  C7: [-1, 3, 2, 3, 1, 0], D7: [-1, -1, 0, 2, 1, 2], E7: [0, 2, 0, 1, 0, 0], G7: [3, 2, 0, 0, 0, 1], A7: [-1, 0, 2, 0, 2, 0], B7: [-1, 2, 1, 2, 0, 2],
  Am7: [-1, 0, 2, 0, 1, 0], Dm7: [-1, -1, 0, 2, 1, 1], Em7: [0, 2, 0, 0, 0, 0], C7M: [-1, 3, 2, 0, 0, 0], D7M: [-1, -1, 0, 2, 2, 2], A7M: [-1, 0, 2, 1, 2, 0], G7M: [3, 2, 0, 0, 0, 2],
  Dsus2: [-1, -1, 0, 2, 3, 0], Dsus4: [-1, -1, 0, 2, 3, 3], Asus2: [-1, 0, 2, 2, 0, 0], Asus4: [-1, 0, 2, 2, 3, 0], Esus4: [0, 2, 2, 2, 0, 0], Cadd9: [-1, 3, 2, 0, 3, 0],
  E5: [0, 2, 2, -1, -1, -1], A5: [-1, 0, 2, 2, -1, -1], D5: [-1, -1, 0, 2, 3, -1], G5: [3, 5, 5, -1, -1, -1]
}
export const midisDaForma = (f: Forma) => f.flatMap((casa, i) => (casa < 0 ? [] : [midiEm(6 - i, casa)]))
