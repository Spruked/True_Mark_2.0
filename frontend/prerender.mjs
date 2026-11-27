// Renders every route to its own static HTML file so each page has a real URL
// that crawlers can read without running JavaScript.
//   SITE_URL=https://your-domain npm run build
// SITE_URL sets canonical URLs and the sitemap. Without it, both are skipped.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const { ROUTES, SITE_NAME } = await import(pathToFileURL(path.join(root, "src", "routes.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function headTags(route, { noindex = false } = {}) {
  const tags = [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}" />`,
    `<meta property="og:site_name" content="${escape(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:type" content="website" />`,
  ];
  if (noindex) tags.push(`<meta name="robots" content="noindex" />`);
  if (siteUrl && !noindex) {
    const url = siteUrl + (route.path === "/" ? "/" : route.path);
    tags.push(`<link rel="canonical" href="${escape(url)}" />`, `<meta property="og:url" content="${escape(url)}" />`);
  }
  if (route.path === "/") {
    const org = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      parentOrganization: { "@type": "Organization", name: "Pro Prime Series AI LLC" },
      ...(siteUrl ? { url: siteUrl + "/" } : {}),
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(org)}</script>`);
  }
  return tags.join("\n    ");
}

function write(file, route, url, options) {
  const html = template.replace("<!--head-tags-->", headTags(route, options)).replace("<!--app-html-->", render(url));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

for (const route of ROUTES) {
  const file = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path.slice(1), "index.html");
  write(file, route, route.path);
}
write(path.join(dist, "404.html"), {
  path: "/404",
  title: `Page not found | ${SITE_NAME}`,
  description: "This page doesn't exist.",
}, "/__not-found__", { noindex: true });

const robots = ["User-agent: *", "Allow: /", "Disallow: /api/"];
if (siteUrl) {
  const urls = ROUTES.map((r) => `  <url><loc>${siteUrl}${r.path === "/" ? "/" : r.path}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
} else {
  console.warn("SITE_URL not set: canonical URLs and sitemap.xml were not generated.");
}
fs.writeFileSync(path.join(dist, "robots.txt"), robots.join("\n") + "\n");
console.log(`Prerendered ${ROUTES.length} pages and 404.html`);
