"use client";

import useHours from "@/components/useHours";
import { formatHours, store } from "@/data/store";

export default function StoreHours({ days, noticeLabel, noticeText }) {
  const hours = useHours();
  const showNotice = store.specialHours && (hours?.showNotice ?? true);

  return (
    <>
      {showNotice && (
        <p className="tm-notice">
          <strong>{noticeLabel}</strong> {noticeText}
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
