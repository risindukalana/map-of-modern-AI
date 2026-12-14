import type { ConceptNode } from '@/data/concepts';

export interface GraphIndex {
  byId: Map<string, ConceptNode>;
  childrenById: Map<string, string[]>;
}

export function createGraphIndex(concepts: ConceptNode[]): GraphIndex {
  const byId = new Map<string, ConceptNode>();
  const childrenById = new Map<string, string[]>();

  for (const concept of concepts) {
    byId.set(concept.id, concept);
    childrenById.set(concept.id, []);
  }

  for (const concept of concepts) {
    for (const prereqId of concept.prerequisites) {
      const list = childrenById.get(prereqId);
      if (list) list.push(concept.id);
    }
  }

  return { byId, childrenById };
}

export function getAncestors(id: string, index: GraphIndex): Set<string> {
  const visited = new Set<string>();
  const stack = [...(index.byId.get(id)?.prerequisites ?? [])];

  while (stack.length > 0) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    const node = index.byId.get(current);
    if (node) {
      for (const p of node.prerequisites) {
        if (!visited.has(p)) stack.push(p);
      }
    }
  }

  return visited;
}

export function getDescendants(id: string, index: GraphIndex): Set<string> {
  const visited = new Set<string>();
  const stack = [...(index.childrenById.get(id) ?? [])];

  while (stack.length > 0) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    const children = index.childrenById.get(current);
    if (children) {
      for (const childId of children) {
        if (!visited.has(childId)) stack.push(childId);
      }
    }
  }

  return visited;
}

export function getLineage(id: string, index: GraphIndex) {
  const ancestors = getAncestors(id, index);
  const descendants = getDescendants(id, index);
  const connected = new Set<string>([id, ...ancestors, ...descendants]);
  return { ancestors, descendants, connected };
}