import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader, Tracos, WA } from "@/components/Site";


const CAMBIOS = [
  { t: "DSG / DCT", d: "Dupla embreagem seca e banhada. Mecatrônica, embreagem, adaptação e reaprendizado." },
  { t: "CVT", d: "Fluido correto, corrente, polias e corpo de válvulas. Diagnóstico antes de qualquer troca." },
  { t: "Automático convencional", d: "Conversor de torque, corpo de válvulas, solenoides e revisão completa." },
  { t: "Automatizado", d: "Atuadores, embreagem e calibração dos câmbios automatizados de uma embreagem." },
];
const SERVICOS = [
  { n: "01", t: "Diagnóstico especializado", d: "Scanner dedicado, leitura de adaptações, pressões e teste de rodagem. Você recebe o laudo antes de decidir." },
  { n: "02", t: "Troca de óleo do câmbio", d: "Óleo especificado pela montadora, filtro e reaprendizado eletrônico. A manutenção que mais evita reparo caro." },
  { n: "03", t: "Reparo e revisão", d: "Mecatrônica, TCU, embreagem dupla, conversor e retífica completa, com garantia." },
  { n: "04", t: "Peças de transmissão", d: "Óleos, filtros, kits de embreagem, juntas e componentes. Venda no balcão e para outras oficinas." },
];
const PACOTES = [
  { t: "MP Transmission Check", d: "Check-up completo do câmbio com laudo técnico.", tag: "Diagnóstico" },
  { t: "MP Care", d: "Preventiva com troca de óleo e inspeção geral.", tag: "Preventiva" },
  { t: "MP Care PLUS", d: "Óleo, filtro e adaptação eletrônica completa.", tag: "Mais escolhido" },
  { t: "MP Drivetrain Premium", d: "Câmbio, embreagem, diferencial e coxins.", tag: "Completo" },
];
const PASSOS = [
  ["Você chama", "Pelo site ou WhatsApp. Se preferir, buscamos o carro."],
  ["Diagnóstico", "O especialista identifica a causa, não só o sintoma."],
  ["Orçamento claro", "Você aprova peça por peça, sem surpresa."],
  ["Acompanhamento", "Um link mostra cada etapa do seu carro na oficina."],
  ["Entrega com teste", "Teste de rodagem, garantia e entrega na sua porta."],
];


