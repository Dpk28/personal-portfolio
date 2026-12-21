"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { mountPortrait, portraitOutline } from "@/lib/portrait";

export function HeroPortrait() {
  const source = useRef<HTMLImageElement>(null);
  const portrait = useRef<HTMLCanvasElement>(null);
  const code = useRef<HTMLCanvasElement>(null);
  const effects = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const image = source.current!;
    let cleanup: (() => void) | undefined;
    const start = () => {
      if (cleanup || !image.complete || !image.naturalWidth) return;
      cleanup = mountPortrait(image, portrait.current!, code.current!, effects.current!);
      setReady(Boolean(cleanup));
    };
    image.addEventListener("load", start);
    start();
    return () => {
      image.removeEventListener("load", start);
      cleanup?.();
    };
  }, []);

  return (
    <div className="art">
      <div className={ready ? "portrait ready" : "portrait"}>
        <svg width="0" height="0" aria-hidden="true">
          <clipPath id="portrait-outline" clipPathUnits="objectBoundingBox">
            <path d={portraitOutline} transform={`scale(${1 / 800})`} />
          </clipPath>
        </svg>
        <Image ref={source} src="/deepak-bansal.png" alt={`Portrait of ${site.name}`}
          preload unoptimized width={800} height={800} />
        <canvas ref={portrait} width={800} height={800} className="photo" aria-hidden="true" />
        <canvas ref={code} width={2240} height={1760} className="characters" aria-hidden="true" />
        <canvas ref={effects} width={1120} height={880} className="sparks" aria-hidden="true" />
      </div>
    </div>
  );
}
