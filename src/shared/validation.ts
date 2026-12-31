// Validazione condivisa tra i moduli (feedback immediato) e il Worker (fonte
// di verità). Ogni funzione restituisce una mappa campo -> messaggio; vuota = valida.
import { BUDGETS, FORM, PROJECT_TYPES, TIMELINES } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export type EnquiryRules = {
  projectTypes: readonly string[]
  budgets: readonly string[]
  timelines: readonly string[]
  errors: typeof FORM.errors
}

/** Italian rules, the same ones the Worker uses. */
const DEFAULT_RULES: EnquiryRules = {
  projectTypes: PROJECT_TYPES,
  budgets: BUDGETS,
  timelines: TIMELINES,
  errors: FORM.errors,
}

export type EnquiryInput = {
  name: string
  email: string
  phone: string
  projectType: string
  budget: string
  timeline: string
  message: string
}

export function validateEnquiry(input: Record<string, unknown>, rules: EnquiryRules = DEFAULT_RULES): FieldErrors {
  const errors: FieldErrors = {}
  const e = rules.errors
  const name = str(input.name)
  if (name.length < 2) errors.name = e.name
  else if (name.length > 120) errors.name = e.nameLong
  if (!EMAIL.test(str(input.email))) errors.email = e.email
  if (str(input.phone).length > 40) errors.phone = e.phoneLong
  if (!rules.projectTypes.includes(str(input.projectType))) errors.projectType = e.projectType
  if (!rules.budgets.includes(str(input.budget))) errors.budget = e.budget
  if (!rules.timelines.includes(str(input.timeline))) errors.timeline = e.timeline
  const message = str(input.message)
  if (message.length < 20) errors.message = e.messageShort
  else if (message.length > 3000) errors.message = e.messageLong
  return errors
}

export function validateSubscribe(input: Record<string, unknown>, invalidEmail: string = FORM.errors.email): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: invalidEmail }
}
