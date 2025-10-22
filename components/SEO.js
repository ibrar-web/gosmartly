import Head from 'next/head';

export default function SEO({
  title = 'GoSmartly - Discover Free AI Tools',
  description = 'Explore a curated collection of free AI tools for writing, image generation, and productivity.',
  canonical = 'https://gosmartly.com',
  ogImage = 'https://gosmartly.com/og-image.png',
  ogType = 'website',
  twitterHandle = '@gosmartly',
  children,
}) {
  const fullTitle = title.includes('GoSmartly') ? title : `${title} | GoSmartly`;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />

      {/* Open Graph Tags */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="GoSmartly" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content={twitterHandle} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/favicon.ico" />

      {/* Additional children (for page-specific tags) */}
      {children}
    </Head>
  );
}

