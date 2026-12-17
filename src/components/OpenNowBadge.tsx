"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";

// SSR-safe: shows a static fallback until mounted, then computes against
// America/Los_Angeles so it's correct regardless of visitor timezone.
export default function OpenNowBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    function compute() {
      const now = new Date(
        new Date().toLocaleString("en-US", { timeZone: site.hours.timezone })
      );
      const minutes = now.getHours() * 60 + now.getMinutes();
      const opens = 11 * 60;
      const closes = 22 * 60;
      if (minutes >= opens && minutes < closes) {
        setStatus("Open now");
      } else {
        setStatus("Closed · Opens 11 AM");
      }
    }
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-montserrat text-xs tracking-wide text-muted ${className}`}>
      {status ?? "Open daily 11 AM–10 PM"}
    </span>
  );
}
