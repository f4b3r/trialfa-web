export interface Link {
  readonly label: string;
  readonly fragment: string;
}

export interface Hero {
  readonly title: string;
  readonly lead: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly facts: readonly string[];
}

export interface TaggedItem {
  readonly text: string;
  readonly tag: string;
}

export interface Problem {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly cta: string;
  readonly cardTitle: string;
  readonly items: readonly TaggedItem[];
}

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly examples: readonly string[];
  readonly link?: { readonly label: string; readonly path: string };
}

export type ShowcaseKind = 'automations' | 'software' | 'assistant' | 'websites' | 'accessibility';

export interface ShowcaseTab {
  readonly kind: ShowcaseKind;
  readonly label: string;
  readonly title: string;
  readonly text: string;
  readonly link: { readonly label: string; readonly path: string; readonly fragment?: string };
}

export interface Project {
  readonly kind: 'portfolio' | 'orders' | 'expenses' | 'converter';
  readonly title: string;
  readonly text: string;
  readonly highlights: readonly string[];
}

export interface Step {
  readonly title: string;
  readonly text: string;
}

export interface PriceRow {
  readonly service: string;
  readonly detail?: string;
  readonly price: string;
}

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export interface FaqBlock {
  readonly title: string;
  readonly items: readonly Faq[];
}

export interface ChoiceOption {
  readonly value: string;
  readonly label: string;
}

export interface ContactForm {
  readonly title: string;
  readonly text: string;
  readonly needLegend: string;
  readonly needOptions: readonly ChoiceOption[];
  readonly name: string;
  readonly email: string;
  readonly company: string;
  readonly phone: string;
  readonly message: string;
  readonly messageHint: string;
  readonly source: string;
  readonly honeypot: string;
  readonly privacyBefore: string;
  readonly privacyLink: string;
  readonly submit: string;
  readonly sending: string;
  readonly sent: string;
  readonly failed: string;
  readonly summaryTitle: string;
  readonly errors: {
    readonly nameRequired: string;
    readonly emailRequired: string;
    readonly emailInvalid: string;
    readonly messageRequired: string;
  };
}

export interface AccessibilityPage {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly cta: string;
  readonly whyTitle: string;
  readonly whyParagraphs: readonly string[];
  readonly sample: { readonly title: string; readonly items: readonly TaggedItem[] };
  readonly includedTitle: string;
  readonly included: readonly { readonly title: string; readonly text: string }[];
  readonly pricesTitle: string;
  readonly prices: readonly PriceRow[];
  readonly pricesNote: string;
  readonly faq: FaqBlock;
  readonly closingTitle: string;
  readonly closingText: string;
}

export interface KeyFact {
  readonly label: string;
  readonly value: string;
}

export interface WebsitesPage {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly cta: string;
  readonly facts: readonly KeyFact[];
  readonly kindsTitle: string;
  readonly kinds: readonly { readonly title: string; readonly text: string }[];
  readonly includedTitle: string;
  readonly included: readonly string[];
  readonly includedNote: string;
  readonly restyling: {
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly cta: string;
    readonly card: { readonly title: string; readonly items: readonly TaggedItem[] };
  };
  readonly processTitle: string;
  readonly process: readonly Step[];
  readonly pricesTitle: string;
  readonly prices: readonly PriceRow[];
  readonly pricesNote: string;
  readonly faq: FaqBlock;
  readonly closingTitle: string;
  readonly closingText: string;
}

export interface Work {
  readonly name: string;
  readonly sector: string;
  readonly text: string;
  readonly url: string;
  readonly host: string;
}

export interface SiteContent {
  readonly nav: readonly Link[];
  readonly navCta: string;
  readonly hero: Hero;
  readonly showcase: { readonly label: string; readonly tabs: readonly ShowcaseTab[] };
  readonly problem: Problem;
  readonly services: { readonly title: string; readonly items: readonly ServiceItem[] };
  readonly projects: {
    readonly title: string;
    readonly intro: string;
    readonly items: readonly Project[];
  };
  readonly process: { readonly title: string; readonly steps: readonly Step[] };
  readonly pricing: {
    readonly title: string;
    readonly caption: string;
    readonly headers: readonly [string, string];
    readonly rows: readonly PriceRow[];
    readonly note: string;
  };
  readonly about: { readonly title: string; readonly paragraphs: readonly string[] };
  readonly faq: FaqBlock;
  readonly contact: {
    readonly title: string;
    readonly text: string;
    readonly bookingLabel: string;
    readonly infoLabels: { readonly email: string; readonly address: string };
    readonly form: ContactForm;
  };
  readonly accessibility: AccessibilityPage;
  readonly websites: WebsitesPage;
  readonly works: { readonly title: string; readonly intro: string; readonly items: readonly Work[] };
}
