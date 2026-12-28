import assert from 'node:assert/strict'
import { test } from 'node:test'
import { lerCommits, quantasNovas } from '../src/novidades'

const c = (id: string, assunto: string, corpo = '') => `${id}\x1f2026-12-28\x1f${assunto}\x1f${corpo}\x1e\n`
test('lê os commits, junta as linhas e tira a assinatura', () => {
  assert.deepEqual(lerCommits(c('a1', 'Novo: aba de novidades', 'Primeira linha\nque continua.\n\nOutro parágrafo.\n\nCo-Authored-By: Fulano <f@x.com>\n')), [{ id: 'a1', dia: '2026-12-28', tipo: 'Novo', titulo: 'Aba de novidades', texto: 'Primeira linha que continua.\nOutro parágrafo.' }])
})
test('tipo escrito ou deduzido; interno e merge não aparecem', () => {
  const l = lerCommits(c('1', 'Correção: som') + c('2', 'Corrige o braço') + c('3', 'Melhora a letra') + c('4', 'Cursos de teclado e de canto') + c('5', 'Interno: documentos') + c('6', "Merge branch 'x'") + c('d1bf9c2', 'Prepara a publicação no Netlify'))
  assert.deepEqual(l.map((n) => [n.id, n.tipo]), [['1', 'Correção'], ['2', 'Correção'], ['3', 'Melhoria'], ['4', 'Novo']])
  assert.deepEqual(lerCommits(''), [])
})
test('conta só o que chegou depois da última vista', () => {
  const l = [{ id: 'c' }, { id: 'b' }, { id: 'a' }]
  assert.deepEqual([quantasNovas(l, null), quantasNovas(l, 'c'), quantasNovas(l, 'a'), quantasNovas(l, 'sumiu')], [0, 0, 2, 3])
})
