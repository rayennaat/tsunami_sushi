import { Clock3, MapPin, Phone } from "lucide-react";
import Image from "next/image";

type ReservationSectionProps = {
  counterImage: string;
};

export function ReservationSection({ counterImage }: ReservationSectionProps) {
  return (
    <section id="reservation" className="w-full bg-ink text-rice">
      <div className="grid w-full bg-ink lg:min-h-[430px] lg:grid-cols-2 py-16">
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:px-16 lg:py-12">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-ginger">
            Reservation
          </p>
          <h2 className="mt-3 font-display text-5xl font-bold leading-tight sm:text-6xl">
            Reserve your table before the next wave hits.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-rice/75">
            Call us for dine-in reservations, group boxes, and pickup timing. We will keep the order simple and the sushi moving.
          </p>
          <div className="mt-8 grid gap-5 text-rice/82 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-ginger" aria-hidden="true" />
              <p>Find the restaurant location on Google Maps</p>
            </div>
            <div className="flex gap-3">
              <Clock3 className="mt-1 size-5 shrink-0 text-ginger" aria-hidden="true" />
              <p>Call ahead for today’s hours and table availability.</p>
            </div>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="/reservation"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rice px-7 font-bold text-ink transition hover:bg-ginger focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-ink"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call to reserve
            </a>
            <a
              href="mailto:hello@tsunamisushi.example"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-rice/25 px-7 font-bold text-rice transition hover:bg-rice hover:text-ink focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-ink"
            >
              Email us
            </a>
          </div>
        </div>

        <div className="relative min-h-[260px] lg:min-h-full">
          <Image
            src={counterImage}
            alt="Sushi chef preparing nigiri at a restaurant counter"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-tuna/35 to-ink/35" />
        </div>
      </div>
    </section>
  );
}
