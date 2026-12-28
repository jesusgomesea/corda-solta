// Explica um erro: o que a pessoa respondeu, por que não era aquilo e em que parte da aula está. Puro.
import type { AulaPronta } from './trilha'
import { nomeNoExercicio, type Desenhar, type Escolha, type Exercicio, type Montar, type NasTeclas } from './exercicios'
import * as M from './musica'
import { PORQUES, TERMO } from './porques'

export interface Explicacao { /** O que foi respondido, em uma frase. */ voce: string; /** Por que a certa é a certa. */ porque: string; /** Trecho da aula para reler: posição em `passos`. */ passo: number | null }
const nome = M.porExtenso
const lista = (l: string[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`)
const ehCifra = (t: string) => { try { M.lerCifra(t); return true } catch { return false } }
const notas = (c: string) => M.notasDoAcorde(c).join(', ')
const raiz = (c: string) => c.replace(/^([A-G][♯♭]?).*$/, '$1')

/** Caminho pela corda, nota por nota, até a casa: é a conta que a aula ensina. */
function caminho(corda: number, casa: number): string {
  const l: string[] = []
  for (let c = 0; c <= casa; c++) { const x = M.nomeEm(corda, c); if (x.length === 1 || c === casa) l.push(`${nome(x)} ${c ? `na ${c}` : 'solta'}`) }
  return `Ande pela ${corda}ª corda: ${l.join(', ')}.`
}
const quinta = (de: string) => `Conte cinco notas a partir de ${nome(de)}: ${['1', '2', '3', '4', '5'].map((g) => M.grauDe(de, g)).join(', ')}. Com a sétima, ${M.grauDe(de, '5')}7.`
const familia = (tom: string, setimas = false) => (setimas ? M.campoComSetima(tom) : M.campo(tom)).map((c, i) => `${M.GRAUS[i].replace(/[m°]/, '')} ${c}`).join(', ')
const REGRAS: [RegExp, (m: RegExpExecArray, e: Exercicio) => string][] = [
  [/^Qual é a cifra de/, () => 'As letras começam no Lá: A Lá, B Si, C Dó, D Ré, E Mi, F Fá, G Sol.'],
  [/^Que nota vem depois de/, () => 'A fila é dó, ré, mi, fá, sol, lá, si, e depois volta ao dó.'],
  [/^Que nota é a (\d)ª corda solta/, () => 'Da 6ª para a 1ª, as cordas soltas são Mi, Lá, Ré, Sol, Si, Mi. Conte até a que foi pedida.'],
  [/^Uma casa (acima|abaixo) de (\S+)/, (m) => (m[1] === 'acima' ? `Subir uma casa é o sustenido: ${m[2]} vira ${m[2]}♯.` : `Descer uma casa é o bemol: ${m[2]} vira ${m[2]}♭.`)],
  [/^Na tablatura há um (\d+) na linha da (\d)ª/, (m) => `O número é a casa. ${caminho(+m[2], +m[1])}`],
  [/^Suba a (\d)ª corda/, (m) => caminho(+m[1], 7)],
  [/^No acorde (\S+), o polegar/, (m) => `O polegar toca a tônica, que dá nome ao acorde: ${nome(raiz(m[1]))}. Ela está na ${({ E: '6ª', G: '6ª', A: '5ª', C: '5ª', D: '4ª' } as Record<string, string>)[raiz(m[1])]} corda.`],
  [/^Power chord com o dedo 1 na 6ª corda, casa (\d+)/, (m) => `O nome vem da nota do dedo 1. ${caminho(6, +m[1])}`],
  [/^Forma de (E|Em|A) com pestana na casa (\d+)/, (m) => `Na forma de ${m[1]}, o nome vem da ${m[1] === 'A' ? '5ª' : '6ª'} corda. ${caminho(m[1] === 'A' ? 5 : 6, +m[2])}${m[1] === 'Em' ? ' O desenho é menor, então leva "m".' : ''}`],
  [/^(?:Monte a escala|Monte a escala de|Escala) de .*maior/, (_, e) => { const c = (e as Montar).certa; return `Siga T T S T T T S a partir de ${c[0]}: ${c.join(', ')}. Cada letra aparece uma vez só.` }],
  [/^Quantos acidentes tem (\S+)/, (m) => `As notas de ${m[1]} maior são ${M.escala(m[1], 'maior').join(', ')}. Conte as que têm ♯ ou ♭.`],
  [/^Qual é a relativa maior de (\S+)m/, (m) => `A relativa maior está três semitons acima da menor. De ${m[1]}, suba três: ${M.grauDe(m[1], '♭3')}.`],
  [/^(?:Monte|As notas de|Transforme) (\S+?)\.?(?: \(maior\)\.)?$/, (m) => (ehCifra(m[1]) ? `A fórmula é ${M.ACORDES[M.lerCifra(m[1]).tipo].graus.join(' ')}. A partir de ${raiz(m[1])}, dá ${notas(m[1])}.` : '')],
  [/^No tom de (\S+), (?:qual é )?o \S+(?: (com sétima) é…|\?)/, (m) => `A família de ${m[1]} é: ${familia(m[1], !!m[2])}. Procure o número pedido.`],
  [/^\S+ é que grau no tom de (\S+)\?/, (m) => `A família de ${m[1]} é: ${familia(m[1])}. Ache o acorde e veja o número dele.`],
  [/^Os sete acordes d[eo](?: tom de)? (\S+)/, (m) => `Escreva a escala de ${m[1]}: ${M.escala(m[1], 'maior').join(', ')}. Depois ponha a ordem: maior, menor, menor, maior, maior, menor, diminuto.`],
  [/^O campo de (\S+) .*com sétimas/, (m) => `Escala de ${m[1]}: ${M.escala(m[1], 'maior').join(', ')}. I e IV são 7M; II, III e VI são m7; o V é 7; o VII é m7(♭5).`],
  [/^(?:Qual é o V7 que resolve em|Qual é o dominante de|Quem chama|Que acorde resolve em) (\S+?)\?/, (m) => `Quem leva a um acorde é o quinto grau dele. ${quinta(raiz(m[1]))}`],
  [/^(?:O ciclo |O )?((?:[♭]?[IViv]+[m7M°]* – )+[♭]?[IViv]+[m7M°]*) (?:no tom de|em|de) (\S+?)\.$/, (m, e) => { const g = m[1].split(' – '), c = (e as Montar).certa; return `A escala de ${m[2]} é ${M.escala(m[2], 'maior').join(', ')}. Pegue os graus: ${g.map((x, i) => `${x.toUpperCase().replace('M', x.includes('M') ? 'M' : 'm')} é ${c[i]}`).join(', ')}.` }],
  [/^Passe .* de (\S+) para (\S+?)\.$/, (m, e) => `Em ${m[1]}, esses acordes são I, VIm, IV e V. Em ${m[2]}, os mesmos graus são ${(e as Montar).certa.join(', ')}. O que é menor continua menor.`],
  [/^Desenho de (\S+) com capo na casa (\d)/, (m) => `Cada casa sobe um semitom: ${Array.from({ length: +m[2] + 1 }, (_, i) => M.BEMOIS[M.mod12(M.classeDe(m[1]) + i)]).join(' → ')}.`],
  [/^Família de (\S+) com capo na casa (\d)/, (m) => `Cada casa sobe um semitom: ${Array.from({ length: +m[2] + 1 }, (_, i) => M.SUSTENIDOS[M.mod12(M.classeDe(m[1]) + i)]).join(' → ')}.`],
  [/^Em que tom maior está/, (_, e) => { const t = (e as Escolha).opcoes[(e as Escolha).certa]; return `Todos cabem na família de ${t}: ${familia(t)}. Os maiores vizinhos, ${M.campo(t)[3]} e ${M.campo(t)[4]}, são o IV e o V.` }],
  [/^Achou um D7/, () => 'O maior com 7 costuma ser o V. D é a quinta nota de G: G, A, B, C, D.'],
  [/^Uma música tem D7/, () => 'O maior com 7 costuma ser o V. D é a quinta nota de G: G, A, B, C, D.'],
  [/^Os três acordes do blues em (\S+?)\.$/, (m) => `São o I, o IV e o V, todos com 7. Na escala de ${m[1]}: ${M.escala(m[1], 'maior').slice(0, 5).join(', ')}.`],
  [/acaba(?:r)? (?:sobre|em) (\S+?)\./, (m) => `As notas de ${m[1]} são ${notas(m[1])}. A melodia descansa em uma delas; as outras ficam de passagem.`],
  [/^(?:As notas-guia \(3ª e 7ª\) de|A casca de) (\S+?)[.:]/, (m) => { const x = M.notasDoAcorde(m[1]); return `${m[1]} tem ${x.join(', ')}. A 3ª é ${x[1]} e a 7ª é ${x[3]}. As outras são a tônica e a quinta.` }],
  [/^Pentatônica (menor|maior) de (\S+)/, (m) => `A fórmula é ${m[1] === 'menor' ? '1 ♭3 4 5 ♭7' : '1 2 3 5 6'}: ${M.escala(m[2], m[1] === 'menor' ? 'pentaMenor' : 'pentaMaior').join(', ')}. Ficam de fora ${m[1] === 'menor' ? 'a 2ª e a 6ª' : 'a 4ª e a 7ª'}.`],
  [/^(Dórico|Lídio|Frígio|Mixolídio) de (\S+)/, (_, e) => `Aqui são só notas naturais, começando em ${(e as Montar).certa[0]}. O F♯ não entra.`],
  [/^No tom de Dó, a terça acima de/, () => 'Suba dois degraus na escala: dó→mi, ré→fá, mi→sol, fá→lá, sol→si.'],
  [/^Qual é a 3ª de (\S+?)\?/, (m) => `${m[1]} tem ${notas(m[1])}: a 1ª, a 3ª e a 5ª. A do meio é a 3ª.`],
  [/Um tom abaixo fica em…/, () => 'Um tom são dois semitons para trás: D→C, A→G, G→F. De C, o si fica a só um semitom; descendo mais um, dá B♭.'],
  [/^No tom de (\S+), que duas notas/, (m) => `São a tônica e a quinta do tom: ${nome(m[1])} e ${nome(M.grauDe(m[1], '5'))}.`],
  [/^Mão direita na posição de Dó\. O dedo/, () => 'Um dedo por tecla, a partir do Dó: 1 dó, 2 ré, 3 mi, 4 fá, 5 sol.'],
  [/^O acorde é (\S+?)\. /, (m) => `A esquerda toca a nota que dá nome ao acorde: em ${m[1]}, ${nome(raiz(m[1]))}. O "m" não muda isso.`],
  [/^Que nota está escrita/, () => 'Ache a linha da clave e conte dali, um passo para cada linha ou espaço.'],
  [/^Que nota é esta/, (_, e) => {
    const f = e.figura
    if (f?.tipo === 'braco') return caminho(f.marcas[0].corda, f.marcas[0].casa)
    if (f?.tipo !== 'teclas') return ''
    const m = f.marcas[0].midi
    if (M.ehPreta(m)) return `Ela fica entre ${nome(M.nomeDoMidi(m - 1))} e ${nome(M.nomeDoMidi(m + 1))}: é ${M.nomeDoMidi(m)}, ou ${M.nomeDoMidi(m, true)}.`
    return ({ 0: 'O Dó fica colado à esquerda das duas pretas.', 2: 'O Ré fica no meio das duas pretas.', 4: 'O Mi fica à direita das duas pretas.', 5: 'O Fá fica colado à esquerda das três pretas.', 7: 'O Sol fica entre a 1ª e a 2ª das três pretas.', 9: 'O Lá fica entre a 2ª e a 3ª das três pretas.', 11: 'O Si fica à direita das três pretas.' } as Record<number, string>)[M.mod12(m)]
  }],
  [/^Que acorde é este/, (_, e) => { const c = (e as Escolha).opcoes[(e as Escolha).certa]; return `As notas do desenho são ${notas(c)}, e a mais grave é ${nome(M.lerCifra(c).tonica)}: é ${c}.` }]
]

export function porqueDa(e: Exercicio, licao: string): string {
  if (e.porque) return e.porque
  const fixo = PORQUES.get(`${licao}|${e.pergunta}`) ?? (licao === 'palavra.dinamica' ? PORQUES.get(`musica|${e.pergunta}`) : undefined) ?? PORQUES.get(e.pergunta)
  if (fixo) return fixo
  for (const [r, f] of REGRAS) { const m = r.exec(e.pergunta); if (m) { const t = f(m, e); if (t) return t } }
  if (e.tipo === 'pares') return ''
  if (e.tipo === 'desenhar') return `Leia da 6ª para a 1ª corda: ${e.forma.map((c) => (c < 0 ? 'não toca' : c ? `casa ${c}` : 'solta')).join(', ')}.`
  if (e.tipo === 'braco') return caminho(e.certos[0].corda, e.certos[0].casa)
  if (e.tipo === 'teclas') return `As teclas são ${lista((e.modo === 'uma' ? [e.certos[0]] : e.certos).map((m) => nome(nomeNoExercicio(e, m))))}.`
  return ''
}

/** O que há de errado na resposta dada. */
export function oQueErrou(e: Exercicio, resposta: unknown): string {
  if (e.tipo === 'escolha') {
    const x = e.opcoes[resposta as number], certa = e.opcoes[e.certa]
    if (/^(Verdadeiro|Falso)$/.test(x)) return `A frase é ${certa === 'Verdadeiro' ? 'verdadeira' : 'falsa'}.`
    const termo = TERMO.get(x)
    if (termo) return `Você respondeu "${x}": ${termo}. Não é o caso aqui.`
    if (/^Que acorde é este/.test(e.pergunta) && ehCifra(x)) return `Você respondeu ${x}, que tem ${notas(x)}.`
    if (/^[A-G][♯♭]?$/.test(x)) return `Você respondeu ${x}, que é ${nome(x)}.`
    return `Você respondeu "${x.replace(/…$/, '')}".`
  }
  if (e.tipo === 'montar') {
    const r = resposta as string[], i = r.findIndex((x, k) => x !== e.certa[k])
    const sobra = r.find((x) => !e.certa.includes(x))
    return `${i === 0 ? 'Logo no começo' : `Até "${r[i - 1]}" estava certo. Depois`}, você pôs "${r[i]}", e ali vem "${e.certa[i]}".${sobra && sobra !== r[i] ? ` E "${sobra}" não faz parte da resposta.` : ''}`
  }
  if (e.tipo === 'braco') { const l = resposta as M.Lugar; return `Você marcou a ${l.corda}ª corda, ${l.casa ? `casa ${l.casa}` : 'solta'}, que é ${nome(M.nomeEm(l.corda, l.casa))}.` }
  if (e.tipo === 'desenhar') return erroNoDesenho(e, resposta as M.Forma)
  if (e.tipo === 'teclas') return erroNasTeclas(e, resposta as number[])
  if (e.tipo === 'caminho') { const l = resposta as M.Lugar[], i = l.findIndex((x, k) => x.corda !== e.certos[k].corda || x.casa !== e.certos[k].casa), diz2 = (x: M.Lugar) => `${x.corda}ª corda, ${x.casa ? `casa ${x.casa}` : 'solta'}`; return i < 0 ? '' : `${i ? `As ${i} primeiras estavam certas. A` : 'Já na primeira: a'} ${i + 1}ª nota era na ${diz2(e.certos[i])}, e você tocou na ${diz2(l[i])}${M.midiEm(l[i].corda, l[i].casa) === M.midiEm(e.certos[i].corda, e.certos[i].casa) ? '. A nota é a mesma, mas longe da mão' : ''}.` }
  if (e.tipo === 'pares') { const l = resposta as [string, string, string][]; return l.length ? `Você ligou ${lista(l.slice(0, 3).map(([a, b]) => `"${a}" com "${b}"`))}. O certo: ${lista(l.slice(0, 3).map(([a, , c]) => `"${a}" é "${c}"`))}.` : '' }
  return ''
}
const diz = (c: number) => (c < 0 ? 'não tocar' : c ? `casa ${c}` : 'solta')
function erroNoDesenho(e: Desenhar, f: M.Forma): string {
  const d = f.flatMap((c, i) => (c === e.forma[i] ? [] : [`na ${6 - i}ª corda você marcou ${diz(c)}, e é ${diz(e.forma[i])}`]))
  return `${d.length === 1 ? 'Só um detalhe' : `${d.length} cordas diferentes`}: ${lista(d.slice(0, 3))}${d.length > 3 ? ', entre outras' : ''}.`
}
function erroNasTeclas(e: NasTeclas, t: number[]): string {
  const n = (m: number) => nome(nomeNoExercicio(e, m))
  if (e.modo === 'uma') return `Você tocou ${n(t[0])}.`
  if (e.modo === 'ordem') { const i = t.findIndex((x, k) => (e.oitava ? M.mod12(x) !== M.mod12(e.certos[k]) : x !== e.certos[k])); return i < 0 ? '' : M.mod12(t[i]) === M.mod12(e.certos[i]) ? `A ${i + 1}ª nota era ${n(e.certos[i])}, mas em outra altura.` : `Na ${i + 1}ª nota você tocou ${n(t[i])}, e era ${n(e.certos[i])}.` }
  const igual = (a: number, b: number) => (e.oitava ? M.mod12(a) === M.mod12(b) : a === b)
  const falta = e.certos.filter((c) => !t.some((x) => igual(x, c))), sobra = t.filter((x) => !e.certos.some((c) => igual(x, c)))
  if (falta.length && falta.every((c) => sobra.some((x) => M.mod12(x) === M.mod12(c)))) return 'As notas estão certas, mas em outra altura: confira qual fica embaixo.'
  return [sobra.length && `Sobrou ${lista(sobra.map(n))}.`, falta.length && `Faltou ${lista(falta.map(n))}.`].filter(Boolean).join(' ')
}

// ---------- onde reler
const VAZIAS = new Set('sobre quando entre depois antes você voce está esta este isso aqui qual quais cada mais menos muito para pelo pela como onde tem são sao que uma dos das nos nas com sem não nao seu sua'.split(' '))
const palavras = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z♯♭0-9]{3,}/g)?.filter((x) => !VAZIAS.has(x)).map((x) => x.slice(0, 6)) ?? []
/** O trecho da aula que mais fala do assunto. As palavras raras na aula valem mais. */
export function trechoDaAula(e: Exercicio, certa: string, aula: AulaPronta): number | null {
  const textos = aula.passos.map((p) => new Set(palavras(`${p.titulo} ${p.titulo} ${p.texto}`)))
  const busca = new Set([...palavras(certa), ...palavras(e.pergunta)])
  const nota = textos.map((t, i) => [...busca].reduce((s, x) => s + (t.has(x) ? (palavras(aula.passos[i].titulo).includes(x) ? 2 : 1) / textos.filter((y) => y.has(x)).length : 0), 0))
  const melhor = nota.indexOf(Math.max(...nota))
  return nota[melhor] > 0 ? melhor : null
}
export function explicar(e: Exercicio, resposta: unknown, certa: string, licao: string, aula: AulaPronta | null): Explicacao {
  return { voce: resposta === null ? '' : oQueErrou(e, resposta), porque: porqueDa(e, licao), passo: aula && trechoDaAula(e, certa, aula) }
}
