"use client";

import useHours from "@/components/useHours";
import { formatHour, getHours } from "@/data/store";

const DAY = 24 * 60 * 60 * 1000;

export default function OpenNow({ t }) {
  const hours = useHours();
  if (!hours) return <span className="tm-status">{t.idle}</span>;

  const { isOpen, today, hour } = hours;
  // After closing, the next opening is tomorrow, which may have other hours.
  const next =
    hour >= today.closes ? getHours(new Date(Date.now() + DAY)).today : today;

  return (
    <span className={`tm-status ${isOpen ? "is-open" : "is-closed"}`}>
      <i aria-hidden="true" />
      {isOpen
        ? t.open.replace("{time}", formatHour(today.closes))
        : t.closed.replace("{time}", formatHour(next.opens))}
    </span>
  );
}
