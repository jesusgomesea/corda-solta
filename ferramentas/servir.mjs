// Serve publico/ neste computador. Uso: node ferramentas/servir.mjs [--rede]
// Com --rede, quem está no mesmo Wi-Fi também abre, para testar no celular. Só os arquivos de publico/ são servidos.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8' }
/** `base` imita um endereço com pasta, como o do GitHub Pages. */
export function servir(porta = 0, base = '/', onde = '127.0.0.1') {
  const s = createServer(async (q, r) => {
    const caminho = decodeURIComponent(new URL(q.url, 'http://x').pathname)
    const nome = caminho === base ? 'index.html' : caminho.startsWith(base) ? caminho.slice(base.length) : ''
    try {
      if (!/^[\w.-]+$/.test(nome)) throw new Error()
      const dados = await readFile(join('publico', nome))
      r.writeHead(200, { 'content-type': TIPOS[extname(nome)] ?? 'application/octet-stream', 'cache-control': 'no-cache' }).end(dados)
    } catch { r.writeHead(404).end('Não achei.') }
  })
  return new Promise((ok, falha) => { s.once('error', falha); s.listen(porta, onde, () => ok(s)) })
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rede = process.argv.includes('--rede')
  const ligou = await servir(4173, '/', rede ? '0.0.0.0' : '127.0.0.1').then(() => true, (erro) => { if (erro.code !== 'EADDRINUSE') throw erro; return false })
  if (!ligou) {
    console.log('O endereço 4173 já está em uso. Se for o próprio site, ligado em outra janela, é só abrir: ele já mostra a versão nova.')
    process.exit(1)
  }
  console.log('Neste computador: http://localhost:4173/')
  if (rede) for (const x of Object.values(networkInterfaces()).flat()) if (x.family === 'IPv4' && !x.internal) console.log(`No celular, no mesmo Wi-Fi: http://${x.address}:4173/`)
  console.log('Ctrl C para parar.')
}
