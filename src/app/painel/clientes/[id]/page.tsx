"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CAMBIOS, nomeEtapaOS, data } from "@/lib/etapas";
import { Titulo, fd } from "@/components/ui";

export default function Cliente() {
  const { id } = useParams<{ id: string }>();
  const r = useRouter();
  const [c, setC] = useState<any>(null);
  const load = () => supabase.from("clientes").select("*, veiculos(*), ordens_servico(id,numero,etapa,created_at,veiculo_id)").eq("id", id).single().then(({ data }) => setC(data));
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!c) return <p className="text-slate-500">Carregando...</p>;
  async function salvar(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); await supabase.from("clientes").update(fd(e)).eq("id", id); load(); alert("Salvo"); }
  async function addVeic(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v: any = fd(e); const f = e.currentTarget;
    await supabase.from("veiculos").insert({ ...v, km: v.km ? Number(v.km) : null, cliente_id: id }); f.reset(); load();
  }
  async function novaOS(veiculo_id: string) {
    const { data: os } = await supabase.from("ordens_servico").insert({ cliente_id: id, veiculo_id }).select().single();
    r.push(`/painel/os/${os!.id}`);
  }
  return (
    <>
      <Titulo t={c.nome} sub={[c.tipo === "PJ" ? "Empresa" : "Pessoa física", c.telefone].filter(Boolean).join(" · ")} />
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={salvar} className="card grid gap-3 sm:grid-cols-2">
          <h2 className="font-display text-lg font-bold text-marinho sm:col-span-2">Dados</h2>
          {[["nome", "Nome"], ["documento", "CPF / CNPJ"], ["telefone", "Telefone"], ["email", "E-mail"]].map(([k, l]) => (
            <div key={k}><label className="lbl">{l}</label><input name={k} defaultValue={c[k] ?? ""} className="inp" /></div>
          ))}
          <div className="sm:col-span-2"><label className="lbl">Endereço</label><input name="endereco" defaultValue={c.endereco ?? ""} className="inp" /></div>
          <div className="sm:col-span-2"><label className="lbl">Observações</label><textarea name="observacoes" defaultValue={c.observacoes ?? ""} className="inp" /></div>
          <div><button className="btn">Salvar</button></div>
        </form>
        <div className="card">
          <h2 className="font-display text-lg font-bold text-marinho">Veículos</h2>
          <div className="mt-3 space-y-2">
            {c.veiculos.map((v: any) => (
              <div key={v.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                <div><p className="font-semibold text-marinho">{[v.marca, v.modelo, v.ano].filter(Boolean).join(" ") || "Veículo"}</p><p className="text-xs text-slate-500">{[v.placa, v.cambio, v.km && `${v.km} km`].filter(Boolean).join(" · ")}</p></div>
                <button onClick={() => novaOS(v.id)} className="btn-y py-1.5 text-xs">Abrir OS</button>
              </div>
            ))}
          </div>
          <form onSubmit={addVeic} className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <input name="placa" placeholder="Placa" className="inp uppercase" />
            <input name="marca" placeholder="Marca" className="inp" />
            <input name="modelo" placeholder="Modelo" className="inp" required />
            <input name="ano" placeholder="Ano" className="inp" />
            <select name="cambio" className="inp"><option value="">Câmbio</option>{CAMBIOS.map((x) => <option key={x}>{x}</option>)}</select>
            <input name="km" placeholder="KM" type="number" className="inp" />
            <button className="btn-ghost col-span-2">+ Adicionar veículo</button>
          </form>
        </div>
        <div className="card lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-marinho">Histórico de ordens de serviço</h2>
          <table className="tbl mt-3"><thead><tr><th>OS</th><th>Data</th><th>Veículo</th><th>Etapa</th></tr></thead><tbody>
            {c.ordens_servico.sort((a: any, b: any) => b.numero - a.numero).map((o: any) => (
              <tr key={o.id}><td><Link href={`/painel/os/${o.id}`} className="font-semibold text-azul">#{o.numero}</Link></td><td>{data(o.created_at)}</td>
                <td>{c.veiculos.find((v: any) => v.id === o.veiculo_id)?.modelo}</td><td>{nomeEtapaOS(o.etapa)}</td></tr>
            ))}
          </tbody></table>
        </div>
      </div>
    </>
  );
}
