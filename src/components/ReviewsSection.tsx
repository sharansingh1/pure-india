import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { site } from "@/config/site";

// Intentionally renders no aggregateRating/Review schema — ground rule:
// never add rating schema for our own business, real reviews or not.
export default function ReviewsSection() {
  return (
    <section className="py-20 bg-ink-2">
      <div className="container mx-auto px-4">
        <h2 className="font-cinzel text-3xl md:text-4xl text-ivory text-center mb-10">
          What Guests Are Saying
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reviews.map((r) => (
            <div key={r.author} className="border border-line rounded-sm p-8 bg-ink">
              <div className="flex gap-1 text-gold mb-4" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="font-accent text-lg text-ivory/90 mb-5 leading-relaxed">
                &ldquo;{r.quote}&rdquo;
              </p>
              <p className="text-muted text-sm font-montserrat">
                {r.author} · {r.source} · {r.date}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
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
