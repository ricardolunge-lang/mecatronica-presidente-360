"use client";
import { useState } from "react";
import LeadForm from "@/components/LeadForm";
import { Tracos } from "@/components/Site";

const GRUPOS: { t: string; s: { n: string; d: string; b: string[] }[] }[] = [
  { t: "Pacotes MP", s: [
    { n: "MP Transmission Check", d: "Check-up completo do câmbio com laudo técnico, ideal antes de comprar um usado ou ao notar qualquer sintoma.", b: ["Scanner dedicado", "Leitura de adaptações", "Teste de rodagem", "Laudo"] },
    { n: "MP Care", d: "Preventiva do câmbio com troca de óleo e inspeção geral, para manter a transmissão saudável.", b: ["Troca de óleo", "Inspeção de vazamentos", "Leitura de falhas"] },
    { n: "MP Care PLUS", d: "Preventiva completa com óleo, filtro e adaptação eletrônica. O pacote mais escolhido.", b: ["Óleo e filtro", "Reaprendizado eletrônico", "Teste de rodagem"] },
    { n: "MP Drivetrain Premium", d: "Cuidado completo do trem de força: câmbio, embreagem, diferencial e coxins.", b: ["Câmbio e embreagem", "Diferencial", "Coxins e homocinéticas"] },
  ] },
  { t: "Troca de óleo do câmbio", s: [
    { n: "Troca de óleo do câmbio automático", d: "Troca parcial ou completa com o óleo especificado pela montadora.", b: ["Óleo original/homologado", "Nível correto por temperatura"] },
    { n: "Troca de óleo do câmbio DSG", d: "Troca de óleo e filtro do DSG/DCT de embreagem banhada, com reaprendizado.", b: ["Filtro incluso", "Adaptação da embreagem"] },
    { n: "Troca de fluido CVT", d: "Fluido CVT específico, que preserva corrente e polias.", b: ["Fluido específico", "Leitura de desgaste"] },
  ] },
  { t: "Diagnóstico e reparo", s: [
    { n: "Diagnóstico eletrônico de transmissão", d: "Encontramos a causa do tranco, patinação, luz no painel ou modo de emergência.", b: ["Scanner", "Pressões e parâmetros", "Teste de rodagem"] },
    { n: "Reparo de mecatrônica / TCU", d: "Reparo ou substituição da mecatrônica e do módulo de controle do câmbio.", b: ["Teste em bancada", "Programação", "Garantia"] },
    { n: "Troca de embreagem DSG", d: "Substituição do kit de embreagem dupla com ajuste e adaptação.", b: ["Kit de qualidade", "Adaptação completa"] },
    { n: "Revisão / retífica de câmbio automático", d: "Desmontagem, troca dos componentes desgastados e montagem com teste.", b: ["Peças de qualidade", "Teste final", "Garantia"] },
    { n: "Reparo de câmbio CVT", d: "Corrente ou correia, polias e corpo de válvulas.", b: ["Diagnóstico preciso", "Garantia"] },
  ] },
  { t: "Conveniência", s: [
    { n: "Leva e traz", d: "Buscamos e devolvemos o carro no seu endereço, e você acompanha cada etapa pelo celular.", b: ["Coleta agendada", "Status em tempo real"] },
  ] },
];

export default function Lista() {
  const [sel, setSel] = useState<string>("Diagnóstico do câmbio");
  function agendar(n: string) {
    setSel(n);
    document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <>
      {GRUPOS.map((g, gi) => (
        <section key={g.t} className={gi % 2 ? "bg-slate-50 py-20" : "bg-white py-20"}>
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-display text-3xl font-extrabold text-marinho sm:text-4xl">{g.t}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {g.s.map((s) => (
                <div key={s.n} className="flex flex-col rounded-2xl bg-white p-8 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
                  <Tracos className="h-6 w-9" />
                  <h3 className="mt-6 font-display text-2xl font-bold text-marinho">{s.n}</h3>
                  <p className="mt-3 text-slate-600">{s.d}</p>
                  <ul className="mt-4 flex-1 space-y-1 text-sm text-slate-700">{s.b.map((b) => <li key={b}>✓ {b}</li>)}</ul>
                  <button onClick={() => agendar(s.n)} className="mt-8 rounded-lg bg-marinho py-3 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:bg-amarelo hover:text-marinho">Agendar este serviço</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section id="agendar" className="grain relative scroll-mt-20 bg-marinho py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="text-white">
            <Tracos className="h-8 w-12" />
            <h2 className="mt-6 font-display text-4xl font-extrabold sm:text-5xl">Agendar: <span className="text-amarelo">{sel}</span></h2>
            <p className="mt-6 text-lg text-white/70">Envie seus dados e um especialista confirma o melhor horário.</p>
          </div>
          <LeadForm interesse={sel} origem="Página de serviços" />
        </div>
      </section>
    </>
  );
}
