import { ChapterId, Lang } from './model';

/** Pages of their own for single sections of a chapter (the apprenticeship years). */
export type SectionPageKey = 'year1' | 'year2' | 'year3';
export type PageKey = 'work' | 'coaching' | 'journey' | ChapterId | SectionPageKey | 'search';

/**
 * URL path (without leading slash, relative to the base href) of every page.
 * English lives at the root, German under /de/.
 */
export const PATHS: Record<Lang, Record<PageKey, string>> = {
  de: {
    work: 'de',
    coaching: 'de/coaching',
    journey: 'de/weg',
    quikstep: 'de/weg/quikstep',
    training: 'de/weg/ausbildung',
    year1: 'de/weg/ausbildung/lehrjahr-1',
    year2: 'de/weg/ausbildung/lehrjahr-2',
    year3: 'de/weg/ausbildung/lehrjahr-3',
    dkfz: 'de/weg/dkfz',
    search: 'de/suche',
  },
  en: {
    work: '',
    coaching: 'coaching',
    journey: 'journey',
    quikstep: 'journey/quikstep',
    training: 'journey/apprenticeship',
    year1: 'journey/apprenticeship/year-1',
    year2: 'journey/apprenticeship/year-2',
    year3: 'journey/apprenticeship/year-3',
    dkfz: 'journey/dkfz',
    search: 'search',
  },
};

export const CHAPTER_ORDER: ChapterId[] = ['quikstep', 'training', 'dkfz'];

/**
 * Sections that have a page of their own (section id → page). Their chapter
 * page becomes an overview that links to them.
 */
export const SECTION_PAGES: Readonly<Record<string, SectionPageKey>> = {
  'lehrjahr-1': 'year1',
  'lehrjahr-2': 'year2',
  'lehrjahr-3': 'year3',
};

/** The page a section of a chapter is shown on. */
export function pageOfSection(chapter: ChapterId, sectionId: string): PageKey {
  return SECTION_PAGES[sectionId] ?? chapter;
}

/** The top-level section a page belongs to, for the active state in the navigation. */
export function sectionOf(page: PageKey): 'work' | 'coaching' | 'journey' | 'search' {
  if (page === 'work' || page === 'coaching' || page === 'search') return page;
  return 'journey';
}

/** Router link (absolute within the app) for a page. */
export function link(lang: Lang, page: PageKey): string {
  return '/' + PATHS[lang][page];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'de' ? 'en' : 'de';
}

