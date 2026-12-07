import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IT } from '../../../content/it';
import { SITE } from '../../../content/site.config';

type SendState = 'idle' | 'sending' | 'sent' | 'failed';

interface FieldError {
  readonly id: string;
  readonly message: string;
}

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="card">
      <h3 id="form-title">{{ text.title }}</h3>
      <p class="muted intro">{{ text.text }}</p>

      @if (state() === 'sent') {
        <p class="status ok" role="status" tabindex="-1" #statusMessage>{{ text.sent }}</p>
      } @else {
        @if (summary().length > 0) {
          <div class="summary" role="alert" tabindex="-1" #errorSummary>
            <p>{{ text.summaryTitle }}</p>
            <ul>
              @for (error of summary(); track error.id) {
                <li><a [href]="'#' + error.id" (click)="focusField($event, error.id)">{{ error.message }}</a></li>
              }
            </ul>
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="submit()" novalidate aria-labelledby="form-title">
          <fieldset>
            <legend>{{ text.needLegend }}</legend>
            <div class="chips">
              @for (option of text.needOptions; track option.value) {
                <label class="chip">
                  <input type="radio" name="need" formControlName="need" [value]="option.value" />
                  <span>{{ option.label }}</span>
                </label>
              }
            </div>
          </fieldset>

          <div class="row">
            <div class="field">
              <label for="cf-name">{{ text.name }} <span aria-hidden="true">*</span></label>
              <input
                id="cf-name"
                type="text"
                formControlName="name"
                autocomplete="name"
                required
                [attr.aria-invalid]="showError('name')"
                [attr.aria-describedby]="showError('name') ? 'cf-name-error' : null"
              />
              @if (showError('name')) {
                <p class="error" id="cf-name-error">{{ text.errors.nameRequired }}</p>
              }
            </div>
            <div class="field">
              <label for="cf-email">{{ text.email }} <span aria-hidden="true">*</span></label>
              <input
                id="cf-email"
                type="email"
                formControlName="email"
                autocomplete="email"
                required
                [attr.aria-invalid]="showError('email')"
                [attr.aria-describedby]="showError('email') ? 'cf-email-error' : null"
              />
              @if (showError('email')) {
                <p class="error" id="cf-email-error">{{ emailError() }}</p>
              }
            </div>
          </div>

          <div class="row">
            <div class="field">
              <label for="cf-company">{{ text.company }}</label>
              <input id="cf-company" type="text" formControlName="company" autocomplete="organization" />
            </div>
            <div class="field">
              <label for="cf-phone">{{ text.phone }}</label>
              <input id="cf-phone" type="tel" formControlName="phone" autocomplete="tel" />
            </div>
          </div>

          <div class="field">
            <label for="cf-message">{{ text.message }} <span aria-hidden="true">*</span></label>
            <p class="hint" id="cf-message-hint">{{ text.messageHint }}</p>
            <textarea
              id="cf-message"
              rows="5"
              formControlName="message"
              required
              [attr.aria-invalid]="showError('message')"
              [attr.aria-describedby]="showError('message') ? 'cf-message-hint cf-message-error' : 'cf-message-hint'"
            ></textarea>
            @if (showError('message')) {
              <p class="error" id="cf-message-error">{{ text.errors.messageRequired }}</p>
            }
          </div>

          <div class="field">
            <label for="cf-source">{{ text.source }}</label>
            <input id="cf-source" type="text" formControlName="source" />
          </div>

          <div class="trap" aria-hidden="true">
            <label for="cf-website">{{ text.honeypot }}</label>
            <input id="cf-website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
          </div>

          <p class="privacy muted">
            {{ text.privacyBefore }} <a routerLink="/privacy">{{ text.privacyLink }}</a>.
          </p>

          @if (state() === 'failed') {
            <p class="status failed" role="alert">
              {{ text.failed }} <a [href]="'mailto:' + site.email">{{ site.email }}</a>.
            </p>
          }

          <button type="submit" class="btn btn--primary" [disabled]="state() === 'sending'">
            {{ state() === 'sending' ? text.sending : text.submit }}
          </button>
        </form>
      }
    </div>
  `,
  styles: `
    .card {
      padding: clamp(24px, 4vw, 40px);
      border-radius: 16px;
      background: var(--white);
      color: var(--ink);
    }
    h3 {
      font-size: 1.75rem;
    }
    .intro {
      margin-top: 8px;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-top: 24px;
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend,
    label {
      font-weight: 600;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .chip {
      position: relative;
      font-weight: 500;
    }
    .chip input {
      position: absolute;
      opacity: 0;
      inset: 0;
      margin: 0;
      cursor: pointer;
    }
    .chip span {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 8px 18px;
      border: 1.5px solid #64748b;
      border-radius: 999px;
    }
    .chip input:checked + span {
      border-color: var(--accent);
      background: var(--accent);
      color: var(--white);
    }
    .chip input:focus-visible + span {
      outline: 3px solid var(--accent);
      outline-offset: 3px;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
    }
    .row .field {
      flex: 1 1 220px;
      min-width: 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    input[type='text'],
    input[type='email'],
    input[type='tel'],
    textarea {
      width: 100%;
      min-height: 48px;
      padding: 10px 14px;
      border: 1.5px solid #64748b;
      border-radius: 8px;
      background: var(--white);
      color: var(--ink);
      font: inherit;
    }
    textarea {
      resize: vertical;
    }
    input:focus-visible,
    textarea:focus-visible {
      border-color: var(--accent);
      outline: 3px solid rgb(29 78 216 / 0.35);
      outline-offset: 0;
    }
    [aria-invalid='true'] {
      border-color: #b91c1c;
    }
    .hint,
    .privacy {
      color: var(--muted);
      font-size: 0.9375rem;
    }
    .error {
      color: #b91c1c;
      font-size: 0.9375rem;
      font-weight: 500;
    }
    .trap {
      position: absolute;
      left: -10000px;
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
    .summary {
      margin-top: 24px;
      padding: 16px 20px;
      border: 2px solid #b91c1c;
      border-radius: 8px;
      color: #7f1d1d;
    }
    .summary p {
      font-weight: 600;
    }
    .summary ul {
      margin: 8px 0 0;
      padding-left: 1.25rem;
    }
    .summary a {
      color: #7f1d1d;
    }
    .status {
      padding: 16px 20px;
      border-radius: 8px;
    }
    .ok {
      margin-top: 24px;
      background: #dcfce7;
      color: #14532d;
    }
    .failed {
      background: #fee2e2;
      color: #7f1d1d;
    }
    .failed a {
      color: #7f1d1d;
    }
    button {
      align-self: flex-start;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.7;
      cursor: progress;
    }
  `,
})
export class ContactForm {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly injector = inject(Injector);
  private readonly errorSummary = viewChild<ElementRef<HTMLElement>>('errorSummary');
  private readonly statusMessage = viewChild<ElementRef<HTMLElement>>('statusMessage');

  protected readonly text = IT.contact.form;
  protected readonly site = SITE;
  protected readonly state = signal<SendState>('idle');
  protected readonly submitted = signal(false);
  protected readonly summary = signal<readonly FieldError[]>([]);

  protected readonly form = this.fb.group({
    need: [''],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    phone: [''],
    message: ['', Validators.required],
    source: [''],
    website: [''],
  });

  protected showError(name: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected emailError(): string {
    return this.form.controls.email.hasError('required')
      ? this.text.errors.emailRequired
      : this.text.errors.emailInvalid;
  }

  protected focusField(event: Event, id: string): void {
    event.preventDefault();
    document.getElementById(id)?.focus();
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.summary.set(this.collectErrors());
      afterNextRender(() => this.errorSummary()?.nativeElement.focus(), { injector: this.injector });
      return;
    }
    this.summary.set([]);
    const { website, ...payload } = this.form.getRawValue();
    if (website) {
      this.state.set('sent');
      return;
    }
    this.state.set('sending');
    try {
      const response = await fetch(SITE.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      this.state.set('sent');
      afterNextRender(() => this.statusMessage()?.nativeElement.focus(), { injector: this.injector });
    } catch {
      this.state.set('failed');
    }
  }

  private collectErrors(): readonly FieldError[] {
    const errors: FieldError[] = [];
    if (this.form.controls.name.invalid) {
      errors.push({ id: 'cf-name', message: this.text.errors.nameRequired });
    }
    if (this.form.controls.email.invalid) {
      errors.push({ id: 'cf-email', message: this.emailError() });
    }
    if (this.form.controls.message.invalid) {
      errors.push({ id: 'cf-message', message: this.text.errors.messageRequired });
    }
    return errors;
  }
}
