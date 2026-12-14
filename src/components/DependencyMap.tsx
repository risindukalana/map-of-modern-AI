'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CheckCircle2, Compass, RotateCcw } from 'lucide-react';
import type { ConceptNode } from '@/data/concepts';
import type { TierBand } from '@/lib/buildGraph';
import { createGraphIndex, getLineage } from '@/lib/graphTraversal';
import ConceptNodeCard, {
  type ConceptCardNodeData,
  type HighlightRole,
} from './ConceptNodeCard';
import TierBandNode, { type TierBandNodeData } from './TierBandNode';
import DetailDrawer, { type DepthLevel } from './DetailDrawer';
import MobileTierList from './MobileTierList';

// Defined outside component to prevent React Flow node re-mounting
const nodeTypes = {
  conceptCard: ConceptNodeCard,
  tierBand: TierBandNode,
};

// =========================================================================
// SSR-safe localStorage & URL hash stores (useSyncExternalStore)
// =========================================================================
const COMPLETED_KEY = 'ai-map-completed';
const DEPTH_KEY = 'ai-map-depth';
const STORAGE_EVENT = 'ai-map-storage';
const HASH_EVENT = 'ai-map-hash';
const EMPTY_IDS: string[] = [];

let cachedCompletedRaw: string | null = null;
let cachedCompletedArr: string[] = EMPTY_IDS;

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getCompletedSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (raw === cachedCompletedRaw) return cachedCompletedArr;
    cachedCompletedRaw = raw;
    if (!raw) {
      cachedCompletedArr = EMPTY_IDS;
      return cachedCompletedArr;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedCompletedArr = Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === 'string')
      : EMPTY_IDS;
    return cachedCompletedArr;
  } catch {
    return EMPTY_IDS;
  }
}

function getDepthSnapshot(): DepthLevel {
  try {
    const raw = localStorage.getItem(DEPTH_KEY);
    if (raw === 'plain' || raw === 'builder' || raw === 'technical') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'plain';
}

function subscribeHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  window.addEventListener(HASH_EVENT, callback);
  return () => {
    window.removeEventListener('hashchange', callback);
    window.removeEventListener(HASH_EVENT, callback);
  };
}

