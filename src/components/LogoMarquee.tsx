import { skillGroups } from "@/content/skills";

/** A slow strip of the tools I use most. Duplicated once for a seamless loop. */
export function LogoMarquee() {
  const items = skillGroups.flatMap((g) => g.skills).filter((s) => s.icon);
  const row = (key: string, hidden: boolean) => (
    <ul key={key} className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s.name} className="flex items-center gap-2.5 text-sm font-medium text-mist">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d={s.icon!.path} />
          </svg>
          {s.name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y border-white/10 py-5" aria-label="Tools I work with">
      <div className="flex w-max">
        {row("a", false)}
        {row("b", true)}
      </div>
    </div>
  );
}
