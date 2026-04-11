"use client";

import useHours from "@/components/useHours";
import { formatHour, formatHours, store } from "@/data/store";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function StoreHours() {
  const hours = useHours();
  const special = store.specialHours;
  const showNotice = special && (hours?.showNotice ?? true);

  return (
    <>
      {showNotice && (
        <p className="tm-notice">
          <strong>{special.label} hours:</strong> for the month of {special.label} we will
          be open from {formatHour(special.opens)} to {formatHour(special.closes)}.
        </p>
      )}
      <table className="tm-hours">
        <tbody>
          {days.map((d) => (
            <tr key={d}>
              <th scope="row">{d}</th>
              <td>{formatHours(hours?.today ?? store.hours)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
