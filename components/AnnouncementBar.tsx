"use client";

import { useEffect, useRef } from "react";
import { announcements } from "@/lib/catalog";

// Measured on the reference: the ticker drifts left at a constant 20px/s.
const SPEED_PX_PER_SECOND = 20;

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {announcements.map((text) => (
        <span key={text} className="ticker__item">
          <p>{text}</p>
          <span className="ticker__dot">·</span>
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementBar() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return;
    const update = () => {
      const width = first.getBoundingClientRect().width;
      track.style.setProperty("--ticker-shift", `-${width}px`);
      track.style.setProperty("--ticker-duration", `${width / SPEED_PX_PER_SECOND}s`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(first);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="ticker" role="region" aria-label="Store announcements">
      <div className="ticker__track" ref={trackRef}>
        <Group />
        <Group hidden />
        <Group hidden />
        <Group hidden />
      </div>
    </div>
  );
}
