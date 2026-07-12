import { ArrowRight, Facebook, Instagram, Music2 } from "lucide-react";

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#", handle: "@tsunamisushi", text: "Daily rolls, boxes, and behind-the-counter moments" },
  { name: "TikTok", icon: Music2, href: "#", handle: "@tsunamisushi", text: "Short clips from the kitchen and new menu drops" },
  { name: "Facebook", icon: Facebook, href: "#", handle: "Tsunami Sushi", text: "Hours, updates, offers, and customer posts" }
];

export function SocialsSection() {
  return (
    <section id="socials" className="px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="mx-auto max-w-7xl rounded-lg border border-soy/10 bg-white/72 p-6 shadow-soft backdrop-blur sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-tuna">
              Socials
            </p>
            <h2 className="mt-3 font-display text-5xl font-bold leading-tight text-ink sm:text-6xl">
              Follow the drops, boxes, and new rolls.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {socialLinks.map(({ icon: Icon, ...link }) => (
              <a
                key={link.name}
                href={link.href}
                className="group flex min-h-36 flex-col justify-between rounded-lg border border-soy/10 bg-rice p-5 transition hover:-translate-y-1 hover:border-tuna hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-tuna"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-rice transition group-hover:bg-tuna">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowRight className="size-4 text-soy/35 transition group-hover:translate-x-1 group-hover:text-tuna" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <p className="font-display text-2xl font-bold text-ink transition group-hover:text-tuna">
                    {link.name}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-soy/45">
                    {link.handle}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-soy/68">{link.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
