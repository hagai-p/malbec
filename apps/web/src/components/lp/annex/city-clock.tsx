"use client";

import { useEffect, useState } from "react";

/** Live local time in a city, updated every 30 seconds. Rendered after load to avoid a server/client mismatch. */
export function CityClock({ tz }: { tz: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [tz]);
  return <span suppressHydrationWarning>{time || "--:--"}</span>;
}
