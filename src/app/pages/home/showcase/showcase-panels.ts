import { ChangeDetectionStrategy, Component } from '@angular/core';

interface OrderRow {
  readonly customer: string;
  readonly items: string;
  readonly when: string;
}

@Component({
  selector: 'app-panel-automations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flow">
      <div class="inbox">
        <p class="col-title">WhatsApp</p>
        @for (message of messages; track message.from; let i = $index) {
          <div class="bubble" [style.--i]="i">
            <p class="from">{{ message.from }}</p>
            <p>{{ message.text }}</p>
            <span class="read">Letto e inserito</span>
          </div>
        }
      </div>
      <div class="orders">
        <p class="col-title">Ordini di oggi</p>
        <table>
          <caption class="visually-hidden">Ordini inseriti in automatico</caption>
          <thead>
            <tr>
              <th scope="col">Cliente</th>
              <th scope="col">Articoli</th>
              <th scope="col">Consegna</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.customer; let i = $index) {
              <tr [style.--i]="i">
                <td>{{ row.customer }}</td>
                <td>{{ row.items }}</td>
                <td><span class="pill">{{ row.when }}</span></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: `
    .flow {
      display: grid;
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: 20px;
    }
    .col-title {
      margin-bottom: 10px;
      color: var(--muted);
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .bubble {
      position: relative;
      margin-bottom: 10px;
      padding: 10px 12px 26px;
      border-radius: 4px 12px 12px 12px;
      background: #dcfce7;
      color: #14532d;
      font-size: 0.875rem;
      line-height: 1.45;
      animation: pop 0.5s calc(var(--i) * 0.7s + 0.2s) both;
    }
    .from {
      font-weight: 600;
    }
    .read {
      position: absolute;
      right: 10px;
      bottom: 6px;
      color: #166534;
      font-size: 0.75rem;
      animation: fade 0.4s calc(var(--i) * 0.7s + 0.8s) both;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.875rem;
    }
    th {
      padding: 6px 8px;
      text-align: left;
      color: var(--muted);
      font-weight: 500;
      border-bottom: 1px solid var(--line);
    }
    td {
      padding: 10px 8px;
      border-bottom: 1px solid var(--line);
      vertical-align: top;
    }
    tbody tr {
      animation: row 0.6s calc(var(--i) * 0.7s + 0.7s) both;
    }
    .pill {
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--sky);
      color: var(--accent-dark);
      font-size: 0.75rem;
      font-weight: 600;
      white-space: nowrap;
    }
    @keyframes pop {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes row {
      from {
        opacity: 0;
        background: var(--marker);
      }
      40% {
        opacity: 1;
        background: var(--marker);
      }
      to {
        background: transparent;
      }
    }
    @media (max-width: 640px) {
      .flow {
        grid-template-columns: 1fr;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bubble,
      .read,
      tbody tr {
        animation: none;
      }
    }
  `,
})
export class PanelAutomations {
  protected readonly messages = [
    { from: 'Bar Centrale', text: 'ciao, per domani 3 casse acqua naturale e 2 di frizzante' },
    { from: 'Hotel Lido', text: 'Buongiorno, confermo 10 cartoni di caffè in grani per venerdì' },
  ];
  protected readonly rows: readonly OrderRow[] = [
    { customer: 'Bar Centrale', items: '3 acqua naturale, 2 frizzante', when: 'Domani' },
    { customer: 'Hotel Lido', items: '10 caffè in grani', when: 'Venerdì' },
  ];
}

