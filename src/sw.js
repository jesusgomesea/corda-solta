// Deixa o site funcionando sem internet. A página vem da rede quando dá, para a versão nova chegar logo;
// os outros arquivos mudam de nome quando mudam, então o guardado sempre serve.
const GUARDADO = 'corda-solta-/*VERSAO*/'
const ARQUIVOS = /*ARQUIVOS*/[]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(GUARDADO).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('corda-solta-') && n !== GUARDADO).map((n) => caches.delete(n)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')))
  else e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r ?? fetch(e.request)))
})
