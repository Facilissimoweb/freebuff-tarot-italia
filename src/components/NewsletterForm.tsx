import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { KEYS, useStored } from '../lib/storage'
import { validateSubscribe } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input } from './Field'

/** Iscrizione alle novità nel piè di pagina. Ricorda un'iscrizione riuscita. */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useStored<string | null>(KEYS.subscribed, null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setBusy(true)
    setError(undefined)
    const res = await postJson('/api/subscribe', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? res.error)
    setSubscribed(email.trim())
    setEmail('')
  }

  if (subscribed) {
    return (
      <FormMessage tone="success" light>
        Grazie. Le novità arriveranno a {subscribed}.{' '}
        <button type="button" className="link-underline min-h-10 font-medium underline-offset-2" onClick={() => setSubscribed(null)}>
          Usa un altro indirizzo
        </button>
      </FormMessage>
    )
  }
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field label="Email per le novità" error={error} light className="flex-1">
        <Input type="email" autoComplete="email" placeholder="nome@esempio.it" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" variant="light" loading={busy} iconRight={<ArrowRight className="size-4" aria-hidden />} className="sm:mt-[26px]">
        Iscriviti
      </Button>
    </form>
  )
}
