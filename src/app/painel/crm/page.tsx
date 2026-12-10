"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CAMBIOS, ETAPAS_LEAD, ORIGENS, brl, data } from "@/lib/etapas";
import { Modal, Titulo, fd } from "@/components/ui";

export default function CRM() {
  const r = useRouter();
  const [leads, setLeads] = useState<any[]>([]);
  const [edit, setEdit] = useState<any | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const load = () => supabase.from("leads").select("*").order("created_at", { ascending: false }).then(({ data }) => setLeads(data ?? []));
  useEffect(() => { load(); }, []);

  async function mover(id: string, etapa: string) {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, etapa } : l)));
    await supabase.from("leads").update({ etapa }).eq("id", id);
  }
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v: any = fd(e);
    v.leva_e_traz = v.leva_e_traz === "on";
    v.valor_estimado = v.valor_estimado ? Number(v.valor_estimado) : null;
    if (edit.id) await supabase.from("leads").update(v).eq("id", edit.id);
    else await supabase.from("leads").insert(v);
    setEdit(null); load();
  }
  async function abrirOS(l: any) {
    let cliente_id = l.cliente_id;
    if (!cliente_id) {
      const { data: c } = await supabase.from("clientes").insert({ nome: l.nome, telefone: l.telefone, email: l.email, origem: l.origem }).select().single();
      cliente_id = c!.id;
    }
    const { data: v } = await supabase.from("veiculos").insert({ cliente_id, modelo: l.veiculo, cambio: l.cambio }).select().single();
    const { data: os } = await supabase.from("ordens_servico").insert({
      cliente_id, veiculo_id: v!.id, lead_id: l.id, leva_e_traz: l.leva_e_traz,
      etapa: l.leva_e_traz ? "coleta" : "recepcao", relato: [l.interesse, l.mensagem].filter(Boolean).join(" — "),
    }).select().single();
    await supabase.from("leads").update({ cliente_id, etapa: "servico" }).eq("id", l.id);
    r.push(`/painel/os/${os!.id}`);
  }
  const vis = leads.filter((l) => !busca || `${l.nome} ${l.telefone} ${l.veiculo}`.toLowerCase().includes(busca.toLowerCase()));
  const wa = (t: string) => `https://wa.me/55${(t || "").replace(/\D/g, "").replace(/^55/, "")}`;

  return (
    <>
      <Titulo t="CRM · Funil de leads" sub="Arraste os cards entre as etapas. Leads do site entram em Novo lead.">
        <input placeholder="Buscar..." value={busca} onChange={(e) => setBusca(e.target.value)} className="inp w-56!" />
        <button className="btn" onClick={() => setEdit({ etapa: "novo", origem: "WhatsApp" })}>+ Novo lead</button>
      </Titulo>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {ETAPAS_LEAD.map((et) => {
          const col = vis.filter((l) => l.etapa === et.id);
          return (
            <div key={et.id} onDragOver={(e) => e.preventDefault()} onDrop={() => drag && mover(drag, et.id)}
              className={`rounded-xl p-3 ${et.id === "perdido" ? "bg-red-50" : "bg-slate-200/60"}`}>
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-marinho">{et.nome}</h3>
                <span className="rounded-full bg-white px-2 text-xs font-semibold text-slate-600">{col.length}</span>
              </div>
              <div className="min-h-16 space-y-2">
                {col.map((l) => (
                  <div key={l.id} draggable onDragStart={() => setDrag(l.id)} onClick={() => setEdit(l)}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:border-azul">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-marinho">{l.nome}</p>
                      {l.leva_e_traz && <span className="rounded bg-amarelo px-1.5 py-0.5 text-[10px] font-bold text-marinho">LEVA E TRAZ</span>}
                    </div>
                    <p className="text-xs text-slate-500">{[l.veiculo, l.cambio].filter(Boolean).join(" · ")}</p>
                    {l.interesse && <p className="mt-1 text-xs text-slate-700">{l.interesse}</p>}
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                      <span>{l.origem} · {data(l.created_at)}</span>
                      {l.valor_estimado && <b className="text-marinho">{brl(l.valor_estimado)}</b>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {edit && (
        <Modal titulo={edit.id ? edit.nome : "Novo lead"} onClose={() => setEdit(null)} largo>
          <form onSubmit={salvar} className="grid gap-4 sm:grid-cols-2">
            <div><label className="lbl">Nome</label><input name="nome" required defaultValue={edit.nome} className="inp" /></div>
            <div><label className="lbl">Telefone</label><input name="telefone" defaultValue={edit.telefone} className="inp" /></div>
            <div><label className="lbl">E-mail</label><input name="email" defaultValue={edit.email} className="inp" /></div>
            <div><label className="lbl">Veículo</label><input name="veiculo" defaultValue={edit.veiculo} className="inp" /></div>
            <div><label className="lbl">Câmbio</label><select name="cambio" defaultValue={edit.cambio ?? ""} className="inp"><option value="" />{CAMBIOS.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label className="lbl">Interesse</label><input name="interesse" defaultValue={edit.interesse} className="inp" /></div>
            <div><label className="lbl">Origem</label><select name="origem" defaultValue={edit.origem} className="inp">{ORIGENS.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label className="lbl">Etapa</label><select name="etapa" defaultValue={edit.etapa} className="inp">{ETAPAS_LEAD.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></div>
            <div><label className="lbl">Valor estimado (R$)</label><input name="valor_estimado" type="number" step="0.01" defaultValue={edit.valor_estimado} className="inp" /></div>
            <div><label className="lbl">Motivo da perda</label><input name="motivo_perda" defaultValue={edit.motivo_perda} className="inp" placeholder="Se perdido" /></div>
            <div className="sm:col-span-2"><label className="lbl">Mensagem / anotações</label><textarea name="mensagem" rows={3} defaultValue={edit.mensagem} className="inp" /></div>
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" name="leva_e_traz" defaultChecked={edit.leva_e_traz} /> Leva e traz</label>
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <button className="btn">Salvar</button>
              {edit.id && edit.telefone && <a href={wa(edit.telefone)} target="_blank" className="btn-ghost">WhatsApp</a>}
              {edit.id && <button type="button" className="btn-y" onClick={() => abrirOS(edit)}>Abrir ordem de serviço</button>}
              {edit.id && <button type="button" className="btn-ghost ml-auto text-red-600" onClick={async () => { if (confirm("Excluir este lead?")) { await supabase.from("leads").delete().eq("id", edit.id); setEdit(null); load(); } }}>Excluir</button>}
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
