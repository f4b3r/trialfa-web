import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../content/site.config';
import { setPageDescription } from '../../shared/page-meta';

@Component({
  selector: 'app-privacy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="container section prose" aria-labelledby="privacy-title">
      <h1 id="privacy-title">Informativa sulla privacy</h1>
      <p class="muted">[Bozza da far verificare al consulente privacy prima della pubblicazione]</p>

      <h2>Titolare del trattamento</h2>
      <p>{{ site.legalName }}, P. IVA {{ site.vatNumber }}, {{ site.address }}. Per qualsiasi richiesta: {{ site.email }}.</p>

      <h2>Quali dati trattiamo</h2>
      <ul>
        <li>Dati di navigazione: indirizzo IP, data e ora, pagina richiesta, registrati dal servizio di hosting per il funzionamento e la sicurezza del sito.</li>
        <li>Dati che ci inviate voi: nome, azienda, email, telefono e quanto ci scrivete con il modulo di contatto, via email o quando prenotate una call.</li>
      </ul>

      <h2>Perché e su quale base</h2>
      <ul>
        <li>Rispondere alle vostre richieste e preparare una proposta: misure precontrattuali richieste da voi (art. 6.1.b GDPR).</li>
        <li>Garantire la sicurezza del sito: nostro legittimo interesse (art. 6.1.f GDPR).</li>
      </ul>

      <h2>Cookie e strumenti di terze parti</h2>
      <p>Il sito non usa cookie di profilazione né strumenti di statistica. I caratteri tipografici sono ospitati sul nostro server, quindi la navigazione non invia dati a servizi di terzi.</p>

      <h2>A chi li comunichiamo</h2>
      <p>Ai fornitori che ci servono per lavorare, nominati responsabili del trattamento: [hosting del sito], [servizio di posta], [servizio di prenotazione delle call]. Non vendiamo né cediamo i dati ad altri.</p>

      <h2>Per quanto tempo</h2>
      <p>I dati di navigazione per [30 giorni]. I dati delle richieste per [24 mesi] dall'ultimo contatto, salvo obblighi di legge se diventate clienti.</p>

      <h2>I vostri diritti</h2>
      <p>Potete chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opporvi al trattamento (artt. 15–22 GDPR) scrivendo a {{ site.email }}. Potete anche presentare reclamo al Garante per la protezione dei dati personali.</p>
    </article>
  `,
})
export class PrivacyPage {
  protected readonly site = SITE;

  constructor() {
    setPageDescription('Come Trialfa tratta i dati personali di chi visita il sito o ci contatta.');
  }
}
