import React from 'react';
import Icons from '../Icons';

export default function DemandasModule({
  searchDemandaTerm,
  setSearchDemandaTerm,
  demandaFilterSub,
  setDemandaFilterSub,
  demandaFilterPostura,
  setDemandaFilterPostura,
  showAdvancedDemandaFilters,
  setShowAdvancedDemandaFilters,
  filteredDemandas,
  selectedDemanda,
  setSelectedDemanda,
  subprefeituras,
  showToastMessage
}) {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-950 tracking-tight">Pesquisar Demandas Fiscais</h1>
          <p className="text-xs text-slate-500 mt-1">Busque denúncias, solicitações ou ordens internas por logradouro, subprefeitura, SQL ou processo.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowAdvancedDemandaFilters(!showAdvancedDemandaFilters)}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-2 px-3.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Icons.Sliders className="w-3.5 h-3.5" />
            <span>{showAdvancedDemandaFilters ? "Ocultar Filtros" : "Filtros Avançados"}</span>
          </button>
          <button 
            onClick={() => { 
              setSearchDemandaTerm(""); 
              setDemandaFilterSub("PENHA"); 
              setDemandaFilterPostura("Todas"); 
            }} 
            className="bg-slate-100 hover:bg-slate-200 text-slate-500 p-2 rounded-lg transition-all cursor-pointer" 
            title="Limpar Filtros"
          >
            <Icons.Broom className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Redesigned Search Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Logradouro / Palavra Chave</label>
            <div className="relative">
              <Icons.Search className="absolute left-3 top-3.5 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Ex: Avenida Penha de França..." 
                value={searchDemandaTerm}
                onChange={(e) => setSearchDemandaTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Subprefeitura Reguladora</label>
            <select 
              value={demandaFilterSub} 
              onChange={(e) => setDemandaFilterSub(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 py-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors cursor-pointer"
            >
              <option value="Todos">Todas as Subprefeituras</option>
              {subprefeituras.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Tipo de Postura</label>
            <select 
              value={demandaFilterPostura} 
              onChange={(e) => setDemandaFilterPostura(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 py-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors cursor-pointer"
            >
              <option value="Todas">Todas as Posturas</option>
              <option value="Passeio Público / Calçadas">Passeio Público / Calçadas</option>
              <option value="Muro e Passeio">Muro e Passeio</option>
              <option value="Poluição Sonora (PSIU)">Poluição Sonora (PSIU)</option>
              <option value="Funcionamento Irregular">Funcionamento Irregular</option>
            </select>
          </div>
        </div>

        {/* Collapsible Advanced Filters Section */}
        {showAdvancedDemandaFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 transition-all">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Origem da Denúncia</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs cursor-pointer">
                <option>Qualquer Origem</option>
                <option>Canal SP156</option>
                <option>Fiscalização Interna</option>
                <option>Ministério Público</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Nº Processo Administrativo</label>
              <input type="text" placeholder="6025.2026/..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">SQL (Setor-Quadra-Lote)</label>
              <input type="text" placeholder="Ex: 012.345.6789-0" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Número do Imóvel</label>
              <input type="text" placeholder="Nº ou S/N" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" />
            </div>
          </div>
        )}

      </div>

      {/* Demandas Table List & Details Flex Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Table Left column */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-500 uppercase">Demandas Filtradas ({filteredDemandas.length})</span>
            <span className="text-xs text-slate-400">Clique para ver parecer detalhado</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 border-b border-slate-200 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-6 py-3">Cód / Demanda</th>
                  <th className="px-6 py-3">Local / Endereço</th>
                  <th className="px-6 py-3">Origem</th>
                  <th className="px-6 py-3">Situação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDemandas.map((dem) => (
                  <tr 
                    key={dem.id}
                    onClick={() => setSelectedDemanda(dem)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selectedDemanda?.id === dem.id ? "bg-sky-50/70 border-l-4 border-l-sky-500" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900">{dem.id}</span>
                        <span className="text-[10px] text-slate-400">{dem.dataAbertura}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-800 font-semibold">{dem.logradouro}, {dem.numero}</span>
                        <span className="text-[10px] text-slate-400">Subprefeitura: {dem.subprefeitura}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{dem.origem}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        dem.situacao === 'Pendente' ? "bg-amber-100 text-amber-700" :
                        dem.situacao === 'Em andamento' ? "bg-sky-100 text-sky-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {dem.situacao}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right detailed inspector panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          {selectedDemanda ? (
            <>
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full uppercase">
                    Parecer da Demanda
                  </span>
                  <h3 className="text-sm font-bold text-slate-950 mt-2">{selectedDemanda.id}</h3>
                </div>
                <span className="text-xs text-slate-400">{selectedDemanda.dataAbertura}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Localização:</span>
                  <span className="text-slate-800 font-bold">{selectedDemanda.logradouro}, {selectedDemanda.numero} - {selectedDemanda.subprefeitura}</span>
                </div>

                <div>
                  <span className="text-slate-400 block font-medium">Processo Associado:</span>
                  <span className="text-slate-800 font-bold">{selectedDemanda.processo}</span>
                </div>

                <div>
                  <span className="text-slate-400 block font-medium">Postura / Enquadramento:</span>
                  <span className="text-slate-800 font-bold">{selectedDemanda.postura}</span>
                </div>

                <div>
                  <span className="text-slate-400 block font-medium">Histórico / Descritivo da Denúncia:</span>
                  <p className="bg-slate-50 p-3 rounded-lg text-slate-700 border border-slate-100 mt-1 leading-relaxed">
                    {selectedDemanda.assunto}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
                <button 
                  onClick={() => {
                    showToastMessage(`Auto de infração de rascunho emitido para: ${selectedDemanda.razaoSocial || "Imóvel Lindeiro"} no endereço ${selectedDemanda.logradouro}.`);
                  }}
                  className="w-full bg-slate-900 text-white font-semibold text-xs py-2 px-3 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Esboçar Auto de Infração</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-3 rounded-lg transition-all cursor-pointer">
                  Agendar Vistoria de Campo
                </button>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center">
              <Icons.Info className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-semibold">Nenhuma demanda selecionada</p>
              <p className="text-[10px] text-slate-400 mt-1">Selecione um item da lista para visualizar dados detalhados da ocorrência e gerar autuações.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
