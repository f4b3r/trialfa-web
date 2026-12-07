import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Work } from '../content/content.model';

@Component({
  selector: 'app-works-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="works">
      @for (work of works(); track work.url) {
        <li>
          <div class="frame" aria-hidden="true">
            <div class="bar"><span></span><span></span><span></span><p>{{ work.host }}</p></div>
            <div class="cover">
              <p class="cover-name">{{ work.name }}</p>
              <p class="cover-sub">{{ work.sector }}</p>
            </div>
          </div>
          <div class="info">
            <p class="sector">{{ work.sector }}</p>
            @if (level() === 4) {
              <h4 class="name">{{ work.name }}</h4>
            } @else {
              <h3 class="name">{{ work.name }}</h3>
            }
            <p class="text">{{ work.text }}</p>
            <a [href]="work.url" rel="noopener">Visitate {{ work.host }}</a>
          </div>
        </li>
      }
    </ul>
  `,
  styles: `
    .works {
      display: grid;
      gap: 32px;
      margin: 32px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 24px 48px;
      align-items: center;
    }
    .frame {
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--white);
      box-shadow: 0 24px 48px -24px rgb(15 33 80 / 0.35);
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 8px 12px;
      background: var(--surface);
    }
    .bar span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #cbd5e1;
    }
    .bar p {
      margin-left: 10px;
      color: var(--muted);
      font-size: 0.75rem;
    }
    .cover {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      min-height: 220px;
      padding: 28px;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.08), transparent 60%),
        #121212;
      color: #f5f5f5;
    }
    .cover-name {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(1.75rem, 3.5vw, 2.5rem);
      letter-spacing: 0.02em;
      line-height: 1.1;
    }
    .cover-sub {
      margin-top: 6px;
      color: #bdbdbd;
      font-size: 0.875rem;
    }
    .sector {
      color: var(--accent);
      font-weight: 600;
    }
    .name {
      margin: 4px 0 0;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: clamp(1.5rem, 2.6vw, 2rem);
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
    .text {
      margin-top: 12px;
      color: var(--ink-2);
    }
    a {
      display: inline-block;
      margin-top: 16px;
      font-weight: 600;
    }
    @media (max-width: 760px) {
      li {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class WorksList {
  readonly works = input.required<readonly Work[]>();
  readonly level = input<3 | 4>(3);
}
