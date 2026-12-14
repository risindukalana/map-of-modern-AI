# Building & Deploying an AI Landscape Dependency Map (Next.js + GitHub Pages)

This guide outlines the architecture, data modeling, interactive UX patterns, and automated CI/CD workflow for building a **Structured Dependency Map** of the modern AI landscape using **Next.js (App Router)**, **React Flow (`@xyflow/react`)**, and **Dagre**, deployed as a static site to **GitHub Pages**.

---

## 1. Architecture Overview

The cleanest static-site pattern splits the application across the Next.js Server/Client boundary:

* **Build Time (Server Component):** Compute the entire Directed Acyclic Graph (DAG) layout using Dagre during `next build`. This keeps layout math out of the browser bundle and eliminates layout flicker on load.
* **Runtime (Client Component):** Render the pre-calculated nodes and edges inside a `'use client'` React Flow canvas with interactive path highlighting, filtering, and a slide-over detail drawer.
* **Static Export (`output: 'export'`):** Compile the app into plain HTML, CSS, and JS inside `./out` for zero-backend hosting on GitHub Pages.

### Recommended Project Structure

```text
ai-landscape-map/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD
├── public/
│   └── .nojekyll               # Prevents GitHub Pages from ignoring /_next/
├── src/
│   ├── data/
│   │   └── concepts.ts         # Single source of truth (nodes + prerequisites)
│   ├── lib/
│   │   └── buildGraph.ts       # Dagre layout math (runs only at build time)
│   ├── components/
│   │   ├── DependencyMap.tsx   # 'use client' React Flow canvas + filters
│   │   ├── ConceptNodeCard.tsx # Custom Tailwind node component
│   │   ├── DetailDrawer.tsx    # Slide-over panel with 3-level depth toggle
│   │   └── MobileTierList.tsx  # Responsive vertical list for small screens
│   └── app/
│       ├── layout.tsx
│       ├── page.tsx            # Server Component: runs buildGraph() at build time
│       └── concepts/
│           └── [id]/
│               └── page.tsx    # Optional static SEO page per concept
└── next.config.ts
```

---

## 2. Data Model (Single Source of Truth)

Avoid hardcoding `(x, y)` coordinates or maintaining a separate edges file. Define each concept with a `prerequisites` array and derive edges programmatically.

**Golden Rule for Readability:** Keep the main canvas to **25–45 primary concept nodes** across **4–5 tiers**. Store specific tools, frameworks, and minor buzzwords as searchable attributes inside each node's detail drawer rather than separate boxes on the canvas.

```ts
// src/data/concepts.ts
export type Track = 'foundations' | 'llms' | 'multimodal' | 'engineering' | 'agents';

export interface ConceptNode {
  id: string;
  title: string;
  tier: 1 | 2 | 3 | 4 | 5;          // Controls vertical hierarchy
  track: Track;                      // Controls color-coding & filtering
  prerequisites: string[];           // Drives dependency arrows automatically
  era: 'pre-2022' | '2022-2023' | '2024' | '2025-2026';
  summary: string;                   // 1-line subtitle on the card
  explanations: {
    plain: string;                   // Non-technical mental model
    builder: string;                 // Practical usage & trade-offs
    technical: string;               // Underlying mechanics
  };
  toolsAndProducts: string[];        // e.g., ["Pinecone", "pgvector", "LlamaIndex"]
  buzzwords: string[];               // Absorbed sub-terms searchable via Ctrl+K
}
```

### Suggested 5-Tier Hierarchy
Enforce top-to-bottom progression to avoid "spaghetti edges":
1. **Tier 1 — Core Primitives:** Tokens, Embeddings, Vectors, Attention & Transformers, Latent Space.
2. **Tier 2 — Model Families:** LLMs, Diffusion Models, Multimodal & Vision Models, Reasoning Models.
3. **Tier 3 — Shaping Behavior:** Prompt Engineering, Fine-Tuning & LoRA, RLHF / Preference Alignment, Structured Outputs.
4. **Tier 4 — Application Patterns:** RAG & Vector Databases, Tool Calling, Context Management, Model Context Protocol (MCP).
5. **Tier 5 — Autonomous & Production Systems:** AI Agents & Multi-Agent Workflows, Evals & Guardrails, Local / Quantized Inference.

---

## 3. Dependencies & Next.js Static Export Setup

Install the core packages:

```bash
npm install @xyflow/react @dagrejs/dagre lucide-react
```

### Add `public/.nojekyll`
Create an empty file at `public/.nojekyll`. Without it, GitHub Pages runs Jekyll by default and ignores directories starting with an underscore (breaking `/_next/` CSS and JS bundles).

### Configure `next.config.ts`

