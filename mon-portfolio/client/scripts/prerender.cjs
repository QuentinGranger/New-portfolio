process.env.NODE_ENV = "production";
require("./load-source.cjs");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom/server");
const { ArcadeSite } = require("../src/App");
const {
  SITE_URL,
  getMetadata,
  indexablePaths,
  safeJson,
} = require("../src/seo/metadata");
const build = path.resolve(__dirname, "../build");
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
if (!/<!--!?\s*SEO_START/.test(template))
  throw new Error("Les balises SEO du modèle sont absentes.");
function head(data) {
  return `<!-- SEO_START -->
<title>${escape(data.title)}</title>
<meta name="description" content="${escape(data.description)}" />
<meta name="robots" content="${data.robots}" />
<link rel="canonical" href="${escape(data.url)}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="fr_FR" />
<meta property="og:site_name" content="Quentin Savigny — Portfolio" />
<meta name="twitter:card" content="summary_large_image" />
${Object.entries({
  title: data.title,
  description: data.description,
  url: data.url,
  image: data.image,
})
  .map(
    ([key, value]) =>
      `<meta property="og:${key}" content="${escape(value)}" /><meta name="twitter:${key}" content="${escape(value)}" />`,
  )
  .join("\n")}
<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Quentin Savigny — Direction artistique, motion design et développement web à Paris" />
<meta name="twitter:image:alt" content="Quentin Savigny — Portfolio créatif à Paris" />
<script id="portfolio-schema" type="application/ld+json">${safeJson(data.schema)}</script>
<!-- SEO_END -->`;
}
for (const route of [...indexablePaths, "/404"]) {
  const content = renderToString(
    React.createElement(
      StaticRouter,
      { location: route },
      React.createElement(ArcadeSite),
    ),
  );
  const html = template
    .replace(
      /<!--!?\s*SEO_START\s*-->[\s\S]*?<!--!?\s*SEO_END\s*-->/,
      head(getMetadata(route)),
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered="${route}">${content}</div>`,
    );
  if (!html.includes("data-prerendered="))
    throw new Error("Le point d’insertion du pré-rendu est absent.");
  const filename = path.join(
    build,
    route === "/" ? "index.html" : `${route.slice(1)}.html`,
  );
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  fs.writeFileSync(filename, html);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexablePaths.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join("\n")}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
for (const directory of ["public", "build"]) {
  fs.writeFileSync(
    path.resolve(__dirname, "..", directory, "sitemap.xml"),
    sitemap,
  );
  fs.writeFileSync(
    path.resolve(__dirname, "..", directory, "robots.txt"),
    robots,
  );
}
console.log(
  `${indexablePaths.length} pages indexables et une page 404 pré-rendues, sitemap généré.`,
);
