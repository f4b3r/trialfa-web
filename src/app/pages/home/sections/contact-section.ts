import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../../content/it';
import { SITE } from '../../../content/site.config';
import { ContactForm } from './contact-form';

@Component({
  selector: 'app-contact-section',
  imports: [ContactForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contatti" class="contact" aria-labelledby="contact-title">
      <div class="container layout">
        <div class="intro">
          <h2 id="contact-title" class="section-title">{{ contact.title }}</h2>
          <p class="text">{{ contact.text }}</p>
          <a class="btn light" [href]="site.bookingUrl">{{ contact.bookingLabel }}</a>
          <dl>
            <div>
              <dt>{{ contact.infoLabels.email }}</dt>
              <dd><a [href]="'mailto:' + site.email">{{ site.email }}</a></dd>
            </div>
            <div>
              <dt>{{ contact.infoLabels.address }}</dt>
              <dd>{{ site.address }}</dd>
            </div>
          </dl>
        </div>
        <div class="form">
          <app-contact-form />
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact {
      padding-block: clamp(64px, 9vw, 96px);
      background: var(--navy);
      color: var(--white);
    }
    .layout {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 48px 64px;
    }
    .intro {
      flex: 1 1 340px;
      min-width: 0;
    }
    .form {
      flex: 1.3 1 440px;
      min-width: 0;
    }
    .text {
      max-width: 44ch;
      margin-top: 16px;
      font-size: 1.1875rem;
    }
    .light {
      gap: 8px;
      margin-top: 32px;
      background: var(--white);
      color: var(--ink);
    }
    .light:hover {
      background: var(--surface);
      color: var(--ink);
    }
    .intro a:focus-visible {
      outline-color: var(--white);
    }
    dl {
      margin: 40px 0 0;
    }
    dl div {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 24px;
      padding-block: 16px;
      border-top: 1px solid rgb(255 255 255 / 0.35);
    }
    dl div:last-child {
      border-bottom: 1px solid rgb(255 255 255 / 0.35);
    }
    dt {
      flex: 0 0 96px;
      font-size: 0.875rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    dd {
      margin: 0;
    }
    dd a {
      color: var(--white);
    }
  `,
})
export class ContactSection {
  protected readonly contact = IT.contact;
  protected readonly site = SITE;
}
