import { Clock3, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Yusei_Magic } from "next/font/google";

const japaneseDisplay = Yusei_Magic({ subsets: ["latin"], weight: "400" });

type ReservationSectionProps = {
  counterImage: string;
};

export function ReservationSection({ counterImage }: ReservationSectionProps) {
  return (
    <section id="reservation" className="w-full bg-ink text-rice">
      <div className="grid w-full bg-ink lg:min-h-[630px] lg:grid-cols-2 py-6">
        <div data-reveal="left" className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:px-16 lg:py-12">
          <p className={`${japaneseDisplay.className} text-3xl tracking-[0.08em] text-ginger`}>
            Reservation
          </p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-rice/75">
            Reserve for dine-in, group boxes, or pickup before the next wave hits.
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
          </div>
        </div>

        <div data-reveal="right" style={{ "--reveal-delay": "90ms" } as React.CSSProperties} className="relative min-h-[260px] lg:min-h-full">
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