export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Reveal />
      <SiteHeader />

      {/* HERO */}
      <section className="grain relative flex flex-col overflow-hidden bg-noite pb-14 pt-20 lg:min-h-[100svh] lg:flex-row lg:items-end lg:pb-16 lg:pt-32">
        <div className="relative h-[62svh] w-full overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
          <video autoPlay muted loop playsInline preload="auto" poster="/video/hero-poster.jpg" className="hero-zoom absolute inset-0 h-full w-full object-cover"><source src="/video/hero.mp4" type="video/mp4" /></video>
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-noite via-noite/70 to-transparent lg:hidden" />
        </div>
        <div className="absolute inset-0 hidden bg-gradient-to-t from-noite via-transparent to-noite/10 lg:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-noite/85 via-noite/35 to-transparent lg:block" />
        <div className="relative mx-auto -mt-[114px] w-full max-w-7xl px-6 lg:mt-0">
          <div className="reveal flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-amarelo">
            <Tracos className="h-5 w-8" /> Centro Especialista em Transmissão
          </div>
          <h1 className="reveal mt-6 max-w-4xl font-display text-5xl [text-shadow:0_2px_30px_rgba(3,15,38,.7)] font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Seu câmbio nas mãos de quem <br className="hidden lg:block" /><span className="text-amarelo">só faz isso.</span>
          </h1>
          <p className="reveal mt-8 max-w-xl text-lg text-white/90 [text-shadow:0_1px_12px_rgba(3,15,38,.9)]">
            DSG, CVT, automático e automatizado. Diagnóstico preciso, troca de óleo, reparo e peças, com leva e traz e acompanhamento do seu carro em tempo real.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <a href="#orcamento" className="rounded-lg bg-amarelo px-8 py-4 font-display font-extrabold uppercase tracking-wide text-marinho transition hover:brightness-95">Falar com especialista</a>
            <a href={WA} target="_blank" className="rounded-lg border border-white/25 px-8 py-4 font-display font-bold uppercase tracking-wide text-white transition hover:border-amarelo hover:text-amarelo">WhatsApp</a>
          </div>
          <div className="reveal mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/15 pt-8 text-white">
            {[["4", "tipos de câmbio"], ["100%", "foco em transmissão"], ["Leva", "e traz do seu carro"]].map(([a, b]) => (
              <div key={b}><div className="font-display text-3xl font-extrabold text-amarelo sm:text-4xl">{a}</div><div className="mt-1 text-sm text-white/60">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ATALHOS */}
      <section className="bg-noite pb-16 pt-4 lg:pt-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2">
          {[["/servicos", "/img/m-macacao.jpg", "Serviços", "Diagnóstico, troca de óleo do câmbio, reparo e pacotes MP.", "Ver serviços e agendar"], ["/pecas", "/img/m-homem.jpg", "Peças", "Óleos, filtros, embreagens DSG e mecatrônica com orientação técnica.", "Ver peças e pedir orçamento"]].map(([h, img, t, d, c]) => (
            <a key={h} href={h} className="group relative flex min-h-72 items-end overflow-hidden rounded-2xl ring-1 ring-white/10">
              <Image src={img} alt="" fill className="object-cover object-[center_30%] transition duration-700 group-hover:scale-105" sizes="(min-width:768px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/70 to-noite/10" />
              <div className="relative p-8 text-white">
                <Tracos className="h-5 w-8" />
                <h2 className="mt-4 font-display text-4xl font-extrabold">{t}</h2>
                <p className="mt-2 max-w-sm text-white/75">{d}</p>
                <span className="mt-6 inline-block rounded-lg bg-amarelo px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-marinho">{c} →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section id="especialidades" className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-azul">Especialidades</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-marinho sm:text-5xl">Oficina generalista troca peça. Especialista resolve a causa.</h2>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {CAMBIOS.map((c, i) => (
              <div key={c.t} className="reveal group bg-white p-8 transition hover:bg-marinho" style={{ transitionDelay: `${i * 80}ms` }}>
                <Tracos className="h-6 w-9" />
                <h3 className="mt-8 font-display text-2xl font-bold text-marinho group-hover:text-white">{c.t}</h3>
                <p className="mt-3 text-slate-600 group-hover:text-white/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="relative bg-marinho py-28 text-white">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-2xl lg:sticky lg:top-28 lg:self-start">
            <Image src="/img/m-macacao.jpg" alt="Especialista Mecatrônica Presidente na oficina" fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-marinho to-transparent p-8">
              <p className="font-display text-2xl font-bold">Equipe dedicada só a transmissões.</p>
            </div>
          </div>
          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-amarelo">Serviços</p>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Tudo que envolve o seu câmbio, em um só lugar.</h2>
            <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {SERVICOS.map((s) => (
                <div key={s.n} className="reveal grid grid-cols-[3rem_1fr] gap-4 py-8">
                  <span className="font-display text-sm font-bold text-amarelo">{s.n}</span>
                  <div><h3 className="font-display text-2xl font-bold">{s.t}</h3><p className="mt-2 text-white/70">{s.d}</p></div>
                </div>
              ))}
            </div>
            <a href="/servicos" className="reveal mt-10 inline-block rounded-lg bg-amarelo px-8 py-4 font-display font-extrabold uppercase tracking-wide text-marinho">Ver todos os serviços</a>
          </div>
        </div>
      </section>

      {/* PEÇAS */}
      <section id="pecas" className="relative overflow-hidden bg-noite py-28 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-amarelo">Peças de transmissão</p>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">A peça certa para o seu câmbio, indicada por especialista.</h2>
            <p className="reveal mt-6 text-lg text-white/70">Óleos especificados, filtros, kits de embreagem DSG, mecatrônicas, juntas e componentes. Venda no balcão, para oficinas parceiras e frotas, com orientação técnica de quem trabalha só com transmissão.</p>
            <a href="/pecas" className="reveal mt-10 inline-block rounded-lg bg-amarelo px-8 py-4 font-display font-extrabold uppercase tracking-wide text-marinho">Ver peças e pedir orçamento</a>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            {[["Óleos e fluidos", "ATF, DSG/DCT e CVT na especificação da montadora"], ["Filtros e juntas", "Kits de manutenção completos por modelo"], ["Embreagens DSG", "Kits de embreagem dupla seca e banhada"], ["Mecatrônica e eletrônica", "Unidades, solenoides e sensores"]].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Tracos className="h-5 w-8" />
                <h3 className="mt-6 font-display text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACOTES */}
      <section id="pacotes" className="bg-slate-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-azul">Pacotes MP</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-marinho sm:text-5xl">Cuidado programado para o câmbio durar.</h2>
            </div>
            <a href="#orcamento" className="font-display font-bold uppercase tracking-wide text-marinho underline decoration-amarelo decoration-4 underline-offset-8">Consultar valores</a>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PACOTES.map((p, i) => (
              <div key={p.t} className={`reveal flex flex-col rounded-2xl p-8 ${i === 2 ? "bg-marinho text-white shadow-2xl shadow-marinho/30 lg:-translate-y-4" : "bg-white text-marinho ring-1 ring-slate-200"}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${i === 2 ? "bg-amarelo text-marinho" : "bg-slate-100 text-slate-600"}`}>{p.tag}</span>
                <h3 className="mt-8 font-display text-2xl font-extrabold">{p.t}</h3>
                <p className={`mt-3 flex-1 ${i === 2 ? "text-white/70" : "text-slate-600"}`}>{p.d}</p>
                <a href="#orcamento" className={`mt-8 rounded-lg py-3 text-center font-display text-sm font-bold uppercase tracking-wide ${i === 2 ? "bg-amarelo text-marinho" : "bg-marinho text-white"}`}>Quero este</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEVA E TRAZ */}
      <section id="leva-e-traz" className="relative overflow-hidden bg-white py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-azul">Leva e traz</p>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-marinho sm:text-5xl">Não pare o seu dia por causa do câmbio.</h2>
            <p className="reveal mt-6 text-lg text-slate-600">Buscamos o carro na sua casa ou empresa, fazemos o diagnóstico e devolvemos pronto. Você acompanha cada etapa pelo celular, com um link exclusivo da sua ordem de serviço.</p>
            <ul className="reveal mt-8 space-y-3 text-marinho">
              {["Coleta agendada no seu horário", "Status do carro em tempo real", "Entrega com teste de rodagem"].map((x) => (
                <li key={x} className="flex items-center gap-3 font-medium"><Tracos className="h-4 w-6" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="reveal relative aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl">
            <Image src="/img/m-van.jpg" alt="Van do leva e traz Mecatrônica Presidente" fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-noite py-28 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="reveal max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Como funciona o atendimento</h2>
          <ol className="mt-16 grid gap-8 md:grid-cols-5">
            {PASSOS.map(([t, d], i) => (
              <li key={t} className="reveal border-t-2 border-amarelo pt-6" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="font-display text-5xl font-extrabold text-white/15">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-white/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* B2B */}
      <section id="empresas" className="bg-white py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div className="reveal relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image src="/img/m-dupla.jpg" alt="Equipe Mecatrônica Presidente" fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-azul">Para empresas e oficinas</p>
            <h2 className="reveal mt-4 font-display text-4xl font-extrabold tracking-tight text-marinho sm:text-5xl">O especialista por trás de frotas e oficinas parceiras.</h2>
            <p className="reveal mt-6 text-lg text-slate-600">Atendemos frotas, locadoras, concessionárias e oficinas que precisam de um parceiro em transmissão. Faturamento, prioridade na fila e venda de peças com condição especial.</p>
            <a href="#orcamento" className="reveal mt-8 inline-block rounded-lg bg-marinho px-8 py-4 font-display font-bold uppercase tracking-wide text-white">Quero ser parceiro</a>
          </div>
        </div>
      </section>

      {/* ORÇAMENTO */}
      <section id="orcamento" className="grain relative bg-marinho py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="text-white">
            <Tracos className="reveal h-8 w-12" />
            <h2 className="reveal mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Conte o que o seu câmbio está fazendo.</h2>
            <p className="reveal mt-6 text-lg text-white/70">Um especialista analisa e responde com o próximo passo. Sem compromisso.</p>
            <a href={WA} target="_blank" className="reveal mt-10 inline-flex items-center gap-3 font-display text-lg font-bold text-amarelo">Prefere WhatsApp? Chame agora →</a>
          </div>
          <div className="reveal"><LeadForm /></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
