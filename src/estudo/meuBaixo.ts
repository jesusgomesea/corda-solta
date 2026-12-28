// "Meu baixo": quantas cordas, que afinação, e o afinador. Igual no site e no gravador.
import { abrirQuadro } from '../dialogo'
import { el, guardar, lerGuardado } from '../dom'
import { icone } from '../icones'
import { acharFrequencia, cordaDe, cordasDe, notaDe } from './afinador'
import * as A from './ajusteBaixo'
import type { Ouvido } from './ouvido'
import type { Sons } from './som'

/** Lê a escolha guardada. `padrao` é o que vale para quem nunca escolheu. */
export const carregarBaixo = (padrao: A.AjusteBaixo) => A.usar(A.lerAjuste(lerGuardado<unknown>('baixo', null), padrao))
export const botaoMeuBaixo = (o: Pedido) => el('button', { className: 'meu-baixo', 'data-meu-baixo': true, onclick: () => abrirMeuBaixo(o) }, el('strong', {}, 'Meu baixo'), el('span', {}, A.resumo()))
interface Pedido { sons: () => Sons; ouvido: Ouvido; mudou: () => void }

export function abrirMeuBaixo(o: Pedido) {
  let quadroDeTela = 0, ultima = 0, sumiu = 0, recentes: number[] = [], calada = 0
  const amostras = new Float32Array(new ArrayBuffer(8192 * 4)), corpo = el('div', { className: 'baixo-ajuste' })
  const nota = el('strong', { className: 'afinar-nota' }, '–'), dica = el('p', { role: 'status' }), agulha = el('i')
  const ligar = el('button', { className: 'principal', 'data-afinar': true, onclick: async () => {
    ligar.disabled = true
    try { await o.ouvido.abrir(); if (q.isConnected) escutar(performance.now()); else o.ouvido.fechar() } catch (e) { dica.textContent = e instanceof Error ? e.message : String(e) }
    ligar.disabled = false
    mostrarOuvido()
  } }, o.ouvido.botao)
  const mostrarOuvido = () => { ligar.hidden = o.ouvido.aberto; if (o.ouvido.aberto) dica.textContent = 'Toque uma corda por vez, solta.'; else if (!dica.textContent) dica.textContent = o.ouvido.convite }
  const mudar = (a: A.AjusteBaixo) => { A.usar(a); guardar('baixo', a); recentes = []; desenhar() }

  function desenhar() {
    const a = A.ajuste(), s = A.soltas()
    const lista = el('select', { 'aria-label': 'Afinação', onchange: () => { const id = lista.value as A.Afinacao; mudar(id === 'livre' ? { cordas: a.cordas, afinacao: id, livre: s.map((m, i) => m - A.soltasDe({ cordas: a.cordas, afinacao: 'padrao' })[i]) } : { cordas: a.cordas, afinacao: id }) } },
      ...A.AFINACOES.filter((f) => !f.so || f.so === a.cordas).map((f) => el('option', { value: f.id }, f.nome)))
    lista.value = a.afinacao
    corpo.replaceChildren(
      el('div', { className: 'segmentos', role: 'group', 'aria-label': 'Quantas cordas' }, ...([4, 5, 6] as const).map((n) => el('button', { 'aria-pressed': String(n === a.cordas), 'data-cordas': n, onclick: () => mudar({ cordas: n, afinacao: a.afinacao === 'livre' || a.afinacao === 'grave' ? 'padrao' : a.afinacao }) }, `${n} cordas`))),
      el('label', { className: 'campo' }, 'Afinação', lista),
      el('ol', { className: 'baixo-cordas' }, ...s.map((m, i) => {
        const troca = (d: number, nome: string, sinal: string) => { const novo = A.mudarCorda(a, i, d); return el('button', { 'aria-label': `${nome} a ${i + 1}ª corda meio tom`, disabled: !novo, onclick: () => { mudar(novo!); void tocar(A.soltas()[i]); corpo.querySelectorAll<HTMLElement>('.baixo-cordas li')[i].querySelector<HTMLElement>(`[aria-label^="${nome}"]`)?.focus() } }, sinal) }
        return el('li', { 'data-corda': i + 1 }, el('span', {}, el('strong', {}, A.nomeDaCorda(m)), el('small', {}, `${i + 1}ª${i === 0 ? ', a fina' : i === s.length - 1 ? ', a grossa' : ''}`)), troca(-1, 'Baixar', '−'), troca(1, 'Subir', '+'),
          el('button', { className: 'so-icone', title: 'Ouvir', 'aria-label': `Ouvir a ${i + 1}ª corda`, onclick: () => void tocar(m) }, icone('som')))
      })))
    mostrarOuvido()
  }
  /** Enquanto a referência soa, o afinador não escuta: ouviria a si mesmo. */
  async function tocar(m: number) { const s = o.sons(); s.timbre = 'corda'; calada = performance.now() + 2600; await s.tocar({ grupos: [[m]] }) }

  function escutar(agora: number) {
    if (!q.isConnected) return
    quadroDeTela = requestAnimationFrame(escutar)
    const a = o.ouvido.analisador
    if (!a || agora - ultima < 90 || agora < calada) return
    ultima = agora
    a.getFloatTimeDomainData(amostras)
    const f = acharFrequencia(amostras, a.context.sampleRate)
    if (!f) { if (recentes.length && agora - sumiu > 1500) { recentes = []; nota.textContent = '–'; dica.textContent = 'Toque uma corda por vez, solta.'; agulha.style.opacity = '0'; marcar(0) } return }
    sumiu = agora
    // Mudou de corda: esquece a anterior. Na mesma, a mediana segura a agulha.
    if (recentes.length && Math.abs(12 * Math.log2(f / recentes.at(-1)!)) > 0.7) recentes = []
    recentes = [...recentes, f].slice(-5)
    const n = notaDe([...recentes].sort((x, y) => x - y)[recentes.length >> 1]), c = cordaDe(n, cordasDe(A.soltas()))
    if (!c) { nota.textContent = n.nome; dica.textContent = 'Longe de qualquer corda deste baixo. Confira a afinação escolhida.'; agulha.style.opacity = '0'; return marcar(0) }
    const certo = Math.abs(c.cents) <= 5
    nota.textContent = A.nomeDaCorda(c.midi)
    dica.textContent = `${c.numero}ª corda: ${certo ? 'afinada' : c.cents < 0 ? 'grave demais, aperte a tarraxa' : 'aguda demais, solte a tarraxa'}.`
    agulha.style.opacity = '1'; agulha.style.left = `${50 + Math.max(-50, Math.min(50, c.cents))}%`; agulha.classList.toggle('certo', certo)
    marcar(c.numero)
  }
  const marcar = (n: number) => corpo.querySelectorAll<HTMLElement>('.baixo-cordas li').forEach((l) => l.classList.toggle('atual', Number(l.dataset.corda) === n))

  const q = abrirQuadro('Meu baixo', el('p', {}, 'As lições, o braço e o afinador seguem o que você escolher aqui.'), corpo,
    el('section', { className: 'baixo-afinar', 'aria-label': 'Afinador' }, el('h3', {}, 'Afinador'), nota, el('div', { className: 'afinacao', 'aria-hidden': 'true' }, agulha), dica, ligar),
    el('div', { className: 'fila quadro-acoes' }, el('button', { className: 'principal', onclick: () => q.close() }, 'Pronto')))
  q.classList.add('quadro-aula')
  q.addEventListener('close', () => { cancelAnimationFrame(quadroDeTela); o.sons().parar(); o.ouvido.fechar(); o.mudou() })
  agulha.style.opacity = '0'
  desenhar()
  if (o.ouvido.aberto) escutar(performance.now())
}
