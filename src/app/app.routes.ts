import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Trialfa — Automazioni, software su misura e AI',
    loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'siti-web',
    title: 'Siti web e restyling per aziende — Trialfa',
    loadComponent: () => import('./pages/websites/websites-page').then((m) => m.WebsitesPage),
  },
  {
    path: 'audit-accessibilita',
    title: 'Audit di accessibilità per siti ed e-commerce — Trialfa',
    loadComponent: () =>
      import('./pages/accessibility-audit/accessibility-audit-page').then(
        (m) => m.AccessibilityAuditPage,
      ),
  },
  {
    path: 'privacy',
    title: 'Privacy — Trialfa',
    loadComponent: () => import('./pages/privacy/privacy-page').then((m) => m.PrivacyPage),
  },
  {
    path: 'accessibilita',
    title: 'Dichiarazione di accessibilità — Trialfa',
    loadComponent: () =>
      import('./pages/accessibility/accessibility-page').then((m) => m.AccessibilityPage),
  },
  { path: '**', redirectTo: '' },
];
