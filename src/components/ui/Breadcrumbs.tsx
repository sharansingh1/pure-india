import Link from "next/link";
import { generateBreadcrumbSchema } from "@/lib/breadcrumbs";

export default function Breadcrumbs({ trail }: { trail: { name: string; url: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-28 pb-2">
        <ol className="flex flex-wrap gap-2 text-xs text-muted font-montserrat">
          {trail.map((item, i) => (
            <li key={item.url} className="flex items-center gap-2">
              {i > 0 && <span className="text-line">/</span>}
              {i === trail.length - 1 ? (
                <span className="text-gold">{item.name}</span>
              ) : (
                <Link href={item.url.replace(/^https?:\/\/[^/]+/, "")} className="hover:text-gold">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(trail)) }}
      />
    </>
  );
}
