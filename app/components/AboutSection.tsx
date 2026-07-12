import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { Yusei_Magic } from "next/font/google";

const japaneseDisplay = Yusei_Magic({ subsets: ["latin"], weight: "400" });

function NigiriPiece({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <ellipse cx="100" cy="128" rx="72" ry="20" className="fill-ink/40 blur-sm" />
      <path
        d="M34 100c0-30 30-46 66-46s66 16 66 46c0 16-14 26-34 26H68c-20 0-34-10-34-26Z"
        className="fill-rice"
      />
      <path
        d="M46 100c4-20 26-30 54-30s50 10 54 30"
        className="fill-none stroke-soy/15"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M28 92c0-26 32-58 72-58s72 32 72 58c0 10-6 16-14 16-6-16-30-30-58-30s-52 14-58 30c-8 0-14-6-14-16Z"
        className="fill-tuna"
      />
      <path
        d="M52 74c14-12 30-18 48-18s34 6 48 18"
        className="fill-none stroke-rice/35"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M40 78c-4 8 12 10 10 18M100 60c-4 10 12 10 8 20M158 78c6 8-10 12-6 20"
        className="fill-none stroke-rice/25"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MakiPiece({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <ellipse cx="80" cy="146" rx="54" ry="14" className="fill-ink/40 blur-sm" />
      <circle cx="80" cy="80" r="68" className="fill-nori" />
      <circle cx="80" cy="80" r="52" className="fill-rice" />
      <circle cx="80" cy="80" r="52" className="fill-none stroke-soy/10" strokeWidth="10" />
      <circle cx="80" cy="80" r="30" className="fill-ginger" />
      <circle cx="63" cy="70" r="5" className="fill-tuna" />
      <circle cx="96" cy="64" r="4" className="fill-tuna" />
      <circle cx="100" cy="90" r="5" className="fill-tuna" />
      <circle cx="68" cy="94" r="4" className="fill-tuna" />
      <circle cx="80" cy="80" r="68" className="fill-none stroke-rice/10" strokeWidth="3" />
    </svg>
  );
}

function NoodleBowlPiece({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 170" className={className} aria-hidden="true">
      <ellipse cx="90" cy="148" rx="58" ry="15" className="fill-ink/40 blur-sm" />

      {/* steam */}
      <path
        d="M70 26c-7 8 7 14 0 22"
        className="fill-none stroke-rice/30"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M96 20c-7 8 7 16 0 24"
        className="fill-none stroke-rice/30"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* chopsticks resting on the rim */}
      <path d="M120 64 156 28" className="stroke-rice" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 70 146 34" className="stroke-rice" strokeWidth="5" strokeLinecap="round" />

      {/* bowl body */}
      <path
        d="M26 80c2-2 128-2 130 0 3 26-24 58-65 58S23 106 26 80Z"
        className="fill-soy"
      />
      <path
        d="M32 84c4 22 26 40 58 40s54-18 58-40"
        className="fill-none stroke-ink/15"
        strokeWidth="3"
      />

      {/* rim + broth */}
      <ellipse cx="91" cy="80" rx="65" ry="17" className="fill-nori" />
      <ellipse cx="91" cy="78" rx="54" ry="13" className="fill-tuna/25" />
      <ellipse cx="91" cy="77" rx="50" ry="11" className="fill-rice" />

      {/* noodle strands */}
      <path
        d="M52 76c7-6 12 5 19-1s12 5 19-1 12 5 19-1"
        className="fill-none stroke-ginger"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M56 82c7-5 12 4 19-2s12 4 19-2 10 4 16-2"
        className="fill-none stroke-ginger/70"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* soft-boiled egg half */}
      <ellipse cx="63" cy="70" rx="10" ry="8" className="fill-rice" />
      <ellipse cx="63" cy="70" rx="10" ry="8" className="fill-none stroke-soy/20" strokeWidth="1.5" />
      <ellipse cx="63" cy="70" rx="4.5" ry="4" className="fill-ginger" />

      {/* nori strip */}
      <path d="M118 62 126 82 108 78Z" className="fill-nori" />

      {/* scallion flecks */}
      <ellipse cx="98" cy="68" rx="3" ry="1.5" className="fill-tuna/50" />
      <ellipse cx="106" cy="74" rx="3" ry="1.5" className="fill-tuna/50" />
      <ellipse cx="86" cy="66" rx="3" ry="1.5" className="fill-tuna/50" />
    </svg>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-ink px-5 py-16 text-rice sm:px-8 lg:py-14">
      <style>{`
        @keyframes sushi-float-a {
          0%, 100% { transform: translate(0, 0) rotate(-6deg); }
          50% { transform: translate(0, -18px) rotate(-2deg); }
        }
        @keyframes sushi-float-b {
          0%, 100% { transform: translate(0, -10px) rotate(4deg); }
          50% { transform: translate(0, 12px) rotate(8deg); }
        }
        @keyframes sushi-float-c {
          0%, 100% { transform: translate(0, 6px) rotate(-3deg); }
          50% { transform: translate(0, -14px) rotate(2deg); }
        }
      `}</style>

      <div className="mx-auto grid max-w-7xl gap-12 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <div data-reveal="left" className="max-w-2xl">
          <p className={`${japaneseDisplay.className} text-xl tracking-[0.08em] text-ginger`}>
            About Tsunami
          </p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-rice/75">
            Tsunami brings together sushi classics, crunchy rolls, chef creations, poke bowls, and sharing boxes made fresh to order. Tsunami Sushi serves precise nigiri, dramatic signature rolls, and seasonal omakase in a warm, intimate dining room built around the chef counter.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rice px-7 font-bold text-ink transition hover:bg-ginger focus:outline-none focus:ring-2 focus:ring-ginger focus:ring-offset-2 focus:ring-offset-ink"
            >
              Read our story
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            
          </div>
        </div>

        <div className="relative mx-auto hidden h-[320px] w-full max-w-md sm:block lg:h-[400px]">
          <div
            data-reveal="fade" data-sticker="1"
            className="absolute left-2 top-2 w-40 drop-shadow-2xl lg:w-48"
            style={{ animation: "sushi-float-a 7s ease-in-out infinite" }}
          >
            <NigiriPiece className="w-full" />
          </div>
          <div
            data-reveal="fade" data-sticker="2"
            className="absolute right-0 top-16 w-32 drop-shadow-2xl lg:w-40"
            style={{ animation: "sushi-float-b 8.5s ease-in-out infinite", animationDelay: "0.6s" }}
          >
            <MakiPiece className="w-full" />
          </div>
          <div
            data-reveal="fade" data-sticker="3"
            className="absolute bottom-0 left-1/4 w-40 drop-shadow-2xl lg:w-48"
            style={{ animation: "sushi-float-c 9.5s ease-in-out infinite", animationDelay: "1.2s" }}
          >
            <NoodleBowlPiece className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
