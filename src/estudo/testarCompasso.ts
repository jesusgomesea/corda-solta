// Um compasso para mexer: a pessoa enche a caixa com figuras, ouve e bate junto. Não vale nota. Igual no site e no gravador.
import { abrirQuadro } from '../dialogo'
import { el } from '../dom'
import { icone } from '../icones'
import { FIGURAS, FORMULAS, cheio, cliquesDo, falta, figuraDe, naoCabe, notasDo, segundosDaColcheia, situacao, tamanho, type Bloco, type Formula } from './compasso'
import { figuraMusical } from './desenhos'
import { conferirRitmo } from './ritmo'
import type { Sons } from './som'

const VELOCIDADES = [[60, 'Devagar'], [84, 'Médio'], [112, 'Rápido']] as const

export function testarCompasso(sons: () => Sons): HTMLElement {
  let f: Formula = FORMULAS[2], blocos: Bloco[] = [{ dura: 4 }], silencio = false, bpm: number = VELOCIDADES[0][0]
  /** O que está acontecendo, e com que pedido de som: se outro som tomar o lugar, isto acaba. */
  let tocando: { modo: 'ouvir' | 'bater'; zero: number; fim: number; vez: number; batidos: number[] } | null = null
  const caixa = el('div', { className: 'compasso' }), estado = el('p', { className: 'compasso-estado', role: 'status' })
  const alvo = el('button', { className: 'bater', hidden: true, onpointerdown: (x: PointerEvent) => bater(x.timeStamp), onkeydown: (k: KeyboardEvent) => { if (k.key !== ' ' && k.key !== 'Enter') return; k.preventDefault(); k.stopPropagation(); if (!k.repeat) bater(k.timeStamp) } }, 'Bater')
  const mudar = (novos: Bloco[]) => { parar(); blocos = novos; desenhar() }
  const grupo = <T extends string | number>(nome: string, opcoes: readonly (readonly [T, string])[], atual: T, mudou: (v: T) => void) => el('div', { className: 'segmentos', role: 'group', 'aria-label': nome }, ...opcoes.map(([v, t]) => el('button', { 'aria-pressed': String(v === atual), onclick: () => { parar(); mudou(v); desenhar() } }, t)))

  function desenhar(texto = situacao(f, blocos)) {
    let em = 0
    const resto = falta(f, blocos), fila = blocos.map((b, i) => {
      const de = em; em += b.dura
      const nome = `${b.silencio ? 'Silêncio' : figuraDe(b.dura).nome}, ${tamanho(f, b.dura)}`
      return el('button', { className: `compasso-bloco${b.silencio ? ' silencio' : ''}`, 'data-de': de, 'data-ate': em, style: `grid-column:span ${b.dura}`, title: 'Tirar', 'aria-label': `${nome}. Tirar`, onclick: () => mudar(blocos.filter((_, k) => k !== i)) }, b.silencio ? '–' : figuraMusical(b.dura))
    })
    caixa.replaceChildren(
      grupo('Compasso', FORMULAS.map((x) => [x.id, x.id] as const), f.id, (id) => { f = FORMULAS.find((x) => x.id === id)!; while (cheio(blocos) > f.colcheias) blocos = blocos.slice(0, -1) }),
      el('p', {}, f.diz),
      el('div', { className: 'compasso-caixa', style: `--partes:${f.colcheias}` }, ...fila,
        resto > 0 && el('span', { className: 'compasso-vazio', style: `grid-column:span ${resto}` }, tamanho(f, resto)),
        ...f.contagem.map((c, i) => el('small', { className: `${f.fortes.includes(i) ? 'forte' : ''}${i % f.parte ? ' meio' : ''}`, 'data-parte': i }, c))),
      estado,
      el('div', { className: 'como-opcoes' },
        el('button', { className: 'principal', 'data-compasso': 'ouvir', onclick: () => void comecar('ouvir') }, icone('som'), 'Ouvir'),
        el('button', { 'data-compasso': 'bater', onclick: () => void comecar('bater') }, 'Bater junto'),
        el('button', { 'data-compasso': 'exemplo', onclick: () => mudar(f.pronto.map((dura) => ({ dura }))) }, 'Ver um exemplo'),
        el('button', { onclick: () => mudar([]) }, 'Esvaziar')),
      alvo,
      el('div', { className: 'compasso-figuras', role: 'group', 'aria-label': 'Figuras para pôr no compasso' }, ...FIGURAS.map((x) => el('button', { 'data-figura': x.dura, className: x.dura > resto ? 'grande' : '', onclick: () => {
        const nao = naoCabe(f, blocos, x.dura)
        if (nao) { parar(); estado.textContent = nao; return }
        mudar([...blocos, { dura: x.dura, silencio }])
      } }, silencio ? '–' : figuraMusical(x.dura), el('span', {}, el('b', {}, x.nome), el('small', {}, tamanho(f, x.dura)))))),
      el('div', { className: 'como-opcoes' }, grupo('Som ou silêncio', [[0, 'Pôr som'], [1, 'Pôr silêncio']] as const, silencio ? 1 : 0, (v) => { silencio = v === 1 }), grupo('Velocidade', VELOCIDADES, bpm, (v) => { bpm = v })))
    estado.textContent = texto
  }
  function parar(texto?: string) {
    if (tocando) { const s = sons(); if (s.vez === tocando.vez) s.parar() }
    tocando = null; alvo.hidden = true
    caixa.querySelectorAll('.soando').forEach((x) => x.classList.remove('soando'))
    const b = caixa.querySelector('[data-compasso=ouvir]'); if (b) b.lastChild!.textContent = 'Ouvir'
    estado.textContent = texto ?? situacao(f, blocos)
  }
  async function comecar(modo: 'ouvir' | 'bater') {
    const jaOuvia = tocando?.modo === 'ouvir' && modo === 'ouvir'
    parar()
    if (jaOuvia) return
    if (!blocos.some((b) => !b.silencio)) { estado.textContent = 'Ponha pelo menos uma figura com som.'; return }
    const s = sons(), volta = segundosDaColcheia(f, bpm) * f.colcheias, entrada = modo === 'bater' ? 1 : 0, voltas = modo === 'bater' ? 2 : 4
    const inicio = await s.compasso(modo === 'ouvir' ? notasDo(f, blocos, bpm, voltas) : [], cliquesDo(f, bpm, voltas + entrada))
    if (inicio === null) return
    if (!caixa.isConnected) { s.parar(); return }
    tocando = { modo, zero: inicio + entrada * volta, fim: inicio + (entrada + voltas) * volta, vez: s.vez, batidos: [] }
    if (modo === 'bater') { alvo.hidden = false; alvo.scrollIntoView({ block: 'nearest' }) }
    else { caixa.querySelector('[data-compasso=ouvir]')!.lastChild!.textContent = 'Parar'; estado.textContent = 'O clique mais agudo é o tempo forte. Ouça a volta recomeçar nele.' }
    requestAnimationFrame(quadro)
  }
  function quadro() {
    const t = tocando
    if (!t) return
    const s = sons()
    if (!caixa.isConnected) { if (s.vez === t.vez) s.parar(); tocando = null; return }
    if (s.vez !== t.vez) return parar()
    const agora = s.ctx.currentTime - (s.ctx.outputLatency || 0), c = segundosDaColcheia(f, bpm), parte = Math.floor((agora - t.zero) / c + 1e-6), onde = ((parte % f.colcheias) + f.colcheias) % f.colcheias
    if (agora >= t.fim + (t.modo === 'bater' ? 0.2 : 0)) return t.modo === 'bater' ? avaliar(t.batidos) : parar()
    caixa.querySelectorAll<HTMLElement>('[data-parte]').forEach((x) => x.classList.toggle('soando', Number(x.dataset.parte) === onde && agora < t.fim))
    caixa.querySelectorAll<HTMLElement>('.compasso-bloco').forEach((x) => x.classList.toggle('soando', parte >= 0 && agora < t.fim && onde >= Number(x.dataset.de) && onde < Number(x.dataset.ate)))
    if (t.modo === 'bater') { const diz = parte < 0 ? 'Prepare-se: um compasso de contagem…' : 'Agora! Bata no começo de cada figura.'; if (estado.textContent !== diz) estado.textContent = diz }
    requestAnimationFrame(quadro)
  }
  function bater(quando: number) {
    if (tocando?.modo !== 'bater') return
    const s = sons()
    tocando.batidos.push(s.ctx.currentTime - (performance.now() - quando) / 1000 - (s.ctx.outputLatency || 0) - tocando.zero)
    alvo.classList.add('batido'); setTimeout(() => alvo.classList.remove('batido'), 90)
  }
  function avaliar(batidos: number[]) {
    const n = conferirRitmo(notasDo(f, blocos, bpm, 2).map((x) => x.em), batidos)
    parar(n.certo ? `Isso! ${Math.round(n.acerto * 100)}% no tempo. Troque uma figura e tente de novo.` : !batidos.length ? 'Não ouvi nenhuma batida. Toque no botão grande quando cada figura começar.' : n.sobraram > n.faltaram ? 'Você bateu mais vezes do que há figuras. Uma figura longa leva uma batida só.' : 'Quase. Aperte Ouvir, repare onde cada figura começa e tente de novo.')
  }
  desenhar()
  return caixa
}

export function abrirCompasso(sons: () => Sons) {
  const q = abrirQuadro('Teste um compasso', el('p', {}, 'O compasso é uma caixa de tempo que se repete. Encha com as figuras e ouça. Aqui não há resposta errada.'), testarCompasso(sons), el('div', { className: 'fila quadro-acoes' }, el('button', { onclick: () => q.close() }, 'Fechar')))
  q.classList.add('quadro-aula')
}
