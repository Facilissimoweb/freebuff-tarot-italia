import { LegalDocPage } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LEGAL_DOCS } from '../shared/legal'

export function Disclaimer() {
  const doc = LEGAL_DOCS['/disclaimer']
  useDocumentTitle(doc.title, doc.description)
  return <LegalDocPage doc={doc} />
}
