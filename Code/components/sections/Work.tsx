'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { FILTER_COLORS, PROJECT_FILTERS, PROJECTS, countFor, projectsFor, type Project, type ProjectFilter } from '@/lib/projects';
import { cn, d } from '@/lib/utils';
import { Tilt } from '@/components/motion/Tilt';
import { IconArrow, IconCheck, IconGrid, IconSparkle } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ToolIcon } from '@/components/ui/ToolIcon';
import { ProjectLightbox } from '@/components/work/ProjectLightbox';

/** Featured project + this many cards before "Show all". */
const PREVIEW_CARDS = 6;
const MAX_ICONS = 5;

const pad = (n: number) => String(n).padStart(2, '0');

function useCopy(project: Project) {
  const { t } = useI18n();
  return t.work.items[project.id as keyof typeof t.work.items];
}

function PlatformBadge({ project, className }: { project: Project; className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={cn('rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-snow shadow-soft', className)}
      style={{ backgroundColor: FILTER_COLORS[project.platform] }}
    >
      {t.work.platforms[project.platform]}
    </span>
  );
}

/** Stack as round icon chips (with a "+n" overflow), or the highlights when no stack is shown. */
function StackRow({ project, max = MAX_ICONS }: { project: Project; max?: number }) {
  const copy = useCopy(project);
  if (!project.stack.length) {
    return (
      <ul className="flex flex-wrap gap-1.5">
        {copy.features.slice(0, 2).map((f) => (
          <li key={f} className="rounded-full bg-sand px-3 py-1 text-[13px] font-bold text-ink/80">
            {f}
          </li>
        ))}
      </ul>
    );
  }
  const shown = project.stack.slice(0, max);
  const extra = project.stack.length - shown.length;
  return (
    <ul className="flex items-center">
      {shown.map((tool, i) => (
        <li
          key={tool}
          title={tool}
          className="grid size-10 place-items-center rounded-full bg-snow shadow-soft ring-1 ring-ink/5"
          style={{ marginLeft: i ? -6 : 0, zIndex: shown.length - i }}
        >
          <ToolIcon name={tool} className="size-5" />
          <span className="sr-only">{tool}</span>
        </li>
      ))}
      {extra > 0 && (
        <li className="-ml-1.5 grid size-10 place-items-center rounded-full bg-ink text-xs font-extrabold text-snow ring-2 ring-snow">
          +{extra}
        </li>
      )}
    </ul>
  );
}

