"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { CAMBIOS } from "@/lib/etapas";

const INTERESSES = ["Diagnóstico do câmbio", "Troca de óleo do câmbio", "Reparo / revisão do câmbio", "Pacote MP Care / Care PLUS", "Compra de peças", "Atendimento para frota (B2B)", "Outro"];

export default function LeadForm({ interesse, origem, pecas }: { interesse?: string; origem?: string; pecas?: boolean } = {}) {
  const [st, setSt] = useState<"idle" | "env" | "ok" | "erro">("idle");
  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSt("env");
    const { error } = await supabase.rpc("enviar_lead", {
      p_nome: f.get("nome"), p_telefone: f.get("telefone"), p_email: f.get("email") || null,
      p_veiculo: f.get("veiculo"), p_cambio: f.get("cambio"), p_interesse: f.get("interesse"),
      p_mensagem: f.get("mensagem"), p_leva_e_traz: f.get("leva") === "on",
      p_origem: (() => { const u = new URLSearchParams(window.location.search); const src = u.get("utm_source"); return [origem ?? "Site", src && `${src}${u.get("utm_campaign") ? "/" + u.get("utm_campaign") : ""}`].filter(Boolean).join(" · "); })(),
    });
    if (!error && typeof window !== "undefined") (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: "lead_enviado", origem });
    setSt(error ? "erro" : "ok");
  }
  if (st === "ok")
    return (
      <div className="rounded-2xl bg-white/5 p-10 text-center ring-1 ring-white/10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amarelo text-2xl font-black text-marinho">✓</div>
        <h3 className="font-display text-2xl font-bold text-white">Recebemos seu pedido.</h3>
        <p className="mt-2 text-white/70">Um especialista entra em contato pelo seu telefone ainda hoje, em horário comercial.</p>
      </div>
    );
  const c = "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-amarelo";
  return (
    <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
      <input name="nome" required placeholder="Seu nome" className={c} />
      <input name="telefone" required placeholder="WhatsApp com DDD" className={c} />
      <input name="email" type="email" placeholder="E-mail (opcional)" className={`${c} sm:col-span-2`} />
      <input name="veiculo" required placeholder="Carro, modelo e ano" className={c} />
      <select name="cambio" className={c} defaultValue="">
        <option value="" disabled className="text-marinho">Tipo de câmbio</option>
        {CAMBIOS.map((x) => <option key={x} className="text-marinho">{x}</option>)}
      </select>
      <select name="interesse" className={`${c} sm:col-span-2`} defaultValue={interesse ?? ""} key={interesse}>
        <option value="" disabled className="text-marinho">O que você precisa?</option>
        {[...(interesse && !INTERESSES.includes(interesse) ? [interesse] : []), ...INTERESSES].map((x) => <option key={x} className="text-marinho">{x}</option>)}
      </select>
      <textarea name="mensagem" rows={3} placeholder={pecas ? "Quais peças você procura? Código, modelo do câmbio, quantidade..." : "Conte o sintoma: tranco, patinando, luz no painel, barulho..."} className={`${c} sm:col-span-2`} />
      {!pecas && <label className="flex items-center gap-3 text-sm text-white/80 sm:col-span-2">
        <input type="checkbox" name="leva" className="h-5 w-5 accent-[#FEC530]" /> Quero o leva e traz (buscamos o carro para você)
      </label>}
      <button disabled={st === "env"} className="rounded-lg bg-amarelo px-6 py-4 font-display text-base font-extrabold uppercase tracking-wide text-marinho transition hover:brightness-95 sm:col-span-2">
        {st === "env" ? "Enviando..." : pecas ? "Pedir orçamento de peças" : "Quero falar com um especialista"}
      </button>
      {st === "erro" && <p className="text-sm text-red-300 sm:col-span-2">Não foi possível enviar. Tente de novo ou chame no WhatsApp.</p>}
    </form>
  );
}
