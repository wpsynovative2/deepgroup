import Image from "next/image";

/**
 * One cut-out building standing centred on the bottom edge of its (positioned) parent. The image
 * keeps its own proportions, so the side fade lands exactly on the cut-off edges of its ground.
 */
export function SoloBuilding({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="hero-rise absolute inset-0 flex items-end justify-center">
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={1800}
        preload
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 640px, 90vw"
        className="h-auto max-h-full w-auto max-w-full [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      />
    </div>
  );
}
