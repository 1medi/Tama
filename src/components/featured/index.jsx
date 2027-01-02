"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = ["/tama.jpg", "/3.jpg", "/2.jpg", "/IMG_8646.jpg"];

export default function Featured({ slides, pause, play }) {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!still.matches && !document.hidden) {
        setCurrent((c) => (c + 1) % images.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [auto]);

  const [title, text] = slides[current];

  return (
    <div className="tm-featured">
      <div className="tm-screen">
        <Image
          key={current}
          src={images[current]}
          alt=""
          fill
          preload={current === 0}
          sizes="(max-width: 760px) 100vw, 490px"
        />
        <div className="tm-screen-caption">
          <strong>{title}</strong>
          <span>{text}</span>
        </div>
        <button
          type="button"
          className="tm-pause"
          aria-label={auto ? pause : play}
          onClick={() => setAuto(!auto)}
        >
          <span aria-hidden="true" className={auto ? "tm-icon-pause" : "tm-icon-play"} />
        </button>
      </div>
      <div className="tm-picker">
        {slides.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === current}
            onClick={() => {
              setCurrent(i);
              setAuto(false);
            }}
          >
            <span className="tm-picker-img">
              <Image src={images[i]} alt="" fill sizes="60px" />
            </span>
            <span>{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
