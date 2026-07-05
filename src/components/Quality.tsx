import { useLanguage } from "../i18n/LanguageContext";
import { content } from "../data/content";
import Reveal from "./Reveal";
import { ChatIcon, ClockIcon, LinkIcon } from "./Icons";

const PILLAR_STYLES = [
  { Icon: LinkIcon, color: "text-violet-400" },
  { Icon: ClockIcon, color: "text-cyanic-400" },
  { Icon: ChatIcon, color: "text-magenta-400" },
];

// PILLAR_STYLES pairs with t.quality.pillars by position. Fail loudly in dev
// if the content array changes length without a matching style entry.
if (import.meta.env.DEV && PILLAR_STYLES.length !== content.en.quality.pillars.length) {
  console.error(
    "Quality: PILLAR_STYLES must have one entry per pillar in data/content.ts (quality.pillars).",
  );
}

export default function Quality() {
  const { t } = useLanguage();

  return (
    <section id="quality" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-900 to-ink-800">
            {/* Corner colour washes — industrial colour-mixing mood */}
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-navy-500/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-magenta-500/12 blur-3xl"
              aria-hidden="true"
            />
            <div className="dye-band absolute inset-x-0 top-0 h-1 opacity-80" aria-hidden="true" />

            <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyanic-400">
                  {t.quality.eyebrow}
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.quality.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                  {t.quality.sub}
                </p>
              </div>

              <ul className="flex flex-col justify-center gap-7">
                {t.quality.pillars.map((pillar, i) => {
                  const { Icon, color } = PILLAR_STYLES[i % PILLAR_STYLES.length];
                  return (
                    <li key={pillar.title} className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {pillar.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
