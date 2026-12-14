# AI Landscape Dependency Map

An interactive, static-hosted **Dependency Map** of the modern AI ecosystem (2020–2026).

Instead of a flat glossary or an overwhelming wall of links, this project organizes the entire AI stack into a **Directed Acyclic Graph (DAG)** of **5 vertical tiers** and **38 core concept categories**—showing how foundational math and neural mechanics build up into frontier models, alignment techniques, RAG and agent protocols, and production AI systems.

---

## Why This Project Exists

The AI ecosystem moves fast—spanning tokens, transformers, sparse MoEs, RLVR, MCP, A2A, harness engineering, quantized local serving, and global AI regulation. For developers catching up or trying to see how pieces fit together, two problems stand out:

1. **Everything depends on something else:** You cannot really understand *Context Rot* or *PagedAttention* without understanding *Context Windows* and *KV Caches*.
2. **Tool sprawl hides core concepts:** Hundreds of models, frameworks, and buzzwords launch every year, making it hard to separate durable computer science from passing hype.

This app solves both by keeping the main visual canvas focused on **38 high-level concept nodes** while absorbing hundreds of specific models, frameworks, benchmarks, and buzzwords into searchable, multi-depth detail drawers.

---

## How the AI Landscape Is Organized (5 Tiers)

The map flows strictly top-to-bottom so foundational concepts sit at the top and production systems sit at the bottom:

| Tier | Focus | Example Topics |
| :--- | :--- | :--- |
| **Tier 1 — Core Primitives & Foundations** | Mathematical building blocks & neural mechanics | AI/ML Lineage, Tokens & Logits, Embeddings, Transformers & Attention, Sparse MoE & Engram, Diffusion/ViT Primitives, Scaling Laws |
| **Tier 2 — Model Families, Modalities & Ecosystem** | Trained model types, labs & licensing | LLMs & SLMs, Reasoning/Diffusion/Decision Models, Vision, Audio/Voice, Video/3D/World Models, Multimodal Omni, Labs & Open-Weight Licensing |
| **Tier 3 — Shaping Behavior** | Training, alignment & prompting | Pretraining & LoRA/QLoRA, RLHF/DPO/RLVR (GRPO/DAPO), Synthetic Data & Distillation, PyTorch/Unsloth, Refusals & Abliteration, Prompting & Structured Outputs |
| **Tier 4 — Application Patterns** | Context, knowledge & interoperability | Context Engineering, RAG Pipelines, Vector DBs & Knowledge Graphs, Agent Memory, Tool Calling (MCP & A2A), Agent UI & Skill Standards (`AGENTS.md`, `SKILL.md`) |
| **Tier 5 — Autonomous & Production Systems** | Real-world deployment, infra & governance | Multi-Agent Orchestration, Agent Harnesses & Sandboxing, AI Coding IDEs, Business Automation/RPA, Inference Optimization, Quantization & Local AI, Silicon/Cloud GPUs, Evals & Observability, Security (OWASP 2026) & Regulation |

Each node is also color-coded across **7 thematic tracks** (*Core Foundations*, *Models & Ecosystem*, *Multimodal & Physical AI*, *Training, Alignment & Prompting*, *Context, RAG & Protocols*, *Agents, Coding & Automation*, and *Infra, Evals & Governance*) and tagged by **Era** (`pre-2022` through `2025-2026`).

---

## Features

- **Interactive Dependency Graph (Desktop):** Pan, zoom, and explore all 38 concepts on a React Flow canvas with a minimap and tier background bands.
- **Upstream & Downstream Path Highlighting:** Hover or click any node to highlight its full chain of prerequisites (what you need to know first) and unlocks (what it enables) while dimming unrelated nodes.
- **3-Level Depth Detail Drawer:** Clicking a node opens a slide-over panel without leaving the map, featuring a reading-level switcher:
  - **Plain English:** High-level mental model for non-specialists.
  - **Builder:** Practical engineering trade-offs, defaults, and gotchas.
  - **Technical:** Underlying mechanics, algorithms, and architecture details.
- **Absorbed Tools & Buzzwords:** Every node lists its associated **Tools & Products** (models, frameworks, databases, chips, benchmarks) and **Concepts & Buzzwords**, keeping the canvas clean while preserving 100% of the ecosystem.
- **Instant Global Search (`Ctrl+K`):** In-memory fuzzy search (`Fuse.js`) across concept titles, tools, and buzzwords—jump straight to any concept on the map.
- **Track & Era Filtering:** Filter the canvas by thematic track or historical era to focus on a specific slice of the stack.
- **Learning Progress Tracker:** Mark concepts as completed and save your preferred reading depth locally in `localStorage` (with JSON export/import for backup).
- **Shareable Deep Links:** Selecting a concept updates the URL hash (`#rag-pipelines`), allowing direct links to any drawer on a static host.
- **Responsive Mobile View (`< 768px`):** Automatically switches from the interactive graph canvas to a clean, scrollable vertical tier list on small screens.

---

## How It Works (Architecture)

The project is designed as a **zero-backend static site** using Next.js App Router, splitting heavy graph math from runtime interactivity:

