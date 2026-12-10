"use client";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ETAPAS_OS, data } from "@/lib/etapas";

type Info = { numero: number; etapa: string; veiculo: string; placa: string; previsao: string | null; leva_e_traz: boolean; atualizado: string; historico: { etapa: string; em: string }[] };

export default function Acompanhar() {
  const { token } = useParams<{ token: string }>();
  const [os, setOs] = useState<Info | null | undefined>(undefined);
  useEffect(() => {
    supabase.rpc("acompanhar_os", { p_token: token }).then(({ data }) => setOs((data as Info[] | null)?.[0] ?? null));
  }, [token]);
  const fluxo = ETAPAS_OS.filter((e) => !["garantia", "cancelada"].includes(e.id) && (os?.leva_e_traz || !["coleta", "entrega"].includes(e.id)));
  const idx = fluxo.findIndex((e) => e.id === os?.etapa);
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-marinho px-6 py-6"><Image src="/hor-neg.svg" alt="Mecatrônica Presidente" width={200} height={42} /></header>
      <div className="mx-auto max-w-lg p-6">
        {os === undefined && <p className="text-slate-500">Carregando...</p>}
        {os === null && <p className="text-slate-600">Ordem de serviço não encontrada.</p>}
        {os && (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-azul">Ordem de serviço nº {os.numero}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-marinho">{os.veiculo || "Seu veículo"}</h1>
            <p className="text-slate-500">{os.placa}{os.previsao && ` · Previsão: ${data(os.previsao)}`}</p>
            <div className="mt-6 rounded-2xl bg-marinho p-6 text-white">
              <p className="text-sm text-white/60">Situação agora</p>
              <p className="mt-1 font-display text-2xl font-bold text-amarelo">{ETAPAS_OS.find((e) => e.id === os.etapa)?.cliente}</p>
            </div>
            <ol className="mt-8 space-y-0">
              {fluxo.map((e, i) => {
                const h = os.historico?.filter((x) => x.etapa === e.id).pop();
                const st = i < idx ? "ok" : i === idx ? "agora" : "falta";
                return (
                  <li key={e.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className={`h-4 w-4 rounded-full ${st === "falta" ? "border-2 border-slate-300 bg-white" : st === "agora" ? "bg-amarelo ring-4 ring-amarelo/30" : "bg-marinho"}`} />
                      {i < fluxo.length - 1 && <span className={`w-0.5 flex-1 ${i < idx ? "bg-marinho" : "bg-slate-200"}`} />}
                    </div>
                    <div className="pb-6">
                      <p className={`font-semibold ${st === "falta" ? "text-slate-400" : "text-marinho"}`}>{e.cliente}</p>
                      {h && st !== "falta" && <p className="text-xs text-slate-500">{new Date(h.em).toLocaleString("pt-BR")}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>
    </main>
  );
}
