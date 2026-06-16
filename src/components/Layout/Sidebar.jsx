import React from 'react';
import Icons from '../Icons';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  expandedSections, 
  toggleSection, 
  alerts, 
  showToastMessage,
  setSelectedDemanda 
}) {
  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 p-4 shrink-0 space-y-3">
      <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mb-2 px-3 block">Módulos SGF SP</span>
      
      {/* 1. ACOMPANHAMENTO ACCORDION */}
      <div className="space-y-1">
        <button 
          onClick={() => toggleSection("acompanhamento")}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <Icons.Home className="text-red-400" />
            <span>Acompanhamento</span>
          </div>
          <Icons.ChevronDown className={`transition-transform duration-200 ${expandedSections.acompanhamento ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.acompanhamento && (
          <div className="pl-6 space-y-1 border-l border-slate-800 ml-5 py-1">
            <button 
              onClick={() => { setActiveTab("home"); if(setSelectedDemanda) setSelectedDemanda(null); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors flex items-center justify-between ${activeTab === "home" ? "bg-red-500/10 text-red-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              <span>Página Inicial</span>
              {alerts.some(a => a.situacao === "Não Lido") && <span className="h-1.5 w-1.5 bg-red-500 rounded-full"></span>}
            </button>
            <button 
              onClick={() => { setActiveTab("documentos"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "documentos" ? "bg-red-500/10 text-red-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Documento Emitido
            </button>
            <button 
              onClick={() => { setActiveTab("dispositivo-movel"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "dispositivo-movel" ? "bg-red-500/10 text-red-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Uso do Dispositivo Móvel
            </button>
            <button 
              onClick={() => { setActiveTab("escala-plantao"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "escala-plantao" ? "bg-red-500/10 text-red-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Escala de Plantão
            </button>
            <button 
              onClick={() => { setActiveTab("painel-fiscalizacao"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "painel-fiscalizacao" ? "bg-red-500/10 text-red-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Painel da Fiscalização
            </button>
            <button 
              onClick={() => { showToastMessage("Produtividade Diária: Carregando relatório individual...", "success"); setActiveTab("painel-fiscalizacao"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Produtividade Diária
            </button>
            <button 
              onClick={() => { showToastMessage("Relatório de Produtividade: Exportação agendada no SCF.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Relatório Produtividade
            </button>
          </div>
        )}
      </div>

      {/* 2. SOLICITAÇÕES ACCORDION */}
      <div className="space-y-1">
        <button 
          onClick={() => toggleSection("solicitacoes")}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-sky-400 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <Icons.Solicitacoes className="text-sky-400" />
            <span>Solicitações</span>
          </div>
          <Icons.ChevronDown className={`transition-transform duration-200 ${expandedSections.solicitacoes ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.solicitacoes && (
          <div className="pl-6 space-y-1 border-l border-slate-800 ml-5 py-1">
            <button 
              onClick={() => { setActiveTab("incluir-solicitacoes"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "incluir-solicitacoes" ? "bg-sky-500/10 text-sky-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Incluir Solicitações
            </button>
            <button 
              onClick={() => { setActiveTab("demandas"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "demandas" ? "bg-sky-500/10 text-sky-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Pesquisar Demandas
            </button>
            <button 
              onClick={() => { showToastMessage("Pesquisar Solicitações: Sincronizado com os canais da Ouvidoria.", "success"); setActiveTab("demandas"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Pesquisar Solicitações
            </button>
            <button 
              onClick={() => { showToastMessage("Redirecionando para Pesquisar Objeto de Fiscalização.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Pesquisar Objeto de Fisc.
            </button>
          </div>
        )}
      </div>

      {/* 3. PLANEJAMENTO ACCORDION */}
      <div className="space-y-1">
        <button 
          onClick={() => toggleSection("planejamento")}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-emerald-400 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <Icons.Planejamento className="text-emerald-400" />
            <span>Planejamento</span>
          </div>
          <Icons.ChevronDown className={`transition-transform duration-200 ${expandedSections.planejamento ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.planejamento && (
          <div className="pl-6 space-y-1 border-l border-slate-800 ml-5 py-1">
            <button 
              onClick={() => { setActiveTab("fiscalizacao"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "fiscalizacao" ? "bg-emerald-500/10 text-emerald-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Pesquisar Fiscalização
            </button>
            <button 
              onClick={() => { showToastMessage("Pesquisando ocorrências de emergência nas proximidades...", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Ocorrência de Emergência
            </button>
            <button 
              onClick={() => { setActiveTab("programacao-psiu"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "programacao-psiu" ? "bg-emerald-500/10 text-emerald-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Programação PSIU
            </button>
            <button 
              onClick={() => { showToastMessage("Consulta de Comandos Ativos: 4 operações mapeadas.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Pesquisar Comando
            </button>
            <button 
              onClick={() => { showToastMessage("Pesquisar Grupo Técnico Fiscalizador.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Grupo Técnico Fiscalizador
            </button>
            <button 
              onClick={() => { showToastMessage("Criar Comando de Fiscalização: Operação GCM/PM iniciada.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Criar Comando de Fisc.
            </button>
            <button 
              onClick={() => { showToastMessage("Programação do Dia gerada com sucesso para as equipes de São Paulo.", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Gerar Programação do Dia
            </button>
          </div>
        )}
      </div>

      {/* 4. LEGISLAÇÃO ACCORDION */}
      <div className="space-y-1">
        <button 
          onClick={() => toggleSection("legislacao")}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-purple-400 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <Icons.Legislacao className="text-purple-400" />
            <span>Legislação</span>
          </div>
          <Icons.ChevronDown className={`transition-transform duration-200 ${expandedSections.legislacao ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.legislacao && (
          <div className="pl-6 space-y-1 border-l border-slate-800 ml-5 py-1">
            <button 
              onClick={() => { setActiveTab("legislacao"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "legislacao" ? "bg-purple-500/10 text-purple-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Pesquisar Legislação
            </button>
          </div>
        )}
      </div>

      {/* 5. CADASTROS ACCORDION */}
      <div className="space-y-1">
        <button 
          onClick={() => toggleSection("cadastro")}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-amber-400 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <div className="flex items-center space-x-2">
            <Icons.Cadastros className="text-amber-400" />
            <span>Cadastros</span>
          </div>
          <Icons.ChevronDown className={`transition-transform duration-200 ${expandedSections.cadastro ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.cadastro && (
          <div className="pl-6 space-y-1 border-l border-slate-800 ml-5 py-1">
            <button 
              onClick={() => { setActiveTab("cadastros-decibelimetros"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "cadastros-decibelimetros" ? "bg-amber-500/10 text-amber-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Decibelímetros (PSIU)
            </button>
            <button 
              onClick={() => { setActiveTab("cadastros-feiras"); }}
              className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors ${activeTab === "cadastros-feiras" ? "bg-amber-500/10 text-amber-400 font-semibold" : "text-slate-400 hover:text-white"}`}
            >
              Feira Livre (Tô Legal)
            </button>
            <button 
              onClick={() => { showToastMessage("Carregando lista de subprefeituras e limites territoriais...", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Subprefeituras
            </button>
            <button 
              onClick={() => { showToastMessage("Redirecionando para parâmetros de usuários fiscais...", "success"); }}
              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-white transition-colors"
            >
              Usuários / Fiscais
            </button>
          </div>
        )}
      </div>

      <div className="mt-auto bg-slate-800/40 rounded-xl p-3.5 border border-slate-700/50">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Prefeitura de SP</span>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Fiscalização unificada de postura urbana e vigilância.
        </p>
      </div>
    </aside>
  );
}
