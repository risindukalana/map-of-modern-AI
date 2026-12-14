'use client';

import type { NodeProps } from '@xyflow/react';

export interface TierBandNodeData {
  tier: number;
  label: string;
  description: string;
  bandWidth: number;
  bandHeight: number;
  [key: string]: unknown;
}

export default function TierBandNode({ data }: NodeProps) {
  const band = data as TierBandNodeData;

  return (
    <div
      style={{ width: band.bandWidth, height: band.bandHeight }}
      className="pointer-events-none select-none rounded-2xl border border-slate-200/80 bg-slate-100/50 px-5 pt-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-300">
          {band.label}
        </span>
        <span className="text-xs text-slate-500 dark:text-zinc-500 line-clamp-1">
          {band.description}
        </span>
      </div>
    </div>
  );
}