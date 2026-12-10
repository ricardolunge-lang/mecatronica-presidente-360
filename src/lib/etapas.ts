export const ETAPAS_LEAD = [
  { id: "novo", nome: "Novo lead" },
  { id: "contato", nome: "Contato feito" },
  { id: "diagnostico", nome: "Diagnóstico agendado" },
  { id: "orcamento", nome: "Orçamento enviado" },
  { id: "aprovado", nome: "Aprovado" },
  { id: "servico", nome: "Em serviço" },
  { id: "entregue", nome: "Entregue" },
  { id: "posvenda", nome: "Pós-venda" },
  { id: "perdido", nome: "Perdido" },
] as const;

export const ETAPAS_OS = [
  { id: "coleta", nome: "Coleta (leva e traz)", cliente: "Vamos buscar seu carro" },
  { id: "recepcao", nome: "Recepção / check-in", cliente: "Carro recebido na oficina" },
  { id: "diagnostico", nome: "Diagnóstico", cliente: "Em diagnóstico pelo especialista" },
  { id: "orcamento", nome: "Orçamento", cliente: "Preparando seu orçamento" },
  { id: "aprovacao", nome: "Aguardando aprovação", cliente: "Orçamento enviado, aguardando sua aprovação" },
  { id: "pecas", nome: "Aguardando peças", cliente: "Aguardando chegada de peças" },
  { id: "execucao", nome: "Em execução", cliente: "Serviço em execução" },
  { id: "qualidade", nome: "Teste e qualidade", cliente: "Teste de rodagem e controle de qualidade" },
  { id: "pronto", nome: "Pronto para retirada", cliente: "Pronto! Pode retirar" },
  { id: "entrega", nome: "Em entrega (leva e traz)", cliente: "A caminho de você" },
  { id: "entregue", nome: "Entregue", cliente: "Entregue" },
  { id: "garantia", nome: "Garantia", cliente: "Em atendimento de garantia" },
  { id: "cancelada", nome: "Cancelada", cliente: "Cancelada" },
] as const;

export const CAMBIOS = ["Automático convencional", "DSG / DCT", "CVT", "Automatizado", "Manual", "Não sei"];
export const ORIGENS = ["Site", "WhatsApp", "Google", "Instagram", "Indicação", "Passou na frente", "B2B / Frota", "Outro"];
export const PAGAMENTOS = ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro", "Boleto", "Faturado (B2B)"];

export const nomeEtapaOS = (id: string) => ETAPAS_OS.find((e) => e.id === id)?.nome ?? id;
export const nomeEtapaLead = (id: string) => ETAPAS_LEAD.find((e) => e.id === id)?.nome ?? id;
export const brl = (v: number | string | null | undefined) =>
  Number(v ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const data = (v: string | null | undefined) => (v ? new Date(v).toLocaleDateString("pt-BR") : "—");
