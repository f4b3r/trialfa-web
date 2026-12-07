import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../../content/it';
import { PriceTable } from '../../../shared/price-table';

@Component({
  selector: 'app-pricing-section',
  imports: [PriceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="prezzi" class="section" aria-labelledby="pricing-title">
      <div class="container">
        <h2 id="pricing-title" class="section-title">{{ pricing.title }}</h2>
        <app-price-table [caption]="pricing.caption" [rows]="pricing.rows" />
        <p class="price-note">{{ pricing.note }}</p>
      </div>
    </section>
  `,
})
export class PricingSection {
  protected readonly pricing = IT.pricing;
}
