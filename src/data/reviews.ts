// Real Google reviews, manually curated by Sharan. Wording kept exact; only
// trimmed with "…" where noted. Do not add aggregateRating/Review schema for
// these — ground rule: no fake or schema-marked ratings for our own business.
export interface ReviewData {
  author: string;
  source: string;
  date: string;
  quote: string;
  // Exact substrings of `quote` to bold for legibility — wording untouched.
  highlights: string[];
}

export const reviews: ReviewData[] = [
  {
    author: "Aaron S.",
    source: "Google review",
    date: "Nov 2026",
    quote:
      "Food was amazing! It was my girlfriend's first time trying Indian food and she almost cried cause of how good it was… the staff treat you like your Indian friend invited you over for dinner with the family.",
    highlights: [
      "Food was amazing!",
      "treat you like your Indian friend invited you over for dinner with the family",
    ],
  },
  {
    author: "Indigenous Living Notes",
    source: "Google Local Guide",
    date: "Dec 14, 2025",
    quote:
      "I'm picky about Indian food… this restaurant made my top three here. The mango lassi is a must. The view is the best out of all the Indian spots in town, with planes landing at the airport and the mountains in the distance.",
    highlights: [
      "made my top three",
      "mango lassi is a must",
      "best out of all the Indian spots in town",
    ],
  },
];
