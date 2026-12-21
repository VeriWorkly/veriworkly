// Escaping `<` prevents a `</script>` breakout if the serialized data ever
// contains untrusted content (user-authored names/bios/links). Centralized
// here so every JSON-LD block gets it — previously only one call site
// remembered to escape and the rest didn't.
/** Home > ... > page, as a BreadcrumbList. `path` is from the site root; "/" is home. */
export function breadcrumbList(siteUrl: string, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
