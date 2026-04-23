"use client";
import { Handle, Position } from 'reactflow';

const iconMap: any = {
  Start: "🚀",
  Task: "📋",
  Approval: "⚖️",
  End: "🏁"
};

export default function CustomNode({ data, selected }: any) {
  return (
    <div className={`w-64 bg-white rounded-xl shadow-xl border-2 transition-all overflow-hidden ${selected ? 'border-indigo-500 ring-4 ring-indigo-50/50' : 'border-transparent'}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-slate-300 border-2 border-white" />
      
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-lg text-xl shadow-inner">
            {iconMap[data.type] || "⚙️"}
          </div>
          <div className="flex-1 overflow-hidden">
            <h3 className="text-sm font-bold text-slate-800 truncate">{data.label}</h3>
            <p className="text-[10px] text-slate-400 truncate mt-0.5 font-medium uppercase tracking-wider">{data.description}</p>
          </div>
        </div>

        {/* Stats Row from Reference Image */}
        <div className="flex gap-1.5 mt-4">
          <div className="flex-1 bg-slate-50 border border-slate-100 rounded py-1 text-center">
             <span className="text-[10px] font-bold text-slate-500">● {data.stats.val1}</span>
          </div>
          <div className="flex-1 bg-slate-50 border border-slate-100 rounded py-1 text-center">
             <span className="text-[10px] font-bold text-slate-400">↗ {data.stats.val2}</span>
          </div>
          <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded py-1 text-center">
             <span className="text-[10px] font-bold text-emerald-600">✓ {data.stats.val3}</span>
          </div>
          <div className="flex-1 bg-indigo-50 border border-indigo-100 rounded py-1 text-center">
             <span className="text-[10px] font-bold text-indigo-600">◈ {data.stats.val4}</span>
          </div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-slate-400 border-2 border-white" />
    </div>
  );
}