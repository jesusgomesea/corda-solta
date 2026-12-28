// Desenhos de linha, em 24 × 24. São constantes do código: nunca passe texto de fora para cá.
const TRACOS = {
  trilha: '<circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="5.5" r="2"/><path d="M8 18.5h7.500a3.250 3.250 0 0 0 0-6.500h-7a3.250 3.250 0 0 1 0-6.500H16"/>',
  acordes: '<path d="M5 5h14M5 5v15M12 5v15M19 5v15M5 12.500h14"/><circle cx="12" cy="8.700" r="1.800" fill="currentColor"/><circle cx="19" cy="16.300" r="1.800" fill="currentColor"/>',
  ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sino: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4"/>',
  som: '<path d="M4 10v4h3l5 4V6l-5 4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10"/>',
  cadeado: '<path d="M6.500 11h11v8.500h-11zM9 11V8a3 3 0 0 1 6 0v3"/>',
  certo: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  repetir: '<path d="M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3"/>',
  estrela: '<path d="M12 4l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.6l-5.1 2.8L8 13.8 3.8 9.9l5.7-.7z"/>',
  fechar: '<path d="M7 7l10 10M17 7L7 17"/>',
  marca: '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>'
}
export type NomeIcone = keyof typeof TRACOS
export function icone(nome: NomeIcone): SVGSVGElement {
  const m = document.createElement('template')
  m.innerHTML = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">${TRACOS[nome]}</svg>`
  return m.content.firstElementChild as SVGSVGElement
}
