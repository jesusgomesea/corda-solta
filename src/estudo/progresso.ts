// O que já foi estudado: pontos, dias seguidos, o que está aberto e o que está na hora de revisar. Contas puras.
export const chaveDoDia = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** `nivel` sobe a cada acerto e espaça a revisão. `ultima` é o dia, como 2026-12-28. */
export interface Feita { vezes: number; melhor: number; nivel: number; ultima: string }
export interface Progresso {
  licoes: Record<string, Feita>
  /** Pontos por dia. */
  dias: Record<string, number>
  meta: number
  /** Unidades abertas por escolha ou por prova, sem fazer as anteriores. */
  abertas: string[]
}
export const NOVO: Progresso = { licoes: {}, dias: {}, meta: 30, abertas: [] }
export const METAS = [[15, 'Leve'], [30, 'Normal'], [60, 'Forte']] as const
interface Unidades { id: string; modulo: number; licoes: { id: string }[] }

export const pontosDa = (acerto: number) => 10 + (acerto >= 1 ? 5 : 0)
/** Dias até a próxima revisão, por nível. */
const ESPERA = [1, 2, 4, 8, 16, 32]
const dia = (chave: string) => { const [a, m, d] = chave.split('-').map(Number); return new Date(a, m - 1, d, 12) }
const diasEntre = (a: string, b: Date) => Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate(), 12).getTime() - dia(a).getTime()) / 86400000)

/** `acerto`: parte dos exercícios acertada de primeira. */
export function terminar(p: Progresso, licao: string, acerto: number, agora: Date, pontos = pontosDa(acerto)): Progresso {
  const antes = p.licoes[licao], hoje = chaveDoDia(agora)
  // Repetir no mesmo dia não espaça a revisão: o que fixa é lembrar depois de um tempo.
  const subiu = !antes || antes.ultima !== hoje
  const nivel = acerto < 0.6 ? Math.max(0, (antes?.nivel ?? 0) - 1) : Math.min(ESPERA.length - 1, (antes?.nivel ?? -1) + (subiu ? 1 : 0))
  return {
    ...p,
    licoes: { ...p.licoes, [licao]: { vezes: (antes?.vezes ?? 0) + 1, melhor: Math.max(antes?.melhor ?? 0, acerto), nivel, ultima: hoje } },
    dias: { ...p.dias, [hoje]: (p.dias[hoje] ?? 0) + pontos }
  }
}
export const somarPontos = (p: Progresso, pontos: number, agora: Date): Progresso => ({ ...p, dias: { ...p.dias, [chaveDoDia(agora)]: (p.dias[chaveDoDia(agora)] ?? 0) + pontos } })
/** Passou na prova: a unidade fica feita, e as lições dela entram logo na revisão. */
export function passarNaProva(p: Progresso, u: Unidades, acerto: number, agora: Date): Progresso {
  const licoes = { ...p.licoes }
  for (const { id } of u.licoes) licoes[id] ??= { vezes: 1, melhor: acerto, nivel: 0, ultima: chaveDoDia(agora) }
  return somarPontos({ ...p, licoes, abertas: [...new Set([...p.abertas, u.id])] }, 20, agora)
}

export const feita = (p: Progresso, licao: string) => Object.hasOwn(p.licoes, licao)
export const unidadeFeita = (p: Progresso, u: Unidades) => u.licoes.every((l) => feita(p, l.id))
export function unidadeAberta(p: Progresso, trilha: Unidades[], i: number): boolean {
  // O começo de cada módulo fica sempre aberto: quem já toca escolhe por onde entrar.
  return i === 0 || trilha[i].modulo !== trilha[i - 1].modulo || p.abertas.includes(trilha[i].id) || trilha[i].licoes.some((l) => feita(p, l.id)) || unidadeFeita(p, trilha[i - 1])
}
export type Estado = 'feita' | 'revisar' | 'agora' | 'aberta' | 'fechada'
export function estadoDa(p: Progresso, trilha: Unidades[], u: number, l: number, agora: Date): Estado {
  const licao = trilha[u].licoes[l]
  if (feita(p, licao.id)) return venceu(p.licoes[licao.id], agora) ? 'revisar' : 'feita'
  if (!unidadeAberta(p, trilha, u) || (l > 0 && !feita(p, trilha[u].licoes[l - 1].id))) return 'fechada'
  return proxima(p, trilha)?.id === licao.id ? 'agora' : 'aberta'
}
/** Continua de onde a pessoa está, a unidade mais adiante em que mexeu, e não do módulo mais avançado que está aberto. */
export function proxima(p: Progresso, trilha: Unidades[]): { id: string } | null {
  const falta = (us: Unidades[]) => us.flatMap((u) => u.licoes).find((l) => !feita(p, l.id)) ?? null
  const onde = trilha.findLastIndex((u) => p.abertas.includes(u.id) || u.licoes.some((l) => feita(p, l.id)))
  return falta(trilha.slice(Math.max(0, onde))) ?? falta(trilha)
}

