import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';

const siteConfig = {
  siteUrl: 'https://rishikesh-singh.cv',
  title: 'Rishikesh Singh Portfolio | Full Stack & AI Developer',
  description:
    'Official portfolio of Rishikesh Singh (Rishikesh) — Full Stack & AI Developer building React, Node.js, Python, and LLM systems. Explore projects, research, and resume.',
  keywords:
    'Rishikesh portfolio, Rishikesh Singh portfolio, Rishikesh Singh, rishikesh-singh.cv, full stack developer portfolio, AI engineer portfolio, React developer, Node.js developer, Python developer, open source contributor',
  author: 'Rishikesh Singh',
  image: 'https://rishikesh-singh.cv/og-image.png',
  imageAlt: 'Rishikesh Singh Full Stack and AI Developer Portfolio preview',
  twitterHandle: '@Rishike7157746',
  sameAs: [
    'https://github.com/rishi919-rgb',
    'https://www.linkedin.com/in/rishikesh-singh-45661428a/',
    'https://x.com/Rishike7157746',
    'https://www.instagram.com/_rishikesh_singh__',
    'https://leetcode.com/u/rishi919/',
    'https://youtube.com/@rishikesh919',
  ],
  email: 'rishikesh.singhges@gmail.com',
};

const projectMeta = {
  drishti: {
    name: 'Drishti — The Third Eye',
    title: 'Drishti - The Third Eye | Rishikesh Singh Portfolio',
    description:
      'Case study for Drishti, an AI visual assistant built by Rishikesh Singh focused on computer vision (YOLOv8, TensorFlow.js), scene understanding, and accessibility.',
  },
  fasalrakshak: {
    name: 'FasalRakshak AI',
    title: 'FasalRakshak AI | Rishikesh Singh Portfolio',
    description:
      'Case study for FasalRakshak AI by Rishikesh Singh, an agricultural intelligence platform combining React, Node.js, MongoDB, and AI crop pathology.',
  },
  devmind: {
    name: 'DevMind (Continuum)',
    title: 'DevMind (Continuum) | Rishikesh Singh Portfolio',
    description:
      'Case study for DevMind (Continuum) by Rishikesh Singh, a self-healing AI engineering agent leveraging Hindsight memory and cascadeflow runtime model routing.',
  },
  'intervue-ai': {
    name: 'InterVue AI',
    title: 'InterVue AI | Rishikesh Singh Portfolio',
    description:
      'Case study for InterVue AI by Rishikesh Singh, an interactive real-time AI mock interview platform built with Next.js 14, TypeScript, WebRTC, and Groq LLM.',
  },
  truthstorm: {
    name: 'TruthStorm AI',
    title: 'TruthStorm AI | Rishikesh Singh Portfolio',
    description:
      'Case study for TruthStorm AI by Rishikesh Singh, a misinformation analysis and digital forensics platform with multimodal Gemini verification workflows.',
  },
  'debate-ai': {
    name: 'Debate AI',
    title: 'Debate AI | Rishikesh Singh Portfolio',
    description:
      'Case study for Debate AI by Rishikesh Singh, an LLM-powered academic debate moderator for rhetoric feedback, logic scoring, and fallacy detection.',
  },
  'movie-explorer': {
    name: 'Movie Explorer',
    title: 'Movie Explorer | Rishikesh Singh Portfolio',
    description:
      'Case study for Movie Explorer by Rishikesh Singh, a React 19 media discovery app with predictive search and TMDB API integration.',
  },
};

function SEO() {
  const location = useLocation();
  const path = location.pathname || '/';
  const projectId = path.startsWith('/project/') ? path.replace('/project/', '').replace(/\/+$/, '') : null;
  const activeProject = projectId ? projectMeta[projectId] : null;
  const pageTitle = activeProject?.title || siteConfig.title;
  const pageDescription = activeProject?.description || siteConfig.description;
  const canonicalUrl = `${siteConfig.siteUrl}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
  const pageType = activeProject ? 'article' : 'website';

  useEffect(() => {
    const staticScript = document.getElementById('static-jsonld');
    if (staticScript) {
      staticScript.remove();
    }
  }, []);

  const graph = [
    {
      '@type': 'Person',
      '@id': `${siteConfig.siteUrl}/#person`,
      name: siteConfig.author,
      givenName: 'Rishikesh',
      familyName: 'Singh',
      alternateName: ['Rishikesh', 'Rishikesh Portfolio', 'rishi919', 'rishi919-rgb'],
      url: `${siteConfig.siteUrl}/`,
      image: siteConfig.image,
      jobTitle: 'Full Stack & AI Developer',
      email: `mailto:${siteConfig.email}`,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Swaminarayan University',
      },
      sameAs: siteConfig.sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      url: `${siteConfig.siteUrl}/`,
      name: 'Rishikesh Singh Portfolio',
      alternateName: ['Rishikesh Portfolio', 'Rishikesh Singh', 'rishikesh-singh.cv'],
      description: siteConfig.description,
      publisher: {
        '@id': `${siteConfig.siteUrl}/#person`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': activeProject ? 'WebPage' : 'ProfilePage',
      '@id': `${canonicalUrl}#page`,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: {
        '@id': `${siteConfig.siteUrl}/#website`,
      },
      mainEntity: {
        '@id': `${siteConfig.siteUrl}/#person`,
      },
      about: {
        '@id': `${siteConfig.siteUrl}/#person`,
      },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: siteConfig.image,
        width: 1200,
        height: 630,
      },
    },
  ];

  if (activeProject) {
    graph.push(
      {
        '@type': 'SoftwareApplication',
        name: activeProject.name,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        description: activeProject.description,
        url: canonicalUrl,
        author: {
          '@id': `${siteConfig.siteUrl}/#person`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Rishikesh Singh Portfolio',
            item: `${siteConfig.siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: activeProject.name,
            item: canonicalUrl,
          },
        ],
      }
    );
  }

  const pageStructuredData = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta charSet="utf-8" />
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={siteConfig.keywords} />
      <meta name="author" content={siteConfig.author} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="theme-color" content="#06131f" />
      <meta name="referrer" content="strict-origin-when-cross-origin" />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={pageType} />
      <meta property="og:site_name" content="Rishikesh Singh Portfolio" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={siteConfig.image} />
      <meta property="og:image:secure_url" content={siteConfig.image} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={siteConfig.imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />
      <meta name="twitter:creator" content={siteConfig.twitterHandle} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={siteConfig.image} />
      <meta name="twitter:image:alt" content={siteConfig.imageAlt} />

      <script type="application/ld+json">{JSON.stringify(pageStructuredData)}</script>
    </Helmet>
  );
}

export default SEO;
