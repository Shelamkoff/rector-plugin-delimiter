import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createDelimiterPlugin } from '@shelamkoff/rector-plugin-delimiter'

const { window } = new JSDOM()
const { document: ownerDocument } = window
after(() => window.close())

test('a separator with an empty payload is preserved as document content', () => {
  const plugin = createDelimiterPlugin()
  const data = plugin.schema.createDefault()
  assert.equal(plugin.capabilities.empty.isEmpty(data), false)
  assert.deepEqual(plugin.schema.encode(data), { dataVersion: 1, data: {} })
})

test('the separator accepts focus only while its instance is live', () => {
  const runtime = createDelimiterPlugin().setup()
  const block = runtime.create({}, { ownerDocument })
  const { element } = block
  ownerDocument.body.append(element)
  assert.equal(element.localName, 'hr')
  block.focus()
  assert.equal(ownerDocument.activeElement, element)
  element.blur()
  block.destroy()
  block.focus()
  assert.notEqual(ownerDocument.activeElement, element)
  runtime.destroy()
  assert.throws(() => runtime.create({}, { ownerDocument }), /destroyed/)
})
