import { ArrowRight } from "lucide-react";
import Image from "next/image";

type HeroSectionProps = {
  heroImage: string;
};

export function HeroSection({ heroImage }: HeroSectionProps) {
  return (
    <section id="top" className="relative min-h-dvh bg-ink text-rice">
      <Image
        src={heroImage}
        alt="Assorted sushi rolls and nigiri arranged on a dark serving plate"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-7xl items-center px-5 pb-14 pt-32 sm:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-6xl font-bold leading-[0.92] sm:text-7xl lg:text-8xl">
            Sushi with the force of a wave.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-rice/86 sm:text-xl">
            Tsunami Sushi serves precise nigiri, dramatic signature rolls, and
            seasonal omakase in a warm, intimate dining room built around the chef counter.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="/reservation"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-tuna px-7 text-base font-bold text-white transition hover:bg-[#bd332e] focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-ink"
            >
              Book a table
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-rice/30 bg-rice/10 px-7 text-base font-bold text-rice backdrop-blur transition hover:bg-rice hover:text-ink focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-ink"
            >
              View menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
