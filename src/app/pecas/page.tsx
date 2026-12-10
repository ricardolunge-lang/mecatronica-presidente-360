import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader, Tracos } from "@/components/Site";
import CatalogoPecas from "./Catalogo";

export const metadata: Metadata = {
  title: "Peças para câmbio automático, DSG e CVT | Mecatrônica Presidente",
  description: "Óleos especificados, filtros, kits de embreagem DSG, mecatrônica e componentes de transmissão. Orçamento rápido com especialista. Venda para clientes, oficinas e frotas.",
};

const CATS = [
  ["Óleos e fluidos", "ATF, DSG/DCT e CVT na especificação exata da montadora."],
  ["Filtros e juntas", "Kits de manutenção completos, por modelo de câmbio."],
  ["Embreagens DSG", "Kits de embreagem dupla seca (DQ200) e banhada (DQ250/DQ381)."],
  ["Mecatrônica", "Unidades de controle, solenoides, sensores e chicotes."],
  ["Componentes internos", "Corpo de válvulas, conversores, rolamentos e retentores."],
  ["Para oficinas", "Condição especial e orientação técnica para parceiros."],
];
const PORQUE = [
  ["Peça certa na primeira vez", "Confirmamos a aplicação pelo câmbio e pelo chassi antes de vender."],
  ["Orientação de especialista", "Quem atende trabalha só com transmissão, todos os dias."],
  ["Instalação opcional", "Compre a peça ou deixe a instalação com a nossa oficina."],
];

export default function Pecas() {
  return (
    <main className="overflow-x-hidden">
      <Reveal />
      <SiteHeader cta="#orcamento" minimal />
      <section className="grain relative bg-noite pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,51,217,.35),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="reveal flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-amarelo"><Tracos className="h-5 w-8" /> Peças de transmissão</div>
            <h1 className="reveal mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">Peças para câmbio <span className="text-amarelo">com quem entende de câmbio.</span></h1>
            <p className="reveal mt-8 max-w-xl text-lg text-white/75">Automático, DSG, CVT e automatizado. Diga o carro e o que precisa: um especialista confirma a aplicação e responde com preço e prazo.</p>
            <ul className="reveal mt-8 space-y-3">
              {PORQUE.map(([t, d]) => <li key={t} className="flex gap-3"><Tracos className="mt-1 h-4 w-6 shrink-0" /><span><b>{t}.</b> <span className="text-white/65">{d}</span></span></li>)}
            </ul>
          </div>
          <div id="orcamento" className="reveal scroll-mt-28 rounded-2xl bg-marinho/80 p-6 ring-1 ring-white/10 backdrop-blur sm:p-8">
            <h2 className="mb-6 font-display text-2xl font-extrabold">Peça seu orçamento</h2>
            <LeadForm interesse="Compra de peças" origem="Página de peças" pecas />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-azul">Linhas de peças</p>
          <h2 className="reveal mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-marinho sm:text-5xl">Tudo para manutenção e reparo de transmissões.</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {CATS.map(([t, d]) => (
              <div key={t} className="reveal group bg-white p-8 transition hover:bg-marinho">
                <Tracos className="h-6 w-9" />
                <h3 className="mt-6 font-display text-2xl font-bold text-marinho group-hover:text-white">{t}</h3>
                <p className="mt-2 text-slate-600 group-hover:text-white/70">{d}</p>
                <a href="#orcamento" className="mt-6 inline-block text-sm font-bold uppercase tracking-wide text-azul group-hover:text-amarelo">Pedir orçamento →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CatalogoPecas />

      <section className="bg-amarelo py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6">
          <h2 className="font-display text-3xl font-extrabold text-marinho">Não sabe qual peça é a certa? A gente descobre.</h2>
          <a href="#orcamento" className="rounded-lg bg-marinho px-8 py-4 font-display font-bold uppercase tracking-wide text-white">Falar com especialista</a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
