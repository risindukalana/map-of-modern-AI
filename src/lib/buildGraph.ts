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
  const byId = new Map<string, ConceptNode>();

  for (const concept of concepts) {
    if (byId.has(concept.id)) {
      throw new Error(`Duplicate concept ID detected: "${concept.id}"`);
    }
    byId.set(concept.id, concept);
  }

  for (const concept of concepts) {
    const seenPrereqs = new Set<string>();
    for (const prereqId of concept.prerequisites) {
      if (seenPrereqs.has(prereqId)) {
        throw new Error(
          `Concept "${concept.id}" lists duplicate prerequisite "${prereqId}"`
        );
      }
      seenPrereqs.add(prereqId);

      const prereq = byId.get(prereqId);
      if (!prereq) {
        throw new Error(
          `Concept "${concept.id}" references unknown prerequisite "${prereqId}"`
        );
      }
      if (prereq.tier > concept.tier) {
        throw new Error(
          `Upward cross-tier dependency: "${concept.id}" (Tier ${concept.tier}) depends on "${prereqId}" (Tier ${prereq.tier})`
        );
      }
    }
  }

  const state = new Map<string, 'visiting' | 'visited'>();

  const dfs = (id: string, trail: string[]) => {
    const current = state.get(id);
    if (current === 'visiting') {
      throw new Error(
        `Cycle detected in concepts DAG: ${[...trail, id].join(' -> ')}`
      );
    }
    if (current === 'visited') return;

    state.set(id, 'visiting');
    const node = byId.get(id)!;

    for (const prereqId of node.prerequisites) {
      dfs(prereqId, [...trail, id]);
    }
    state.set(id, 'visited');
  };

  for (const concept of concepts) {
    dfs(concept.id, []);
  }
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

  // 2. Place nodes strictly inside their vertical tier bands, separated by intra-tier depth
  const nodes: Node[] = [];
  const tierBands: TierBand[] = [];
  const tiers: Tier[] = [1, 2, 3, 4, 5];
  let cursorY = 0;

  for (const tier of tiers) {
    const tierNodes = concepts.filter((c) => c.tier === tier);
    const depths = getIntraTierDepth(tierNodes);

    // Group by intra-tier depth so prerequisites always sit above dependents
    const byDepth = new Map<number, ConceptNode[]>();
    for (const node of tierNodes) {
      const d = depths.get(node.id) ?? 0;
      const bucket = byDepth.get(d);
      if (bucket) {
        bucket.push(node);
      } else {
        byDepth.set(d, [node]);
      }
    }

    const sortedDepths = [...byDepth.keys()].sort((a, b) => a - b);
    const rows: ConceptNode[][] = [];

    for (const d of sortedDepths) {
      const bucket = byDepth.get(d)!;
      bucket.sort((a, b) => g.node(a.id).x - g.node(b.id).x);

      // Wrap only when a single depth level exceeds MAX_COLS
      const rowCount = Math.ceil(bucket.length / MAX_COLS);
      const perRow = Math.ceil(bucket.length / rowCount);
      for (let i = 0; i < bucket.length; i += perRow) {
        rows.push(bucket.slice(i, i + perRow));
      }
    }

    const bandStartY = cursorY;
    let rowY = bandStartY + TIER_PADDING_TOP;

    for (const row of rows) {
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

    const rowAreaHeight =
      rows.length > 0
        ? rows.length * NODE_HEIGHT + (rows.length - 1) * SUBROW_GAP
        : 0;

    const bandHeight =
      TIER_PADDING_TOP + rowAreaHeight + TIER_PADDING_BOTTOM;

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