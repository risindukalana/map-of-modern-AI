// src/lib/buildGraph.ts
import dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@xyflow/react';
import { TIER_META, type ConceptNode, type Tier } from '@/data/concepts';

const NODE_WIDTH = 240;
const NODE_HEIGHT = 96;
const COL_GAP = 40;
const SUBROW_GAP = 56;
const TIER_GAP = 110;
const TIER_PADDING_TOP = 54;
const TIER_PADDING_BOTTOM = 32;
const MAX_COLS = 5;

export interface TierBand {
  tier: Tier;
  label: string;
  description: string;
  y: number;
  height: number;
}

function validateDag(concepts: ConceptNode[]) {
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const state = new Map<string, 'visiting' | 'visited'>();

  const dfs = (id: string, trail: string[]) => {
    const current = state.get(id);
    if (current === 'visiting') {
      throw new Error(`Cycle detected in concepts DAG: ${[...trail, id].join(' -> ')}`);
    }
    if (current === 'visited') return;

    state.set(id, 'visiting');
    const node = byId.get(id);
    if (!node) throw new Error(`Missing concept node: "${id}"`);

    for (const prereqId of node.prerequisites) {
      if (!byId.has(prereqId)) {
        throw new Error(`Concept "${id}" references unknown prerequisite "${prereqId}"`);
      }
      dfs(prereqId, [...trail, id]);
    }
    state.set(id, 'visited');
  };

  for (const c of concepts) dfs(c.id, []);
}

function getIntraTierDepth(tierNodes: ConceptNode[]): Map<string, number> {
  const tierIds = new Set(tierNodes.map((n) => n.id));
  const byId = new Map(tierNodes.map((n) => [n.id, n]));
  const memo = new Map<string, number>();

  const depth = (id: string): number => {
    if (memo.has(id)) return memo.get(id)!;
    const node = byId.get(id)!;
    const sameTierPrereqs = node.prerequisites.filter((p) => tierIds.has(p));
    const d =
      sameTierPrereqs.length === 0
        ? 0
        : 1 + Math.max(...sameTierPrereqs.map((p) => depth(p)));
    memo.set(id, d);
    return d;
  };

  tierNodes.forEach((n) => depth(n.id));
  return memo;
}

export function buildGraphLayout(concepts: ConceptNode[]) {
  validateDag(concepts);

  // 1. Run Dagre on the full DAG to compute crossing-minimized horizontal order
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: COL_GAP, ranksep: TIER_GAP });

  concepts.forEach((c) => {
    g.setNode(c.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  const edges: Edge[] = [];
  concepts.forEach((c) => {
    c.prerequisites.forEach((prereqId) => {
      g.setEdge(prereqId, c.id);
      edges.push({
        id: `${prereqId}->${c.id}`,
        source: prereqId,
        target: c.id,
        type: 'smoothstep',
      });
    });
  });

  dagre.layout(g);

  // 2. Place nodes strictly inside their vertical tier bands
  const nodes: Node[] = [];
  const tierBands: TierBand[] = [];
  const tiers: Tier[] = [1, 2, 3, 4, 5];
  let cursorY = 0;

  for (const tier of tiers) {
    const tierNodes = concepts.filter((c) => c.tier === tier);
    const depths = getIntraTierDepth(tierNodes);

    // Sort by intra-tier dependency depth first, then Dagre's x position
    const sorted = [...tierNodes].sort((a, b) => {
      const depthDiff = (depths.get(a.id) ?? 0) - (depths.get(b.id) ?? 0);
      if (depthDiff !== 0) return depthDiff;
      return g.node(a.id).x - g.node(b.id).x;
    });

    // Split into balanced rows (max MAX_COLS per row)
    const rowCount = Math.max(1, Math.ceil(sorted.length / MAX_COLS));
    const perRow = Math.ceil(sorted.length / rowCount);
    const rows: ConceptNode[][] = [];
    for (let i = 0; i < sorted.length; i += perRow) {
      rows.push(sorted.slice(i, i + perRow));
    }

    const bandStartY = cursorY;
    let rowY = bandStartY + TIER_PADDING_TOP;

    for (const row of rows) {
      // Re-sort each row horizontally by Dagre x to keep edges tidy
      row.sort((a, b) => g.node(a.id).x - g.node(b.id).x);
      const totalRowWidth = row.length * NODE_WIDTH + (row.length - 1) * COL_GAP;
      const startX = -totalRowWidth / 2;

      row.forEach((concept, idx) => {
        nodes.push({
          id: concept.id,
          type: 'conceptCard',
          width: NODE_WIDTH,
          height: NODE_HEIGHT,
          position: {
            x: startX + idx * (NODE_WIDTH + COL_GAP),
            y: rowY,
          },
          data: concept as unknown as Record<string, unknown>,
        });
      });

      rowY += NODE_HEIGHT + SUBROW_GAP;
    }

    const bandHeight =
      TIER_PADDING_TOP +
      rows.length * NODE_HEIGHT +
      (rows.length - 1) * SUBROW_GAP +
      TIER_PADDING_BOTTOM;

    tierBands.push({
      tier,
      label: TIER_META[tier].label,
      description: TIER_META[tier].description,
      y: bandStartY,
      height: bandHeight,
    });

    cursorY = bandStartY + bandHeight + TIER_GAP;
  }

  return { nodes, edges, tierBands };
}