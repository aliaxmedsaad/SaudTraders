import { useLanguage } from "../i18n/LanguageContext";
import { content } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { DropletIcon } from "./Icons";

/** Dye-inspired gradient accent per dye class, in content order. */
const SWATCHES = [
  "from-cyanic-400 to-violet-500", // Reactive
  "from-violet-500 to-magenta-500", // Disperse
  "from-magenta-500 to-amber-450", // Acid
  "from-navy-500 to-cyanic-400", // Vat
  "from-ink-700 via-navy-700 to-navy-500", // Sulphur — deep darks
  "from-amber-450 to-magenta-500", // Pigment emulsions
];

// SWATCHES pairs with t.dyeRange.items by position. Fail loudly in dev if
// the content array changes length without a matching swatch.
if (import.meta.env.DEV && SWATCHES.length !== content.en.dyeRange.items.length) {
  console.error(
    "DyeRange: SWATCHES must have one entry per item in data/content.ts (dyeRange.items).",
  );
}

export default function DyeRange() {
  const { t } = useLanguage();

  return (
    <section id="dyes" className="relative scroll-mt-24 py-20 md:py-28">
      {/* Faint ambient wash so the products section reads as its own room */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.07),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.dyeRange.eyebrow} title={t.dyeRange.title} sub={t.dyeRange.sub} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.dyeRange.items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 100}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <div
                  className={`mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r ${SWATCHES[i % SWATCHES.length]} transition-all duration-500 group-hover:w-24`}
                  aria-hidden="true"
                />
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-1 text-sm font-medium text-cyanic-400">{item.use}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="flex items-center justify-center gap-2 text-center text-sm text-slate-400">
            <DropletIcon className="h-4 w-4 shrink-0 text-magenta-400" />
            {t.dyeRange.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
