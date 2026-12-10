import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader, Tracos } from "@/components/Site";
import Lista from "./Lista";

export const metadata: Metadata = {
  title: "Serviços de câmbio automático, DSG e CVT | Mecatrônica Presidente",
  description: "Diagnóstico, troca de óleo do câmbio, reparo de mecatrônica, embreagem DSG, retífica de automáticos e CVT, com leva e traz. Agende com especialistas.",
};

export default function Servicos() {
  return (
    <main className="overflow-x-hidden">
      <Reveal />
      <SiteHeader cta="#agendar" />
      <section className="grain relative bg-noite pb-20 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,51,217,.35),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="reveal flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-amarelo"><Tracos className="h-5 w-8" /> Serviços</div>
          <h1 className="reveal mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">Do diagnóstico à retífica, <span className="text-amarelo">só transmissão.</span></h1>
          <p className="reveal mt-8 max-w-2xl text-lg text-white/75">Escolha o serviço e agende. Um especialista confirma o horário pelo WhatsApp. Se preferir, buscamos o carro com o leva e traz.</p>
        </div>
      </section>
      <Lista />
      <SiteFooter />
    </main>
  );
}