function getHashSnapshot(): string | null {
  const id = window.location.hash.replace(/^#/, '').trim();
  return id || null;
}

// =========================================================================
// Desktop React Flow Canvas (inside ReactFlowProvider)
// =========================================================================
interface CanvasProps {
  initialNodes: Node[];
  initialEdges: Edge[];
  tierBands: TierBand[];
  concepts: ConceptNode[];
  selectedId: string | null;
  hoveredId: string | null;
  completedSet: Set<string>;
  panRequest: { id: string; seq: number } | null;
  onSelectConcept: (id: string, panToNode?: boolean) => void;
  onHoverConcept: (id: string | null) => void;
  onClearSelection: () => void;
}

function DependencyCanvas({
  initialNodes,
  initialEdges,
  tierBands,
  concepts,
  selectedId,
  hoveredId,
  completedSet,
  panRequest,
  onSelectConcept,
  onHoverConcept,
  onClearSelection,
}: CanvasProps) {
  const { setCenter, fitView } = useReactFlow();
  const initialPanDone = useRef(false);

  const graphIndex = useMemo(() => createGraphIndex(concepts), [concepts]);

  // Compute tier band horizontal bounds once from pre-calculated nodes
  const tierBandNodes = useMemo<Node[]>(() => {
    if (initialNodes.length === 0) return [];
    let minX = Infinity;
    let maxX = -Infinity;
    for (const n of initialNodes) {
      const w = n.width ?? 240;
      if (n.position.x < minX) minX = n.position.x;
      if (n.position.x + w > maxX) maxX = n.position.x + w;
    }
    const padX = 80;
    const bandWidth = maxX - minX + padX * 2;
    const bandX = minX - padX;

    return tierBands.map((band) => ({
      id: `tier-band-${band.tier}`,
      type: 'tierBand',
      position: { x: bandX, y: band.y },
      width: bandWidth,
      height: band.height,
      selectable: false,
      draggable: false,
      connectable: false,
      focusable: false,
      zIndex: -10,
      data: {
        tier: band.tier,
        label: band.label,
        description: band.description,
        bandWidth,
        bandHeight: band.height,
      } satisfies TierBandNodeData,
    }));
  }, [initialNodes, tierBands]);

  const activeFocusId = hoveredId ?? selectedId;

  const lineage = useMemo(() => {
    if (!activeFocusId) return null;
    return getLineage(activeFocusId, graphIndex);
  }, [activeFocusId, graphIndex]);

  const nodes = useMemo<Node[]>(() => {
    const conceptNodes: Node[] = initialNodes.map((node) => {
      const concept = node.data as unknown as ConceptNode;
      let highlightRole: HighlightRole = 'default';

      if (lineage && activeFocusId) {
        if (node.id === activeFocusId) {
          highlightRole = 'active';
        } else if (lineage.ancestors.has(node.id)) {
          highlightRole = 'ancestor';
        } else if (lineage.descendants.has(node.id)) {
          highlightRole = 'descendant';
        } else {
          highlightRole = 'dimmed';
        }
      }

      return {
        ...node,
        zIndex: highlightRole === 'dimmed' ? 1 : 5,
        data: {
          concept,
          isCompleted: completedSet.has(node.id),
          isSelected: selectedId === node.id,
          highlightRole,
        } satisfies ConceptCardNodeData,
      };
    });

    return [...tierBandNodes, ...conceptNodes];
  }, [
    tierBandNodes,
    initialNodes,
    lineage,
    activeFocusId,
    completedSet,
    selectedId,
  ]);

  const edges = useMemo<Edge[]>(() => {
    return initialEdges.map((edge) => {
      if (!lineage) {
        return {
          ...edge,
          animated: false,
          zIndex: 0,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 14,
            height: 14,
            color: '#94a3b8',
          },
          style: {
            stroke: '#94a3b8',
            strokeWidth: 1.5,
            opacity: 0.55,
          },
        };
      }

      const isAncestorEdge =
        (lineage.ancestors.has(edge.source) || edge.source === activeFocusId) &&
        (lineage.ancestors.has(edge.target) || edge.target === activeFocusId);

      const isDescendantEdge =
        (lineage.descendants.has(edge.source) ||
          edge.source === activeFocusId) &&
        (lineage.descendants.has(edge.target) || edge.target === activeFocusId);

      if (isAncestorEdge || isDescendantEdge) {
        const stroke = isAncestorEdge ? '#f59e0b' : '#10b981';
        return {
          ...edge,
          animated: true,
          zIndex: 10,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 16,
            height: 16,
            color: stroke,
          },
          style: {
            stroke,
            strokeWidth: 2.25,
            opacity: 1,
          },
        };
      }

      return {
        ...edge,
        animated: false,
        zIndex: 0,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 12,
          height: 12,
          color: '#94a3b8',
        },
        style: {
          stroke: '#94a3b8',
          strokeWidth: 1.25,
          opacity: 0.12,
        },
      };
    });
  }, [initialEdges, lineage, activeFocusId]);

  const centerOnNode = useCallback(
    (id: string) => {
      const target = initialNodes.find((n) => n.id === id);
      if (!target) return;
      const cx = target.position.x + (target.width ?? 240) / 2;
      const cy = target.position.y + (target.height ?? 96) / 2;
      setCenter(cx, cy, { zoom: 0.9, duration: 400 });
    },
    [initialNodes, setCenter]
  );

  // Pan on explicit jump requests (drawer prerequisite/unlock chips)
  useEffect(() => {
    if (!panRequest) return;
    centerOnNode(panRequest.id);
  }, [panRequest, centerOnNode]);

  // Pan once on initial load if a valid #hash deep-link is present
  useEffect(() => {
    if (initialPanDone.current || !selectedId) return;
    initialPanDone.current = true;
    const timer = window.setTimeout(() => centerOnNode(selectedId), 120);
    return () => window.clearTimeout(timer);
  }, [selectedId, centerOnNode]);

  return (
    <div className="relative h-[calc(100vh-3.5rem)] w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        onNodeClick={(_, node) => {
          if (node.type === 'conceptCard') onSelectConcept(node.id, false);
        }}
        onNodeMouseEnter={(_, node) => {
          if (node.type === 'conceptCard') onHoverConcept(node.id);
        }}
        onNodeMouseLeave={() => onHoverConcept(null)}
        onPaneClick={onClearSelection}
        fitView
        fitViewOptions={{ padding: 0.12, minZoom: 0.25 }}
        minZoom={0.2}
        maxZoom={1.6}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={24} size={1} color="#cbd5e1" className="dark:opacity-20" />
        <Controls showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(node) => {
            if (node.type === 'tierBand') return 'transparent';
            if (node.id === selectedId) return '#6366f1';
            if (completedSet.has(node.id)) return '#10b981';
            return '#94a3b8';
          }}
        />
      </ReactFlow>

      {/* Subtle legend + reset view */}
      <div className="pointer-events-none absolute bottom-4 left-16 z-10 flex items-center gap-3 rounded-lg border border-slate-200/90 bg-white/90 px-3 py-1.5 text-[11px] text-slate-600 shadow-xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Prerequisites
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Unlocks
        </span>
        <button
          type="button"
          onClick={() => fitView({ padding: 0.12, duration: 350 })}
          className="pointer-events-auto ml-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>
    </div>
  );
}

