import { LegalPage, LegalSection } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Terms() {
  useDocumentTitle('Termini di servizio', 'Termini di servizio di Tarot Italia.')

  return (
    <LegalPage title="termini e condizioni di vendita" intro="Condizioni di vendita e di servizio per i consulti, i contenuti digitali e i beni di Tarot Italia.">
      <LegalSection title="A. Consulti Tarologici e Percorsi di Armonizzazione (Servizi)">
        <p>I consulti tarologici e i percorsi di armonizzazione sono servizi di natura personalizzata e intellettuale, eseguiti su espressa richiesta della persona che si rivolge a Tarot Italia.</p>
        <p><strong className="text-ink">Consenso all’esecuzione anticipata e perdita del recesso:</strong> Ai sensi dell’art. 59, comma 1, lett. a) del Decreto Legislativo 6 settembre 2005, n. 206 (Codice del Consumo), con la richiesta di prenotazione e l’avvio della prestazione (inclusa la sessione preliminare di contatto e l’inizio dell’elaborazione simbolica/analitica), il cliente acconsente espressamente all’esecuzione immediata del servizio prima dello scadere del termine di 14 giorni, prendendo atto e accettando che perderà il diritto di recesso una volta che il servizio sarà stato interamente eseguito o che la fase di lavorazione/consulenza avrà avuto inizio.</p>
        <p>L’assistenza e il contatto preliminare alla prenotazione avvengono tramite i canali ufficiali indicati (messaggistica WhatsApp e contatto telefonico dedicato).</p>
      </LegalSection>

      <LegalSection title="B. Oggettistica e Beni Fisici">
        <p>Per i beni fisici eventualmente commercializzati, è riconosciuto il diritto di recesso standard entro 14 giorni dalla ricezione, conformemente agli artt. 52 e ss. del Codice del Consumo. Le spese di reso restano a carico del cliente.</p>
        <p>In caso di merce restituita danneggiata, usata o manipolata in modo diverso da quello necessario per stabilirne la natura, Tarot Italia si riserva il diritto di trattenere un importo fino al 100% del valore del bene.</p>
        <p>Eventuali danni da trasporto devono essere segnalati con documentazione fotografica entro 48 ore dalla ricezione della merce.</p>
      </LegalSection>

      <LegalSection title="C. Contenuti Digitali e Dispense (PDF)">
        <p>I contenuti digitali, i file e le dispense in formato PDF sono beni immateriali a fruizione immediata.</p>
        <p>Ai sensi dell’art. 59, lett. o) del Codice del Consumo, il diritto di recesso si perde in modo irreversibile con il consenso espresso del consumatore all’avvio del download o dell’accesso anticipato al contenuto digitale.</p>
      </LegalSection>

      <LegalSection title="D. Canali di Assistenza Ufficiale">
        <p>L’assistenza e il supporto agli utenti sono garantiti attraverso i canali ufficiali di Tarot Italia.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Canale WhatsApp: <a href="https://wa.me/393791038253" target="_blank" rel="noreferrer" className="link-underline text-ink">+39 379 103 82 53</a></li>
          <li>Contatto Telefonico: <a href="https://wa.me/393791038253" target="_blank" rel="noreferrer" className="link-underline text-ink">+39 379 103 82 53</a></li>
        </ul>
      </LegalSection>
    </LegalPage>
  )
}