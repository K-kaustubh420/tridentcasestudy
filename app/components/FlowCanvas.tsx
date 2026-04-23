"use client";
import ReactFlow, { Background, Controls, BackgroundVariant } from "reactflow";
import "reactflow/dist/style.css";
import { useWorkflowStore } from "@/lib/store";
import CustomNode from "./CustomNode";

const nodeTypes = { workflowNode: CustomNode };

export default function FlowCanvas({ setSelectedNodeId }: any) {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useWorkflowStore();

  return (
    <div className="flex-1 h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
      >
        <Background variant={BackgroundVariant.Dots} gap={25} size={1.5} color="#e2e8f0" />
        <Controls className="!bg-white !shadow-xl !border-none !rounded-lg" />
      </ReactFlow>
    </div>
  );
}