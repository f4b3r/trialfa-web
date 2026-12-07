import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Slice {
  readonly label: string;
  readonly share: number;
  readonly color: string;
}

@Component({
  selector: 'app-portfolio-mock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="mock">
      <div class="file">
        <span class="badge" aria-hidden="true">XLS</span>
        <span>estratto-conto.xls importato · 14 titoli</span>
      </div>
      <dl class="kpis">
        <div>
          <dt>Valore</dt>
          <dd>48.320 €</dd>
        </div>
        <div>
          <dt>Guadagno</dt>
          <dd class="gain">+3.914 € (+8,8%)</dd>
        </div>
      </dl>
      <p class="label">Ripartizione</p>
      <div class="bar" aria-hidden="true">
        @for (slice of slices; track slice.label) {
          <span [style.width.%]="slice.share" [style.background]="slice.color"></span>
        }
      </div>
      <ul class="legend">
        @for (slice of slices; track slice.label) {
          <li><span class="dot" [style.background]="slice.color" aria-hidden="true"></span>{{ slice.label }} {{ slice.share }}%</li>
        }
      </ul>
      <div class="ai">
        <p class="ai-title">Analisi AI</p>
        <p>Il 31% del portafoglio è su un solo titolo: valutate se ridurre la concentrazione.</p>
      </div>
      <figcaption>Dati di esempio.</figcaption>
    </figure>
  `,
  styles: `
    .mock {
      margin: 0;
      padding: 24px;
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      box-shadow: 0 8px 24px rgb(15 23 42 / 0.06);
      font-size: 0.9375rem;
    }
    .file {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--muted);
    }
    .badge {
      padding: 2px 6px;
      border-radius: 4px;
      background: #dcfce7;
      color: #14532d;
      font-size: 0.75rem;
      font-weight: 700;
    }
    .kpis {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 32px;
      margin: 20px 0 0;
    }
    dt,
    .label {
      color: var(--muted);
      font-size: 0.8125rem;
    }
    dd {
      margin: 2px 0 0;
      font-family: var(--font-display);
      font-size: 1.375rem;
      font-weight: 700;
    }
    .gain {
      color: #15803d;
    }
    .label {
      margin-top: 20px;
    }
    .bar {
      display: flex;
      height: 12px;
      margin-top: 8px;
      overflow: hidden;
      border-radius: 6px;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 16px;
      margin: 10px 0 0;
      padding: 0;
      list-style: none;
      color: var(--ink-2);
      font-size: 0.875rem;
    }
    .dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      margin-right: 6px;
      border-radius: 50%;
    }
    .ai {
      margin-top: 20px;
      padding: 14px 16px;
      border-radius: 8px;
      background: #eff6ff;
      color: var(--ink);
    }
    .ai-title {
      color: var(--accent);
      font-weight: 600;
      font-size: 0.8125rem;
    }
    figcaption {
      margin-top: 16px;
      color: var(--muted);
      font-size: 0.8125rem;
    }
  `,
})
export class PortfolioMock {
  protected readonly slices: readonly Slice[] = [
    { label: 'Azioni', share: 58, color: '#1D4ED8' },
    { label: 'ETF', share: 27, color: '#60A5FA' },
    { label: 'Obbligazioni', share: 15, color: '#94A3B8' },
  ];
}
