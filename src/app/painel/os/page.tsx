"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ETAPAS_OS, data } from "@/lib/etapas";
import { Titulo } from "@/components/ui";

export default function OSLista() {
  const [os, setOs] = useState<any[]>([]);
  const [drag, setDrag] = useState<string | null>(null);
  const [fim, setFim] = useState(false);
  const load = () => supabase.from("ordens_servico").select("id,numero,etapa,leva_e_traz,previsao,created_at,clientes(nome),veiculos(modelo,placa)").order("numero", { ascending: false }).then(({ data }) => setOs(data ?? []));
  useEffect(() => { load(); }, []);
  async function mover(id: string, etapa: string) {
    setOs((l) => l.map((o) => (o.id === id ? { ...o, etapa } : o)));
    await supabase.from("ordens_servico").update({ etapa }).eq("id", id);
  }
  const cols = ETAPAS_OS.filter((e) => fim || !["entregue", "cancelada", "garantia"].includes(e.id));
  return (
    <>
      <Titulo t="Ordens de serviço" sub="Arraste a OS para mudar de etapa. O cliente vê a mudança no link de acompanhamento.">
        <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={fim} onChange={(e) => setFim(e.target.checked)} /> Mostrar entregues, garantia e canceladas</label>
        <Link href="/painel/clientes" className="btn">+ Nova OS (escolher cliente)</Link>
      </Titulo>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {cols.map((et) => {
          const col = os.filter((o) => o.etapa === et.id);
          return (
            <div key={et.id} onDragOver={(e) => e.preventDefault()} onDrop={() => drag && mover(drag, et.id)} className="rounded-xl bg-slate-200/60 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-marinho">{et.nome}</h3>
                <span className="rounded-full bg-white px-2 text-xs font-semibold text-slate-600">{col.length}</span>
              </div>
              <div className="min-h-16 space-y-2">
                {col.map((o) => (
                  <Link key={o.id} href={`/painel/os/${o.id}`} draggable onDragStart={() => setDrag(o.id)} className="block rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:border-azul">
                    <div className="flex justify-between text-xs"><b className="text-azul">#{o.numero}</b>{o.leva_e_traz && <span className="rounded bg-amarelo px-1.5 font-bold text-marinho">LEVA E TRAZ</span>}</div>
                    <p className="mt-1 font-semibold text-marinho">{o.veiculos?.modelo ?? "Veículo"} <span className="text-xs font-normal text-slate-500">{o.veiculos?.placa}</span></p>
                    <p className="text-xs text-slate-500">{o.clientes?.nome}</p>
                    <p className="mt-1 text-xs text-slate-400">Entrada {data(o.created_at)}{o.previsao && ` · Prev. ${data(o.previsao)}`}</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
