import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

export function checkMarkdown(text, { checkRepeatedSections = false } = {}) {
  const errors = []
  const headings = []
  let fence
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      if (
        marker && marker[1][0] === fence[0] && marker[1].length >= fence.length &&
        !marker[2].trim()
      ) fence = undefined
      continue
    }
    if (marker) {
      fence = marker[1]
      continue
    }
    if (/^\s*(?:<{7}|\|{7}|>{7})(?:\s|$)|^\s*(?:>\s*){7}[a-f\d]{7,40}\s*$/i.test(line)) {
      errors.push(`line ${index + 1}: unresolved merge marker`)
    }
    const heading = /^ {0,3}#{1,2}\s+(.+?)\s*$/.exec(line)
    if (heading) headings.push(heading[1].toLowerCase())
  }
  if (checkRepeatedSections) {
    const blocks = new Set()
    for (let index = 0; index <= headings.length - 5; index++) {
      const block = headings.slice(index, index + 5).join('\n')
      if (blocks.has(block)) {
        errors.push('repeated document section sequence')
        break
      }
      blocks.add(block)
    }
  }
  return errors
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = ['README.md', 'docs/TESTING.md', 'docs/EVALUATION_EVIDENCE.md']
  for (const file of files) {
    const text = await readFile(new URL('../' + file, import.meta.url), 'utf8')
    for (const error of checkMarkdown(text, { checkRepeatedSections: file === 'README.md' })) {
      console.error(`${file}: ${error}`)
      process.exitCode = 1
    }
  }
  if (!process.exitCode) console.log('Documentation integrity checks passed.')
}
