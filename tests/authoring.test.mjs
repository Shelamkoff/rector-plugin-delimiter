import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createEditor } from '@shelamkoff/rector-core'
import { createDelimiterPlugin } from '@shelamkoff/rector-plugin-delimiter'

test('two separators stay distinct after removing and restoring one of them', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://example.test/', pretendToBeVisual: true })
  const holder = window.document.querySelector('main')
  const plugin = createDelimiterPlugin({ injectStyles: false })
  const block = { id: 'one', type: plugin.type, dataVersion: plugin.schema.currentVersion, data: {} }
  const editor = createEditor({
    holder, plugins: [plugin], injectStyles: false,
    locale: { 'plugin.delimiter.title': 'Delimiter' },
    data: { version: '2.0.0', blocks: [block] },
  })
  t.after(() => { editor.destroy(); window.close() })
  const data = () => editor.save().blocks[0].data
  assert.deepEqual(data(), {})
  editor.render({ version: '2.0.0', blocks: [block, { ...block, id: 'second' }] })
  assert.equal(holder.querySelectorAll('hr').length, 2)
  editor.blocks.remove('one')
  assert.deepEqual(editor.save().blocks.map(item => item.id), ['second'])
  assert.equal(holder.querySelectorAll('hr').length, 1)
  assert.equal(editor.undo(), true)
  assert.deepEqual(editor.save().blocks.map(item => item.id), ['one', 'second'])
  assert.equal(holder.querySelectorAll('hr').length, 2)
})
