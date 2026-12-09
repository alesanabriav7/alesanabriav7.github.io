import { cifroAppStoreUrl } from "./cifro";

export const SITE_URL = "https://alejandrosanabria.com";
export const SITE_NAME = "Alejandro Sanabria";
export const FULL_NAME = "Alejandro Sanabria Villescas";
export const SITE_HANDLE = "alesanabriav";
export const DEFAULT_IMAGE = "/alejandro-sanabria.jpg";
export const DEFAULT_IMAGE_ALT = "Alejandro Sanabria Villescas at WWDC26 in Apple Park";
export const DEFAULT_IMAGE_ALT_ES = "Alejandro Sanabria Villescas en WWDC26, Apple Park";
const PERSON_PHOTO = "/alejandro-sanabria-villescas.jpg";

export const profileLinks = {
  linkedin: "https://www.linkedin.com/in/alesanabriav/",
  github: "https://github.com/alesanabriav7",
  githubLegacy: "https://github.com/alesanabriav",
  x: "https://x.com/alesanabriav",
  appStore: "https://apps.apple.com/co/developer/alejandro-sanabria/id1801328559",
  platzi: "https://platzi.com/profes/alesanabriav/",
  wikidata: "https://www.wikidata.org/wiki/Q142050521",
};

const personSameAs = [
  profileLinks.linkedin,
  profileLinks.github,
  profileLinks.githubLegacy,
  profileLinks.x,
  profileLinks.appStore,
  profileLinks.platzi,
  profileLinks.wikidata,
];

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;
export const personImageId = `${SITE_URL}/#person-image`;

const personImageNode = {
  "@type": "ImageObject",
  "@id": personImageId,
  url: absoluteUrl(PERSON_PHOTO),
  contentUrl: absoluteUrl(PERSON_PHOTO),
  width: 1200,
  height: 1200,
  caption: "Alejandro Sanabria",
  name: "Alejandro Sanabria Villescas",
};

const WWDC26_PHOTO = "/alejandro-sanabria-wwdc26.jpg";
const wwdc26ImageNode = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#wwdc26-image`,
  url: absoluteUrl(WWDC26_PHOTO),
  contentUrl: absoluteUrl(WWDC26_PHOTO),
  width: 1200,
  height: 1200,
  caption: "Alejandro Sanabria at WWDC26, Apple Park",
};

const personNode = {
  "@type": "Person",
  "@id": personId,
  name: FULL_NAME,
  givenName: "Alejandro",
  familyName: "Sanabria",
  additionalName: "Villescas",
  alternateName: [SITE_NAME, SITE_HANDLE, "alesanabriav7"],
  url: `${SITE_URL}/`,
  image: [personImageNode, wwdc26ImageNode],
  jobTitle: "Forward Deployed Engineer",
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org-wonderful`,
    name: "Wonderful",
    url: "https://www.wonderful.ai/",
    sameAs: ["https://www.wikidata.org/wiki/Q139892015", "https://www.linkedin.com/company/wonderfulai/"],
  },
  alumniOf: [
    { "@type": "Organization", "@id": `${SITE_URL}/#org-brandspa`, name: "Brand Spa" },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org-platzi`,
      name: "Platzi",
      url: "https://platzi.com/",
      sameAs: ["https://www.wikidata.org/wiki/Q81939639"],
    },
  ],
  description:
    "Forward Deployed Engineer at Wonderful. Before that, led mobile engineering at Platzi (iOS and Android) and co-founded Brand Spa. Building software since 2012.",
  disambiguatingDescription: "Alejandro Sanabria Villescas (alesanabriav): software engineer in Bogotá, Colombia; Forward Deployed Engineer at Wonderful, formerly iOS and Android lead at Platzi, co-founder of Brand Spa and creator of the Cifro iPhone app.",
  knowsLanguage: ["es", "en"],
  homeLocation: {
    "@type": "Place",
    name: "Bogotá, Colombia",
    address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
  },
  knowsAbout: [
    "Forward Deployed Engineering",
    "AI agents",
    "AI workflows",
    "iOS development",
    "Swift",
    "SwiftUI",
    "Apple Foundation Models",
    "Android",
    "Kotlin",
    "React Native",
    "TypeScript",
    "Mobile architecture",
    "App Store Connect automation",
    "Product engineering",
    "Full-stack development",
  ],
  sameAs: personSameAs,
};

const personNodeEs = {
  ...personNode,
  image: [personImageNode, { ...wwdc26ImageNode, caption: "Alejandro Sanabria en WWDC26, Apple Park" }],
  description:
    "Forward Deployed Engineer en Wonderful. Antes lideré ingeniería mobile en Platzi (iOS y Android) y cofundé Brand Spa. Construyo software desde 2012.",
  disambiguatingDescription: "Alejandro Sanabria Villescas (alesanabriav): ingeniero de software en Bogotá, Colombia; Forward Deployed Engineer en Wonderful, antes líder de iOS y Android en Platzi, cofundador de Brand Spa y creador de la app Cifro para iPhone.",
};

export function personNodeFor(lang: "en" | "es" = "en") {
  return lang === "es" ? personNodeEs : personNode;
}

export const cifroAppNode = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/cifro/#app`,
  name: "Cifro",
  applicationCategory: "FinanceApplication",
  operatingSystem: "iOS",
  url: `${SITE_URL}/cifro/`,
  downloadUrl: cifroAppStoreUrl,
  installUrl: cifroAppStoreUrl,
  sameAs: cifroAppStoreUrl,
  author: { "@id": personId },
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${SITE_URL}/`,
  name: FULL_NAME,
  alternateName: [SITE_NAME, SITE_HANDLE],
  publisher: { "@id": personId },
};

export interface Crumb {
  name: string;
  href: string;
}

export function webPageNodes(canonical: string, name: string, description: string, crumbs: Crumb[], lang: "en" | "es" = "en") {
  const breadcrumbId = `${canonical}#breadcrumb`;
  const home = lang === "es" ? "/es/" : "/";
  return [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name,
      description,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      author: { "@id": personId },
      breadcrumb: { "@id": breadcrumbId },
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [{ name: SITE_NAME, href: home }, ...crumbs].map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.href),
      })),
    },
  ];
}
