"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const MENU = [
  ["/painel", "Visão geral"],
  ["/painel/crm", "CRM · Funil de leads"],
  ["/painel/clientes", "Clientes e veículos"],
  ["/painel/os", "Ordens de serviço"],
  ["/painel/estoque", "Estoque de peças"],
  ["/painel/vendas", "Venda de peças"],
  ["/painel/servicos", "Catálogo de serviços"],
];

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  const r = useRouter();
  const path = usePathname();
  const [ok, setOk] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => (data.session ? setOk(true) : r.replace("/login")));
  }, [r]);
  if (!ok) return <div className="flex min-h-screen items-center justify-center text-slate-500">Carregando...</div>;
  return (
    <div className="min-h-screen bg-slate-100 lg:flex">
      <aside className={`${menu ? "block" : "hidden"} bg-marinho text-white lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0`}>
        <div className="p-6"><Image src="/hor-neg.svg" alt="Mecatrônica Presidente" width={190} height={40} /></div>
        <nav className="space-y-1 px-3">
          {MENU.map(([h, t]) => {
            const at = h === "/painel" ? path === h : path.startsWith(h);
            return (
              <Link key={h} href={h} onClick={() => setMenu(false)} className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${at ? "bg-white/10 text-amarelo" : "text-white/75 hover:bg-white/5"}`}>{t}</Link>
            );
          })}
        </nav>
        <div className="p-6">
          <button onClick={() => supabase.auth.signOut().then(() => r.replace("/login"))} className="text-sm text-white/50 hover:text-white">Sair</button>
        </div>
      </aside>
      <div className="flex-1">
        <div className="flex items-center justify-between bg-marinho p-4 lg:hidden">
          <Image src="/hor-neg.svg" alt="" width={150} height={32} />
          <button onClick={() => setMenu(!menu)} className="text-white">☰</button>
        </div>
        <main className="mx-auto max-w-[1800px] p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
