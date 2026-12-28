// Perguntas dentro da janela, no lugar das caixas do sistema.
import { el } from './dom'

export const temDialogo = () => document.querySelector('dialog[open]') !== null

/** Abre um quadro por cima da tela. Esc ou um clique fora fecham. */
export function abrirQuadro(titulo: string, ...conteudo: (Node | string)[]): HTMLDialogElement {
  const quadro = el('dialog', { className: 'quadro', 'aria-label': titulo, onclick: (e: MouseEvent) => { if (e.target === quadro) quadro.close() } },
    el('div', { className: 'quadro-corpo' }, el('h2', {}, titulo), ...conteudo))
  quadro.addEventListener('close', () => quadro.remove())
  document.body.append(quadro)
  quadro.showModal()
  return quadro
}

/** O texto do botão diz o que vai acontecer. Fechar sem escolher é o mesmo que cancelar. */
export function perguntar(o: { titulo: string; texto: string; sim: string; perigo?: boolean }): Promise<boolean> {
  return new Promise((ok) => {
    let resposta = false
    const nao = el('button', { onclick: () => quadro.close() }, 'Cancelar')
    const quadro = abrirQuadro(o.titulo, el('p', {}, o.texto), el('div', { className: 'fila quadro-acoes' }, nao,
      el('button', { className: o.perigo ? 'perigo' : 'principal', onclick: () => { resposta = true; quadro.close() } }, o.sim)))
    quadro.addEventListener('close', () => ok(resposta))
    if (o.perigo) nao.focus() // Enter sem ler não pode apagar nada
  })
}

/** Devolve o texto sem espaços nas pontas, ou null se a pessoa desistiu. */
export function pedirTexto(o: { titulo: string; rotulo: string; valor: string; sim: string; maximo: number }): Promise<string | null> {
  return new Promise((ok) => {
    let resposta: string | null = null
    const campo = el('input', { value: o.valor, 'aria-label': o.rotulo, maxLength: o.maximo })
    const form = el('form', { onsubmit: (e: Event) => {
      e.preventDefault()
      const v = campo.value.trim()
      if (!v) return campo.focus()
      resposta = v
      quadro.close()
    } }, campo, el('div', { className: 'fila quadro-acoes' },
      el('button', { type: 'button', onclick: () => quadro.close() }, 'Cancelar'), el('button', { className: 'principal' }, o.sim)))
    const quadro = abrirQuadro(o.titulo, form)
    quadro.addEventListener('close', () => ok(resposta))
    campo.select()
  })
}
