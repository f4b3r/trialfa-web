import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../../content/it';

@Component({
  selector: 'app-services-section',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="servizi" class="container section" aria-labelledby="services-title">
      <h2 id="services-title" class="section-title">{{ services.title }}</h2>
      <div class="rows">
        @for (item of services.items; track item.id) {
          <article [id]="item.id" class="row">
            <h3>{{ item.title }}</h3>
            <p class="text">{{ item.text }}</p>
            <div class="extra">
              <ul>
                @for (example of item.examples; track example) {
                  <li>{{ example }}</li>
                }
              </ul>
              @if (item.link; as link) {
                <a class="more" [routerLink]="link.path">{{ link.label }}</a>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .rows {
      margin-top: 40px;
      border-top: 2px solid var(--ink);
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 1fr);
      gap: 16px 40px;
      padding-block: 32px;
      border-bottom: 1px solid var(--line);
      scroll-margin-top: 24px;
    }
    h3 {
      font-size: clamp(1.5rem, 2.6vw, 2rem);
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
    .text {
      color: var(--ink-2);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
      color: var(--muted);
    }
    li {
      padding-left: 18px;
      position: relative;
    }
    li + li {
      margin-top: 6px;
    }
    li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.62em;
      width: 8px;
      height: 2px;
      background: var(--accent);
    }
    .more {
      display: inline-block;
      margin-top: 14px;
      font-weight: 600;
    }
    @media (max-width: 860px) {
      .row {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ServicesSection {
  protected readonly services = IT.services;
}
