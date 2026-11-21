'use client';

import Image from 'next/image';
import { forwardRef, useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { CLIP_COLORS, aspectLabel, resolutionLabel, type Clip } from '@/lib/reel';
import { IconChevron, IconPlay } from '@/components/ui/Icons';

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, '0');
const timecode = (s: number) => `00:${pad(Math.floor(s / 60))}:${pad(Math.floor(s) % 60)}:${pad(Math.floor((s % 1) * FPS))}`;

const IconPause = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <rect x="6" y="5" width="4" height="14" rx="1.2" />
    <rect x="14" y="5" width="4" height="14" rx="1.2" />
  </svg>
);

type Props = {
  clips: Clip[];
  index: number;
  playing: boolean;
  onIndex: (i: number) => void;
  onPlaying: (p: boolean) => void;
};

/**
 * Program monitor: plays the client spots back to back like a showreel. Real timecode and a
 * progress bar are written straight to the DOM each frame; playback pauses while off-screen.
 */
export const Monitor = forwardRef<HTMLElement, Props>(function Monitor({ clips, index, playing, onIndex, onPlaying }, ref) {
  const { t } = useI18n();
  const r = t.reel;
  const clip = clips[index] ?? clips[0];
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // Only a blocked autoplay flips the state; AbortError just means a pause/source change interrupted it.
    if (playing && visible) v.play().catch((e: DOMException) => e.name === 'NotAllowedError' && onPlaying(false));
    else v.pause();
  }, [playing, visible, clip.src, onPlaying]);

  // Timecode + progress, without re-rendering React.
  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v && bar.current && tc.current) {
        const p = v.duration ? v.currentTime / v.duration : 0;
        bar.current.style.transform = `scaleX(${p})`;
        tc.current.textContent = timecode(v.currentTime);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const step = (dir: 1 | -1) => onIndex((index + dir + clips.length) % clips.length);
  const portrait = clip.w / clip.h < 1.3;
  const title = r.bin.titles[clip.id];
  const color = CLIP_COLORS[clip.category];

  return (
    <figure ref={ref} data-reveal="mask" className="relative overflow-hidden rounded-[2rem] bg-[#22323F] p-3 shadow-lift lg:col-span-8">
      <div ref={frame} className="relative aspect-video overflow-hidden rounded-[1.4rem] bg-ink">
        {/* Vertical spots sit on a soft, blurred plate of their own poster frame. */}
        {portrait && (
          <Image
            key={`bg-${clip.src}`}
            src={clip.poster}
            alt=""
            fill
            sizes="40vw"
            className="clip-in scale-125 object-cover opacity-60 blur-2xl"
          />
        )}
        <video
          key={clip.src}
          ref={video}
          className={`clip-in absolute inset-0 h-full w-full ${portrait ? 'object-contain' : 'object-cover'}`}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          preload="metadata"
          loop={clips.length === 1}
          onEnded={() => step(1)}
          aria-label={title}
        />
        {/* Title-safe guides */}
        <span aria-hidden className="pointer-events-none absolute inset-[7%] rounded-md border border-white/35" />
        <span aria-hidden className="pointer-events-none absolute inset-[12%] rounded-md border border-dashed border-white/25" />
        <span className="absolute left-3 top-3 rounded-full bg-snow/92 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink sm:left-4 sm:top-4 sm:text-xs">
          PGM<span className="hidden sm:inline"> · {r.monitor}</span>
        </span>
        <span
          className="absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold sm:right-4 sm:top-4 sm:text-xs uppercase tracking-[0.16em] text-snow"
          style={{ backgroundColor: color }}
        >
          {r.bin.categories[clip.category]}
        </span>
        <span className="absolute bottom-4 right-3 flex items-center sm:bottom-5 sm:right-4 gap-2 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-snow backdrop-blur">
          <span className={`size-2 rounded-full bg-coral ${playing ? 'anim-blink' : ''}`} />
          <span ref={tc} className="tabular-nums">
            00:00:00:00
          </span>
        </span>
        {!playing && (
          <button
            type="button"
            onClick={() => onPlaying(true)}
            aria-label={r.play}
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-snow/92 text-ink shadow-lift backdrop-blur transition-transform duration-500 ease-out-expo hover:scale-105"
          >
            <IconPlay className="ml-1 size-8" />
          </button>
        )}
        {/* Playhead progress */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <span ref={bar} className="block h-full origin-left bg-copper" style={{ transform: 'scaleX(0)' }} />
        </span>
      </div>

      <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 px-2 pb-1 pt-3 text-sm font-semibold text-snow/75">
        <span className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={r.prev}
            className="grid size-9 place-items-center rounded-full bg-white/10 text-snow transition-colors hover:bg-white/20"
          >
            <IconChevron className="size-4 rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => onPlaying(!playing)}
            aria-label={playing ? r.pause : r.play}
            className="grid size-9 place-items-center rounded-full bg-snow text-ink transition-transform hover:scale-105"
          >
            {playing ? <IconPause className="size-4" /> : <IconPlay className="ml-0.5 size-4" />}
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={r.next}
            className="grid size-9 place-items-center rounded-full bg-white/10 text-snow transition-colors hover:bg-white/20"
          >
            <IconChevron className="size-4 -rotate-90" />
          </button>
        </span>
        <span className="order-last min-w-0 basis-full truncate px-1 font-bold text-snow sm:order-none sm:basis-0 sm:flex-1 sm:px-0" aria-live="polite">
          {title}
        </span>
        <span className="ml-auto tabular-nums sm:ml-0">
          {pad(index + 1)} / {pad(clips.length)} · {resolutionLabel(clip)} · {aspectLabel(clip)}
        </span>
      </figcaption>
    </figure>
  );
});
