import { ArrowLeft, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const aboutImage =
  "/pic1.png";

const aboutImage2 =
  "/about22.png";


const hours = [
  ["Monday - Thursday", "11:30 AM - 10:00 PM"],
  ["Friday - Saturday", "11:30 AM - 11:00 PM"],
  ["Sunday", "12:00 PM - 9:30 PM"]
];

export default function AboutPage() {
  return (
    <main className="min-h-dvh bg-rice text-ink">
      <header className="px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-rice transition hover:bg-tuna focus:outline-none focus:ring-2 focus:ring-tuna focus:ring-offset-2 focus:ring-offset-rice"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back home
          </Link>
          <a
            href="/reservation"
            className="hidden min-h-11 items-center rounded-full border border-ink/15 px-5 text-sm font-bold text-soy transition hover:border-tuna hover:text-tuna focus:outline-none focus:ring-2 focus:ring-tuna focus:ring-offset-2 focus:ring-offset-rice sm:inline-flex"
          >
            Call to reserve
          </a>
        </div>
      </header>

      <section className="px-5 pb-20 pt-8 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-tuna">
              About Tsunami
            </p>
            <div className="mt-7 space-y-5 text-lg leading-8 text-soy/78">
              <p>
                Tsunami Sushi is a modern neighborhood sushi spot focused on clear choices, fast service, and plates that still feel carefully made. The menu moves from crisp salads and classic nigiri to crunchy rolls, chef signatures, hot dishes, poke bowls, and generous sharing boxes.
              </p>
              <p>
                The experience is designed around momentum: choose quickly, watch the counter work, and get food that feels fresh whether you are sitting down for dinner or picking up a box on the way home.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-ink shadow-soft">
            <div className="relative min-h-[360px] sm:min-h-[480px]">
              <Image
                src={aboutImage}
                alt="Sushi chef preparing nigiri at a restaurant counter"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center pt-16">
          <div className="overflow-hidden rounded-lg bg-ink shadow-soft">
            <div className="relative min-h-[360px] sm:min-h-[480px]">
              <Image
                src={aboutImage2}
                alt="Sushi chef preparing nigiri at a restaurant counter"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <div className="grid size-11 shrink-0 place-items-center rounded-full bg-tuna text-white">
                <Clock3 className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-tuna">
                  Open time
                </p>
                <h2 className="font-display text-4xl font-bold">Visit us this week</h2>
              </div>
            </div>

            <dl className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
              {hours.map(([day, time]) => (
                <div key={day} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                  <dt className="font-bold text-soy">{day}</dt>
                  <dd className="text-soy/70">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
