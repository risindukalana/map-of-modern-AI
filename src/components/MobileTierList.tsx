'use client';

import { CheckCircle2, ChevronRight } from 'lucide-react';
import {
  TIER_META,
  TRACK_META,
  type ConceptNode,
  type Tier,
} from '@/data/concepts';

interface MobileTierListProps {
  concepts: ConceptNode[];
  selectedId: string | null;
  completedIds: Set<string>;
  onSelectConcept: (id: string) => void;
}

const TIERS: Tier[] = [1, 2, 3, 4, 5];

export default function MobileTierList({
  concepts,
  selectedId,
  completedIds,
  onSelectConcept,
}: MobileTierListProps) {
  return (
    <div className="space-y-6 px-4 py-5 pb-16">
      {TIERS.map((tier) => {
        const tierConcepts = concepts
          .filter((c) => c.tier === tier)
          .sort((a, b) => a.categoryNumber - b.categoryNumber);

        if (tierConcepts.length === 0) return null;

        return (
          <section key={tier} className="space-y-3">
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300">
                {TIER_META[tier].label}
              </h2>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                {TIER_META[tier].description}
              </p>
            </div>

            <div className="space-y-2.5">
              {tierConcepts.map((concept) => {
                const track = TRACK_META[concept.track];
                const isCompleted = completedIds.has(concept.id);
                const isSelected = selectedId === concept.id;

                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => onSelectConcept(concept.id)}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border border-l-4 border-slate-200 bg-white p-3.5 text-left shadow-xs transition-colors dark:border-zinc-800 dark:bg-zinc-900 ${track.accentClass} ${
                      isSelected
                        ? 'ring-2 ring-indigo-500 dark:ring-indigo-400'
                        : 'active:bg-slate-50 dark:active:bg-zinc-800/80'
                    }`}
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-zinc-500">
                          #{String(concept.categoryNumber).padStart(2, '0')} ·{' '}
                          {concept.era}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${track.badgeClass}`}
                        >
                          {track.label}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                        {concept.title}
                      </h3>
                      <p className="line-clamp-2 text-xs text-slate-500 dark:text-zinc-400">
                        {concept.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 pt-1">
                      {isCompleted && (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                          aria-label="Completed"
                        />
                      )}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}