import { Icon } from "./Icon";

/** Picks an icon from the words of a project highlight. */
const RULES: Array<[RegExp, string]> = [
  [/station|metro|train/i, "transport"],
  [/shop|retail/i, "store"],
  [/roof|sky|terrace/i, "sun"],
  [/pool|swim/i, "waves"],
  [/gym|fitness/i, "dumbbell"],
  [/park(ing)?\b|car/i, "car"],
  [/garden|lawn|green|tree/i, "trees"],
  [/school|college/i, "education"],
  [/hospital|health/i, "health"],
  [/road|highway|flyover|link/i, "road"],
  [/industr|factory|gala|unit/i, "factory"],
  [/power|electric|kva/i, "zap"],
  [/height|floor|storey|tower/i, "building"],
  [/bhk|home|flat|residen/i, "home"],
];

export const iconFor = (text: string) => RULES.find(([re]) => re.test(text))?.[1] ?? "sparkles";

/** Project highlights as icon tiles with a short caption. */
export function Highlights({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-3 gap-3 ${className}`}>
      {items.map((h, i) => (
        <li key={h} className="group flex flex-col items-center gap-2 text-center" style={{ "--d": i * 90 } as React.CSSProperties}>
          <span className="fx-bob grid size-14 place-items-center rounded-2xl bg-gold-100 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
            <Icon name={iconFor(h)} className="size-6" />
          </span>
          <span className="text-xs leading-snug text-muted">{h}</span>
        </li>
      ))}
    </ul>
  );
}
