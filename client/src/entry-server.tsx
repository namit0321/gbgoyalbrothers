/* eslint-disable react-refresh/only-export-components -- build-time file, never hot reloaded */
// Build-time entry: renders a page to HTML so Google can read it without
// running JavaScript. See scripts/prerender.mjs.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

export { allPaths, privatePaths, headHtml, seoFor, absoluteUrl, SITE_URL } from "./lib/seo";

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}
