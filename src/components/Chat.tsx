import { ArrowUp, MessageCircle, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { postJson } from '../lib/api'
import { useContent } from '../lib/i18n'
import { CHAT_MAX_CHARS, CHAT_MAX_MESSAGES, type ChatMessage } from '../shared/chat'

type Msg = ChatMessage & { id: number }

// Ritardi dei puntini di attesa: classi fisse, così Tailwind le genera.
const TYPING_DELAYS = ['', '[animation-delay:150ms]', '[animation-delay:300ms]']

/** Pulsante e pannello della chat conversazionale. Pulsante in basso a destra. */
export function Chat() {
  const { UI } = useContent()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const nextId = useRef(1)
  const busy = useRef(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [open, messages, pending])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || busy.current) return
    busy.current = true
    const history: ChatMessage[] = [
      ...messages.slice(-(CHAT_MAX_MESSAGES - 1)).map(({ role, content }): ChatMessage => ({ role, content })),
      { role: 'user', content: text },
    ]
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', content: text }])
    setInput('')
    setError(null)
    setPending(true)
    try {
      const result = await postJson<{ reply?: string }>('/api/chat', { messages: history })
      const reply = result.ok ? result.data.reply : undefined
      if (typeof reply === 'string' && reply) {
        setMessages((m) => [...m, { id: nextId.current++, role: 'assistant', content: reply }])
      } else {
        // Mostra il messaggio vero del server (per esempio 503 o 429) per capire l'errore.
        setError(result.ok ? UI.chatError : result.error || UI.chatError)
      }
    } finally {
      busy.current = false
      setPending(false)
      inputRef.current?.focus()
    }
  }

  const bubble = (role: ChatMessage['role'], content: string, key: number | string) => (
    <p
      key={key}
      className={`max-w-[85%] rounded-[var(--radius-md)] px-3 py-2 text-sm break-words whitespace-pre-wrap ${
        role === 'user' ? 'self-end rounded-br-[4px] bg-ink text-paper' : 'self-start rounded-bl-[4px] bg-mist text-ink'
      }`}
    >
      {content}
    </p>
  )

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        className="round fixed right-5 bottom-5 z-[60] inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-ink text-paper shadow-sm transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] hover:bg-ink-2 active:scale-95"
        aria-label={open ? UI.chatClose : UI.chatOpen}
        aria-expanded={open}
        aria-controls="chat-panel"
      >
        {open ? <X className="size-5" aria-hidden /> : <MessageCircle className="size-5" aria-hidden />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="chat-panel"
            role="dialog"
            aria-label={UI.chatTitle}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.stopPropagation()
                close()
              }
            }}
            className="fixed inset-x-4 bottom-20 z-[70] flex h-[min(560px,calc(100svh-7rem))] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[var(--shadow-float)] sm:inset-x-auto sm:right-5 sm:w-[380px]"
          >
            <h2 className="border-b border-line px-4 py-3 text-sm font-medium text-ink">{UI.chatTitle}</h2>

            <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-3">
              {bubble('assistant', UI.chatIntro, 'intro')}
              {messages.length === 0 && !pending && (
                <div className="flex flex-wrap gap-2">
                  {UI.chatQuick.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void send(q)}
                      className="round rounded-full border border-line-strong bg-surface px-3 py-1.5 text-sm text-ink transition-colors duration-[var(--duration-fast)] hover:border-ink hover:bg-mist"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m) => bubble(m.role, m.content, m.id))}
              {pending && (
                <p aria-label={UI.chatThinking} className="flex items-center gap-1 self-start rounded-[var(--radius-md)] rounded-bl-[4px] bg-mist px-3 py-3">
                  {TYPING_DELAYS.map((delay) => (
                    <span key={delay} className={`size-1.5 animate-bounce rounded-full bg-muted ${delay}`} />
                  ))}
                </p>
              )}
            </div>

            {error && <p role="alert" className="px-4 pb-1 text-xs text-danger">{error}</p>}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                void send(input)
              }}
              className="flex items-end gap-2 border-t border-line p-2.5"
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={CHAT_MAX_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    void send(input)
                  }
                }}
                placeholder={UI.chatPlaceholder}
                aria-label={UI.chatPlaceholder}
                className="max-h-28 min-h-10 flex-1 resize-none rounded-[var(--radius-md)] bg-paper px-3 py-2 text-sm text-ink placeholder:text-faint"
              />
              <button
                type="submit"
                disabled={!input.trim() || pending}
                aria-label={UI.chatSend}
                className="round inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-[background-color,transform] active:scale-95 disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowUp className="size-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
