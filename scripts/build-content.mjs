// Turns the CMS content files into data files the website reads.
// Runs automatically on every Netlify deploy (see netlify.toml), so anything
// published in the admin portal appears on the live site within about a minute.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const root = process.cwd();
const read = dir => {
  const p = join(root, 'content', dir);
  if (!existsSync(p)) return [];
  return readdirSync(p).filter(f => f.endsWith('.json')).map(f => {
    try { return { slug: basename(f, '.json'), ...JSON.parse(readFileSync(join(p, f), 'utf8')) }; }
    catch (e) { console.warn('Skipping invalid file', f, e.message); return null; }
  }).filter(Boolean);
};
const today = new Date().toISOString().slice(0, 10);
const byDate = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));

const careers = read('careers')
  .filter(j => (j.status || 'Open') === 'Open' && (!j.closing || String(j.closing).slice(0, 10) >= today))
  .sort(byDate);
const news = read('news').filter(n => n.draft !== true).sort(byDate);

mkdirSync(join(root, 'assets', 'data'), { recursive: true });
const banner = '/* Generated from the content/ folder by scripts/build-content.mjs. Do not edit by hand. */\n';
writeFileSync(join(root, 'assets', 'data', 'careers.js'), banner + 'window.CAREERS = ' + JSON.stringify(careers) + ';\n');
writeFileSync(join(root, 'assets', 'data', 'news.js'), banner + 'window.NEWS = ' + JSON.stringify(news) + ';\n');

// keep sitemap in step with published posts and jobs
const site = 'https://sensorise.net/';
const smPath = join(root, 'sitemap.xml');
if (existsSync(smPath)) {
  let sm = readFileSync(smPath, 'utf8').replace(/<url><loc>[^<]*\?(job|post)=[^<]*<\/loc>.*?<\/url>/g, '');
  const extra = [...careers.map(j => `careers.html?job=${encodeURIComponent(j.slug)}`), ...news.map(n => `media-insights.html?post=${encodeURIComponent(n.slug)}`)]
    .map(u => `<url><loc>${site}${u.replace(/&/g, '&amp;')}</loc><changefreq>weekly</changefreq><priority>0.6</priority></url>`).join('');
  writeFileSync(smPath, sm.replace('</urlset>', extra + '</urlset>'));
}
console.log(`Built ${careers.length} open job(s) and ${news.length} news post(s).`);
