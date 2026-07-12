import { ArrowUpRight, MapPin, Star } from "lucide-react";

const googleMapsProfileUrl =
  "https://www.google.com/maps/place/Tsunami+Sushi+jardin+d%E2%80%99El+Menzah2/@36.8612703,10.0920613,14z/data=!4m10!1m2!2m1!1sTsunami+Sushi!3m6!1s0x12fd336befcaa3ab:0x72d95bf56df7bd3a!8m2!3d36.8612703!4d10.1301701!15sCg1Uc3VuYW1pIFN1c2hpkgETamFwYW5lc2VfcmVzdGF1cmFudOABAA!16s%2Fg%2F11z7ptwttj?entry=ttu&g_ep=EgoyMDI2MDcwNi4wIKXMDSoASAFQAw%3D%3D";

const googleReviews = [
  {
    tag: "On the sushi",
    rating: "5.0",
    text: "Fresh sushi, generous portions, and a team that makes the whole dinner feel easy."
  },
  {
    tag: "On the rolls",
    rating: "5.0",
    text: "The crunchy rolls and poke bowls are the kind of order you remember the next day."
  },
  {
    tag: "On the service",
    rating: "5.0",
    text: "Fast service, clean flavors, and a menu with something for everyone at the table."
  }
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-nori px-5 py-20 text-rice sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-ginger">
              Google Maps reviews
            </p>
            <h2 className="mt-3 font-display text-5xl font-bold leading-tight sm:text-6xl">
              Social proof before the first bite.
            </h2>
          </div>
          <div className="rounded-lg border border-rice/12 bg-rice/7 p-5">
            <div className="flex items-center gap-3">
              <Star className="size-6 fill-ginger text-ginger" aria-hidden="true" />
              <p className="font-display text-4xl font-bold">Google reviews</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-rice/68">
              Read verified customer feedback and find Tsunami Sushi on Google Maps.
            </p>
            <a
              href={googleMapsProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rice px-6 text-sm font-bold text-ink transition hover:bg-ginger focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-nori"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Open Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {googleReviews.map((review, index) => (
            <article
              key={review.text}
              className={`rounded-lg border border-rice/12 bg-rice p-6 text-ink shadow-sm transition hover:-translate-y-1 hover:rotate-0 ${
                index === 0 ? "md:-rotate-1" : index === 2 ? "md:rotate-1" : "md:rotate-0"
              }`}
            >
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-soy/20 pb-4">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-tuna">{review.tag}</p>
                <div className="flex items-center gap-1 text-ginger">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="size-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <p className="mt-4 font-display text-lg leading-7 text-soy/85">{review.text}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-soy/45">
                Google Maps · {review.rating}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