1. **Single Source of Truth (`src/data/concepts.ts`):**
   - All 38 concepts, their 3-level explanations, tools, buzzwords, tracks, eras, and `prerequisites: string[]` live in one typed TypeScript file.
   - There are no hardcoded `(x, y)` coordinates and no separate edges file—dependency arrows are derived automatically from `prerequisites`.
2. **Build-Time DAG Validation & Layout (`src/lib/buildGraph.ts`):**
   - Runs **only during `next build`** inside a Next.js Server Component (`src/app/page.tsx`).
   - Validates that there are no missing prerequisite IDs or circular dependencies.
   - Uses **Dagre** to minimize edge crossings horizontally while locking every node strictly inside its vertical tier band (automatically splitting dense tiers into balanced sub-rows).
   - Eliminates client-side layout math and prevents layout flicker on page load.
3. **Interactive Client Canvas (`src/components/DependencyMap.tsx`):**
   - Receives pre-calculated nodes, edges, and tier bands from the server page and renders them in **React Flow (`@xyflow/react`)** with browser APIs (`localStorage`, `window.location.hash`) safely guarded inside `useEffect`.
4. **Static Export & CI/CD (`next.config.ts` + GitHub Actions):**
   - Compiles to pure HTML, CSS, and JS in `./out` via `output: 'export'` and `trailingSlash: true`.
   - Includes `public/.nojekyll` so GitHub Pages serves `/_next/` assets properly.
   - Automated deployment on every push to `main` via `.github/workflows/deploy.yml`.

---

## Tech Stack

- **Framework:** Next.js (App Router, Static Export)
- **Language & Styling:** TypeScript, Tailwind CSS
- **Graph & Layout:** `@xyflow/react` (React Flow), `@dagrejs/dagre`
- **Search & Icons:** `fuse.js`, `lucide-react`
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions

---

## Project Roadmap (What We're Building)

### Phase 1 — Foundation & Data (Current)
- [x] Define the 5-tier, 38-category AI taxonomy and multi-depth content (`src/data/concepts.ts`)
- [x] Build-time DAG validator and tier-locked Dagre layout engine (`src/lib/buildGraph.ts`)
- [ ] Bootstrap Next.js static export config, `public/.nojekyll`, and GitHub Actions workflow

### Phase 2 — Core Interactive UI
- [ ] Custom Tailwind node cards (`ConceptNodeCard.tsx`) with track color accents and completion badges
- [ ] Interactive React Flow canvas (`DependencyMap.tsx`) with tier bands and upstream/downstream path highlighting
- [ ] Slide-over `DetailDrawer.tsx` with 3-level depth toggle, clickable prerequisite/unlock chips, and tools/buzzwords lists
- [ ] Responsive `MobileTierList.tsx` fallback for screens under `768px`

### Phase 3 — Discovery, State & Polish
- [ ] `Ctrl+K` global fuzzy search modal (`Fuse.js`) across titles, tools, and buzzwords
- [ ] Track and Era filter bar
- [ ] `localStorage` learning progress persistence + JSON export/import
- [ ] URL hash deep-linking (`#concept-id`) with automatic canvas pan/zoom

### Phase 4 — Optional Enhancements
- [ ] Static SEO detail pages per concept (`/concepts/[id]/page.tsx`)
- [ ] Guided learning paths (e.g., *Level 1 Foundations*, *RAG Engineer*, *Agent Harness Engineer*)
- [ ] Side-by-side "Commonly Confused Terms" comparison modal

---

## Project Structure

```text
ai-landscape-map/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD
├── public/
│   └── .nojekyll               # Prevents GitHub Pages from ignoring /_next/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   └── page.tsx            # Server Component: runs buildGraphLayout() at build time
│   ├── components/
│   │   ├── DependencyMap.tsx   # 'use client' React Flow canvas, filters, search
│   │   ├── ConceptNodeCard.tsx # Custom Tailwind node card
│   │   ├── DetailDrawer.tsx    # Slide-over panel with 3-level depth toggle
│   │   └── MobileTierList.tsx  # Responsive vertical list for mobile (< 768px)
│   ├── data/
│   │   └── concepts.ts         # Single source of truth (38 nodes + prerequisites)
│   └── lib/
│       └── buildGraph.ts       # DAG validation + tier-locked Dagre layout (build time)
├── next.config.ts              # Static export & basePath config
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 22+** (or 20 LTS)
- **npm**

### Local Development

```bash
git clone https://github.com/<your-username>/ai-landscape-map.git
cd ai-landscape-map
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verify Static Export Locally

```bash
npm run build
npx serve out
```

---

## Updating or Adding Concepts

Because the graph is generated from `src/data/concepts.ts`, updating the map only requires editing that file:

1. Add or edit a `ConceptNode` entry with its `tier`, `track`, `era`, `prerequisites`, 3-level `explanations`, `toolsAndProducts`, and `buzzwords`.
2. Run `npm run build`—the build-time validator in `src/lib/buildGraph.ts` will automatically check for broken prerequisite IDs or cycles and recalculate the graph layout.

---

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the static export into `./out` and deploys it to GitHub Pages.

- In your GitHub repo, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
- If deploying to a custom domain or a root `<username>.github.io` repository, set `NEXT_PUBLIC_BASE_PATH` to `""` in `.github/workflows/deploy.yml`.
