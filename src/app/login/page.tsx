"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const r = useRouter();
  const [erro, setErro] = useState("");
  const [load, setLoad] = useState(false);
  async function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoad(true); setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("senha")) });
    setLoad(false);
    if (error) setErro("E-mail ou senha incorretos."); else r.push("/painel");
  }
  return (
    <main className="grain relative flex min-h-screen items-center justify-center bg-noite p-6">
      <form onSubmit={entrar} className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <Image src="/hor-cor.svg" alt="Mecatrônica Presidente" width={240} height={50} className="mx-auto" />
        <h1 className="mt-8 font-display text-xl font-bold text-marinho">Área da equipe</h1>
        <div className="mt-6 space-y-4">
          <div><label className="lbl">E-mail</label><input name="email" type="email" required className="inp" /></div>
          <div><label className="lbl">Senha</label><input name="senha" type="password" required className="inp" /></div>
          {erro && <p className="text-sm text-red-600">{erro}</p>}
          <button disabled={load} className="btn w-full py-3">{load ? "Entrando..." : "Entrar"}</button>
        </div>
      </form>
    </main>
  );
}
