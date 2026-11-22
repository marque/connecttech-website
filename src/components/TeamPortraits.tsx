"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gallery from "./KickoffGallery.module.css";
import styles from "@/app/page.module.css";

const photos = [
  { src: "/images/connectech-team-bioglow.webp", alt: "Seven ConnecTech teammates in yellow team shirts, gathered outdoors." },
  { src: "/images/connectech-team-bench.webp", alt: "The team posing playfully around a bench at Bayview Glen." },
];

export default function TeamPortraits() {
  const [selected, setSelected] = useState<number | null>(null);
  const index = selected ?? 0;
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || !ready) return;
    const timer = window.setTimeout(() => setSelected(current => 1 - (current ?? 0)), 8000);
    return () => window.clearTimeout(timer);
  }, [index, playing, ready]);

  return (
    <div className={styles.portraits} role="group" aria-label="ConnecTech team photos">
      <button
        type="button"
        className={gallery.photo}
        aria-label={`Photo ${index + 1} of 2: ${photos[index].alt} Show next photo`}
        onClick={() => {
          if (!swiped.current) setSelected(current => 1 - (current ?? 0));
          swiped.current = false;
        }}
        onPointerDown={event => {
          swiped.current = false;
          touchStart.current = event.pointerType === "touch" ? { x: event.clientX, y: event.clientY } : null;
        }}
        onPointerUp={event => {
          if (!touchStart.current) return;
          const dx = Math.abs(event.clientX - touchStart.current.x);
          const dy = Math.abs(event.clientY - touchStart.current.y);
          touchStart.current = null;
          if (dx > 40 && dx > dy) {
            swiped.current = true;
            setSelected(current => 1 - (current ?? 0));
          }
        }}
        onPointerCancel={() => { touchStart.current = null; }}
      >
        <span className={styles.portraitTrack} data-started={selected !== null}>
          {photos.map((photo, i) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              aria-hidden={index !== i}
              width={2048}
              height={1366}
              priority={i === 0}
              loading={i === 1 ? "eager" : undefined}
              onLoad={i === 1 ? () => setReady(true) : undefined}
              sizes="(max-width: 900px) 92vw, 820px"
            />
          ))}
        </span>
        <span className={gallery.next} aria-hidden="true">Next photo →</span>
      </button>
      <div className={gallery.dots} role="group" aria-label="Choose a team photo">
        {photos.map((photo, i) => (
          <button key={photo.src} type="button" className={`${gallery.dot} ${index === i ? gallery.activeDot : ""}`}
            aria-label={`Show team photo ${i + 1}`} aria-pressed={index === i} onClick={() => { if (index !== i) setSelected(i); }} />
        ))}
      </div>
    </div>
  );
}
