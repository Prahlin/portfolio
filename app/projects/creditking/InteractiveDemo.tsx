"use client";

import { useEffect, useRef } from "react";
import styles from "./template.module.css";

export function InteractiveDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          // Native controls remain available if the browser blocks autoplay.
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <figure className={`interactive-demo-device ${styles.phone}`}>
      <video
        aria-label="CreditKing prototype walkthrough"
        className={styles.screen}
        controls
        muted
        playsInline
        poster="/images/credit-king/screens/log-in-screen@4x.png"
        preload="metadata"
        ref={videoRef}
        src="/videos/credit-king/interactive-demo.mp4"
      />
    </figure>
  );
}
