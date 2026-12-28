// Braço, acorde, pauta, batida e cifras, em SVG e HTML.
import { el } from '../dom'
import type { Figura, Marca, MarcaTecla } from './exercicios'
import { SOLTAS, ehPreta, nomeDoMidi, type Forma, type Lugar } from './musica'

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
export function braco(o: { marcas: Marca[]; de?: number; ate?: number; corda?: number; soltas?: number[]; aoClicar?: (l: Lugar) => void }): HTMLElement {
  const de = o.de ?? 0, ate = o.ate ?? 12
  const casas = ate - de + (de === 0 ? 0 : 1), n = (o.soltas ?? SOLTAS).length
  const C = 58, L = o.aoClicar && !o.corda ? 46 : 32, X = 52, Y = 20 // com todas as cordas valendo, cada uma precisa caber no dedo
  const larg = X + casas * C + 12, alt = Y + (n - 1) * L + 40
  /** Centro da casa. A solta fica antes do capo. */
  const x = (casa: number) => (casa === 0 ? X - 26 : X + (casa - Math.max(1, de)) * C + C / 2)
  const y = (corda: number) => Y + (corda - 1) * L
  const g = svg('svg', { class: 'braco', style: `--largura:${larg}px`, viewBox: `0 0 ${larg} ${alt}`, role: 'group', 'aria-label': o.marcas.length ? `Braço: ${o.marcas.slice(0, 12).map((m) => `${m.corda}ª corda, ${m.casa ? `casa ${m.casa}` : 'solta'}`).join('; ')}` : 'Braço do instrumento' })
  for (let i = 0; i <= casas; i++) g.append(svg('line', { class: i === 0 && de === 0 ? 'capo' : 'traste', x1: X + i * C, x2: X + i * C, y1: Y, y2: Y + (n - 1) * L }))
  for (const b of BOLINHAS) if (b >= Math.max(1, de) && b <= ate) { g.append(svg('text', { class: 'numero', x: x(b), y: alt - 8 }, String(b))); for (const dy of b === 12 ? [n / 2 - 1.5, n / 2 + 0.5] : [n / 2 - 0.5]) g.append(svg('circle', { class: 'bolinha', cx: x(b), cy: Y + dy * L, r: 5 })) }
  for (let c = 1; c <= n; c++) g.append(svg('line', { class: `corda${o.corda && o.corda !== c ? ' longe' : ''}`, x1: X, x2: X + casas * C, y1: y(c), y2: y(c), 'stroke-width': (o.corda === c ? 2.5 : 0.8) + c * (o.soltas ? 0.6 : 0.32) }))
  for (const m of o.marcas) g.append(svg('g', { class: `marca${m.forte ? ' forte' : ''}`, 'data-nota': `${m.corda}-${m.casa}` }, svg('circle', { cx: x(m.casa), cy: y(m.corda), r: 14 }), svg('text', { x: x(m.casa), y: y(m.corda) + 4.5, class: (m.texto?.length ?? 0) > 3 ? 'pequeno' : '' }, m.texto ?? '')))
  if (o.aoClicar) for (const corda of o.corda ? [o.corda] : Array.from({ length: n }, (_, i) => i + 1)) for (let casa = de; casa <= ate; casa++) {
    const alvo = svg('rect', { class: 'alvo', x: casa === 0 ? 2 : x(casa) - C / 2, y: o.corda ? 0 : y(corda) - L / 2, width: casa === 0 ? X - 4 : C, height: o.corda ? alt : L, 'data-lugar': `${corda}-${casa}`, role: 'button', tabindex: 0, 'aria-label': `${corda}ª corda, ${casa ? `casa ${casa}` : 'solta'}` })
    alvo.addEventListener('click', () => o.aoClicar!({ corda, casa }))
    alvo.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') { e.stopPropagation(); o.aoClicar!({ corda, casa }) } })
    g.append(alvo)
  }
  const fortes = o.marcas.filter((m) => m.forte), lista = fortes.length === 1 ? fortes : o.marcas
  // Com notas pelo braço todo, começar do capo é mais natural.
  return rolavel(g, lista.length && lista.length < 8 ? lista.reduce((s, m) => s + x(m.casa), 0) / lista.length / larg : null, 'Arraste para o lado para ver o resto do braço.')
}
/** Caixa que rola para o lado, já parada em `meio` (de 0 a 1). `data-fixo`, em quem a contém, desliga isso. */
function rolavel(g: SVGElement, meio: number | null, aviso: string): HTMLElement {
  const caixa = el('div', { className: 'rolavel' }, g), dica = el('small', { className: 'rolavel-dica', hidden: true }, aviso)
  const inteiro = el('div', { className: 'braco-inteiro' }, caixa, dica)
  requestAnimationFrame(() => {
    if (caixa.scrollWidth <= caixa.clientWidth + 1) return
    dica.hidden = false
    if (meio !== null && !(inteiro.parentElement as HTMLElement | null)?.dataset.fixo) caixa.scrollLeft = meio * caixa.scrollWidth - caixa.clientWidth / 2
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

function pauta(passo: number, clave: 'sol' | 'fa' = 'sol'): SVGElement {
  const L = 16, Y = 44, y = Y + 4 * L - passo * (L / 2)
  const g = svg('svg', { class: 'pauta', viewBox: '0 0 260 158', role: 'img', 'aria-label': `Uma nota na pauta, em clave de ${clave === 'sol' ? 'Sol' : 'Fá'}` })
  for (let i = 0; i < 5; i++) g.append(svg('line', { class: 'traste', x1: 10, x2: 250, y1: Y + i * L, y2: Y + i * L }))
  // Linhas a mais, fora das cinco.
  for (let p = -2; p >= passo; p -= 2) g.append(svg('line', { class: 'traste', x1: 132, x2: 168, y1: Y + 4 * L - p * (L / 2), y2: Y + 4 * L - p * (L / 2) }))
  for (let p = 10; p <= passo; p += 2) g.append(svg('line', { class: 'traste', x1: 132, x2: 168, y1: Y + 4 * L - p * (L / 2), y2: Y + 4 * L - p * (L / 2) }))
  // A clave de Sol enrola na 2ª linha; os dois pontos da de Fá cercam a 4ª.
  if (clave === 'sol') g.append(svg('path', { class: 'clave', transform: 'translate(0 4)', d: 'M50 92C44 92 43 82 51 81C61 80 64 96 52 99C36 102 30 84 40 72C48 62 60 52 57 36C56 27 50 28 48 38C46 50 54 90 56 112C57 122 44 124 43 115' }))
  else g.append(svg('circle', { class: 'ponto', cx: 36, cy: Y + L, r: 5 }), svg('path', { class: 'clave', d: `M36 ${Y + L}C32 ${Y + 2} 44 ${Y - 3} 52 ${Y + 1}C70 ${Y + 10} 62 ${Y + 44} 30 ${Y + 56}` }), svg('circle', { class: 'ponto', cx: 72, cy: Y + L / 2, r: 3.4 }), svg('circle', { class: 'ponto', cx: 72, cy: Y + L * 1.5, r: 3.4 }))
  g.append(svg('ellipse', { class: 'nota', cx: 150, cy: y, rx: 10.5, ry: 7.6, transform: `rotate(-18 150 ${y})` }), svg('line', { class: 'haste', x1: passo < 4 ? 160 : 140, x2: passo < 4 ? 160 : 140, y1: y, y2: passo < 4 ? y - 50 : y + 50 }))
  return g
}

/** Teclado de `de` a `ate`, que devem ser teclas brancas. Na tela estreita ele rola, como o braço. */
export function teclas(o: { marcas: MarcaTecla[]; de?: number; ate?: number; /** Escreve onde está o Dó central. */ guia?: boolean; aoTocar?: (midi: number) => void }): HTMLElement {
  const de = o.de ?? 60, ate = o.ate ?? 72, L = 46, A = 168, brancas: number[] = [], pretas: number[] = []
  for (let m = de; m <= ate; m++) (ehPreta(m) ? pretas : brancas).push(m)
  const larg = brancas.length * L + 4, marca = new Map(o.marcas.map((m) => [m.midi, m]))
  const x = (m: number) => (ehPreta(m) ? 2 + brancas.indexOf(m - 1) * L + L - 15 : 2 + brancas.indexOf(m) * L)
  const g = svg('svg', { class: 'teclas', style: `--largura:${larg}px`, viewBox: `0 0 ${larg} ${A + 6}`, role: 'group', 'aria-label': `Teclado${o.marcas.length ? `: ${o.marcas.map((m) => nomeDoMidi(m.midi)).join(', ')}` : ''}` })
  for (const lista of [brancas, pretas]) for (const m of lista) {
    const preta = lista === pretas, w = preta ? 30 : L, h = preta ? 104 : A, k = marca.get(m)
    const t = svg('g', { class: `tecla ${preta ? 'preta' : 'branca'}${k ? (k.forte === false ? ' marcada fraca' : ' marcada') : ''}` }, svg('rect', { x: x(m), y: 2, width: w, height: h, rx: 4 }))
    if (k) t.append(svg('circle', { class: 'pino', cx: x(m) + w / 2, cy: h - 20, r: 13 }), svg('text', { x: x(m) + w / 2, y: h - 15.500 }, k.texto ?? ''))
    // O Dó central é a referência de quem está começando.
    else if (m === 60 && o.guia !== false) t.append(svg('text', { class: 'numero', x: x(m) + w / 2, y: h - 10 }, 'Dó'))
    if (o.aoTocar) {
      t.setAttribute('data-midi', String(m)); t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-label', `${nomeDoMidi(m)}${m === 60 ? ' central' : ''}`)
      t.classList.add('viva')
      t.addEventListener('click', () => o.aoTocar!(m))
      t.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') { e.stopPropagation(); o.aoTocar!(m) } })
    }
    g.append(t)
  }
  return rolavel(g, o.marcas.length ? o.marcas.reduce((s, m) => s + x(m.midi), 0) / o.marcas.length / larg : null, 'Arraste para o lado para ver o resto do teclado.')
}
const SETAS: Record<string, string> = { D: '↓', U: '↑', '·': '·', X: '×', P: 'P', T: '●' }
export function batida(toques: string, contagem: string[]): HTMLElement {
  return el('div', { className: 'batida', role: 'img', 'aria-label': `Batida: ${[...toques].map((t) => ({ D: 'baixo', U: 'cima', '·': 'passa', X: 'abafado', P: 'só o baixo', T: 'toque' })[t]).join(', ')}` },
    ...[...toques].map((t, i) => el('span', { className: t === '·' ? 'passa' : '' }, el('b', {}, SETAS[t]), el('small', {}, contagem[i] ?? ''))))
}
export function desenhar(f: Figura): Node {
  switch (f.tipo) {
    case 'braco': return braco(f)
    case 'tab': return tablatura(f.passos, f.soltas)
    case 'acorde': return acorde(f.forma, { nome: f.nome })
    case 'pauta': return pauta(f.passo, f.clave)
    case 'teclas': return teclas(f)
    case 'batida': return batida(f.toques, f.contagem)
    case 'cifras': return el('div', { className: 'cifras' }, ...f.itens.map((x) => el('span', {}, el('b', {}, x.cifra), x.grau && el('small', {}, x.grau))))
  }
}

/** Tablatura: a 1ª corda em cima, uma coluna por nota. Silêncio é uma coluna vazia. */
export function tablatura(passos: (Lugar | null)[], soltas?: number[]): HTMLElement {
  const nomes = soltas ? soltas.map((m) => nomeDoMidi(m, true)) : [...'eBGDAE'], n = nomes.length
  const C = 34, L = 20, X = 30, Y = 16, larg = X + passos.length * C + 10
  const g = svg('svg', { class: 'tab', 'data-colunas': passos.length, style: `--largura:${larg}px`, viewBox: `0 0 ${larg} ${Y + (n - 1) * L + 16}`, role: 'img', 'aria-label': `Tablatura: ${passos.map((p) => (p ? `${p.corda}ª corda ${p.casa ? `casa ${p.casa}` : 'solta'}` : 'silêncio')).join(', ')}` })
  for (let c = 1; c <= n; c++) g.append(svg('line', { class: 'corda', x1: X - 8, x2: larg - 4, y1: Y + (c - 1) * L, y2: Y + (c - 1) * L, 'stroke-width': 1 }), svg('text', { class: 'numero', x: 9, y: Y + (c - 1) * L + 5 }, nomes[c - 1]))
  passos.forEach((p, i) => {
    if (!p) return
    const x = X + i * C + C / 2 - 4, y = Y + (p.corda - 1) * L
    g.append(svg('g', { class: 'casa-tab', 'data-coluna': i }, svg('rect', { x: x - 11, y: y - 10, width: 22, height: 20, rx: 4 }), svg('text', { x, y: y + 5 }, String(p.casa))))
  })
  return rolavel(g, null, 'Arraste para o lado para ver o resto.')
}

/** No celular a figura é mais larga que a tela: leva para a vista a nota que está soando. */
function acompanhar(e: Element) {
  const r = e.closest<HTMLElement>('.rolavel')
  if (!r) return
  const a = e.getBoundingClientRect(), b = r.getBoundingClientRect()
  if (a.left < b.left + 8) r.scrollLeft -= b.left - a.left + b.width / 3
  else if (a.right > b.right - 8) r.scrollLeft += a.right - b.right + b.width / 3
}

/** Acende cada nota quando ela soa, no braço e na tablatura. Para sozinho se o som for calado ou a figura sair da tela. */
export function acender(dentro: HTMLElement, passos: (Lugar | null)[], quando: number[], sons: { ctx: AudioContext; vez: number }) {
  const vez = sons.vez, limpar = () => dentro.querySelectorAll('.soando').forEach((e) => e.classList.remove('soando'))
  let ultimo = -1
  limpar()
  if (!quando.length) return
  const colunas = Number(dentro.querySelector<SVGElement>('[data-colunas]')?.dataset.colunas ?? 0)
  function quadro() {
    if (!dentro.isConnected || sons.vez !== vez) return limpar()
    const t = sons.ctx.currentTime - (sons.ctx.outputLatency || 0), i = quando.findLastIndex((x) => x <= t)
    if (i !== ultimo) {
      ultimo = i; limpar()
      const p = passos[i]
      if (p) {
        // Na volta da escala, a tablatura é a mesma lida de trás para a frente; no riff repetido, começa de novo.
        const col = !colunas ? -1 : i < colunas ? i : passos.length === colunas * 2 - 1 ? 2 * colunas - 2 - i : i % colunas
        for (const e of dentro.querySelectorAll(`[data-nota="${p.corda}-${p.casa}"], [data-coluna="${col}"]`)) { e.classList.add('soando'); acompanhar(e) }
      }
    }
    if (t < quando[quando.length - 1] + 0.7) requestAnimationFrame(quadro); else limpar()
  }
  requestAnimationFrame(quadro)
}

/** Desenho da figura, pela duração em colcheias: cabeça, haste, bandeirola e ponto. */
export function figuraMusical(dura: number): SVGElement {
  const g = svg('svg', { class: 'figura-musical', viewBox: '0 0 30 40', 'aria-hidden': 'true' }), oca = dura >= 4
  g.append(svg('ellipse', { cx: 11, cy: 31, rx: 6.5, ry: 4.6, transform: 'rotate(-18 11 31)', fill: oca ? 'none' : 'currentColor', stroke: 'currentColor', 'stroke-width': 2.4 }))
  if (dura !== 8) g.append(svg('line', { x1: 17.4, x2: 17.4, y1: 29, y2: 5, stroke: 'currentColor', 'stroke-width': 2.2 }))
  if (dura === 1) g.append(svg('path', { d: 'M17.4 5c1 6 8 7 6 15', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4 }))
  if (dura === 3 || dura === 6) g.append(svg('circle', { cx: 24, cy: 30, r: 2.3, fill: 'currentColor' }))
  return g
}
