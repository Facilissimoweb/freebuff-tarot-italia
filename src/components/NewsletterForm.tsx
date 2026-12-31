import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { useContent } from '../lib/i18n'
import { KEYS, useStored } from '../lib/storage'
import { validateSubscribe } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input } from './Field'

/** Iscrizione alle novità nel piè di pagina. Ricorda un'iscrizione riuscita. */
export function NewsletterForm() {
  const { FORM } = useContent()
  const [subscribed, setSubscribed] = useStored<string | null>(KEYS.subscribed, null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validateSubscribe({ email }, FORM.errors.email)
    if (errors.email) return setError(errors.email)
    setBusy(true)
    setError(undefined)
    const res = await postJson('/api/subscribe', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? FORM.networkError)
    setSubscribed(email.trim())
    setEmail('')
  }

  if (subscribed) {
    return (
      <FormMessage tone="success" light>
        {FORM.newsletterThanks(subscribed)}{' '}
        <button type="button" className="link-underline min-h-10 font-medium underline-offset-2" onClick={() => setSubscribed(null)}>
          {FORM.newsletterOther}
        </button>
      </FormMessage>
    )
  }
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field label={FORM.newsletterLabel} error={error} light className="flex-1">
        <Input type="email" autoComplete="email" placeholder={FORM.newsletterPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" variant="light" loading={busy} iconRight={<ArrowRight className="size-4" aria-hidden />} className="sm:mt-[26px]">
        {FORM.newsletterSubmit}
      </Button>
    </form>
  )
}
