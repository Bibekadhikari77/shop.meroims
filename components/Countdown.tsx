"use client";

import { useEffect, useState } from "react";

// Counts down to the end of the current day; the sale "resets" daily.
function remaining() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return Math.max(0, end.getTime() - now.getTime());
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ dark }: { dark?: boolean }) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    setMs(remaining());
    const t = setInterval(() => setMs(remaining()), 1000);
    return () => clearInterval(t);
  }, []);

  const s = ms === null ? null : Math.floor(ms / 1000);
  const parts =
    s === null ? ["--", "--", "--"] : [pad(Math.floor(s / 3600)), pad(Math.floor((s % 3600) / 60)), pad(s % 60)];

  return (
    <div className={`countdown${dark ? " countdown--dark" : ""}`} role="timer" aria-label="Time left in flash sale">
      {parts.map((p, i) => (
        <span key={i} className="countdown__unit">
          <span className="countdown__num">{p}</span>
          <span className="countdown__label">{["Hrs", "Min", "Sec"][i]}</span>
        </span>
      ))}
    </div>
  );
}
