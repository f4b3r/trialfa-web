import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Expense {
  readonly date: string;
  readonly text: string;
  readonly amount: string;
  readonly shared: boolean;
}

@Component({
  selector: 'app-expenses-mock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="mock">
      <div class="files">
        <span class="file"><span class="badge">CSV</span>carta-giulia.csv</span>
        <span class="file"><span class="badge">CSV</span>carta-marco.csv</span>
      </div>
      <p class="label">Novembre · 86 movimenti</p>
      <ul class="list">
        @for (expense of expenses; track expense.text) {
          <li>
            <span class="date">{{ expense.date }}</span>
            <span class="desc">{{ expense.text }}</span>
            <span class="tag" [class.personal]="!expense.shared">{{ expense.shared ? 'Condivisa' : 'Personale' }}</span>
            <span class="amount">{{ expense.amount }}</span>
          </li>
        }
      </ul>
      <div class="result">
        <p class="result-label">Saldo del mese</p>
        <p class="result-value">Marco deve a Giulia 142,30 €</p>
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
    .files {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 10px;
      color: var(--muted);
    }
    .file {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
    }
    .badge {
      padding: 2px 6px;
      border-radius: 4px;
      background: #dcfce7;
      color: #14532d;
      font-size: 0.75rem;
      font-weight: 700;
    }
    .label {
      margin-top: 20px;
      color: var(--muted);
      font-size: 0.8125rem;
    }
    .list {
      margin: 8px 0 0;
      padding: 0;
      list-style: none;
    }
    .list li {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 0;
      border-bottom: 1px solid var(--line);
    }
    .date {
      color: var(--muted);
      font-size: 0.8125rem;
    }
    .desc {
      flex: 1 1 0;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tag {
      padding: 2px 8px;
      border-radius: 999px;
      background: #eff6ff;
      color: var(--accent-dark);
      font-size: 0.75rem;
      font-weight: 600;
    }
    .tag.personal {
      background: var(--surface);
      color: var(--muted);
    }
    .amount {
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
    .result {
      margin-top: 20px;
      padding: 14px 16px;
      border-radius: 8px;
      background: #eff6ff;
    }
    .result-label {
      color: var(--accent);
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .result-value {
      margin-top: 2px;
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
    }
    figcaption {
      margin-top: 16px;
      color: var(--muted);
      font-size: 0.8125rem;
    }
  `,
})
export class ExpensesMock {
  protected readonly expenses: readonly Expense[] = [
    { date: '03/11', text: 'Spesa', amount: '64,20 €', shared: true },
    { date: '07/11', text: 'Bolletta', amount: '88,40 €', shared: true },
    { date: '12/11', text: 'Palestra', amount: '45,00 €', shared: false },
    { date: '15/11', text: 'Cena fuori', amount: '72,00 €', shared: true },
  ];
}
