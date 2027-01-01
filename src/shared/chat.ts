export type ChatRole = 'user' | 'assistant'

export type ChatMessage = {
  role: ChatRole
  content: string
}

/** Limiti condivisi tra browser e server: la chat resta breve e leggera. */
export const CHAT_MAX_MESSAGES = 20
export const CHAT_MAX_CHARS = 1500

/** Controlla i messaggi ricevuti: tiene gli ultimi validi e vuole l'ultimo come domanda. */
export function sanitizeChatMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input)) return null
  const messages: ChatMessage[] = []
  for (const item of input) {
    if (!item || typeof item !== 'object') continue
    const { role, content } = item as { role?: unknown; content?: unknown }
    if (role !== 'user' && role !== 'assistant') continue
    if (typeof content !== 'string') continue
    const text = content.trim()
    if (!text || text.length > CHAT_MAX_CHARS) continue
    messages.push({ role, content: text })
  }
  const recent = messages.slice(-CHAT_MAX_MESSAGES)
  const last = recent[recent.length - 1]
  if (!last || last.role !== 'user') return null
  return recent
}
