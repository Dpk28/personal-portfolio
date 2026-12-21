"use client";

import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

type GalleryItem = { title: string; preview: ReactNode; detail: ReactNode };

export function Gallery({ type, items }: { type: "project" | "award"; items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const item = active === null ? null : items[active];

  function step(direction: number) {
    setActive((index) => ((index ?? 0) + items.length + direction) % items.length);
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <>
      <div className={`gallery ${type}-grid`}>
        {items.map(({ title, preview }, index) => (
          <Reveal key={title} delay={index % (type === "project" ? 2 : 3) * 65}>
            <article className={`${type} gallery-card`}>
              {preview}
              <button type="button" aria-label={`View ${title}`} aria-haspopup="dialog"
                className="gallery-trigger" onClick={() => {
                  setActive(index);
                  dialog.current?.showModal();
                }}>
                <span className="glass"><Icon name={type === "project" ? "diagonal" : "expand"} /></span>
              </button>
            </article>
          </Reveal>
        ))}
      </div>
      <dialog ref={dialog} className={`viewer ${type}-viewer`} aria-label={item?.title}
        onClose={() => setActive(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        <div className="viewer-toolbar">
          <div className="flex items-center gap-2">
            <button type="button" aria-label={`Previous ${type}`} onClick={() => step(-1)}>
              <Icon name="arrow" className="rotate-180" />
            </button>
            <button type="button" aria-label={`Next ${type}`} onClick={() => step(1)}>
              <Icon name="arrow" />
            </button>
            <span>{(active ?? 0) + 1} / {items.length}</span>
          </div>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            <Icon name="plus" size={24} className="rotate-45" />
          </button>
        </div>
        <div className="viewer-content" key={active} aria-live="polite">{item?.detail}</div>
      </dialog>
    </>
  );
}
