// "Como tocar" uma escala: desenho, dedos, tablatura e som com as notas acendendo. Igual no site e no gravador.
import { el } from '../dom'
import { icone } from '../icones'
import { acender, braco, tablatura } from './desenhos'
import * as M from './musica'
import { midisDe, percursosDe, riffsEm, type Riff } from './percursos'
import type { Sons } from './som'

const VELOCIDADES = [[0.75, 'Devagar'], [0.42, 'Médio'], [0.24, 'Rápido']] as const
let velocidade: number = VELOCIDADES[0][0], mostra: 'dedos' | 'notas' = 'dedos', desenho = 't6'

export function comoTocar(sons: () => Sons, tonica: string, escala: M.NomeEscala, soltas?: number[]): HTMLElement {
  const caixa = el('div', { className: 'como-tocar' }), riffs = el('div', { className: 'como-tocar' })
  const lista = percursosDe(tonica, escala, soltas)
  const tocar = async (dentro: HTMLElement, passos: (M.Lugar | null)[], passo: number) => { const s = sons(); s.timbre = 'corda'; acender(dentro, passos, await s.tocar({ grupos: midisDe(passos, soltas), passo }), s) }
  const grupo = <T extends string | number>(nome: string, opcoes: readonly (readonly [T, string])[], atual: T, mudou: (v: T) => void) => el('div', { className: 'segmentos', role: 'group', 'aria-label': nome }, ...opcoes.map(([v, t]) => el('button', { 'aria-pressed': String(v === atual), onclick: () => { mudou(v); desenhar() } }, t)))
  function desenhar() {
    const p = lista.find((x) => x.id === desenho) ?? lista[0], nomes = M.escala(tonica, escala), nomeDe = (l: M.Lugar) => nomes.find((n) => M.classeDe(n) === M.mod12(M.midiEm(l.corda, l.casa, soltas)))!
    const casas = p.caminho.map((l) => l.casa), min = Math.min(...casas), voltando = [...p.caminho, ...[...p.caminho].reverse().slice(1)]
    const s = el('select', { 'aria-label': 'Desenho', onchange: () => { desenho = s.value; desenhar() } }, ...lista.map((x) => el('option', { value: x.id }, x.nome)))
    s.value = p.id
    const quadro = el('div', { className: 'como-quadro' }, braco({ soltas, de: min > 2 ? min - 1 : 0, ate: Math.max(...casas) + 1, marcas: p.caminho.map((l, i) => ({ ...l, texto: mostra === 'notas' ? nomeDe(l) : l.casa ? String(p.dedos[i]) : '0', forte: nomeDe(l) === tonica })) }), tablatura(p.caminho, soltas))
    caixa.replaceChildren(el('h2', {}, 'Como tocar'), el('label', { className: 'campo' }, 'Desenho', s), el('p', {}, p.dica),
      el('div', { className: 'como-opcoes' }, grupo('O que mostrar', [['dedos', 'Dedos'], ['notas', 'Notas']] as const, mostra, (v) => { mostra = v }), grupo('Velocidade', VELOCIDADES, velocidade, (v) => { velocidade = v })),
      el('div', { className: 'como-opcoes' }, el('button', { className: 'principal', 'data-subir': true, onclick: () => void tocar(quadro, p.caminho, velocidade) }, icone('som'), 'Subir'), el('button', { onclick: () => void tocar(quadro, voltando, velocidade) }, icone('som'), 'Subir e descer')),
      quadro, el('small', {}, mostra === 'dedos' ? '1 indicador, 2 médio, 3 anelar, 4 mínimo, 0 corda solta. As bolinhas cheias são a tônica.' : 'As bolinhas cheias são a tônica: a casa da escala.'))
  }
  desenhar()
  if (escala !== 'pentaMenor' && escala !== 'blues') return caixa
  riffs.replaceChildren(el('h2', {}, `Riffs em ${M.porExtenso(tonica)}`), el('p', {}, 'Um riff é uma frase curta que se repete. Estes saem do primeiro desenho. Ouça, toque devagar e depois mude o final para fazer o seu.'), ...riffsEm(tonica, soltas).map((r) => cartaoRiff(r, tocar, soltas)))
  return el('div', { className: 'como-dois' }, caixa, riffs)
}
function cartaoRiff(r: Riff, tocar: (dentro: HTMLElement, passos: (M.Lugar | null)[], passo: number) => Promise<void>, soltas?: number[]): HTMLElement {
  const tab = tablatura(r.passos, soltas), cartao = el('article', { className: 'riff' }, el('h3', {}, r.nome), el('p', {}, r.ideia), tab,
    el('div', { className: 'como-opcoes' }, el('button', { onclick: () => void tocar(cartao, r.passos, 0.5) }, icone('som'), 'Devagar'), el('button', { onclick: () => void tocar(cartao, [...r.passos, ...r.passos], 0.25) }, icone('som'), 'No ritmo, duas vezes')))
  return cartao
}