function Featured({ project, index, total, onOpen }: { project: Project; index: number; total: number; onOpen: () => void }) {
  const { t } = useI18n();
  const w = t.work;
  const copy = useCopy(project);
  return (
    <article data-reveal className="drop-lift mt-14">
      <div className="grid overflow-hidden rounded-[2.25rem] bg-snow lg:grid-cols-12">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${w.open}: ${copy.title}`}
          className="group relative block p-3 text-left lg:col-span-7"
        >
          <div className="relative aspect-[1672/941] overflow-hidden rounded-[1.6rem] bg-sand">
            <Image
              src={project.image}
              alt={copy.title}
              fill
              sizes="(min-width: 1024px) 760px, 94vw"
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-snow/92 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-ink shadow-soft backdrop-blur">
              <IconSparkle className="size-3.5 text-copper" />
              {w.featured}
            </span>
            <PlatformBadge project={project} className="absolute right-4 top-4" />
          </div>
        </button>

        <div className="relative flex flex-col px-7 pb-8 pt-4 sm:px-9 lg:col-span-5 lg:py-10 lg:pl-6">
          <span className="font-display text-2xl italic text-mist">
            {pad(index + 1)} <span className="text-base">/ {pad(total)}</span>
          </span>
          <h3 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-[1.04] tracking-tight">
            {copy.title}
          </h3>
          <p className="mt-2 text-sm font-extrabold uppercase tracking-[0.14em] text-copper">{copy.kind}</p>
          <p className="mt-4 text-[1.08rem] leading-relaxed text-slate">{copy.body}</p>
          <ul className="mt-6 grid gap-2">
            {copy.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[15px] font-bold">
                <span className="grid size-6 place-items-center rounded-full bg-pacific/12 text-pacific">
                  <IconCheck className="size-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-5 border-t border-dashed border-ink/15 pt-6 max-lg:mt-8">
            <div>
              {project.stack.length > 0 && (
                <p className="mb-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate">{w.stack}</p>
              )}
              <StackRow project={project} max={7} />
            </div>
            <button
              type="button"
              onClick={onOpen}
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 font-semibold text-snow shadow-lift transition-transform duration-500 ease-out-expo hover:-translate-y-0.5"
            >
              {w.open}
              <span className="grid size-10 place-items-center rounded-full bg-copper transition-transform duration-500 ease-out-expo group-hover:-rotate-45">
                <IconArrow className="size-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Card({ project, index, onOpen, delay }: { project: Project; index: number; onOpen: () => void; delay: number }) {
  const { t } = useI18n();
  const w = t.work;
  const copy = useCopy(project);
  return (
    <li className="chip-in" style={d(delay)}>
      <button type="button" onClick={onOpen} aria-label={`${w.open}: ${copy.title}`} className="group block h-full w-full text-left">
        <Tilt max={5} className="drop-lift h-full">
          <article className="flex h-full flex-col">
            <div className="ticket-top relative flex-1 rounded-t-[2rem] bg-snow p-3 pb-6">
              <div className="relative aspect-[1672/941] overflow-hidden rounded-[1.4rem] bg-sand">
                <Image
                  src={project.image}
                  alt={copy.title}
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                />
                <PlatformBadge project={project} className="absolute left-3 top-3" />
                <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-extrabold tabular-nums text-snow backdrop-blur">
                  {pad(index + 1)}
                </span>
              </div>
              <h3 className="mt-5 px-2 font-display text-[1.6rem] font-medium leading-tight tracking-tight">{copy.title}</h3>
              <p className="mt-1 px-2 text-[12px] font-extrabold uppercase tracking-[0.14em] text-copper">{copy.kind}</p>
              <p className="mt-3 line-clamp-2 px-2 text-[15px] leading-relaxed text-slate">{copy.body}</p>
            </div>
            <div className="ticket-bottom relative flex items-center justify-between gap-3 rounded-b-[2rem] bg-snow px-5 pb-5 pt-5">
              <span aria-hidden className="absolute inset-x-6 top-0 border-t-2 border-dashed border-ink/15" />
              <StackRow project={project} />
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-snow transition-transform duration-500 ease-out-expo group-hover:-rotate-45">
                <IconArrow className="size-4" />
              </span>
            </div>
          </article>
        </Tilt>
      </button>
    </li>
  );
}

export function Work() {
  const { t } = useI18n();
  const w = t.work;
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const items = projectsFor(filter);
  const [lead, ...rest] = items;
  const cards = expanded ? rest : rest.slice(0, PREVIEW_CARDS);

  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback(
    (dir: 1 | -1) => setOpen((o) => (o === null ? o : (o + dir + items.length) % items.length)),
    [items.length],
  );

  return (
    <section id="work" className="sheet tex-wood">
      <div className="container-x py-28 lg:py-40">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading kicker={w.kicker} title={w.title} icon={<IconGrid />} className="lg:col-span-7" />
          <div data-reveal style={d(200)} className="lg:col-span-5 lg:pb-3">
            <p className="text-xl leading-relaxed text-ink/75 text-pretty">{w.intro}</p>
            <p className="mt-3 text-sm font-bold tabular-nums text-ink/55">
              {pad(PROJECTS.length)} {w.projects} · {pad(countFor('web'))} {w.filters.web} · {pad(countFor('mobile'))} {w.filters.mobile}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={w.kicker}
          data-reveal
          style={d(240)}
          className="mt-12 flex w-fit max-w-full flex-wrap gap-1.5 rounded-[1.75rem] bg-snow/85 p-2 shadow-soft ring-1 ring-ink/5"
        >
          {PROJECT_FILTERS.map((f) => {
            const sel = f === filter;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={sel}
                onClick={() => {
                  setFilter(f);
                  setExpanded(false);
                }}
                className={cn(
                  'flex items-center gap-2 rounded-full py-2.5 pl-4 pr-2.5 text-[15px] font-bold transition-all duration-500 ease-out-expo',
                  sel ? 'text-snow shadow-soft' : 'text-ink/75 hover:bg-sand',
                )}
                style={sel ? { backgroundColor: FILTER_COLORS[f] } : undefined}
              >
                {f === 'all' ? w.all : w.filters[f]}
                <span
                  className={cn(
                    'grid min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-extrabold tabular-nums',
                    sel ? 'bg-snow/25 text-snow' : 'bg-sand text-ink/60',
                  )}
                >
                  {countFor(f)}
                </span>
              </button>
            );
          })}
        </div>

        <div key={filter} role="tabpanel" aria-label={filter === 'all' ? w.all : w.filters[filter]}>
          {lead && <Featured project={lead} index={0} total={items.length} onOpen={() => setOpen(0)} />}

          <ul className="mt-10 grid gap-x-7 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((p, i) => (
              <Card key={p.id} project={p} index={i + 1} onOpen={() => setOpen(i + 1)} delay={Math.min(i, PREVIEW_CARDS) * 80} />
            ))}
          </ul>

          {!expanded && rest.length > PREVIEW_CARDS && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="group inline-flex items-center gap-4 rounded-full bg-ink py-2 pl-7 pr-2 text-lg font-semibold text-snow shadow-lift transition-transform duration-500 ease-out-expo hover:-translate-y-1"
              >
                {w.more} ({items.length})
                <span className="grid size-12 place-items-center rounded-full bg-copper transition-transform duration-500 ease-out-expo group-hover:rotate-90">
                  <IconArrow className="size-5 rotate-90" />
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {open !== null && <ProjectLightbox items={items} index={open} onClose={close} onNav={nav} />}
    </section>
  );
}
