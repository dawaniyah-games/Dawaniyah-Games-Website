import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { prefersReducedMotion } from '../../../hooks/useReducedMotion';

interface GameVideoProps {
  /** File name in public/games, without the extension. */
  name: string;
  label: string;
}

/**
 * A silent gameplay clip in a phone frame. Nothing downloads until it is on screen, it stops when it
 * leaves, and it waits for a tap when the visitor prefers reduced motion.
 */
export function GameVideo({ name, label }: GameVideoProps) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const stoppedRef = useRef(prefersReducedMotion());
  const [playing, setPlaying] = useState(false);
  const base = `${import.meta.env.BASE_URL}games/${name}`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write the muted attribute, and browsers only let muted video start by itself.
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stoppedRef.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [name]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    stoppedRef.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="game-video">
      <video
        key={name}
        ref={videoRef}
        src={`${base}.mp4`}
        poster={`${base}.webp`}
        width={540}
        height={960}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="game-video-toggle" onClick={toggle} aria-label={playing ? t('portfolio.pauseVideo') : t('portfolio.playVideo')}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
