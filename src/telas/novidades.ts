// O que mudou no site, do mais novo para o mais antigo.
import { el, guardar, lerGuardado } from '../dom'
import { quantasNovas, type Novidade } from '../novidades'

declare const NOVIDADES: Novidade[]
const LISTA = NOVIDADES

/** Quem chega pela primeira vez não tem nada atrasado para ver. */
export function novidadesPorVer(): number {
  const vista = lerGuardado<string | null>('novidadeVista', null)
  // Quem já estudava antes de existir esta aba é avisado de que ela chegou.
  if (vista === null && LISTA.length) { if (lerGuardado<unknown>('estudo', null)) return 1; guardar('novidadeVista', LISTA[0].id) }
  return quantasNovas(LISTA, vista)
}
export function telaNovidades(aoVer: () => void) {
  const elemento = el('div', { className: 'tela novidades' })
  function atualizar() {
    const novas = novidadesPorVer(), dias = [...new Set(LISTA.map((n) => n.dia))]
    elemento.replaceChildren(el('h1', {}, 'Novidades'), el('p', {}, 'O que entrou, melhorou ou foi corrigido no Corda Solta.'),
      ...dias.map((dia) => el('section', {}, el('h2', {}, new Date(`${dia}T12:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })),
        ...LISTA.map((n, i) => [n, i] as const).filter(([n]) => n.dia === dia).map(([n, i]) => el('article', { className: i < novas ? 'nova' : '' }, el('small', {}, i < novas ? `${n.tipo} · ainda não vista` : n.tipo), el('h3', {}, n.titulo), ...n.texto.split('\n').filter(Boolean).map((t) => el('p', {}, t)))))),
      ...(LISTA.length ? [] : [el('p', {}, 'Nada por aqui ainda.')]))
    if (LISTA.length) guardar('novidadeVista', LISTA[0].id)
    aoVer()
  }
  return { elemento, atualizar }
}
