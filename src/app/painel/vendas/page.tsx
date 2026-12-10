"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { PAGAMENTOS, brl } from "@/lib/etapas";
import { Modal, Titulo } from "@/components/ui";

export default function Vendas() {
  const [vs, setVs] = useState<any[]>([]);
  const [ps, setPs] = useState<any[]>([]);
  const [cs, setCs] = useState<any[]>([]);
  const [nova, setNova] = useState(false);
  const [itens, setItens] = useState<any[]>([]);
  const [cli, setCli] = useState({ id: "", nome: "" });
  const [pag, setPag] = useState("Pix");
  const [desc, setDesc] = useState(0);
  const load = () => {
    supabase.from("vendas").select("*, venda_itens(*), clientes(nome)").order("numero", { ascending: false }).limit(100).then(({ data }) => setVs(data ?? []));
    supabase.from("pecas").select("*").eq("ativo", true).order("nome").then(({ data }) => setPs(data ?? []));
  };
  useEffect(() => { load(); supabase.from("clientes").select("id,nome").order("nome").then(({ data }) => setCs(data ?? [])); }, []);
  const tot = (l: any[]) => l.reduce((s, i) => s + i.quantidade * i.valor_unitario, 0);
  function add(pid: string) {
    const p = ps.find((x) => x.id === pid); if (!p) return;
    setItens((l) => [...l, { peca_id: p.id, descricao: p.nome, quantidade: 1, valor_unitario: Number(p.preco_venda), estoque: Number(p.estoque) }]);
  }
  async function finalizar() {
    if (!itens.length) return;
    const { data: v } = await supabase.from("vendas").insert({ cliente_id: cli.id || null, cliente_nome: cli.id ? null : cli.nome || null, forma_pagamento: pag, desconto: desc }).select().single();
    await supabase.from("venda_itens").insert(itens.map(({ estoque: _e, ...i }) => ({ ...i, venda_id: v!.id }))); // eslint-disable-line @typescript-eslint/no-unused-vars
    setNova(false); setItens([]); setDesc(0); setCli({ id: "", nome: "" }); load();
  }
  return (
    <>
      <Titulo t="Venda de peças" sub="Venda de balcão e para oficinas parceiras. A baixa no estoque é automática.">
        <button className="btn" onClick={() => setNova(true)}>+ Nova venda</button>
      </Titulo>
      <div className="card overflow-x-auto p-0">
        <table className="tbl">
          <thead><tr><th>Nº</th><th>Data</th><th>Cliente</th><th>Itens</th><th>Pagamento</th><th className="text-right">Total</th></tr></thead>
          <tbody>
            {vs.map((v) => (
              <tr key={v.id}>
                <td className="font-semibold text-azul">#{v.numero}</td><td>{new Date(v.created_at).toLocaleString("pt-BR")}</td>
                <td>{v.clientes?.nome ?? v.cliente_nome ?? "Consumidor"}</td>
                <td className="text-slate-600">{v.venda_itens.map((i: any) => `${Number(i.quantidade)}× ${i.descricao}`).join(", ")}</td>
                <td>{v.forma_pagamento}</td><td className="text-right font-semibold">{brl(tot(v.venda_itens) - Number(v.desconto))}</td>
              </tr>
            ))}
            {vs.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-slate-400">Nenhuma venda ainda.</td></tr>}
          </tbody>
        </table>
      </div>
      {nova && (
        <Modal titulo="Nova venda de peças" onClose={() => setNova(false)} largo>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="lbl">Cliente cadastrado</label><select className="inp" value={cli.id} onChange={(e) => setCli({ ...cli, id: e.target.value })}><option value="">— Consumidor / avulso —</option>{cs.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></div>
            {!cli.id && <div><label className="lbl">Nome (avulso)</label><input className="inp" value={cli.nome} onChange={(e) => setCli({ ...cli, nome: e.target.value })} /></div>}
          </div>
          <select className="inp mt-4" value="" onChange={(e) => add(e.target.value)}>
            <option value="">+ Adicionar peça</option>
            {ps.map((p) => <option key={p.id} value={p.id}>{p.nome} · {brl(p.preco_venda)} · {Number(p.estoque)} {p.unidade}</option>)}
          </select>
          <table className="tbl mt-3">
            <tbody>
              {itens.map((i, k) => (
                <tr key={k}>
                  <td>{i.descricao}{i.quantidade > i.estoque && <p className="text-xs text-red-600">Estoque: {i.estoque}</p>}</td>
                  <td className="w-20"><input type="number" step="0.5" className="inp px-2 py-1" value={i.quantidade} onChange={(e) => setItens((l) => l.map((x, j) => (j === k ? { ...x, quantidade: Number(e.target.value) } : x)))} /></td>
                  <td className="w-28"><input type="number" step="0.01" className="inp px-2 py-1" value={i.valor_unitario} onChange={(e) => setItens((l) => l.map((x, j) => (j === k ? { ...x, valor_unitario: Number(e.target.value) } : x)))} /></td>
                  <td className="w-24 text-right">{brl(i.quantidade * i.valor_unitario)}</td>
                  <td className="w-6"><button onClick={() => setItens((l) => l.filter((_, j) => j !== k))} className="text-slate-400">×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div><label className="lbl">Pagamento</label><select className="inp" value={pag} onChange={(e) => setPag(e.target.value)}>{PAGAMENTOS.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label className="lbl">Desconto (R$)</label><input type="number" step="0.01" className="inp" value={desc} onChange={(e) => setDesc(Number(e.target.value))} /></div>
            <div className="text-right"><p className="lbl">Total</p><p className="font-display text-2xl font-extrabold text-marinho">{brl(tot(itens) - desc)}</p></div>
          </div>
          <button onClick={finalizar} disabled={!itens.length} className="btn-y mt-4 w-full py-3">Finalizar venda</button>
        </Modal>
      )}
    </>
  );
}
