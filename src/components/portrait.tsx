"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Toggle } from "@ui-sdk/react/toggle";
import { paintPortrait } from "@/lib/portrait";

export function Portrait({ active }: { active: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const [ink, setInk] = useState(true);

  useEffect(() => {
    const source = image.current!;
    const canvas = surface.current!;
    let dispose: (() => void) | undefined;

    function start() {
      if (!source.naturalWidth) return;
      dispose = paintPortrait(source, canvas);
    }
    if (source.complete) start();
    else source.addEventListener("load", start);
    return () => {
      source.removeEventListener("load", start);
      dispose?.();
    };
  }, []);

  return (
    <>
      <div className="portrait" data-ink={ink} data-active={active}>
        <Image
          src="/images/portrait.webp"
          alt="João Costa, wearing sunglasses and smiling"
          width={1254}
          height={1254}
          ref={image}
          preload
          unoptimized
        />
        <canvas aria-hidden="true" ref={surface} />
      </div>
      <Toggle className="fx micro" aria-label="Portrait effects" pressed={ink} onPressedChange={setInk}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <circle
              key={i}
              cx={2.5 + (i % 4) * 5}
              cy={2.5 + Math.floor(i / 4) * 5}
              r={0.65 + ((i % 4) + Math.floor(i / 4)) * 0.24}
            />
          ))}
        </svg>
        <span>FX {ink ? "ON" : "OFF"}</span>
      </Toggle>
    </>
  );
}
