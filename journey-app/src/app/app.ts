import { Component, DestroyRef, ElementRef, PLATFORM_ID, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { Lang } from './content/model';
import { PATHS, PageKey, link, otherLang, sectionOf } from './content/paths';
import { AnnouncerService } from './shared/announcer.service';
import { LangService } from './shared/lang.service';

@Component({
  selector: 'app-root',
  host: { '(keydown.escape)': 'onEscape($event)', '(focusout)': 'onFocusOut($event)' },
  imports: [RouterOutlet, RouterLink, TranslatePipe],
  template: `
    <a class="skip-link" href="#content" (click)="skip($event)">{{ 'nav.skip' | translate }}</a>

    <div class="topbar">
      <div class="wrap">
        <a class="brand" [routerLink]="links().work">Martin Jurk</a>
        <nav [attr.aria-label]="'nav.main' | translate">
          <ul>
            @for (item of navItems; track item) {
              @if (item === 'journey') {
                <li #subRoot class="has-sub">
                  <a [routerLink]="links().journey"
                     [attr.aria-current]="page() === 'journey' ? 'page' : null"
                     [class.active]="section() === 'journey'">{{ 'nav.journey' | translate }}</a>
                  @if (ready()) {
                    <button #subToggle type="button" class="sub-toggle" aria-controls="journey-sub"
                            [attr.aria-expanded]="subOpen()" [attr.aria-label]="'nav.journeySub' | translate"
                            (click)="subOpen.set(!subOpen())"><span aria-hidden="true">▾</span></button>
                  }
                  <ul id="journey-sub" class="sub" [hidden]="!subOpen()">
                    <li><a [routerLink]="links().journey" [attr.aria-current]="page() === 'journey' ? 'page' : null">{{ 'nav.journeyOverview' | translate }}</a></li>
                    <li><a [routerLink]="links().quikstep" [attr.aria-current]="page() === 'quikstep' ? 'page' : null">{{ 'nav.quikstep' | translate }}</a></li>
                    <li>
                      <a [routerLink]="links().training" [attr.aria-current]="page() === 'training' ? 'page' : null">{{ 'nav.training' | translate }}</a>
                      <ul>
                        @for (y of years; track y) {
                          <li><a [routerLink]="links()[y]" [attr.aria-current]="page() === y ? 'page' : null">{{ 'nav.' + y | translate }}</a></li>
                        }
                      </ul>
                    </li>
                    <li><a [routerLink]="links().dkfz" [attr.aria-current]="page() === 'dkfz' ? 'page' : null">{{ 'nav.dkfz' | translate }}</a></li>
                  </ul>
                </li>
              } @else {
                <li><a [routerLink]="links()[item]"
                       [attr.aria-current]="page() === item ? 'page' : null"
                       [class.active]="section() === item">{{ 'nav.' + item | translate }}</a></li>
              }
            }
            <li><a [routerLink]="switchLink()" [attr.lang]="other()" [attr.hreflang]="other()">
              {{ 'nav.switch' | translate }}</a></li>
          </ul>
        </nav>
      </div>
    </div>

    <main id="content" tabindex="-1">
      <router-outlet />
    </main>

    <footer>
      <div class="wrap">
        <p>{{ 'footer.coaching' | translate }} <a [routerLink]="links().coaching">{{ 'footer.coachingLink' | translate }}</a>.</p>
        <p>{{ 'footer.copyright' | translate }}</p>
      </div>
    </footer>

    <div class="sr-only" aria-live="polite" aria-atomic="true">{{ announcer.message() }}</div>
  `,
})
export class App {
  private readonly router = inject(Router);
  private readonly langs = inject(LangService);
  protected readonly announcer = inject(AnnouncerService);

  protected readonly lang = this.langs.lang;
  protected readonly other = computed(() => otherLang(this.lang()));
  protected readonly page = computed<PageKey>(() => this.pageFor(this.lang(), this.currentPath()));
  protected readonly section = computed(() => sectionOf(this.page()));
  protected readonly navItems = ['work', 'journey', 'coaching', 'search'] as const;
  protected readonly years = ['year1', 'year2', 'year3'] as const;
  /** The submenu toggle only exists once the app runs in the browser; without it the Journey link still works. */
  protected readonly ready = signal(false);
  protected readonly subOpen = signal(false);
  private readonly subToggle = viewChild<ElementRef<HTMLButtonElement>>('subToggle');
  private readonly subRoot = viewChild<ElementRef<HTMLElement>>('subRoot');
  protected readonly links = computed(() => {
    const lang = this.lang();
    return Object.fromEntries(Object.keys(PATHS[lang]).map((k) => [k, link(lang, k as PageKey)])) as Record<PageKey, string>;
  });
  protected readonly switchLink = computed(() => link(this.other(), this.page()));

  private readonly currentPath = signal('');

  constructor() {
    this.currentPath.set(this.stripPath(this.router.url));
    const sub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.currentPath.set(this.stripPath(e.urlAfterRedirects));
      this.subOpen.set(false);
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());

    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      afterNextRender(() => {
        this.ready.set(true);
        this.manageFocus();
      });
    }
  }

  /** Escape inside the Journey menu closes the submenu and returns focus to its button. */
  protected onEscape(e: Event): void {
    if (!this.subOpen() || !this.inSub(e.target)) return;
    this.subOpen.set(false);
    this.subToggle()?.nativeElement.focus();
  }

  /** Close the submenu when focus leaves it (Tab past the last link, click elsewhere). */
  protected onFocusOut(e: FocusEvent): void {
    if (this.subOpen() && this.inSub(e.target) && !this.inSub(e.relatedTarget)) this.subOpen.set(false);
  }

  protected skip(e: Event): void {
    e.preventDefault();
    document.getElementById('content')?.focus();
  }

  private inSub(node: EventTarget | null): boolean {
    const root = this.subRoot()?.nativeElement;
    return !!root && node instanceof Node && root.contains(node);
  }

  /**
   * After an in-app navigation, move focus to the new page heading so screen
   * readers announce the page – or, with a fragment, to that target (a tip
   * card handles its own focus) – unless only query parameters changed
   * (live search).
   */
  private manageFocus(): void {
    let lastPath = this.currentPath();
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      const path = this.stripPath(e.urlAfterRedirects);
      if (e.id === 1) {
        // Initial navigation after page load: the browser already starts at the top.
        lastPath = path;
        return;
      }
      const samePath = path === lastPath;
      lastPath = path;
      const fragment = this.router.parseUrl(e.urlAfterRedirects).fragment;
      if (fragment) {
        setTimeout(() => {
          const target = document.getElementById(fragment);
          if (target && target.tagName !== 'DETAILS' && target.hasAttribute('tabindex')) target.focus();
        }, 0);
        return;
      }
      if (samePath) return;
      setTimeout(() => document.getElementById('main-heading')?.focus(), 0);
    });
  }

  private stripPath(url: string): string {
    return url.split(/[?#]/)[0].replace(/^\//, '').replace(/\/$/, '');
  }

  private pageFor(lang: Lang, path: string): PageKey {
    const entry = Object.entries(PATHS[lang]).find(([, p]) => p === path);
    return (entry?.[0] as PageKey) ?? 'work';
  }
}
