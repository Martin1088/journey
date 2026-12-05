import {
  Component, Injector, PLATFORM_ID, afterNextRender, computed, effect, inject, signal, untracked, viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';
import { ChapterId, Section, Tip } from '../content/model';
import { CHAPTER_ORDER, PageKey, SECTION_PAGES, link, pageOfSection } from '../content/paths';
import { AnnouncerService } from '../shared/announcer.service';
import { LangService } from '../shared/lang.service';
import { PlatformFilter, PrefsService } from '../shared/prefs.service';
import { SeoService } from '../shared/seo.service';
import { stripHtml } from '../shared/search.service';
import { TipCard } from '../shared/tip-card';
import { SqlOutputDemo } from '../demos/sql-output.demo';
import { FormErrorDemo } from '../demos/form-error.demo';

@Component({
  selector: 'app-chapter-page',
  imports: [RouterLink, TranslatePipe, TipCard, SqlOutputDemo, FormErrorDemo],
  template: `
    <div class="hero">
      <div class="wrap">
        <header>
          @if (section(); as cur) {
            <p class="eyebrow">{{ chapter().title }} · {{ cur.when }}</p>
            <h1 id="main-heading" tabindex="-1">{{ cur.title }}</h1>
          } @else {
            <p class="eyebrow">{{ 'chapter.chapterOf' | translate: { n: index() + 1, total: chapterCount } }} · {{ chapter().when }}</p>
            <h1 id="main-heading" tabindex="-1">{{ chapter().title }}</h1>
            <p class="lead" [innerHTML]="chapter().lead"></p>
          }
          @if (!split() || section()) {
          <nav [attr.aria-label]="'chapter.inChapter' | translate">
            <ol class="section-nav">
              @for (s of chapter().sections; track s.id) {
                <li>
                  @if (split()) {
                    <a [routerLink]="sectionLink(s)" [attr.aria-current]="section()?.id === s.id ? 'page' : null">
                      <span class="when">{{ s.when }}</span>
                      <span class="name">{{ s.title }}</span>
                    </a>
                  } @else {
                    <a [routerLink]="[]" [fragment]="s.id">
                      <span class="when">{{ s.when }}</span>
                      <span class="name">{{ s.title }}</span>
                    </a>
                  }
                </li>
              }
            </ol>
          </nav>
          }
        </header>
      </div>
    </div>

    <div class="wrap">
      @if (interactive() && totalCount() > 0) {
        <div class="tip-toolbar" role="group" [attr.aria-label]="'toolbar.label' | translate">
          <fieldset>
            <legend>{{ 'toolbar.platform' | translate }}</legend>
            @for (opt of platforms; track opt) {
              <span class="chip">
                <input type="radio" name="platform" [id]="'pf-' + opt" [value]="opt"
                       [checked]="prefs.platform() === opt" (change)="setPlatform(opt)">
                <label [for]="'pf-' + opt">{{ 'toolbar.' + opt | translate }}</label>
              </span>
            }
          </fieldset>
          <button type="button" class="tool-btn" (click)="toggleAll()">
            {{ (allOpen() ? 'toolbar.collapseAll' : 'toolbar.expandAll') | translate }}
          </button>
          <p class="tip-status">{{ 'toolbar.shown' | translate: { n: visibleCount(), total: totalCount() } }}</p>
        </div>
      }

      @if (split() && !section()) {
        <section aria-labelledby="years-h">
          <h2 id="years-h">{{ 'chapter.sectionsHeading' | translate }}</h2>
          <ol class="station-nav">
            @for (s of chapter().sections; track s.id) {
              <li>
                <a [routerLink]="sectionLink(s)">
                  <span class="when">{{ s.when }}</span>
                  <span class="name">{{ s.title }}</span>
                  <span class="count">{{ 'home.tips' | translate: { count: s.tips.length } }}</span>
                </a>
              </li>
            }
          </ol>
        </section>
      }

      @for (s of shown(); track s.id; let i = $index) {
        <section class="station" [id]="s.id" [attr.aria-labelledby]="section() ? 'main-heading' : 'h-' + s.id">
          @if (section()) {
            @for (para of s.story; track $index) { <p [innerHTML]="para"></p> }
            <h2>{{ s.tipsHeading }}</h2>
          } @else {
            <span class="station-no" aria-hidden="true">{{ i + 1 }}</span>
            <p class="eyebrow">{{ s.when }}</p>
            <h2 [id]="'h-' + s.id">{{ s.title }}</h2>
            @for (para of s.story; track $index) { <p [innerHTML]="para"></p> }
            <h3>{{ s.tipsHeading }}</h3>
          }
          <ul class="tips" role="list">
            @for (tip of s.tips; track tip.id) {
              @if (visible(tip)) {
                <li>
                  <app-tip-card [tip]="tip" [open]="openIds().has(tip.id)" [interactive]="interactive()"
                                (toggled)="setOpen(tip.id, $event)" />
                </li>
              }
            }
          </ul>

          @if (s.demo) {
            <aside class="demo" [attr.aria-labelledby]="'demo-' + s.demo">
              @defer (on viewport) {
                @switch (s.demo) {
                  @case ('sql-output') { <app-sql-output-demo /> }
                  @case ('form-errors') { <app-form-error-demo /> }
                }
              } @placeholder {
                <div>
                  <p class="demo-badge">{{ 'demo.badge' | translate }}</p>
                  <h3 [id]="'demo-' + s.demo">{{ (s.demo === 'sql-output' ? 'demo.sql.title' : 'demo.form.title') | translate }}</h3>
                  <p>{{ 'demo.loading' | translate }}</p>
                </div>
              }
            </aside>
          }
        </section>
      }

      <nav class="chapter-pager" [attr.aria-label]="'chapter.pager' | translate">
        @if (prev(); as p) {
          <a [routerLink]="p.link" rel="prev"><span class="when">{{ p.label | translate }}</span> {{ p.title }}</a>
        }
        @if (section()) {
          <a [routerLink]="chapterLink()">{{ 'chapter.chapterOverview' | translate: { title: chapter().title } }}</a>
        } @else {
          <a [routerLink]="homeLink()">{{ 'chapter.overview' | translate }}</a>
        }
        @if (next(); as n) {
          <a [routerLink]="n.link" rel="next"><span class="when">{{ n.label | translate }}</span> {{ n.title }}</a>
        }
      </nav>
    </div>
  `,
})
export class ChapterPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly langs = inject(LangService);
  private readonly seo = inject(SeoService);
  private readonly announcer = inject(AnnouncerService);
  private readonly injector = inject(Injector);
  protected readonly prefs = inject(PrefsService);

  protected readonly platforms: PlatformFilter[] = ['all', 'windows', 'linux', 'mac'];
  protected readonly interactive = signal(false);
  protected readonly openIds = signal(new Set<string>());
  private readonly cards = viewChildren(TipCard);

  private readonly chapterId = toSignal(this.route.data.pipe(map((d) => d['chapter'] as ChapterId)), {
    initialValue: this.route.snapshot.data['chapter'] as ChapterId,
  });
  private readonly sectionId = toSignal(this.route.data.pipe(map((d) => (d['section'] as string | undefined) ?? null)), {
    initialValue: (this.route.snapshot.data['section'] as string | undefined) ?? null,
  });
  private readonly fragment = toSignal(this.route.fragment, { initialValue: this.route.snapshot.fragment });

  protected readonly chapter = computed(() => this.langs.chapter(this.chapterId()));
  protected readonly index = computed(() => CHAPTER_ORDER.indexOf(this.chapterId()));
  protected readonly chapterCount = CHAPTER_ORDER.length;
  /** The chapter's sections have pages of their own; the chapter page is an overview. */
  protected readonly split = computed(() => this.chapter().sections.some((s) => s.id in SECTION_PAGES));
  /** The section this page shows on its own, if any. */
  protected readonly section = computed(() => this.chapter().sections.find((s) => s.id === this.sectionId()) ?? null);
  /** Sections rendered in full on this page. */
  protected readonly shown = computed<Section[]>(() => {
    const cur = this.section();
    if (cur) return [cur];
    return this.split() ? [] : this.chapter().sections;
  });
  private readonly allTips = computed(() => this.shown().flatMap((s) => s.tips));
  protected readonly totalCount = computed(() => this.allTips().length);
  protected readonly visibleCount = computed(() => this.allTips().filter((t) => this.visible(t)).length);
  protected readonly allOpen = computed(() => {
    const v = this.allTips().filter((t) => this.visible(t));
    return v.length > 0 && v.every((t) => this.openIds().has(t.id));
  });
  protected readonly homeLink = computed(() => link(this.langs.lang(), 'journey'));
  protected readonly chapterLink = computed(() => link(this.langs.lang(), this.chapterId()));
  protected readonly prev = computed(() => this.neighbour(-1));
  protected readonly next = computed(() => this.neighbour(1));

  constructor() {
    effect(() => {
      const lang = this.langs.lang();
      const ch = this.chapter();
      const cur = this.section();
      if (cur) {
        const page = pageOfSection(ch.id, cur.id);
        this.seo.set(lang, page, `${cur.title} | ${ch.title} | Martin Jurk`, stripHtml(cur.story[0] ?? '').slice(0, 155) + '…');
      } else {
        this.seo.set(lang, ch.id, `${ch.title} | ${this.langs.t('nav.journey')} | Martin Jurk`, ch.short + ' ' + stripHtml(ch.lead).slice(0, 120) + '…');
      }
    });

    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      afterNextRender(() => {
        this.prefs.restore();
        this.interactive.set(true);
      });
      // Old deep links to the overview (#lehrjahr-1, #tip-…) move to the page that now shows them.
      effect(() => {
        const id = this.fragment();
        if (!id || !this.split() || this.section()) return;
        const target = this.chapter().sections.find((s) => s.id === id || s.tips.some((t) => t.id === id));
        if (!target) return;
        const page = pageOfSection(this.chapterId(), target.id);
        untracked(() => this.router.navigate([link(this.langs.lang(), page)], {
          fragment: id === target.id ? undefined : id,
          replaceUrl: true,
        }));
      });
      // Deep link to a tip (#tip-…): open it, make sure the filter shows it, focus it.
      effect(() => {
        const id = this.fragment();
        if (!id || !id.startsWith('tip-')) return;
        const tip = this.allTips().find((t) => t.id === id);
        if (!tip) return;
        untracked(() => {
          if (!this.visible(tip)) this.prefs.setPlatform('all');
          this.setOpen(id, true);
          afterNextRender(() => {
            const card = this.cards().find((c) => c.tip().id === id);
            card?.focusSummary();
          }, { injector: this.injector });
        });
      });
    }
  }

  protected visible(tip: Tip): boolean {
    const f = this.prefs.platform();
    return f === 'all' || tip.platform === 'both' || tip.platform === f;
  }

  protected setOpen(id: string, open: boolean): void {
    const next = new Set(this.openIds());
    if (open) next.add(id);
    else next.delete(id);
    this.openIds.set(next);
  }

  protected toggleAll(): void {
    const open = !this.allOpen();
    const next = new Set(this.openIds());
    for (const t of this.allTips()) {
      if (!this.visible(t)) continue;
      if (open) next.add(t.id);
      else next.delete(t.id);
    }
    this.openIds.set(next);
  }

  protected setPlatform(p: PlatformFilter): void {
    this.prefs.setPlatform(p);
    this.announcer.announce(this.langs.t('toolbar.shown', { n: this.visibleCount(), total: this.totalCount() }));
  }

  protected sectionLink(s: Section): string {
    return link(this.langs.lang(), pageOfSection(this.chapterId(), s.id));
  }

  private neighbour(delta: number): { link: string; title: string; label: string } | null {
    const lang = this.langs.lang();
    const cur = this.section();
    if (cur) {
      const sections = this.chapter().sections;
      const s = sections[sections.indexOf(cur) + delta];
      if (s) {
        return {
          link: link(lang, pageOfSection(this.chapterId(), s.id)),
          title: s.title,
          label: delta < 0 ? 'chapter.prevSection' : 'chapter.nextSection',
        };
      }
    }
    const id = CHAPTER_ORDER[this.index() + delta];
    if (!id) return null;
    return {
      link: link(lang, id as PageKey),
      title: this.langs.chapter(id).title,
      label: delta < 0 ? 'chapter.prev' : 'chapter.next',
    };
  }
}
