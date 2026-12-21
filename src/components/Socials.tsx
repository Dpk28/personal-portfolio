import { siGithub } from "simple-icons";
import { site } from "@/content/site";
import { Icon } from "./Icon";

export function Socials() {
  return (
    <div className="socials">
      <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)">
        <svg width="21" height="21" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d={siGithub.path} />
        </svg>
      </a>
      <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)">
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M2.5 1h19A1.5 1.5 0 0 1 23 2.5v19a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 1 21.5v-19A1.5 1.5 0 0 1 2.5 1ZM7.6 9.3H4.2v10.5h3.4V9.3ZM5.9 4A1.95 1.95 0 1 0 5.9 7.9 1.95 1.95 0 1 0 5.9 4ZM13 9.3H9.8v10.5H13v-5.2c0-1.5.3-2.9 2.2-2.9s1.9 1.7 1.9 3v5.1h3.2V14c0-3-.6-5-4-5a3.6 3.6 0 0 0-3.3 1.8V9.3Z" />
        </svg>
      </a>
      <a href={`mailto:${site.links.email}`} aria-label={`Email ${site.name}`}><Icon name="mail" size={22} /></a>
    </div>
  );
}
