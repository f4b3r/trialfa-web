import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../content/it';
import { setPageDescription } from '../../shared/page-meta';
import { PriceTable } from '../../shared/price-table';
import { TaggedCard } from '../../shared/tagged-card';
import { FaqSection } from '../home/sections/faq-section';

@Component({
  selector: 'app-accessibility-audit-page',
  imports: [RouterLink, TaggedCard, FaqSection, PriceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container page-hero" aria-labelledby="audit-title">
      <p class="eyebrow">{{ page.eyebrow }}</p>
      <h1 id="audit-title" class="page-title">{{ page.title }}</h1>
      <p class="lead">{{ page.lead }}</p>
      <div class="actions">
        <a routerLink="/" fragment="contatti" class="btn btn--primary">{{ page.cta }}</a>
        <a routerLink="/audit-accessibilita" fragment="prezzi-audit" class="btn btn--outline">Vedi i prezzi</a>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="why-title">
      <div class="container split">
        <div class="split-text">
          <h2 id="why-title" class="section-title">{{ page.whyTitle }}</h2>
          @for (paragraph of page.whyParagraphs; track $index) {
            <p>{{ paragraph }}</p>
          }
        </div>
        <app-tagged-card class="split-side" [title]="page.sample.title" [items]="page.sample.items" tone="warn" />
      </div>
    </section>

    <section class="container section" aria-labelledby="included-title">
      <h2 id="included-title" class="section-title">{{ page.includedTitle }}</h2>
      <div class="cards">
        @for (item of page.included; track item.title; let i = $index) {
          <article>
            <p class="card-number" aria-hidden="true">{{ i + 1 }}</p>
            <h3>{{ item.title }}</h3>
            <p class="muted">{{ item.text }}</p>
          </article>
        }
      </div>
    </section>

    <app-faq-section [faq]="page.faq" />

    <section id="prezzi-audit" class="container section" aria-labelledby="audit-prices-title">
      <h2 id="audit-prices-title" class="section-title">{{ page.pricesTitle }}</h2>
      <app-price-table caption="Prezzi dei servizi di accessibilità, IVA esclusa" [rows]="page.prices" />
      <p class="price-note">{{ page.pricesNote }}</p>
    </section>

    <section class="band" aria-labelledby="closing-title">
      <div class="container">
        <h2 id="closing-title" class="section-title">{{ page.closingTitle }}</h2>
        <p>{{ page.closingText }}</p>
        <a routerLink="/" fragment="contatti" class="btn">{{ page.cta }}</a>
      </div>
    </section>
  `,
})
export class AccessibilityAuditPage {
  protected readonly page = IT.accessibility;

  constructor() {
    setPageDescription(
      'Audit di accessibilità WCAG 2.1 AA per siti ed e-commerce, correzioni nel codice e monitoraggio. Primo controllo gratuito con 5 problemi reali del vostro sito.',
    );
  }
}
