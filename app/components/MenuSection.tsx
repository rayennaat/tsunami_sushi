import { ArrowUpRight, Flame, PackageOpen, Salad } from "lucide-react";
import Image from "next/image";
import { Yusei_Magic } from "next/font/google";

const japaneseDisplay = Yusei_Magic({ subsets: ["latin"], weight: "400" });

const menuHighlights = [
  {
    icon: Salad,
    title: "Fresh starters",
    text: "Crisp salads, light bites, and clean flavors to open the table."
  },
  {
    icon: Flame,
    title: "Signature rolls",
    text: "Crunchy rolls, chef creations, and bold combinations made to order."
  },
  {
    icon: PackageOpen,
    title: "Boxes & bowls",
    text: "Poke bowls, sushi boxes, and sharing sets for dine-in or takeaway."
  }
];

export function MenuSection() {
  return (
    <section id="menu" className="px-5 py-20 sm:px-8 lg:py-22">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="text-center">
          <h2 className={`${japaneseDisplay.className} text-5xl leading-tight tracking-[0.12em] text-tuna sm:text-6xl lg:text-7xl pb-16`}>
            Our menu
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div data-reveal="left" className="overflow-hidden rounded-lg bg-ink shadow-soft">
            <div className="relative aspect-square w-full">
              <Image
                src="/menu33.png"
                alt="Fresh sushi dish from the Tsunami Sushi menu"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
            </div>
          </div>

          <div data-reveal="right" style={{ "--reveal-delay": "90ms" } as React.CSSProperties}>
            <p className="max-w-2xl text-lg leading-8 text-soy/76">
              Browse the Tsunami menu by what you feel like eating: something fresh, something bold, or something made to share.
            </p>

            <div className="mt-8 grid gap-4">
              {menuHighlights.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-lg border border-soy/10 bg-white/75 p-5 shadow-sm backdrop-blur transition duration-300 motion-safe:hover:-translate-y-1 hover:border-tuna/30 hover:bg-white"
                >
                  <div className="flex gap-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-full bg-tuna/10 text-tuna">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-tight text-ink">
                        {title}
                      </h3>
                      <p className="mt-2 text-base leading-7 text-soy/68">{text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <a
              href="https://heyzine.com/flip-book/8ccfb46136.html"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-tuna px-7 font-bold text-white transition hover:bg-[#bd332e] focus:outline-none focus:ring-2 focus:ring-tuna focus:ring-offset-2 focus:ring-offset-rice"
            >
              Explore the menu
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
