export const SITE_URL = "https://plasticdustbinmanufacturer.com";

export function withCanonical(path, metadata = {}) {
  const canonicalPath = path === "/" ? "" : `/${path.replace(/^\/+|\/+$/g, "")}`;

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: `${SITE_URL}${canonicalPath}`,
    },
  };
}
