// Tipos das lições e peças que os três cursos usam.
import { escolha, um, type Exercicio, type Figura, type Som, type Sorte } from './exercicios'
import * as M from './musica'

export interface Ideia { titulo: string; texto: string; figura?: Figura; som?: Som }
export interface Licao { id: string; titulo: string; ideias: Ideia[]; exercicios(r: Sorte): Exercicio[] }
export interface Unidade { id: string; modulo: 1 | 2 | 3 | 4; titulo: string; resumo: string; cor: string; /** Algo para experimentar, sem valer nota. */ testar?: 'compasso'; licoes: Licao[] }

/** Nas respostas do começo, o nome vem antes da letra: "Lá (A)". */
export const comNome = (nota: string) => `${M.porExtenso(nota)} (${nota})`
export const n = (nome: string) => `${nome} (${M.porExtenso(nome)})`
export const ouvirQual = (r: Sorte, pergunta: string, certo: { nome: string; som: Som }, outros: { nome: string }[], porque?: string): Exercicio => escolha(r, pergunta, certo.nome, outros.map((o) => o.nome), { som: certo.som, porque })
export const intervalo = (s: number) => M.INTERVALOS[s]
export const ouvirIntervalo = (r: Sorte, quais: number[]): Exercicio => {
  const s = um(r, quais), base = 48 + Math.floor(r() * 12)
  return ouvirQual(r, 'Que intervalo você ouve?', { nome: intervalo(s).nome, som: { grupos: [[base], [base + s], [base, base + s]], passo: 0.7 } }, quais.map(intervalo), `${intervalo(s).nome}: ${s} ${s === 1 ? 'semitom' : 'semitons'}. Som ${intervalo(s).carater}.`)
}
export const COLCHEIAS = ['1', 'e', '2', 'e', '3', 'e', '4', 'e']
/** D é para baixo, U é para cima. */
export const batida = (toques: string, contagem = COLCHEIAS): Figura => ({ tipo: 'batida', toques, contagem })
export const tempoDos = (toques: string, porTempo: number) => [...toques].flatMap((t, i) => (t === '·' ? [] : [i / porTempo]))
export const ritmo = (pergunta: string, toques: string, bpm: number, contagem = COLCHEIAS, porTempo = 2, voltas = 2): Exercicio =>
  ({ tipo: 'ritmo', pergunta, toques: tempoDos(toques, porTempo), tempos: contagem.length / porTempo, bpm, voltas, contagem, figura: batida(toques, contagem) })
export const TONS_FACEIS = ['C', 'G', 'D', 'A', 'E', 'F']
export const cifras = (l: string[], graus?: string[]): Figura => ({ tipo: 'cifras', itens: l.map((cifra, i) => ({ cifra, grau: graus?.[i] })) })
