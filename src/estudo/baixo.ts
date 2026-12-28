// Curso de baixo. O `id` da lição faz parte do progresso guardado: não mude.
// Os exercícios são montados na hora, com as cordas e a afinação da pessoa.
import { nomeDaCorda, soltas } from './ajusteBaixo'
import * as B from './bracoBaixo'
import { alguns, escolha, montar, pares, seguidas, um, verdade, type Exercicio, type NoBraco, type Sorte } from './exercicios'
import * as M from './musica'
import { comNome, ritmo, type Unidade } from './pecas'

const CASAS_BOAS = [1, 2, 3, 4, 5, 6, 7, 8]
const nomeCheio = (l: M.Lugar) => M.porExtenso(B.nota(l))
/** Achar uma nota em uma corda só. */
const ache = (nota: string, corda: number): NoBraco => {
  const certos = M.lugaresDe(M.classeDe(nota), 12, soltas()).filter((l) => l.corda === corda)
  return { tipo: 'braco', pergunta: `Ache ${comNome(nota)} na ${corda}ª corda.`, corda, ate: 12, certos, soltas: soltas(), porque: M.andar(corda, certos[0].casa, soltas()) }
}
const queNota = (r: Sorte, corda: number, casas: number[]): Exercicio => {
  const naturais = casas.filter((c) => B.nota({ corda, casa: c }).length === 1), l = { corda, casa: um(r, naturais) }
  return escolha(r, 'Que nota é esta?', comNome(B.nota(l)), M.NATURAIS.map(comNome), { figura: { tipo: 'braco', soltas: soltas(), de: 0, ate: 9, marcas: [{ ...l, texto: '?', forte: true }] }, som: seguidas([B.alturaDe(l)]), porque: M.andar(corda, l.casa, soltas()) })
}
const toque = (l: M.Lugar, como = ''): Exercicio => ({ tipo: 'tocar', pergunta: `Toque a ${B.onde(l)}${como}.`, nota: B.alturaDe(l), som: seguidas([B.alturaDe(l)]), figura: B.figura([l]) })
const missao = (pergunta: string, l: M.Lugar[], bpm = 60, segundos = 60): Exercicio => ({ tipo: 'missao', pergunta, segundos, bpm, figura: B.figura(l) })
const CIFRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

