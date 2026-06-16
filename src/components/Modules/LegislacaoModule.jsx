import React from 'react';
import Icons from '../Icons';

export default function LegislacaoModule({
  legislationMode,
  setLegislationMode,
  searchLegislationTerm,
  setSearchLegislationTerm,
  filteredLegislacoes,
  showToastMessage
}) {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-950 tracking-tight">Pesquisar Legislação de Posturas Municipais</h1>
          <p className="text-xs text-slate-500 mt-1">Consulte leis, multas, decretos de posturas urbanas da Cidade de São Paulo.</p>
        </div>
      </div>

      {/* Segmented controller replacing radio inputs for modern iOS-like look */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button 
              onClick={() => setLegislationMode("irregularidade")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${legislationMode === "irregularidade" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              Pesquisar Por Irregularidade
            </button>
            <button 
              onClick={() => setLegislationMode("lei")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${legislationMode === "lei" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
            >
              Por Legislação Aplicada
            </button>
          </div>

          <div className="relative flex-1 max-w-md">
            <Icons.Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Pesquisar termo ex: PSIU, calçada, descarte, multa..." 
              value={searchLegislationTerm}
              onChange={(e) => setSearchLegislationTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-purple-500 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Postura</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Todos os tipos</option>
              <option>Muro, Passeio e Limpeza</option>
              <option>Poluição Sonora</option>
              <option>Funcionamento de Atividade</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Assunto</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Todos</option>
              <option>LMP</option>
              <option>Conservação</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Situação</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Ativas</option>
              <option>Revogadas</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2">
              <Icons.Search className="w-3.5 h-3.5" />
              <span>Buscar Legislação</span>
            </button>
          </div>
        </div>

      </div>

      {/* Legislation table results */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="px-6 py-3">Enquadramento</th>
                <th className="px-6 py-3">Irregularidade / Fato Gerador</th>
                <th className="px-6 py-3">Base Legal / Decreto</th>
                <th className="px-6 py-3">Valor Base Multa</th>
                <th className="px-6 py-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLegislacoes.map((leg) => (
                <tr key={leg.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{leg.postura}</span>
                      <span className="text-[10px] text-slate-400">{leg.assunto} • {leg.subassunto}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700 max-w-sm">{leg.irregularidade}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-slate-800">{leg.leiAplicada}</td>
                  <td className="px-6 py-4 font-bold text-red-600">{leg.multa}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => {
                        showToastMessage(`Roteiro Técnico SGF gerado para: ${leg.leiAplicada}.`);
                      }}
                      className="bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold px-3 py-1.5 rounded transition-all cursor-pointer flex items-center space-x-1 ml-auto"
                    >
                      <span>Visualizar Diretrizes</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