const venceu = (f: Feita, agora: Date) => diasEntre(f.ultima, agora) >= ESPERA[Math.min(f.nivel, ESPERA.length - 1)]
/** Lições na hora de rever, da mais esquecida para a menos. */
export function paraRevisar(p: Progresso, agora: Date): string[] {
  return Object.entries(p.licoes).filter(([, f]) => venceu(f, agora))
    .sort(([, a], [, b]) => a.nivel - b.nivel || a.ultima.localeCompare(b.ultima)).map(([id]) => id)
}

export function resumo(p: Progresso, agora: Date) {
  const pontos = (n: number) => p.dias[chaveDoDia(new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - n, 12))] ?? 0
  // Hoje ainda pode não ter começado: a sequência só se perde amanhã.
  let seguidos = 0
  for (let n = pontos(0) ? 0 : 1; pontos(n); n++) seguidos++
  return { hoje: pontos(0), seguidos, total: Object.values(p.dias).reduce((a, b) => a + b, 0), semana: Array.from({ length: 7 }, (_, i) => pontos(6 - i)) }
}

/** Dois computadores: em cada coisa fica o maior avanço. */
export function mesclarProgressos(a: Progresso, b: Progresso): Progresso {
  const licoes = { ...b.licoes }
  for (const [id, x] of Object.entries(a.licoes ?? {})) {
    const y = licoes[id]
    const novo = !y || x.ultima > y.ultima ? x : y
    licoes[id] = y ? { vezes: Math.max(x.vezes, y.vezes), melhor: Math.max(x.melhor, y.melhor), nivel: novo.nivel, ultima: novo.ultima } : x
  }
  const dias = { ...b.dias }
  for (const [k, v] of Object.entries(a.dias ?? {})) dias[k] = Math.max(v, dias[k] ?? 0)
  return { licoes, dias, meta: a.meta ?? b.meta, abertas: [...new Set([...a.abertas ?? [], ...b.abertas ?? []])] }
}

/** Lê uma cópia trazida de outro aparelho. Null se não for uma, ou se vier com valores estranhos. */
export function conferir(texto: string): Progresso | null {
  try {
    const x = (JSON.parse(texto) as { cordasolta?: number; estudo?: Partial<Progresso> })
    const e = x?.cordasolta === 1 ? x.estudo : null
    if (!e || typeof e !== 'object') return null
    const dia = (d: unknown) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d), num = (v: unknown, max: number) => typeof v === 'number' && v >= 0 && v <= max
    const licoes = Object.entries(e.licoes ?? {}).filter(([k, f]) => /^[a-z0-9.]{1,40}$/.test(k) && f && num(f.vezes, 1e6) && num(f.melhor, 1) && Number.isInteger(f.nivel) && num(f.nivel, 5) && dia(f.ultima))
    const dias = Object.entries(e.dias ?? {}).filter(([k, v]) => dia(k) && num(v, 1e5))
    return { licoes: Object.fromEntries(licoes), dias: Object.fromEntries(dias), meta: METAS.some(([m]) => m === e.meta) ? e.meta! : NOVO.meta, abertas: (Array.isArray(e.abertas) ? e.abertas : []).filter((a) => typeof a === 'string' && a.length < 40) }
  } catch { return null }
}
