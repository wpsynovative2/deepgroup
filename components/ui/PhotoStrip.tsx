import Link from "next/link";
import { MapPin } from "lucide-react";
import { getAllProjects } from "@/lib/data/projects";
import { FitImage } from "./FitImage";

/**
 * Auto-scrolling row of project buildings, each linking to its project. It uses the transparent
 * cut-outs, so every building is whole and stands on the same ground line. The brochure covers
 * carry their own text and shapes, which show up as junk when cropped into a strip.
 */
export function PhotoStrip() {
  const projects = getAllProjects().filter((p) => p.images.elevation);
  return (
    <section aria-label="Our buildings" className="fx-viewport overflow-hidden bg-white py-12 md:py-16">
      <div className="fx-strip flex w-max">
        {[0, 1].map((copy) => (
          // The second copy only makes the loop seamless, so it is hidden from assistive tech.
          <ul key={copy} className="flex gap-5 pr-5" aria-hidden={copy === 1 || undefined}>
            {projects.map((p) => (
              <li key={p.slug} className="w-52 md:w-60">
                <Link href={`/projects/${p.slug}`} tabIndex={copy === 1 ? -1 : undefined} className="group block text-center">
                  <span className="relative block h-64 overflow-hidden arch-sm border border-line bg-gradient-to-b from-white to-sand transition-colors group-hover:border-gold-500 md:h-80">
                    <span className="absolute inset-x-4 top-5 bottom-3">
                      <FitImage
                        cutout
                        src={p.images.elevation!.src}
                        alt={p.images.elevation!.alt}
                        sizes="240px"
                        className="origin-bottom transition duration-700 group-hover:scale-105"
                      />
                    </span>
                  </span>
                  <span className="mt-3 block truncate font-display text-lg text-ink">{p.name}</span>
                  <span className="flex items-center justify-center gap-1 text-xs text-muted">
                    <MapPin className="size-3.5 shrink-0 text-gold-600" aria-hidden />
                    <span className="truncate">{p.location.locality}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
