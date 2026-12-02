import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

const SITE_URL = 'https://rishikesh-singh.cv';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const projects = [
  {
    id: 'drishti',
    name: 'Drishti — The Third Eye',
    title: 'Drishti - The Third Eye | Rishikesh Singh Portfolio',
    description:
      'Case study for Drishti, an AI visual assistant built by Rishikesh Singh focused on computer vision (YOLOv8, TensorFlow.js), scene understanding, and accessibility.',
    repo: 'https://github.com/rishi919-rgb/Drishti',
    stack: 'TensorFlow.js, Gemini AI, TypeScript, YOLOv8',
  },
  {
    id: 'fasalrakshak',
    name: 'FasalRakshak AI',
    title: 'FasalRakshak AI | Rishikesh Singh Portfolio',
    description:
      'Case study for FasalRakshak AI by Rishikesh Singh, an agricultural intelligence platform combining React, Node.js, MongoDB, and AI crop pathology.',
    repo: 'https://github.com/kamleshchandela/fasalrakshak',
    stack: 'React, Node.js, MongoDB, Gemini AI',
  },
  {
    id: 'devmind',
    name: 'DevMind (Continuum)',
    title: 'DevMind (Continuum) | Rishikesh Singh Portfolio',
    description:
      'Case study for DevMind (Continuum) by Rishikesh Singh, a self-healing AI engineering agent leveraging Hindsight memory and cascadeflow runtime model routing.',
    repo: 'https://github.com/atulXdev/DevMind',
    stack: 'Node.js, TypeScript, Express, Supabase',
  },
  {
    id: 'intervue-ai',
    name: 'InterVue AI',
    title: 'InterVue AI | Rishikesh Singh Portfolio',
    description:
      'Case study for InterVue AI by Rishikesh Singh, an interactive real-time AI mock interview platform built with Next.js 14, TypeScript, WebRTC, and Groq LLM.',
    repo: 'https://github.com/kamleshchandela/intervue-ai',
    stack: 'Next.js 14, TypeScript, Tailwind CSS, Groq LLM',
  },
  {
    id: 'truthstorm',
    name: 'TruthStorm AI',
    title: 'TruthStorm AI | Rishikesh Singh Portfolio',
    description:
      'Case study for TruthStorm AI by Rishikesh Singh, a misinformation analysis and digital forensics platform with multimodal Gemini verification workflows.',
    repo: 'https://github.com/rishi919-rgb/truthstorm',
    stack: 'React 19, Gemini 1.5, MongoDB',
  },
  {
    id: 'debate-ai',
    name: 'Debate AI',
    title: 'Debate AI | Rishikesh Singh Portfolio',
    description:
      'Case study for Debate AI by Rishikesh Singh, an LLM-powered academic debate moderator for rhetoric feedback, logic scoring, and fallacy detection.',
    repo: 'https://github.com/rishi919-rgb/AssignmentsCG/tree/main/Debate%20AI',
    stack: 'OpenAI GPT-4, LangChain, FastAPI',
  },
  {
    id: 'movie-explorer',
    name: 'Movie Explorer',
    title: 'Movie Explorer | Rishikesh Singh Portfolio',
    description:
      'Case study for Movie Explorer by Rishikesh Singh, a React 19 media discovery app with predictive search and TMDB API integration.',
    repo: 'https://github.com/rishi919-rgb/AssignmentsCG/tree/main/MovieExplorer',
    stack: 'React 19, Tailwind CSS, TMDB API',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildProjectJsonLd(project, url) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Rishikesh Singh',
        alternateName: ['Rishikesh', 'Rishikesh Portfolio', 'rishi919'],
        url: `${SITE_URL}/`,
      },
      {
        '@type': 'SoftwareApplication',
        name: project.name,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        description: project.description,
        url,
        image: OG_IMAGE,
        author: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Rishikesh Singh Portfolio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: project.name, item: url },
        ],
      },
    ],
  };
  return JSON.stringify(data);
}

function main() {
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error(`Expected built HTML at ${baseHtmlPath}`);
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

  for (const project of projects) {
    const canonical = `${SITE_URL}/project/${project.id}`;
    const safeTitle = escapeHtml(project.title);
    const safeDesc = escapeHtml(project.description);

    let html = baseHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonical}" />`
    );
    html = html.replace(
      /<meta property="og:type" content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="article" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonical}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<script id="static-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="static-jsonld" type="application/ld+json">${buildProjectJsonLd(project, canonical)}</script>`
    );

    const projectBody = `
    <main class="ssr-shell">
      <header>
        <p><a href="/">← Back to Rishikesh Singh Portfolio</a></p>
        <h1>${escapeHtml(project.name)} — Rishikesh Singh Portfolio</h1>
        <p>${safeDesc}</p>
        <p><strong>Tech Stack:</strong> ${escapeHtml(project.stack)}</p>
        <p><a href="${escapeHtml(project.repo)}">View Source on GitHub</a></p>
      </header>
    </main>
  `;
    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/,
      `<div id="root">${projectBody}</div>\n  <script type="module"`
    );

    const targetDir = path.join(distDir, 'project', project.id);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }

  console.log(`Generated static SEO route HTML for ${projects.length} project pages.`);
}

main();
