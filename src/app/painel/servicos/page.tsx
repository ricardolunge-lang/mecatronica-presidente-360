"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { brl } from "@/lib/etapas";
import { Modal, Titulo, fd } from "@/components/ui";

export default function Servicos() {
  const [ss, setSs] = useState<any[]>([]);
  const [edit, setEdit] = useState<any | null>(null);
  const load = () => supabase.from("servicos").select("*").order("categoria").order("nome").then(({ data }) => setSs(data ?? []));
  useEffect(() => { load(); }, []);
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e);
    v.preco_base = Number(v.preco_base ?? 0); v.horas = v.horas ? Number(v.horas) : null; v.ativo = v.ativo === "on";
    if (edit.id) await supabase.from("servicos").update(v).eq("id", edit.id); else await supabase.from("servicos").insert(v);
    setEdit(null); load();
  }
  const cats = [...new Set(ss.map((s) => s.categoria))];
  return (
    <>
      <Titulo t="Catálogo de serviços" sub="Serviços e pacotes usados nas ordens de serviço. Defina os preços base aqui.">
        <button className="btn" onClick={() => setEdit({ ativo: true })}>+ Novo serviço</button>
      </Titulo>
      <div className="space-y-6">
        {cats.map((c) => (
          <div key={c} className="card p-0">
            <h2 className="px-5 pt-4 font-display text-lg font-bold text-marinho">{c}</h2>
            <table className="tbl"><tbody>
              {ss.filter((s) => s.categoria === c).map((s) => (
                <tr key={s.id} onClick={() => setEdit(s)} className={`cursor-pointer hover:bg-slate-50 ${s.ativo ? "" : "opacity-40"}`}>
                  <td className="w-1/3 font-semibold text-marinho">{s.nome}</td><td className="text-slate-600">{s.descricao}</td>
                  <td className="w-24 text-slate-500">{s.horas ? `${Number(s.horas)} h` : ""}</td>
                  <td className="w-32 text-right font-semibold">{Number(s.preco_base) ? brl(s.preco_base) : <span className="text-amber-600">definir preço</span>}</td>
                </tr>
              ))}
            </tbody></table>
          </div>
        ))}
      </div>
      {edit && (
        <Modal titulo={edit.id ? "Editar serviço" : "Novo serviço"} onClose={() => setEdit(null)}>
          <form onSubmit={salvar} className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="lbl">Nome</label><input name="nome" required defaultValue={edit.nome} className="inp" /></div>
            <div><label className="lbl">Categoria</label><input name="categoria" required defaultValue={edit.categoria} className="inp" list="cats" /><datalist id="cats">{cats.map((c) => <option key={c} value={c} />)}</datalist></div>
            <div><label className="lbl">Tempo (horas)</label><input name="horas" type="number" step="0.5" defaultValue={edit.horas} className="inp" /></div>
            <div className="sm:col-span-2"><label className="lbl">Descrição</label><textarea name="descricao" defaultValue={edit.descricao} className="inp" /></div>
            <div><label className="lbl">Preço base (R$)</label><input name="preco_base" type="number" step="0.01" defaultValue={edit.preco_base} className="inp" /></div>
            <label className="flex items-end gap-2 pb-2 text-sm"><input type="checkbox" name="ativo" defaultChecked={edit.ativo} /> Ativo</label>
            <button className="btn sm:col-span-2">Salvar</button>
          </form>
        </Modal>
      )}
    </>
  );
}
