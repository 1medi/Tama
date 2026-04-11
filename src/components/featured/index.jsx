"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/tama.jpg", title: "The Store", text: "Look for the orange awning at 698 Kingsway." },
  { src: "/3.jpg", title: "The Produce", text: "Fresh fruit and veggies every day." },
  { src: "/2.jpg", title: "The Shelves", text: "Canned goods, sauces and pantry staples." },
  { src: "/IMG_8646.jpg", title: "The Peppers", text: "Stocked by hand, right on Kingsway." },
];

export default function Featured() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      5000
    );
    return () => clearInterval(timer);
  }, [auto]);

  const slide = slides[current];

  return (
    <div className="tm-featured">
      <div className="tm-screen">
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.text}
          fill
          priority={current === 0}
          sizes="(max-width: 760px) 100vw, 500px"
        />
        <div className="tm-screen-caption">
          <strong>{slide.title}</strong>
          <span>{slide.text}</span>
        </div>
      </div>
      <div className="tm-picker">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-pressed={i === current}
            onClick={() => {
              setCurrent(i);
              setAuto(false);
            }}
          >
            <span className="tm-picker-img">
              <Image src={s.src} alt="" fill sizes="70px" />
            </span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
