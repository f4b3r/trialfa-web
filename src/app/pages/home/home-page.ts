import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IT } from '../../content/it';
import { setPageDescription } from '../../shared/page-meta';
import { AboutSection } from './sections/about-section';
import { ContactSection } from './sections/contact-section';
import { FaqSection } from './sections/faq-section';
import { HeroSection } from './sections/hero-section';
import { PricingSection } from './sections/pricing-section';
import { ProblemSection } from './sections/problem-section';
import { ProcessSection } from './sections/process-section';
import { ProjectsSection } from './sections/projects-section';
import { ServicesSection } from './sections/services-section';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    ProblemSection,
    ServicesSection,
    ProjectsSection,
    ProcessSection,
    PricingSection,
    AboutSection,
    FaqSection,
    ContactSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-section />
    <app-services-section />
    <app-problem-section />
    <app-projects-section />
    <app-process-section />
    <app-pricing-section />
    <app-about-section />
    <app-faq-section [faq]="faq" [alt]="false" />
    <app-contact-section />
  `,
})
export class HomePage {
  protected readonly faq = IT.faq;

  constructor() {
    setPageDescription(
      'Automazioni aziendali, gestionali, portali e assistenti AI su misura per togliere lavoro ripetitivo alla vostra azienda. Audit di accessibilità per i siti. Prima call gratuita di 30 minuti.',
    );
  }
}
