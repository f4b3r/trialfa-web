import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';
import { Seo } from './shared/seo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" [attr.href]="skipHref()">Vai al contenuto</a>
    <app-site-header />
    <main id="contenuto" tabindex="-1">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
  styles: `
    .skip-link {
      position: absolute;
      left: 16px;
      top: -100px;
      z-index: 10;
      padding: 12px 16px;
      background: var(--ink);
      color: var(--white);
      font-weight: 600;
      border-radius: 8px;
    }
    .skip-link:focus {
      top: 16px;
      color: var(--white);
    }
    main:focus {
      outline: none;
    }
  `,
})
export class App {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  protected readonly skipHref = computed(() => `${this.url().split('#')[0]}#contenuto`);

  constructor() {
    inject(Seo).start();
  }
}