```ts
import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';
// Use '/your-repo-name' for username.github.io/your-repo-name
// Leave as '' if deploying to a custom domain or username.github.io root repo
const basePath = isProd ? (process.env.NEXT_PUBLIC_BASE_PATH ?? '') : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

* **`output: 'export'`:** Generates a pure static site in `./out`.
* **`trailingSlash: true`:** Emits `/concepts/rag/index.html` to prevent 404s on direct page refreshes.
* **`images: { unoptimized: true }`:** Required since static hosts do not run the Next.js image optimization server.
* **`basePath`:** Handles subpath routing on GitHub Project Pages (`username.github.io/repo-name`). Note that raw `<img>` tags or `fetch()` calls to `public/` assets need `process.env.NEXT_PUBLIC_BASE_PATH` prepended manually.

---

## 4. Build-Time Graph Layout & Client Canvas

### Auto-Layout Helper (`src/lib/buildGraph.ts`)

```ts
import dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@xyflow/react';
import type { ConceptNode } from '@/data/concepts';

const NODE_WIDTH = 220;
const NODE_HEIGHT = 84;

export function buildGraphLayout(concepts: ConceptNode[]) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: 45, ranksep: 85 });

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

  const nodes: Node[] = concepts.map((c) => {
    const pos = g.node(c.id);
    return {
      id: c.id,
      type: 'conceptCard',
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
      data: c as unknown as Record<string, unknown>,
    };
  });

  return { nodes, edges };
}
```

### Server Page (`src/app/page.tsx`)

```tsx
import { concepts } from '@/data/concepts';
import { buildGraphLayout } from '@/lib/buildGraph';
import DependencyMap from '@/components/DependencyMap';

export default function HomePage() {
  // Runs once during `next build`, never in the user's browser
  const { nodes, edges } = buildGraphLayout(concepts);

  return (
    <main className="h-screen w-screen overflow-hidden">
      <DependencyMap
        initialNodes={nodes}
        initialEdges={edges}
        concepts={concepts}
      />
    </main>
  );
}
```

### Client Canvas Wrapper (`src/components/DependencyMap.tsx`)

```tsx
'use client';

import { useEffect, useState } from 'react';
import { ReactFlow, Background, Controls, MiniMap, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { ConceptNode } from '@/data/concepts';
import ConceptNodeCard from './ConceptNodeCard';

// Define outside component to prevent node re-mounting on re-render
const nodeTypes = { conceptCard: ConceptNodeCard };

interface Props {
  initialNodes: Node[];
  initialEdges: Edge[];
  concepts: ConceptNode[];
}

export default function DependencyMap({ initialNodes, initialEdges, concepts }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // Guard browser APIs inside useEffect for static pre-rendering
  useEffect(() => {
    const saved = localStorage.getItem('ai-map-completed');
    if (saved) setCompletedIds(JSON.parse(saved));

    const hashId = window.location.hash.replace('#', '');
    if (hashId) setSelectedId(hashId);
  }, []);

  const handleSelectNode = (id: string) => {
    setSelectedId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className="h-[calc(100vh-4rem)] w-full">
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => handleSelectNode(node.id)}
        fitView
      >
        <Background gap={24} size={1} />
        <Controls />
        <MiniMap pannable zoomable />
      </ReactFlow>
    </div>
  );
}
```

### Next.js + React Flow Gotchas
1. **Explicit Container Height:** React Flow collapses to `0px` if its parent lacks a concrete height (e.g., `h-screen` or `h-[calc(100vh-4rem)]`).
2. **Static Node Dimensions:** Pass `width` and `height` on nodes returned by `buildGraphLayout` so pre-rendered HTML and client hydration align cleanly.
3. **Browser API Guards:** Keep `window` and `localStorage` inside `useEffect` because `'use client'` components still pre-render in Node.js during `next build`.
4. **URL Hash Deep-Linking:** Use `#concept-id` hashes via `window.history.replaceState` so users can share direct links to drawers without server-side URL rewrites.

---

## 5. Automated GitHub Pages Deployment

In your GitHub repository, navigate to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Next.js Static Site to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Install dependencies
        run: npm ci

      - name: Build static export
        env:
          # Set to "/${{ github.event.repository.name }}" for project pages,
          # or "" if using a custom domain / username.github.io repo
          NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
        run: npm run build

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Local Verification Before Pushing

```bash
npm run build
npx serve out
```

---

## 6. High-Impact Static UX Features

| Feature | Static-Site Implementation |
| :--- | :--- |
| **Upstream/Downstream Highlighting** | Recursively traverse `concepts` on hover/click to highlight ancestors and descendants at `opacity-100` while dimming unrelated nodes to `opacity-25`. |
| **Slide-Over Detail Drawer** | Keep the map visible on the left; include a **3-level depth switcher** (*Plain English* / *Builder* / *Technical*) and clickable prerequisite/unlocks chips that pan the canvas. |
| **`Ctrl+K` Global Search** | Search `title`, `buzzwords`, and `toolsAndProducts` in memory using `Fuse.js` (or `pagefind` for long-form articles). |
| **Learning Progress Tracker** | Store `completedIds` and preferred reading level in `localStorage`, with JSON export/import for cross-device backup. |
| **Mobile Fallback (`< 768px`)** | Render `DependencyMap` on desktop (`hidden md:block`) and `MobileTierList` on mobile (`block md:hidden`) from the same `concepts` dataset. |