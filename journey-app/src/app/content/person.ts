import { Lang } from './model';

/** Structured data (schema.org Person) for the start page, so search engines know who the site is about. */
export function personLd(lang: Lang, url: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Martin Jurk',
    url,
    jobTitle: 'Research Data Infrastructure Engineer',
    worksFor: {
      '@type': 'Organization',
      name: lang === 'de' ? 'Deutsches Krebsforschungszentrum (DKFZ)' : 'German Cancer Research Center (DKFZ)',
      url: 'https://www.dkfz.de',
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: lang === 'de' ? 'Fachinformatiker für Anwendungsentwicklung (IHK)' : 'IT specialist for application development (IHK)',
    },
    knowsAbout: ['Rust', 'Java', 'Spring Boot', 'Kubernetes', 'OAuth2', 'OpenID Connect', lang === 'de' ? 'Barrierefreiheit' : 'Accessibility', 'Screen readers'],
    sameAs: ['https://github.com/Martin1088', 'https://www.linkedin.com/in/martin-jurk-152a31358'],
  };
}
