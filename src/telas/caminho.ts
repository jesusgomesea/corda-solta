// O caminho das lições: módulos, unidades, o dia de estudo, a prova e a revisão.
import type { Aparelho } from '../app'
import { abrirQuadro } from '../dialogo'
import { el, lerGuardado, guardar } from '../dom'
import { alguns, comInstrumento, embaralhar, sorteDe } from '../estudo/exercicios'
import * as P from '../estudo/progresso'
import { botaoMeuBaixo, carregarBaixo } from '../estudo/meuBaixo'
import { abrirCompasso } from '../estudo/testarCompasso'
import { CURSOS, aulaDa, exerciciosDa, licaoDe, type IdCurso, type Unidade } from '../estudo/trilha'
import { icone } from '../icones'
import { abrirLicao, type Passo, type PedidoLicao } from './licao'

const DIAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
/** Quanto cada lição sai do meio, para o caminho serpentear. */
const CURVA = [0, 1, 1.5, 1, 0, -1, -1.5, -1]
const PROVA = 10
const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`
export const lerProgresso = (): P.Progresso => ({ ...P.NOVO, ...lerGuardado<Partial<P.Progresso>>('estudo', {}) })

export function telaCaminho(ap: Aparelho) {
  const elemento = el('div', { className: 'tela trilha' })
  let p = lerProgresso()
  carregarBaixo({ cordas: 4, afinacao: 'padrao' })
  let curso = CURSOS.find((c) => c.id === lerGuardado<IdCurso>('curso', 'violao')) ?? CURSOS[0]
  /** Que instrumentos a pessoa tem à mão. O normal é nenhum: a aula não depende disso. */
  let tenho = lerGuardado<Partial<Record<IdCurso, boolean>>>('tenhoInstrumento', {})
  /** Módulo aberto em cada curso. */
  let modulos = lerGuardado<Partial<Record<IdCurso, number>>>('modulos', {})
  const moduloDa = (id?: string) => curso.unidades.find((u) => u.licoes.some((l) => l.id === id))?.modulo ?? 1
  let avisado = false
  const novaSorte = () => sorteDe(Math.floor(Math.random() * 2 ** 31))
  const salvar = (novo: P.Progresso) => {
    p = novo
    if (!guardar('estudo', p) && !avisado) { avisado = true; ap.avisar('O navegador não está deixando guardar. Seu progresso some ao fechar; tente fora da janela anônima.') }
  }
  const escolherModulo = (n: number) => { modulos = { ...modulos, [curso.id]: n }; guardar('modulos', modulos) }

  function atualizar() {
    p = lerProgresso()
    const agora = new Date(), r = P.resumo(p, agora), us = curso.unidades, doCurso = us.flatMap((u) => u.licoes)
    const revisar = P.paraRevisar(p, agora).filter((id) => doCurso.some((l) => l.id === id)), prox = P.proxima(p, us)
    const novato = !Object.keys(p.licoes).length && !p.abertas.length, comecou = doCurso.some((l) => P.feita(p, l.id))
    const m = curso.modulos.find((x) => x.n === (modulos[curso.id] ?? moduloDa(prox?.id))) ?? curso.modulos[0]
    elemento.replaceChildren(
      novato ? el('header', { className: 'abertura' }, el('h1', {}, 'Aprenda música, uma lição curta por vez'), el('p', {}, 'Violão, guitarra, baixo, teclado e canto. De graça, sem cadastro e sem precisar de instrumento.')) : painel(r, agora),
      el('div', { className: 'segmentos cursos', role: 'group', 'aria-label': 'Curso' }, ...CURSOS.map((c) => el('button', { 'aria-pressed': String(c === curso), 'data-curso': c.id, onclick: () => { curso = c; guardar('curso', c.id); atualizar() } }, c.nome))),
      el('div', { className: 'acoes' },
        prox && el('button', { className: 'principal', 'data-continuar': true, onclick: () => { escolherModulo(moduloDa(prox.id)); comecar(prox.id) } }, comecou ? `Continuar: ${licaoDe(prox.id)!.titulo}` : 'Começar do zero'),
        revisar.length > 0 && el('button', { 'data-revisar': true, onclick: () => fazerRevisao(revisar) }, `Revisar ${plural(Math.min(4, revisar.length), 'lição', 'lições')}`)),
      el('nav', { className: 'modulos', 'aria-label': 'Módulos' }, ...curso.modulos.map((x) => {
        const l = us.filter((u) => u.modulo === x.n).flatMap((u) => u.licoes), n = l.filter((y) => P.feita(p, y.id)).length
        return el('button', { 'aria-current': String(x.n === m.n), 'data-modulo': x.n, onclick: () => { escolherModulo(x.n); atualizar() } }, el('small', {}, 'Módulo'), el('strong', {}, String(x.n)), el('span', { className: 'fio', role: 'img', 'aria-label': `${n} de ${l.length} lições feitas` }, el('i', { style: `width:${(n / l.length) * 100}%` })))
      })),
      el('header', { className: 'modulo' }, el('h2', {}, m.titulo), el('p', {}, m.resumo), curso.ajuste && botaoMeuBaixo({ sons: ap.sons, ouvido: ap.mic, mudou: atualizar }), !comecou && m.n > 1 && el('p', { className: 'nota' }, 'Este módulo está aberto, mas supõe o que vem nos anteriores.')),
      ...unidades(m.n, agora),
      ...(curso.pratica ? [praticar(curso.pratica)] : []))
  }

  function praticar(nome: string) {
    const c = el('input', { type: 'checkbox', checked: !!tenho[curso.id], onchange: () => { tenho = { ...tenho, [curso.id]: c.checked }; guardar('tenhoInstrumento', tenho) } })
    return el('label', { className: 'praticar' }, c, el('span', {}, el('strong', {}, `Tenho ${nome}`), el('small', {}, 'Acrescenta exercícios para tocar junto. Sem isso, a aula funciona do mesmo jeito.')))
  }

  function painel(r: ReturnType<typeof P.resumo>, agora: Date) {
    const maior = Math.max(p.meta, ...r.semana), numero = (n: string, t: string, menor = '') => el('div', { className: 'numero-dia' }, el('strong', {}, n, menor && el('small', {}, menor)), el('span', {}, t))
    return el('section', { className: 'dia', 'aria-label': 'Seu dia' }, numero(String(r.seguidos), r.seguidos === 1 ? 'dia seguido' : 'dias seguidos'),
      el('button', { className: 'numero-dia', title: 'Mudar a meta', onclick: escolherMeta }, el('strong', {}, String(r.hoje), el('small', {}, `/${p.meta}`)), el('span', {}, r.hoje >= p.meta ? 'meta batida' : 'pontos hoje')),
      el('div', { className: 'semana', role: 'img', 'aria-label': `Pontos nos últimos sete dias: ${r.semana.join(', ')}` }, ...r.semana.map((n, i) => el('span', {}, el('i', { style: `height:${(n / maior) * 100}%` }), el('small', {}, DIAS[new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - 6 + i).getDay()])))))
  }

  function unidades(n: number, agora: Date): Node[] {
    let k = 0
    return curso.unidades.flatMap((u, i) => {
      if (u.modulo !== n) return []
      const feitas = u.licoes.filter((l) => P.feita(p, l.id)).length
      return [el('section', { className: 'unidade', 'data-unidade': u.id, style: `--cor:${u.cor}` },
        el('header', {}, el('h3', {}, u.titulo), el('p', {}, u.resumo), el('div', { className: 'fila' }, el('small', {}, feitas === u.licoes.length ? 'Completa' : `${feitas} de ${plural(u.licoes.length, 'lição', 'lições')}`), el('div', { className: 'fila' }, el('button', { 'data-ler': u.id, onclick: () => ler(u) }, 'Ler a teoria'), u.testar && el('button', { 'data-testar': u.id, onclick: () => abrirCompasso(ap.sons) }, 'Testar um compasso'), feitas < u.licoes.length && el('button', { 'data-prova': u.id, onclick: () => prova(u) }, 'Já sei isto')))),
        el('ol', {}, ...u.licoes.map((l, j) => {
          const estado = P.estadoDa(p, curso.unidades, i, j, agora), fechada = estado === 'fechada'
          const diz = { feita: 'feita', revisar: 'na hora de revisar', agora: 'a próxima', aberta: 'disponível', fechada: 'fechada; faça a anterior para abrir' }[estado]
          return el('li', { style: `--lado:${CURVA[k++ % CURVA.length]}` }, el('button', { className: `no ${estado}`, 'data-licao': l.id, disabled: fechada, 'aria-label': `${l.titulo}: ${diz}`, onclick: () => comecar(l.id) },
            icone(estado === 'feita' ? 'certo' : estado === 'revisar' ? 'repetir' : fechada ? 'cadeado' : 'estrela')), el('span', { 'aria-hidden': 'true' }, l.titulo))
        })))]
    })
  }

  function escolherMeta() {
    const quadro = abrirQuadro('Quanto por dia?', el('p', {}, 'Uma lição vale de 10 a 15 pontos.'),
      el('div', { className: 'opcoes' }, ...P.METAS.map(([v, nome]) => el('button', { className: 'opcao', 'aria-pressed': String(p.meta === v), onclick: () => { salvar({ ...p, meta: v }); quadro.close(); atualizar() } }, el('span', {}, `${nome}: ${v} pontos`)))))
  }

  // ---------- lições
  function abrir(pedido: Omit<PedidoLicao, 'sair' | 'sorte' | 'timbre' | 'agoraNao'>) {
    const sons = ap.sons()
    ap.cobrir((fechou) => {
      const l = abrirLicao(ap.mic, sons, { ...pedido, timbre: curso.timbre, agoraNao: curso.agoraNao, sorte: novaSorte(), sair: () => { fechou(); atualizar(); elemento.querySelector<HTMLElement>('.no.agora')?.scrollIntoView({ block: 'center' }) } })
      return l
    })
  }
  const passosDe = (id: string): Passo[] => exerciciosDa(id, novaSorte(), !!tenho[curso.id]).map((exercicio) => ({ exercicio, licao: id }))
  const semTocar = (l: Passo[]) => l.filter((x) => !comInstrumento(x.exercicio) && x.exercicio.tipo !== 'ritmo')
  function fim(titulo: string, texto: string, pontos: number): Node[] {
    const r = P.resumo(p, new Date())
    return [el('div', { className: 'licao-fim' }, el('h1', {}, titulo), el('p', {}, texto), el('div', { className: 'dia' }, ...([[`+${pontos}`, 'pontos'], [`${r.hoje}/${p.meta}`, 'meta de hoje'], [String(r.seguidos), r.seguidos === 1 ? 'dia seguido' : 'dias seguidos']] as const).map(([n, t]) => el('div', { className: 'numero-dia' }, el('strong', {}, n), el('span', {}, t)))))]
  }
  function comecar(id: string) {
    const l = licaoDe(id)!
    abrir({ titulo: l.titulo, ideias: [], aulas: [aulaDa(id)], passos: passosDe(id), fim: ({ acerto }) => {
      const pontos = P.pontosDa(acerto), primeira = !Object.keys(p.licoes).length
      salvar(P.terminar(p, id, acerto, new Date()))
      if (primeira) void navigator.storage?.persist?.() // pede ao navegador para não apagar o progresso
      return fim(acerto >= 1 ? 'Sem nenhum erro!' : 'Lição feita!', acerto >= 1 ? 'Você acertou tudo de primeira.' : `Você acertou ${Math.round(acerto * 100)}% de primeira. Esta lição volta na revisão.`, pontos)
    } })
  }
  /** Só leitura, sem trava: a teoria inteira da unidade. */
  function ler(u: Unidade) { abrir({ titulo: u.titulo, ideias: [], aulas: u.licoes.map((l) => aulaDa(l.id)), passos: [], fim: () => [] }) }
  function fazerRevisao(ids: string[]) {
    const r = novaSorte(), passos = embaralhar(r, ids.slice(0, 4).flatMap((id) => alguns(r, semTocar(passosDe(id)), 3)))
    abrir({ titulo: 'Revisão', ideias: [], passos, fim: ({ acerto, porLicao }) => {
      const agora = new Date()
      let novo = p
      for (const [id, a] of Object.entries(porLicao)) novo = P.terminar(novo, id, a, agora, 0)
      salvar(P.somarPontos(novo, 10, agora))
      return fim('Revisão feita!', `Você lembrou de ${Math.round(acerto * 100)}%. O que errou volta antes.`, 10)
    } })
  }
  function prova(u: Unidade) {
    const r = novaSorte(), montes = u.licoes.map((l) => embaralhar(r, semTocar(passosDe(l.id)))), passos: Passo[] = []
    // Uma de cada lição antes de repetir alguma, para a prova cobrir a unidade inteira.
    for (let i = 0; passos.length < PROVA && i < 12; i++) for (const m of montes) if (m[i] && passos.length < PROVA) passos.push(m[i])
    abrir({ titulo: `Prova: ${u.titulo}`, ideias: [{ titulo: 'Já sabe esta unidade?', texto: `São ${passos.length} perguntas. Acerte 80% e a unidade fica feita. Se não der, nada se perde.` }], passos: embaralhar(r, passos), prova: true, fim: ({ acerto }) => {
      if (acerto < 0.8) return [el('div', { className: 'licao-fim' }, el('h1', {}, 'Ainda não'), el('p', {}, `Você acertou ${Math.round(acerto * 100)}%; a prova pede 80%. Faça as lições desta unidade ou tente de novo quando quiser.`))]
      salvar(P.passarNaProva(p, u, acerto, new Date()))
      return fim('Passou!', `${Math.round(acerto * 100)}% de acerto. A unidade ${u.titulo} está feita.`, 20)
    } })
  }
  return { elemento, atualizar }
}
