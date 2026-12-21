import Image from "next/image";
import type { Skill } from "@/content/skills";

export function SkillTile({ skill }: { skill: Skill }) {
  return (
    <li>
      {skill.logo ? (
        <Image {...skill.logo} alt="" unoptimized />
      ) : skill.icon ? (
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"
          fill={skill.tint ?? (skill.icon.hex === "000000" ? "currentColor" : `color-mix(in srgb, #${skill.icon.hex} 72%, white)`)}>
          <path d={skill.icon.path} />
        </svg>
      ) : (
        <span className="fallback-mark" aria-hidden="true">{skill.name[0]}</span>
      )}
      {skill.name}
    </li>
  );
}
