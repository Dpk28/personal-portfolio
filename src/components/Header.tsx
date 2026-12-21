"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { Icon } from "./Icon";

export function Header() {
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const sections = document.querySelectorAll("main > section[id]");
      const line = window.innerHeight * 0.35;
      let id = "";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) id = section.id;
      });
      if (sections.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        id = "contact";
      }
      setCurrent(id);
      header.current?.classList.toggle("scrolled", window.scrollY > 28);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("focusin", outside);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead" data-open={open}>
      <div className="shell header-row">
        <Link className="wordmark" href="/#home" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <svg viewBox="0 0 67 36" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M6 2h13a16 16 0 0 1 0 32H0L6 2Zm6 7L8.7 27h10.1a9 9 0 0 0 0-18H12Z" />
            <path d="M33 2h17c11 0 13.7 11 6 15 6.8 5.4 1.8 17-8.5 17H29.8a19.8 19.8 0 0 0 5.9-7H48c5.7 0 6.2-6 1.3-6H37.8c.4-2 .4-4.1.1-6h11.4c4.3 0 5.1-6 .2-6H36a20 20 0 0 0-6.3-7Z" />
            <circle cx="63" cy="30.7" r="3.3" fill="var(--accent)" />
          </svg>
        </Link>
        <Link href="/#contact" className="button glass contact-link" onClick={() => setOpen(false)}>
          Let’s talk <Icon name="diagonal" size={17} />
        </Link>
        <button type="button" ref={menuButton} className="mobile-toggle glass"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav className="glass" id="navigation" aria-label="Primary">
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === `/#${current}` ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
