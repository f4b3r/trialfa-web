import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-orders-mock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="mock">
      <p class="label">Messaggio ricevuto</p>
      <p class="bubble">ciao! 2 marghe di cui una senza mozz, 1 diavola e una birra. passo alle 20.30 – Luca</p>
      <p class="arrow" aria-hidden="true">↓</p>
      <div class="ticket">
        <p class="ticket-head"><span>Ritiro 20:30</span><span>Luca</span></p>
        <ul>
          <li><span>1 × Margherita</span><span>6,50 €</span></li>
          <li><span>1 × Margherita, senza mozzarella</span><span>6,50 €</span></li>
          <li><span>1 × Diavola</span><span>8,00 €</span></li>
          <li><span>1 × Birra 33 cl</span><span>4,00 €</span></li>
        </ul>
        <p class="total"><span>Totale</span><span>25,00 €</span></p>
      </div>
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
    .label {
      color: var(--muted);
      font-size: 0.8125rem;
    }
    .bubble {
      max-width: 34ch;
      margin-top: 8px;
      padding: 12px 14px;
      border-radius: 4px 14px 14px 14px;
      background: #dcfce7;
      color: #14532d;
    }
    .arrow {
      margin: 8px 0;
      color: var(--accent);
      font-size: 1.25rem;
      font-weight: 700;
    }
    .ticket {
      padding: 16px;
      border: 1px dashed #94a3b8;
      border-radius: 8px;
    }
    .ticket-head,
    li,
    .total {
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }
    .ticket-head {
      font-family: var(--font-display);
      font-weight: 700;
    }
    ul {
      margin: 12px 0 0;
      padding: 0;
      list-style: none;
      color: var(--ink-2);
    }
    li + li {
      margin-top: 6px;
    }
    .total {
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--line);
      font-weight: 600;
    }
  `,
})
export class OrdersMock {}
