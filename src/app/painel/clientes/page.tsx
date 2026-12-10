"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ORIGENS } from "@/lib/etapas";
import { Modal, Titulo, fd } from "@/components/ui";

export default function Clientes() {
  const [cs, setCs] = useState<any[]>([]);
  const [novo, setNovo] = useState(false);
  const [busca, setBusca] = useState("");
  const load = () => supabase.from("clientes").select("*, veiculos(placa,modelo,marca)").order("nome").then(({ data }) => setCs(data ?? []));
  useEffect(() => { load(); }, []);
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v: any = fd(e);
    const veic = { placa: v.placa, marca: v.marca, modelo: v.modelo, ano: v.ano, cambio: v.cambio };
    ["placa", "marca", "modelo", "ano", "cambio"].forEach((k) => delete v[k]);
    const { data: c } = await supabase.from("clientes").insert(v).select().single();
    if (c && (veic.placa || veic.modelo)) await supabase.from("veiculos").insert({ ...veic, cliente_id: c.id });
    setNovo(false); load();
  }
  const vis = cs.filter((c) => !busca || JSON.stringify(c).toLowerCase().includes(busca.toLowerCase()));
  return (
    <>
      <Titulo t="Clientes e veículos" sub={`${cs.length} clientes`}>
        <input placeholder="Nome, telefone ou placa" value={busca} onChange={(e) => setBusca(e.target.value)} className="inp w-64!" />
        <button className="btn" onClick={() => setNovo(true)}>+ Novo cliente</button>
      </Titulo>
      <div className="card overflow-x-auto p-0">
        <table className="tbl">
          <thead><tr><th>Nome</th><th>Tipo</th><th>Telefone</th><th>Veículos</th><th>Origem</th></tr></thead>
          <tbody>
            {vis.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td><Link href={`/painel/clientes/${c.id}`} className="font-semibold text-marinho hover:text-azul">{c.nome}</Link></td>
                <td>{c.tipo}</td><td>{c.telefone}</td>
                <td className="text-slate-600">{c.veiculos.map((v: any) => [v.modelo, v.placa].filter(Boolean).join(" ")).join(", ")}</td>
                <td className="text-slate-500">{c.origem}</td>
              </tr>
            ))}
            {vis.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-slate-400">Nenhum cliente ainda. Eles entram aqui ao abrir uma OS a partir do CRM ou pelo botão Novo cliente.</td></tr>}
          </tbody>
        </table>
      </div>
      {novo && (
        <Modal titulo="Novo cliente" onClose={() => setNovo(false)} largo>
          <form onSubmit={salvar} className="grid gap-4 sm:grid-cols-2">
            <div><label className="lbl">Nome / Razão social</label><input name="nome" required className="inp" /></div>
            <div><label className="lbl">Tipo</label><select name="tipo" className="inp"><option value="PF">Pessoa física</option><option value="PJ">Empresa / frota / oficina</option></select></div>
            <div><label className="lbl">CPF / CNPJ</label><input name="documento" className="inp" /></div>
            <div><label className="lbl">Telefone</label><input name="telefone" className="inp" /></div>
            <div><label className="lbl">E-mail</label><input name="email" className="inp" /></div>
            <div><label className="lbl">Origem</label><select name="origem" className="inp">{ORIGENS.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div className="sm:col-span-2"><label className="lbl">Endereço (para leva e traz)</label><input name="endereco" className="inp" /></div>
            <p className="pt-2 text-sm font-bold text-marinho sm:col-span-2">Primeiro veículo (opcional)</p>
            <div><label className="lbl">Placa</label><input name="placa" className="inp uppercase" /></div>
            <div><label className="lbl">Marca</label><input name="marca" className="inp" /></div>
            <div><label className="lbl">Modelo</label><input name="modelo" className="inp" /></div>
            <div><label className="lbl">Ano</label><input name="ano" className="inp" /></div>
            <div className="sm:col-span-2"><button className="btn">Salvar</button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
