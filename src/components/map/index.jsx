"use client";

import { useState } from "react";

// Google Maps is heavy and sets cookies, so it only loads when asked for.
export default function Map({ button, title }) {
  const [show, setShow] = useState(false);
  if (!show) {
    return (
      <button type="button" className="tm-map tm-map-button" onClick={() => setShow(true)}>
        <span className="tm-btn">{button}</span>
      </button>
    );
  }
  return (
    <iframe
      src="https://www.google.com/maps?q=698+Kingsway+Vancouver+BC&output=embed"
      className="tm-map"
      referrerPolicy="no-referrer-when-downgrade"
      title={title}
      tabIndex={0}
      ref={(el) => el?.focus()}
    />
  );
}
