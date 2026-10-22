import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { content, type MetaContent } from "./src/i18n/content";
import { servicePages } from "./src/i18n/servicePages";
import { SERVICE_ORDER, SERVICE_PATHS } from "./src/config/routes";

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function withMeta(html: string, meta: MetaContent): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`);
}

/**
 * Emits one HTML entry per service route (plus 404.html) so static hosts serve real URLs and
 * crawlers get each page's own title and description before the app renders. Spanish is the default.
 */
function staticRoutes(): Plugin {
  return {
    name: "lumen-static-routes",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const entry = bundle["index.html"];
      if (!entry || entry.type !== "asset") {
        this.error("index.html was not found in the bundle; service routes cannot be generated.");
      }
      const template = String(entry.source);
      entry.source = withMeta(template, content.es.meta);
      for (const id of SERVICE_ORDER) {
        this.emitFile({
          type: "asset",
          fileName: `${SERVICE_PATHS[id].slice(1)}/index.html`,
          source: withMeta(template, servicePages.es[id].meta),
        });
      }
      this.emitFile({ type: "asset", fileName: "404.html", source: withMeta(template, content.es.notFound.meta) });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutes()],
});
