"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type P = { nome: string; categoria: string | null; marca: string | null; aplicacao: string | null; disponivel: boolean };

export default function CatalogoPecas() {
  const [ps, setPs] = useState<P[]>([]);
  useEffect(() => { supabase.rpc("catalogo_pecas").then(({ data }) => setPs((data as P[]) ?? [])); }, []);
  if (!ps.length) return null;
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="font-display text-3xl font-extrabold text-marinho">Algumas peças em estoque</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ps.map((p) => (
            <div key={p.nome} className="flex flex-col rounded-xl bg-white p-6 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-wide text-azul">{p.categoria}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-marinho">{p.nome}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-500">{p.aplicacao}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className={`text-xs font-bold ${p.disponivel ? "text-emerald-600" : "text-slate-400"}`}>{p.disponivel ? "● Pronta entrega" : "Sob encomenda"}</span>
                <a href="#orcamento" className="text-sm font-bold text-marinho underline decoration-amarelo decoration-2 underline-offset-4">Orçar</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
