import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createDelimiterPlugin } from '@shelamkoff/rector-plugin-delimiter'

test('retired separators cannot take focus away from a live instance', t => {
  const { window } = new JSDOM('<main></main>', { pretendToBeVisual: true })
  t.after(() => window.close())
  const ownerDocument = window.document
  const runtime = createDelimiterPlugin().setup({ ownerDocument })
  t.after(() => runtime.destroy())
  const first = runtime.create({}, { ownerDocument })
  const second = runtime.create({}, { ownerDocument })
  ownerDocument.querySelector('main').append(first.element, second.element)
  first.focus()
  assert.equal(ownerDocument.activeElement, first.element)
  first.destroy()
  second.focus()
  first.focus()
  assert.equal(ownerDocument.activeElement, second.element)
  second.destroy()
  runtime.destroy()
  assert.throws(() => runtime.create({}, { ownerDocument }), /destroyed/)
})
