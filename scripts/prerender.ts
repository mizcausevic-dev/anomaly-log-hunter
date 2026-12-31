import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

import {
  renderAnomalyLane,
  renderDocs,
  renderNotFound,
  renderOverview,
  renderSourcePatterns,
  renderVerification
} from "../src/services/render";
import { anomalyLane, payload, sourcePatterns, summary, verification } from "../src/services/logHunterService";

const siteDir = join(process.cwd(), "site");

mkdirSync(siteDir, { recursive: true });

const routes = [
  { path: "index.html", content: renderOverview() },
  { path: "anomaly-lane/index.html", content: renderAnomalyLane() },
  { path: "source-patterns/index.html", content: renderSourcePatterns() },
  { path: "verification/index.html", content: renderVerification() },
  { path: "docs/index.html", content: renderDocs() },
  { path: "404.html", content: renderNotFound() }
];

for (const route of routes) {
  const output = join(siteDir, route.path);
  mkdirSync(join(output, ".."), { recursive: true });
  writeFileSync(output, route.content, "utf8");
}

const api: Record<string, unknown> = {
  "dashboard/summary": summary(),
  "anomaly-lane": anomalyLane(),
  "source-patterns": sourcePatterns(),
  verification: verification(),
  sample: payload()
};

for (const [name, value] of Object.entries(api)) {
  const output = join(siteDir, "api", `${name}.json`);
  mkdirSync(join(output, ".."), { recursive: true });
  writeFileSync(output, JSON.stringify(value, null, 2), "utf8");
}

writeFileSync(
  join(siteDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: https://anomaly.kineticgain.com/sitemap.xml\n`,
  "utf8"
);

writeFileSync(
  join(siteDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://anomaly.kineticgain.com/</loc></url>\n  <url><loc>https://anomaly.kineticgain.com/anomaly-lane/</loc></url>\n  <url><loc>https://anomaly.kineticgain.com/source-patterns/</loc></url>\n  <url><loc>https://anomaly.kineticgain.com/verification/</loc></url>\n  <url><loc>https://anomaly.kineticgain.com/docs/</loc></url>\n</urlset>\n`,
  "utf8"
);
