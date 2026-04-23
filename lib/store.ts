import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges, Connection, Edge, Node, OnNodesChange, OnEdgesChange, OnConnect } from 'reactflow';

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (type: string) => void;
  updateNodeData: (nodeId: string, data: any) => void;
  setNodes: (nodes: Node[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  onNodesChange: (changes) => set({ nodes: applyNodeChanges(changes, get().nodes) }),
  onEdgesChange: (changes) => set({ edges: applyEdgeChanges(changes, get().edges) }),
  onConnect: (connection) => set({ 
    edges: addEdge({ ...connection, animated: true, style: { stroke: '#94a3b8', strokeWidth: 2 } }, get().edges) 
  }),
  setNodes: (nodes) => set({ nodes }),
  addNode: (type) => {
    const id = `${type.toLowerCase()}-${Date.now()}`;
    const newNode = {
      id,
      type: 'workflowNode',
      data: { 
        label: `${type} Action`, 
        type, 
        description: 'Standard HR operational procedure', 
        stats: { val1: 12, val2: 45, val3: 88, val4: 21 } 
      },
      position: { x: 100, y: 100 },
    };
    set({ nodes: [...get().nodes, newNode] });
  },
  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) => 
        node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
  },
}));