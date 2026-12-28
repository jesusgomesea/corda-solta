// Braço, acorde, pauta, batida e cifras, em SVG e HTML.
import { el } from '../dom'
import type { Figura, Marca } from './exercicios'
import type { Forma, Lugar } from './musica'

type Atributos = Record<string, string | number | undefined>
function svg(tag: string, a: Atributos = {}, ...filhos: (Node | string)[]): SVGElement {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag)
  for (const [k, v] of Object.entries(a)) if (v !== undefined) e.setAttribute(k, String(v))
  e.append(...filhos)
  return e
}
const BOLINHAS = [3, 5, 7, 9, 12]

/** O braço deitado, com a 1ª corda em cima, como na tablatura. Na tela estreita ele rola para o lado, já parado onde interessa.
    Com `corda`, só ela vale: a casa inteira vira alvo, para o dedo não precisar acertar uma linha fina. */
export function braco(o: { marcas: Marca[]; de?: number; ate?: number; corda?: number; aoClicar?: (l: Lugar) => void }): HTMLElement {
  const de = o.de ?? 0, ate = o.ate ?? 12
  const casas = ate - de + (de === 0 ? 0 : 1)
  const C = 58, L = 32, X = 52, Y = 20
  const larg = X + casas * C + 12, alt = Y + 5 * L + 40
  /** Centro da casa. A solta fica antes do capo. */
  const x = (casa: number) => (casa === 0 ? X - 26 : X + (casa - Math.max(1, de)) * C + C / 2)
  const y = (corda: number) => Y + (corda - 1) * L
  const g = svg('svg', { class: 'braco', style: `--largura:${larg}px`, viewBox: `0 0 ${larg} ${alt}`, role: 'group', 'aria-label': o.marcas.length ? `Braço: ${o.marcas.slice(0, 12).map((m) => `${m.corda}ª corda, ${m.casa ? `casa ${m.casa}` : 'solta'}`).join('; ')}` : 'Braço do instrumento' })
  for (let i = 0; i <= casas; i++) g.append(svg('line', { class: i === 0 && de === 0 ? 'capo' : 'traste', x1: X + i * C, x2: X + i * C, y1: Y, y2: Y + 5 * L }))
  for (const b of BOLINHAS) if (b >= Math.max(1, de) && b <= ate) { g.append(svg('text', { class: 'numero', x: x(b), y: alt - 8 }, String(b))); for (const dy of b === 12 ? [1.5, 3.5] : [2.5]) g.append(svg('circle', { class: 'bolinha', cx: x(b), cy: Y + dy * L, r: 5 })) }
  for (let c = 1; c <= 6; c++) g.append(svg('line', { class: `corda${o.corda && o.corda !== c ? ' longe' : ''}`, x1: X, x2: X + casas * C, y1: y(c), y2: y(c), 'stroke-width': (o.corda === c ? 2.5 : 0.8) + c * 0.32 }))
  for (const m of o.marcas) g.append(svg('g', { class: `marca${m.forte ? ' forte' : ''}` }, svg('circle', { cx: x(m.casa), cy: y(m.corda), r: 14 }), svg('text', { x: x(m.casa), y: y(m.corda) + 4.5, class: (m.texto?.length ?? 0) > 3 ? 'pequeno' : '' }, m.texto ?? '')))
  if (o.aoClicar) for (const corda of o.corda ? [o.corda] : [1, 2, 3, 4, 5, 6]) for (let casa = de; casa <= ate; casa++) {
    const alvo = svg('rect', { class: 'alvo', x: casa === 0 ? 2 : x(casa) - C / 2, y: o.corda ? 0 : y(corda) - L / 2, width: casa === 0 ? X - 4 : C, height: o.corda ? alt : L, 'data-lugar': `${corda}-${casa}`, role: 'button', tabindex: 0, 'aria-label': `${corda}ª corda, ${casa ? `casa ${casa}` : 'solta'}` })
    alvo.addEventListener('click', () => o.aoClicar!({ corda, casa }))
    alvo.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') { e.stopPropagation(); o.aoClicar!({ corda, casa }) } })
    g.append(alvo)
  }
  const caixa = el('div', { className: 'rolavel' }, g), dica = el('small', { className: 'rolavel-dica', hidden: true }, 'Arraste para o lado para ver o resto do braço.')
  const inteiro = el('div', { className: 'braco-inteiro' }, caixa, dica)
  requestAnimationFrame(() => {
    if (caixa.scrollWidth <= caixa.clientWidth + 1) return
    dica.hidden = false
    if ((inteiro.parentElement as HTMLElement | null)?.dataset.fixo || !o.marcas.length) return
    const alvo = o.marcas.filter((m) => m.forte), lista = alvo.length === 1 ? alvo : o.marcas
    const meio = lista.reduce((s, m) => s + x(m.casa), 0) / lista.length / larg
    // Com notas pelo braço todo, começar do capo é mais natural.
    if (lista.length < 8) caixa.scrollLeft = meio * caixa.scrollWidth - caixa.clientWidth / 2
  })
  return inteiro
}

