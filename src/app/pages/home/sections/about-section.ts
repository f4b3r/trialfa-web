import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../../content/it';
import { LogoMark } from '../../../shared/logo-mark';

@Component({
  selector: 'app-about-section',
  imports: [LogoMark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="chi-siamo" class="section section--alt" aria-labelledby="about-title">
      <div class="container layout">
        <div class="mark">
          <app-logo-mark [size]="120" />
        </div>
        <div class="text">
          <h2 id="about-title" class="section-title">{{ about.title }}</h2>
          @for (paragraph of about.paragraphs; track $index) {
            <p>{{ paragraph }}</p>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .layout {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 48px;
    }
    .mark {
      flex: 0 0 220px;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      background: var(--white);
    }
    .text {
      flex: 1 1 420px;
      min-width: 0;
    }
    .text p {
      margin-top: 16px;
    }
  `,
})
export class AboutSection {
  protected readonly about = IT.about;
}
