import { inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

export function setPageDescription(description: string): void {
  const meta = inject(Meta);
  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ property: 'og:description', content: description });
}
