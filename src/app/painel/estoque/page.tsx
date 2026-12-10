"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { brl } from "@/lib/etapas";
import { Modal, Titulo, fd } from "@/components/ui";

export default function Estoque() {
  const [ps, setPs] = useState<any[]>([]);
  const [edit, setEdit] = useState<any | null>(null);
  const [mov, setMov] = useState<any | null>(null);
  const [hist, setHist] = useState<any[]>([]);
  const [busca, setBusca] = useState("");
  const [falta, setFalta] = useState(false);
  const load = () => supabase.from("pecas").select("*").eq("ativo", true).order("nome").then(({ data }) => setPs(data ?? []));
  useEffect(() => { load(); }, []);
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e);
    ["custo", "preco_venda", "estoque_minimo"].forEach((k) => (v[k] = Number(v[k] ?? 0)));
    const ini = Number(v.estoque_inicial ?? 0); delete v.estoque_inicial;
    if (edit.id) await supabase.from("pecas").update(v).eq("id", edit.id);
    else {
      const { data: p } = await supabase.from("pecas").insert(v).select().single();
      if (p && ini > 0) await supabase.from("movimentacoes").insert({ peca_id: p.id, tipo: "entrada", quantidade: ini, motivo: "Estoque inicial" });
    }
    setEdit(null); load();
  }
  async function abrirMov(p: any) {
    setMov(p);
    const { data } = await supabase.from("movimentacoes").select("*").eq("peca_id", p.id).order("created_at", { ascending: false }).limit(30);
    setHist(data ?? []);
  }
  async function movimentar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e);
    await supabase.from("movimentacoes").insert({ peca_id: mov.id, tipo: v.tipo, quantidade: Number(v.quantidade), motivo: v.motivo });
    setMov(null); load();
  }
  const vis = ps.filter((p) => (!falta || Number(p.estoque) <= Number(p.estoque_minimo)) && (!busca || `${p.nome} ${p.sku} ${p.aplicacao} ${p.categoria}`.toLowerCase().includes(busca.toLowerCase())));
  const valor = ps.reduce((s, p) => s + Number(p.estoque) * Number(p.custo), 0);
  return (
    <>
      <Titulo t="Estoque de peças" sub={`${ps.length} itens · valor em estoque (custo) ${brl(valor)}`}>
        <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={falta} onChange={(e) => setFalta(e.target.checked)} /> Só abaixo do mínimo</label>
        <input placeholder="Buscar peça, código ou aplicação" value={busca} onChange={(e) => setBusca(e.target.value)} className="inp w-64!" />
        <button className="btn" onClick={() => setEdit({ unidade: "un" })}>+ Nova peça</button>
      </Titulo>
      <div className="card overflow-x-auto p-0">
        <table className="tbl">
          <thead><tr><th>Código</th><th>Peça</th><th>Aplicação</th><th>Local</th><th className="text-right">Custo</th><th className="text-right">Venda</th><th className="text-right">Estoque</th><th /></tr></thead>
          <tbody>
            {vis.map((p) => {
              const baixo = Number(p.estoque) <= Number(p.estoque_minimo);
              return (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="font-mono text-xs text-slate-500">{p.sku}</td>
                  <td><button onClick={() => setEdit(p)} className="text-left font-semibold text-marinho hover:text-azul">{p.nome}</button><p className="text-xs text-slate-400">{[p.categoria, p.marca].filter(Boolean).join(" · ")}</p></td>
                  <td className="text-slate-600">{p.aplicacao}</td><td>{p.localizacao}</td>
                  <td className="text-right">{brl(p.custo)}</td><td className="text-right">{brl(p.preco_venda)}</td>
                  <td className="text-right"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${baixo ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>{Number(p.estoque)} {p.unidade}</span><p className="mt-1 text-[10px] text-slate-400">mín. {Number(p.estoque_minimo)}</p></td>
                  <td><button onClick={() => abrirMov(p)} className="btn-ghost py-1 text-xs">Movimentar</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {edit && (
        <Modal titulo={edit.id ? "Editar peça" : "Nova peça"} onClose={() => setEdit(null)} largo>
          <form onSubmit={salvar} className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2"><label className="lbl">Nome</label><input name="nome" required defaultValue={edit.nome} className="inp" /></div>
            <div><label className="lbl">Código / SKU</label><input name="sku" defaultValue={edit.sku} className="inp" /></div>
            <div><label className="lbl">Categoria</label><input name="categoria" defaultValue={edit.categoria} className="inp" placeholder="Óleos, Filtros, Embreagem..." /></div>
            <div><label className="lbl">Marca</label><input name="marca" defaultValue={edit.marca} className="inp" /></div>
            <div><label className="lbl">Unidade</label><select name="unidade" defaultValue={edit.unidade} className="inp"><option>un</option><option>L</option><option>kit</option><option>jogo</option></select></div>
            <div className="sm:col-span-2"><label className="lbl">Aplicação (câmbios / veículos)</label><input name="aplicacao" defaultValue={edit.aplicacao} className="inp" /></div>
            <div><label className="lbl">Localização</label><input name="localizacao" defaultValue={edit.localizacao} className="inp" placeholder="Prateleira" /></div>
            <div><label className="lbl">Custo (R$)</label><input name="custo" type="number" step="0.01" defaultValue={edit.custo} className="inp" /></div>
            <div><label className="lbl">Preço de venda (R$)</label><input name="preco_venda" type="number" step="0.01" defaultValue={edit.preco_venda} className="inp" /></div>
            <div><label className="lbl">Estoque mínimo</label><input name="estoque_minimo" type="number" step="0.5" defaultValue={edit.estoque_minimo} className="inp" /></div>
            {!edit.id && <div><label className="lbl">Estoque inicial</label><input name="estoque_inicial" type="number" step="0.5" className="inp" /></div>}
            <div className="flex gap-2 sm:col-span-3">
              <button className="btn">Salvar</button>
              {edit.id && <button type="button" className="btn-ghost ml-auto text-red-600" onClick={async () => { if (confirm("Desativar esta peça?")) { await supabase.from("pecas").update({ ativo: false }).eq("id", edit.id); setEdit(null); load(); } }}>Desativar</button>}
            </div>
          </form>
        </Modal>
      )}
      {mov && (
        <Modal titulo={`Movimentar · ${mov.nome}`} onClose={() => setMov(null)}>
          <p className="mb-4 text-sm text-slate-500">Estoque atual: <b className="text-marinho">{Number(mov.estoque)} {mov.unidade}</b></p>
          <form onSubmit={movimentar} className="grid gap-3 sm:grid-cols-2">
            <div><label className="lbl">Tipo</label><select name="tipo" className="inp"><option value="entrada">Entrada (compra)</option><option value="saida">Saída</option><option value="ajuste">Ajuste (contagem)</option></select></div>
            <div><label className="lbl">Quantidade</label><input name="quantidade" type="number" step="0.5" required className="inp" /></div>
            <div className="sm:col-span-2"><label className="lbl">Motivo / fornecedor / NF</label><input name="motivo" className="inp" /></div>
            <button className="btn sm:col-span-2">Registrar</button>
          </form>
          <p className="lbl mt-6">Últimas movimentações</p>
          <ul className="max-h-56 space-y-1 overflow-y-auto text-xs">
            {hist.map((h) => (
              <li key={h.id} className="flex justify-between border-b border-slate-100 py-1">
                <span><b className={h.tipo === "entrada" ? "text-emerald-600" : h.tipo === "saida" ? "text-red-600" : "text-slate-600"}>{h.tipo === "entrada" ? "+" : h.tipo === "saida" ? "−" : "="}{Number(h.quantidade)}</b> {h.motivo}</span>
                <span className="text-slate-400">{new Date(h.created_at).toLocaleDateString("pt-BR")}</span>
              </li>
            ))}
          </ul>
        </Modal>
      )}
    </>
  );
}
