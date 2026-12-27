// Validazione condivisa tra i moduli (feedback immediato) e il Worker (fonte
// di verità). Ogni funzione restituisce una mappa campo -> messaggio; vuota = valida.
import { BUDGETS, PROJECT_TYPES, TIMELINES } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export type EnquiryInput = {
  name: string
  email: string
  phone: string
  projectType: string
  budget: string
  timeline: string
  message: string
}

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Inserisci il tuo nome.'
  else if (name.length > 120) errors.name = 'Il nome deve avere meno di 120 caratteri.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Inserisci un indirizzo email valido.'
  if (str(input.phone).length > 40) errors.phone = 'Il numero di telefono è troppo lungo.'
  if (!(PROJECT_TYPES as readonly string[]).includes(str(input.projectType))) errors.projectType = 'Scegli un tipo di lettura.'
  if (!(BUDGETS as readonly string[]).includes(str(input.budget))) errors.budget = 'Scegli una modalità.'
  if (!(TIMELINES as readonly string[]).includes(str(input.timeline))) errors.timeline = 'Scegli un periodo.'
  const message = str(input.message)
  if (message.length < 20) errors.message = 'Raccontaci qualcosa in più sulla tua domanda (almeno 20 caratteri).'
  else if (message.length > 3000) errors.message = 'Il messaggio deve avere meno di 3.000 caratteri.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Inserisci un indirizzo email valido.' }
}
