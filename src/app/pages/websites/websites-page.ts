import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../content/it';
import { setPageDescription } from '../../shared/page-meta';
import { PriceTable } from '../../shared/price-table';
import { TaggedCard } from '../../shared/tagged-card';
import { WorksList } from '../../shared/works-list';
import { FaqSection } from '../home/sections/faq-section';

@Component({
  selector: 'app-websites-page',
  imports: [RouterLink, TaggedCard, FaqSection, PriceTable, WorksList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container page-hero" aria-labelledby="sites-title">
      <p class="eyebrow">{{ page.eyebrow }}</p>
      <h1 id="sites-title" class="page-title">{{ page.title }}</h1>
      <p class="lead">{{ page.lead }}</p>
      <div class="actions">
        <a routerLink="/" fragment="contatti" class="btn btn--primary">{{ page.cta }}</a>
        <a routerLink="/siti-web" fragment="prezzi-siti" class="btn btn--outline">Vedi i prezzi</a>
      </div>
      <dl class="facts">
        @for (fact of page.facts; track fact.label) {
          <div>
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        }
      </dl>
    </section>

    <section class="section section--alt" aria-labelledby="kinds-title">
      <div class="container">
        <h2 id="kinds-title" class="section-title">{{ page.kindsTitle }}</h2>
        <div class="cards cards--four">
          @for (kind of page.kinds; track kind.title) {
            <article>
              <h3>{{ kind.title }}</h3>
              <p class="muted">{{ kind.text }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="container section" aria-labelledby="works-title">
      <h2 id="works-title" class="section-title">{{ works.title }}</h2>
      <p class="muted works-intro">{{ works.intro }}</p>
      <app-works-list [works]="works.items" />
    </section>

    <section class="section section--alt" aria-labelledby="included-title">
      <div class="container">
      <h2 id="included-title" class="section-title">{{ page.includedTitle }}</h2>
      <ul class="checklist columns">
        @for (item of page.included; track item) {
          <li>{{ item }}</li>
        }
      </ul>
      <p class="note muted">{{ page.includedNote }}</p>
      </div>
    </section>

    <section class="section" aria-labelledby="restyling-title">
      <div class="container split">
        <div class="split-text">
          <h2 id="restyling-title" class="section-title">{{ page.restyling.title }}</h2>
          @for (paragraph of page.restyling.paragraphs; track $index) {
            <p>{{ paragraph }}</p>
          }
          <a routerLink="/" fragment="contatti" class="cta">{{ page.restyling.cta }}</a>
        </div>
        <app-tagged-card
          class="split-side"
          [title]="page.restyling.card.title"
          [items]="page.restyling.card.items"
          tone="warn"
        />
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="sites-process-title">
      <div class="container">
      <h2 id="sites-process-title" class="section-title">{{ page.processTitle }}</h2>
      <ol class="steps">
        @for (step of page.process; track step.title; let i = $index) {
          <li>
            <p class="card-number" aria-hidden="true">{{ i + 1 }}</p>
            <h3>{{ step.title }}</h3>
            <p class="muted">{{ step.text }}</p>
          </li>
        }
      </ol>
      </div>
    </section>

    <app-faq-section [faq]="page.faq" [alt]="false" />

    <section id="prezzi-siti" class="section section--alt" aria-labelledby="sites-prices-title">
      <div class="container">
      <h2 id="sites-prices-title" class="section-title">{{ page.pricesTitle }}</h2>
      <app-price-table caption="Prezzi dei siti web, IVA esclusa" [rows]="page.prices" />
      <p class="price-note">{{ page.pricesNote }}</p>
      </div>
    </section>

    <section class="band" aria-labelledby="sites-closing-title">
      <div class="container">
        <h2 id="sites-closing-title" class="section-title">{{ page.closingTitle }}</h2>
        <p>{{ page.closingText }}</p>
        <a routerLink="/" fragment="contatti" class="btn">{{ page.cta }}</a>
      </div>
    </section>
  `,
  styles: `
    .works-intro {
      margin-top: 12px;
    }
    .facts {
      display: flex;
      flex-wrap: wrap;
      margin: 56px 0 0;
      border: 1px solid var(--line);
      border-radius: var(--radius);
    }
    .facts div {
      flex: 1 1 200px;
      padding: 20px 24px;
      border-left: 1px solid var(--line);
      margin-left: -1px;
    }
    dt {
      color: var(--muted);
      font-size: 0.8125rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    dd {
      margin: 6px 0 0;
      font-family: var(--font-display);
      font-size: 1.375rem;
      font-weight: 700;
    }
    .columns {
      columns: 2 320px;
      column-gap: 48px;
    }
    .columns li {
      break-inside: avoid;
      margin-bottom: 12px;
    }
    .columns li + li {
      margin-top: 0;
    }
    .note {
      max-width: 70ch;
      margin-top: 24px;
    }
    .cta {
      display: inline-block;
      margin-top: 28px;
      font-weight: 600;
    }
    .steps {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
      margin: 40px 0 0;
      padding: 0;
      list-style: none;
    }
    .steps li {
      flex: 1 1 180px;
      min-width: 0;
    }
    .steps h3 {
      margin-top: 4px;
      font-size: 1.25rem;
    }
    .steps .muted {
      margin-top: 8px;
    }
  `,
})
export class WebsitesPage {
  protected readonly page = IT.websites;
  protected readonly works = IT.works;

  constructor() {
    setPageDescription(
      'Siti aziendali, landing page e restyling veloci, accessibili e pronti per Google e per le ricerche con l’AI. Online in 2–4 settimane, dominio e codice vostri.',
    );
  }
}
