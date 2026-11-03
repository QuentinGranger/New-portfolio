import { projects, projectFilters, matchesProject } from "../data/projects";

export const SITE_URL = "https://quentin-savigny.com";
export const SOCIAL_IMAGE = `${SITE_URL}/og/portfolio.png`;
export const projectPath = (project) => `/portfolio/${project.id}`;
const snippet = (text) =>
  text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}…`;
const personId = `${SITE_URL}/#quentin-savigny`;
const websiteId = `${SITE_URL}/#website`;

export const pageMetadata = {
  "/": {
    title: "Quentin Savigny — Directeur artistique & motion designer à Paris",
    description:
      "Découvrez le portfolio de Quentin Savigny à Paris : direction artistique, identité visuelle, motion design et développement web dans un univers arcade rétro.",
    name: "Portfolio de Quentin Savigny",
  },
  "/menu": {
    title: "Expertises : direction artistique, motion & web | Quentin Savigny",
    description:
      "Direction artistique, graphisme, motion design et développement web : explorez les quatre expertises créatives de Quentin Savigny et les projets associés.",
    name: "Expertises créatives",
  },
  "/portfolio": {
    title: "Projets de design, motion & développement | Quentin Savigny",
    description: `Explorez ${projects.length} projets de Quentin Savigny : identités de marque, portraits, animations, applications web et mobiles, e-commerce et prototypes de jeux 3D.`,
    name: "Projets créatifs et applications",
  },
  "/about": {
    title: "Parcours de Quentin Savigny — Direction artistique & design",
    description:
      "Découvrez le parcours de Quentin Savigny, directeur artistique et motion designer à Paris, formé à Digital Campus et O’Clock, entre création visuelle et digital.",
    name: "Parcours de Quentin Savigny",
    type: "AboutPage",
  },
  "/contact": {
    title: "Contact — Projet créatif ou collaboration | Quentin Savigny",
    description:
      "Contactez Quentin Savigny à Paris pour une mission de direction artistique, une identité visuelle, du motion design, un projet web ou une collaboration.",
    name: "Contacter Quentin Savigny",
    type: "ContactPage",
  },
};

export function getMetadata(pathname, search = "") {
  const path = pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);
  const detailId = path.startsWith("/portfolio/") ? path.slice(11) : null;
  const project = projects.find(
    (item) =>
      item.id ===
      (detailId || (path === "/portfolio" ? params.get("project") : null)),
  );
  const base = project
    ? {
        title: `${project.name} — ${project.type.toLowerCase()} | Quentin Savigny`,
        description: snippet(
          `${project.name} : ${project.description.replace(/\.$/, "")}. Projet de ${project.type.toLowerCase()} dans le portfolio de Quentin Savigny.`,
        ),
        name: project.name,
      }
    : pageMetadata[path];
  const notFound = !base;
  const canonicalPath = project ? projectPath(project) : path;
  const url = `${SITE_URL}${canonicalPath}`;
  const filter =
    projectFilters.find(([id]) => id === params.get("filter"))?.[0] || "all";
  const visibleProjects =
    path === "/portfolio"
      ? projects.filter((item) => matchesProject(item, filter))
      : [];
  const title = base?.title || "Page introuvable | Quentin Savigny";
  const description =
    base?.description ||
    "Cette page n’existe pas. Retrouvez le portfolio, les projets et les coordonnées de Quentin Savigny.";
  const person = {
    "@type": "Person",
    "@id": personId,
    name: "Quentin Savigny",
    url: `${SITE_URL}/`,
    jobTitle: ["Directeur artistique", "Motion designer"],
    image: `${SITE_URL}/img/PhotoCaf%C3%A9.png`,
    email: "quentinsavigny@protonmail.com",
    sameAs: ["https://github.com/QuentinGranger"],
    knowsAbout: [
      "Direction artistique",
      "Identité visuelle",
      "Graphisme",
      "Motion design",
      "Développement web",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Paris",
      addressCountry: "FR",
    },
    alumniOf: [
      { "@type": "EducationalOrganization", name: "Digital Campus" },
      { "@type": "EducationalOrganization", name: "O’Clock" },
    ],
  };
  const page = {
    "@type": project
      ? "WebPage"
      : base?.type || (path === "/portfolio" ? "CollectionPage" : "WebPage"),
    "@id": `${url}#webpage`,
    url,
    name: base?.name || title,
    description,
    inLanguage: "fr-FR",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
  };
  const graph = [
    person,
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Quentin Savigny — Portfolio",
      url: `${SITE_URL}/`,
      inLanguage: "fr-FR",
      publisher: { "@id": personId },
    },
    page,
  ];
  if (project) {
    const workId = `${url}#project`;
    page.mainEntity = { "@id": workId };
    graph.push({
      "@type": "CreativeWork",
      "@id": workId,
      name: project.name,
      description: project.description,
      url,
      image: `${SITE_URL}${project.image}`,
      inLanguage: "fr-FR",
      creator: { "@id": personId },
      genre: project.type,
      keywords: project.categories
        .map((category) => projectFilters.find(([id]) => id === category)?.[1])
        .join(", "),
      ...(project.sourceUrl ? { sameAs: project.sourceUrl } : {}),
    });
  } else if (path === "/portfolio") {
    page.mainEntity = {
      "@type": "ItemList",
      numberOfItems: visibleProjects.length,
      itemListElement: visibleProjects.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${SITE_URL}${projectPath(item)}`,
      })),
    };
  }
  if (path !== "/" && !notFound) {
    const crumbs = [{ name: "Accueil", item: `${SITE_URL}/` }];
    if (project)
      crumbs.push({ name: "Projets", item: `${SITE_URL}/portfolio` });
    crumbs.push({ name: base.name, item: url });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...item,
      })),
    });
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
  }
  return {
    title,
    description,
    url,
    image: SOCIAL_IMAGE,
    robots: notFound
      ? "noindex, follow"
      : "index, follow, max-image-preview:large",
    notFound,
    schema: {
      "@context": "https://schema.org",
      "@graph": notFound ? [] : graph,
    },
  };
}

export const indexablePaths = [
  ...Object.keys(pageMetadata),
  ...projects.map(projectPath),
];
export const safeJson = (value) =>
  JSON.stringify(value).replace(/</g, "\\u003c");
