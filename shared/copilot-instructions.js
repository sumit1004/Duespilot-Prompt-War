export const COPILOT_EXAMPLES = Object.freeze([
  'Aaj business ka status batao',
  'Show pending invoices',
  "Show today's attendance",
  'Show pending salaries',
  'Show open tasks',
  'Generate daily business report',
])

const demoInstructions = new Set([
  ...COPILOT_EXAMPLES.map((example) => example.toLowerCase()),
  'pending invoices dikhao',
  'show attendance',
  'aaj ki attendance batao',
  'pending salary',
  'show business summary',
  'generate business report',
])

const invoice =
  /^(?:(?:(?:show|list)\s+)?(?:(?:open|pending|overdue|outstanding)\s+)?invoices|pending invoices dikhao)$/i
const report =
  /^(?:(?:(?:show|generate)\s+)?(?:(?:business|daily)\s+)?(?:report|summary|cash flow|payroll)|generate daily business report|daily report generate karo|aaj business ka status batao|aaj ki business report generate karo)$/i
const attendance =
  /^(aaj ki attendance batao|show attendance|(?:show )?today'?s attendance|attendance status)$/i

export function matchDeterministicCopilotInstruction(raw) {
  const text = String(raw || '').trim()
  return { invoice: invoice.test(text), report: report.test(text) }
}

export function isDemoCopilotInstruction(raw) {
  return typeof raw === 'string' && demoInstructions.has(raw.trim().toLowerCase())
}

export function isAttendanceInstruction(text) {
  return attendance.test(text)
}
