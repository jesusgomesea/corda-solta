// Usa o site em telas de celular, no Chrome sem janela: as 174 lições (uma parte por módulo de cada curso) e o resto. Fotos em fotos/. Uso: npm run celular
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { servir } from './servir.mjs'

const parte = process.argv[2]
if (!parte) {
  await rm('fotos', { recursive: true, force: true }); await mkdir('fotos')
  // Uma parte por módulo de cada curso, quatro por vez, para não sufocar o computador.
  const fila = ['geral', ...['violao', 'baixo', 'teclado', 'canto'].flatMap((c) => [1, 2, 3, 4].map((m) => `${c}-${m}`))], saidas = []
  await Promise.all(Array.from({ length: 4 }, async () => { for (let p; (p = fila.shift());) saidas.push(await new Promise((ok) => spawn(process.execPath, [process.argv[1], p], { stdio: 'inherit' }).on('exit', ok))) }))
  process.exit(saidas.some(Boolean) ? 1 : 0)
}
const dormir = (ms) => new Promise((r) => setTimeout(r, ms))
let falhas = 0
const conferir = (nome, certo, extra = '') => { if (!certo) falhas++; if (!certo || parte === 'geral') console.log(certo ? '✔' : '✖', nome, certo ? '' : JSON.stringify(extra).slice(0, 400)) }
const servidor = await servir(0, '/corda-solta/') // em uma pasta, como no GitHub Pages
const raiz = `http://localhost:${servidor.address().port}/corda-solta/`
const perfil = await mkdtemp(join(tmpdir(), 'corda-solta-'))
const chrome = spawn(process.env.CHROME ?? 'google-chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--mute-audio', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const limite = setTimeout(() => { console.log(`✖ ${parte}: passou de 90 segundos`); chrome.kill('SIGKILL'); process.exit(1) }, 90000)
let porta
for (let i = 0; i < 50 && !porta; i++) { await dormir(200); porta = await readFile(join(perfil, 'DevToolsActivePort'), 'utf8').then((t) => t.split('\n')[0]).catch(() => null) }
const alvo = (await fetch(`http://127.0.0.1:${porta}/json`).then((r) => r.json())).find((t) => t.type === 'page')
const canal = new WebSocket(alvo.webSocketDebuggerUrl), espera = new Map(), erros = []
await new Promise((ok) => { canal.onopen = ok })
let n = 0
canal.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) espera.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') erros.push(m.params.exceptionDetails.exception?.description); else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') erros.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`) }
const mandar = (method, params = {}) => new Promise((ok) => { espera.set(++n, ok); canal.send(JSON.stringify({ id: n, method, params })) })
const js = async (expression) => { const { result } = await mandar('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true }); if (result.exceptionDetails) throw new Error(`${expression.slice(0, 120)}\n${result.exceptionDetails.exception?.description}`); return result.result.value }
const tela = (width, height) => mandar('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true })
const foto = async (nome) => { await dormir(300); await writeFile(`fotos/${nome}.png`, Buffer.from((await mandar('Page.captureScreenshot')).result.data, 'base64')) }
const tocar = async (seletor) => { // toque de verdade, no meio do que está na tela
  const p = await js(`(() => { const e = document.querySelector(${JSON.stringify(seletor)}); if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })()`)
  if (!p) throw new Error(`Não achei ${seletor}`)
  await mandar('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p[0], y: p[1] }] }); await mandar('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await dormir(250)
}
const abrirSite = async () => { await mandar('Page.navigate', { url: raiz }); for (let i = 0; i < 40; i++) { await dormir(174); if (await js(`!!document.querySelector('main .tela')`).catch(() => false)) return } throw new Error('O site não abriu.') }
const progresso = () => js(`JSON.parse(localStorage.getItem('cordasolta.estudo') ?? '{}')`)
for (const d of ['Runtime', 'Log', 'Page', 'Network']) await mandar(`${d}.enable`)
await mandar('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 })

const RESPONDER = `(() => {
  const q = (s) => document.querySelector('.licao ' + s), todos = (s) => [...document.querySelectorAll('.licao ' + s)]
  window.__sabe ??= {}
  const ex = q('.exercicio')
  if (q('.licao-fim')) return 'fim'
  if (!ex || q('.licao-rodape').dataset.estado) { q('.licao-seguir').click(); return 'segue' }
  const tipo = ex.classList[1], chave = ex.querySelector('h2').textContent + (ex.querySelector('.figura:not(.clicavel) svg')?.outerHTML ?? '') + todos('.opcao span').map((x) => x.textContent).sort().join() + todos('.pecas:not(.postas) .peca').map((x) => x.textContent).sort().join(), sei = window.__sabe[chave], clique = (e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  if (tipo === 'escolha') (Math.random() < .7 && todos('.opcao').find((b) => b.querySelector('span').textContent === sei) || todos('.opcao')[Math.floor(Math.random() * todos('.opcao').length)]).click()
  else if (tipo === 'montar') { for (const t of sei?.split('  ') ?? todos('.pecas:not(.postas) .peca').map((x) => x.textContent)) { if (!q('.licao-seguir').disabled) break; todos('.pecas:not(.postas) .peca').find((b) => !b.disabled && b.textContent === t).click() } }
  else if (tipo === 'pares') { for (const a of todos('[data-par^="0-"]')) { a.click(); q('[data-par="1-' + a.dataset.par.slice(2) + '"]').click() } return tipo }
  else if (tipo === 'braco') { const m = /(\\d)ª corda, (?:casa (\\d+)|solta)/.exec(sei ?? ''); clique((m && q('[data-lugar="' + m[1] + '-' + (m[2] ?? 0) + '"]')) || q('.alvo')) }
  else if (tipo === 'caminho') {
    const toque = (l) => q('[data-lugar="' + l + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true }))
    if (sei) for (const l of sei.split('  ')) toque(l.replace('ª/', '-'))
    else for (let i = 0; i < 40 && q('.licao-seguir').disabled; i++) toque(q('.alvo').dataset.lugar)
  }
  else if (tipo === 'teclas') {
    // Os nomes vêm da resposta mostrada no erro; as teclas, das que ficaram marcadas.
    const nome = (t) => t.getAttribute('aria-label').split(' ')[0], vivas = () => todos('.tecla.viva'), s = sei && JSON.parse(sei)
    let antes = null
    const usadas = new Set() // dó e dó, uma oitava acima: o mesmo nome em duas teclas
    // Em acorde, a ordem não importa: basta apertar as teclas marcadas, seja qual for o nome escrito.
    if (s && s.nomes.length === s.midis.length && !q('.tocadas')) { for (const m of s.midis) clique(vivas().find((t) => +t.dataset.midi === m)) }
    else for (const x of s?.nomes ?? [nome(vivas()[0]), nome(vivas()[1])]) { const c = (s ? s.midis : vivas().map((t) => +t.dataset.midi)).filter((m) => nome(vivas().find((t) => +t.dataset.midi === m)) === x).filter((m) => !s || s.nomes.length !== s.midis.length || !usadas.has(m)).sort((a, b) => (antes === null ? a - b : Math.abs(a - antes) - Math.abs(b - antes))); antes = c[0]; usadas.add(antes); clique(vivas().find((t) => +t.dataset.midi === antes)) }
    for (let i = 0; q('.licao-seguir').disabled && i < 12; i++) clique(vivas()[i])
    q('.licao-seguir').click()
    const r = q('.licao-recado strong').textContent
    if (r.startsWith('Resposta: ')) window.__sabe[chave] = JSON.stringify({ nomes: r.slice(10).split('  '), midis: todos('.tecla.marcada').map((t) => +t.dataset.midi) })
    return tipo
  }
  else if (tipo === 'desenhar') { if (sei) sei.split(' ').forEach((c, i) => { if (c !== '0') clique(q('[data-casa="' + (6 - i) + '-' + (c === '×' ? 0 : c) + '"]')) }) }
  else { q('.licao-seguir').click(); return tipo }
  q('.licao-seguir').click()
  const r = q('.licao-recado strong').textContent
  if (r.startsWith('Resposta: ')) window.__sabe[chave] = r.slice(10)
  return tipo
})()`
/** O que não cabe, está escondido ou é pequeno demais para o dedo. */
const CABE = `(() => {
  const c = document.querySelector('.licao-corpo'), r = document.querySelector('.licao-rodape').getBoundingClientRect(), ruim = []
  if (c.scrollWidth > c.clientWidth + 1) ruim.push('passa da largura ' + c.scrollWidth + '/' + c.clientWidth)
  if (r.bottom > innerHeight + 1 || c.clientHeight < innerHeight * .35) ruim.push('rodapé toma a tela')
  for (const b of document.querySelectorAll('.licao button:not([hidden])')) { const x = b.getBoundingClientRect(); if (x.width && (x.width < 44 || x.height < 44)) ruim.push('botão pequeno: ' + b.textContent); if (b.scrollWidth > b.clientWidth + 1) ruim.push('texto cortado: ' + b.textContent) }
  for (const b of [...document.querySelectorAll('.licao .alvo')].slice(0, 3)) { const x = b.getBoundingClientRect(); if (x.width < 40 || x.height < 40) ruim.push('alvo pequeno: ' + Math.round(x.width) + '×' + Math.round(x.height)) }
  for (const t of document.querySelectorAll('.licao .tecla.viva')) { const x = t.querySelector('rect').getBoundingClientRect(); if (x.width < (t.classList.contains('preta') ? 26 : 40)) { ruim.push('tecla estreita: ' + Math.round(x.width)); break } }
  return ruim
})()`
const abrirCanto = async () => { await abrirDeNovo(); await js(`document.querySelector('[data-licao="ouvido.tom"]').click()`); await dormir(200); for (let i = 0; i < 90 && !await js(`!!document.querySelector('.licao .exercicio.cantar')`); i++) await js(RESPONDER) }
/** Redesenha a trilha sem recarregar a página, para o microfone de mentira continuar. */
const abrirDeNovo = async () => { await js(`document.querySelector('.abas button:nth-child(2)').click(); document.querySelector('.abas button:nth-child(1)').click()`); await dormir(174) }
const fazer = async (olhar = async () => {}) => { for (let i = 0; i < 160; i++) { await olhar(); if (await js(RESPONDER) === 'fim') return } throw new Error('A lição não acabou.') }

try {
  await tela(360, 740)
  await abrirSite()
  if (parte !== 'geral') {
    // Todas as lições do módulo abertas, e cada uma do começo ao fim, na tela mais comum e na menor.
    const ids = await js(`(() => { document.querySelector('[data-curso="${parte.split('-')[0]}"]').click(); document.querySelector('[data-modulo="${parte.split('-')[1]}"]').click(); return [...document.querySelectorAll('.no')].map((b) => b.dataset.licao) })()`)
    // Cada módulo de baixo com um instrumento: o braço de 6 cordas é mais alto e também tem de caber.
    if (parte.startsWith('baixo')) await js(`localStorage.setItem('cordasolta.baixo', '${JSON.stringify([{ cordas: 6, afinacao: 'padrao' }, { cordas: 5, afinacao: 'padrao' }, { cordas: 6, afinacao: 'um' }, { cordas: 5, afinacao: 'solta' }][parte.slice(-1) - 1])}')`)
    // Com a prática ligada, para passar também pelos exercícios de tocar.
    await js(`localStorage.setItem('cordasolta.tenhoInstrumento', '{"violao":true,"teclado":true,"baixo":true}')`)
    await js(`localStorage.setItem('cordasolta.estudo', JSON.stringify({ meta: 30, dias: {}, abertas: [], licoes: Object.fromEntries(${JSON.stringify(ids)}.map((k) => [k, { vezes: 1, melhor: 1, nivel: 0, ultima: '2026-01-01' }])) }))`)
    await abrirSite()
    const vistos = new Set()
    for (const [i, id] of ids.entries()) {
      await tela(...(i % 2 ? [320, 568] : [360, 740]))
      await js(`document.querySelector('[data-licao="${id}"]').click()`); await dormir(120)
      await fazer(async () => {
        const [ruim, tipo] = await js(`[${CABE}, document.querySelector('.licao .exercicio')?.classList[1] ?? 'aula']`)
        if (ruim.length) { conferir(`${id}, ${tipo}`, false, [ruim, await js(`document.querySelector('.licao h1, .licao h2').textContent`)]); if (falhas < 4) await foto(`falha-${parte}-${falhas}`) }
        if (!vistos.has(tipo) && i % 2 === 0) { vistos.add(tipo); await foto(`m${parte}-${tipo}`) }
      })
      await js(`document.querySelector('.licao-seguir').click()`); await dormir(60)
    }
    const p = await progresso()
    conferir('todas ficaram guardadas', ids.every((k) => p.licoes[k].vezes === 2), ids.filter((k) => p.licoes[k].vezes !== 2))
    conferir('sem erros no console', !erros.length, erros)
    console.log(falhas ? `${parte}: ${falhas} falha(s)` : `${parte}: ${ids.length} lições certas.`)
  } else {
    conferir('174 lições em quatro cursos, com o começo de cada módulo aberto', await js(`(() => { let n = 0; for (const c of ['canto', 'teclado', 'baixo', 'violao']) { document.querySelector('[data-curso="' + c + '"]').click(); for (const m of [2, 3, 4, 1]) { document.querySelector('[data-modulo="' + m + '"]').click(); n += document.querySelectorAll('.no').length; if (document.querySelectorAll('.no:not(:disabled)').length !== 1) return c + m } } return n })()`) === 174)
    await foto('inicio')
    await tocar('[data-continuar]')
    conferir('o toque abre a primeira lição', await js(`document.querySelector('.licao header small').textContent`) === 'O que é um som')
    conferir('começa pela aula, com exemplo e resumo', await js(`document.querySelectorAll('.aula section').length >= 5 && !!document.querySelector('.aula-exemplo')`)); await foto('aula')
    await js(`document.querySelector('.licao-corpo').scrollTop = 1e5`); await foto('aula-fim'); await tocar('.licao-seguir'); await foto('pergunta')
    await tocar('.licao-ver-aula'); await foto('rever'); conferir('dá para reler a aula', await js(`!!document.querySelector('dialog .aula')`)); await js(`document.querySelector('dialog').close()`)
    for (let i = 0; i < 20 && !await js(`!!document.querySelector('.licao .exercicio.escolha')`); i++) await js(RESPONDER)
    await tocar('.licao-nao-sei'); await foto('nao-sei'); conferir('"Não sei" mostra a resposta', await js(`!!document.querySelector('.licao .opcao.certa')`))
    // Errar de propósito
    const errou = async () => js(`(() => { const q = (s) => document.querySelector('.licao ' + s); for (let v = 0; v < 40; v++) { if (q('.exercicio.escolha') && !q('.licao-rodape').dataset.estado) { q('.opcao').click(); q('.licao-seguir').click(); if (q('.licao-rodape').dataset.estado === 'errado') return true } if (q('.licao-fim')) return false; if (q('.licao-rodape').dataset.estado) q('.licao-seguir').click(); else if (!q('.exercicio.escolha')) q('.licao-nao-sei').click() } return false })()`)
    conferir('erra uma pergunta', await errou()); await foto('erro')
    conferir('o erro explica o que respondeu, o porquê e onde reler', await js(`(() => { const r = document.querySelector('.licao-recado'); return /Você /.test(r.textContent) && !!r.querySelector('.porque') && !!r.querySelector('.reler') })()`))
    await tocar('.licao .reler'); conferir('reler abre no trecho certo', await js(`!!document.querySelector('dialog .aula')`)); await foto('reler'); await js(`document.querySelector('dialog').close()`)
    // Botão Voltar do celular
    await js('history.back()'); await dormir(400)
    conferir('Voltar pergunta antes de sair', await js(`!!document.querySelector('dialog[open]') && !!document.querySelector('.licao')`))
    await tocar('dialog button:not(.principal)'); await dormir(300)
    conferir('desistir continua na lição', await js(`!!document.querySelector('.licao') && !document.querySelector('dialog')`))
    await js('history.back()'); await dormir(400); await tocar('dialog .principal'); await dormir(400)
    conferir('confirmar sai da lição, e não do site', await js(`!document.querySelector('.licao') && !!document.querySelector('.modulos')`) && (await js('location.href')) === raiz)
    await tocar('[data-continuar]'); await fazer(); await foto('fim'); conferir('o fim lista o que errou, com o porquê', await js(`document.querySelectorAll('.fim-erros > div p').length`) > 0); await js(`document.querySelector('.licao-seguir').click()`); await dormir(400)
    conferir('acabar uma lição guarda e abre a seguinte', !!(await progresso()).licoes['sons.propriedades'] && await js(`document.querySelector('.no.agora').dataset.licao`) === 'sons.cifras')
    conferir('depois da lição, o Voltar não fica preso', !(await js('history.state?.licao')))
    conferir('o dia cabe em uma linha', await js(`document.querySelector('.dia').offsetHeight < 90`)); await foto('caminho')

    // Compasso de testar: encher, não caber, ouvir e bater junto
    await js(`document.querySelector('[data-testar=ritmo]').click()`); await dormir(200)
    const Q = (s) => `document.querySelector('dialog .compasso ${s}')`, diz = () => js(`${Q('.compasso-estado')}.textContent`), por = (d) => js(`${Q(`[data-figura="${d}"]`)}.click()`)
    conferir('o compasso começa dizendo quanto falta', (await diz()).startsWith('Faltam 2 tempos')); await foto('compasso')
    await por(6); conferir('explica por que a figura não cabe', /dura 3 tempos.*Não cabe/.test(await diz()), await diz())
    await por(2); await por(2); conferir('diz quando fecha, com a conta', await diz() === 'Fechou! 2 + 1 + 1 = 4 tempos. Aperte Ouvir.', await diz())
    await js(`${Q('[data-compasso=ouvir]')}.click()`)
    const acesos = await js(`(async () => { const v = []; for (let i = 0; i < 230; i++) { const x = ${Q('.compasso-bloco.soando')}?.dataset.de; if (x && x !== v.at(-1)) v.push(x); await new Promise((r) => setTimeout(r, 20)) } return v.join(' ') })()`); await foto('compasso-ouvindo')
    conferir('as figuras acendem quando soam', acesos.startsWith('0 4 6 0'), acesos)
    await js(`${Q('[data-compasso=ouvir]')}.click()`); conferir('parar apaga tudo', await js(`!${Q('.soando')}`))
    await js(`[...document.querySelectorAll('dialog .compasso .segmentos button')].find((b) => b.textContent === '6/8').click(); ${Q('[data-compasso=exemplo]')}.click(); [...document.querySelectorAll('dialog .compasso .segmentos button')].find((b) => b.textContent === 'Rápido').click(); ${Q('[data-compasso=bater]')}.click()`)
    await js(`(async () => { let antes = null; for (let i = 0; i < 1740 && !${Q('.bater')}.hidden; i++) { const x = ${Q('.compasso-bloco.soando')}?.dataset.de ?? null; if (x !== null && x !== antes) ${Q('.bater')}.dispatchEvent(new PointerEvent('pointerdown')); antes = x; await new Promise((r) => setTimeout(r, 6)) } })()`)
    conferir('bater junto no 6/8 é reconhecido', (await diz()).startsWith('Isso!'), await diz()); await foto('compasso-68')
    for (const l of [320, 360]) { await tela(l, 740); await dormir(120); const ruim = await js(`(() => { const q = document.querySelector('dialog'), c = q.querySelector('.quadro-corpo'), r = []; if (c.scrollWidth > c.clientWidth + 1 || q.scrollWidth > q.clientWidth + 1) r.push('passa da largura'); for (const b of q.querySelectorAll('.compasso button:not([hidden])')) { const x = b.getBoundingClientRect(); if (x.height < 44 || x.width < 34 || b.scrollWidth > b.clientWidth + 1) r.push(b.textContent + ' ' + Math.round(x.width) + '×' + Math.round(x.height)) } return r })()`); conferir(`o compasso cabe em ${l}`, !ruim.length, ruim) }
    await foto('compasso-360'); await js(`document.querySelector('dialog .compasso-figuras').scrollIntoView()`); await foto('compasso-figuras')
    await js(`document.querySelector('dialog').close()`); await dormir(200)
    await tocar('[data-ler="ritmo"]'); conferir('ler a teoria da unidade inteira', await js(`document.querySelectorAll('.licao .aula').length`) === 3); await foto('ler-unidade'); await tocar('.licao-seguir'); await dormir(300)
    conferir('fechar a leitura volta à trilha', await js(`!document.querySelector('.licao')`))
    // O braço: um toque de verdade marca a casa, e a tela não volta para o começo
    await js(`(() => { const p = JSON.parse(localStorage.getItem('cordasolta.estudo')); for (const k of ['sons.cifras', 'braco.semitom', 'braco.acidentes', 'ritmo.figuras']) p.licoes[k] = { vezes: 1, melhor: 1, nivel: 5, ultima: '2026-12-28' }; localStorage.setItem('cordasolta.estudo', JSON.stringify(p)) })()`)
    await abrirSite(); await js(`document.querySelector('[data-licao="braco.corda6"]').click()`); await dormir(200)
    for (let i = 0; i < 90 && !await js(`!!document.querySelector('.licao .exercicio.braco')`); i++) await js(RESPONDER)
    await tocar('.licao [data-lugar="6-8"]')
    conferir('tocar na casa 8 marca e fica à vista', await js(`(() => { const m = document.querySelector('.licao .marca circle')?.getBoundingClientRect(); return !!m && m.x > 0 && m.right < innerWidth && !document.querySelector('.licao-seguir').disabled })()`))
    await foto('braco'); await js('history.back()'); await dormir(300); await tocar('dialog .principal'); await dormir(300)

    // Ritmo, com o dedo
    await js(`document.querySelector('[data-licao="ritmo.compasso"]').click()`); await dormir(200)
    for (let i = 0; i < 90 && !await js(`!!document.querySelector('.licao .exercicio.ritmo')`); i++) await js(RESPONDER)
    const ritmo = await js(`(async () => { const q = (s) => document.querySelector('.licao ' + s); q('[data-comecar]').click(); let antes = null; for (let i = 0; i < 2500 && !q('.licao-rodape').dataset.estado; i++) { const a = q('.batida .agora'); if (a && a !== antes && !a.classList.contains('passa')) q('.bater').dispatchEvent(new PointerEvent('pointerdown')); antes = a; await new Promise((r) => setTimeout(r, 6)) } return q('.licao-rodape').dataset.estado + ' ' + q('.licao-recado').textContent })()`)
    conferir('bater no tempo é aceito', ritmo.startsWith('certo'), ritmo)
    await js('history.back()'); await dormir(300); await tocar('dialog .principal'); await dormir(300)

    // Sem instrumento, a aula não pede para tocar; quem tem, liga
    const tipos = async () => { const v = new Set(); await js(`document.querySelector('[data-licao="sons.cordas"]').click()`); await dormir(174); for (let i = 0; i < 160; i++) { v.add(await js(`document.querySelector('.licao .exercicio')?.classList[1] ?? ''`)); if (await js(RESPONDER) === 'fim') break } await js(`document.querySelector('.licao-seguir').click()`); await dormir(300); return v }
    conferir('sem instrumento, nada pede para tocar', !(await tipos()).has('tocar'))
    await tocar('.praticar input'); await foto('praticar')
    conferir('ligar a prática acrescenta os exercícios', (await tipos()).has('tocar'))

    // Microfone: abre só quando pedido e é solto ao sair
    await js(`(() => { window.__trilhas = []; const antes = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async (r) => { const ctx = new AudioContext(), s = ctx.createMediaStreamDestination(), g = ctx.createGain(); g.gain.value = .2; g.connect(s); for (let h = 1; h < 7; h++) { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = 82.407 * h; v.gain.value = 1 / h ** 1.4; o.connect(v).connect(g); o.start() } window.__pedido = r; __trilhas.push(...s.stream.getTracks()); return s.stream } })()`)
    await js(`document.querySelector('[data-licao="sons.cordas"]').click()`); await dormir(200)
    for (let i = 0; i < 90 && !await js(`!!document.querySelector('.licao .exercicio.tocar')`); i++) await js(RESPONDER)
    conferir('o microfone não abre sozinho', await js('__trilhas.length') === 0); await foto('microfone')
    await tocar('.licao .exercicio .principal'); await dormir(1800)
    conferir('ouve o Mi grave e aceita', await js(`document.querySelector('.licao-rodape').dataset.estado`) === 'certo' && await js('__pedido.audio.noiseSuppression') === false)
    await js('history.back()'); await dormir(300); if (await js(`!!document.querySelector('dialog')`)) await tocar('dialog .principal'); await dormir(200)
    conferir('sair solta o microfone', await js(`__trilhas.every((t) => t.readyState === 'ended')`))

    // Teclado e canto
    await tocar('[data-curso="teclado"]'); await foto('curso-teclado')
    await js(`document.querySelector('[data-licao="teclas.grupos"]').click()`); await dormir(200); await foto('teclado-ideia')
    for (let i = 0; i < 90 && !await js(`!!document.querySelector('.licao .exercicio.teclas')`); i++) await js(RESPONDER)
    await tocar('.licao [data-midi="65"]')
    conferir('tocar na tecla marca e deixa conferir', await js(`!!document.querySelector('.licao .tecla.marcada[data-midi="65"]') && !document.querySelector('.licao-seguir').disabled`)); await foto('teclado')
    await js('history.back()'); await dormir(300); await tocar('dialog .principal'); await dormir(300)
    await js(`(() => { const ctx = new AudioContext(), s = ctx.createMediaStreamDestination(), g = ctx.createGain(); g.gain.value = 0; g.connect(s); const os = [1, 2, 3, 4, 5].map((h) => { const o = ctx.createOscillator(), v = ctx.createGain(); v.gain.value = .5 / h; o.connect(v).connect(g); o.start(); return o }); window.__voz = (m) => { g.gain.value = m === null ? 0 : .3; if (m !== null) os.forEach((o, i) => { o.frequency.value = 440 * 2 ** ((m - 69) / 12) * (i + 1) }) }; navigator.mediaDevices.getUserMedia = async () => s.stream.clone() })()`)
    await tocar('[data-curso="canto"]'); await js(`(() => { const p = JSON.parse(localStorage.getItem('cordasolta.estudo')); for (const k of ['ouvido.solfejo', 'ouvido.passos']) p.licoes[k] = { vezes: 1, melhor: 1, nivel: 5, ultima: '2026-12-28' }; localStorage.setItem('cordasolta.estudo', JSON.stringify(p)) })()`)
    await abrirCanto()
    await foto('canto'); await tocar('.licao .exercicio .principal'); await dormir(300)
    const semVoz = await js(`document.querySelector('.licao-estado').textContent`)
    await js('__voz(62)'); await dormir(700)
    conferir('enquanto a referência toca, não escuta', semVoz === 'Ouça…' && await js(`document.querySelector('.licao-estado').textContent`) === 'Ouça…', semVoz)
    for (let i = 0; i < 40 && await js(`document.querySelector('.licao-estado').textContent`) === 'Ouça…'; i++) await dormir(174)
    await js('__voz(51)'); await dormir(500); const baixo = await js(`document.querySelector('.licao-estado').textContent`)
    await js('__voz(54)'); await dormir(500); const alto = await js(`document.querySelector('.licao-estado').textContent`); await foto('canto-ouvindo')
    conferir('diz para subir ou descer', baixo === 'Suba um pouco.' && alto === 'Desça um pouco.' && !await js(`document.querySelector('.licao-rodape').dataset.estado`), [baixo, alto])
    for (const m of [52, 53, 52]) { await js(`__voz(${m})`); await dormir(1000) } // mi, fá, mi, uma oitava abaixo
    conferir('cantar mi, fá, mi em outra oitava é aceito', await js(`document.querySelector('.licao-rodape').dataset.estado`) === 'certo', await js(`document.querySelector('.licao').textContent`)); await foto('canto-certo')
    await js('history.back()'); await dormir(300); if (await js(`!!document.querySelector('dialog')`)) await tocar('dialog .principal'); await dormir(300)
    await tocar('[data-curso="violao"]')

    // Novidades
    const selo = () => js(`(() => { const s = document.querySelector('.selo'); return s.hidden ? '' : s.textContent })()`)
    conferir('quem chega agora não vê aviso atrasado', await selo() === '')
    await tocar('.abas button:nth-child(3)'); const quantas = await js(`document.querySelectorAll('.novidades article').length`); await foto('novidades')
    conferir('a aba mostra os commits, sem assinatura nem e-mail', quantas >= 4 && !await js(`/Co-Authored|@/.test(document.querySelector('.novidades').textContent)`), quantas)
    await js(`(() => { const c = document.querySelectorAll('.novidades article'); localStorage.setItem('cordasolta.novidadeVista', '"sumiu"') })()`); await abrirSite()
    conferir('quem ficou sem ver recebe o número no sino', await selo() === String(quantas), await selo()); await foto('sino')
    await js(`localStorage.removeItem('cordasolta.novidadeVista')`); await abrirSite(); conferir('quem já estudava é avisado da aba nova', await selo() === '1', await selo())
    await js(`localStorage.setItem('cordasolta.novidadeVista', '"sumiu"')`); await abrirSite()
    await tocar('.abas button:nth-child(3)'); conferir('abrir a aba limpa o aviso e marca as novas', await selo() === '' && await js(`document.querySelectorAll('.novidades .nova').length`) === quantas)

    // Baixo: cordas, afinação e afinador
    await tocar('.abas button:nth-child(1)'); await tocar('[data-curso="baixo"]'); await foto('curso-baixo')
    await js(`(() => { navigator.mediaDevices.getUserMedia = async () => { const ctx = new AudioContext(), s = ctx.createMediaStreamDestination(), g = ctx.createGain(); g.gain.value = .3; g.connect(s); window.__graves = [1, 2, 3, 4].map((h) => { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = 30.868 * h; v.gain.value = [.3, .5, .35, .2][h - 1]; o.connect(v).connect(g); o.start(); return o }); window.__trilhas = s.stream.getTracks(); return s.stream } })()`)
    await tocar('[data-meu-baixo]')
    const cordas = () => js(`[...document.querySelectorAll('dialog .baixo-cordas strong')].map((x) => x.textContent).join(' ')`), afinar = (v) => js(`(() => { const s = document.querySelector('dialog .baixo-ajuste select'); s.value = '${v}'; s.dispatchEvent(new Event('change')) })()`)
    conferir('no site, o baixo começa com 4 cordas', await cordas() === 'Sol Ré Lá Mi', await cordas())
    await js(`document.querySelector('dialog [data-cordas="5"]').click()`); conferir('5 cordas: Si na mais grossa', await cordas() === 'Sol Ré Lá Mi Si', await cordas()); await foto('meu-baixo')
    await js(`document.querySelector('dialog [data-afinar]').click()`); await dormir(1500)
    const ouviu = await js(`document.querySelector('dialog .baixo-afinar').textContent`); conferir('o afinador ouve o Si grave', /Si.*5ª corda: afinada/.test(ouviu), ouviu)
    await js(`__graves.forEach((o, i) => { o.frequency.value = 40 * (i + 1) })`); await dormir(1500); const outra = await js(`document.querySelector('dialog .baixo-afinar').textContent`); conferir('e diz para apertar o Mi que está baixo', /Mi.*4ª corda: grave demais, aperte/.test(outra), outra)
    await js(`document.querySelector('dialog .baixo-afinar').scrollIntoView()`); await foto('meu-baixo-afinador')
    for (const l of [320, 360]) { await tela(l, 740); await dormir(120); const ruim = await js(`(() => { const c = document.querySelector('dialog .quadro-corpo'), r = []; if (c.scrollWidth > c.clientWidth + 1) r.push('passa da largura'); for (const b of c.querySelectorAll('.baixo-cordas strong')) if (b.offsetHeight > 30) r.push('nome quebrado: ' + b.textContent); for (const b of c.querySelectorAll('button:not([hidden]), select')) { const x = b.getBoundingClientRect(); if (x.width && (x.height < 44 || x.width < 44)) r.push(b.textContent + ' ' + Math.round(x.width) + '×' + Math.round(x.height)) } return r })()`); conferir(`Meu baixo cabe em ${l}`, !ruim.length, ruim) }
    await afinar('um'); conferir('1 tom abaixo desce todas', await cordas() === 'Fá Dó Sol Ré Lá', await cordas())
    await afinar('padrao'); await js(`document.querySelector('dialog .baixo-cordas li:last-child button').click()`); conferir('uma corda pode mudar sozinha', await cordas() === 'Sol Ré Lá Mi Si bemol' && await js(`document.querySelector('dialog .baixo-ajuste select').value`) === 'livre', await cordas())
    await afinar('padrao'); await js(`document.querySelector('dialog').close()`); await dormir(300)
    conferir('fechar solta o microfone e o curso mostra a escolha', await js(`__trilhas.every((t) => t.readyState === 'ended') && document.querySelector('.meu-baixo').textContent.includes('5 cordas: Sol, Ré, Lá, Mi, Si')`), await js(`document.querySelector('.meu-baixo').textContent`))
    await js(`document.querySelector('[data-licao="bxinicio.papel"]').click()`); await dormir(200); await foto('baixo-aula'); await js('history.back()'); await dormir(300); if (await js(`!!document.querySelector('dialog')`)) await tocar('dialog .principal'); await dormir(300)
    await tocar('.abas button:nth-child(2)'); await js(`localStorage.removeItem('cordasolta.consulta')`); await abrirSite(); await tocar('.abas button:nth-child(2)'); await js(`[...document.querySelectorAll('.consulta button')].find((b) => b.textContent === 'Escala').click()`); await dormir(150)
    conferir('a consulta abre no baixo de 5 cordas', await js(`document.querySelector('.consulta svg.braco').querySelectorAll('.corda').length`) === 5 && await js(`!!document.querySelector('.como-tocar')`)); await foto('consulta-baixo')
    await js(`[...document.querySelectorAll('.consulta button')].find((b) => b.textContent === 'Guitarra').click(); [...document.querySelectorAll('.consulta button')].find((b) => b.textContent === 'Acorde').click()`); await tocar('.abas button:nth-child(1)'); await tocar('[data-curso="violao"]')

    // Outras abas, temas e larguras
    await tocar('.abas button:nth-child(2)'); await foto('acordes')
    await js(`[...document.querySelectorAll('.consulta button')].find((b) => b.textContent === 'Escala').click()`); await dormir(100)
    await js(`(() => { for (const [i, v] of [[0, 'A'], [1, 'pentaMenor']]) { const s = document.querySelectorAll('.consulta-escolhas select')[i]; s.value = v; s.dispatchEvent(new Event('change')) } })()`)
    conferir('mostra como tocar a escala, com dedos, tablatura e riffs', await js(`document.querySelectorAll('.como-quadro .marca').length`) === 12 && await js(`document.querySelectorAll('.riff svg.tab').length`) === 4)
    const vistas = await js(`(async () => { document.querySelector('[data-subir]').click(); const v = []; for (let i = 0; i < 260; i++) { const m = document.querySelector('.como-quadro .marca.soando')?.dataset.nota, t = document.querySelector('.como-quadro .casa-tab.soando')?.textContent; if (m && m !== v.at(-1)?.[0]) { const x = document.querySelector('.como-quadro .marca.soando circle').getBoundingClientRect(); v.push([m, t, x.left >= 0 && x.right <= innerWidth]) } await new Promise((r) => setTimeout(r, 20)) } return v })()`)
    conferir('as notas acendem na ordem, no braço e na tablatura', vistas.map((v) => v[0]).join(' ').startsWith('6-5 6-8 5-5 5-7 4-5') && vistas.every(([m, t, dentro]) => m.split('-')[1] === t && dentro), vistas)
    for (const l of [320, 360]) { await tela(l, 740); await dormir(174); conferir(`como tocar cabe em ${l}`, await js(`document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.como-tocar button, .como-tocar select')].every((b) => b.getBoundingClientRect().height >= 44)`)) }
    await js(`document.querySelector('.como-tocar').scrollIntoView()`); await foto('como-tocar'); await js(`document.querySelector('.riff').scrollIntoView()`); await foto('riffs')
    await tocar('.abas button:nth-child(4)'); await foto('ajustes')
    await js(`[...document.querySelectorAll('.ajustes button')].find((b) => b.textContent === 'Escuro').click()`); await tocar('.abas button:nth-child(1)'); await foto('escuro')
    conferir('o tema escolhido vale', await js('getComputedStyle(document.body).backgroundColor') === 'rgb(14, 14, 15)')
    for (const [l, a] of [[320, 568], [390, 844], [844, 390], [1280, 800]]) {
      await tela(l, a)
      for (const i of [1, 2, 3, 4]) { await js(`document.querySelector('.abas button:nth-child(${i})').click()`); await dormir(120); conferir(`aba ${i} cabe em ${l}`, await js('document.documentElement.scrollWidth <= innerWidth'), await js('document.documentElement.scrollWidth')) }
      await js(`document.querySelector('.abas button:nth-child(1)').click()`); if (l !== 390) await foto(`largura-${l}`)
    }
    await tela(360, 740)

    // Sem internet
    await js('navigator.serviceWorker.ready.then(() => 1)'); await dormir(500)
    await new Promise((ok) => { servidor.close(ok); servidor.closeAllConnections() })
    await abrirSite()
    conferir('abre sem internet, com fonte e progresso', await js(`document.fonts.load("16px 'Ubuntu Sans'").then((f) => f.length > 0)`) && await js(`document.querySelectorAll('.no.feita').length`) >= 1)
    const deFora = erros.filter((e) => !/Failed to load|ERR_/.test(e ?? ''))
    conferir('sem erros no console', !deFora.length, deFora)
    console.log(falhas ? `geral: ${falhas} falha(s)` : 'geral: tudo certo.')
  }
} catch (erro) { falhas++; console.log(`✖ ${parte}:`, erro.message); await foto(`falha-${parte}`) }
clearTimeout(limite)
const saiu = new Promise((r) => chrome.once('exit', r)); chrome.kill(); await saiu
await rm(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
process.exit(falhas ? 1 : 0)
