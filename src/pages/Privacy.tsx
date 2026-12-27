import { LegalPage, LegalSection } from '../components/Legal'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Privacy() {
  useDocumentTitle('Informativa sulla privacy', 'Informativa sulla privacy e sui cookie di tarotitalia.com, in conformità al GDPR.')

  return (
    <LegalPage title="informativa sulla privacy" intro="Come tratto i dati personali raccolti su tarotitalia.com, in conformità al GDPR.">
      <p className="text-muted">Il sito web <a href="https://www.tarotitalia.com/" className="link-underline text-ink">www.tarotitalia.com</a> è gestito da Maria Teresa Rogani — Tarot Italia (P.IVA 02136780430), titolare del trattamento dei tuoi dati personali.</p>
      <p className="mt-4 text-muted">Ho adottato questa Informativa sulla privacy per chiarire come elaboro le informazioni raccolte su tarotitalia.com e i motivi per cui posso dover raccogliere determinati dati personali. Ti invito a leggerla prima di utilizzare il sito.</p>
      <p className="mt-4 text-muted">Mi prendo cura dei tuoi dati personali e mi impegno a garantirne la riservatezza e la sicurezza. L’informativa è visibile e liberamente accessibile sia dal footer del sito sia in fase di autenticazione.</p>

      <LegalSection title="1. Informazioni personali che raccolgo">
        <p>Quando visiti tarotitalia.com, raccolgo automaticamente determinate informazioni sul tuo dispositivo, tra cui informazioni sul browser web, indirizzo IP, fuso orario e alcuni dei cookie installati sul dispositivo. Inoltre, mentre navighi sul Sito, raccolgo informazioni sulle pagine o prodotti che visualizzi, su quali siti o termini di ricerca ti hanno indirizzato al Sito e su come interagisci con esso. Mi riferisco a queste informazioni raccolte automaticamente come "Informazioni sul dispositivo". Inoltre, posso raccogliere i dati personali che mi fornisci (inclusi, ma non limitati a, nome, cognome, indirizzo, informazioni di pagamento, ecc.) durante la registrazione, per adempiere all'accordo.</p>
        <p>Per i contenuti digitali acquistati registro data e ora dell’accesso o del download, il titolo, l’indirizzo IP e il user-agent. Servono unicamente a tutela in caso di contestazione del pagamento o di frode: non li uso per profilazione commerciale.</p>
      </LegalSection>

      <LegalSection title="2. Quali dati raccolgo tramite Google OAuth e Scopi (Scopes) utilizzati">
        <p>Quando accedi tramite il servizio di autenticazione Google OAuth, l’applicazione richiede esclusivamente l’accesso ai dati non sensibili del tuo profilo. Gli scopes richiesti sono letteralmente i seguenti:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-ink">openid</strong>: per autenticare in modo sicuro la tua identità.</li>
          <li><strong className="text-ink">https://www.googleapis.com/auth/userinfo.profile</strong> (equivalente a .../auth/userinfo.profile): per ottenere il tuo nome, cognome e immagine del profilo (se disponibile).</li>
          <li><strong className="text-ink">https://www.googleapis.com/auth/userinfo.email</strong> (equivalente a .../auth/userinfo.email): per ottenere il tuo indirizzo email principale.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Come utilizzo questi dati (Scopo del trattamento e Limited Use Requirements)">
        <p>Utilizzo l’indirizzo email e il nome unicamente per creare il tuo account personale sulla piattaforma Tarot Italia, autenticare i tuoi accessi successivi e inviarti notifiche di servizio strettamente correlate all’uso dell’applicazione. Non utilizzo i dati Google per pubblicità, tracciamento o profilazione commerciale.</p>
        <p>L’uso e il trasferimento da parte di Tarot Italia ad altre applicazioni delle informazioni ricevute dalle API di Google avverranno nel pieno rispetto della <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer" className="link-underline text-ink">Google API Services User Data Policy</a>, incluse le limitazioni relative ai requisiti di «Uso Limitato» (Limited Use Requirements).</p>
      </LegalSection>

      <LegalSection title="4. Condivisione e trasferimento dei dati — divieto di cessione e profilazione">
        <p>Non vendo, non scambio e non trasferisco in alcun modo a terze parti i dati personali ottenuti tramite Google OAuth. Questi dati non vengono utilizzati per finalità di tracciamento pubblicitario o profilazione commerciale.</p>
      </LegalSection>

      <LegalSection title="5. Conservazione e Procedura di Cancellazione dei dati (Data Deletion)">
        <p><strong className="text-ink">Periodo di conservazione:</strong> i dati del tuo account Google saranno conservati fino a quando manterrai attivo il tuo account sulla piattaforma.</p>
        <p><strong className="text-ink">Procedura di cancellazione via email:</strong> puoi richiedere la cancellazione immediata e definitiva del tuo account e di tutti i dati associati inviando un’email a <a href="mailto:info@tarotitalia.com" className="link-underline text-ink">info@tarotitalia.com</a> oppure <a href="mailto:mariateresarogani@gmail.com" className="link-underline text-ink">mariateresarogani@gmail.com</a>, oppure tramite la funzione dedicata nelle impostazioni dell’app.</p>
        <p><strong className="text-ink">Revoca autonoma da Account Google:</strong> puoi revocare l’accesso di Tarot Italia dalla gestione del tuo Account Google (Sezione Sicurezza &gt; App di terze parti con accesso all’account / Security → Third-party apps with account access).</p>
        <p>Per qualsiasi comunicazione o richiesta di cancellazione dati puoi contattare il Titolare agli indirizzi email: <a href="mailto:info@tarotitalia.com" className="link-underline text-ink">info@tarotitalia.com</a> oppure <a href="mailto:mariateresarogani@gmail.com" className="link-underline text-ink">mariateresarogani@gmail.com</a>.</p>
      </LegalSection>

      <LegalSection title="Cookie">
        <p>Il solo cookie tecnico utilizzato è <code className="rounded bg-mist px-1 py-0.5 font-mono text-[13px]">tarotitalia_cookie_consent</code>: registra la presa visione di questa informativa e scade dopo 24 ore. Non vengono usati cookie di profilazione o analisi.</p>
      </LegalSection>

      <LegalSection title="Perché elaboro i tuoi dati?">
        <p>La massima priorità è la sicurezza dei dati di chi mi contatta: posso elaborare solo dati utente minimi, nella misura assolutamente necessaria per mantenere il sito. Le informazioni raccolte automaticamente servono a identificare potenziali abusi e a elaborare statistiche sull'utilizzo del sito, senza aggregarle in modo da identificare un particolare utente. Puoi visitare il sito senza dirmi chi sei né rivelare informazioni che permettano di identificarti. Se desideri usare alcune funzionalità, ricevere aggiornamenti o compilare un modulo, puoi fornirmi dati personali (e-mail, nome, cognome, città, organizzazione, telefono). Puoi scegliere di non fornirli, ma in tal caso potresti non poter usare alcune funzionalità (ad esempio newsletter o contatto diretto dal sito). Per dubbi su quali dati siano obbligatori, scrivi a <a href="mailto:info@tarotitalia.com" className="link-underline text-ink">info@tarotitalia.com</a>.</p>
      </LegalSection>

      <LegalSection title="I tuoi diritti">
        <p>Se sei residente in Europa, hai i seguenti diritti relativi ai tuoi dati personali: diritto di essere informato, di accesso, di rettifica, di cancellazione, di limitare il trattamento, alla portabilità, di opposizione, nonché diritti in relazione al processo decisionale automatizzato e alla profilazione. Per esercitarli, contattami con i riferimenti sotto. Se sei residente in Europa, ti informo che elaboro le tue informazioni per adempiere a contratti eventualmente in essere (ad esempio un ordine tramite il Sito) o per perseguire i legittimi interessi professionali indicati sopra. Le tue informazioni potrebbero essere trasferite fuori Europa, inclusi Canada e Stati Uniti.</p>
      </LegalSection>

      <LegalSection title="Collegamenti ad altri siti Web">
        <p>Il sito può contenere collegamenti ad altri siti Web che non sono di mia proprietà né da me controllati. Non sono responsabile di tali siti né delle pratiche sulla privacy di terze parti. Ti invito a prestare attenzione quando lasci tarotitalia.com e a leggere le informative di ciascun sito che potrebbe raccogliere informazioni personali.</p>
      </LegalSection>

      <LegalSection title="Sicurezza delle informazioni">
        <p>Proteggo le informazioni che mi fornisci su server in un ambiente controllato e sicuro, protetto da accessi, usi o divulgazioni non autorizzati. Mantengo misure di sicurezza amministrative, tecniche e fisiche ragionevoli per proteggere i dati personali sotto il mio controllo. Nessuna trasmissione via Internet o rete wireless può tuttavia essere garantita al cento per cento.</p>
      </LegalSection>

      <LegalSection title="Divulgazione legale">
        <p>Divulgo informazioni raccolte, utilizzate o ricevute se richiesto o consentito dalla legge (ad esempio per una citazione o un procedimento analogo), e quando ritengo in buona fede che la divulgazione sia necessaria per proteggere i miei diritti, la tua sicurezza o quella di altri, indagare su frodi o rispondere a una richiesta dell'autorità.</p>
      </LegalSection>

      <LegalSection title="Informazioni di contatto">
        <p>Per saperne di più su questa Informativa o per questioni relative ai diritti individuali e alle tue informazioni personali, puoi scrivere a <a href="mailto:info@tarotitalia.com" className="link-underline text-ink">info@tarotitalia.com</a> oppure <a href="mailto:mariateresarogani@gmail.com" className="link-underline text-ink">mariateresarogani@gmail.com</a>.</p>
        <p>Per qualsiasi comunicazione o richiesta di cancellazione dati puoi contattare il Titolare agli indirizzi email: <a href="mailto:info@tarotitalia.com" className="link-underline text-ink">info@tarotitalia.com</a> oppure <a href="mailto:mariateresarogani@gmail.com" className="link-underline text-ink">mariateresarogani@gmail.com</a>.</p>
        <p className="mt-6 text-sm text-muted">Titolare: Maria Teresa Rogani · Tarot Italia · Macerata · Via Crispi 37 · P.IVA 02136780430.</p>
      </LegalSection>
    </LegalPage>
  )
}