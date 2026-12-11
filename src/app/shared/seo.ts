import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const ORIGIN = 'https://www.trialfa.eu';

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

  start(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => this.update(event.urlAfterRedirects));
  }

  setJsonLd(id: string, data: Record<string, unknown>): void {
    const head = this.document.head;
    let script = head.querySelector<HTMLScriptElement>(`script#${id}`);
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  removeJsonLd(id: string): void {
    this.document.head.querySelector(`script#${id}`)?.remove();
  }

  private update(url: string): void {
    const path = url.split(/[?#]/)[0] ?? '/';
    const canonical = `${ORIGIN}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = canonical;
    this.meta.updateTag({ property: 'og:url', content: canonical });
    const title = this.deepestTitle(this.router.routerState.snapshot.root);
    if (title) {
      this.meta.updateTag({ property: 'og:title', content: title });
    }
  }

  private deepestTitle(route: ActivatedRouteSnapshot): string | undefined {
    let current = route;
    let title = typeof current.title === 'string' ? current.title : undefined;
    while (current.firstChild) {
      current = current.firstChild;
      if (typeof current.title === 'string') {
        title = current.title;
      }
    }
    return title;
  }
}
