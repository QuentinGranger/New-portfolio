import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getMetadata, safeJson } from "./metadata";

function meta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function Seo() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const data = getMetadata(pathname, search);
    document.title = data.title;
    meta("name", "description", data.description);
    meta("name", "robots", data.robots);
    for (const [key, value] of Object.entries({
      title: data.title,
      description: data.description,
      url: data.url,
      image: data.image,
    })) {
      meta("property", `og:${key}`, value);
      meta("name", `twitter:${key}`, value);
    }
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = data.url;
    let schema = document.getElementById("portfolio-schema");
    if (!schema) {
      schema = document.createElement("script");
      schema.id = "portfolio-schema";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }
    schema.textContent = safeJson(data.schema);
  }, [pathname, search]);
  return null;
}
