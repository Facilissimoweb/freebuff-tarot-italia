import { ArrowRight, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { BUDGETS, PROJECT_TYPES, TIMELINES } from '../data'
import { postJson } from '../lib/api'
import { KEYS, useStored } from '../lib/storage'
import { validateEnquiry, type EnquiryInput, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Chip } from './Chip'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

const EMPTY: EnquiryInput = { name: '', email: '', phone: '', projectType: '', budget: '', timeline: '', message: '' }

/**
 * La richiesta di lettura. La bozza viene salvata in questo browser mentre
 * scrivi e cancellata quando il Worker accetta la richiesta.
 */
export function EnquiryForm({ initialType }: { initialType?: string }) {
  const [draft, setDraft] = useStored<EnquiryInput>(KEYS.enquiryDraft, EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const v = { ...EMPTY, ...draft }

  useEffect(() => {
    if (initialType && (PROJECT_TYPES as readonly string[]).includes(initialType) && !v.projectType) setDraft((d) => ({ ...EMPTY, ...d, projectType: initialType }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialType])

  const set = (k: keyof EnquiryInput) => (value: string) => {
    setDraft((d) => ({ ...EMPTY, ...d, [k]: value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs).find((k) => errs[k])
    if (!first) return
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus())
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus(null)
    const errs = validateEnquiry(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(errs)
      return
    }
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/enquiries', v)
    setBusy(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setStatus({ tone: 'error', text: res.error })
      if (res.fieldErrors) focusFirstError(res.fieldErrors)
      return
    }
    setStatus({ tone: 'success', text: `Grazie, ${v.name.split(' ')[0]}. Il riferimento della tua richiesta è ${res.data.reference}. Ti rispondo entro due giorni lavorativi.` })
    setDraft(EMPTY)
  }

  const hasDraft = Object.values(v).some(Boolean)

  if (status?.tone === 'success') {
    return (
      <div className="space-y-6">
        <FormMessage tone="success">{status.text}</FormMessage>
        <Button variant="outline" onClick={() => setStatus(null)}>
          Invia un’altra richiesta
        </Button>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-6" aria-label="Richiesta di lettura">
      {status && <FormMessage tone="error">{status.text}</FormMessage>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Il tuo nome" error={errors.name}>
          <Input name="name" autoComplete="name" value={v.name} onChange={(e) => set('name')(e.target.value)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email')(e.target.value)} />
        </Field>
        <Field label="Telefono" optional error={errors.phone}>
          <Input name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set('phone')(e.target.value)} />
        </Field>
        <Field label="Tipo di lettura" error={errors.projectType}>
          <Select name="projectType" value={v.projectType} onChange={(e) => set('projectType')(e.target.value)}>
            <option value="">Scegli una voce</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
      </div>
      <fieldset aria-describedby={errors.budget ? 'budget-error' : undefined}>
        <legend className="mb-2 text-sm font-medium">Modalità</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <Chip key={b} name="budget" selected={v.budget === b} onClick={() => set('budget')(b)}>
              {b}
            </Chip>
          ))}
        </div>
        {errors.budget && (
          <p id="budget-error" className="mt-2 text-xs font-medium text-danger">
            {errors.budget}
          </p>
        )}
      </fieldset>
      <Field label="Quando" error={errors.timeline}>
        <Select name="timeline" value={v.timeline} onChange={(e) => set('timeline')(e.target.value)}>
          <option value="">Scegli una voce</option>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
      </Field>
      <Field label="La tua domanda o il tuo messaggio" hint="Racconta in poche righe cosa ti porta qui. Tutto è riservato." error={errors.message}>
        <Textarea name="message" value={v.message} onChange={(e) => set('message')(e.target.value)} />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" loading={busy} iconRight={<ArrowRight className="size-4" aria-hidden />}>
          Invia richiesta
        </Button>
        {hasDraft && (
          <Button
            variant="ghost"
            icon={<RotateCcw className="size-4" aria-hidden />}
            onClick={() => {
              setDraft(EMPTY)
              setErrors({})
            }}
          >
            Svuota il modulo
          </Button>
        )}
        <p className="text-xs text-muted">{hasDraft ? 'La bozza è salvata in questo browser.' : 'Ti rispondo entro due giorni lavorativi.'}</p>
      </div>
    </form>
  )
}
