create extension if not exists pgcrypto;

create table clientes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  tipo text not null default 'PF' check (tipo in ('PF','PJ')),
  documento text,
  telefone text,
  email text,
  endereco text,
  origem text,
  observacoes text,
  created_at timestamptz not null default now()
);

create table veiculos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes(id) on delete cascade,
  placa text,
  marca text,
  modelo text,
  ano text,
  cambio text,
  km integer,
  created_at timestamptz not null default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  telefone text,
  email text,
  veiculo text,
  cambio text,
  interesse text,
  mensagem text,
  leva_e_traz boolean not null default false,
  origem text not null default 'Site',
  etapa text not null default 'novo' check (etapa in ('novo','contato','diagnostico','orcamento','aprovado','servico','entregue','posvenda','perdido')),
  motivo_perda text,
  valor_estimado numeric(12,2),
  cliente_id uuid references clientes(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table servicos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  categoria text not null,
  descricao text,
  preco_base numeric(12,2) not null default 0,
  horas numeric(6,2),
  ativo boolean not null default true
);

create table pecas (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  nome text not null,
  categoria text,
  marca text,
  aplicacao text,
  unidade text not null default 'un',
  custo numeric(12,2) not null default 0,
  preco_venda numeric(12,2) not null default 0,
  estoque numeric(12,2) not null default 0,
  estoque_minimo numeric(12,2) not null default 0,
  localizacao text,
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);

create sequence os_numero_seq start 1001;
create table ordens_servico (
  id uuid primary key default gen_random_uuid(),
  numero integer not null default nextval('os_numero_seq') unique,
  cliente_id uuid not null references clientes(id),
  veiculo_id uuid references veiculos(id),
  lead_id uuid references leads(id) on delete set null,
  etapa text not null default 'recepcao' check (etapa in ('coleta','recepcao','diagnostico','orcamento','aprovacao','pecas','execucao','qualidade','pronto','entrega','entregue','garantia','cancelada')),
  km_entrada integer,
  relato text,
  diagnostico text,
  leva_e_traz boolean not null default false,
  endereco_coleta text,
  previsao date,
  desconto numeric(12,2) not null default 0,
  forma_pagamento text,
  token uuid not null default gen_random_uuid() unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  entregue_em timestamptz
);

