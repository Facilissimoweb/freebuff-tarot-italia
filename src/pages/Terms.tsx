import { LegalDocPage } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LEGAL_DOCS } from '../shared/legal'

export function Terms() {
  const doc = LEGAL_DOCS['/termini-di-servizio']
  useDocumentTitle(doc.title, doc.description)
  return <LegalDocPage doc={doc} />
}
