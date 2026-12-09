import assert from 'node:assert/strict'
import test from 'node:test'
import { checkMarkdown } from '../scripts/check-docs.js'

test('documentation check detects raw or quoted merge scars outside examples', () => {
  const broken = ['# DuesPilot', '<<<<<<< HEAD', '> > > > > > > 5cb5f20'].join('\n')
  assert.deepEqual(checkMarkdown(broken), [
    'line 2: unresolved merge marker',
    'line 3: unresolved merge marker',
  ])
  const example = ['~~~markdown', '<<<<<<< HEAD', '>>>>>>> topic', '~~~'].join('\n')
  assert.deepEqual(checkMarkdown(example), [])
})

test('documentation check detects a copied sequence without flagging repeated individual headings', () => {
  const sections = ['Overview', 'Persona', 'Workflow', 'Setup', 'Limits'].map((s) => '## ' + s)
  assert.deepEqual(
    checkMarkdown([...sections, ...sections].join('\n'), { checkRepeatedSections: true }),
    ['repeated document section sequence'],
  )
  assert.deepEqual(
    checkMarkdown([...sections, '## Setup'].join('\n'), { checkRepeatedSections: true }),
    [],
  )
})
