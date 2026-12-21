"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { site } from "@/content/site";

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return <span className="local-time"><Icon name="globe" size={16} />{site.location} {time && <span>{time} IST</span>}</span>;
}
