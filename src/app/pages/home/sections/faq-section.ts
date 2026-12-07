import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FaqBlock } from '../../../content/content.model';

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
}
