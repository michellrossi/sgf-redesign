import React from 'react';
import Icons from '../Icons';

export default function FiscalizacaoModule({
  fiscalizacoes,
  selectedFisc,
  setSelectedFisc,
  fiscSearchLogradouro,
  setFiscSearchLogradouro,
  subprefeituras,
  showToastMessage
}) {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-950 tracking-tight">Planejar Vistorias e Fiscalizações</h1>
          <p className="text-xs text-slate-500 mt-1">Gerencie a escala diária de campo, comandos especiais (PSIU) e agendamento de vistorias.</p>
        </div>
      </div>

      {/* Dynamic Scaling filters (Clutter free and beautiful) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Subprefeitura</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>PENHA</option>
              {subprefeituras.map(sub => (
                <option key={sub}>{sub}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Nome do Fiscal de Campo</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Michell Denny Rossi</option>
              <option>Aline Souza Santos</option>
              <option>Carlos Eduardo Pinto</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Logradouro / Local</label>
            <input 
              type="text" 
              placeholder="Ex: Alvinópolis" 
              value={fiscSearchLogradouro}
              onChange={(e) => setFiscSearchLogradouro(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" 
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Programa Especial (PSIU/Apoio)</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Todos os programas</option>
              <option>PSIU - Silêncio Urbano</option>
              <option>Apoio Policial Requerido</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-5 rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5">
            <Icons.Search className="w-3.5 h-3.5" />
            <span>Filtrar Rotas de Vistoria</span>
          </button>
        </div>
      </div>

      {/* Action plan grid list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-3">Código Vistoria</th>
                  <th className="px-6 py-3">Data Prevista</th>
                  <th className="px-6 py-3">Localização</th>
                  <th className="px-6 py-3">Assunto</th>
                  <th className="px-6 py-3">Situação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fiscalizacoes.map(fisc => (
                  <tr 
                    key={fisc.id}
                    onClick={() => setSelectedFisc(fisc)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selectedFisc?.id === fisc.id ? "bg-emerald-50/50" : ""}`}
                  >
                    <td className="px-6 py-4 font-bold text-slate-900">#{fisc.numero}</td>
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">{fisc.periodo}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-900">{fisc.logradouro}, {fisc.num}</span>
                        <span className="text-[10px] text-slate-400">Pto. Fiscal: {fisc.subprefeitura}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">{fisc.assunto}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        fisc.situacao === 'Agendado' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {fisc.situacao}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Vistoria Checklist */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          {selectedFisc ? (
            <>
              <h3 className="text-sm font-bold text-slate-950 uppercase border-b border-slate-100 pb-2">Controle da Rota</h3>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs space-y-2">
                <p>📍 <strong>Local:</strong> {selectedFisc.logradouro}, {selectedFisc.num}</p>
                <p>👤 <strong>Fiscal Designado:</strong> {selectedFisc.fiscal}</p>
                <p>🛡️ <strong>Ação/Postura:</strong> {selectedFisc.tipo}</p>
              </div>

              <div className="space-y-2.5 pt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Checklist Local:</span>
                
                <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4" />
                  <span>Realizar Medição Decibéis no local</span>
                </label>
                <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4" />
                  <span>Solicitar Auto de Licença de Funcionamento</span>
                </label>
                <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4" />
                  <span>Verificar adequação de acessibilidade de passeio</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <button 
                  onClick={() => {
                    showToastMessage("Roteiro impresso com sucesso para o fiscal.");
                  }}
                  className="w-full bg-slate-900 text-white font-semibold text-xs py-2 px-3 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Imprimir Roteiro de Campo</span>
                </button>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center">
              <Icons.Info className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-semibold">Nenhuma vistoria selecionada</p>
              <p className="text-[10px] text-slate-400 mt-1">Selecione uma vistoria agendada para ver checklist do fiscal de campo.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
