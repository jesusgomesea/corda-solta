// As novidades são as mensagens dos commits, lidas ao montar o site. Puro.
export type Tipo = 'Novo' | 'Correção' | 'Melhoria'
export interface Novidade { id: string; /** Como 2026-12-28. */ dia: string; tipo: Tipo; titulo: string; texto: string }

/** Formato pedido ao Git: campos separados por \x1f e commits por \x1e. */
export const FORMATO = '%h%x1f%cs%x1f%s%x1f%b%x1e'
/** Commits de antes desta aba que não dizem nada a quem estuda. */
const FORA = new Set(['d1bf9c2'])

/** "Novo:", "Correção:" ou "Melhoria:" no começo diz o tipo; sem isso, ele é deduzido. "Interno:" não aparece no site. */
export function lerCommits(saida: string): Novidade[] {
  return saida.split('\x1e').map((c) => c.trim()).filter(Boolean).flatMap((c) => {
    const [id, dia, assunto = '', corpo = ''] = c.split('\x1f')
    if (/^interno\b/i.test(assunto) || /^merge\b/i.test(assunto) || FORA.has(id.slice(0, 7))) return []
    const m = /^(novo|nova|corre[çc][ãa]o|melhoria)\s*:\s*(.+)$/i.exec(assunto)
    const nome = (m?.[1] ?? '').toLowerCase()
    const tipo: Tipo = nome ? (nome.startsWith('nov') ? 'Novo' : nome.startsWith('cor') ? 'Correção' : 'Melhoria') : /^(corrig|conserta|arruma)/i.test(assunto) ? 'Correção' : /^(melhora|ajusta|atualiza|deixa)/i.test(assunto) ? 'Melhoria' : 'Novo'
    const titulo = m?.[2] ?? assunto
    // As linhas do corpo são quebradas pela largura do commit; aqui cada parágrafo volta a ser um só.
    const texto = corpo.split('\n').filter((l) => !/^\s*[\w-]+-by:/i.test(l)).join('\n').split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean).join('\n')
    return [{ id, dia, tipo, titulo: titulo[0].toUpperCase() + titulo.slice(1), texto }]
  })
}
/** Quantas chegaram depois da última que a pessoa viu. Se aquela sumiu do histórico, todas contam. */
export function quantasNovas(lista: { id: string }[], vista: string | null): number {
  if (vista === null) return 0
  const i = lista.findIndex((n) => n.id === vista)
  return i < 0 ? lista.length : i
}
