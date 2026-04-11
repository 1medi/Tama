"use client";

import { useEffect, useState } from "react";
import { getHours } from "@/data/store";

// Null until mounted: pages are prerendered, so the server can't know the time.
export default function useHours() {
  const [hours, setHours] = useState(null);

  useEffect(() => {
    const update = () => setHours(getHours(new Date()));
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return hours;
}
