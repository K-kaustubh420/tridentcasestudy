"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkflowStore } from "@/lib/store";

export default function NodePanel({ node }: any) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <AnimatePresence>
      {node ? (
        <motion.div
          initial={{ x: 350 }} animate={{ x: 0 }} exit={{ x: 350 }}
          className="w-80 bg-white border-l p-6 space-y-6 shadow-2xl z-20 overflow-y-auto"
        >
          <div>
            <h2 className="text-sm font-black uppercase text-slate-400 tracking-widest mb-1">Performance Overview</h2>
            <h3 className="text-xl font-bold text-slate-800">{node.data.label}</h3>
          </div>

          <div className="space-y-4">
            <div className="form-control">
              <label className="label text-[10px] font-bold uppercase text-slate-500">Action Title</label>
              <input
                className="input input-bordered bg-slate-50 focus:bg-white text-sm"
                value={node.data.label}
                onChange={(e) => updateNodeData(node.id, { label: e.target.value })}
              />
            </div>

            <div className="form-control">
              <label className="label text-[10px] font-bold uppercase text-slate-500">Assignee Role</label>
              <select className="select select-bordered bg-slate-50 text-sm">
                <option>HR Manager</option>
                <option>Department Head</option>
                <option>System Auto</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label text-[10px] font-bold uppercase text-slate-500">Execution Logic</label>
              <textarea
                className="textarea textarea-bordered bg-slate-50 h-24 text-sm"
                value={node.data.description}
                onChange={(e) => updateNodeData(node.id, { description: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-6 border-t">
            <h4 className="text-xs font-bold text-slate-800 mb-4 uppercase">Automation Coverage</h4>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full" style={{ width: '72%' }} />
            </div>
            <p className="text-[10px] mt-2 text-slate-400 font-medium">Your last week is better <span className="text-indigo-600 font-bold">72%</span></p>
          </div>
        </motion.div>
      ) : (
        <div className="w-80 border-l bg-slate-50 flex items-center justify-center p-12 text-center">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Select a node to view analytics</p>
        </div>
      )}
    </AnimatePresence>
  );
}