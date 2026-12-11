// Pre-renders every route of the React app into static HTML after `vite build`,
// so AI assistants, search engines and link previews can read the real page
// content without executing JavaScript. Also generates sitemap.xml and llms.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const siteUrl = (process.env.URL || 'https://craftedweb-studio.netlify.app').replace(/\/$/, '');

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const vite = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { render, ROUTES, data } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const { SITE_CONFIG, SERVICES, SHOWCASE_PROJECTS, FULLPAGE_PROJECTS, FAQ_ITEMS } = data;
  const brand = `${SITE_CONFIG.brandName} Studio`;

  const META = {
    '/': {
      title: `${brand} — ${SITE_CONFIG.designerRole}`,
      description:
        'Professional Website Designer & E-Commerce Specialist crafting high-converting Wix, Squarespace, Shopify, and WordPress websites.',
    },
    '/services': {
      title: `Services — Wix, Squarespace, Shopify & WordPress Websites | ${brand}`,
      description:
        'Custom website design and e-commerce builds on Wix & Wix Studio, Squarespace, Shopify, and WordPress — mobile-first, fast, and built to convert.',
    },
    '/portfolio': {
      title: `Portfolio — Website & E-Commerce Projects | ${brand}`,
      description:
        'Selected website and online store projects built on Wix, Squarespace, Shopify, and WordPress by CraftedWeb Studio.',
    },
    '/about': {
      title: `About ${SITE_CONFIG.designerName} | ${brand}`,
      description: SITE_CONFIG.founderBio,
    },
  };

  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

  for (const route of ROUTES) {
    const meta = META[route];
    const url = `${siteUrl}${route === '/' ? '/' : route}`;
    const appHtml = render(route);

    let html = template
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${escapeHtml(meta.description)}" />`,
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/,
        `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/,
        `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
      )
      .replace(
        '</head>',
        `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta name="robots" content="index, follow" />\n  </head>`,
      );

    const outFile = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    console.log(`prerendered ${route} -> ${path.relative(root, outFile)}`);
  }

  // sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ROUTES.map(
      (r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod></url>`,
    ).join('\n') +
    '\n</urlset>\n';
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

  // llms.txt — a plain-text summary for AI assistants (https://llmstxt.org)
  const projects = [...SHOWCASE_PROJECTS, ...FULLPAGE_PROJECTS];
  const llms = [
    `# ${brand}`,
    '',
    `> ${SITE_CONFIG.designerName} — ${SITE_CONFIG.designerRole}. ${SITE_CONFIG.founderBio}`,
    '',
    ...SITE_CONFIG.founderStory,
    '',
    '## Pages',
    '',
    ...ROUTES.map((r) => `- [${META[r].title}](${siteUrl}${r}): ${META[r].description}`),
    '',
    '## Services',
    '',
    ...SERVICES.map(
      (s) => `- **${s.title}** (${s.platform}): ${s.description}${s.deliverables?.length ? ` Deliverables: ${s.deliverables.join(', ')}.` : ''}`,
    ),
    '',
    '## Portfolio',
    '',
    ...projects.map((p) => `- **${p.title}** (${p.platform}, ${p.category}): ${p.description}`),
    '',
    '## FAQ',
    '',
    ...FAQ_ITEMS.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    '## Contact',
    '',
    `- Email: ${SITE_CONFIG.contactEmail}`,
    `- WhatsApp: ${SITE_CONFIG.whatsappDisplay} (${SITE_CONFIG.whatsappUrl})`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
  console.log('generated sitemap.xml and llms.txt');
} finally {
  await vite.close();
}
