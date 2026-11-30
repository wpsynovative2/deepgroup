import { WhatsAppIcon } from "@/components/decor/SocialIcons";

const GREETING = "Hi Deep Group, I'd like to know more about your projects.";

/** wa.me chat link with the standard opening message filled in. */
export const whatsappHref = (number: string) => `https://wa.me/${number}?text=${encodeURIComponent(GREETING)}`;

/** Floating WhatsApp button, desktop only: on phones the bottom action bar already carries one. */
export function WhatsAppFab({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={whatsappHref(whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Deep Group on WhatsApp"
      className="group fixed right-6 bottom-6 z-40 hidden rounded-full outline-none lg:block"
    >
      <span className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-ink opacity-0 shadow-lg ring-1 ring-line transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
        Chat with us on WhatsApp
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-gold-500/50">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s] motion-reduce:hidden" />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </a>
  );
}
