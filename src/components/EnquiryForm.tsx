import { RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { KEYS, useStored } from '../lib/storage'
import { useContent } from '../lib/i18n'
import { validateEnquiry, type EnquiryInput, type FieldErrors } from '../shared/validation'
import { Button, buttonClass } from './Button'
import { Chip } from './Chip'
import { Field, FormMessage, Input, Select, Textarea } from './Field'
import { WhatsAppIcon } from './Bits'

const EMPTY: EnquiryInput = { name: '', email: '', phone: '', projectType: '', budget: '', timeline: '', message: '' }

/**
 * La richiesta di lettura. La bozza viene salvata in questo browser mentre
 * scrivi; quando invii, il messaggio si apre in WhatsApp già compilato.
 */
export function EnquiryForm({ initialType }: { initialType?: string }) {
  const { BUDGETS, FORM, PROJECT_TYPES, TIMELINES, enquiryReference, whatsappEnquiry } = useContent()
  const [draft, setDraft] = useStored<EnquiryInput>(KEYS.enquiryDraft, EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState<{ href: string; ref: string } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const v = { ...EMPTY, ...draft }

  useEffect(() => {
    if (initialType && PROJECT_TYPES.includes(initialType) && !v.projectType) setDraft((d) => ({ ...EMPTY, ...d, projectType: initialType }))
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

  function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateEnquiry(v, { projectTypes: PROJECT_TYPES, budgets: BUDGETS, timelines: TIMELINES, errors: FORM.errors })
    setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(errs)
      return
    }
    const ref = enquiryReference()
    const href = whatsappEnquiry({ ...v, name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), message: v.message.trim() }, ref)
    window.open(href, '_blank', 'noopener,noreferrer')
    setDraft(EMPTY)
    setSent({ href, ref })
  }

  const hasDraft = Object.values(v).some(Boolean)

  if (sent) {
    return (
      <div className="space-y-6">
        <FormMessage tone="success">
          <p>{FORM.sentText}</p>
          <p className="mt-2 text-ink">
            {FORM.sentRef} <span className="font-semibold tabular-nums">{sent.ref}</span>
          </p>
        </FormMessage>
        <div className="flex flex-wrap items-center gap-3">
          <a href={sent.href} target="_blank" rel="noreferrer" className={buttonClass('whatsapp', 'lg')}>
            <WhatsAppIcon className="size-4" aria-hidden />
            <span>{FORM.openWhatsapp}</span>
          </a>
          <Button variant="outline" onClick={() => setSent(null)}>
            {FORM.another}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-6" aria-label={FORM.aria}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={FORM.name} error={errors.name}>
          <Input name="name" autoComplete="name" value={v.name} onChange={(e) => set('name')(e.target.value)} />
        </Field>
        <Field label={FORM.email} error={errors.email}>
          <Input name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email')(e.target.value)} />
        </Field>
        <Field label={FORM.phone} optional error={errors.phone}>
          <Input name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set('phone')(e.target.value)} />
        </Field>
        <Field label={FORM.readingType} error={errors.projectType}>
          <Select name="projectType" value={v.projectType} onChange={(e) => set('projectType')(e.target.value)}>
            <option value="">{FORM.choose}</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
      </div>
      <fieldset aria-describedby={errors.budget ? 'budget-error' : undefined}>
        <legend className="mb-2 text-sm font-medium">{FORM.mode}</legend>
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
      <Field label={FORM.when} error={errors.timeline}>
        <Select name="timeline" value={v.timeline} onChange={(e) => set('timeline')(e.target.value)}>
          <option value="">{FORM.choose}</option>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
      </Field>
      <Field label={FORM.message} hint={FORM.messageHint} error={errors.message}>
        <Textarea name="message" value={v.message} onChange={(e) => set('message')(e.target.value)} />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="whatsapp" size="lg" icon={<WhatsAppIcon className="size-4" aria-hidden />}>
          {FORM.submit}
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
            {FORM.clear}
          </Button>
        )}
        <p className="text-xs text-muted">{hasDraft ? FORM.draftSaved : FORM.opensWhatsapp}</p>
      </div>
    </form>
  )
}
