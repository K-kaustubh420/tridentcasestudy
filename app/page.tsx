"use client";
import { useState } from "react";
import FlowCanvas from "./components/FlowCanvas";
import NodePanel from "./components/NodePanel";
import Sidebar from "./components/Sidebar";
import { useWorkflowStore } from "@/lib/store";
import { simulateWorkflow } from "@/lib/mockApi";

export default function Page() {
  const { nodes, edges, addNode } = useWorkflowStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = nodes.find(n => n.id === selectedId);

  const run = async () => {
    try {
      const logs = await simulateWorkflow(nodes, edges);
      alert("Workflow Execution Successful:\n" + logs.join(" → "));
    } catch (e: any) {
      alert(e.message);
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 font-sans">
      {/* Left Sidebar */}
      <Sidebar addNode={addNode} />

      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
        {/* Top Header */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 z-10">
          <div className="flex flex-col">
             <h1 className="text-sm font-bold text-slate-800">User Automation</h1>
             <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">Workflow Designer</span>
          </div>
          <div className="flex gap-3">
            <button className="btn btn-ghost btn-sm">Save Draft</button>
            <button className="btn btn-primary btn-sm px-6 rounded-lg shadow-lg shadow-indigo-200" onClick={run}>
              Publish & Run
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <FlowCanvas setSelectedNodeId={setSelectedId} />
          <NodePanel node={selectedNode} />
        </div>
      </main>
    </div>
  );
}