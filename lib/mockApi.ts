export const simulateWorkflow = async (nodes: any[], edges: any[]) => {
  const startNode = nodes.find(n => n.data.type === 'Start');
  if (!startNode) throw new Error("Missing 'Start' node to begin automation.");

  const path = [];
  let current: any = startNode;
  const visited = new Set();

  while (current) {
    path.push(current.data.label);
    visited.add(current.id);

    // Find edge where current node is the source
    const edge = edges.find(e => e.source === current.id);
    if (!edge) break;

    const next = nodes.find(n => n.id === edge.target);
    if (!next || visited.has(next.id)) break; // Stop at end or cycles
    
    current = next;
    await new Promise(r => setTimeout(r, 300));
  }

  return path;
};