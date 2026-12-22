export const journalName = 'Bangladesh Journal of Physical Medicine and Rehabilitation';
export const journalPublisher = 'Bangladesh Society of Physical Medicine and Rehabilitation';

export function journalSiteUrl(value: string): string {
  return new URL(value || 'https://bspmr.org').origin;
}

export function journalDescription(value?: string | null, fallback = ''): string {
  const text = (value || fallback).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

export function journalJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function journalIssueSchema(issue: any, origin: string) {
  const url = `${origin}/journal/${issue.slug}`;
  const periodical = { '@type': 'Periodical', '@id': `${origin}/journal#periodical`, name: journalName, url: `${origin}/journal`, publisher: { '@type': 'Organization', name: journalPublisher, url: origin } };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'PublicationIssue', '@id': `${url}#issue`, name: `${issue.title} (${issue.year}) | BJPMR`, url,
        description: issue.description || undefined, issueNumber: issue.number,
        datePublished: issue.published_at || undefined, dateModified: issue.updated_at || undefined,
        image: issue.cover_image || undefined, inLanguage: 'en',
        isPartOf: { '@type': 'PublicationVolume', volumeNumber: issue.volume, isPartOf: periodical },
        encoding: issue.full_pdf ? { '@type': 'MediaObject', contentUrl: issue.full_pdf, encodingFormat: 'application/pdf' } : undefined,
        hasPart: (issue.articles || []).map((article: any) => ({
          '@type': 'ScholarlyArticle', '@id': `${url}#article-${article.id}`, url: `${url}#article-${article.id}`,
          headline: article.title, name: article.title, articleSection: article.category,
          author: article.authors ? article.authors.split(',').map((name: string) => ({ '@type': 'Person', name: name.trim() })).filter((author: any) => author.name) : undefined,
          pageStart: article.page_start || undefined, pageEnd: article.page_end || undefined,
          datePublished: issue.published_at || undefined, isPartOf: { '@id': `${url}#issue` },
          encoding: article.pdf ? { '@type': 'MediaObject', contentUrl: article.pdf, encodingFormat: 'application/pdf' } : undefined,
        })),
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Journal', item: `${origin}/journal` },
        { '@type': 'ListItem', position: 2, name: `${issue.title} (${issue.year})`, item: url },
      ] },
    ],
  };
}
