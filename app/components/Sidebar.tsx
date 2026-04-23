"use client";

export default function Sidebar({ addNode }: any) {
  const menu = [
    { label: "Dashboard", active: true },
    { label: "Compliance" },
    { label: "Scheduler" },
    { label: "Analytics" }
  ];

  return (
    <aside className="w-64 border-r bg-white flex flex-col p-6 space-y-8 z-20">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200 flex items-center justify-center text-white font-black">C</div>
        <span className="font-black text-xl tracking-tighter italic">CodeAuto</span>
      </div>

      <nav className="flex-1 space-y-1">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-4">General</p>
        {menu.map((m) => (
          <div key={m.label} className={`px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all ${m.active ? 'bg-red-50 text-red-500' : 'text-slate-400 hover:bg-slate-50'}`}>
            {m.label}
          </div>
        ))}

        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mt-8 mb-4">Automation</p>
        {["Task", "Approval", "Start", "End"].map((type) => (
          <button
            key={type}
            className="flex items-center w-full px-4 py-2 text-sm font-bold text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-all mb-1"
            onClick={() => addNode(type)}
          >
            + Add {type}
          </button>
        ))}
      </nav>
    </aside>
  );
}