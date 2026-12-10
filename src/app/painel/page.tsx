"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ETAPAS_LEAD, ETAPAS_OS, brl } from "@/lib/etapas";
import { Titulo } from "@/components/ui";

type R = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export default function Dashboard() {
  const [d, setD] = useState<{ leads: R[]; os: R[]; pecas: R[]; itens: R[]; vendas: R[] } | null>(null);
  useEffect(() => {
    const ini = new Date(); ini.setDate(1); ini.setHours(0, 0, 0, 0);
    const i = ini.toISOString();
    Promise.all([
      supabase.from("leads").select("etapa,created_at,origem"),
      supabase.from("ordens_servico").select("id,etapa,entregue_em,desconto"),
      supabase.from("pecas").select("id,nome,estoque,estoque_minimo").eq("ativo", true),
      supabase.from("os_itens").select("os_id,quantidade,valor_unitario"),
      supabase.from("vendas").select("created_at,desconto,venda_itens(quantidade,valor_unitario)").gte("created_at", i),
    ]).then(([l, o, p, it, v]) => setD({ leads: l.data ?? [], os: o.data ?? [], pecas: p.data ?? [], itens: it.data ?? [], vendas: v.data ?? [] }));
  }, []);
  if (!d) return <p className="text-slate-500">Carregando...</p>;
  const ini = new Date(); ini.setDate(1); ini.setHours(0, 0, 0, 0);
  const leadsMes = d.leads.filter((l) => new Date(l.created_at) >= ini);
  const ganhos = d.leads.filter((l) => ["aprovado", "servico", "entregue", "posvenda"].includes(l.etapa)).length;
  const fechados = ganhos + d.leads.filter((l) => l.etapa === "perdido").length;
  const naOficina = d.os.filter((o) => !["entregue", "cancelada"].includes(o.etapa));
  const totOs = (id: string) => d.itens.filter((x) => x.os_id === id).reduce((s, x) => s + x.quantidade * x.valor_unitario, 0);
  const fatOs = d.os.filter((o) => o.entregue_em && new Date(o.entregue_em) >= ini).reduce((s, o) => s + totOs(o.id) - Number(o.desconto), 0);
  const fatVendas = d.vendas.reduce((s, v) => s + v.venda_itens.reduce((a: number, x: R) => a + x.quantidade * x.valor_unitario, 0) - Number(v.desconto), 0);
  const baixo = d.pecas.filter((p) => Number(p.estoque) <= Number(p.estoque_minimo));
  const Kpi = ({ t, v, s }: { t: string; v: string | number; s?: string }) => (
    <div className="card"><p className="text-sm text-slate-500">{t}</p><p className="mt-2 font-display text-3xl font-extrabold text-marinho">{v}</p>{s && <p className="mt-1 text-xs text-slate-400">{s}</p>}</div>
  );
  return (
    <>
      <Titulo t="Visão geral" sub={`Mês de ${ini.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi t="Leads no mês" v={leadsMes.length} s={`${d.leads.filter((l) => l.etapa === "novo").length} aguardando primeiro contato`} />
        <Kpi t="Taxa de conversão" v={fechados ? `${Math.round((ganhos / fechados) * 100)}%` : "—"} s="aprovados ÷ (aprovados + perdidos)" />
        <Kpi t="Carros na oficina" v={naOficina.length} />
        <Kpi t="Faturamento do mês" v={brl(fatOs + fatVendas)} s={`OS ${brl(fatOs)} · Balcão ${brl(fatVendas)}`} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-marinho">Carros por etapa na oficina</h2>
          <div className="mt-4 space-y-2">
            {ETAPAS_OS.filter((e) => !["entregue", "cancelada"].includes(e.id)).map((e) => {
              const n = naOficina.filter((o) => o.etapa === e.id).length;
              return (
                <div key={e.id} className="flex items-center gap-3 text-sm">
                  <span className="w-48 shrink-0 text-slate-600">{e.nome}</span>
                  <div className="h-6 flex-1 rounded bg-slate-100"><div className="h-6 rounded bg-marinho" style={{ width: `${naOficina.length ? (n / naOficina.length) * 100 : 0}%` }} /></div>
                  <span className="w-6 text-right font-semibold text-marinho">{n}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h2 className="font-display text-lg font-bold text-marinho">Funil de leads</h2>
            <div className="mt-3 space-y-1 text-sm">
              {ETAPAS_LEAD.map((e) => <div key={e.id} className="flex justify-between"><span className="text-slate-600">{e.nome}</span><b className="text-marinho">{d.leads.filter((l) => l.etapa === e.id).length}</b></div>)}
            </div>
            <Link href="/painel/crm" className="mt-4 inline-block text-sm font-semibold text-azul">Abrir CRM →</Link>
          </div>
          <div className="card">
            <h2 className="font-display text-lg font-bold text-marinho">Peças em falta</h2>
            {baixo.length === 0 ? <p className="mt-2 text-sm text-slate-500">Nenhuma peça abaixo do mínimo.</p> :
              <ul className="mt-2 space-y-1 text-sm">{baixo.map((p) => <li key={p.id} className="flex justify-between"><span>{p.nome}</span><b className="text-red-600">{Number(p.estoque)}</b></li>)}</ul>}
          </div>
        </div>
      </div>
    </>
  );
}
