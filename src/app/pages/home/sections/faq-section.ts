import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject, input } from '@angular/core';
import { FaqBlock } from '../../../content/content.model';
import { Seo } from '../../../shared/seo';

@Component({
  selector: 'app-faq-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" [class.section--alt]="alt()" aria-labelledby="faq-title">
      <div class="faq">
      <h2 id="faq-title" class="section-title">{{ faq().title }}</h2>
      <div class="list">
        @for (item of faq().items; track item.question) {
          <details>
            <summary>{{ item.question }}</summary>
            <p class="muted">{{ item.answer }}</p>
          </details>
        }
      </div>
      </div>
    </section>
  `,
  styles: `
    .faq {
      max-width: 800px;
      margin-inline: auto;
      padding-inline: 24px;
    }
    .list {
      margin-top: 32px;
      border-top: 1px solid var(--line);
    }
    details {
      border-bottom: 1px solid var(--line);
    }
    summary {
      padding-block: 20px;
      font-weight: 600;
      font-size: 1.1875rem;
      cursor: pointer;
    }
    summary:hover {
      color: var(--accent);
    }
    .muted {
      padding-bottom: 20px;
    }
  `,
})
export class FaqSection {
  readonly faq = input.required<FaqBlock>();
  readonly alt = input(true);

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      seo.setJsonLd('ld-faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: this.faq().items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      });
    });
    inject(DestroyRef).onDestroy(() => seo.removeJsonLd('ld-faq'));
  }
}
