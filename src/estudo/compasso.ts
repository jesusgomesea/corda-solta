// O compasso de testar: que figuras cabem, quanto falta e quando cada uma soa. Tudo contado em colcheias. Puro.
export interface Formula { id: '2/4' | '3/4' | '4/4' | '6/8'; colcheias: number; /** Colcheias em cada parte contada. */ parte: 1 | 2; fortes: number[]; contagem: string[]; diz: string; pronto: number[] }
export const FORMULAS: Formula[] = [
  { id: '2/4', colcheias: 4, parte: 2, fortes: [0], contagem: ['1', 'e', '2', 'e'], diz: 'Dois tempos em cada volta. Conte UM, dois, UM, dois. É a marcha, o samba e o baião.', pronto: [3, 1] },
  { id: '3/4', colcheias: 6, parte: 2, fortes: [0], contagem: ['1', 'e', '2', 'e', '3', 'e'], diz: 'Três tempos em cada volta. Conte UM, dois, três, UM, dois, três. É a valsa.', pronto: [2, 2, 2] },
  { id: '4/4', colcheias: 8, parte: 2, fortes: [0], contagem: ['1', 'e', '2', 'e', '3', 'e', '4', 'e'], diz: 'Quatro tempos em cada volta. Conte UM, dois, três, quatro. É o pop e o rock.', pronto: [2, 2, 1, 1, 2] },
  { id: '6/8', colcheias: 6, parte: 1, fortes: [0, 3], contagem: ['1', '2', '3', '4', '5', '6'], diz: 'Seis colcheias em cada volta, em dois grupos de três: UM dois três, QUATRO cinco seis. Tem o tamanho do 3/4, mas balança em dois.', pronto: [2, 1, 2, 1] }
]
export const FIGURAS = [
  { nome: 'Semibreve', dura: 8 }, { nome: 'Mínima pontuada', dura: 6 }, { nome: 'Mínima', dura: 4 },
  { nome: 'Semínima pontuada', dura: 3 }, { nome: 'Semínima', dura: 2 }, { nome: 'Colcheia', dura: 1 }
] as const
export const figuraDe = (dura: number) => FIGURAS.find((f) => f.dura === dura)!
export interface Bloco { dura: number; silencio?: boolean }

export const cheio = (b: Bloco[]) => b.reduce((s, x) => s + x.dura, 0)
export const falta = (f: Formula, b: Bloco[]) => f.colcheias - cheio(b)
/** "1 tempo e meio", "meio tempo"; no 6/8, quem conta é a colcheia. */
export function tamanho(f: Formula, c: number): string {
  if (f.parte === 1) return `${c} ${c === 1 ? 'colcheia' : 'colcheias'}`
  const n = Math.floor(c / 2), meio = c % 2 === 1
  return !n ? 'meio tempo' : `${n} ${n === 1 ? 'tempo' : 'tempos'}${meio ? ' e meio' : ''}`
}
const verbo = (f: Formula, c: number) => (c <= (f.parte === 1 ? 1 : 3) ? 'falta' : 'faltam')
/** O que dizer sobre o compasso como está. */
export function situacao(f: Formula, b: Bloco[]): string {
  const x = falta(f, b)
  if (x === f.colcheias) return `Vazio: cabem ${tamanho(f, x)}. Escolha uma figura.`
  if (x) { const v = verbo(f, x); return `${v[0].toUpperCase()}${v.slice(1)} ${tamanho(f, x)} para fechar o compasso.` }
  const conta = b.map((y) => (f.parte === 1 ? String(y.dura) : `${Math.floor(y.dura / 2) || ''}${y.dura % 2 ? '½' : ''}`)).join(' + ')
  return `Fechou! ${b.length > 1 ? `${conta} = ` : ''}${tamanho(f, f.colcheias)}. Aperte Ouvir.`
}
/** Por que a figura não entra, ou null se ela cabe. */
export function naoCabe(f: Formula, b: Bloco[], dura: number): string | null {
  const x = falta(f, b)
  if (dura <= x) return null
  const nome = `A ${figuraDe(dura).nome.toLowerCase()} dura ${tamanho(f, dura)}`
  return x ? `${nome}, e só ${verbo(f, x)} ${tamanho(f, x)}. Não cabe.` : dura > f.colcheias ? `${nome}: é maior que o compasso inteiro.` : 'O compasso está cheio. Toque em uma figura dele para tirar.'
}
/** Segundos de uma colcheia. No 6/8, a batida do pé leva três. */
export const segundosDaColcheia = (f: Formula, bpm: number) => 60 / bpm / (f.parte === 1 ? 3 : 2)
export function notasDo(f: Formula, b: Bloco[], bpm: number, voltas: number): { em: number; dura: number }[] {
  const c = segundosDaColcheia(f, bpm), saida: { em: number; dura: number }[] = []
  for (let v = 0; v < voltas; v++) { let t = v * f.colcheias; for (const x of b) { if (!x.silencio) saida.push({ em: t * c, dura: x.dura * c }); t += x.dura } }
  return saida
}
export function cliquesDo(f: Formula, bpm: number, voltas: number): { em: number; forte: boolean }[] {
  const c = segundosDaColcheia(f, bpm)
  return Array.from({ length: (voltas * f.colcheias) / f.parte }, (_, i) => ({ em: i * f.parte * c, forte: f.fortes.includes((i * f.parte) % f.colcheias) }))
}
