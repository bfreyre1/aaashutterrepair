import { FEATURED_YELP_REVIEW } from "@/lib/reviews";

type FeaturedReviewProps = {
  compact?: boolean;
};

export function FeaturedReview({ compact = false }: FeaturedReviewProps) {
  const quote = compact
    ? FEATURED_YELP_REVIEW.compactQuote
    : FEATURED_YELP_REVIEW.quote;

  return (
    <figure
      className={
        compact ? "featured-review featured-review--compact" : "featured-review"
      }
    >
      <p
        className="featured-review__rating"
        aria-label={`${FEATURED_YELP_REVIEW.rating} out of 5 stars`}
      >
        <span aria-hidden="true">★★★★★</span>
      </p>
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption>
        <span className="featured-review__name">
          {FEATURED_YELP_REVIEW.attribution}
        </span>
        <span className="featured-review__source">
          {" · "}
          <a
            href={FEATURED_YELP_REVIEW.yelpUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {FEATURED_YELP_REVIEW.sourceLabel}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
