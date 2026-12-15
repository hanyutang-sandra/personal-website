import Head from 'next/head';
import { absoluteUrl, site } from '@/config/site';

function serializeStructuredData(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function Seo({ page, image = site.image, structuredData, noIndex = false }) {
  const canonicalUrl = absoluteUrl(page.path);
  const imageUrl = absoluteUrl(image);

  return (
    <Head>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="author" content={site.name} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="icon" href="/favicon.png" type="image/png" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={`${site.name} Portfolio`} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={`${site.name} portfolio`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={imageUrl} />

      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }}
        />
      ) : null}
    </Head>
  );
}

export default Seo;
