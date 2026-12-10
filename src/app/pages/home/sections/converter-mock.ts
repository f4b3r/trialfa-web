import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-converter-mock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="mock">
      <div class="phone">
        <div class="card">
          <p class="card-label">Da</p>
          <p class="row"><span class="code">EUR</span><span class="value">250</span></p>
        </div>
        <p class="swap" aria-hidden="true">⇅</p>
        <div class="card to">
          <p class="card-label">A</p>
          <p class="row"><span class="code">BRL</span><span class="value">1.582,50</span></p>
          <p class="rate">1 EUR = 6,33 BRL</p>
        </div>
        <p class="status"><span class="dot" aria-hidden="true"></span>Aggiornato alle 17:07</p>
        <p class="status offline"><span class="dot" aria-hidden="true"></span>Senza rete: tassi del 22/08</p>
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
    .phone {
      max-width: 300px;
      margin: 0 auto;
      padding: 16px;
      border-radius: 24px;
      background: #0f2150;
      color: var(--white);
    }
    .card {
      padding: 14px 16px;
      border-radius: 14px;
      background: rgb(255 255 255 / 0.08);
    }
    .card.to {
      background: rgb(255 255 255 / 0.14);
    }
    .card-label {
      color: #c9d6fb;
      font-size: 0.8125rem;
    }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      margin-top: 4px;
    }
    .code {
      font-weight: 700;
    }
    .value {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .rate {
      margin-top: 4px;
      color: #c9d6fb;
      font-size: 0.8125rem;
    }
    .swap {
      margin: 6px 0;
      text-align: center;
      color: #c9d6fb;
      font-size: 1.25rem;
    }
    .status {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
      color: #c9d6fb;
      font-size: 0.8125rem;
    }
    .status + .status {
      margin-top: 6px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #4ade80;
    }
    .offline .dot {
      background: #fbbf24;
    }
    figcaption {
      margin-top: 16px;
      color: var(--muted);
      font-size: 0.8125rem;
    }
  `,
})
export class ConverterMock {}
