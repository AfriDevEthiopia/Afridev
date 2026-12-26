import { TESTIMONIALS } from "@/lib/constants";
import { LINKS } from "@/lib/site";
import { ExternalIcon } from "./icons";
import { ReviewsSlider } from "./reviews-slider";
import { SectionHeading } from "./section-heading";

export function Reviews() {
  return (
    <section id="reviews" data-afd-section="reviews" aria-labelledby="reviews-title" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Reviews"
          id="reviews-title"
          title="What clients say"
          description="Verified feedback from Upwork clients."
          aside={
            <a
              href={LINKS.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary-text underline-offset-4 hover:underline"
            >
              See all reviews on Upwork
              <ExternalIcon className="h-3.5 w-3.5" />
            </a>
          }
        />
        <div data-reveal="">
          <ReviewsSlider reviews={TESTIMONIALS} />
        </div>
      </div>
    </section>
  );
}
