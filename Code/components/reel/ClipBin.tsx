'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { CLIP_CATEGORIES, CLIP_COLORS, aspectLabel, formatDuration, type Clip, type ClipCategory } from '@/lib/reel';
import { cn, d } from '@/lib/utils';
import { IconFilm, IconPlay } from '@/components/ui/Icons';

type Filter = ClipCategory | 'all';

function Tile({ clip, flex, onAir, onPick, delay }: { clip: Clip; flex: string; onAir: boolean; onPick: () => void; delay: number }) {
  const { t } = useI18n();
  const b = t.reel.bin;
  const [hover, setHover] = useState(false);
  const ar = clip.w / clip.h;
  const title = b.titles[clip.id];
  const preview = () => setHover(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <li className="chip-in min-w-0" style={{ ...d(delay), flex }}>
      <button
        type="button"
        onClick={onPick}
        onMouseEnter={preview}
        onMouseLeave={() => setHover(false)}
        onFocus={preview}
        onBlur={() => setHover(false)}
        aria-label={`${b.play}: ${title}`}
        aria-current={onAir || undefined}
        className={cn(
          'group @container relative block w-full overflow-hidden rounded-[1.25rem] bg-sand shadow-soft ring-4 transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift',
          onAir ? 'ring-coral' : 'ring-snow',
        )}
        style={{ aspectRatio: `${clip.w} / ${clip.h}` }}
      >
        <Image
          src={clip.poster}
          alt=""
          fill
          sizes={`(min-width: 1024px) ${Math.round(ar * 230)}px, ${Math.round(ar * 190)}px`}
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
        />
        {hover && (
          <video
            className="clip-in absolute inset-0 h-full w-full object-cover"
            src={clip.src}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
          />
        )}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />

        <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
          <span className="rounded-full bg-ink/70 px-2 py-0.5 text-[11px] font-bold tabular-nums text-snow backdrop-blur">
            {formatDuration(clip.dur)}
          </span>
          <span className="hidden rounded-full bg-snow/85 px-2 py-0.5 text-[11px] font-extrabold tabular-nums text-ink backdrop-blur @[10rem]:inline">
            {aspectLabel(clip)}
          </span>
        </span>

        {onAir ? (
          <span className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-coral px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-snow">
            <span className="anim-blink size-1.5 rounded-full bg-snow" />
            <span className="hidden @[10rem]:inline">{b.onAir}</span>
          </span>
        ) : (
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-snow/92 text-ink opacity-0 shadow-lift transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <IconPlay className="ml-0.5 size-5" />
          </span>
        )}

        <span className="absolute inset-x-3 bottom-2.5 text-left">
          <span
            className="block text-[10px] font-extrabold uppercase tracking-[0.16em]"
            style={{ color: `color-mix(in srgb, ${CLIP_COLORS[clip.category]} 45%, white)` }}
          >
            {b.categories[clip.category]}
          </span>
          <span className="mt-0.5 hidden truncate font-display text-[1.05rem] font-medium leading-tight text-snow @[8.5rem]:block">
            {title}
          </span>
        </span>
      </button>
    </li>
  );
}

