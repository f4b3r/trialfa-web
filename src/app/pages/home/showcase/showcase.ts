import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IT } from '../../../content/it';
import {
  PanelAccessibility,
  PanelAssistant,
  PanelAutomations,
  PanelSoftware,
  PanelWebsites,
} from './showcase-panels';

@Component({
  selector: 'app-showcase',
  imports: [RouterLink, PanelAutomations, PanelSoftware, PanelAssistant, PanelWebsites, PanelAccessibility],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="window">
      <div class="chrome" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="body">
        <div class="tabs" role="tablist" [attr.aria-label]="showcase.label" (keydown)="onKeydown($event)">
          @for (tab of showcase.tabs; track tab.kind; let i = $index) {
            <button
              #tabButton
              type="button"
              role="tab"
              class="tab"
              [id]="'tab-' + tab.kind"
              [attr.aria-selected]="i === active()"
              [attr.aria-controls]="'panel-' + tab.kind"
              [tabIndex]="i === active() ? 0 : -1"
              (click)="active.set(i)"
            >
              {{ tab.label }}
            </button>
          }
        </div>
        <div class="panel" role="tabpanel" [id]="'panel-' + current().kind" [attr.aria-labelledby]="'tab-' + current().kind">
          <h2 class="panel-title">{{ current().title }}</h2>
          <p class="panel-text">{{ current().text }}</p>
          <div class="demo">
            @switch (current().kind) {
              @case ('automations') {
                <app-panel-automations />
              }
              @case ('software') {
                <app-panel-software />
              }
              @case ('assistant') {
                <app-panel-assistant />
              }
              @case ('websites') {
                <app-panel-websites />
              }
              @case ('accessibility') {
                <app-panel-accessibility />
              }
            }
          </div>
          <a class="more" [routerLink]="current().link.path" [fragment]="current().link.fragment">{{ current().link.label }}</a>
        </div>
      </div>
    </div>
  `,
  styles: `
    .window {
      overflow: hidden;
      border-radius: 16px;
      background: var(--white);
      color: var(--ink);
      box-shadow:
        0 1px 0 rgb(255 255 255 / 0.4) inset,
        0 40px 80px -20px rgb(2 8 30 / 0.55);
    }
    .chrome {
      display: flex;
      gap: 6px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--line);
    }
    .chrome span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #d5dbe5;
    }
    .body {
      display: grid;
      grid-template-columns: 200px minmax(0, 1fr);
      min-height: 460px;
    }
    .tabs {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 16px 12px;
      background: var(--surface);
      border-right: 1px solid var(--line);
    }
    .tab {
      min-height: 44px;
      padding: 10px 14px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--ink-2);
      font: inherit;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
    }
    .tab:hover {
      background: #e6eaf1;
      color: var(--ink);
    }
    .tab[aria-selected='true'] {
      background: var(--white);
      color: var(--accent);
      box-shadow: 0 1px 3px rgb(15 23 42 / 0.12);
    }
    .panel {
      display: flex;
      flex-direction: column;
      padding: 28px 32px;
    }
    .panel-title {
      font-size: 1.5rem;
      line-height: 1.2;
    }
    .panel-text {
      margin-top: 6px;
      color: var(--muted);
    }
    .demo {
      margin-top: 20px;
    }
    .more {
      margin-top: auto;
      padding-top: 20px;
      font-weight: 600;
    }
    @media (max-width: 760px) {
      .body {
        grid-template-columns: 1fr;
        min-height: 0;
      }
      .tabs {
        flex-direction: row;
        overflow-x: auto;
        border-right: 0;
        border-bottom: 1px solid var(--line);
        padding: 10px;
      }
      .tab {
        flex: none;
      }
      .panel {
        padding: 20px;
      }
    }
  `,
})
export class Showcase {
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');
  protected readonly showcase = IT.showcase;
  protected readonly active = signal(0);
  protected readonly current = computed(() => this.showcase.tabs[this.active()] ?? this.showcase.tabs[0]!);

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.showcase.tabs.length;
    const moves: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (event.key in moves) {
      next = (this.active() + (moves[event.key] ?? 0) + count) % count;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = count - 1;
    }
    if (next === null) {
      return;
    }
    event.preventDefault();
    this.active.set(next);
    this.buttons()[next]?.nativeElement.focus();
  }
}
