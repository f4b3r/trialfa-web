import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-logo-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg [attr.width]="size()" [attr.height]="size() * 0.82" viewBox="0 0 34 28" focusable="false">
      <path d="M1 27 L7 15 L13 27 Z" [attr.fill]="color()" opacity="0.45" />
      <path d="M10 27 L17 9 L24 27 Z" [attr.fill]="color()" opacity="0.7" />
      <path d="M19 27 L26 2 L33 27 Z" [attr.fill]="color()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
  `,
})
export class LogoMark {
  readonly size = input(34);
  readonly color = input('#1D4ED8');
}