/** The client spots, filterable by category, laid out as a justified "media bin". */
export function ClipBin({
  filter,
  clips,
  onAirSrc,
  onFilter,
  onPick,
}: {
  filter: Filter;
  clips: Clip[];
  onAirSrc: string;
  onFilter: (f: Filter) => void;
  onPick: (i: number) => void;
}) {
  const { t } = useI18n();
  const b = t.reel.bin;
  const filters: Filter[] = ['all', ...CLIP_CATEGORIES];
  const runtime = clips.reduce((s, c) => s + c.dur, 0);
  const { box, rows, layout } = useJustified(clips);

  return (
    <div className="mt-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p data-reveal className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.2em] text-copper">
            <IconFilm className="size-5" />
            {b.kicker}
          </p>
          <h3 data-reveal style={d(80)} className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-tight text-balance">
            {b.title}
          </h3>
        </div>
        <div data-reveal style={d(160)} className="lg:col-span-6">
          <p className="text-lg leading-relaxed text-slate text-pretty">{b.intro}</p>
          <p className="mt-3 text-sm font-bold tabular-nums text-mist">
            {String(clips.length).padStart(2, '0')} {b.clips} · {formatDuration(runtime)} {b.runtime}
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={b.kicker}
        data-reveal
        style={d(220)}
        className="mt-10 flex w-fit max-w-full flex-wrap gap-1.5 rounded-[1.75rem] bg-snow/85 p-2 shadow-soft ring-1 ring-ink/5"
      >
        {filters.map((f) => {
          const sel = f === filter;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={sel}
              onClick={() => onFilter(f)}
              className={cn(
                'rounded-full px-4 py-2.5 text-[15px] font-bold transition-all duration-500 ease-out-expo',
                sel ? 'text-snow shadow-soft' : 'text-ink/75 hover:bg-sand',
              )}
              style={sel ? { backgroundColor: CLIP_COLORS[f] } : undefined}
            >
              {f === 'all' ? b.all : b.categories[f]}
            </button>
          );
        })}
      </div>

      {/*
        One flat, stable list: each tile's width is its exact share of its row, so the rows wrap
        where the layout says without break elements (moving DOM nodes would replay the entrance).
      */}
      <ul key={filter} ref={box} role="tabpanel" className="mt-8 flex flex-wrap gap-4">
        {rows.flatMap((row) => {
          const sum = row.items.reduce((s, i) => s + clips[i].w / clips[i].h, 0);
          return row.items.map((i) => {
            const clip = clips[i];
            const ar = clip.w / clip.h;
            // Full rows fill the width at one shared height; a short last row keeps the target height.
            const width = row.last
              ? `${(ar * layout.target).toFixed(2)}px`
              : `calc((100% - ${(row.items.length - 1) * GAP}px) * ${(ar / sum).toFixed(5)} - 0.5px)`;
            return (
              <Tile
                key={clip.src}
                clip={clip}
                flex={`0 0 ${width}`}
                onAir={clip.src === onAirSrc}
                onPick={() => onPick(i)}
                delay={Math.min(i, 12) * 45}
              />
            );
          });
        })}
      </ul>
    </div>
  );
}

const GAP = 16;

/**
 * Justified rows: choose the row breaks that keep every row's height closest to the target
 * (a small least-squares line-break DP, like justified text). The last row may stay short.
 */
function justify(ratios: number[], width: number, target: number) {
  const n = ratios.length;
  const best = new Array<number>(n + 1).fill(Infinity);
  const from = new Array<number>(n + 1).fill(0);
  best[0] = 0;
  for (let j = 1; j <= n; j++) {
    let sum = 0;
    for (let i = j - 1; i >= 0; i--) {
      sum += ratios[i];
      const h = (width - GAP * (j - 1 - i)) / sum;
      if (h < target * 0.55 && i < j - 1) break;
      const cost = j === n && h > target ? 0 : (h - target) ** 2;
      if (best[i] + cost < best[j]) {
        best[j] = best[i] + cost;
        from[j] = i;
      }
    }
  }
  const rows: { items: number[]; last: boolean }[] = [];
  for (let j = n; j > 0; j = from[j]) {
    const i = from[j];
    const sum = ratios.slice(i, j).reduce((a, b) => a + b, 0);
    const h = (width - GAP * (j - 1 - i)) / sum;
    rows.unshift({ items: Array.from({ length: j - i }, (_, k) => i + k), last: j === n && h > target });
  }
  return rows;
}

function useJustified(clips: Clip[]) {
  const box = useRef<HTMLUListElement>(null);
  const [width, setWidth] = useState(1180);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [clips]);
  const target = width < 520 ? 130 : width < 900 ? 180 : 225;
  const rows = useMemo(() => justify(clips.map((c) => c.w / c.h), width, target), [clips, width, target]);
  return { box, rows, layout: { width, target } };
}
