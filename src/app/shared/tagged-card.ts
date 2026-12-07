import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TaggedItem } from '../content/content.model';

@Component({
  selector: 'app-tagged-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="card">
      <figcaption>{{ title() }}</figcaption>
      <ol>
        @for (item of items(); track item.text) {
          <li>
            <span>{{ item.text }}</span>
            <span class="tag" [class.warn]="tone() === 'warn'">{{ item.tag }}</span>
          </li>
        }
      </ol>
    </figure>
  `,
  styles: `
    .card {
      margin: 0;
      padding: 28px;
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      box-shadow: 0 8px 24px rgb(15 23 42 / 0.06);
    }
    figcaption {
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 600;
    }
    ol {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--line);
    }
    li:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }
    .tag {
      flex: none;
      padding: 2px 8px;
      border-radius: 4px;
      background: #dbeafe;
      color: #1e3a8a;
      font-size: 0.8125rem;
      white-space: nowrap;
    }
    .warn {
      background: var(--tag-bg);
      color: var(--tag-ink);
    }
  `,
})
export class TaggedCard {
  readonly title = input.required<string>();
  readonly items = input.required<readonly TaggedItem[]>();
  readonly tone = input<'info' | 'warn'>('info');
}
