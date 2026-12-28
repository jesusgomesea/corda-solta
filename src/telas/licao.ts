// Uma lição, do começo ao fim: explica, pergunta, corrige e repete o que foi errado.
import { acharFrequencia } from '../estudo/afinador'
import { abrirQuadro, perguntar, temDialogo } from '../dialogo'
import { el, guardar, lerGuardado } from '../dom'
import { acordeSoa, notasNoSom } from '../estudo/escuta'
import { testarCompasso } from '../estudo/testarCompasso'
import { acender, acorde, braco, desenhar, teclas } from '../estudo/desenhos'
import { comInstrumento, corrigir, corrigirCaminho, corrigirTeclas, distanciaDaNota, embaralhar, nomeNoExercicio, respostaCerta, type Exercicio, type Resposta, type Sorte } from '../estudo/exercicios'
import { midiEm, mod12, nomeDoMidi, nomeEm, porExtenso, type Forma, type Lugar } from '../estudo/musica'
import { conferirRitmo, instantes } from '../estudo/ritmo'
import type { Ouvido } from '../estudo/ouvido'
import type { Sons } from '../estudo/som'
import { explicar } from '../estudo/explicar'
import { aulaDa, type AulaPronta, type Ideia } from '../estudo/trilha'
import { icone } from '../icones'

export interface Passo { exercicio: Exercicio; /** Lição de onde veio. */ licao: string }
export interface Resultado { /** Parte acertada de primeira, no total e por lição. */ acerto: number; porLicao: Record<string, number> }
export interface PedidoLicao {
  titulo: string
  ideias: Ideia[]
  /** A teoria, em uma página para ler com calma. Sem `passos`, é só leitura. */
  aulas?: AulaPronta[]
  passos: Passo[]
  /** Na prova, erro não volta no fim. */
  prova?: boolean
  sorte: Sorte
  timbre: 'corda' | 'tecla'
  /** O botão de quem não pode tocar ou cantar agora. */
  agoraNao: string
  /** Tela do fim. Recebe o resultado e devolve o que mostrar. */
  fim(r: Resultado): Node[]
  sair(): void
}
/** O que cada tipo de exercício entrega para a lição. */
interface Vez {
  corpo: Node[]
  /** Resposta pronta para conferir, ou null. */
  pronta?(): boolean
  conferir?(): { certo: boolean; recado?: string }
  /** O que a pessoa respondeu, para explicar o erro. */
  dada?(): unknown
  /** Mostra a resposta para quem não sabe. */
  revelar?(): void
  tecla?(e: KeyboardEvent): boolean
  soltar?(): void
}

