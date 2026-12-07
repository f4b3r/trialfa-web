import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PriceRow } from '../content/content.model';

@Component({
  selector: 'app-price-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="price-table" role="region" [attr.aria-label]="caption()" tabindex="0">
      <table>
        <caption class="visually-hidden">{{ caption() }}</caption>
        <thead>
          <tr>
            <th scope="col">Servizio</th>
            <th scope="col">Prezzo</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.service) {
            <tr>
              <th scope="row">
                {{ row.service }}
                @if (row.detail) {
                  <span class="detail">{{ row.detail }}</span>
                }
              </th>
              <td>{{ row.price }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class PriceTable {
  readonly caption = input.required<string>();
  readonly rows = input.required<readonly PriceRow[]>();
}
