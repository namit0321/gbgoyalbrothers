// Writes every page of the site as its own HTML file after `vite build`,
// with its own title, description, share tags and Google data, plus
// sitemap.xml. Google can then read each product without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const serverDir = join(root, "dist-server");

const { render, allPaths, seoFor, headHtml, absoluteUrl, SITE_URL } = await import(
  pathToFileURL(join(serverDir, "entry-server.js")).href
);

const template = await readFile(join(dist, "index.html"), "utf8");
const START = "<!--seo-start-->";
const END = "<!--seo-end-->";
if (!template.includes(START) || !template.includes(END) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the SEO markers or the root element");
}

const paths = allPaths();
for (const path of paths) {
  const seo = seoFor(path);
  const appHtml = render(path);
  const html = template
    .replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}\n    ${headHtml(seo)}\n    ${END}`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const file = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const today = new Date().toISOString().slice(0, 10);
const priority = (path) =>
  path === "/" ? "1.0" : path === "/products" ? "0.9" : path.startsWith("/category/") ? "0.8" : path.startsWith("/products/") ? "0.7" : "0.5";
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .filter((path) => !seoFor(path).noindex)
  .map((path) => `  <url><loc>${absoluteUrl(path)}</loc><lastmod>${today}</lastmod><priority>${priority(path)}</priority></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages and wrote sitemap.xml`);