create table os_itens (
  id uuid primary key default gen_random_uuid(),
  os_id uuid not null references ordens_servico(id) on delete cascade,
  tipo text not null check (tipo in ('servico','peca')),
  servico_id uuid references servicos(id),
  peca_id uuid references pecas(id),
  descricao text not null,
  quantidade numeric(12,2) not null default 1,
  valor_unitario numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table os_historico (
  id uuid primary key default gen_random_uuid(),
  os_id uuid not null references ordens_servico(id) on delete cascade,
  etapa text not null,
  nota text,
  created_at timestamptz not null default now()
);

create sequence venda_numero_seq start 1;
create table vendas (
  id uuid primary key default gen_random_uuid(),
  numero integer not null default nextval('venda_numero_seq') unique,
  cliente_id uuid references clientes(id),
  cliente_nome text,
  desconto numeric(12,2) not null default 0,
  forma_pagamento text,
  created_at timestamptz not null default now()
);

create table venda_itens (
  id uuid primary key default gen_random_uuid(),
  venda_id uuid not null references vendas(id) on delete cascade,
  peca_id uuid not null references pecas(id),
  descricao text not null,
  quantidade numeric(12,2) not null default 1,
  valor_unitario numeric(12,2) not null default 0
);

create table movimentacoes (
  id uuid primary key default gen_random_uuid(),
  peca_id uuid not null references pecas(id) on delete cascade,
  tipo text not null check (tipo in ('entrada','saida','ajuste')),
  quantidade numeric(12,2) not null,
  motivo text,
  os_id uuid references ordens_servico(id) on delete set null,
  venda_id uuid references vendas(id) on delete set null,
  created_at timestamptz not null default now()
);

-- estoque segue as movimentações
create function aplica_movimentacao() returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    update pecas set estoque = case new.tipo when 'entrada' then estoque + new.quantidade
      when 'saida' then estoque - new.quantidade else new.quantidade end where id = new.peca_id;
  elsif tg_op = 'DELETE' and old.tipo <> 'ajuste' then
    update pecas set estoque = case old.tipo when 'entrada' then estoque - old.quantidade
      else estoque + old.quantidade end where id = old.peca_id;
  end if;
  return null;
end $$;
create trigger trg_mov after insert or delete on movimentacoes for each row execute function aplica_movimentacao();

-- peça lançada na OS ou na venda dá baixa no estoque
create function baixa_item_os() returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' and new.tipo = 'peca' and new.peca_id is not null then
    insert into movimentacoes(peca_id,tipo,quantidade,motivo,os_id)
    values (new.peca_id,'saida',new.quantidade,'Usada na OS',new.os_id);
  elsif tg_op = 'DELETE' and old.tipo = 'peca' and old.peca_id is not null then
    insert into movimentacoes(peca_id,tipo,quantidade,motivo,os_id)
    values (old.peca_id,'entrada',old.quantidade,'Removida da OS',old.os_id);
  end if;
  return null;
end $$;
create trigger trg_os_itens after insert or delete on os_itens for each row execute function baixa_item_os();

create function baixa_item_venda() returns trigger language plpgsql as $$
begin
  insert into movimentacoes(peca_id,tipo,quantidade,motivo,venda_id)
  values (new.peca_id,'saida',new.quantidade,'Venda de balcão',new.venda_id);
  return null;
end $$;
create trigger trg_venda_itens after insert on venda_itens for each row execute function baixa_item_venda();

-- histórico de etapas da OS
create function registra_etapa_os() returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' or new.etapa is distinct from old.etapa then
    insert into os_historico(os_id, etapa) values (new.id, new.etapa);
    if tg_op = 'UPDATE' then new.updated_at := now(); end if;
    if new.etapa = 'entregue' and new.entregue_em is null then new.entregue_em := now(); end if;
  end if;
  return new;
end $$;
create trigger trg_os_etapa_ins after insert on ordens_servico for each row execute function registra_etapa_os();
create trigger trg_os_etapa_upd before update on ordens_servico for each row execute function registra_etapa_os();

create function toca_lead() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
create trigger trg_lead_upd before update on leads for each row execute function toca_lead();

-- RLS: equipe logada tem acesso total; visitante só envia lead pela função
do $$ declare t text; begin
  foreach t in array array['clientes','veiculos','leads','servicos','pecas','ordens_servico','os_itens','os_historico','vendas','venda_itens','movimentacoes'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy equipe_total on %I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;
create policy servicos_publicos on servicos for select to anon using (ativo);

create function enviar_lead(p_nome text, p_telefone text, p_email text, p_veiculo text, p_cambio text, p_interesse text, p_mensagem text, p_leva_e_traz boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if coalesce(trim(p_nome),'') = '' or coalesce(trim(p_telefone),'') = '' then raise exception 'Nome e telefone são obrigatórios'; end if;
  insert into leads(nome,telefone,email,veiculo,cambio,interesse,mensagem,leva_e_traz,origem)
  values (left(p_nome,120),left(p_telefone,40),left(p_email,160),left(p_veiculo,120),left(p_cambio,40),left(p_interesse,120),left(p_mensagem,2000),coalesce(p_leva_e_traz,false),'Site');
end $$;
revoke all on function enviar_lead from public;
grant execute on function enviar_lead to anon, authenticated;

-- acompanhamento público da OS pelo link com token
create function acompanhar_os(p_token uuid)
returns table(numero integer, etapa text, veiculo text, placa text, previsao date, leva_e_traz boolean, atualizado timestamptz, historico json)
language sql security definer set search_path = public stable as $$
  select o.numero, o.etapa, concat_ws(' ', v.marca, v.modelo, v.ano), v.placa, o.previsao, o.leva_e_traz, o.updated_at,
    (select json_agg(json_build_object('etapa',h.etapa,'em',h.created_at) order by h.created_at) from os_historico h where h.os_id = o.id)
  from ordens_servico o left join veiculos v on v.id = o.veiculo_id where o.token = p_token;
$$;
revoke all on function acompanhar_os from public;
grant execute on function acompanhar_os to anon, authenticated;

-- catálogo inicial de serviços (preços a definir pela oficina)
insert into servicos(nome,categoria,descricao,preco_base,horas) values
('MP Transmission Check','Pacotes','Diagnóstico completo do câmbio: scanner, leitura de adaptações, teste de rodagem e laudo.',0,1.5),
('MP Care','Pacotes','Manutenção preventiva do câmbio com troca de óleo e verificação geral.',0,2),
('MP Care PLUS','Pacotes','Preventiva completa com troca de óleo, filtro e reaprendizado/adaptação eletrônica.',0,3),
('MP Drivetrain Premium','Pacotes','Cuidado completo do trem de força: câmbio, embreagem, diferencial e coxins.',0,5),
('Troca de óleo do câmbio automático','Óleo e filtros','Troca parcial ou completa com óleo especificado pela montadora.',0,1.5),
('Troca de óleo do câmbio DSG','Óleo e filtros','Troca de óleo e filtro do DSG/DCT com reaprendizado.',0,1.5),
('Troca de óleo do câmbio CVT','Óleo e filtros','Troca de fluido CVT especificado.',0,1.5),
('Diagnóstico eletrônico de transmissão','Diagnóstico','Leitura de falhas, parâmetros e teste de rodagem.',0,1),
('Reparo de mecatrônica / TCU','Reparo','Reparo ou substituição da mecatrônica e módulo de controle.',0,4),
('Revisão / retífica de câmbio automático','Reparo','Desmontagem, troca de componentes desgastados e montagem.',0,16),
('Troca de embreagem DSG (dupla)','Reparo','Substituição do kit de embreagem dupla com adaptação.',0,6),
('Reparo de câmbio CVT','Reparo','Reparo de corrente/correia, polias e corpo de válvulas.',0,12),
('Leva e traz','Logística','Busca e entrega do veículo no endereço do cliente.',0,0);
