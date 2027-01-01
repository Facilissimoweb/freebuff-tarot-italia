import { LegalDocPage } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LEGAL_DOCS } from '../shared/legal'

export function Trasparenza() {
  const doc = LEGAL_DOCS['/trasparenza']
  useDocumentTitle(doc.title, doc.description)
  return <LegalDocPage doc={doc} />
}
