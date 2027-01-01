import { LegalDocPage } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LEGAL_DOCS } from '../shared/legal'

export function Privacy() {
  const doc = LEGAL_DOCS['/privacy']
  useDocumentTitle(doc.title, doc.description)
  return <LegalDocPage doc={doc} />
}
