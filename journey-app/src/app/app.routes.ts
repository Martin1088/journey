import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { Lang } from './content/model';
import { CHAPTER_ORDER, PATHS, SECTION_PAGES } from './content/paths';
import { CONTENT_DE } from './content/content.de';
import { LangService } from './shared/lang.service';
import { ChapterPage } from './pages/chapter.page';
import { CoachingPage } from './pages/coaching.page';
import { JourneyPage } from './pages/journey.page';
import { SearchPage } from './pages/search.page';
import { WorkPage } from './pages/work.page';

/** Switches ngx-translate and <html lang> before the page renders. */
const langResolver: ResolveFn<unknown> = (route) => inject(LangService).use(route.data['lang'] as Lang);

function routesFor(lang: Lang): Routes {
  const p = PATHS[lang];
  const data = { lang };
  const resolve = { l: langResolver };
  const pathMatch = 'full' as const;
  return [
    { path: p.work, component: WorkPage, data, resolve, pathMatch },
    { path: p.coaching, component: CoachingPage, data, resolve, pathMatch },
    { path: p.journey, component: JourneyPage, data, resolve, pathMatch },
    ...CHAPTER_ORDER.map((chapter) => ({ path: p[chapter], component: ChapterPage, data: { ...data, chapter }, resolve, pathMatch })),
    // A page of its own for every section listed in SECTION_PAGES (section ids are the same in both languages).
    ...CONTENT_DE.chapters.flatMap((ch) =>
      ch.sections.filter((s) => s.id in SECTION_PAGES).map((s) => ({
        path: p[SECTION_PAGES[s.id]],
        component: ChapterPage,
        data: { ...data, chapter: ch.id, section: s.id },
        resolve,
        pathMatch,
      })),
    ),
    { path: p.search, component: SearchPage, data, resolve, pathMatch },
  ];
}

export const routes: Routes = [...routesFor('de'), ...routesFor('en'), { path: '**', redirectTo: '' }];
