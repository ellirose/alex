'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useI18n } from '@/lib/i18n';
import { FILTER_COLORS, type Project } from '@/lib/projects';
import { IconCheck, IconChevron } from '@/components/ui/Icons';
import { ToolIcon } from '@/components/ui/ToolIcon';

const pad = (n: number) => String(n).padStart(2, '0');

/** Full-size project view with its story, highlights and stack. Arrow keys step, Escape closes. */
export function ProjectLightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: Project[];
  index: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const { t } = useI18n();
  const w = t.work;
  const closeRef = useRef<HTMLButtonElement>(null);
  const project = items[index];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose, onNav]);

  if (!project) return null;
  const copy = w.items[project.id as keyof typeof w.items];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-ink/55 p-4 backdrop-blur-md"
    >
      <div
        key={project.id}
        className="chip-in relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-snow shadow-lift lg:grid-cols-[1.55fr_1fr]"
      >
        <div className="tex-paper flex items-center p-3 sm:p-5">
          <div className="relative aspect-[1672/941] w-full overflow-hidden rounded-[1.4rem] bg-sand shadow-soft">
            <Image src={project.image} alt={copy.title} fill sizes="(min-width: 1024px) 680px, 94vw" className="object-cover" />
          </div>
        </div>

        <div className="flex flex-col p-7 sm:p-9">
          <span
            className="w-fit rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-snow"
            style={{ backgroundColor: FILTER_COLORS[project.platform] }}
          >
            {w.platforms[project.platform]}
          </span>
          <h3 className="mt-5 font-display text-[2.2rem] font-medium leading-[1.05] tracking-tight">{copy.title}</h3>
          <p className="mt-2 text-sm font-extrabold uppercase tracking-[0.14em] text-copper">{copy.kind}</p>
          <p className="mt-4 text-lg leading-relaxed text-slate">{copy.body}</p>

          <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-slate">{w.features}</p>
          <ul className="mt-3 space-y-2">
            {copy.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[15px] font-bold">
                <span className="grid size-6 place-items-center rounded-full bg-pacific/12 text-pacific">
                  <IconCheck className="size-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {project.stack.length > 0 && (
            <>
              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-slate">{w.stack}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tool) => (
                  <li key={tool} className="flex items-center gap-1.5 rounded-full bg-paper py-1 pl-1.5 pr-3 text-sm font-bold ring-1 ring-ink/5">
                    <ToolIcon name={tool} className="size-4.5" />
                    {tool}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-10">
            <span className="text-sm font-bold tabular-nums text-mist">
              {pad(index + 1)} / {pad(items.length)}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={w.prev}
                onClick={() => onNav(-1)}
                className="grid size-12 place-items-center rounded-full bg-sand transition-colors hover:bg-dune"
              >
                <IconChevron className="size-5 rotate-90" />
              </button>
              <button
                type="button"
                aria-label={w.next}
                onClick={() => onNav(1)}
                className="grid size-12 place-items-center rounded-full bg-ink text-snow transition-transform hover:-translate-y-0.5"
              >
                <IconChevron className="size-5 -rotate-90" />
              </button>
            </div>
          </div>
        </div>

        <button
          ref={closeRef}
          type="button"
          aria-label={w.close}
          onClick={onClose}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-snow/90 text-ink shadow-soft backdrop-blur transition-transform hover:rotate-90"
        >
          <span className="burger" data-open="">
            <span />
            <span />
          </span>
        </button>
      </div>
    </div>
  );
}
