'use client';

import { useEffect, useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpLeft,
  CheckCircle2,
  Circle,
  Layers,
  Tag,
  Wrench,
  X,
} from 'lucide-react';
import { TIER_META, TRACK_META, type ConceptNode } from '@/data/concepts';

export type DepthLevel = 'plain' | 'builder' | 'technical';

const DEPTH_OPTIONS: { id: DepthLevel; label: string; hint: string }[] = [
  { id: 'plain', label: 'Plain English', hint: 'Core mental model' },
  { id: 'builder', label: 'Builder', hint: 'Trade-offs & defaults' },
  { id: 'technical', label: 'Technical', hint: 'Mechanics & specs' },
];

interface DetailDrawerProps {
  concept: ConceptNode | null;
  prerequisites: ConceptNode[];
  unlocks: ConceptNode[];
  depth: DepthLevel;
  isCompleted: boolean;
  onChangeDepth: (depth: DepthLevel) => void;
  onToggleComplete: (id: string) => void;
  onSelectConcept: (id: string, panToNode?: boolean) => void;
  onClose: () => void;
}

export default function DetailDrawer({
  concept,
  prerequisites,
  unlocks,
  depth,
  isCompleted,
  onChangeDepth,
  onToggleComplete,
  onSelectConcept,
  onClose,
}: DetailDrawerProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!concept) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [concept, onClose]);

  // Reset drawer scroll when switching to another concept via prereq/unlock chips
  useEffect(() => {
    if (!concept) return;
    scrollBodyRef.current?.scrollTo({ top: 0 });
  }, [concept]);

  // Prevent background page scroll on mobile while drawer is open
  useEffect(() => {
    if (!concept) return;
    const isMobile =
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches;
    if (!isMobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [concept]);

  if (!concept) return null;

  const track = TRACK_META[concept.track];
  const tier = TIER_META[concept.tier];

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[1px] md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={concept.title}
        className="fixed inset-0 z-40 flex h-dvh w-full flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:inset-y-0 sm:left-auto sm:right-0 sm:max-w-lg"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-zinc-800">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                #{String(concept.categoryNumber).padStart(2, '0')}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${track.badgeClass}`}
              >
                {track.label}
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-zinc-800 dark:text-zinc-400">
                {concept.era}
              </span>
            </div>
            <h2 className="text-lg font-bold leading-snug text-slate-900 dark:text-zinc-50">
              {concept.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              {tier.label}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div
          ref={scrollBodyRef}
          className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 pb-10"
        >
          {/* Summary + Complete toggle */}
          <div className="flex flex-col gap-3">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
              {concept.summary}
            </p>
            <button
              type="button"
              onClick={() => onToggleComplete(concept.id)}
              className={`inline-flex w-fit items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isCompleted
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Marked as Learned
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4 text-slate-400" />
                  Mark as Learned
                </>
              )}
            </button>
          </div>

          {/* 3-Level Depth Switcher */}
          <section className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              <Layers className="h-3.5 w-3.5" />
              Explanation Depth
            </div>

            <div
              role="tablist"
              aria-label="Explanation depth"
              className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-zinc-900"
            >
              {DEPTH_OPTIONS.map((opt) => {
                const active = depth === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeDepth(opt.id)}
                    className={`rounded-lg px-2 py-2 text-center transition-all ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className="text-[10px] text-slate-400 dark:text-zinc-500">
                      {opt.hint}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-800 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200">
              {concept.explanations[depth]}
            </div>
          </section>

          {/* Prerequisites & Unlocks */}
          <section className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <ArrowUpLeft className="h-3.5 w-3.5" />
                Prerequisites ({prerequisites.length})
              </div>
              {prerequisites.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-zinc-500">
                  Entry point — no prerequisites.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {prerequisites.map((prereq) => (
                    <button
                      key={prereq.id}
                      type="button"
                      onClick={() => onSelectConcept(prereq.id, true)}
                      className="rounded-lg border border-amber-200 bg-amber-50/80 px-2.5 py-1 text-left text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-900/80 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/80"
                    >
                      #{prereq.categoryNumber} {prereq.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <ArrowDownRight className="h-3.5 w-3.5" />
                Unlocks ({unlocks.length})
              </div>
              {unlocks.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-zinc-500">
                  Frontier / production leaf node.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {unlocks.map((next) => (
                    <button
                      key={next.id}
                      type="button"
                      onClick={() => onSelectConcept(next.id, true)}
                      className="rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-1 text-left text-xs font-medium text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-900/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-950/80"
                    >
                      #{next.categoryNumber} {next.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Tools & Products */}
          {concept.toolsAndProducts.length > 0 && (
            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                <Wrench className="h-3.5 w-3.5" />
                Tools, Models & Products ({concept.toolsAndProducts.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {concept.toolsAndProducts.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Concepts & Buzzwords */}
          {concept.buzzwords.length > 0 && (
            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                <Tag className="h-3.5 w-3.5" />
                Key Concepts & Buzzwords ({concept.buzzwords.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {concept.buzzwords.map((term) => (
                  <span
                    key={term}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700 dark:bg-zinc-800/90 dark:text-zinc-300"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
    </>
  );
}