import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../content/site.config';
import { setPageDescription } from '../../shared/page-meta';

@Component({
  selector: 'app-accessibility-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="container section prose" aria-labelledby="a11y-title">
      <h1 id="a11y-title">Dichiarazione di accessibilità</h1>

      <p>Vogliamo che questo sito sia usabile da tutti, anche da chi naviga con la tastiera, con uno screen reader o con l'ingrandimento dello schermo.</p>

      <h2>Standard di riferimento</h2>
      <p>Le Web Content Accessibility Guidelines (WCAG) 2.1, livello AA, richiamate dalla norma europea EN 301 549.</p>

      <h2>Stato di conformità</h2>
      <p>Il sito supera i controlli automatici WCAG 2.1 AA su tutte le pagine ed è utilizzabile con la sola tastiera. La verifica completa con screen reader è in corso. Ultimo controllo: {{ site.accessibilityReviewDate }}.</p>

      <h2>Come lo verifichiamo</h2>
      <ul>
        <li>Controlli automatici a ogni pubblicazione.</li>
        <li>Prova manuale di ogni pagina con la sola tastiera e con uno screen reader.</li>
        <li>Verifica dei contrasti e della lettura con il testo ingrandito al 200%.</li>
      </ul>

      <h2>Segnalateci un problema</h2>
      <p>Se trovate una parte del sito che non riuscite a usare, scriveteci a {{ site.email }}: rispondiamo entro 5 giorni lavorativi.</p>
      <p>Se la risposta non è soddisfacente, potete rivolgervi all'Agenzia per l'Italia Digitale (AgID).</p>
    </article>
  `,
})
export class AccessibilityPage {
  protected readonly site = SITE;

  constructor() {
    setPageDescription('Lo stato di accessibilità del sito di Trialfa e come segnalarci un problema.');
  }
}