/** Acorde em pé, com a 6ª corda à esquerda. Com `aoClicar`, a linha de cima (casa 0) alterna solta e abafada. */
export function acorde(forma: Forma, o: { nome?: string; aoClicar?: (corda: number, casa: number) => void } = {}): SVGElement {
  const presas = forma.filter((c) => c > 0), maior = Math.max(0, ...presas)
  const base = maior > 5 ? Math.min(...presas) : 1
  const LINHAS = 5, C = 30, L = 34, X = 28, Y = o.nome ? 66 : 38
  const g = svg('svg', { class: 'diagrama', viewBox: `0 0 ${X * 2 + 5 * C} ${Y + LINHAS * L + 10}`, role: 'group', 'aria-label': `Acorde${o.nome ? ` ${o.nome}` : ''}: ${forma.map((c) => (c < 0 ? 'não soa' : c)).join(', ')}` })
  if (o.nome) g.append(svg('text', { class: 'nome', x: X + 2.5 * C, y: 28 }, o.nome))
  for (let i = 0; i <= LINHAS; i++) g.append(svg('line', { class: i === 0 && base === 1 ? 'capo' : 'traste', x1: X, x2: X + 5 * C, y1: Y + i * L, y2: Y + i * L }))
  for (let i = 0; i < 6; i++) g.append(svg('line', { class: 'corda', x1: X + i * C, x2: X + i * C, y1: Y, y2: Y + LINHAS * L }))
  if (base > 1) g.append(svg('text', { class: 'numero', x: X - 16, y: Y + L / 2 + 5 }, `${base}ª`))
  forma.forEach((casa, i) => {
    if (casa <= 0) g.append(svg('text', { class: 'solta', x: X + i * C, y: Y - 10 }, casa < 0 ? '×' : '○'))
    else g.append(svg('circle', { class: 'dedo', cx: X + i * C, cy: Y + (casa - base + 0.5) * L, r: 11 }))
  })
  if (o.aoClicar) for (let i = 0; i < 6; i++) for (let casa = 0; casa <= LINHAS; casa++) {
    const alvo = svg('rect', { class: 'alvo', x: X + i * C - C / 2, y: casa ? Y + (casa - 1) * L : Y - 32, width: C, height: casa ? L : 32, 'data-casa': `${6 - i}-${casa}` })
    alvo.addEventListener('click', () => o.aoClicar!(6 - i, casa))
    g.append(alvo)
  }
  return g
}

function pauta(passo: number): SVGElement {
  const L = 16, Y = 40, y = Y + 4 * L - passo * (L / 2)
  const g = svg('svg', { class: 'pauta', viewBox: '0 0 260 150', role: 'img', 'aria-label': 'Uma nota na pauta, em clave de Sol' })
  for (let i = 0; i < 5; i++) g.append(svg('line', { class: 'traste', x1: 10, x2: 250, y1: Y + i * L, y2: Y + i * L }))
  // A clave é um traço simples em volta da linha do Sol, a segunda de baixo.
  g.append(svg('path', { class: 'clave', d: 'M50 92C44 92 43 82 51 81C61 80 64 96 52 99C36 102 30 84 40 72C48 62 60 52 57 36C56 27 50 28 48 38C46 50 54 90 56 112C57 122 44 124 43 115' }))
  g.append(svg('ellipse', { class: 'nota', cx: 150, cy: y, rx: 10.5, ry: 7.6, transform: `rotate(-18 150 ${y})` }), svg('line', { class: 'haste', x1: passo < 4 ? 160 : 140, x2: passo < 4 ? 160 : 140, y1: y, y2: passo < 4 ? y - 50 : y + 50 }))
  return g
}

const SETAS: Record<string, string> = { D: '↓', U: '↑', '·': '·', X: '×', P: 'P' }
export function batida(toques: string, contagem: string[]): HTMLElement {
  return el('div', { className: 'batida', role: 'img', 'aria-label': `Batida: ${[...toques].map((t) => ({ D: 'baixo', U: 'cima', '·': 'passa', X: 'abafado', P: 'só o baixo' })[t]).join(', ')}` },
    ...[...toques].map((t, i) => el('span', { className: t === '·' ? 'passa' : '' }, el('b', {}, SETAS[t]), el('small', {}, contagem[i] ?? ''))))
}
export function desenhar(f: Figura): Node {
  switch (f.tipo) {
    case 'braco': return braco(f)
    case 'acorde': return acorde(f.forma, { nome: f.nome })
    case 'pauta': return pauta(f.passo)
    case 'batida': return batida(f.toques, f.contagem)
    case 'cifras': return el('div', { className: 'cifras' }, ...f.itens.map((x) => el('span', {}, el('b', {}, x.cifra), x.grau && el('small', {}, x.grau))))
  }
}
