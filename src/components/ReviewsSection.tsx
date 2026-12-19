import { Star } from "lucide-react";
import { reviews, type ReviewData } from "@/data/reviews";
import { site } from "@/config/site";
import Eyebrow from "./ornaments/Eyebrow";
import SectionDivider from "./ornaments/SectionDivider";
import CornerFlourish from "./ornaments/CornerFlourish";
import JaliBackground from "./ornaments/JaliBackground";

// Splits a quote on its highlight phrases and bolds them, without altering
// the wording itself — just visual emphasis so the review reads easily.
function HighlightedQuote({ quote, highlights }: Pick<ReviewData, "quote" | "highlights">) {
  if (highlights.length === 0) return <>{quote}</>;
  const pattern = new RegExp(`(${highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  const parts = quote.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        highlights.includes(part) ? (
          <strong key={i} className="font-bold text-ivory not-italic">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

// Intentionally renders no aggregateRating/Review schema — ground rule:
// never add rating schema for our own business, real reviews or not.
export default function ReviewsSection() {
  return (
    <section className="relative py-20 bg-ink-2 overflow-hidden">
      <JaliBackground opacity={0.05} />
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-4">
          <Eyebrow className="mb-3">Real Guests, Real Words</Eyebrow>
          <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold">
            What Guests Are Saying
          </h2>
        </div>
        <SectionDivider className="mb-10" />
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reviews.map((r) => (
            <div
              key={r.author}
              className="card-ornate relative p-8 bg-ink"
            >
              <CornerFlourish corner="top-left" />
              <CornerFlourish corner="bottom-right" />
              <div className="flex gap-1 text-gold mb-4" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="font-accent text-xl md:text-2xl text-ivory/95 mb-5 leading-relaxed">
                &ldquo;<HighlightedQuote quote={r.quote} highlights={r.highlights} />&rdquo;
              </p>
              <p className="text-muted text-sm font-montserrat">
                <span className="gold-metal-text font-semibold">{r.author}</span> · {r.source} ·{" "}
                {r.date}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          <a
            href={site.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-bright hover:text-gold underline underline-offset-4 font-montserrat text-sm"
          >
            Read all our Google reviews
          </a>
          <a
            href={site.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-bright hover:text-gold underline underline-offset-4 font-montserrat text-sm"
          >
            Leave a review
          </a>
        </div>
      </div>
    </section>
  );
}
