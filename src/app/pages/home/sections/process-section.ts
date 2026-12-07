import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../../content/it';

@Component({
  selector: 'app-process-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" aria-labelledby="process-title">
      <div class="container">
        <h2 id="process-title" class="section-title">{{ process.title }}</h2>
        <ol>
          @for (step of process.steps; track step.title; let i = $index) {
            <li>
              <p class="number" aria-hidden="true">{{ i + 1 }}</p>
              <h3>{{ step.title }}</h3>
              <p class="muted">{{ step.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    ol {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
      margin: 40px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: 1 1 220px;
      min-width: 0;
    }
    .number {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 700;
      line-height: 1.2;
      color: var(--accent);
    }
    h3 {
      margin-top: 4px;
      font-size: 1.25rem;
    }
    .muted {
      margin-top: 8px;
    }
  `,
})
export class ProcessSection {
  protected readonly process = IT.process;
}
