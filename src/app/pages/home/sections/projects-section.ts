import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../../content/it';
import { WorksList } from '../../../shared/works-list';
import { ConverterMock } from './converter-mock';
import { ExpensesMock } from './expenses-mock';
import { OrdersMock } from './orders-mock';
import { PortfolioMock } from './portfolio-mock';

@Component({
  selector: 'app-projects-section',
  imports: [PortfolioMock, OrdersMock, ExpensesMock, ConverterMock, WorksList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="progetti" class="section" aria-labelledby="projects-title">
      <div class="container">
        <h2 id="projects-title" class="section-title">{{ projects.title }}</h2>
        <p class="intro muted">{{ projects.intro }}</p>
        @for (project of projects.items; track project.title; let odd = $odd) {
          <article class="project" [class.reverse]="odd">
            <div class="text">
              <h3>{{ project.title }}</h3>
              <p>{{ project.text }}</p>
              <ul>
                @for (highlight of project.highlights; track highlight) {
                  <li>{{ highlight }}</li>
                }
              </ul>
            </div>
            <div class="visual">
              @switch (project.kind) {
                @case ('portfolio') {
                  <app-portfolio-mock />
                }
                @case ('orders') {
                  <app-orders-mock />
                }
                @case ('expenses') {
                  <app-expenses-mock />
                }
                @case ('converter') {
                  <app-converter-mock />
                }
              }
            </div>
          </article>
        }
        <div class="works">
          <h3 class="works-title">{{ works.title }}</h3>
          <p class="muted">{{ works.intro }}</p>
          <app-works-list [works]="works.items" [level]="4" />
        </div>
      </div>
    </section>
  `,
  styles: `
    .works {
      margin-top: 72px;
      padding-top: 40px;
      border-top: 1px solid var(--line);
    }
    .works-title {
      font-size: clamp(1.75rem, 3vw, 2.25rem);
      letter-spacing: -0.03em;
    }
    .works .muted {
      margin-top: 8px;
    }
    .intro {
      max-width: 64ch;
      margin-top: 16px;
    }
    .project {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 40px 56px;
      margin-top: 56px;
    }
    .reverse {
      flex-direction: row-reverse;
    }
    .text {
      flex: 1 1 420px;
      min-width: 0;
    }
    .visual {
      flex: 1 1 360px;
      min-width: 0;
    }
    h3 {
      font-size: clamp(1.5rem, 3vw, 1.875rem);
      line-height: 1.2;
    }
    .text > p {
      margin-top: 16px;
    }
    ul {
      margin: 20px 0 0;
      padding-left: 1.25rem;
      color: var(--ink-2);
    }
    li + li {
      margin-top: 8px;
    }
    li::marker {
      color: var(--accent);
    }
  `,
})
export class ProjectsSection {
  protected readonly projects = IT.projects;
  protected readonly works = IT.works;
}
