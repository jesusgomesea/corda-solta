// A casca do site: abas, som, microfone, aviso, botão Voltar e instalação.
import { el, lerGuardado } from './dom'
import { Sons } from './estudo/som'
import { icone, type NomeIcone } from './icones'
import { Microfone } from './microfone'
import { telaAjustes, type Tema } from './telas/ajustes'
import { telaCaminho } from './telas/caminho'
import { telaConsulta } from './telas/consulta'
import { novidadesPorVer, telaNovidades } from './telas/novidades'

/** O que as telas podem pedir. */
export interface Aparelho {
  sons(): Sons
  readonly mic: Microfone
  avisar(texto: string): void
  /** Mostra algo por cima de tudo. O botão Voltar do celular passa por `tentarSair`. */
  cobrir(abrir: (fechou: () => void) => { elemento: HTMLElement; tentarSair(): Promise<boolean> }): void
  aplicarTema(): void
  podeInstalar(): boolean
  instalar(): Promise<void>
}
interface EventoInstalar extends Event { prompt(): Promise<unknown> }

let sons: Sons | null = null
/** Só depois do primeiro toque: antes disso o navegador não deixa sair som. */
function osSons(): Sons {
  if (!sons) {
    // No iPhone, sem isto a chave de silencioso cala as lições.
    const sessao = (navigator as unknown as { audioSession?: { type: string } }).audioSession
    if (sessao) try { sessao.type = 'playback' } catch { /* navegador antigo */ }
    sons = new Sons(new AudioContext({ latencyHint: 'interactive' }))
  }
  return sons
}
const mic = new Microfone(() => osSons().ctx)

const recado = el('div', { className: 'aviso', role: 'status', hidden: true })
let some = 0
function avisar(texto: string) { recado.textContent = texto; recado.hidden = false; clearTimeout(some); some = window.setTimeout(() => { recado.hidden = true }, 6000) }

const escuro = matchMedia('(prefers-color-scheme: dark)')
function aplicarTema() {
  const t = lerGuardado<Tema>('tema', 'sistema'), claro = t === 'claro' || (t !== 'escuro' && !escuro.matches)
  document.documentElement.dataset.tema = claro ? 'claro' : 'escuro'
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', claro ? '#ffffff' : '#0e0e0f')
}
escuro.addEventListener('change', aplicarTema)
aplicarTema()

let instalador: EventoInstalar | null = null
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); instalador = e as EventoInstalar; if (aba === 'ajustes') telas.ajustes.atualizar() })

// ---------- por cima de tudo, com o botão Voltar
let coberto: { tentarSair(): Promise<boolean> } | null = null
function cobrir(abrir: Parameters<Aparelho['cobrir']>[0]) {
  if (coberto) return
  const rolado = scrollY
  history.pushState({ licao: true }, '')
  const x = abrir(() => {
    coberto = null
    document.body.classList.remove('coberto')
    x.elemento.remove()
    scrollTo(0, rolado)
    if (history.state?.licao) history.back()
  })
  coberto = x
  document.body.classList.add('coberto')
  document.body.append(x.elemento)
}
window.addEventListener('popstate', () => {
  if (!coberto || history.state?.licao) return
  if (document.querySelector('dialog[open]')) { history.pushState({ licao: true }, ''); return }
  void coberto.tentarSair().then((saiu) => { if (!saiu) history.pushState({ licao: true }, '') })
})
// Trocar de aplicativo no meio da lição pausa o som e o relógio dela, que é o mesmo.
document.addEventListener('visibilitychange', () => { if (!sons) return; if (document.hidden) void sons.ctx.suspend(); else if (coberto) void sons.ctx.resume() })

const ap: Aparelho = {
  sons: osSons, mic, avisar, cobrir, aplicarTema, podeInstalar: () => instalador !== null,
  instalar: async () => { await instalador?.prompt(); instalador = null }
}
const telas = { trilha: telaCaminho(ap), acordes: telaConsulta(ap), novidades: telaNovidades(() => contar(0)), ajustes: telaAjustes(ap) }
type Aba = keyof typeof telas
const ABAS: [Aba, string, NomeIcone][] = [['trilha', 'Trilha', 'trilha'], ['acordes', 'Acordes', 'acordes'], ['novidades', 'Novidades', 'sino'], ['ajustes', 'Ajustes', 'ajustes']]
let aba: Aba = 'trilha'
const corpo = el('main')
const botoes = ABAS.map(([n, texto, i]) => [n, el('button', { onclick: () => mostrar(n) }, icone(i), el('span', {}, texto))] as const)
const selo = el('b', { className: 'selo', hidden: true })
botoes.find(([n]) => n === 'novidades')![1].append(selo)
function contar(n: number) { selo.hidden = !n; selo.textContent = String(n); selo.setAttribute('aria-label', n === 1 ? '1 novidade' : `${n} novidades`) }
function mostrar(n: Aba) {
  aba = n
  sons?.parar()
  for (const [nome, b] of botoes) b.setAttribute('aria-current', nome === n ? 'page' : 'false')
  corpo.replaceChildren(telas[n].elemento)
  telas[n].atualizar()
  scrollTo(0, 0)
}
document.getElementById('app')!.replaceChildren(el('header', { className: 'topo' }, el('div', { className: 'marca' }, icone('marca'), 'Corda Solta'), el('nav', { className: 'abas', 'aria-label': 'Menu principal' }, ...botoes.map(([, b]) => b))), corpo, recado)
mostrar('trilha')
contar(novidadesPorVer())

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) void navigator.serviceWorker.register('./sw.js').catch(() => { /* sem internet ele só não fica guardado */ })