@Component({
  selector: 'app-panel-software',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <table>
      <caption class="visually-hidden">Turni della settimana</caption>
      <thead>
        <tr>
          <th scope="col">Persona</th>
          @for (day of days; track day) {
            <th scope="col">{{ day }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (person of people; track person.name) {
          <tr>
            <th scope="row">{{ person.name }}</th>
            @for (shift of person.shifts; track $index) {
              <td>
                <span class="shift" [class.off]="shift === 'Ferie'" [class.rest]="shift === 'Riposo'">{{ shift }}</span>
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
    <p class="summary">Settimana coperta, una persona in ferie, 152 ore pianificate</p>
  `,
  styles: `
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.8125rem;
    }
    th,
    td {
      padding: 8px 6px;
      text-align: left;
      border-bottom: 1px solid var(--line);
    }
    thead th {
      color: var(--muted);
      font-weight: 500;
    }
    tbody th {
      font-weight: 600;
      white-space: nowrap;
    }
    .shift {
      display: inline-block;
      padding: 3px 7px;
      border-radius: 6px;
      background: var(--sky);
      color: var(--accent-dark);
      font-weight: 600;
      white-space: nowrap;
    }
    .off {
      background: #fef3c7;
      color: #78350f;
    }
    .rest {
      background: var(--surface);
      color: var(--muted);
    }
    .summary {
      margin-top: 14px;
      color: var(--muted);
      font-size: 0.875rem;
    }
  `,
})
export class PanelSoftware {
  protected readonly days = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven'];
  protected readonly people = [
    { name: 'Giulia', shifts: ['8–14', '8–14', '14–20', '14–20', 'Riposo'] },
    { name: 'Marco', shifts: ['14–20', '14–20', '8–14', 'Riposo', '8–14'] },
    { name: 'Sara', shifts: ['Ferie', 'Ferie', 'Ferie', '8–14', '14–20'] },
    { name: 'Luca', shifts: ['8–14', 'Riposo', '8–14', '8–14', '8–14'] },
  ];
}

@Component({
  selector: 'app-panel-assistant',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chat">
      <p class="question">Entro quanti giorni un cliente può restituire la merce?</p>
      <div class="answer">
        <p>Entro 30 giorni dalla consegna, con il documento di trasporto allegato. Per la merce su misura il reso non è previsto.</p>
        <p class="source">Fonte: Condizioni di vendita, pagina 4</p>
      </div>
      <p class="question">E chi paga la spedizione del reso?</p>
      <div class="answer">
        <p>Il cliente, salvo merce difettosa: in quel caso la ritiriamo noi.</p>
        <p class="source">Fonte: Condizioni di vendita, pagina 5</p>
      </div>
    </div>
  `,
  styles: `
    .chat {
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 0.9375rem;
    }
    .question {
      align-self: flex-end;
      max-width: 80%;
      padding: 10px 14px;
      border-radius: 12px 12px 4px 12px;
      background: var(--accent);
      color: var(--white);
    }
    .answer {
      max-width: 88%;
      padding: 12px 14px;
      border-radius: 12px 12px 12px 4px;
      background: var(--surface);
    }
    .source {
      display: inline-block;
      margin-top: 8px;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--white);
      border: 1px solid var(--line);
      color: var(--ink-2);
      font-size: 0.75rem;
      font-weight: 600;
    }
  `,
})
export class PanelAssistant {}

@Component({
  selector: 'app-panel-websites',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stage">
      <div class="browser" aria-hidden="true">
        <div class="bar"><span></span><span></span><span></span><p>serramentiverdi.it</p></div>
        <div class="page">
          <div class="nav"><b>Serramenti Verdi</b><i></i><i></i><i></i></div>
          <p class="big">Finestre su misura, posate in una settimana</p>
          <p class="btn-mock">Chiedete un sopralluogo</p>
          <div class="tiles"><i></i><i></i><i></i></div>
        </div>
      </div>
      <div class="phone" aria-hidden="true">
        <div class="notch"></div>
        <p class="big">Finestre su misura</p>
        <div class="tiles"><i></i><i></i></div>
        <p class="btn-mock">Chiamateci</p>
      </div>
      <ul class="scores">
        <li><strong>98</strong> PageSpeed da telefono</li>
        <li><strong>AA</strong> WCAG 2.1</li>
        <li><strong>2–4</strong> settimane</li>
      </ul>
    </div>
  `,
  styles: `
    .stage {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 132px;
      gap: 16px;
      align-items: end;
    }
    .browser {
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 10px;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 8px 10px;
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
    .page {
      padding: 16px 18px 20px;
      background: linear-gradient(180deg, #eef7f1, var(--white));
    }
    .nav {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.75rem;
      color: #14532d;
    }
    .nav b {
      margin-right: auto;
    }
    .nav i,
    .tiles i {
      display: block;
      height: 6px;
      width: 28px;
      border-radius: 3px;
      background: #bbd7c4;
    }
    .big {
      max-width: 18ch;
      margin-top: 16px;
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      line-height: 1.15;
      color: #14532d;
    }
    .btn-mock {
      display: inline-block;
      margin-top: 12px;
      padding: 6px 10px;
      border-radius: 6px;
      background: #166534;
      color: var(--white);
      font-size: 0.75rem;
      font-weight: 600;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 16px;
    }
    .tiles i {
      width: auto;
      height: 46px;
      border-radius: 6px;
    }
    .phone {
      padding: 22px 12px 14px;
      border: 6px solid var(--navy);
      border-radius: 22px;
      background: linear-gradient(180deg, #eef7f1, var(--white));
    }
    .notch {
      width: 40px;
      height: 5px;
      margin: -14px auto 12px;
      border-radius: 3px;
      background: var(--navy);
    }
    .phone .big {
      margin-top: 0;
      font-size: 0.9375rem;
    }
    .phone .tiles {
      grid-template-columns: 1fr 1fr;
    }
    .phone .tiles i {
      height: 34px;
    }
    .scores {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 8px 24px;
      margin: 4px 0 0;
      padding: 0;
      list-style: none;
      color: var(--ink-2);
      font-size: 0.875rem;
    }
    .scores strong {
      margin-right: 4px;
      font-family: var(--font-display);
      font-size: 1.125rem;
      color: var(--accent);
    }
  `,
})
export class PanelWebsites {}

@Component({
  selector: 'app-panel-accessibility',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="progress-label" id="a11y-progress-label">Correzioni completate: 3 su 5</p>
    <div class="progress" role="img" aria-labelledby="a11y-progress-label"><span></span></div>
    <ul>
      @for (item of items; track item.text) {
        <li>
          <span class="state" [class.done]="item.done">{{ item.done ? 'Corretto' : 'Da correggere' }}</span>
          <span>{{ item.text }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    .progress-label {
      color: var(--ink-2);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .progress {
      height: 8px;
      margin-top: 8px;
      border-radius: 4px;
      background: var(--surface);
      overflow: hidden;
    }
    .progress span {
      display: block;
      width: 60%;
      height: 100%;
      background: var(--accent);
    }
    ul {
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 9px 0;
      border-bottom: 1px solid var(--line);
    }
    .state {
      flex: none;
      width: 104px;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--tag-bg);
      color: var(--tag-ink);
      font-size: 0.75rem;
      font-weight: 600;
      text-align: center;
    }
    .done {
      background: #dcfce7;
      color: #14532d;
    }
  `,
})
export class PanelAccessibility {
  protected readonly items = [
    { text: 'Il menu principale non ha un nome leggibile', done: true },
    { text: 'Il campo email del carrello non ha un’etichetta', done: true },
    { text: 'Le frecce del carosello sono solo icone', done: true },
    { text: 'Una foto prodotto non ha testo alternativo', done: false },
    { text: 'Il testo legale ha un contrasto troppo basso', done: false },
  ];
}
