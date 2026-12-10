"use client";
export function Modal({ titulo, onClose, children, largo }: { titulo: string; onClose: () => void; children: React.ReactNode; largo?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 pt-16" onClick={onClose}>
      <div className={`w-full ${largo ? "max-w-3xl" : "max-w-lg"} rounded-2xl bg-white p-6 shadow-2xl`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-marinho">{titulo}</h2>
          <button onClick={onClose} className="text-2xl leading-none text-slate-400 hover:text-slate-700">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Titulo({ t, sub, children }: { t: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="font-display text-3xl font-extrabold text-marinho">{t}</h1>{sub && <p className="mt-1 text-slate-500">{sub}</p>}</div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}
export const fd = (e: React.FormEvent<HTMLFormElement>) => {
  const o: Record<string, string | null> = {};
  new FormData(e.currentTarget).forEach((v, k) => (o[k] = String(v).trim() || null));
  return o;
};
