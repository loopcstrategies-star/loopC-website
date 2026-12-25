export function PhonePreview({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-[1.6rem] border border-white/15 bg-[#0a101d] p-1.5 shadow-2xl shadow-black/60 ${className}`}
    >
      <div className="overflow-hidden rounded-[1.25rem] bg-[#0d1424]">
        <div className="flex justify-center py-1.5">
          <span className="h-1 w-10 rounded-full bg-white/15" />
        </div>
        <div className="space-y-2 px-2.5 pb-3">
          <p className="text-[9px] font-semibold text-white">Today</p>
          <div className="rounded-lg bg-gradient-to-br from-[#087bff] to-[#00b9f1] p-2">
            <p className="text-[8px] text-white/80">Sales (sample)</p>
            <p className="text-xs font-semibold text-white">₹1,24,500</p>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md bg-white/5 p-1.5">
              <p className="text-[7px] text-slate-400">Orders</p>
              <p className="text-[10px] font-semibold text-white">38</p>
            </div>
            <div className="rounded-md bg-white/5 p-1.5">
              <p className="text-[7px] text-slate-400">Due</p>
              <p className="text-[10px] font-semibold text-white">12</p>
            </div>
          </div>
          {[70, 52, 84].map((width, index) => (
            <div key={index} className="rounded-md bg-white/5 p-1.5">
              <span className="block h-1 rounded-full bg-white/20" style={{ width: `${width}%` }} />
              <span className="mt-1 block h-1 w-1/3 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
