import { useEffect } from "react";
import { usePortfolioData } from "../context/PortfolioContext";

const DEFAULT_SITE_URL = "https://yanpich.com";
const DEFAULT_PORTFOLIO_PATH = "/portfolio.html";

function resolveSiteUrl() {
  const envUrl = (import.meta.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
  if (envUrl) return envUrl;
  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname && hostname !== "localhost" && hostname !== "127.0.0.1") {
      return origin.replace(/\/+$/, "");
    }
  }
  return DEFAULT_SITE_URL;
}

function resolvePortfolioPath() {
  const raw = (import.meta.env.VITE_PORTFOLIO_PATH || "").trim();
  if (!raw) return DEFAULT_PORTFOLIO_PATH;
  return raw.startsWith("/") ? raw : `/${raw}`;
}

function setMetaContent(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonicalUrl(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Keeps document title, meta tags, canonical link, robots directive,
 * and Person/ProfilePage JSON-LD synchronized with portfolio content.
 */
export default function SeoHead({ isAdminRoute = false }) {
  const { data } = usePortfolioData();

  useEffect(() => {
    const { profile, staffCard, education, techStackGroups, projects } = data;
    const siteUrl = resolveSiteUrl();
    const canonicalUrl = `${siteUrl}${resolvePortfolioPath()}`;

    if (isAdminRoute) {
      document.title = `Admin Portal | ${profile.name}`;
      setMetaContent('meta[name="robots"]', "name", "robots", "noindex, nofollow");
      setMetaContent('meta[name="googlebot"]', "name", "googlebot", "noindex, nofollow");
      return;
    }

    const fullTitle = `${profile.name} | ${profile.role}`;
    const description = `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.bio}`;
    const photoPath = staffCard?.photo || "/images/yan-pich.jpg";
    const absoluteImage = photoPath.startsWith("http")
      ? photoPath
      : `${siteUrl}${photoPath.startsWith("/") ? "" : "/"}${photoPath}`;

    document.title = fullTitle;
    setCanonicalUrl(canonicalUrl);
    setMetaContent(
      'meta[name="robots"]',
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMetaContent(
      'meta[name="googlebot"]',
      "name",
      "googlebot",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMetaContent('meta[name="description"]', "name", "description", description);
    setMetaContent('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaContent('meta[name="twitter:url"]', "name", "twitter:url", canonicalUrl);
    setMetaContent('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaContent('meta[property="og:description"]', "property", "og:description", description);
    setMetaContent('meta[property="og:image"]', "property", "og:image", absoluteImage);
    setMetaContent('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMetaContent('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMetaContent('meta[name="twitter:image"]', "name", "twitter:image", absoluteImage);

    const knowsAbout = Array.from(
      new Set(
        (techStackGroups || []).flatMap((group) =>
          (group.items || []).map((item) => item.name).filter(Boolean)
        )
      )
    );

    const alumni = (education || [])
      .map((item) => item.institution)
      .filter(Boolean)
      .map((name) => ({ "@type": "EducationalOrganization", name }));

    const sameAs = [profile.github].filter(Boolean);
    const creativeWorks = (projects || []).slice(0, 6).map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      url: project.liveUrl || project.codeUrl || canonicalUrl,
      author: { "@id": `${siteUrl}/#person` },
    }));

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: `${siteUrl}/`,
          name: fullTitle,
          description,
          inLanguage: "en",
          publisher: { "@id": `${siteUrl}/#person` },
        },
        {
          "@type": "ProfilePage",
          "@id": `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: `${profile.name} | Portfolio`,
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: { "@id": `${siteUrl}/#person` },
        },
        {
          "@type": "Person",
          "@id": `${siteUrl}/#person`,
          name: profile.name,
          alternateName: [
            profile.name.split(" ").reverse().join(" "),
            "yanpich",
          ].filter(Boolean),
          url: canonicalUrl,
          image: absoluteImage,
          jobTitle: profile.role,
          description: profile.bio,
          email: profile.email ? `mailto:${profile.email}` : undefined,
          telephone: profile.phone || undefined,
          address: {
            "@type": "PostalAddress",
            addressLocality: profile.location || "Phnom Penh, Cambodia",
            addressCountry: "KH",
          },
          worksFor: staffCard?.organization
            ? { "@type": "Organization", name: staffCard.organization }
            : undefined,
          alumniOf: alumni.length ? alumni : undefined,
          knowsLanguage: (profile.languages || []).map((l) => l.name).filter(Boolean),
          knowsAbout,
          sameAs,
          mainEntityOfPage: canonicalUrl,
        },
        ...creativeWorks,
      ],
    };

    let script = document.getElementById("seo-json-ld");
    if (!script) {
      script = document.createElement("script");
      script.id = "seo-json-ld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [data, isAdminRoute]);

  return null;
}
