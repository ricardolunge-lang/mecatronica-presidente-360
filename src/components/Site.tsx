import Image from "next/image";
import Link from "next/link";

export const WA = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent("Olá! Quero falar com um especialista em câmbio.")}`;

export function Tracos({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden>
      <path d="M8 38 L22 2 H34 L20 38 Z" fill="#FEC530" />
      <path d="M28 38 L42 2 H54 L40 38 Z" fill="#FEC530" />
    </svg>
  );
}

export function SiteHeader({ cta = "#orcamento", minimal = false }: { cta?: string; minimal?: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-noite/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/"><Image src="/hor-neg.svg" alt="Mecatrônica Presidente" width={220} height={46} priority /></Link>
        {!minimal && (
          <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 lg:flex">
            <Link href="/#especialidades" className="hover:text-amarelo">Especialidades</Link>
            <Link href="/servicos" className="hover:text-amarelo">Serviços</Link>
            <Link href="/#pacotes" className="hover:text-amarelo">Pacotes</Link>
            <Link href="/pecas" className="hover:text-amarelo">Peças</Link>
            <Link href="/#leva-e-traz" className="hover:text-amarelo">Leva e traz</Link>
            <Link href="/#empresas" className="hover:text-amarelo">Empresas</Link>
          </nav>
        )}
        <a href={cta} className="hidden rounded-lg bg-amarelo px-5 py-2.5 font-display text-sm sm:inline-block font-extrabold uppercase tracking-wide text-marinho">{minimal ? "Pedir orçamento" : "Agendar diagnóstico"}</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="bg-noite py-14 text-white/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6">
          <Image src="/hor-neg.svg" alt="Mecatrônica Presidente" width={200} height={42} />
          <p className="text-sm">© 2026 Mecatrônica Presidente. Centro Especialista em Transmissão.</p>
          <Link href="/login" className="text-sm hover:text-amarelo">Área da equipe</Link>
        </div>
      </footer>
      <a href={WA} target="_blank" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.8a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 1 0 12 .2z"/></svg>
      </a>
    </>
  );
}
