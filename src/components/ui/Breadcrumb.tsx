import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Preserve references from the page graph while owning the only trail. */
  schemaId?: string;
}

export default function Breadcrumb({ items, schemaId }: BreadcrumbProps) {
  // Generate Schema.org BreadcrumbList markup
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(schemaId ? { "@id": schemaId } : {}),
    "name": items.map(item => item.label).join(" > "),
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": item.href ? new URL(item.href, "https://www.pandacodegen.com").href : undefined
    }))
  };

  return (
    <>
      {/* Schema.org Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />

      {/* Visual Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-6">
        {items.map((item, index) => (
          <div key={item.href ?? index} className="flex items-center gap-2">
            {index > 0 && <ChevronRight aria-hidden="true" className="w-4 h-4 shrink-0 text-stone-600" />}
            {index === items.length - 1 ? (
              <span className="text-charcoal font-semibold">{item.label}</span>
            ) : (
              <Link
                href={item.href ?? "/"}
                className="inline-flex min-h-6 items-center text-stone-600 hover:text-charcoal transition-colors font-medium"
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </nav>
    </>
  );
}
