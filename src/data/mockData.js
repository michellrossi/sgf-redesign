export const subprefeituras = ["PENHA", "PINHEIROS", "SE", "VILA MARIANA", "SANTANA", "LAPA", "BUTANTA", "ITAQUERA", "MOOCA"];

export const initialAlerts = [
  {
    id: "a1",
    dataEnvio: "18/09/2024 05:00",
    aviso: "Solicitar talão de multa SCF",
    primeiraLeitura: "25/02/2026 11:31",
    situacao: "Não Lido",
    de: "Coord. Geral de Fiscalização",
    cargo: "Supervisor de Posturas",
    tipo: "Administrativo"
  },
  {
    id: "a2",
    dataEnvio: "30/10/2024 19:29",
    aviso: "Falta de destinatário para o tipo de aviso: SIGRC não respondido",
    primeiraLeitura: "27/02/2026 09:33",
    situacao: "Não Lido",
    de: "DTI - Tecnologia",
    cargo: "Sistema Automático",
    tipo: "Erro de Integração"
  },
  {
    id: "a3",
    dataEnvio: "26/11/2025 04:00",
    aviso: "Auto de Multa Rejeitado MENU ACOMPANHAMENTO > DOCUMENTO EMITIDO",
    primeiraLeitura: "-",
    situacao: "Não Lido",
    de: "Núcleo de Multas",
    cargo: "Setor Autuação",
    tipo: "Rejeição de Auto"
  }
];

export const mockDemandas = [
  {
    id: "DEM-2026-482910",
    logradouro: "Avenida Penha de França",
    numero: "412",
    subprefeitura: "PENHA",
    origem: "Canal SP156",
    postura: "Passeio Público / Calçadas",
    assunto: "Obstrução de calçada por entulho de obra residencial",
    situacao: "Pendente",
    dataAbertura: "10/06/2026",
    processo: "6025.2026/001024-5"
  },
  {
    id: "DEM-2026-482922",
    logradouro: "Rua Padre João",
    numero: "89",
    subprefeitura: "PENHA",
    origem: "Fiscalização Interna",
    postura: "Muro e Passeio",
    assunto: "Ausência de calçada regulamentar ou dano estrutural severo",
    situacao: "Em andamento",
    dataAbertura: "14/06/2026",
    processo: "6025.2026/001099-2"
  },
  {
    id: "DEM-2026-483015",
    logradouro: "Avenida Amador Bueno da Veiga",
    numero: "1530",
    subprefeitura: "PENHA",
    origem: "Ministério Público",
    postura: "Funcionamento Irregular",
    assunto: "Comércio funcionando sem Licença de Funcionamento (LMP)",
    situacao: "Vistoriada",
    dataAbertura: "15/06/2026",
    processo: "6025.2026/001150-1"
  },
  {
    id: "DEM-2026-483100",
    logradouro: "Rua Alvinópolis",
    numero: "230",
    subprefeitura: "PENHA",
    origem: "Canal SP156",
    postura: "Poluição Sonora (PSIU)",
    assunto: "Emissão de ruídos excessivos em bar de alta rotatividade",
    situacao: "Pendente",
    dataAbertura: "15/06/2026",
    processo: "6025.2026/001185-9"
  }
];

export const mockLegislacoes = [
  {
    id: "LEG-01",
    postura: "Muro, Passeio e Limpeza",
    situacao: "Ativa",
    assunto: "Calçada Inexistente/Danificada",
    subassunto: "Falta de Conservação",
    irregularidade: "Falta de pavimentação, conservação ou limpeza do passeio público de responsabilidade do proprietário lindeiro.",
    leiAplicada: "Lei nº 15.442/2011",
    multa: "R$ 412,00 por metro linear de testada correspondente."
  },
  {
    id: "LEG-02",
    postura: "Poluição Sonora",
    situacao: "Ativa",
    assunto: "PSIU",
    subassunto: "Estabelecimento Comercial",
    irregularidade: "Emissão de ruído acima do limite tolerado para o zoneamento, gerado por estabelecimentos comerciais ou templos.",
    leiAplicada: "Lei nº 16.402/2016 (Zoneamento) Art. 146",
    multa: "R$ 12.000,00 na primeira ocorrência, dobrando na reincidência."
  },
  {
    id: "LEG-03",
    postura: "Funcionamento de Atividade",
    situacao: "Ativa",
    assunto: "Licença de Funcionamento",
    subassunto: "Ausência de Auto de Licença",
    irregularidade: "Fazer funcionar estabelecimento sem a devida licença de funcionamento ou alvará expedido pela subprefeitura.",
    leiAplicada: "Lei nº 16.642/2017 (Código de Obras)",
    multa: "R$ 5.000,00 com prazo de 30 dias para regularização ou encerramento."
  }
];

export const mockDocumentos = [
  {
    id: "AUTO-2026-000451",
    sub: "PENHA",
    autoFiscalizacao: "AF-2026-0012",
    situacao: "Emitido",
    autoMulta: "AM-1025492-9",
    situacaoScf: "Processado",
    cnpjCpf: "43.190.284/0001-20",
    razaoSocial: "Panificadora Pão de Ouro Ltda",
    postura: "Muro, Passeio e Limpeza",
    assunto: "Descarte irregular de lixo",
    valor: "R$ 18.420,10"
  },
  {
    id: "AUTO-2026-000452",
    sub: "PENHA",
    autoFiscalizacao: "AF-2026-0015",
    situacao: "Sob Análise",
    autoMulta: "AM-1025493-7",
    situacaoScf: "Pendente",
    cnpjCpf: "12.345.678/0001-90",
    razaoSocial: "Bar & Grelha Penha Nova",
    postura: "Poluição Sonora",
    assunto: "Ruído Excessivo (PSIU)",
    valor: "R$ 12.000,00"
  }
];

export const mockFiscalizacoes = [
  {
    id: "FISC-2026-99281",
    subprefeitura: "PENHA",
    periodo: "15/06/2026",
    numero: "99281",
    situacao: "Agendado",
    tipo: "Vistoria PSIU",
    postura: "Poluição Sonora",
    assunto: "Medição de Decibéis Noturna",
    logradouro: "Rua Alvinópolis",
    num: "230",
    fiscal: "Michell Denny Rossi"
  },
  {
    id: "FISC-2026-99285",
    subprefeitura: "PENHA",
    periodo: "16/06/2026",
    numero: "99285",
    situacao: "Em Andamento",
    tipo: "Vistoria Geral",
    postura: "Muro, Passeio e Limpeza",
    assunto: "Calçada Danificada",
    logradouro: "Avenida Penha de França",
    num: "412",
    fiscal: "Michell Denny Rossi"
  }
];
