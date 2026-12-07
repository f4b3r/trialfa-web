import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../content/site.config';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="container footer">
      <p>{{ site.name }} · P. IVA {{ site.vatNumber }} · {{ site.address }}</p>
      <ul>
        <li><a routerLink="/siti-web">Siti web</a></li>
        <li><a routerLink="/audit-accessibilita">Audit di accessibilità</a></li>
        <li><a routerLink="/privacy">Privacy</a></li>
        <li><a routerLink="/accessibilita">Dichiarazione di accessibilità</a></li>
      </ul>
    </footer>
  `,
  styles: `
    .footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px 24px;
      padding-block: 32px;
      color: var(--muted);
      font-size: 0.9375rem;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 20px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--muted);
    }
    a:hover {
      color: var(--ink);
    }
  `,
})
export class SiteFooter {
  protected readonly site = SITE;
}
