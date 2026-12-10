"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ETAPAS_OS, PAGAMENTOS, brl, nomeEtapaOS } from "@/lib/etapas";
import { fd } from "@/components/ui";

export default function OSDetalhe() {
  const { id } = useParams<{ id: string }>();
  const [o, setO] = useState<any>(null);
  const [servs, setServs] = useState<any[]>([]);
  const [pecas, setPecas] = useState<any[]>([]);
  const load = () => supabase.from("ordens_servico").select("*, clientes(*), veiculos(*), os_itens(*), os_historico(*)").eq("id", id).single().then(({ data }) => setO(data));
  useEffect(() => {
    load();
    supabase.from("servicos").select("*").eq("ativo", true).order("categoria").then(({ data }) => setServs(data ?? []));
    supabase.from("pecas").select("*").eq("ativo", true).order("nome").then(({ data }) => setPecas(data ?? []));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!o) return <p className="text-slate-500">Carregando...</p>;

  const sub = o.os_itens.reduce((s: number, i: any) => s + i.quantidade * i.valor_unitario, 0);
  const link = typeof window !== "undefined" ? `${window.location.origin}/acompanhar/${o.token}` : "";
  const tel = (o.clientes?.telefone || "").replace(/\D/g, "").replace(/^55/, "");
  const msg = `Olá ${o.clientes?.nome?.split(" ")[0] ?? ""}! Aqui é da Mecatrônica Presidente. Acompanhe o seu ${o.veiculos?.modelo ?? "carro"} (OS ${o.numero}) por este link: ${link}`;

  async function campo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e);
    v.km_entrada = v.km_entrada ? Number(v.km_entrada) : null; v.desconto = Number(v.desconto ?? 0); v.leva_e_traz = v.leva_e_traz === "on";
    await supabase.from("ordens_servico").update(v).eq("id", id); load();
  }
  async function etapa(et: string) { await supabase.from("ordens_servico").update({ etapa: et }).eq("id", id); load(); }
  async function addServ(sid: string) {
    const s = servs.find((x) => x.id === sid); if (!s) return;
    await supabase.from("os_itens").insert({ os_id: id, tipo: "servico", servico_id: s.id, descricao: s.nome, quantidade: 1, valor_unitario: s.preco_base }); load();
  }
  async function addPeca(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e); const p = pecas.find((x) => x.id === v.peca); if (!p) return;
    const q = Number(v.qtd || 1);
    if (q > Number(p.estoque) && !confirm(`Só há ${Number(p.estoque)} ${p.unidade} em estoque. Lançar mesmo assim?`)) return;
    await supabase.from("os_itens").insert({ os_id: id, tipo: "peca", peca_id: p.id, descricao: p.nome, quantidade: q, valor_unitario: p.preco_venda });
    (e.target as HTMLFormElement).reset(); load();
    supabase.from("pecas").select("*").eq("ativo", true).order("nome").then(({ data }) => setPecas(data ?? []));
  }
  async function preco(i: any, campo: string, val: string) { await supabase.from("os_itens").update({ [campo]: Number(val) }).eq("id", i.id); load(); }
  async function del(i: any) { await supabase.from("os_itens").delete().eq("id", i.id); load(); }

  return (
    <div className="print:text-black">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/painel/os" className="text-sm text-slate-500 print:hidden">← Ordens de serviço</Link>
          <h1 className="font-display text-3xl font-extrabold text-marinho">OS #{o.numero} · {o.veiculos?.modelo ?? "Veículo"}</h1>
          <p className="text-slate-500"><Link href={`/painel/clientes/${o.cliente_id}`} className="hover:text-azul">{o.clientes?.nome}</Link> · {o.clientes?.telefone} · {o.veiculos?.placa}</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button className="btn-ghost" onClick={() => navigator.clipboard.writeText(link)}>Copiar link do cliente</button>
          {tel && <a className="btn-ghost" target="_blank" href={`https://wa.me/55${tel}?text=${encodeURIComponent(msg)}`}>Enviar no WhatsApp</a>}
          <button className="btn-ghost" onClick={() => window.print()}>Imprimir</button>
        </div>
      </div>

      <div className="card mb-6 print:hidden">
        <p className="lbl">Etapa atual: <span className="text-marinho">{nomeEtapaOS(o.etapa)}</span></p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ETAPAS_OS.filter((e) => o.leva_e_traz || !["coleta", "entrega"].includes(e.id)).map((e) => (
            <button key={e.id} onClick={() => etapa(e.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${o.etapa === e.id ? "bg-marinho text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{e.nome}</button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card">
            <h2 className="font-display text-lg font-bold text-marinho">Serviços e peças</h2>
            <table className="tbl mt-3">
              <thead><tr><th>Item</th><th className="w-20">Qtd</th><th className="w-32">Valor un.</th><th className="w-28 text-right">Total</th><th className="w-8 print:hidden" /></tr></thead>
              <tbody>
                {o.os_itens.sort((a: any, b: any) => a.created_at.localeCompare(b.created_at)).map((i: any) => (
                  <tr key={i.id}>
                    <td><span className={`mr-2 rounded px-1.5 py-0.5 text-[10px] font-bold ${i.tipo === "peca" ? "bg-blue-100 text-azul" : "bg-amber-100 text-amber-800"}`}>{i.tipo === "peca" ? "PEÇA" : "SERVIÇO"}</span>{i.descricao}</td>
                    <td>{i.tipo === "peca" ? Number(i.quantidade) : <input type="number" step="0.5" defaultValue={Number(i.quantidade)} onBlur={(e) => preco(i, "quantidade", e.target.value)} className="inp px-2 py-1" />}</td>
                    <td><input type="number" step="0.01" defaultValue={Number(i.valor_unitario)} onBlur={(e) => preco(i, "valor_unitario", e.target.value)} className="inp px-2 py-1" /></td>
                    <td className="text-right font-semibold">{brl(i.quantidade * i.valor_unitario)}</td>
                    <td className="print:hidden"><button onClick={() => del(i)} className="text-slate-400 hover:text-red-600">×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 print:hidden">
              <select className="inp" value="" onChange={(e) => addServ(e.target.value)}>
                <option value="">+ Adicionar serviço do catálogo</option>
                {servs.map((s) => <option key={s.id} value={s.id}>{s.categoria} · {s.nome}</option>)}
              </select>
              <form onSubmit={addPeca} className="flex gap-2">
                <select name="peca" required className="inp" defaultValue=""><option value="" disabled>+ Peça do estoque</option>{pecas.map((p) => <option key={p.id} value={p.id}>{p.nome} ({Number(p.estoque)} {p.unidade})</option>)}</select>
                <input name="qtd" type="number" step="0.5" defaultValue={1} className="inp w-20" />
                <button className="btn">OK</button>
              </form>
            </div>
            <div className="mt-6 space-y-1 text-right text-sm">
              <p>Subtotal <b className="ml-4">{brl(sub)}</b></p>
              <p>Desconto <b className="ml-4">- {brl(o.desconto)}</b></p>
              <p className="font-display text-2xl font-extrabold text-marinho">Total {brl(sub - Number(o.desconto))}</p>
            </div>
          </div>
        </div>

        <form onSubmit={campo} className="card space-y-3">
          <h2 className="font-display text-lg font-bold text-marinho">Dados da OS</h2>
          <div><label className="lbl">Relato do cliente</label><textarea name="relato" rows={3} defaultValue={o.relato ?? ""} className="inp" /></div>
          <div><label className="lbl">Diagnóstico técnico</label><textarea name="diagnostico" rows={4} defaultValue={o.diagnostico ?? ""} className="inp" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="lbl">KM entrada</label><input name="km_entrada" type="number" defaultValue={o.km_entrada ?? ""} className="inp" /></div>
            <div><label className="lbl">Previsão</label><input name="previsao" type="date" defaultValue={o.previsao ?? ""} className="inp" /></div>
            <div><label className="lbl">Desconto (R$)</label><input name="desconto" type="number" step="0.01" defaultValue={o.desconto} className="inp" /></div>
            <div><label className="lbl">Pagamento</label><select name="forma_pagamento" defaultValue={o.forma_pagamento ?? ""} className="inp"><option value="" />{PAGAMENTOS.map((x) => <option key={x}>{x}</option>)}</select></div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="leva_e_traz" defaultChecked={o.leva_e_traz} /> Leva e traz</label>
          <div><label className="lbl">Endereço de coleta / entrega</label><input name="endereco_coleta" defaultValue={o.endereco_coleta ?? o.clientes?.endereco ?? ""} className="inp" /></div>
          <button className="btn w-full print:hidden">Salvar</button>
          <div className="border-t border-slate-100 pt-3">
            <p className="lbl">Histórico</p>
            <ul className="space-y-1 text-xs text-slate-600">
              {o.os_historico.sort((a: any, b: any) => a.created_at.localeCompare(b.created_at)).map((h: any) => (
                <li key={h.id} className="flex justify-between"><span>{nomeEtapaOS(h.etapa)}</span><span className="text-slate-400">{new Date(h.created_at).toLocaleString("pt-BR")}</span></li>
              ))}
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
}
