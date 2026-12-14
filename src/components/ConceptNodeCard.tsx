'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { CheckCircle2 } from 'lucide-react';
import { TRACK_META, type ConceptNode } from '@/data/concepts';

export type HighlightRole =
  | 'default'
  | 'active'
  | 'ancestor'
  | 'descendant'
  | 'dimmed';

export interface ConceptCardNodeData extends Record<string, unknown> {
  concept: ConceptNode;
  isCompleted: boolean;
  isSelected: boolean;
  highlightRole: HighlightRole;
}

export default function ConceptNodeCard({ data }: NodeProps) {
  const { concept, isCompleted, isSelected, highlightRole } =
    data as ConceptCardNodeData;
  const track = TRACK_META[concept.track];

  const opacityClass =
    highlightRole === 'dimmed' ? 'opacity-25' : 'opacity-100';

  const ringClass = isSelected
    ? 'ring-2 ring-indigo-500 shadow-md dark:ring-indigo-400'
    : highlightRole === 'active'
      ? 'ring-2 ring-indigo-400/80 shadow-md'
      : highlightRole === 'ancestor'
        ? 'ring-1 ring-amber-400/90 dark:ring-amber-500/80'
        : highlightRole === 'descendant'
          ? 'ring-1 ring-emerald-400/90 dark:ring-emerald-500/80'
          : 'hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-600';

  return (
    <div
      className={`group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border border-l-4 border-slate-200 bg-white px-3 py-2.5 shadow-xs transition-all duration-150 dark:border-zinc-800 dark:bg-zinc-900 ${track.accentClass} ${opacityClass} ${ringClass}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={false}
        className="!h-2 !w-2 !border-0 !bg-slate-400/70 dark:!bg-zinc-500/80"
      />

      <div className="flex items-center justify-between gap-1.5">
        <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-zinc-500">
          #{String(concept.categoryNumber).padStart(2, '0')} · {concept.era}
        </span>
        <div className="flex items-center gap-1">
          {isCompleted && (
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-label="Completed"
            />
          )}
        </div>
      </div>

      <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-slate-900 dark:text-zinc-100">
        {concept.title}
      </h3>

      <div className="flex items-center justify-between gap-2">
        <span
          className={`truncate rounded-md px-1.5 py-0.5 text-[10px] font-medium ${track.badgeClass}`}
        >
          {track.label}
        </span>
        {concept.toolsAndProducts.length + concept.buzzwords.length > 0 && (
          <span className="shrink-0 font-mono text-[10px] text-slate-400 dark:text-zinc-500">
            {concept.toolsAndProducts.length + concept.buzzwords.length} terms
          </span>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={false}
        className="!h-2 !w-2 !border-0 !bg-slate-400/70 dark:!bg-zinc-500/80"
      />
    </div>
  );
}