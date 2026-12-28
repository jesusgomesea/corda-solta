// Os quatro cursos. Site e gravador usam estes mesmos arquivos: mude aqui, no gravador, e rode `npm run site`.
import type { Aula } from './aula'
import { BAIXO } from './baixo'
import { CANTO } from './canto'
import { comInstrumento, type Exercicio, type Sorte } from './exercicios'
import type { Ideia, Licao, Unidade } from './pecas'
import { TECLADO } from './teclado'
import { TEORIA_BAIXO } from './teoria-baixo'
import { TEORIA_CANTO } from './teoria-canto'
import { TEORIA_TECLADO } from './teoria-teclado'
import { TEORIA_VIOLAO } from './teoria-violao'
import { VIOLAO } from './violao'

export type { Ideia, Licao, Unidade } from './pecas'
export type IdCurso = 'violao' | 'baixo' | 'teclado' | 'canto'
export interface Modulo { n: 1 | 2 | 3 | 4; titulo: string; resumo: string }
export interface Curso {
  id: IdCurso; nome: string; modulos: Modulo[]; unidades: Unidade[]
  /** Som das perguntas. */
  timbre: 'corda' | 'tecla'
  /** O que é preciso ter para praticar. Sem isto, como no canto, basta a pessoa. */
  pratica?: string
  /** O botão de quem não pode tocar ou cantar agora. */
  agoraNao: string
  /** O curso muda com o instrumento da pessoa: cordas e afinação. */
  ajuste?: 'baixo'
}
export const CURSOS: Curso[] = [
  { id: 'violao', nome: 'Violão e guitarra', timbre: 'corda', pratica: 'violão ou guitarra', agoraNao: 'Estou sem o instrumento', unidades: VIOLAO, modulos: [
    { n: 1, titulo: 'Primeiros passos', resumo: 'O som, o ritmo, as notas no braço e como ler o que está escrito.' },
    { n: 2, titulo: 'Tocar', resumo: 'Os primeiros acordes, as batidas, os dedilhados e a pestana.' },
    { n: 3, titulo: 'Entender a música', resumo: 'Intervalos, escalas, como nascem os acordes e por que eles combinam.' },
    { n: 4, titulo: 'Ir além', resumo: 'O braço inteiro, blues, improviso, harmonia avançada e tocar em banda.' }] },
  { id: 'baixo', nome: 'Baixo', timbre: 'corda', pratica: 'baixo', agoraNao: 'Estou sem o baixo', ajuste: 'baixo', unidades: BAIXO, modulos: [
    { n: 1, titulo: 'Teoria', resumo: 'O papel do baixo, as suas cordas, a afinação e as notas no braço.' },
    { n: 2, titulo: 'Iniciante', resumo: 'As duas mãos, o tempo e as três notas que acompanham quase tudo.' },
    { n: 3, titulo: 'Médio', resumo: 'Escalas, riffs, arpejos e como ligar um acorde ao outro.' },
    { n: 4, titulo: 'Avançado', resumo: 'Rock, samba, baião, walking bass, 5 e 6 cordas e outras afinações.' }] },
  { id: 'teclado', nome: 'Teclado', timbre: 'tecla', pratica: 'teclado', agoraNao: 'Estou sem o teclado', unidades: TECLADO, modulos: [
    { n: 1, titulo: 'Teoria', resumo: 'As teclas, o ritmo e as duas claves.' },
    { n: 2, titulo: 'Iniciante', resumo: 'A posição das mãos, os primeiros acordes e a primeira escala.' },
    { n: 3, titulo: 'Médio', resumo: 'Inversões, tons, acompanhamento e acordes com sétima.' },
    { n: 4, titulo: 'Avançado', resumo: 'Aberturas, harmonia rica, blues e o teclado dentro da banda.' }] },
  { id: 'canto', nome: 'Canto', timbre: 'tecla', agoraNao: 'Agora não posso cantar', unidades: CANTO, modulos: [
    { n: 1, titulo: 'Teoria', resumo: 'Como a voz funciona, como cuidar dela, as notas e o ritmo.' },
    { n: 2, titulo: 'Iniciante', resumo: 'Respirar, afinar uma nota e cantar a escala.' },
    { n: 3, titulo: 'Médio', resumo: 'Registros, vogais, intervalos e como estudar uma música.' },
    { n: 4, titulo: 'Avançado', resumo: 'Segunda voz, estilo, microfone e palco.' }] }
]
export const TRILHA: Unidade[] = CURSOS.flatMap((c) => c.unidades)
export const LICOES: Licao[] = TRILHA.flatMap((u) => u.licoes)
export const licaoDe = (id: string) => LICOES.find((l) => l.id === id)
export const cursoDa = (licao: string) => CURSOS.find((c) => c.unidades.some((u) => u.licoes.some((l) => l.id === licao)))

const TEORIA: Record<string, Aula | (() => Aula)> = { ...TEORIA_VIOLAO, ...TEORIA_BAIXO, ...TEORIA_TECLADO, ...TEORIA_CANTO }
/** Aula inteira de uma lição: a explicação e, no fim, o resumo. */
export interface AulaPronta extends Aula { titulo: string; resumo: Ideia[] }
export const aulaDa = (licao: string): AulaPronta => { const l = licaoDe(licao)!, a = TEORIA[licao]; return { ...(typeof a === 'function' ? a() : a), titulo: l.titulo, resumo: l.ideias } }

/** Exercícios de uma lição. A aula funciona inteira sem instrumento: quem tem um liga `tem` e ganha também a prática. */
export function exerciciosDa(licao: string, r: Sorte, tem: boolean): Exercicio[] {
  const l = licaoDe(licao)!, todos = l.exercicios(r)
  if (tem || !cursoDa(licao)?.pratica) return todos
  const lista = todos.filter((e) => !comInstrumento(e)), chave = (e: Exercicio) => e.pergunta + JSON.stringify(e.som ?? '') + JSON.stringify(e.figura ?? ''), vistos = new Set(lista.map(chave))
  // Onde a prática fazia falta, entram outras perguntas da mesma lição.
  for (let i = 0; lista.length < 6 && i < 6; i++) for (const e of l.exercicios(r)) if (lista.length < 6 && !comInstrumento(e) && !vistos.has(chave(e))) { vistos.add(chave(e)); lista.push(e) }
  return lista
}
