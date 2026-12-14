import { concepts } from '@/data/concepts';
import { buildGraphLayout } from '@/lib/buildGraph';
import DependencyMap from '@/components/DependencyMap';

export default function HomePage() {
  // Runs once during `next build` (and validates the DAG)
  const { nodes, edges, tierBands } = buildGraphLayout(concepts);

  return (
    <main className="min-h-screen w-full">
      <DependencyMap
        initialNodes={nodes}
        initialEdges={edges}
        tierBands={tierBands}
        concepts={concepts}
      />
    </main>
  );
}