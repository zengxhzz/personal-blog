import { cp, lstat, mkdir, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = await realpath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const githubBase = 'https://zengxhzz.github.io/personal-blog/';
const deployment = process.env.CF_PAGES_URL ? new URL(process.env.CF_PAGES_URL) : null;
const configuredSite = process.env.PORTFOLIO_SITE_URL ? new URL(process.env.PORTFOLIO_SITE_URL) : null;

if (deployment && (deployment.protocol !== 'https:' || !deployment.hostname.endsWith('.pages.dev'))) {
  throw new Error('CF_PAGES_URL must be an HTTPS Cloudflare Pages URL.');
}
if (configuredSite && (configuredSite.protocol !== 'https:' || configuredSite.href !== `${configuredSite.origin}/`)) {
  throw new Error('PORTFOLIO_SITE_URL must be an HTTPS origin without a path.');
}

// Pages publishes builds at a unique URL. Metadata points to the stable project URL.
const pagesBase = deployment ? `https://${deployment.hostname.split('.').slice(-3).join('.')}/` : githubBase;
const siteBase = configuredSite?.href ?? pagesBase;
const projects = await readdir(join(root, 'projects'), { withFileTypes: true });
const pages = ['about.html', ...projects
  .filter((file) => file.isFile() && file.name.endsWith('.html'))
  .map((file) => `projects/${file.name}`)];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
if (existingOutput && !existingOutput.isDirectory()) {
  throw new Error('The dist path must be a regular directory.');
}
await rm(output, { recursive: true, force: true });

for (const path of ['index.html', '404.html', 'sitemap.xml', ...pages]) {
  let content = await readFile(join(root, path), 'utf8');
  if (siteBase !== githubBase) {
    for (const page of pages) {
      content = content.replaceAll(githubBase + page, siteBase + page.slice(0, -'.html'.length));
    }
    content = content.replaceAll(githubBase, siteBase);
  }
  if (path === '404.html') content = content.replaceAll('href="/personal-blog/', 'href="/');

  const destination = join(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, content);
}

await cp(join(root, 'assets'), join(output, 'assets'), { recursive: true });
await cp(join(root, 'docs/previews'), join(output, 'docs/previews'), { recursive: true });
console.log('Cloudflare site files built in dist.');
