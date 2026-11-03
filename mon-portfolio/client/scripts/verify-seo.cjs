process.env.NODE_ENV = "production";
require("./load-source.cjs");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {
  getMetadata,
  indexablePaths,
  SITE_URL,
} = require("../src/seo/metadata");
const { projects } = require("../src/data/projects");
const directory = path.resolve(__dirname, "../build");
const titles = new Set();
const descriptions = new Set();
const encode = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
for (const route of [...indexablePaths, "/404"]) {
  const filename = path.join(
    directory,
    route === "/" ? "index.html" : `${route.slice(1)}.html`,
  );
  const html = fs.readFileSync(filename, "utf8");
  const data = getMetadata(route);
  assert.ok(
    html.includes(`<title>${encode(data.title)}</title>`),
    `${route}: titre unique dans le HTML brut`,
  );
  assert.ok(
    html.includes(`name="description" content="${encode(data.description)}"`),
    `${route}: description`,
  );
  assert.equal(
    (html.match(/rel="canonical"/g) || []).length,
    1,
    `${route}: une seule URL canonique`,
  );
  assert.ok(
    html.includes(`href="${data.url}"`),
    `${route}: URL canonique exacte`,
  );
  assert.equal(
    (html.match(/<h1[\s>]/g) || []).length,
    1,
    `${route}: un titre H1`,
  );
  assert.ok(
    html.includes(`<main`) && html.includes("data-prerendered="),
    `${route}: contenu HTML`,
  );
  const schema = html.match(
    /<script id="portfolio-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(schema, `${route}: JSON-LD présent`);
  const graph = JSON.parse(schema[1])["@graph"];
  if (route === "/404") {
    assert.ok(html.includes("noindex, follow"));
  } else {
    assert.ok(!titles.has(data.title), `${route}: titre non dupliqué`);
    titles.add(data.title);
    assert.ok(
      !descriptions.has(data.description),
      `${route}: description non dupliquée`,
    );
    descriptions.add(data.description);
    assert.ok(
      graph.some((item) => item["@type"] === "Person"),
      `${route}: auteur`,
    );
    assert.ok(html.includes("index, follow, max-image-preview:large"));
  }
  if (route.startsWith("/portfolio/")) {
    assert.ok(
      graph.some((item) => item["@type"] === "CreativeWork"),
      `${route}: projet structuré`,
    );
    assert.ok(html.includes("Fil d’Ariane"));
  }
}
const gallery = fs.readFileSync(path.join(directory, "portfolio.html"), "utf8");
const sitemap = fs.readFileSync(path.join(directory, "sitemap.xml"), "utf8");
for (const project of projects) {
  assert.ok(
    gallery.includes(`href="/portfolio/${project.id}"`),
    project.id + ": lien explorable",
  );
  assert.ok(
    sitemap.includes(`<loc>${SITE_URL}/portfolio/${project.id}</loc>`),
    project.id + ": sitemap",
  );
}
assert.equal((sitemap.match(/<loc>/g) || []).length, indexablePaths.length);
assert.ok(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].every(
    ([, url]) => !url.includes("?") && !url.endsWith("/404"),
  ),
);
assert.ok(
  fs
    .readFileSync(path.join(directory, "robots.txt"), "utf8")
    .includes(`${SITE_URL}/sitemap.xml`),
);
assert.ok(
  !getMetadata("/portfolio", "?filter=dev&utm_source=test").url.includes("?"),
);
assert.equal(
  getMetadata("/portfolio", "?project=sprite-index").url,
  `${SITE_URL}/portfolio/sprite-index`,
);
assert.ok(getMetadata("/portfolio/inexistant").notFound);
const image = fs.readFileSync(path.join(directory, "og/portfolio.png"));
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
console.log(
  `SEO validé : ${indexablePaths.length} pages, 35 liens de projet, titres et descriptions uniques, JSON-LD, canonicals, sitemap, 404 et image sociale.`,
);
