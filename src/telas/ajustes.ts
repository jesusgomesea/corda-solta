// Tema, onde fica o progresso, instalar e apagar.
import type { Aparelho } from '../app'
import { perguntar } from '../dialogo'
import { el, guardar, lerGuardado } from '../dom'
import * as P from '../estudo/progresso'
import { lerProgresso } from './caminho'

declare const VERSAO: string
export type Tema = 'sistema' | 'claro' | 'escuro'

export function telaAjustes(ap: Aparelho) {
  const elemento = el('div', { className: 'tela ajustes' })
  const arquivo = el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => void trazer() })
  function levar() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ cordasolta: 1, estudo: lerProgresso() })], { type: 'application/json' }))
    el('a', { href: url, download: 'corda-solta-progresso.json' }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
  }
  async function trazer() {
    const f = arquivo.files?.[0]
    arquivo.value = ''
    if (!f) return
    const novo = f.size < 2e6 ? P.conferir(await f.text()) : null
    if (!novo) return ap.avisar('Este arquivo não é um progresso do Corda Solta.')
    guardar('estudo', P.mesclarProgressos(lerProgresso(), novo))
    ap.avisar('Progresso juntado com o deste aparelho.')
  }
  function atualizar() {
    const tema = lerGuardado<Tema>('tema', 'sistema'), instalado = matchMedia('(display-mode: standalone)').matches
    elemento.replaceChildren(el('h1', {}, 'Ajustes'),
      el('section', {}, el('h2', {}, 'Aparência'), el('div', { className: 'segmentos', role: 'group', 'aria-label': 'Tema' }, ...([['sistema', 'Do aparelho'], ['claro', 'Claro'], ['escuro', 'Escuro']] as const).map(([v, t]) => el('button', { 'aria-pressed': String(v === tema), onclick: () => { guardar('tema', v); ap.aplicarTema(); atualizar() } }, t)))),
      el('section', {}, el('h2', {}, 'Seu progresso'), el('p', {}, 'Fica guardado só neste navegador. Ninguém mais vê, e ele não passa sozinho para outro aparelho.'), el('div', { className: 'fila' }, el('button', { onclick: levar }, 'Baixar uma cópia'), el('button', { onclick: () => arquivo.click() }, 'Trazer uma cópia'), arquivo)),
      ...(instalado ? [] : [el('section', {}, el('h2', {}, 'Deixar na tela inicial'), ap.podeInstalar() ? el('button', { onclick: () => void ap.instalar().then(atualizar) }, 'Instalar') : el('p', {}, 'No iPhone: abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. No Android: menu do Chrome, Instalar aplicativo.'), el('p', { className: 'nota' }, 'Funciona sem internet. No iPhone, isso também evita que o Safari apague o progresso depois de alguns dias sem uso.'))]),
      el('section', {}, el('h2', {}, 'Sem som?'), el('p', {}, 'Aumente o volume e tire o aparelho do modo silencioso.')),
      el('section', {}, el('h2', {}, 'Sobre'), el('p', {}, 'Corda Solta é gratuito. Não tem anúncios, não pede cadastro e não acompanha o que você faz. Quando você usa o microfone, o som é analisado no próprio aparelho.'), el('p', { className: 'nota' }, `Versão ${VERSAO}`)),
      el('section', {}, el('h2', {}, 'Recomeçar'), el('button', { className: 'perigo', onclick: async () => {
        if (!await perguntar({ titulo: 'Apagar o progresso?', texto: 'As lições feitas, os pontos e os dias seguidos somem deste aparelho. Não dá para desfazer.', sim: 'Apagar', perigo: true })) return
        guardar('estudo', P.NOVO); guardar('modulos', {}); ap.avisar('Progresso apagado.')
      } }, 'Apagar o progresso')))
  }
  return { elemento, atualizar }
}
