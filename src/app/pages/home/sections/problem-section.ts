import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../../content/it';
import { TaggedCard } from '../../../shared/tagged-card';

@Component({
  selector: 'app-problem-section',
  imports: [RouterLink, TaggedCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" aria-labelledby="problem-title">
      <div class="container layout">
        <div class="text">
          <h2 id="problem-title" class="section-title">{{ problem.title }}</h2>
          @for (paragraph of problem.paragraphs; track $index) {
            <p>{{ paragraph }}</p>
          }
          <a routerLink="/" fragment="contatti" class="cta">{{ problem.cta }}</a>
        </div>
        <app-tagged-card class="card" [title]="problem.cardTitle" [items]="problem.items" />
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
    .text {
      flex: 1 1 420px;
      min-width: 0;
    }
    .text p {
      margin-top: 20px;
    }
    .cta {
      display: inline-block;
      margin-top: 28px;
      font-weight: 600;
    }
    .card {
      flex: 1 1 380px;
      min-width: 0;
    }
  `,
})
export class ProblemSection {
  protected readonly problem = IT.problem;
}