export const BAIXO: Unidade[] = [
  {
    id: 'bxinicio', modulo: 1, titulo: 'O seu baixo', resumo: 'O papel do baixo, as cordas e a afinação do seu.', cor: '#2bb8c4', licoes: [
      { id: 'bxinicio.papel', titulo: 'O que o baixo faz', ideias: [
        { titulo: 'A ponte', texto: 'O baixo liga a bateria, que dá o ritmo, aos acordes, que dão a harmonia.' },
        { titulo: 'As letras', texto: 'A Lá, B Si, C Dó, D Ré, E Mi, F Fá, G Sol.' }
      ], exercicios: (r) => [
        escolha(r, 'O baixo liga que duas partes da música?', 'O ritmo e a harmonia', ['A voz e a letra', 'O começo e o fim', 'A guitarra e o microfone'], { porque: 'Ele toca junto com a bateria, no ritmo, e escolhe as notas dos acordes, a harmonia.' }),
        escolha(r, 'Os sons do baixo são mais…', 'graves', ['agudos', 'curtos'], { som: seguidas([40, 33, 28], 0.6), porque: 'As cordas são grossas e compridas: vibram devagar, e o som sai grave.' }),
        pares(r, 'Ligue a letra à nota.', CIFRAS.map((c) => [c, M.porExtenso(c)] as const), 5),
        ...alguns(r, CIFRAS, 2).map((c) => escolha(r, `No papel está escrito ${c}. Que nota o baixo toca primeiro?`, M.porExtenso(c), CIFRAS.map(M.porExtenso), { porque: `As letras começam no Lá: A Lá, B Si, C Dó, D Ré, E Mi, F Fá, G Sol. O ${c} é ${M.porExtenso(c)}.` })),
        verdade('Se o baixo para, a banda soa mais vazia.', true, 'É ele que preenche o grave. Quem ouve talvez não saiba dizer o que falta, mas sente.'),
        escolha(r, 'Com quem da banda o baixista mais combina o que vai tocar?', 'Com a bateria', ['Com a plateia', 'Com o técnico de som'], { porque: 'Os dois juntos formam a base. O bumbo e o baixo costumam soar no mesmo instante.' })
      ] },
      { id: 'bxinicio.cordas', titulo: 'As cordas', ideias: [
        { titulo: 'Conte da fina para a grossa', texto: 'A 1ª corda é a mais fina e aguda. A de número maior é a mais grossa e grave.' },
        { titulo: '4, 5 ou 6', texto: 'O de 4 cordas é o mais comum. O de 5 ganha uma corda mais grave. O de 6 ganha também uma mais aguda.' }
      ], exercicios: (r) => {
        const s = soltas(), n = s.length, nomes = s.map(nomeDaCorda)
        return [
          escolha(r, 'Qual é a 1ª corda?', 'A mais fina', ['A mais grossa', 'A do meio'], { porque: 'Conta-se da mais fina para a mais grossa. A mais fina fica embaixo quando você olha o baixo no colo.' }),
          escolha(r, `No seu baixo, que número tem a corda mais grossa?`, `${n}ª`, ['1ª', '2ª', '3ª', '4ª', '5ª', '6ª'], { porque: `Ele tem ${n} cordas, e a contagem termina na mais grossa: é a ${n}ª.` }),
          montar(r, 'As cordas do seu baixo, da 1ª, a mais fina, à mais grossa.', nomes, [], { porque: `Da fina para a grossa: ${B.emOrdem()}.` }),
          ...alguns(r, s.map((_, i) => i), 2).map((i) => escolha(r, `Que nota soa na ${i + 1}ª corda solta do seu baixo?`, nomes[i], [...nomes, 'Dó', 'Fá'], { som: seguidas([s[i]]), porque: `Da 1ª para a mais grossa: ${B.emOrdem()}. Conte até a ${i + 1}ª.` })),
          escolha(r, 'O que o baixo de 5 cordas tem a mais que o de 4?', 'Uma corda mais grave', ['Uma corda mais aguda', 'Mais casas no braço'], { porque: 'Entra um Si abaixo do Mi. É a corda bem grossa, para notas muito graves.' }),
          escolha(r, 'E o de 6 cordas, além da corda grave?', 'Uma corda mais aguda', ['Duas cordas iguais', 'Um braço mais curto'], { porque: 'Entra um Dó acima do Sol. Ajuda em solos e acordes.' }),
          toque({ corda: n, casa: 0 }), toque({ corda: 1, casa: 0 })
        ]
      } },
      { id: 'bxinicio.afinar', titulo: 'Afinar', ideias: [
        { titulo: 'Corda por corda', texto: 'Som grave demais: aperte a tarraxa. Agudo demais: solte. Chegue sempre de baixo para cima.' },
        { titulo: 'Outras afinações', texto: 'Dá para afinar tudo mais grave. O desenho dos dedos não muda; o nome das notas, sim.' }
      ], exercicios: (r) => {
        const s = soltas(), n = s.length, i = Math.floor(r() * n), baixo = r() < 0.5
        return [
          escolha(r, 'Primeiro a nota certa, depois a sua corda. Como está a corda?', baixo ? 'Grave demais' : 'Aguda demais', ['Grave demais', 'Aguda demais'], { som: seguidas([s[i], s[i] + (baixo ? -1 : 1)], 0.9), porque: baixo ? 'A segunda desceu em relação à primeira. É preciso apertar a tarraxa.' : 'A segunda subiu em relação à primeira. É preciso soltar a tarraxa.' }),
          escolha(r, 'A corda está grave demais. O que fazer?', 'Apertar a tarraxa', ['Soltar a tarraxa', 'Trocar de casa'], { porque: 'Corda mais esticada vibra mais rápido, e o som sobe.' }),
          escolha(r, 'Afinação 1 tom abaixo quer dizer que…', 'toda corda desce duas casas', ['uma corda sai do baixo', 'toda corda sobe duas casas', 'só se usa uma casa'], { porque: 'Um tom são dois semitons, e cada semitom é uma casa. Todas descem o mesmo tanto.' }),
          escolha(r, 'Um baixo afinado Sol, Ré, Lá e Mi desce 1 tom. A corda Sol vira…', 'Fá', ['Lá', 'Mi', 'Sol'], { porque: 'De Sol, duas casas para trás: Sol, Fá sustenido, Fá.' }),
          escolha(r, 'Com tudo 1 tom abaixo, o desenho dos dedos…', 'continua igual', ['fica ao contrário', 'não serve mais'], { porque: 'A distância entre uma corda e outra não mudou. O que muda é o nome da nota em cada casa.' }),
          verdade('Dá para afinar pela corda vizinha.', true, `Aperte a ${n}ª corda na casa ${s[n - 2] - s[n - 1]}: ela soa igual à ${n - 1}ª solta.`),
          ...alguns(r, s.map((_, k) => k), 2).map((k) => toque({ corda: k + 1, casa: 0 }, ' e confira se está afinada'))
        ]
      } }
    ]
  },
  {
    id: 'bxbraco', modulo: 1, titulo: 'As notas no braço', resumo: 'Achar qualquer nota nas cordas graves, sem decorar tudo.', cor: '#4aa8ff', licoes: [
      { id: 'bxbraco.casas', titulo: 'Casa por casa', ideias: [
        { titulo: 'Uma casa, um semitom', texto: 'Duas casas fazem um tom. Mi e Fá são vizinhas, e Si e Dó também: entre elas só há uma casa.' }
      ], exercicios: (r) => {
        const c = B.grave(), solta = nomeDaCorda(soltas()[c - 1])
        return [
          escolha(r, 'Um tom são quantas casas?', '2', ['1', '3', '4'], { porque: 'Semitom é uma casa. Tom são dois semitons.' }),
          escolha(r, 'Que notas ficam em casas vizinhas, sem nada no meio?', 'Mi e Fá', ['Dó e Ré', 'Sol e Lá', 'Fá e Sol'], { porque: 'Mi e Fá, e também Si e Dó. Todas as outras naturais ficam a duas casas.' }),
          escolha(r, 'O que o sustenido (♯) faz com a nota?', 'Sobe uma casa', ['Desce uma casa', 'Sobe duas casas', 'Nada'], { porque: 'Sustenido é uma casa para a frente. Bemol é uma casa para trás.' }),
          queNota(r, c, [1, 2, 3, 4, 5]), queNota(r, c, [3, 4, 5, 6, 7, 8]),
          escolha(r, `Na ${c}ª corda, a solta é ${solta}. Subir até a casa 12 dá…`, `${solta} de novo, mais agudo`, ['outra nota qualquer', 'silêncio'], { som: seguidas([soltas()[c - 1], soltas()[c - 1] + 12], 0.8), porque: 'Doze casas são doze semitons: a volta inteira. É a mesma nota, uma oitava acima.' }),
          toque({ corda: c, casa: 3 })
        ]
      } },
      { id: 'bxbraco.graves', titulo: 'As duas cordas do chão', ideias: [
        { titulo: 'Onde mora a tônica', texto: 'Quase toda nota principal da música está em duas cordas graves. Saiba essas duas e você já acompanha.' }
      ], exercicios: (r) => {
        const c = B.grave(), nats = (corda: number) => M.NATURAIS.filter((n) => M.lugaresDe(M.classeDe(n), 8, soltas()).some((l) => l.corda === corda))
        return [
          ...alguns(r, nats(c), 2).map((n) => ache(n, c)), ...alguns(r, nats(c - 1), 2).map((n) => ache(n, c - 1)),
          queNota(r, c, CASAS_BOAS), queNota(r, c - 1, CASAS_BOAS),
          { tipo: 'missao', pergunta: `Diga e toque as notas naturais da ${c}ª corda, uma por batida, subindo e descendo.`, segundos: 60, bpm: 50 }
        ]
      } },
      { id: 'bxbraco.oitava', titulo: 'A mesma nota, mais aguda', ideias: [
        { titulo: 'A oitava', texto: 'Suba duas cordas e ande as casas indicadas: é a mesma nota, mais aguda. Serve para achar notas no braço todo.' }
      ], exercicios: (r) => {
        const o = () => B.por(B.OITAVA, um(r, [1, 2, 3, 4, 5])), [a, b] = o(), d = b.casa - a.casa, ida = B.por(B.OITAVA, 3)
        return [
          B.percorra(`Toque ${nomeCheio(ida[0])} e a oitava dele, duas vezes. As casas estão marcadas.`, [...ida, ...ida], true),
          escolha(r, `A tônica está na ${B.onde(a)}. Onde está a oitava, duas cordas acima?`, B.onde(b), [-2, -1, 1, 2, 3].map((x) => B.onde({ ...b, casa: b.casa + x })).filter((t) => !t.includes('--') && !t.includes('casa -')), { som: B.som([a, b]), porque: `Duas cordas acima, ${d === 0 ? 'na mesma casa' : `${Math.abs(d)} ${Math.abs(d) === 1 ? 'casa' : 'casas'} para ${d > 0 ? 'a frente' : 'trás'}`}: ${nomeCheio(b)} de novo.` }),
          ...[0, 1].map(() => { const oit = r() < 0.5, m = 33 + Math.floor(r() * 7); return escolha(r, 'As duas notas são a mesma, em oitavas diferentes?', oit ? 'Sim' : 'Não', ['Sim', 'Não'], { som: seguidas([m, m + (oit ? 12 : um(r, [5, 7, 10]))], 0.7), porque: oit ? 'Elas se misturam como se fossem uma só: é a oitava.' : 'Elas combinam, mas não são a mesma nota: uma não some dentro da outra.' }) }),
          escolha(r, 'Quantas casas há de uma nota até a oitava, na mesma corda?', '12', ['5', '7', '10'], { porque: 'Doze semitons fazem a volta completa das notas.' }),
          verdade('A oitava tem o mesmo nome da nota de baixo.', true, 'Mudou só a altura. Dó mais agudo continua sendo Dó.'),
          missao('Toque nota e oitava, alternando os dois dedos da mão direita.', ida)
        ]
      } }
    ]
  },
  {
    id: 'bxmaos', modulo: 2, titulo: 'Mãos e pulso', resumo: 'Os dedos que tocam, os que apertam e o tempo.', cor: '#f5c02c', testar: 'compasso', licoes: [
      { id: 'bxmaos.direita', titulo: 'A mão que toca', ideias: [
        { titulo: 'Indicador e médio', texto: 'Um de cada vez, sempre trocando. O dedo puxa a corda e descansa na de cima. O polegar apoia.' }
      ], exercicios: (r) => [
        montar(r, 'Oito notas seguidas começam assim. Monte a ordem dos dedos.', ['indicador', 'médio', 'indicador', 'médio'], [], { porque: 'Alternar divide o trabalho: cada dedo descansa enquanto o outro toca.' }),
        escolha(r, 'Onde o polegar fica quando você toca as cordas finas?', 'Apoiado em uma corda grave', ['No ar', 'Atrás do braço', 'Na 1ª corda'], { porque: 'Ele firma a mão e ainda cala a corda grave, que zumbiria sozinha.' }),
        escolha(r, 'Depois de tocar, o dedo…', 'descansa na corda de cima', ['volta puxando a corda para fora', 'bate no corpo do baixo'], { porque: 'É o toque apoiado: som cheio, e a corda de cima já fica calada.' }),
        escolha(r, 'Uma corda que você não toca está zumbindo. O que resolve?', 'Encostar um dedo nela para abafar', ['Tocar mais forte', 'Aumentar o volume', 'Afinar de novo'], { porque: 'Abafar é encostar sem apertar. No baixo, calar as cordas é metade do trabalho.' }),
        verdade('Tocar perto da ponte deixa o som mais seco e definido.', true, 'Ali a corda está mais dura. Perto do braço, o som é mais redondo.'),
        missao('Só na corda mais grossa solta, alterne indicador e médio, uma nota por batida.', [{ corda: soltas().length, casa: 0 }]), toque({ corda: B.grave(), casa: 0 })
      ] },
      { id: 'bxmaos.esquerda', titulo: 'A mão que aperta', ideias: [
        { titulo: 'Perto do ferrinho', texto: 'Aperte logo atrás do traste, com a ponta do dedo. Polegar atrás do braço, sem esmagar.' },
        { titulo: 'Um dedo por casa', texto: 'Indicador 1, médio 2, anelar 3, mínimo 4. Se doer nas casas largas, use 1, 2 e 4.' }
      ], exercicios: (r) => {
        const c = B.grave(), l = [5, 6, 7, 8].map((casa) => ({ corda: c, casa }))
        return [
          escolha(r, 'Onde apertar a corda para soar limpo?', 'Logo atrás do traste', ['Em cima do traste', 'No meio da casa anterior'], { porque: 'Perto do traste basta pouca força. Longe dele, a corda trasteja: faz um zumbido de metal.' }),
          pares(r, 'Ligue o dedo ao número.', [['Indicador', '1'], ['Médio', '2'], ['Anelar', '3'], ['Mínimo', '4']]),
          B.percorra(`Um dedo por casa na ${c}ª corda: 5, 6, 7 e 8.`, l, true),
          escolha(r, 'Nas primeiras casas, que são largas, uma saída sem dor é usar os dedos…', '1, 2 e 4', ['1 e 1', '3, 3 e 4'], { porque: 'O anelar ajuda o mínimo a apertar, e a mão abre menos.' }),
          escolha(r, 'O som sai com um zumbido de metal. O que tentar primeiro?', 'Chegar o dedo mais perto do traste', ['Apertar com toda a força', 'Trocar as cordas'], { porque: 'Quase sempre o dedo está longe do traste. Força demais só cansa.' }),
          escolha(r, 'Doeu o punho. O que fazer?', 'Parar e descansar', ['Insistir até passar', 'Tocar mais rápido'], { porque: 'Dor é sinal de parar. Volte depois, com menos força e o punho mais reto.' }),
          missao('Suba e desça 1, 2, 3, 4, uma nota por batida, sem levantar muito os dedos.', l)
        ]
      } },
      { id: 'bxmaos.pulso', titulo: 'Dentro do tempo', ideias: [
        { titulo: 'Tempo e metade', texto: 'Semínima dura um tempo. Colcheia, meio tempo: duas por batida do pé. Conte "um e dois e".' }
      ], exercicios: (r) => [
        ritmo('Semínimas: uma nota em cada tempo.', 'T·T·T·T·', 80), ritmo('Colcheias: duas em cada tempo.', 'TTTTTTTT', 70), ritmo('Longa e curta, como no rock.', 'T·TTT·TT', 70),
        escolha(r, 'Quantas colcheias cabem em um tempo?', '2', ['1', '3', '4'], { porque: 'Cada colcheia dura meio tempo. Duas metades fazem um inteiro.' }),
        escolha(r, 'Em "um e dois e", o que é o "e"?', 'A metade do tempo', ['O começo do compasso', 'Um silêncio obrigatório'], { porque: 'O número é quando o pé desce. O "e" é quando ele sobe, bem no meio.' }),
        escolha(r, 'Para o baixo, o que vem primeiro?', 'Estar no tempo', ['Tocar muitas notas', 'Tocar bem alto'], { porque: 'Uma nota simples no tempo segura a banda. Dez notas fora dele derrubam.' }),
        missao('Toque a corda solta em colcheias, junto com o clique.', [{ corda: B.grave(), casa: 0 }], 70)
      ] }
    ]
  },
  {
    id: 'bxtonica', modulo: 2, titulo: 'Tônica, quinta e oitava', resumo: 'As três notas que acompanham quase tudo.', cor: '#ff5a4f', licoes: [
      { id: 'bxtonica.tonica', titulo: 'Acompanhar com a tônica', ideias: [
        { titulo: 'A letra diz a nota', texto: 'Acorde Am? Toque Lá. C7? Toque Dó. A tônica é a nota que dá nome ao acorde.' }
      ], exercicios: (r) => [
        ...alguns(r, ['Am', 'C7', 'Dm', 'F', 'G7', 'Em', 'Bm'], 3).map((c) => escolha(r, `O acorde é ${c}. Que nota o baixo toca?`, M.porExtenso(c[0]), CIFRAS.map(M.porExtenso), { porque: `A letra é ${c[0]}, que é ${M.porExtenso(c[0])}.${c.length > 1 ? ` O "${c.slice(1)}" fala do resto do acorde, e não da tônica.` : ''}` })),
        montar(r, 'A música faz C, G, Am, F. Monte as notas do baixo.', ['Dó', 'Sol', 'Lá', 'Fá'], ['Mi'], { porque: 'Cada acorde pede a sua tônica: a letra, sem o "m".' }),
        escolha(r, 'Quando tocar a tônica com mais firmeza?', 'Na hora em que o acorde troca', ['No fim do acorde', 'Só no refrão'], { porque: 'É o baixo que avisa a todos que o acorde mudou.' }),
        ache(um(r, ['G', 'A']), B.grave()), ache(um(r, ['C', 'D']), B.grave() - 1)
      ] },
      { id: 'bxtonica.quinta', titulo: 'A quinta', ideias: [
        { titulo: 'Combina com todos', texto: 'A quinta serve no acorde maior e no menor. Fica a sete semitons, na corda seguinte.' }
      ], exercicios: (r) => {
        const [a, b] = B.por(B.TONICA_QUINTA, um(r, [1, 3, 5])), l = B.por(B.TONICA_QUINTA, 3)
        return [
          B.percorra('Tônica, quinta, tônica, quinta. As casas estão marcadas.', [...l, ...l], true),
          escolha(r, `A tônica está na ${B.onde(a)}. Onde está a quinta, na corda seguinte?`, B.onde(b), [-2, -1, 1, 2, 3].filter((x) => b.casa + x >= 0).map((x) => B.onde({ ...b, casa: b.casa + x })), { som: B.som([a, b]), porque: `De ${nomeCheio(a)}, a quinta é ${nomeCheio(b)}: ${B.onde(b)}.` }),
          ...alguns(r, ['C', 'G', 'D', 'A', 'F'], 2).map((t) => escolha(r, `Qual é a quinta de ${M.porExtenso(t)}?`, M.porExtenso(M.grauDe(t, '5')), CIFRAS.map(M.porExtenso), { porque: `Conte cinco a partir de ${M.porExtenso(t)}: ${['1', '2', '3', '4', '5'].map((g) => M.porExtenso(M.grauDe(t, g))).join(', ')}.` })),
          escolha(r, 'Por que a quinta serve no acorde maior e no menor?', 'Porque ela é igual nos dois', ['Porque ninguém ouve', 'Porque é a mais aguda'], { porque: 'O que separa o maior do menor é a terça. A quinta não muda.' }),
          escolha(r, 'Que nota vem primeiro no acompanhamento?', 'A tônica', ['A quinta', 'Tanto faz'], { porque: 'A tônica diz qual é o acorde. A quinta responde depois.' }),
          missao('Tônica no 1, quinta no 3.', l)
        ]
      } },
      { id: 'bxtonica.bloco', titulo: 'O bloco de três notas', ideias: [
        { titulo: 'Tônica, quinta, oitava', texto: 'Um desenho pequeno, que anda inteiro pelo braço. Mude a casa e mudou o acorde.' }
      ], exercicios: (r) => {
        const l = B.por(B.BLOCO, 3), m = B.por(B.BLOCO, 5)
        return [
          B.percorra('Suba o bloco e volte: tônica, quinta, oitava, quinta.', [...l, l[1]], true),
          B.percorra(`O mesmo bloco em ${nomeCheio(m[0])}. Comece na ${B.onde(m[0])}.`, [...m, m[1]], false),
          montar(r, 'Da mais grave para a mais aguda.', ['tônica', 'quinta', 'oitava'], [], { porque: 'A quinta fica a 7 semitons da tônica, e a oitava, a 12.' }),
          escolha(r, 'O bloco está em Sol. Para ir a Lá, a mão anda…', 'duas casas para a frente', ['uma casa para a frente', 'duas casas para trás'], { porque: 'De Sol a Lá é um tom: duas casas. O desenho vai junto.' }),
          ...[0, 1].map(() => { const oit = r() < 0.5; return escolha(r, 'Depois da tônica, veio a quinta ou a oitava?', oit ? 'A oitava' : 'A quinta', ['A quinta', 'A oitava'], { som: seguidas([33, oit ? 45 : 40, 33], 0.6), porque: oit ? 'É a mesma nota, só mais aguda: parece a mesma.' : 'É outra nota, que se apoia na primeira sem se misturar a ela.' }) }),
          missao('Toque o bloco em dois acordes: um compasso em cada.', l)
        ]
      } }
    ]
  },
  {
    id: 'bxescalas', modulo: 3, titulo: 'Escalas no baixo', resumo: 'Maior, menor e pentatônica, sem tirar a mão do lugar.', cor: '#8a6cf0', licoes: [
      { id: 'bxescalas.maior', titulo: 'A escala maior', ideias: [
        { titulo: 'A receita', texto: 'Em casas: 2, 2, 1, 2, 2, 2, 1. Comece com o dedo 2 na tônica.' }
      ], exercicios: (r) => {
        const l = B.por(B.MAIOR, 3), t = B.nota(l[0])
        return [
          montar(r, 'A receita da escala maior, em casas.', ['2', '2', '1', '2', '2', '2', '1'], [], { porque: 'Tom são duas casas e semitom, uma: tom, tom, semitom, tom, tom, tom, semitom.' }),
          B.percorra(`Toque ${M.porExtenso(t)} maior na ordem. As casas estão marcadas.`, l, true),
          B.percorra(`De memória, as cinco primeiras. Comece na ${B.onde(l[0])}.`, l.slice(0, 5), false),
          escolha(r, 'Com que dedo a mão começa no desenho da maior?', 'O 2', ['O 1', 'O 3', 'O 4'], { porque: 'Assim o dedo 1 alcança a casa de trás, usada nas outras cordas.' }),
          ...alguns(r, ['C', 'G', 'F', 'D'], 1).map((x) => montar(r, `As notas de ${M.porExtenso(x)} maior.`, M.escala(x, 'maior'), [], { porque: `Siga 2, 2, 1, 2, 2, 2, 1 a partir de ${x}: ${M.escala(x, 'maior').join(', ')}.` })),
          escolha(r, 'Quantas notas diferentes tem a escala maior?', '7', ['5', '8', '12'], { porque: 'São sete. A oitava repete a primeira.' }),
          missao('Suba e desça a escala, uma nota por batida.', l)
        ]
      } },
      { id: 'bxescalas.menor', titulo: 'A escala menor', ideias: [
        { titulo: 'A receita', texto: 'Em casas: 2, 1, 2, 2, 1, 2, 2. Comece com o dedo 1 na tônica.' }
      ], exercicios: (r) => {
        const l = B.por(B.MENOR, 5)
        return [
          montar(r, 'A receita da escala menor, em casas.', ['2', '1', '2', '2', '1', '2', '2'], [], { porque: 'O primeiro semitom vem logo na segunda distância: é o que escurece o som.' }),
          B.percorra(`Toque ${nomeCheio(l[0])} menor na ordem. As casas estão marcadas.`, l, true),
          ...[0, 1].map(() => { const m = r() < 0.5; return escolha(r, 'Escala maior ou menor?', m ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: seguidas((m ? B.MENOR : B.MAIOR).map(([x]) => 36 + x), 0.32), porque: 'Repare na terceira nota: na menor, ela vem uma casa antes.' }) }),
          escolha(r, 'Com que dedo começa o desenho da menor?', 'O 1', ['O 2', 'O 3', 'O 4'], { porque: 'Este desenho não usa a casa de trás. O indicador fica na tônica.' }),
          escolha(r, 'Que nota separa a menor da maior logo no começo?', 'A terceira', ['A primeira', 'A segunda', 'A quinta'], { porque: 'As duas primeiras são iguais. A terceira da menor vem uma casa antes.' }),
          B.percorra(`De memória, as cinco primeiras. Comece na ${B.onde(l[0])}.`, l.slice(0, 5), false), missao('Suba e desça a menor, uma nota por batida.', l)
        ]
      } },
      { id: 'bxescalas.penta', titulo: 'Pentatônica e riffs', ideias: [
        { titulo: 'Duas por corda', texto: 'Cinco notas: 1, ♭3, 4, 5, ♭7. No baixo, são duas em cada corda.' }
      ], exercicios: (r) => {
        const l = B.por(B.PENTA, 5)
        return [
          B.percorra(`Toque a pentatônica de ${nomeCheio(l[0])} menor. As casas estão marcadas.`, l, true),
          B.percorra(`Este é um riff: tônica, tônica, segunda nota, tônica, terceira nota. Comece na ${B.onde(l[0])}.`, [0, 0, 1, 0, 2].map((i) => l[i]), true),
          escolha(r, 'Quantas notas diferentes tem a pentatônica?', '5', ['7', '4', '12'], { porque: '"Penta" quer dizer cinco.' }),
          montar(r, 'As notas da pentatônica de Lá menor.', ['A', 'C', 'D', 'E', 'G'], ['B', 'F'], { porque: 'É a escala menor sem a 2ª e a 6ª. Em Lá, saem o B e o F.' }),
          escolha(r, 'O que transforma notas da escala em um riff?', 'Um ritmo curto que se repete', ['Tocar todas em fila', 'Tocar cada vez mais alto'], { porque: 'Riff é uma frase que volta. A repetição faz a frase grudar.' }),
          escolha(r, 'Que nota segura o riff?', 'A tônica', ['A mais aguda', 'Nenhuma'], { porque: 'A frase sai dela e volta para ela.' }),
          missao('Invente um riff com três notas da pentatônica. Repita três vezes e mude o fim na quarta.', l, 80, 90)
        ]
      } }
    ]
  },
  {
    id: 'bxacordes', modulo: 3, titulo: 'Tocar o acorde', resumo: 'As notas do acorde uma por uma e o caminho até o próximo.', cor: '#ef8a2c', licoes: [
      { id: 'bxacordes.maior', titulo: 'Arpejo maior', ideias: [
        { titulo: '1, 3 e 5', texto: 'Arpejo é o acorde tocado uma nota por vez. No maior: tônica, terça maior e quinta.' }
      ], exercicios: (r) => {
        const l = B.por(B.ARPEJO_MAIOR, 3)
        return [
          B.percorra(`Toque o arpejo de ${nomeCheio(l[0])} maior, até a oitava. As casas estão marcadas.`, l, true),
          escolha(r, 'O que é um arpejo?', 'O acorde, uma nota por vez', ['Todas as cordas soltas', 'Uma escala inteira', 'Um silêncio'], { porque: 'Em vez de soar juntas, as notas do acorde vêm em fila.' }),
          ...alguns(r, ['C', 'F', 'G', 'D'], 2).map((c) => montar(r, `As notas do acorde ${c}.`, M.notasDoAcorde(c), M.NATURAIS.filter((x) => !M.notasDoAcorde(c).includes(x)).slice(0, 2), { porque: `Na escala de ${c}, pegue a 1ª, a 3ª e a 5ª: ${M.notasDoAcorde(c).join(', ')}.` })),
          escolha(r, 'Que notas da escala formam o acorde?', 'A 1ª, a 3ª e a 5ª', ['A 1ª, a 2ª e a 3ª', 'A 2ª, a 4ª e a 6ª'], { porque: 'Uma sim, uma não: pula-se a 2ª e a 4ª.' }),
          B.percorra(`De memória. Comece na ${B.onde(l[0])}.`, l, false), missao('Suba e desça o arpejo, uma nota por batida.', l)
        ]
      } },
      { id: 'bxacordes.menor', titulo: 'Arpejo menor', ideias: [
        { titulo: 'Só a terça muda', texto: 'No menor, a terça vem uma casa antes. Tônica, quinta e oitava ficam iguais.' }
      ], exercicios: (r) => {
        const l = B.por(B.ARPEJO_MENOR, 5)
        return [
          B.percorra(`Toque o arpejo de ${nomeCheio(l[0])} menor, até a oitava. As casas estão marcadas.`, l, true),
          escolha(r, 'Do maior para o menor, que nota muda?', 'A terça', ['A tônica', 'A quinta', 'A oitava'], { porque: 'Ela desce uma casa. É a nota que decide o clima do acorde.' }),
          ...[0, 1].map(() => { const m = r() < 0.5; return escolha(r, 'Arpejo maior ou menor?', m ? 'Menor' : 'Maior', ['Maior', 'Menor'], { som: seguidas((m ? B.ARPEJO_MENOR : B.ARPEJO_MAIOR).map(([x]) => 36 + x), 0.42), porque: m ? 'A segunda nota soou mais baixa e escura: terça menor.' : 'A segunda nota soou mais clara: terça maior.' }) }),
          ...alguns(r, ['Am', 'Dm', 'Em'], 1).map((c) => montar(r, `As notas do acorde ${c}.`, M.notasDoAcorde(c), ['G', 'B', 'F'].filter((x) => !M.notasDoAcorde(c).includes(x)).slice(0, 2), { porque: `${c} é ${M.notasDoAcorde(c).join(', ')}: tônica, terça menor e quinta.` })),
          escolha(r, 'Você não sabe se o acorde é maior ou menor. Que notas são seguras?', 'Tônica e quinta', ['Só a terça', 'Terça e oitava'], { porque: 'Essas duas são iguais nos dois acordes. A terça é a única que pode errar.' }), missao('Toque um compasso do arpejo menor e um da tônica.', l)
        ]
      } },
      { id: 'bxacordes.ligar', titulo: 'Ligar os acordes', ideias: [
        { titulo: 'Chegar de perto', texto: 'Na última batida, toque uma nota vizinha da próxima tônica. Ela puxa o ouvido para lá.' }
      ], exercicios: (r) => {
        const base = B.por([[0, 0], [2, 0], [3, 0], [4, 0], [5, 0]], 3), f = [0, 2, 3, 4].map((i) => base[i])
        return [
          B.percorra(`Chegue por semitom: ${f.map(nomeCheio).join(', ')}.`, f, true),
          escolha(r, 'O próximo acorde é Fá. Que nota chega nele por baixo, a um semitom?', 'Mi', ['Ré', 'Sol', 'Dó'], { porque: 'Mi e Fá são vizinhas: uma casa só.' }),
          escolha(r, 'O próximo acorde é Dó. Que nota chega nele por baixo, a um semitom?', 'Si', ['Lá', 'Ré', 'Fá'], { porque: 'Si e Dó são vizinhas: uma casa só.' }),
          escolha(r, 'Em que batida costuma entrar a nota de passagem?', 'Na última, antes da troca', ['Na primeira', 'Em todas'], { porque: 'A primeira é da tônica. A última prepara a chegada.' }),
          verdade('A nota de passagem precisa ser do acorde.', false, 'Ela pode ser de fora: é curta e logo se resolve na tônica seguinte.'),
          escolha(r, 'Que efeito a nota de passagem causa?', 'Puxa para o próximo acorde', ['Encerra a música', 'Deixa tudo mais lento'], { som: seguidas([36, 36, 36, 40, 41], 0.45), porque: 'Ela deixa o ouvido esperando a nota seguinte.' }),
          missao('Faça quatro batidas em cada acorde. A quarta é a vizinha do próximo.', f)
        ]
      } }
    ]
  },
  {
    id: 'bxlevadas', modulo: 4, titulo: 'Levadas', resumo: 'Rock, ritmos brasileiros e o baixo que caminha.', cor: '#ef4487', licoes: [
      { id: 'bxlevadas.rock', titulo: 'Rock e pop', ideias: [
        { titulo: 'Colcheias iguais', texto: 'Oito por compasso, todas do mesmo tamanho e da mesma força, coladas no bumbo.' }
      ], exercicios: (r) => [
        ritmo('Rock: colcheias iguais.', 'TTTTTTTT', 84), ritmo('Junto com o bumbo: 1, 3 e o "e" do 3.', 'T···TT··', 80), ritmo('Pop com espaço.', 'T··TT···', 76),
        escolha(r, 'Que peça da bateria o baixo mais acompanha?', 'O bumbo', ['O prato', 'O chimbal'], { porque: 'Os dois são graves. Soando juntos, viram um som só, mais forte.' }),
        escolha(r, 'Nas colcheias do rock, o mais importante é…', 'serem todas iguais', ['serem cada vez mais fortes', 'mudarem de nota sempre'], { porque: 'A força vem da constância. Se uma sai mais curta ou fraca, o balanço falha.' }),
        escolha(r, 'No refrão, um jeito simples de crescer é…', 'subir para a oitava', ['parar de tocar', 'afinar mais grave'], { porque: 'A nota é a mesma, então não há risco de errar o acorde, e o som abre.' }),
        missao('Colcheias na tônica, um minuto sem parar.', [B.por(B.OITAVA, 3)[0]], 90)
      ] },
      { id: 'bxlevadas.brasil', titulo: 'Samba, baião e reggae', ideias: [
        { titulo: 'Três balanços', texto: 'Samba: o 2 é o forte, como o surdo. Baião: longa, longa, curta. Reggae: poucas notas e muito silêncio.' }
      ], exercicios: (r) => [
        ritmo('Baião: longa, longa, curta.', 'T··T··T·', 90), ritmo('Samba, devagar: a curta puxa para o tempo.', 'T··TT··T', 80), ritmo('Reggae: o 1 fica vazio.', '··T·T·T·', 72),
        pares(r, 'Ligue o ritmo ao baixo dele.', [['Samba', 'imita o surdo'], ['Baião', 'longa, longa, curta'], ['Reggae', 'muito silêncio']], 3),
        escolha(r, 'No samba, que tempo do compasso de 2 é mais forte?', 'O segundo', ['O primeiro', 'Os dois iguais'], { porque: 'É onde o surdo grave responde. O baixo faz o mesmo.' }),
        escolha(r, 'Que par de notas é o mais usado no samba e no baião?', 'Tônica e quinta', ['Terça e sétima', 'Duas tônicas iguais'], { porque: 'Uma pergunta, a outra responde, e servem em qualquer acorde.' }),
        missao('Baião em tônica, tônica, quinta.', B.por(B.TONICA_QUINTA, 3), 90)
      ] },
      { id: 'bxlevadas.caminha', titulo: 'O baixo que caminha', ideias: [
        { titulo: 'Quatro passos', texto: 'Uma nota por tempo. A 1ª é a tônica, as do meio são do acorde, e a 4ª encosta na próxima.' }
      ], exercicios: (r) => {
        const l = B.por([[0, 0], [4, 1], [7, 1], [6, 1]], 3), alvo = B.por([[0, 0], [4, 1], [7, 1], [6, 1], [5, 1]], 3)[4]
        return [
          B.percorra(`Caminhe de ${nomeCheio(l[0])} até ${nomeCheio(alvo)}: tônica, terça, quinta, vizinha e chegada.`, [...l, alvo], true),
          ritmo('Caminhando: uma nota em cada tempo.', 'T·T·T·T·', 100),
          montar(r, 'Os quatro passos de um compasso.', ['tônica', 'terça', 'quinta', 'nota vizinha da próxima'], [], { porque: 'Começa dizendo o acorde, passa pelas notas dele e termina preparando o seguinte.' }),
          escolha(r, 'No walking bass, quantas notas há em cada compasso de quatro tempos?', '4', ['2', '8', '1'], { porque: 'Uma por tempo, como passos.' }),
          escolha(r, 'Em que estilos ele é mais comum?', 'Jazz e blues', ['Valsa e marcha', 'Baião e xote'], { porque: 'Nasceu ali: o baixo caminha enquanto os outros improvisam.' }),
          escolha(r, 'O que vem no tempo 1?', 'A tônica', ['A nota vizinha', 'Um silêncio'], { porque: 'Quem ouve precisa saber em que acorde está. As outras ficam livres.' }),
          missao('Caminhe entre dois acordes, um compasso em cada.', l, 80, 90)
        ]
      } }
    ]
  },
  {
    id: 'bxmais', modulo: 4, titulo: '5 e 6 cordas, e outras afinações', resumo: 'O Si grave, o Dó agudo e o que muda ao afinar mais baixo.', cor: '#5b78f0', licoes: [
      { id: 'bxmais.cinco', titulo: 'A corda Si', ideias: [
        { titulo: 'Mais do que notas graves', texto: 'A corda Si dá cinco notas abaixo do Mi e deixa tocar tons graves sem correr para a ponta do braço.' }
      ], exercicios: (r) => [
        escolha(r, 'No baixo de 5 cordas, que notas a corda Si acrescenta abaixo do Mi?', 'Si, Dó, Dó♯, Ré e Ré♯', ['Só o Si', 'Fá, Sol e Lá'], { som: seguidas([23, 24, 25, 26, 27, 28], 0.45), porque: 'Da solta à casa 4. Na casa 5, já é o Mi, igual à corda de cima solta.' }),
        { tipo: 'braco', pergunta: 'Em um baixo de 5 cordas, ache o Mi na corda Si, a 5ª.', corda: 5, ate: 12, certos: [{ corda: 5, casa: 5 }], soltas: [43, 38, 33, 28, 23], porque: 'Si solta, Dó na 1, Ré na 3, Mi na 5.' },
        { tipo: 'braco', pergunta: 'Agora ache o Ré grave na corda Si.', corda: 5, ate: 12, certos: [{ corda: 5, casa: 3 }], soltas: [43, 38, 33, 28, 23], porque: 'Si solta, Dó na 1, Dó sustenido na 2, Ré na 3.' },
        escolha(r, 'Que cuidado a corda Si mais pede?', 'Abafar quando não for usada', ['Tocar sempre com força', 'Deixar frouxa'], { porque: 'Ela é pesada e vibra com qualquer batida. Apoie o polegar nela.' }),
        escolha(r, 'A escala maior tem o mesmo desenho começando na corda Si?', 'Sim, igual', ['Não, é ao contrário', 'Só em Si'], { porque: 'Do Si ao Mi a distância é a mesma que entre as outras cordas: cinco casas.' }),
        verdade('Quem tem 4 cordas pode afinar em Ré, Lá, Mi e Si para alcançar o Si grave.', true, 'Usa-se um jogo de cordas mais grosso. Perde-se a corda Sol, mas ganha-se o grave.'),
        ...(soltas().length > 4 ? [toque({ corda: soltas().length, casa: 3 })] : [])
      ] },
      { id: 'bxmais.seis', titulo: 'A corda Dó', ideias: [
        { titulo: 'O lado agudo', texto: 'No de 6, o Dó fino é a 1ª corda. Os números das outras aumentam em um: o Mi vira a 5ª.' }
      ], exercicios: (r) => [
        montar(r, 'As cordas do baixo de 6, da mais fina à mais grossa.', ['Dó', 'Sol', 'Ré', 'Lá', 'Mi', 'Si'], [], { porque: 'São as cinco do baixo de 5, com o Dó fino antes de todas.' }),
        escolha(r, 'No baixo de 6 cordas, que número tem a corda Mi?', '5ª', ['4ª', '6ª', '3ª'], { porque: 'Dó 1ª, Sol 2ª, Ré 3ª, Lá 4ª, Mi 5ª, Si 6ª.' }),
        { tipo: 'braco', pergunta: 'Em um baixo de 6 cordas, ache o Mi agudo na corda Dó, a 1ª.', corda: 1, ate: 12, certos: [{ corda: 1, casa: 4 }], soltas: [48, 43, 38, 33, 28, 23], porque: 'Dó solta, Ré na 2, Mi na 4.' },
        escolha(r, 'Para que a corda Dó mais ajuda?', 'Solos e acordes', ['Notas mais graves', 'Afinar mais rápido'], { porque: 'Ela traz notas agudas sem sair da região em que a mão já está.' }),
        escolha(r, 'Que diferença existe entre o baixo de 6 e a guitarra?', 'No baixo, todas as cordas têm a mesma distância', ['O baixo não tem trastes', 'São iguais'], { porque: 'Do Si ao Dó são sempre cinco casas entre as cordas. Na guitarra, entre Sol e Si são quatro.' }),
        verdade('Um desenho aprendido em uma corda serve nas outras, no baixo.', true, 'A distância entre as cordas é sempre a mesma na afinação padrão. O desenho anda inteiro.')
      ] },
      { id: 'bxmais.abaixo', titulo: 'Tocar afinado mais baixo', ideias: [
        { titulo: 'A conta', texto: 'Afinou 1 tom abaixo? Para soar no tom da música, toque duas casas à frente. Meio tom: uma casa.' }
      ], exercicios: (r) => {
        const quer = um(r, ['C', 'D', 'F', 'G']), s = [43, 38, 33, 28], casa = M.mod12(M.classeDe(quer) - s[3])
        return [
          escolha(r, 'O baixo está 1 tom abaixo e a banda, na afinação normal. Para soar igual, você toca…', 'duas casas à frente', ['duas casas atrás', 'nas mesmas casas'], { porque: 'O som desceu dois semitons. Duas casas para a frente devolvem os dois.' }),
          escolha(r, `Na afinação padrão, ${M.porExtenso(quer)} fica na casa ${casa} da corda Mi. Com tudo 1 tom abaixo, fica na casa…`, String(casa + 2), [casa - 2, casa - 1, casa, casa + 1, casa + 3].filter((x) => x >= 0).map(String), { porque: `A corda desceu duas casas, então some duas: ${casa} + 2 = ${casa + 2}.` }),
          escolha(r, 'E com tudo meio tom abaixo, quantas casas à frente?', '1', ['2', '3', '0'], { porque: 'Meio tom é um semitom: uma casa.' }),
          escolha(r, 'Se a banda toda afina 1 tom abaixo, o baixista…', 'usa os mesmos desenhos de sempre', ['toca duas casas à frente', 'troca de instrumento'], { porque: 'Todos desceram juntos. Os dedos ficam onde estavam, e tudo soa mais grave.' }),
          escolha(r, 'Só a corda mais grossa desceu 1 tom. O que muda?', 'Os desenhos que usam essa corda', ['Todas as cordas', 'Nada'], { porque: 'A distância até a vizinha passou de cinco para sete casas. Só ali os dedos mudam de lugar.' }),
          escolha(r, 'Por que uma banda afina mais baixo?', 'Para o som ficar mais pesado ou ajudar a voz', ['Para gastar menos corda', 'Para tocar mais rápido'], { porque: 'O grave pesa mais, e quem canta alcança melhor as notas altas.' }),
          { tipo: 'missao', pergunta: 'Escolha uma levada e toque duas casas à frente do lugar de costume.', segundos: 60, bpm: 70 }
        ]
      } }
    ]
  }
]
