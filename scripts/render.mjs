import { mkdir, readFile, writeFile } from "node:fs/promises";
import { paths, render } from "../node_modules/.site-render/prerender.js";

const origin = new URL(process.env.SITE_URL || process.env.URL || "https://ai-project-consultancy.netlify.app").origin;
const template = await readFile("dist/index.html", "utf8");
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const urls = [];

async function generate(path, lang, missing = false) {
  const { seo, body } = render(path, lang, origin);
  const tags = missing ? '<meta name="robots" content="noindex">' : `
    <link rel="canonical" href="${seo.url}">
    <link rel="alternate" hreflang="es" href="${seo.alternates.es}">
    <link rel="alternate" hreflang="en" href="${seo.alternates.en}">
    <meta property="og:url" content="${seo.url}">
    <script type="application/ld+json">${JSON.stringify(seo.schema).replaceAll("<", "\\u003c")}</script>`;
  const html = template.replace('lang="es"', `lang="${lang}"`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(seo.title)}</title>`)
    .replace(/(property="og:title"\s+content=")[^"]*/, `$1${escape(seo.title)}`)
    .replace(/((?:name="description"|property="og:description")\s+content=")[^"]*/g, `$1${escape(seo.description)}`)
    .replace('content="/favicon.svg"', `content="${origin}/share-${lang}.png"`)
    .replace('content="es_MX"', `content="${lang === "es" ? "es_MX" : "en_US"}"`)
    .replace('alternate" content="en_US"', `alternate" content="${lang === "es" ? "en_US" : "es_MX"}"`)
    .replace("</head>", () => `${tags}
    <noscript><style>#root [style*="opacity:0"]{opacity:1!important;filter:none!important;transform:none!important}form,button{display:none!important}</style></noscript>
  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (missing) return writeFile("dist/404.html", html);
  urls.push(seo.url);
  const dir = "dist" + new URL(seo.url).pathname;
  await mkdir(dir, { recursive: true });
  await writeFile(dir + "index.html", html);
}

for (const lang of ["es", "en"]) {
  for (const path of paths) await generate((lang === "en" ? "/en" : "") + path, lang);
}
await generate("/404.html", "es", true);
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>\n`);
const robots = await readFile("public/robots.txt", "utf8");
await writeFile("dist/robots.txt", robots.trim() + "\nSitemap: " + origin + "/sitemap.xml\n");
