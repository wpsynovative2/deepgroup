import { FitImage } from "@/components/ui/FitImage";
import { ArrowRight } from "lucide-react";
import { getPage, getSite } from "@/lib/data/content";
import { LegacyEmblem } from "@/components/decor/LegacyEmblem";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/decor/CountUp";
import { LeafSprig } from "@/components/decor/Botanical";
import { Ornament } from "@/components/decor/Ornament";
import { ReadMore } from "@/components/ui/ReadMore";

export function AboutTeaser() {
  const { about, stats } = getPage("home");
  return (
    <section className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Visual: arch photo, offset second photo, years badge */}
        <div className="relative mx-auto w-full max-w-[520px]" data-reveal="left">
          <div aria-hidden className="absolute -top-6 -left-6 size-40 text-gold-500/40 dot-grid" />
          <LeafSprig className="absolute -bottom-10 -left-14 z-10 h-56 w-36 -rotate-12 text-brand-700/40" />
          <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden arch shadow-2xl shadow-brand-900/15">
            <FitImage src="/images/about/towers-portrait.jpg" alt="Deep Group towers rising above the pool deck" sizes="(min-width: 1024px) 400px, 78vw" />
          </div>
          <div className="absolute bottom-10 left-0 aspect-square w-[42%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-cream shadow-xl">
            <div className="absolute inset-x-2 top-3 bottom-0">
              <FitImage cutout src="/images/projects/ankur-grandeur/elevation.webp" alt="Ankur Grandeur tower, Nalasopara East" sizes="220px" />
            </div>
          </div>
          <div className="absolute top-6 left-0 z-10 flex flex-col items-center rounded-[1.75rem] bg-white px-4 pt-3 pb-3 shadow-xl shadow-brand-900/20">
            <LegacyEmblem years={getSite().yearsOfSuccess} caption className="w-28 md:w-36" />
            <span className="font-display text-sm tracking-[0.2em] text-ink uppercase">of Legacy</span>
          </div>
        </div>

        <div>
          <div data-reveal>
            <Ornament className="mb-4 text-gold-500" />
            <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem]">
              {about.title} <span className="font-script text-[1.35em] font-normal text-gold-600">{about.titleAccent}</span>
            </h2>
            <ReadMore>{about.body}</ReadMore>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {about.points.map((pt, i) => (
              <li
                key={pt.label}
                data-reveal
                style={{ "--d": i * 90 } as React.CSSProperties}
                className="fx-card group relative flex flex-col items-center gap-3 rounded-2xl border border-line p-5 text-center transition hover:border-gold-500 hover:bg-cream"
              >
                <span className="fx-bob grid size-16 place-items-center rounded-2xl bg-gold-100 text-gold-600 transition group-hover:bg-brand-700 group-hover:text-white">
                  <Icon name={pt.icon} className="size-8" />
                </span>
                <span className="text-sm font-medium text-ink">{pt.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-6" data-reveal>
            <ButtonLink href="/about-us" variant="outline" className="whitespace-nowrap">
              {about.cta} <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <span className="hidden font-script text-3xl text-gold-600 sm:inline">Deep Group</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container-x mt-20">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-cream lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ "--d": i * 100 } as React.CSSProperties}
              className="relative flex flex-col items-center justify-center gap-1 border-line px-4 py-8 text-center odd:border-r lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dd className="font-display text-4xl text-brand-700 md:text-5xl">
                <CountUp value={s.value} decimals={(s as { decimals?: number }).decimals ?? 0} suffix={s.suffix} />
              </dd>
              <dt className="text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
