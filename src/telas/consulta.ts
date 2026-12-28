// Acordes e escalas no braço, com som.
import type { Aparelho } from '../app'
import { el, guardar, lerGuardado } from '../dom'
import { soltas } from '../estudo/ajusteBaixo'
import { comoTocar } from '../estudo/comoTocar'
import { botaoMeuBaixo } from '../estudo/meuBaixo'
import { acorde, braco, teclas } from '../estudo/desenhos'
import { junto, seguidas, type Som } from '../estudo/exercicios'
import * as M from '../estudo/musica'
import { icone } from '../icones'

const RAIZES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']
const TIPOS = Object.keys(M.ACORDES) as M.TipoAcorde[]
const PADRAO = { modo: 'acorde', tonica: 'C', tipo: '', escala: 'maior', ver: '' }

export function telaConsulta(ap: Aparelho) {
  const elemento = el('div', { className: 'tela consulta' })
  let c = { ...PADRAO, ...lerGuardado<Partial<typeof PADRAO>>('consulta', {}) }
  // Um valor guardado que não existe mais não pode travar a tela.
  if (!RAIZES.includes(c.tonica) || !Object.hasOwn(M.ACORDES, c.tipo) || !Object.hasOwn(M.ESCALAS, c.escala)) c = PADRAO
  const escolha = (nome: string, opcoes: [string, string][], valor: string, mudou: (v: string) => void) => {
    const s = el('select', { onchange: () => mudou(s.value) }, ...opcoes.map(([v, t]) => el('option', { value: v }, t)))
    s.value = valor
    return el('label', { className: 'campo' }, nome, s)
  }
  function atualizar() {
    const por = (x: Partial<typeof c>) => { c = { ...c, ...x }; guardar('consulta', c); atualizar() }
    const ehAcorde = c.modo === 'acorde', cifra = c.tonica + c.tipo, desenho = ehAcorde ? M.FORMAS[cifra] : undefined
    const notas = ehAcorde ? M.notasDoAcorde(cifra) : M.escala(c.tonica, c.escala as M.NomeEscala)
    const graus: readonly string[] = ehAcorde ? M.ACORDES[c.tipo as M.TipoAcorde].graus : M.ESCALAS[c.escala as M.NomeEscala].graus
    const doCurso = lerGuardado<string>('curso', ''), ver = c.ver || (doCurso === 'teclado' || doCurso === 'baixo' ? doCurso : 'braco'), noTeclado = ver === 'teclado', noBaixo = ver === 'baixo', cordas = noBaixo ? soltas() : undefined
    const base = (noBaixo ? 36 : 48) + M.classeDe(c.tonica)
    const forma = noTeclado || noBaixo ? undefined : desenho
    const som: Som = ehAcorde ? noBaixo ? seguidas(M.alturas(cifra, 36), 0.45) : junto(forma ? M.midisDaForma(forma) : M.alturas(cifra)) : seguidas([...graus.map((g) => base + M.semitonsDoGrau(g)), base + 12], 0.28)
    const tons = ehAcorde ? M.TONS.filter((t) => [...M.campo(t), ...M.campoComSetima(t)].includes(cifra)) : []
    elemento.replaceChildren(el('h1', {}, 'Acordes e escalas'),
      el('div', { className: 'segmentos', role: 'group', 'aria-label': 'O que consultar' }, ...([['acorde', 'Acorde'], ['escala', 'Escala']] as const).map(([v, t]) => el('button', { 'aria-pressed': String(c.modo === v), onclick: () => por({ modo: v }) }, t))),
      el('div', { className: 'segmentos', role: 'group', 'aria-label': 'Onde ver' }, ...([['braco', 'Guitarra'], ['baixo', 'Baixo'], ['teclado', 'Teclado']] as const).map(([v, t]) => el('button', { 'aria-pressed': String(v === ver), onclick: () => por({ ver: v }) }, t))),
      el('div', { className: 'consulta-escolhas' }, escolha('Tônica', RAIZES.map((x) => [x, `${x} · ${M.porExtenso(x)}`]), c.tonica, (tonica) => por({ tonica })),
        ehAcorde ? escolha('Tipo', TIPOS.map((t): [string, string] => [String(t), t ? `${t} · ${M.ACORDES[t].nome}` : M.ACORDES[t].nome]), c.tipo, (tipo) => por({ tipo })) : escolha('Escala', Object.entries(M.ESCALAS).map(([k, e]) => [k, e.nome]), c.escala, (escala) => por({ escala }))),
      el('div', { className: 'consulta-resposta' }, el('div', {}, el('h2', {}, ehAcorde ? cifra : `${M.porExtenso(c.tonica)}: ${M.ESCALAS[c.escala as M.NomeEscala].nome.toLowerCase()}`),
        el('p', { className: 'consulta-notas' }, ...notas.map((x, i) => el('span', {}, el('b', {}, x), el('small', {}, graus[i])))),
        el('button', { className: 'principal', onclick: () => { ap.sons().timbre = noTeclado ? 'tecla' : 'corda'; void ap.sons().tocar(som) } }, icone('som'), 'Ouvir')), forma && acorde(forma)),
      noTeclado ? teclas({ de: 60, ate: 88, marcas: ehAcorde ? M.alturas(cifra, 60).map((midi, i) => ({ midi, texto: notas[i], forte: i === 0 })) : [...graus.map((g, i) => ({ midi: base + 12 + M.semitonsDoGrau(g), texto: notas[i], forte: i === 0 })), { midi: base + 24, texto: c.tonica }] }) : braco({ marcas: notas.flatMap((x) => M.lugaresDe(M.classeDe(x), 12, cordas).map((l) => ({ ...l, texto: x, forte: x === c.tonica }))), ate: 12, soltas: cordas }), ...(noBaixo ? [botaoMeuBaixo({ sons: ap.sons, ouvido: ap.mic, mudou: atualizar })] : []),
      ...(tons.length ? [el('p', {}, `Aparece nos tons maiores de ${tons.join(', ')}.`)] : []), ...(!ehAcorde && c.escala === 'maior' ? [el('p', {}, `Acordes deste tom: ${M.campo(c.tonica).join(', ')}.`)] : []), ...(!ehAcorde && !noTeclado ? [comoTocar(ap.sons, c.tonica, c.escala as M.NomeEscala, cordas)] : []))
  }
  return { elemento, atualizar }
}
