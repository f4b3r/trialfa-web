import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'siti-web', renderMode: RenderMode.Prerender },
  { path: 'audit-accessibilita', renderMode: RenderMode.Prerender },
  { path: 'privacy', renderMode: RenderMode.Prerender },
  { path: 'accessibilita', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
