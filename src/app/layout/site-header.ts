import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../content/it';
import { SITE } from '../content/site.config';
import { LogoMark } from '../shared/logo-mark';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, LogoMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="bar">
      <div class="container inner">
        <a routerLink="/" class="brand">
          <app-logo-mark color="#FFFFFF" />
          <span>{{ site.name }}</span>
        </a>
        <nav aria-label="Principale">
          <ul>
            @for (link of content.nav; track link.fragment) {
              <li>
                <a routerLink="/" [fragment]="link.fragment" class="nav-link">{{ link.label }}</a>
              </li>
            }
            <li>
              <a routerLink="/" fragment="contatti" class="btn btn--small cta">{{ content.navCta }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .bar {
      background: var(--navy);
      color: var(--white);
      border-bottom: 1px solid rgb(255 255 255 / 0.12);
    }
    a:focus-visible {
      outline-color: var(--marker);
    }
    .inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 24px;
      padding-block: 14px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      color: var(--white);
      text-decoration: none;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1.5rem;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 20px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .nav-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: #dbe4ff;
      font-weight: 500;
      text-decoration: none;
    }
    .nav-link:hover {
      color: var(--white);
      text-decoration: underline;
    }
    .cta {
      background: var(--white);
      color: var(--navy);
    }
    .cta:hover {
      background: var(--sky);
      color: var(--navy);
    }
  `,
})
export class SiteHeader {
  protected readonly content = IT;
  protected readonly site = SITE;
}
