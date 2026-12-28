type Filho = Node | string | null | undefined | false
type Atributos = Record<string, unknown>

/** Cria um elemento. Texto entra sempre como texto, nunca como HTML. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, atributos: Atributos = {}, ...filhos: Filho[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag)
  for (const [nome, v] of Object.entries(atributos)) {
    if (v === undefined || v === null || v === false) continue
    if (nome.startsWith('on')) e.addEventListener(nome.slice(2), v as EventListener)
    else if (nome in e && nome !== 'list') (e as unknown as Atributos)[nome] = v
    else e.setAttribute(nome, v === true ? '' : String(v))
  }
  e.append(...filhos.filter((f): f is Node | string => !!f))
  return e
}
export function lerGuardado<T>(nome: string, padrao: T): T {
  try { return (JSON.parse(localStorage.getItem(`cordasolta.${nome}`) ?? 'null') as T | null) ?? padrao } catch { return padrao }
}
/** Devolve false quando o navegador não deixa guardar, como em algumas janelas anônimas. */
export function guardar(nome: string, v: unknown): boolean {
  try { localStorage.setItem(`cordasolta.${nome}`, JSON.stringify(v)); return true } catch { return false }
}