/** `tentarSair` pergunta antes, se já há o que perder: serve ao X, ao Esc e ao botão Voltar do celular. */
export function abrirLicao(mic: Ouvido, sons: Sons, pedido: PedidoLicao): { elemento: HTMLElement; tentarSair(): Promise<boolean> } {
  const fila: Passo[] = [...pedido.passos]
  const total = fila.length + pedido.ideias.length
  const primeiras = new Map<Passo, boolean>()
  const erros: { passo: Passo; porque: string }[] = []
  let ideia = 0, feitos = 0, vez: Vez | null = null, fase: 'aula' | 'ideia' | 'responde' | 'corrigido' | 'fim' = 'ideia'
  let quadro = 0, correcao = 0
  sons.timbre = pedido.timbre
  const barra = el('i', {})
  const corpo = el('div', { className: 'licao-corpo' })
  const recado = el('div', { className: 'licao-recado', role: 'status' })
  const botao = el('button', { className: 'principal licao-seguir', onclick: () => seguir() }, 'Continuar')
  const pular = el('button', { className: 'licao-pular', hidden: true, onclick: () => semInstrumento() }, pedido.agoraNao)
  const naoSei = el('button', { className: 'licao-nao-sei', hidden: true, onclick: () => { if (fase !== 'responde') return; vez?.revelar?.(); corrigido(false, 'Tudo bem não saber. Leia com calma: ela volta daqui a pouco.', true, null); sons.parar(); rodape.dataset.estado = 'neutro' } }, 'Não sei')
  const verAula = el('button', { className: 'licao-ver-aula', title: 'Rever a aula', hidden: true, onclick: () => reler(pedido.aulas!) }, 'Aula')
  const rodape = el('footer', { className: 'licao-rodape' }, recado, el('div', { className: 'fila' }, pular, naoSei, botao))
  const elemento = el('section', { className: 'licao', 'aria-label': pedido.titulo },
    el('header', {}, el('button', { className: 'so-icone', title: 'Sair da lição (Esc)', 'aria-label': 'Sair da lição', onclick: () => void sair() }, icone('fechar')),
      el('div', { className: 'licao-barra', role: 'progressbar', 'aria-label': 'Andamento da lição' }, barra), el('small', {}, pedido.titulo), verAula), corpo, rodape)

  const ouvir = (som: NonNullable<Exercicio['som']>, figura?: Exercicio['figura']) => {
    const b = el('button', { className: 'licao-ouvir', title: 'Ouvir (O)', 'data-ouvir': true, onclick: async () => {
      const quando = await sons.tocar(som), caminho = figura?.tipo === 'tab' ? figura.passos : figura?.tipo === 'braco' ? figura.caminho : undefined
      if (caminho) acender(b.parentElement!, caminho, quando, sons)
    } }, icone('som'), caminhoDe(figura) ? 'Ouvir e ver' : 'Ouvir')
    return b
  }
  const caminhoDe = (f?: Exercicio['figura']) => f?.tipo === 'tab' || (f?.tipo === 'braco' && !!f.caminho)
  /** Cantar tem o seu próprio Ouvir, porque a oitava da referência muda. */
  const mudo = (e: Exercicio) => e.tipo === 'cantar' || e.tipo === 'caminho'
  const andar = () => { barra.style.width = `${(feitos / Math.max(1, total)) * 100}%` }

  /** Encerra o que estiver soando, contando ou escutando. Toda troca de passo e toda saída passam por aqui. */
  function calar() {
    clearTimeout(correcao)
    vez?.soltar?.()
    vez = null
    sons.parar()
  }
  function fechar() { calar(); mic.fechar(); fase = 'fim'; pedido.sair() }

  /** A teoria escrita: explicação, exemplo e resumo. Os sons só tocam quando a pessoa pede. */
  function pagina(aulas: AulaPronta[]): HTMLElement[] {
    return aulas.map((a) => el('article', { className: 'aula' }, el('h1', {}, a.titulo), el('p', { className: 'aula-para' }, a.para),
      ...a.passos.map((x) => el('section', { className: 'aula-passo' }, el('h2', {}, x.titulo), el('p', {}, x.texto), x.figura && el('div', { className: 'figura' }, desenhar(x.figura)), x.som && ouvir(x.som, x.figura), x.testar && testarCompasso(() => sons))),
      a.exemplo && el('section', { className: 'aula-exemplo' }, el('h2', {}, 'Um exemplo resolvido'), el('p', {}, a.exemplo)),
      el('section', { className: 'aula-resumo' }, el('h2', {}, 'Para guardar'), el('ul', {}, ...a.resumo.map((x) => el('li', {}, el('strong', {}, `${x.titulo}. `), x.texto))))))
  }
  /** Abre a aula por cima da pergunta; com `passo`, já no trecho que explica o erro. */
  function reler(aulas: AulaPronta[], passo: number | null = null) {
    sons.parar()
    const q = abrirQuadro('Rever a aula', ...pagina(aulas), el('div', { className: 'fila quadro-acoes' }, el('button', { className: 'principal', onclick: () => q.close() }, 'Voltar à pergunta')))
    q.classList.add('quadro-aula'); q.addEventListener('close', () => sons.parar())
    const trecho = passo === null ? null : q.querySelectorAll<HTMLElement>('.aula-passo')[passo]
    if (trecho) { trecho.classList.add('destaque'); trecho.scrollIntoView({ block: 'start' }) }
  }
  function mostrarAula() {
    calar()
    fase = 'aula'
    corpo.replaceChildren(el('div', { className: 'aulas' }, ...pagina(pedido.aulas!)))
    corpo.scrollTop = 0
    recado.replaceChildren(); rodape.dataset.estado = ''
    botao.textContent = pedido.passos.length ? 'Entendi, vamos praticar' : 'Fechar'; botao.disabled = botao.hidden = false
    pular.hidden = naoSei.hidden = verAula.hidden = true
    andar()
  }

  function mostrarIdeia() {
    calar()
    const x = pedido.ideias[ideia]
    fase = 'ideia'
    recado.replaceChildren(); rodape.dataset.estado = ''
    corpo.scrollTop = 0
    corpo.replaceChildren(el('div', { className: 'ideia' }, el('h1', {}, x.titulo), el('p', {}, x.texto), x.figura && el('div', { className: 'figura' }, desenhar(x.figura)), x.som && ouvir(x.som)))
    botao.textContent = 'Continuar'; botao.disabled = botao.hidden = false; pular.hidden = true
    andar()
    if (x.som) void sons.tocar(x.som)
  }

  function mostrarExercicio() {
    calar()
    const { exercicio: e } = fila[0]
    fase = 'responde'
    vez = montarVez(e)
    recado.replaceChildren(); rodape.dataset.estado = ''
    // Nestes, a figura é a própria resposta, ou já é desenhada pelo exercício.
    const figura = e.figura && e.tipo !== 'ritmo' && el('div', { className: 'figura' }, desenhar(e.figura))
    // Ouvir a resposta antes de responder estragaria a pergunta de desenhar.
    const som = e.som && e.tipo !== 'desenhar' && e.tipo !== 'montar' && !mudo(e) && ouvir(e.som, e.figura)
    corpo.scrollTop = 0
    corpo.replaceChildren(el('div', { className: `exercicio ${e.tipo}` }, el('h2', {}, e.pergunta), figura, som, ...vez.corpo))
    botao.textContent = vez.conferir ? 'Conferir' : 'Pular'
    pular.hidden = !comInstrumento(e)
    botao.hidden = e.tipo === 'pares' // confere sozinho, a cada par
    naoSei.hidden = !vez.conferir; verAula.hidden = !pedido.aulas
    conferirPronta(); andar()
    if (som) void sons.tocar(e.som!)
  }
  const conferirPronta = () => { if (fase === 'responde') botao.disabled = !!vez?.conferir && !vez.pronta?.() }

  /** `dada` é a resposta errada; null quando a pessoa disse que não sabe. */
  function corrigido(certo: boolean, texto?: string, vale = true, dada?: unknown) {
    if (fase !== 'responde') return
    const passo = fila[0], e = passo.exercicio
    calar()
    fase = 'corrigido'
    if (vale && !primeiras.has(passo)) primeiras.set(passo, certo)
    rodape.dataset.estado = certo ? 'certo' : 'errado'
    const resposta = !certo && respostaCerta(e)
    recado.replaceChildren(el('strong', {}, certo ? 'Certo!' : resposta ? `Resposta: ${resposta}` : 'Quase.'), ...(certo || dada === undefined ? [texto ?? '', e.porque ?? ''].filter(Boolean).map((t) => el('p', {}, t)) : porQueErrou(passo, texto, dada)))
    fila.shift()
    if (certo || pedido.prova || !vale) feitos++
    else fila.push(passo) // volta no fim, até acertar
    botao.textContent = 'Continuar'; botao.disabled = botao.hidden = false; pular.hidden = naoSei.hidden = true
    andar()
    sons.sinal(certo)
    for (const b of corpo.querySelectorAll<HTMLElement>('button:not([data-ouvir]), .alvo, .tecla')) b.style.pointerEvents = 'none'
    if (e.som && (e.tipo === 'desenhar' || e.tipo === 'montar' || mudo(e))) correcao = window.setTimeout(() => void sons.tocar(e.som!), 350)
  }

  /** Errar tem de ensinar: o que foi respondido, por que não era aquilo e onde está na aula. */
  function porQueErrou(passo: Passo, texto: string | undefined, dada: unknown): HTMLElement[] {
    const e = passo.exercicio, aula = aulaDa(passo.licao), x = explicar(e, dada, respostaCerta(e), passo.licao, aula)
    if (!erros.some((y) => y.passo === passo)) erros.push({ passo, porque: x.porque || x.voce })
    return [...[texto ?? '', x.voce].filter(Boolean).map((t) => el('p', {}, t)), ...(x.porque ? [el('p', { className: 'porque' }, el('strong', {}, 'Por quê: '), x.porque)] : []),
      el('button', { className: 'reler', onclick: () => reler([aula], x.passo) }, x.passo === null ? 'Reler a aula' : `Reler: ${aula.passos[x.passo].titulo}`)]
  }

  function seguir() {
    if (fase === 'fim') return fechar()
    if (fase === 'aula') return pedido.passos.length ? proximo() : fechar()
    if (fase === 'ideia') { ideia++; feitos++; return ideia < pedido.ideias.length ? mostrarIdeia() : proximo() }
    if (fase === 'corrigido') return proximo()
    if (!vez) return
    if (!vez.conferir) return corrigido(true, undefined, false) // pular: não conta nem a favor nem contra
    if (!vez.pronta?.()) return
    const dada = vez.dada?.(), r = vez.conferir()
    corrigido(r.certo, r.recado, true, dada)
  }
  function semInstrumento() {
    const antes = fila.length
    for (let i = fila.length - 1; i >= 0; i--) if (comInstrumento(fila[i].exercicio)) fila.splice(i, 1)
    feitos += antes - fila.length
    proximo()
  }
  function proximo() { if (fila.length) mostrarExercicio(); else terminar() }

  function terminar() {
    calar()
    fase = 'fim'
    const porLicao: Record<string, [number, number]> = {}
    for (const [p, certo] of primeiras) { const x = porLicao[p.licao] ??= [0, 0]; x[1]++; if (certo) x[0]++ }
    const notas = [...primeiras.values()]
    const acerto = notas.length ? notas.filter(Boolean).length / notas.length : 1
    feitos = total; andar()
    recado.replaceChildren(); rodape.dataset.estado = ''
    corpo.replaceChildren(el('div', { className: 'fins' }, ...pedido.fim({ acerto, porLicao: Object.fromEntries(Object.entries(porLicao).map(([k, [c, t]]) => [k, c / t])) }), erros.length > 0 && el('section', { className: 'fim-erros' }, el('h2', {}, 'O que vale reler'), ...erros.map(({ passo: p, porque }) => el('div', {}, el('strong', {}, p.exercicio.pergunta), el('p', {}, el('b', {}, respostaCerta(p.exercicio)), porque && `. ${porque}`))))))
    botao.textContent = 'Voltar à trilha'; botao.disabled = false; pular.hidden = naoSei.hidden = verAula.hidden = true
  }
  async function sair(): Promise<boolean> {
    if (fase !== 'fim' && fase !== 'aula' && (feitos > 0 || primeiras.size > 0) && !await perguntar({ titulo: 'Sair da lição?', texto: 'O que você fez nesta lição não fica guardado.', sim: 'Sair' })) return false
    fechar()
    return true
  }

  // ---------- cada tipo de exercício
  function montarVez(e: Exercicio): Vez {
    switch (e.tipo) {
      case 'escolha': {
        let escolhida = -1
        const botoes = e.opcoes.map((o, i) => el('button', { className: 'opcao', 'aria-pressed': 'false', onclick: () => por(i) }, el('kbd', {}, String(i + 1)), el('span', {}, o)))
        const por = (i: number) => { if (fase !== 'responde' || !botoes[i]) return; escolhida = i; botoes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); conferirPronta() }
        return { corpo: [el('div', { className: `opcoes${e.opcoes.every((o) => o.length < 14) ? ' curtas' : ''}` }, ...botoes)], pronta: () => escolhida >= 0, dada: () => escolhida, revelar: () => botoes[e.certa].classList.add('certa'), tecla: (k) => { const i = Number(k.key) - 1; if (!(i >= 0 && i < botoes.length)) return false; por(i); return true },
          conferir: () => { const certo = corrigir(e, escolhida); botoes[e.certa].classList.add('certa'); if (!certo) botoes[escolhida].classList.add('errada'); return { certo } } }
      }
      case 'montar': {
        const postas: number[] = []
        const linha = el('div', { className: 'pecas postas', 'aria-label': 'Sua resposta' }), banco = el('div', { className: 'pecas', 'aria-label': 'Peças' })
        const redesenhar = () => {
          linha.replaceChildren(...postas.map((k, i) => el('button', { className: 'peca', onclick: () => { if (fase === 'responde') { postas.splice(i, 1); redesenhar() } } }, e.pecas[k])))
          banco.replaceChildren(...e.pecas.map((p, k) => el('button', { className: 'peca', disabled: postas.includes(k), onclick: () => { if (fase === 'responde') { postas.push(k); redesenhar() } } }, p)))
          conferirPronta()
        }
        redesenhar()
        const resposta = () => postas.map((k) => e.pecas[k])
        return { corpo: [linha, banco], pronta: () => postas.length === e.certa.length, dada: resposta, conferir: () => ({ certo: corrigir(e, resposta()) }),
          tecla: (k) => { if (k.key === 'Backspace') { postas.pop(); redesenhar(); return true } const i = Number(k.key) - 1; if (!(i >= 0 && i < e.pecas.length) || postas.includes(i)) return false; postas.push(i); redesenhar(); return true } }
      }
      case 'pares': {
        const lista = e.pares // o tipo se perde dentro da função
        let sel: { lado: 0 | 1; i: number } | null = null, erros = 0, ligados = 0
        const trocas: [string, string, string][] = []
        const direita = embaralhar(pedido.sorte, lista.map((_, i) => i)), esquerda = embaralhar(pedido.sorte, lista.map((_, i) => i))
        const criar = (lado: 0 | 1, i: number) => { const b: HTMLButtonElement = el('button', { className: 'opcao', 'aria-pressed': 'false', 'data-par': `${lado}-${i}`, onclick: () => tocarPar(lado, i, b) }, el('span', {}, lista[i][lado])); return b }
        const bs: Record<string, HTMLButtonElement> = {}
        const colunas = [esquerda, direita].map((ordem, lado) => el('div', {}, ...ordem.map((i) => (bs[`${lado}-${i}`] = criar(lado as 0 | 1, i)))))
        function tocarPar(lado: 0 | 1, i: number, b: HTMLButtonElement) {
          if (fase !== 'responde') return
          if (!sel || sel.lado === lado) { for (const x of Object.values(bs)) x.setAttribute('aria-pressed', 'false'); sel = { lado, i }; b.setAttribute('aria-pressed', 'true'); return }
          const outro = bs[`${sel.lado}-${sel.i}`], certo = sel.i === i, outroI = sel.i
          sel = null
          outro.setAttribute('aria-pressed', 'false')
          if (!certo) { erros++; const daEsquerda = lado === 0 ? i : outroI, daDireita = lado === 0 ? outroI : i; trocas.push([lista[daEsquerda][0], lista[daDireita][1], lista[daEsquerda][1]]); for (const x of [b, outro]) { x.classList.add('errada'); setTimeout(() => x.classList.remove('errada'), 500) } return }
          for (const x of [b, outro]) { x.classList.add('certa'); x.disabled = true }
          if (++ligados === lista.length) corrigido(erros === 0, erros ? `${erros} ${erros === 1 ? 'tentativa errada' : 'tentativas erradas'} antes de acertar.` : undefined, true, erros ? trocas : undefined)
        }
        return { corpo: [el('div', { className: 'ligar-pares' }, ...colunas)], pronta: () => false, conferir: () => ({ certo: false }) }
      }
      case 'braco': {
        let escolhido: Lugar | null = null
        const caixa = el('div', { className: 'figura clicavel' })
        const redesenhar = (certos: Lugar[] = []) => { const onde = caixa.querySelector('.rolavel')?.scrollLeft; caixa.replaceChildren(braco({ ate: e.ate, corda: e.corda, soltas: e.soltas, marcas: [...certos.map((l) => ({ ...l, texto: nomeEm(l.corda, l.casa, false, e.soltas), forte: true })), ...(escolhido && !certos.some((c) => c.corda === escolhido!.corda && c.casa === escolhido!.casa) ? [{ ...escolhido, texto: fase === 'responde' && !certos.length ? '?' : nomeEm(escolhido.corda, escolhido.casa, false, e.soltas) }] : [])], aoClicar: (l) => { if (fase === 'responde') { escolhido = l; redesenhar(); conferirPronta() } } })); if (onde !== undefined) { caixa.dataset.fixo = '1'; const r = caixa.querySelector('.rolavel')!; r.scrollLeft = onde } }
        redesenhar()
        return { corpo: [caixa], pronta: () => !!escolhido, dada: () => escolhido, revelar: () => redesenhar(e.certos), conferir: () => { const certo = corrigir(e, escolhido!); redesenhar(e.certos); return { certo } } }
      }
      case 'desenhar': {
        let forma: Forma = [0, 0, 0, 0, 0, 0]
        const caixa = el('div', { className: 'figura clicavel' })
        const redesenhar = (f = forma) => caixa.replaceChildren(acorde(f, { aoClicar: (c, casa) => {
          if (fase !== 'responde') return
          const i = 6 - c
          forma = forma.map((x, k) => (k !== i ? x : casa === 0 ? (x === -1 ? 0 : -1) : x === casa ? 0 : casa))
          redesenhar()
        } }))
        redesenhar()
        return { corpo: [caixa, el('p', { className: 'nota' }, 'Toque nas casas. Em cima da corda, alterne entre solta (○) e sem tocar (×).')], pronta: () => true, dada: () => forma, revelar: () => redesenhar(e.forma), conferir: () => { const certo = corrigir(e, forma as Resposta); if (!certo) redesenhar(e.forma); return { certo } } }
      }
      case 'ritmo': return vezRitmo(e)
      case 'tocar': return vezTocar(e)
      case 'teclas': return vezTeclas(e)
      case 'caminho': return vezCaminho(e)
      case 'cantar': return vezCantar(e)
      case 'missao': return vezMissao(e)
    }
  }

  function vezRitmo(e: Extract<Exercicio, { tipo: 'ritmo' }>): Vez {
    const f = e.figura as Extract<NonNullable<Exercicio['figura']>, { tipo: 'batida' }>
    const desenho = desenhar(f) as HTMLElement
    const estado = el('p', { className: 'licao-estado', role: 'status' }, 'Ouça uma vez. Depois bata junto, no botão grande. Com fone Bluetooth o som atrasa: prefira o alto-falante ou um fone com fio.')
    const alvo = el('button', { className: 'bater', onpointerdown: (x: PointerEvent) => bater(x.timeStamp) }, 'Bater')
    let zero = 0, batidos: number[] | null = null, timer = 0, soExemplo = false, solto = false
    const fim = () => zero + (e.voltas * e.tempos * 60) / e.bpm
    async function comecar(exemplo: boolean) {
      sons.parar(); clearInterval(timer)
      if (sons.ctx.state !== 'running') await sons.ctx.resume()
      if (solto) return // saiu enquanto o som ligava
      clearInterval(timer)
      const tempo = 60 / e.bpm, inicio = sons.ctx.currentTime + 0.15
      const entrada = exemplo ? 0 : e.tempos // um compasso de contagem antes
      zero = inicio + entrada * tempo; soExemplo = exemplo
      const porClique = e.bpm > 150 ? 3 : 1 // no 6/8 rápido, o clique marca os dois impulsos
      const voltas = exemplo ? 1 : e.voltas
      for (let t = -entrada; t < voltas * e.tempos; t += porClique) sons.clique(zero + t * tempo, mod(t, e.tempos) === 0)
      if (exemplo) for (const t of instantes(e.toques, e.tempos, e.bpm, 1)) sons.clique(zero + t + 0.001, false)
      batidos = exemplo ? null : []
      timer = window.setInterval(() => {
        const agora = sons.ctx.currentTime - (sons.ctx.outputLatency || 0), t = (agora - zero) / tempo
        const onde = t < 0 ? -1 : Math.floor(mod(t, e.tempos) * (e.contagem.length / e.tempos))
        ;[...desenho.children].forEach((c, i) => c.classList.toggle('agora', i === onde && t < voltas * e.tempos))
        if (!exemplo && t < 0) estado.textContent = `Prepare-se… ${Math.ceil(-t)}`
        else if (!exemplo && agora < fim()) estado.textContent = 'Agora!'
        if (agora < zero + (voltas * e.tempos) * tempo + (exemplo ? 0 : 0.2)) return
        clearInterval(timer)
        if (exemplo) { estado.textContent = 'Agora é você: aperte Começar.'; return }
        const n = conferirRitmo(instantes(e.toques, e.tempos, e.bpm, e.voltas), batidos!)
        batidos = null
        corrigido(n.certo, n.certo ? `${Math.round(n.acerto * 100)}% no tempo.` : n.sobraram > n.faltaram ? 'Você bateu onde a mão só passa. Olhe os pontos.' : n.faltaram ? `Faltaram ${n.faltaram} toques.` : 'Perto. Tente ouvir o clique antes de bater.')
      }, 30)
    }
    function bater(quando: number) {
      if (fase !== 'responde' || soExemplo || !batidos) return
      batidos.push(sons.ctx.currentTime - (performance.now() - quando) / 1000 - (sons.ctx.outputLatency || 0) - zero)
      alvo.classList.add('batido'); setTimeout(() => alvo.classList.remove('batido'), 90)
    }
    return {
      corpo: [desenho, estado, el('div', { className: 'fila' }, el('button', { onclick: () => void comecar(true) }, icone('som'), 'Ouvir'), el('button', { className: 'principal', 'data-comecar': true, onclick: () => void comecar(false) }, 'Começar')), alvo],
      tecla: (k) => { if (k.key !== ' ') return false; if (batidos) bater(k.timeStamp); else void comecar(false); return true },
      soltar: () => { solto = true; clearInterval(timer) }
    }
  }

  function vezTocar(e: Extract<Exercicio, { tipo: 'tocar' }>): Vez {
    const estado = el('p', { className: 'licao-estado', role: 'status' })
    const ligar = el('button', { className: 'principal', onclick: async () => { ligar.disabled = true; try { await mic.abrir(); mostrar() } catch (erro) { estado.textContent = erro instanceof Error ? erro.message : String(erro) } ligar.disabled = false } }, mic.botao)
    const mostrar = () => { ligar.hidden = mic.aberto; estado.textContent = mic.aberto ? 'Estou ouvindo…' : mic.convite }
    const onda = new Float32Array(new ArrayBuffer(8192 * 4)), espectro = new Float32Array(new ArrayBuffer(4096 * 4))
    let seguidas = 0, ultima = 0
    function escutar(agora: number) {
      quadro = requestAnimationFrame(escutar)
      const a = mic.analisador
      if (!a || agora - ultima < 80 || fase !== 'responde') return
      ultima = agora
      let bate = false
      if (e.acorde) { a.getFloatFrequencyData(espectro); bate = mic.nivel() > 0.01 && acordeSoa(notasNoSom(espectro, a.context.sampleRate), e.acorde) } else {
        a.getFloatTimeDomainData(onda)
        const f = acharFrequencia(onda, a.context.sampleRate)
        if (f) {
          const m = 69 + 12 * Math.log2(f / 440), longe = Math.abs(m - Math.round(m))
          bate = longe < 0.35 && Math.round(m) === e.nota
          if (!bate) estado.textContent = longe >= 0.35 ? 'Entre duas notas: confira a afinação.' : mod12(Math.round(m)) === mod12(e.nota!) ? 'A nota é essa, mas em outra oitava.' : 'Ouvi outra nota. Confira a posição.'
        }
      }
      seguidas = bate ? seguidas + 1 : 0
      if (seguidas >= 3) corrigido(true, 'Ouvi certinho.')
    }
    mostrar()
    quadro = requestAnimationFrame(escutar)
    return { corpo: [ligar, estado], soltar: () => cancelAnimationFrame(quadro) }
  }

  /** Tocar no braço da tela, nota por nota, na ordem. */
  function vezCaminho(e: Extract<Exercicio, { tipo: 'caminho' }>): Vez {
    let tocados: Lugar[] = []
    const igual = (a: Lugar, b: Lugar) => a.corda === b.corda && a.casa === b.casa
    const caixa = el('div', { className: 'figura clicavel' }), conta = el('p', { className: 'tocadas', role: 'status' })
    const apagar = el('button', { className: 'apagar', onclick: () => { if (fase === 'responde') { tocados = tocados.slice(0, -1); redesenhar() } } }, 'Apagar a última')
    const redesenhar = (certos?: Lugar[]) => {
      const onde = caixa.querySelector('.rolavel')?.scrollLeft, feitos = certos ?? tocados
      const guia = e.mostra && !certos ? e.certos.filter((c, i) => e.certos.findIndex((x) => igual(x, c)) === i && !tocados.some((x) => igual(x, c))) : []
      caixa.replaceChildren(braco({ de: e.de, ate: e.ate, soltas: e.soltas, marcas: [...guia.map((l) => ({ ...l, texto: '' })), ...feitos.map((l, i) => ({ ...l, texto: String(i + 1), forte: true }))], aoClicar: (l) => {
        if (fase !== 'responde' || tocados.length >= e.certos.length) return
        void sons.nota(midiEm(l.corda, l.casa, e.soltas)); tocados = [...tocados, l]; redesenhar()
      } }))
      if (onde !== undefined) { caixa.dataset.fixo = '1'; caixa.querySelector('.rolavel')!.scrollLeft = onde }
      conta.textContent = `${feitos.length} de ${e.certos.length}`; apagar.hidden = !tocados.length || !!certos
      conferirPronta()
    }
    redesenhar()
    return { corpo: [caixa, conta, apagar], pronta: () => tocados.length === e.certos.length, dada: () => tocados, revelar: () => redesenhar(e.certos),
      conferir: () => { const certo = corrigirCaminho(e, tocados); if (!certo) redesenhar(e.certos); return { certo } },
      tecla: (k) => { if (k.key !== 'Backspace' || !tocados.length) return false; tocados = tocados.slice(0, -1); redesenhar(); return true } }
  }

  /** Teclado na tela. Cada toque soa; no acorde, tocar de novo desmarca. */
  function vezTeclas(e: Extract<Exercicio, { tipo: 'teclas' }>): Vez {
    let tocadas: number[] = []
    const caixa = el('div', { className: 'figura clicavel' }), linha = el('p', { className: 'tocadas', role: 'status' })
    const apagar = el('button', { className: 'apagar', onclick: () => { if (fase === 'responde') { tocadas = []; redesenhar() } } }, 'Apagar')
    const redesenhar = (certos?: number[]) => {
      const onde = caixa.querySelector('.rolavel')?.scrollLeft
      const mostrar = certos ?? tocadas
      // Em "ache a nota", mostrar o Dó entregaria a resposta.
      caixa.replaceChildren(teclas({ de: e.de, ate: e.ate, guia: e.modo !== 'uma', marcas: [...new Set(mostrar)].map((midi) => ({ midi, texto: certos ? nomeNoExercicio(e, midi) : e.modo === 'ordem' ? String(tocadas.lastIndexOf(midi) + 1) : '●' })), aoTocar: (midi) => {
        if (fase !== 'responde') return
        void sons.nota(midi)
        if (e.modo === 'uma') tocadas = [midi]
        else if (e.modo === 'todas') tocadas = tocadas.includes(midi) ? tocadas.filter((x) => x !== midi) : [...tocadas, midi]
        else if (tocadas.length < e.certos.length) tocadas = [...tocadas, midi]
        redesenhar(); conferirPronta()
      } }))
      if (onde !== undefined) { caixa.dataset.fixo = '1'; caixa.querySelector('.rolavel')!.scrollLeft = onde }
      if (certos) delete caixa.dataset.fixo
      if (e.modo === 'ordem') linha.textContent = e.certos.map((_, i) => (certos ? nomeDoMidi(certos[i]) : tocadas[i] === undefined ? '·' : nomeDoMidi(tocadas[i]))).join('  ')
      apagar.hidden = e.modo === 'uma' || !tocadas.length || !!certos
      conferirPronta()
    }
    redesenhar()
    return { corpo: [caixa, ...(e.modo === 'ordem' ? [linha] : []), ...(e.modo === 'uma' ? [] : [apagar])],
      pronta: () => (e.modo === 'uma' ? tocadas.length === 1 : e.modo === 'ordem' ? tocadas.length === e.certos.length : tocadas.length > 1),
      dada: () => tocadas,
      revelar: () => redesenhar(e.modo === 'uma' ? [e.certos[0]] : e.certos),
      conferir: () => { const certo = corrigirTeclas(e, tocadas); redesenhar(certo ? tocadas : e.modo === 'uma' ? [e.certos[0]] : e.certos); return { certo } },
      tecla: (k) => { if (k.key !== 'Backspace' || !tocadas.length) return false; tocadas = tocadas.slice(0, -1); redesenhar(); return true } }
  }

  /** Ouve a voz e mostra se está acima ou abaixo. Não há resposta errada: a nota espera. */
  function vezCantar(e: Extract<Exercicio, { tipo: 'cantar' }>): Vez {
    let qual = 0, seguro = 0, surdoAte = 0, ultima = 0, oitava = lerGuardado('vozOitava', 0)
    const alvos = e.notas.map((m, i) => el('span', {}, e.silabas?.[i] ?? porExtenso(nomeDoMidi(m)), el('i', {})))
    const agulha = el('i', {}), medidor = el('div', { className: 'afinacao', role: 'img', 'aria-label': 'Acima ou abaixo da nota' }, agulha)
    const estado = el('p', { className: 'licao-estado', role: 'status' })
    const ligar = el('button', { className: 'principal', onclick: async () => { ligar.disabled = true; try { await mic.abrir(); mostrar(); tocar() } catch (erro) { estado.textContent = erro instanceof Error ? erro.message : String(erro) } ligar.disabled = false } }, mic.botao)
    const mostrar = () => { ligar.hidden = mic.aberto; medidor.hidden = !mic.aberto; if (!mic.aberto) estado.textContent = mic.convite }
    /** Enquanto a referência soa, não escuta: o microfone ouviria o alto-falante e daria certo sozinho. */
    function tocar() {
      const som = e.som ?? { grupos: e.notas.map((x) => [x]) }, passo = som.passo ?? 0.8
      const notas = { grupos: som.grupos.map((g) => g.map((x) => x + oitava * 12)), passo }
      surdoAte = performance.now() + ((som.grupos.length - 1) * passo + 2.4) * 1000; estado.textContent = 'Ouça…'
      void sons.tocar(notas)
    }
    const oitavas = el('div', { className: 'segmentos', role: 'group', 'aria-label': 'Altura da referência' }, ...([[-1, 'Voz grave'], [0, 'Voz aguda']] as const).map(([v, nome]) => el('button', { 'aria-pressed': String(v === oitava), 'data-oitava': v, onclick: () => {
      oitava = v; guardar('vozOitava', v)
      for (const b of oitavas.querySelectorAll<HTMLElement>('button')) b.setAttribute('aria-pressed', String(Number(b.dataset.oitava) === v))
      tocar()
    } }, nome)))
    const onda = new Float32Array(new ArrayBuffer(8192 * 4))
    const pintar = () => alvos.forEach((a, i) => { a.className = i < qual ? 'cantada' : i === qual ? 'agora' : ''; a.querySelector('i')!.style.width = `${i < qual ? 100 : i === qual ? Math.min(100, (seguro / e.segura) * 100) : 0}%` })
    function escutar(agora: number) {
      quadro = requestAnimationFrame(escutar)
      const a = mic.analisador, passou = (agora - ultima) / 1000
      if (!a || passou < 0.05 || fase !== 'responde') return
      ultima = agora
      if (agora < surdoAte) return
      a.getFloatTimeDomainData(onda)
      // Só o trecho mais novo: a janela inteira ainda teria a nota anterior.
      const f = mic.nivel() > 0.012 ? acharFrequencia(onda.subarray(4096), a.context.sampleRate) : null
      medidor.classList.toggle('calada', !f)
      if (!f) { estado.textContent = qual ? 'Continue…' : 'Pode cantar.'; seguro = Math.max(0, seguro - passou * 0.5); return pintar() }
      const d = distanciaDaNota(f, e.notas[qual]), dentro = Math.abs(d) <= 0.5
      agulha.style.left = `${50 + Math.max(-1, Math.min(1, d / 3)) * 48}%`
      medidor.classList.toggle('dentro', dentro)
      estado.textContent = dentro ? 'Isso! Segure.' : d < 0 ? 'Suba um pouco.' : 'Desça um pouco.'
      seguro = dentro ? seguro + Math.min(0.2, passou) : Math.max(0, seguro - passou * 0.7)
      if (seguro >= e.segura) { qual++; seguro = 0 }
      pintar()
      if (qual >= e.notas.length) corrigido(true, 'Você cantou na nota.')
    }
    mostrar(); pintar()
    if (mic.aberto) tocar()
    quadro = requestAnimationFrame(escutar)
    return { corpo: [el('div', { className: 'cantar-notas' }, ...alvos), medidor, estado, el('div', { className: 'fila' }, ligar, el('button', { 'data-ouvir': true, title: 'Ouvir (O)', onclick: () => tocar() }, icone('som'), 'Ouvir a nota')), oitavas], soltar: () => cancelAnimationFrame(quadro) }
  }

  function vezMissao(e: Extract<Exercicio, { tipo: 'missao' }>): Vez {
    const relogio = el('output', { className: 'missao-tempo' }, `${Math.floor(e.segundos / 60)}:${String(e.segundos % 60).padStart(2, '0')}`)
    const conta = e.conta && el('input', { inputMode: 'numeric', maxLength: 3, 'aria-label': e.conta, onkeydown: (k: KeyboardEvent) => { if (k.key === 'Enter') { k.stopPropagation(); acabar() } } })
    const perguntaConta = conta && el('label', { className: 'campo', hidden: true }, e.conta!, conta)
    let timer = 0, solto = false
    const acabar = () => {
      clearInterval(timer); sons.parar()
      const n = conta ? Number(conta.value) || 0 : 0
      corrigido(true, conta && e.meta ? (n >= e.meta ? `${n}: passou da meta de ${e.meta}!` : `${n}. A meta é ${e.meta}; amanhã sai mais.`) : undefined, false)
    }
    const pronto = el('button', { onclick: () => acabar() }, 'Já fiz')
    // Etapas que se repetem, como inspirar e soltar: a barra enche no tempo de cada uma.
    const ciclo = e.fases?.reduce((s, f) => s + f.segundos, 0) ?? 0, cheio = el('i', {}), nomeFase = el('strong', {}, e.fases?.[0].nome ?? '')
    const guia = e.fases && el('div', { className: 'respiro', role: 'status' }, nomeFase, el('span', {}, cheio))
    const guiar = (passou: number) => {
      if (!e.fases || passou < 0) return
      let t = passou % ciclo, i = 0
      while (t >= e.fases[i].segundos && i < e.fases.length - 1) { t -= e.fases[i].segundos; i++ }
      if (nomeFase.textContent !== e.fases[i].nome) nomeFase.textContent = e.fases[i].nome
      cheio.style.width = `${(t / e.fases[i].segundos) * 100}%`
    }
    const comecar = el('button', { className: 'principal', 'data-comecar': true, onclick: async () => {
      comecar.disabled = true
      if (sons.ctx.state !== 'running') await sons.ctx.resume()
      if (solto) return
      const inicio = sons.ctx.currentTime + 0.2
      let marcado = 0
      timer = window.setInterval(() => {
        const passou = sons.ctx.currentTime - inicio
        // Agenda os cliques um pouco antes: quem marca o tempo é o relógio de áudio.
        if (e.bpm) while (marcado * 60 / e.bpm < Math.min(passou + 0.5, e.segundos)) { sons.clique(inicio + (marcado * 60) / e.bpm, marcado % 4 === 0); marcado++ }
        guiar(passou)
        const falta = Math.max(0, Math.ceil(e.segundos - Math.max(0, passou)))
        relogio.textContent = `${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, '0')}`
        if (falta) return
        clearInterval(timer)
        if (!perguntaConta) return acabar()
        perguntaConta.hidden = false; pronto.textContent = 'Pronto'; conta!.focus()
      }, 100)
    } }, 'Começar')
    return { corpo: [...(guia ? [guia] : []), relogio, el('div', { className: 'fila' }, comecar, pronto), ...(perguntaConta ? [perguntaConta] : [])], soltar: () => { solto = true; clearInterval(timer) } }
  }
  const mod = (a: number, b: number) => ((a % b) + b) % b

  // Enquanto a lição está aberta, as teclas são dela: o R não pode começar uma gravação.
  function tecla(k: KeyboardEvent) {
    if (!elemento.isConnected) return document.removeEventListener('keydown', tecla, true)
    if (temDialogo() || (k.target as Element).closest?.('input, select, .compasso .bater')) return
    if (k.ctrlKey || k.metaKey || k.altKey) { if (/^[1-9z]$/i.test(k.key)) { k.preventDefault(); k.stopImmediatePropagation() } return }
    k.stopImmediatePropagation()
    if (k.repeat) return k.preventDefault()
    if (k.key === 'Escape') { k.preventDefault(); return void sair() }
    if (fase === 'responde' && vez?.tecla?.(k)) return k.preventDefault()
    const noBotao = (k.target as Element).closest?.('button')
    if (k.key === 'Enter' && !noBotao) { k.preventDefault(); if (!botao.disabled && (fase !== 'responde' || vez?.conferir)) seguir() }
    if (k.key.toLowerCase() === 'o') corpo.querySelector<HTMLButtonElement>('[data-ouvir]')?.click()
    if (k.key === ' ' && !noBotao) k.preventDefault()
  }
  document.addEventListener('keydown', tecla, true)
  if (pedido.aulas) mostrarAula(); else if (pedido.ideias.length) mostrarIdeia(); else proximo()
  return { elemento, tentarSair: sair }
}
