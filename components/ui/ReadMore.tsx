import { Plus } from "lucide-react";

/** Keeps long copy one tap away: it stays in the page for readers and search engines. */
export function ReadMore({ label = "Read more", children }: { label?: string; children: string }) {
  return (
    <details className="mt-5 max-w-lg">
      <summary className="inline-flex cursor-pointer items-center gap-2 font-medium text-brand-700">
        <span className="grid size-8 place-items-center rounded-full bg-gold-100">
          <Plus className="acc-icon size-4 transition-transform" aria-hidden />
        </span>
        {label}
      </summary>
      <p className="pt-3 text-muted">{children}</p>
    </details>
  );
}
