import Image from "next/image";
import { FitImage } from "@/components/ui/FitImage";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { LeafSprig } from "@/components/decor/Botanical";
import { Ornament } from "@/components/decor/Ornament";
import { getProjectBySlug } from "@/lib/data/projects";
import { SoloBuilding } from "@/components/ui/SoloBuilding";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  accent?: string;
  subtitle?: string;
  crumbs: Array<{ name: string; href: string }>;
  children?: ReactNode;
  /** Replaces the artwork on the right, e.g. with contact cards. */
  aside?: ReactNode;
  /**
   * Up to three project slugs whose cut-out buildings stand on the bottom edge of the hero,
   * filling its right half. With three, the middle one is in front.
   */
  skyline?: string[];
  /** A photo that fades into the right half, for pages where buildings don't fit the subject. */
  photo?: { src: string; alt: string; badge?: string };
};

/*
 * Where each building stands, by how many there are. The masks fade out the straight edges
 * where each render's ground is cut off, without reaching the towers.
 */
const EDGES = "[mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]";
const LEFT_EDGE = "[mask-image:linear-gradient(90deg,transparent_1%,rgb(0_0_0/0.35)_10%,#000_22%)]";
const RIGHT_EDGE = "[mask-image:linear-gradient(90deg,#000_66%,rgb(0_0_0/0.35)_84%,transparent_99%)]";

// A lone building is drawn by <SoloBuilding />; two or three use these slots.
const SLOTS = [
  [
    { box: `left-0 h-[82%] w-[52%] ${LEFT_EDGE}`, delay: 250 },
    { box: `right-0 z-10 h-full w-[58%] ${EDGES}`, delay: 100 },
  ],
  [
    { box: `left-0 h-[80%] w-[46%] ${LEFT_EDGE}`, delay: 250 },
    { box: `left-[24%] z-10 h-full w-[52%] ${EDGES}`, delay: 100 },
    { box: `right-0 h-[76%] w-[46%] ${RIGHT_EDGE}`, delay: 400 },
  ],
];

const DEFAULT_SKYLINE = ["deep-landmark", "ankur-grandeur", "deep-crown"];

/** Inner-page hero: cream panel, script accent, and buildings or a photo on the right. */
export function PageHero({ title, accent, subtitle, crumbs, children, aside, skyline = DEFAULT_SKYLINE, photo }: Props) {
  const buildings = aside || photo ? [] : skyline.flatMap((slug) => getProjectBySlug(slug)?.images.elevation ?? []).slice(0, 3);
  const slots = SLOTS[buildings.length - 2];
  return (
    <section className={cn("grain relative overflow-hidden bg-cream pt-32 pb-16 md:pt-40 md:pb-24", !aside && "lg:min-h-[680px]")}>
      <LeafSprig className="absolute top-24 -left-10 h-64 w-40 -rotate-12 text-gold-500/30 md:h-80" />
      <div aria-hidden className="absolute top-1/3 right-[38%] hidden size-28 text-gold-500/30 dot-grid lg:block" />
      {photo ? (
        <div className="absolute inset-y-0 right-0 hidden w-[54%] overflow-hidden lg:block">
          <Image src={photo.src} alt={photo.alt} fill preload loading="eager" sizes="(min-width: 1024px) 54vw, 1px" quality={85} className="fx-kenburns object-cover" />
          {/* Cream washes so the photo melts into the panel and the header stays readable. */}
          <div aria-hidden className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-cream to-transparent" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cream via-cream/80 to-transparent" />
          {photo.badge ? (
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-6 py-3 font-display text-2xl whitespace-nowrap text-brand-700 shadow-xl backdrop-blur">
              {photo.badge}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Breadcrumbs items={crumbs} className="hero-rise mb-8" />
          <Ornament className="hero-rise mb-5 text-gold-500" />
          <h1 className="hero-rise text-[2.4rem] leading-[1.05] md:text-[3.4rem]" style={{ "--d": 100 } as React.CSSProperties}>
            {title}
            {accent ? (
              <>
                {" "}
                <span className="block font-script text-[1.12em] sm:text-[1.3em] leading-[1.1] font-normal text-gold-600">{accent}</span>
              </>
            ) : null}
          </h1>
          {subtitle ? (
            <p className="hero-rise mt-5 max-w-xl text-lg text-muted" style={{ "--d": 200 } as React.CSSProperties}>
              {subtitle}
            </p>
          ) : null}
          {children ? (
            <div className="hero-rise mt-8" style={{ "--d": 300 } as React.CSSProperties}>
              {children}
            </div>
          ) : null}
        </div>
        {aside}
      </div>
      {buildings.length ? (
        <div className="absolute top-24 right-[max(0px,calc((100%-1440px)/2))] bottom-0 hidden w-[50%] max-w-[780px] lg:block">
          {slots ? (
            buildings.map((b, i) => (
              <div key={b.src} className={cn("hero-rise absolute bottom-0", slots[i]?.box)} style={{ "--d": slots[i]?.delay } as React.CSSProperties}>
                <FitImage cutout src={b.src} alt={b.alt} preload sizes="(min-width: 1024px) 520px, 1px" />
              </div>
            ))
          ) : (
            <SoloBuilding src={buildings[0]!.src} alt={buildings[0]!.alt} />
          )}
        </div>
      ) : null}
    </section>
  );
}
