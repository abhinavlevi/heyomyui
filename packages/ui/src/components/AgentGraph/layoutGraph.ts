interface Link {
  from: string;
  to: string;
}

/**
 * Places each node one column after the latest node that feeds it, and spreads every column evenly.
 * Positions are percentages. Links that loop back do not move anything.
 */
export function layoutGraph(nodes: Array<{ id: string }>, edges: Link[]) {
  const ids = new Set(nodes.map((node) => node.id));
  const incoming = new Map<string, string[]>();
  for (const { from, to } of edges) {
    if (ids.has(from) && ids.has(to)) incoming.set(to, [...(incoming.get(to) ?? []), from]);
  }

  const depths = new Map<string, number>();
  const visiting = new Set<string>();
  const depthOf = (id: string): number => {
    const known = depths.get(id);
    if (known !== undefined) return known;
    visiting.add(id);
    const sources = (incoming.get(id) ?? []).filter((source) => !visiting.has(source));
    const depth = sources.length > 0 ? Math.max(...sources.map(depthOf)) + 1 : 0;
    visiting.delete(id);
    depths.set(id, depth);
    return depth;
  };

  const layers: string[][] = [];
  for (const { id } of nodes) {
    const depth = depthOf(id);
    (layers[depth] ??= []).push(id);
  }

  const positions = new Map<string, { x: number; y: number }>();
  layers.forEach((layer, column) =>
    layer.forEach((id, row) =>
      positions.set(id, {
        x: ((column + 0.5) / layers.length) * 100,
        y: ((row + 0.5) / layer.length) * 100,
      }),
    ),
  );
  return {
    positions,
    columns: layers.length,
    rows: Math.max(1, ...layers.map((layer) => layer.length)),
  };
}
