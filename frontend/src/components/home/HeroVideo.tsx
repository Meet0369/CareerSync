"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// Source video size and where its generator watermark sits (px in the source frame)
const FRAME_W = 1280;
const FRAME_H = 720;
const MARK_X = 1160;
const MARK_Y = 600;
const MARK_R = 42;

// Keep in sync with the video's object-position below: 35% across, 25% down
const POS_X = 0.35;
const POS_Y = 0.25;

/**
 * Looping hero background. object-cover fills the hero; object-position keeps the video's title and
 * tagline in view on wide, short screens. A small blurred patch is placed over the watermark, recomputed
 * for every size because object-cover changes where it lands.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [patch, setPatch] = useState<CSSProperties | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const place = () => {
      const w = video.clientWidth;
      const h = video.clientHeight;
      if (!w || !h) return;
      const k = Math.max(w / FRAME_W, h / FRAME_H); // object-cover scale
      const offX = (w - FRAME_W * k) * POS_X;
      const offY = (h - FRAME_H * k) * POS_Y;
      const r = MARK_R * k;
      setPatch({ left: offX + MARK_X * k - r, top: offY + MARK_Y * k - r, width: r * 2, height: r * 2 });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        src="/CarrerSync.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[35%_25%] -z-20 pointer-events-none saturate-[1.15] contrast-[1.05] dark:saturate-100 dark:contrast-100"
      />
      {patch && (
        <div
          aria-hidden="true"
          style={patch}
          className="absolute -z-[15] pointer-events-none rounded-full backdrop-blur-xl [mask-image:radial-gradient(closest-side,black_55%,transparent)]"
        />
      )}
    </>
  );
}
