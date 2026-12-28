// Monta o site em publico/, ou os testes. Uso: node ferramentas/compilar.mjs [testes]
import { build, transform } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'

/** Mensagens dos commits, para a aba Novidades. Quem hospeda às vezes baixa só o último: aí busca o resto. */
function novidades() {
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true') try { git('fetch', '--unshallow') } catch { console.warn('Histórico incompleto: a aba Novidades pode ficar curta.') }
    return lerCommits(git('log', '--no-merges', '-100', `--format=${FORMATO}`))
  } catch { console.warn('Sem o Git, a aba Novidades fica vazia.'); return [] }
}

// O mesmo módulo que o site usa, traduzido na hora: nem todo Node lê TypeScript.
const { code } = await transform(await readFile('src/novidades.ts', 'utf8'), { loader: 'ts' })
const { FORMATO, lerCommits } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)

const comum = { bundle: true, target: 'es2022', charset: 'utf8', logLevel: 'warning' }
if (process.argv[2] === 'testes') {
  await rm('dist-testes', { recursive: true, force: true })
  const entryPoints = (await readdir('testes')).filter((n) => n.endsWith('.test.ts')).map((n) => `testes/${n}`)
  await build({ ...comum, platform: 'node', format: 'esm', outdir: 'dist-testes', outExtension: { '.js': '.mjs' }, entryPoints })
} else {
  await rm('publico', { recursive: true, force: true })
  await mkdir('publico')
  const { version } = JSON.parse(await readFile('package.json', 'utf8'))
  const feito = await build({ ...comum, define: { VERSAO: JSON.stringify(version), NOVIDADES: JSON.stringify(novidades()) }, format: 'iife', minify: true, write: false, outdir: 'm', entryPoints: { app: 'src/app.ts', estilo: 'src/estilo.css' }, external: ['*.woff2'] })
  // O nome muda quando o conteúdo muda: ninguém fica preso em um arquivo velho guardado pelo navegador.
  const nomes = {}
  for (const [nome, ext] of [['app', 'js'], ['estilo', 'css']]) {
    const dados = feito.outputFiles.find((f) => f.path.endsWith(`${nome}.${ext}`)).contents
    nomes[`${nome}.${ext}`] = `${nome}.${createHash('sha256').update(dados).digest('hex').slice(0, 10)}.${ext}`
    await writeFile(`publico/${nomes[`${nome}.${ext}`]}`, dados)
  }
  const trocar = (t) => Object.entries(nomes).reduce((s, [de, para]) => s.replaceAll(`./${de}`, `./${para}`), t)
  const fixos = (await readdir('recursos')).filter((n) => /\.(png|svg|woff2|webmanifest|txt)$/.test(n))
  for (const n of fixos) await cp(`recursos/${n}`, `publico/${n}`)
  const pagina = trocar(await readFile('src/index.html', 'utf8'))
  await writeFile('publico/index.html', pagina)
  const arquivos = ['./', ...Object.values(nomes).map((n) => `./${n}`), ...fixos.filter((n) => !n.endsWith('.txt')).map((n) => `./${n}`)]
  const hash = createHash('sha256').update(pagina)
  for (const n of fixos) hash.update(await readFile(`recursos/${n}`))
  const sw = (await readFile('src/sw.js', 'utf8')).replace('/*ARQUIVOS*/[]', JSON.stringify(arquivos)).replace('/*VERSAO*/', hash.digest('hex').slice(0, 12))
  await writeFile('publico/sw.js', sw)
}