// =========================================================================
// Main Exported Shell
// =========================================================================
interface DependencyMapProps {
  initialNodes: Node[];
  initialEdges: Edge[];
  tierBands: TierBand[];
  concepts: ConceptNode[];
}

export default function DependencyMap({
  initialNodes,
  initialEdges,
  tierBands,
  concepts,
}: DependencyMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [panRequest, setPanRequest] = useState<{
    id: string;
    seq: number;
  } | null>(null);

  const completedIds = useSyncExternalStore(
    subscribeStorage,
    getCompletedSnapshot,
    () => EMPTY_IDS
  );

  const depth = useSyncExternalStore(
    subscribeStorage,
    getDepthSnapshot,
    () => 'plain' as DepthLevel
  );

  const hashId = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    () => null
  );

  const graphIndex = useMemo(() => createGraphIndex(concepts), [concepts]);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const selectedId = hashId && graphIndex.byId.has(hashId) ? hashId : null;
  const selectedConcept = selectedId
    ? (graphIndex.byId.get(selectedId) ?? null)
    : null;

  const selectedPrerequisites = useMemo(() => {
    if (!selectedConcept) return [];
    return selectedConcept.prerequisites
      .map((id) => graphIndex.byId.get(id))
      .filter((c): c is ConceptNode => Boolean(c));
  }, [selectedConcept, graphIndex]);

  const selectedUnlocks = useMemo(() => {
    if (!selectedConcept) return [];
    return (graphIndex.childrenById.get(selectedConcept.id) ?? [])
      .map((id) => graphIndex.byId.get(id))
      .filter((c): c is ConceptNode => Boolean(c));
  }, [selectedConcept, graphIndex]);

  const handleSelectConcept = useCallback((id: string, panToNode = false) => {
    window.history.replaceState(null, '', `#${id}`);
    window.dispatchEvent(new Event(HASH_EVENT));
    if (panToNode) {
      setPanRequest((prev) => ({ id, seq: (prev?.seq ?? 0) + 1 }));
    }
  }, []);

  const handleCloseDrawer = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
      window.dispatchEvent(new Event(HASH_EVENT));
    }
  }, []);

  const handleToggleComplete = useCallback((id: string) => {
    const current = getCompletedSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const handleChangeDepth = useCallback((nextDepth: DepthLevel) => {
    try {
      localStorage.setItem(DEPTH_KEY, nextDepth);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-zinc-950">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/90 sm:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <Compass className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold text-slate-900 dark:text-zinc-50 sm:text-base">
              AI Landscape Dependency Map
            </h1>
          </div>
          <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-zinc-800 dark:text-zinc-400 lg:inline-block">
            5 Tiers · {concepts.length} Concepts
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-500 dark:text-zinc-400 xl:inline">
            Hover to trace dependencies · Click any card to inspect
          </span>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {completedSet.size}/{concepts.length}
            </span>
          </div>
        </div>
      </header>

      {/* Desktop Interactive Graph (>= 768px) */}
      <div className="hidden md:block">
        <ReactFlowProvider>
          <DependencyCanvas
            initialNodes={initialNodes}
            initialEdges={initialEdges}
            tierBands={tierBands}
            concepts={concepts}
            selectedId={selectedId}
            hoveredId={hoveredId}
            completedSet={completedSet}
            panRequest={panRequest}
            onSelectConcept={handleSelectConcept}
            onHoverConcept={setHoveredId}
            onClearSelection={handleCloseDrawer}
          />
        </ReactFlowProvider>
      </div>

      {/* Mobile Vertical Tier List (< 768px) */}
      <div className="block md:hidden">
        <MobileTierList
          concepts={concepts}
          selectedId={selectedId}
          completedIds={completedSet}
          onSelectConcept={(id) => handleSelectConcept(id, false)}
        />
      </div>

      {/* Shared Slide-Over Detail Drawer */}
      <DetailDrawer
        concept={selectedConcept}
        prerequisites={selectedPrerequisites}
        unlocks={selectedUnlocks}
        depth={depth}
        isCompleted={selectedId ? completedSet.has(selectedId) : false}
        onChangeDepth={handleChangeDepth}
        onToggleComplete={handleToggleComplete}
        onSelectConcept={handleSelectConcept}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}