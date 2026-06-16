import React from 'react';
import Icons from '../Icons';

export default function HomeDashboard({
  alerts,
  filteredAlerts,
  filterAlertSituacao,
  setFilterAlertSituacao,
  activeAlertDetails,
  setActiveAlertDetails,
  markAlertAsRead,
  showOriginalComparison,
  setShowOriginalComparison,
  setActiveTab,
  setAlerts,
  initialAlerts
}) {
  return (
    <div className="space-y-6">
      
      {/* Executive Header & KPI Cards */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-950 tracking-tight">Painel de Acompanhamento SGF</h1>
          <p className="text-xs text-slate-500 mt-1">Gerenciamento centralizado de fiscalizações, pendências e inteligência de campo na Penha.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => setAlerts(initialAlerts)} 
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-2 px-3.5 rounded-lg transition-colors cursor-pointer flex items-center space-x-1"
          >
            <Icons.Broom className="w-3.5 h-3.5" />
            <span>Resetar Vistas</span>
          </button>
          <button 
            onClick={() => { setActiveTab("incluir-solicitacoes"); }} 
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            Nova Ação Fiscal
          </button>
        </div>
      </div>

      {/* Dynamic KPI Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-sky-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">Solicitações Pendentes</span>
            <span className="text-xs bg-red-100 text-red-600 font-semibold px-2 py-0.5 rounded-full">Meta Alta</span>
          </div>
          <div className="my-3 flex items-baseline">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">30</span>
            <span className="text-xs text-slate-400 font-medium ml-2">Casos urgentes</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
            <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>94% do tempo de SLA</span>
            <button onClick={() => { setActiveTab("demandas"); }} className="text-sky-600 font-semibold hover:underline">Ver fila</button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-sky-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">Demandas Ativas</span>
            <span className="text-xs bg-sky-100 text-sky-600 font-semibold px-2 py-0.5 rounded-full">Acumulado</span>
          </div>
          <div className="my-3 flex items-baseline">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">2.244</span>
            <span className="text-xs text-emerald-500 font-semibold ml-2">↑ 4.2%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
            <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>Subprefeitura PENHA</span>
            <button onClick={() => setActiveTab("demandas")} className="text-sky-600 font-semibold hover:underline">Ver todas</button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-sky-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">Apoios Solicitados</span>
            <span className="text-xs bg-amber-100 text-amber-600 font-semibold px-2 py-0.5 rounded-full">GCM / PM</span>
          </div>
          <div className="my-3 flex items-baseline">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">235</span>
            <span className="text-xs text-slate-400 font-medium ml-2">Requisições</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
            <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>Pendentes de escolta</span>
            <button onClick={() => setActiveTab("fiscalizacao")} className="text-amber-600 font-semibold hover:underline">Vistorias</button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-sky-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">Documentos Impeditivos</span>
            <span className="text-xs bg-purple-100 text-purple-600 font-semibold px-2 py-0.5 rounded-full">Inconsistência</span>
          </div>
          <div className="my-3 flex items-baseline">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">59</span>
            <span className="text-xs text-red-500 font-medium ml-2">Bloqueados</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
            <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '22%' }}></div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>Aguardando parecer</span>
            <button onClick={() => setActiveTab("documentos")} className="text-purple-600 font-semibold hover:underline">Resolver</button>
          </div>
        </div>

      </div>

      {/* Avisos Internos Redesigned Panel */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="h-2.5 w-2.5 bg-red-600 rounded-full animate-ping"></span>
            <h2 className="text-base font-bold text-slate-900">Avisos Internos Recentes ({filteredAlerts.length})</h2>
          </div>
          
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400">Filtrar por leitura:</span>
            <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
              <button 
                onClick={() => setFilterAlertSituacao("Todos")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${filterAlertSituacao === "Todos" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                Todos
              </button>
              <button 
                onClick={() => setFilterAlertSituacao("Não Lido")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${filterAlertSituacao === "Não Lido" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                Não Lidos
              </button>
              <button 
                onClick={() => setFilterAlertSituacao("Lido")}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${filterAlertSituacao === "Lido" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                Lidos
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-3">Data de Envio</th>
                <th className="px-6 py-3">De / Origem</th>
                <th className="px-6 py-3">Assunto do Aviso</th>
                <th className="px-6 py-3">Primeira Leitura</th>
                <th className="px-6 py-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAlerts.map((alert) => (
                <tr 
                  key={alert.id}
                  className={`hover:bg-slate-50/80 transition-colors ${alert.situacao === 'Não Lido' ? 'bg-amber-50/30 font-semibold' : ''}`}
                >
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">{alert.dataEnvio}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-slate-900 font-bold">{alert.de}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{alert.cargo}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-800">{alert.aviso}</td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {alert.situacao === 'Não Lido' ? (
                      <span className="text-red-500 italic">Pendente</span>
                    ) : alert.primeiraLeitura}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => setActiveAlertDetails(alert)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-1 px-2 rounded-md font-semibold transition-colors cursor-pointer"
                      >
                        Ver Detalhes
                      </button>
                      {alert.situacao === 'Não Lido' && (
                        <button 
                          onClick={() => markAlertAsRead(alert.id)}
                          className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 py-1 px-2 rounded-md font-semibold transition-colors cursor-pointer"
                        >
                          Lido
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alert details drawer modal */}
      {activeAlertDetails && (
        <div className="bg-slate-900 text-slate-200 rounded-xl p-6 border border-slate-800 shadow-xl transition-all animate-fadeIn">
          <div className="flex justify-between items-start border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-red-900/50 text-red-400 font-semibold px-2.5 py-1 rounded">
                {activeAlertDetails.tipo}
              </span>
              <span className="text-xs text-slate-400">Origem: {activeAlertDetails.de}</span>
            </div>
            <button 
              onClick={() => setActiveAlertDetails(null)}
              className="text-slate-400 hover:text-white font-semibold cursor-pointer"
            >
              ✕ Fechar
            </button>
          </div>
          
          <div className="my-4">
            <p className="text-sm font-semibold text-white mb-2">Mensagem do Comunicado:</p>
            <p className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-sm leading-relaxed font-mono">
              {activeAlertDetails.aviso}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800 justify-between items-center">
            <div>
              <span>Enviado em: <strong>{activeAlertDetails.dataEnvio}</strong></span>
              <span className="mx-2">•</span>
              <span>Situação: <strong className={activeAlertDetails.situacao === 'Lido' ? "text-emerald-400" : "text-amber-400"}>{activeAlertDetails.situacao}</strong></span>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => {
                  markAlertAsRead(activeAlertDetails.id);
                  setActiveAlertDetails(null);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3.5 py-1.5 rounded transition-all cursor-pointer flex items-center space-x-1"
              >
                <span>Gerar Resposta de Ciente</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparative View (Original screens references) */}
      {showOriginalComparison && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-950 flex items-center space-x-2">
                <span>🖼️ Telas de Referência para Comparação</span>
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Essas são as imagens originais enviadas do sistema antigo. Perceba a evolução no layout, tipografia, e organização dos filtros que aplicamos no novo painel.
              </p>
            </div>
            <button 
              onClick={() => setShowOriginalComparison(false)} 
              className="bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Ocultar Referências
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
            <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">Avisos & Home (Img 1)</span>
              <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=500&q=80" alt="Referência" className="w-full h-24 object-cover rounded mb-2 border border-slate-100" />
              <p className="text-[10px] text-slate-500 leading-tight">Painel inicial congestionado com tabelas espremidas e colapsos brutos.</p>
            </div>
            <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">Busca Demandas (Img 2)</span>
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80" alt="Referência" className="w-full h-24 object-cover rounded mb-2 border border-slate-100" />
              <p className="text-[10px] text-slate-500 leading-tight">Vários inputs desalinhados sem agrupamento ou pesos visuais.</p>
            </div>
            <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">Pesquisa Legislação (Img 3)</span>
              <img src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=500&q=80" alt="Referência" className="w-full h-24 object-cover rounded mb-2 border border-slate-100" />
              <p className="text-[10px] text-slate-500 leading-tight">Inputs soltos, sem preenchimento inteligente ou contextualização jurídica.</p>
            </div>
            <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">Documentos Emitidos (Img 4)</span>
              <img src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=500&q=80" alt="Referência" className="w-full h-24 object-cover rounded mb-2 border border-slate-100" />
              <p className="text-[10px] text-slate-500 leading-tight">Dificuldade de localizar campos chaves de CPF/CNPJ e autuações do SCF.</p>
            </div>
            <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">Planejamento Vistorias (Img 5)</span>
              <img src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=500&q=80" alt="Referência" className="w-full h-24 object-cover rounded mb-2 border border-slate-100" />
              <p className="text-[10px] text-slate-500 leading-tight">Inputs empilhados de forma claustrofóbica impedindo o trabalho ágil no campo.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
