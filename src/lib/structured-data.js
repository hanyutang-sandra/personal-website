import { absoluteUrl, projects, site } from '@/config/site';

export const personId = `${absoluteUrl('/about')}#person`;

export const personStructuredData = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: absoluteUrl('/about'),
  image: absoluteUrl(site.image),
  jobTitle: 'Senior Software Engineer',
  sameAs: [site.linkedIn, site.github, site.blog],
  knowsAbout: [
    'iOS development',
    'Swift',
    'SwiftUI',
    'cross-platform product development',
    'accessibility',
    'privacy-preserving analytics',
  ],
};

export function homeStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personStructuredData,
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl('/')}#portfolio`,
        url: absoluteUrl('/'),
        name: 'Hanyu Tang - Software Engineer Portfolio',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: project.title,
            url: absoluteUrl(project.path),
          })),
        },
      },
    ],
  };
}

export function profileStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${absoluteUrl('/about')}#profile`,
    url: absoluteUrl('/about'),
    mainEntity: personStructuredData,
  };
}

export function projectStructuredData(project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(project.path)}#case-study`,
    url: absoluteUrl(project.path),
    headline: project.title,
    description: project.description,
    author: personStructuredData,
    about: project.organization
      ? { '@type': 'Organization', name: project.organization }
      : { '@type': 'Thing', name: 'Software projects' },
  };
}
