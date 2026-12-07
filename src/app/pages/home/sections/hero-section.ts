import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../../content/it';
import { Showcase } from '../showcase/showcase';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink, Showcase],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" aria-labelledby="hero-title">
      <div class="container">
        <div class="intro">
          <h1 id="hero-title">{{ hero.title }}</h1>
          <div class="side">
            <p class="lead">{{ hero.lead }}</p>
            <div class="actions">
              <a routerLink="/" fragment="contatti" class="btn primary">{{ hero.primaryCta }}</a>
              <a routerLink="/" fragment="prezzi" class="btn ghost">{{ hero.secondaryCta }}</a>
            </div>
          </div>
        </div>
        <app-showcase class="showcase" />
        <ul class="facts">
          @for (fact of hero.facts; track fact) {
            <li>{{ fact }}</li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .hero {
      padding-top: clamp(56px, 9vw, 104px);
      color: var(--white);
      background:
        radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.09) 1px, transparent 0) 0 0 / 22px 22px,
        linear-gradient(to bottom, var(--navy) 0, var(--navy) calc(100% - 220px), var(--white) calc(100% - 220px));
      background-blend-mode: normal;
    }
    .intro {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
      gap: 32px 56px;
      align-items: end;
    }
    h1 {
      font-size: clamp(2.75rem, 7vw, 5.25rem);
      line-height: 0.98;
      letter-spacing: -0.045em;
      font-weight: 800;
      font-variation-settings: 'wdth' 90;
    }
    .lead {
      color: #c9d6fb;
      font-size: clamp(1.0625rem, 1.6vw, 1.1875rem);
      line-height: 1.55;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 24px;
    }
    .primary {
      background: var(--white);
      color: var(--navy);
    }
    .primary:hover {
      background: var(--sky);
      color: var(--navy);
    }
    .ghost {
      border-color: rgb(255 255 255 / 0.6);
      color: var(--white);
    }
    .ghost:hover {
      border-color: var(--white);
      background: rgb(255 255 255 / 0.08);
      color: var(--white);
    }
    .hero a:focus-visible {
      outline-color: var(--marker);
    }
    .showcase {
      display: block;
      margin-top: clamp(40px, 6vw, 64px);
    }
    .facts {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 40px;
      margin: 0;
      padding: 28px 0 8px;
      list-style: none;
      color: var(--ink-2);
      font-weight: 500;
    }
    @media (max-width: 860px) {
      .intro {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class HeroSection {
  protected readonly hero = IT.hero;
}
