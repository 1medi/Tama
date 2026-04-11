"use client";

import useHours from "@/components/useHours";
import { formatHour, getHours } from "@/data/store";

const DAY = 24 * 60 * 60 * 1000;

export default function OpenNow() {
  const hours = useHours();
  if (!hours) return <span className="tm-status">Open daily</span>;

  const { isOpen, today, hour } = hours;
  // After closing, the next opening is tomorrow, which may have other hours.
  const next =
    hour >= today.closes ? getHours(new Date(Date.now() + DAY)).today : today;

  return (
    <span className={`tm-status ${isOpen ? "is-open" : "is-closed"}`}>
      <i aria-hidden="true" />
      {isOpen
        ? `Open now until ${formatHour(today.closes)}`
        : `Closed now, opens ${formatHour(next.opens)}`}
    </span>
  );
}
