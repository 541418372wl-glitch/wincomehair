import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { productCategories, products } from '../src/data/productCatalog.js';
import { productCategoryMeta } from '../src/data/productCategoryMeta.js';
import { productMeta } from '../src/data/productMeta.js';
import { selectedProducts } from '../src/data/selectedProductStyles.js';
import { industrySolutions } from '../src/data/industrySolutions.js';
import { pr66SourcingArticles } from '../src/data/pr66SourcingArticles.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const site = 'https://wincomehair.com';

const readProjectFile = (relativePath) => readFile(path.join(projectRoot, relativePath), 'utf8');
const readBuiltRoute = (route) => readFile(
  route === '/'
    ? path.join(distRoot, 'index.html')
    : path.join(distRoot, route.replace(/^\//, ''), 'index.html'),
  'utf8',
);

const [robots, builtRobots, llms, sitemap, template, standaloneOrganization] = await Promise.all([
  readProjectFile('public/robots.txt'),
  readProjectFile('dist/robots.txt'),
  readProjectFile('public/llms.txt'),
  readProjectFile('public/sitemap.xml'),
  readProjectFile('index.html'),
  readProjectFile('dist/structured-data.json').then(JSON.parse),
]);

const requiredCrawlerTokens = [
  'Googlebot',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'Pinterestbot',
  'Amazonbot',
  'DuckDuckBot',
  'Meta-ExternalAgent',
  'Google-Extended',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'CCBot',
  'anthropic-ai',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  '*',
];

assert.equal(builtRobots, robots, 'Built robots.txt must match the source rules');
const crawlerGroups = robots.toLowerCase().split(/\r?\n[ \t]*\r?\n/)
  .map(group => group.split(/\r?\n/).map(line => line.trim()));
for (const token of requiredCrawlerTokens) {
  const groups = crawlerGroups.filter(group => group.includes('user-agent: ' + token.toLowerCase()));
  assert.equal(groups.length, 1, 'robots.txt must have one exact group for ' + token);
  assert.ok(groups[0].includes('allow: /') && !groups[0].some(line => line.startsWith('disallow:')),
    'robots.txt must allow crawling for ' + token);
}
assert.ok(robots.split(/\r?\n/).includes('Sitemap: ' + site + '/sitemap.xml'), 'robots.txt must declare the canonical sitemap');

const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
const rendered = new Map(await Promise.all(sitemapRoutes.map(async route => [route, await readBuiltRoute(route)])));

const headMarkup = html => html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
const metaContent = (head, attribute, name) =>
  [...head.matchAll(new RegExp('<meta\\s+' + attribute + '="' + name + '"\\s+content="([^"]*)"\\s*/?>', 'gi'))]
    .map(([, content]) => content);
const escapeMetaContent = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const claim = metaContent(headMarkup(template), 'name', 'p:domain_verify');
assert.ok(claim.length === 1 && claim[0].trim(), 'Homepage source must declare one Pinterest claim tag');
for (const [route, html] of rendered) {
  const renderedClaim = metaContent(headMarkup(html), 'name', 'p:domain_verify');
  assert.ok(renderedClaim.length === 1 && renderedClaim[0] === claim[0],
    'Pinterest claim tag missing, duplicated or different from source: ' + route);
}

const approvedProfiles = [
  'https://www.linkedin.com/company/wincome-hair-accessories/',
  'https://www.facebook.com/61596749049723/',
  'https://www.pinterest.com/541418372wl/',
  'https://www.trustpilot.com/review/wincomehair.com',
  'https://www.crunchbase.com/organization/wincome-hair-accessories',
  'https://www.brownbook.net/business/56193163/wincome-hair-accessories',
].sort();

const home = rendered.get('/');
assert.ok(home, 'Sitemap must include the homepage');
const homeOrganization = JSON.parse(headMarkup(home).match(
  /<script type="application\/ld\+json" id="org-jsonld">([\s\S]*?)<\/script>/i,
)?.[1] || '{}');
for (const organization of [homeOrganization, standaloneOrganization]) {
  assert.equal(organization['@id'], site + '/#organization', 'Organization outputs must use the same stable entity ID');
  assert.ok(Array.isArray(organization.sameAs), 'Organization outputs must declare sameAs');
  assert.deepEqual([...organization.sameAs].sort(), approvedProfiles, 'Organization sameAs must match the approved public profiles');
}

const catalog = [
  ...products.map(({ id, category, image }) => ({ slug: id, category, image })),
  ...selectedProducts,
];
const sharePages = new Map();
for (const { slug, image } of catalog) {
  const meta = productMeta[slug];
  assert.ok(meta?.image === image, 'Product share image must match the catalog: ' + slug);
  sharePages.set('/products/' + slug, meta);
}
for (const { slug } of productCategories) {
  const meta = productCategoryMeta[slug];
  assert.ok(catalog.some(product => product.category === slug && product.image === meta?.image),
    'Category share image must represent a product in that category: ' + slug);
  sharePages.set('/products/category/' + slug, meta);
}
const buyerRoutes = Object.values(industrySolutions).map(solution => [solution.path, solution]);
const buyerGuideRoutes = pr66SourcingArticles.map(article => ['/blog/' + article.slug, article]);
for (const [route, meta] of [...buyerRoutes, ...buyerGuideRoutes]) sharePages.set(route, meta);

for (const [route, { image, imageAlt }] of sharePages) {
  assert.match(image, /^\/assets\/images\/[^?#]+\.(?:webp|png|jpe?g)$/i, 'Share image must be a local non-AVIF asset: ' + route);
  assert.ok(imageAlt?.trim(), 'Share image must have alternative text: ' + route);
  const html = rendered.get(route);
  assert.ok(html, 'Share image route missing from sitemap: ' + route);
  const head = headMarkup(html);
  const url = escapeMetaContent(site + image);
  const alt = escapeMetaContent(imageAlt);
  assert.deepEqual(metaContent(head, 'property', 'og:image'), [url], 'Wrong Open Graph image: ' + route);
  assert.deepEqual(metaContent(head, 'property', 'og:image:alt'), [alt], 'Wrong Open Graph image alt: ' + route);
  assert.deepEqual(metaContent(head, 'name', 'twitter:image'), [url], 'Wrong Twitter image: ' + route);
  assert.deepEqual(metaContent(head, 'name', 'twitter:image:alt'), [alt], 'Wrong Twitter image alt: ' + route);
  assert.deepEqual(metaContent(head, 'name', 'twitter:card'), ['summary_large_image'], 'Wrong Twitter card: ' + route);
  await Promise.all(['public', 'dist'].map(directory => access(path.join(projectRoot, directory, image.slice(1)))));
}

const llmsRoutes = [...llms.matchAll(/https:\/\/wincomehair\.com(\/[^\s)\]]*)?/g)]
  .map((match) => match[1] || '/')
  .map((route) => route.replace(/[.,;:]$/, ''));

assert.ok(llmsRoutes.length >= 20, 'llms.txt should expose primary company, product and buyer-guide URLs');
for (const [route] of [...buyerRoutes, ...buyerGuideRoutes]) {
  assert.ok(llmsRoutes.includes(route), 'llms.txt must include the buyer resource: ' + route);
}

for (const route of new Set(llmsRoutes)) {
  const canonical = site + route;
  assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'), 'llms.txt URL missing from sitemap: ' + canonical);
}

const manufacturerProfile = rendered.get('/manufacturer-profile');
const sourcing = rendered.get('/sourcing');
const citedArticle = rendered.get('/blog/best-claw-clips-fine-thin-hair');

assert.ok(home.includes(site + '/#organization'), 'Homepage must expose the stable Organization entity ID');
assert.ok(home.includes(site + '/#website'), 'Homepage must expose the stable WebSite entity ID');
assert.ok(llmsRoutes.includes('/manufacturer-profile'), 'llms.txt must link to the manufacturer profile');
assert.ok(manufacturerProfile.includes('ProfilePage'), 'Manufacturer profile must expose ProfilePage structured data');
assert.ok(manufacturerProfile.includes(site + '/#organization'), 'Manufacturer profile must reference the stable Organization entity');
assert.ok(manufacturerProfile.includes('Usually not the best fit'), 'Manufacturer profile must state both positive and negative buyer fit');
assert.ok(sourcing.includes('FAQPage'), 'Sourcing guide must expose its visible FAQ as structured data');
assert.ok(sourcing.includes(site + '/#organization'), 'Sourcing guide must reference the stable Organization entity');
assert.ok(citedArticle.includes('"citation"'), 'Research-backed article must expose source citations in structured data');
assert.ok(!/noindex/i.test(home + manufacturerProfile + sourcing + citedArticle), 'Core GEO routes must remain indexable');

console.log('AI discovery checks passed: ' + new Set(llmsRoutes).size + ' llms.txt URLs, '
  + requiredCrawlerTokens.length + ' crawler directives, ' + approvedProfiles.length + ' public entity profiles, '
  + sharePages.size + ' route-specific share images and ' + rendered.size + ' Pinterest claim tags verified');
