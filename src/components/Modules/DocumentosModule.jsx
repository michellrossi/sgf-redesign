import React from 'react';
import Icons from '../Icons';

export default function DocumentosModule({
  documentos,
  selectedDoc,
  setSelectedDoc,
  docFilterSub,
  setDocFilterSub,
  docFilterCnpj,
  setDocFilterCnpj,
  subprefeituras,
  showToastMessage
}) {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-950 tracking-tight">Acompanhamento de Documentos Emitidos</h1>
          <p className="text-xs text-slate-500 mt-1">Monitore autos de infração de multas, editais e termos emitidos pela fiscalização.</p>
        </div>
        <div className="flex space-x-2">
          <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-2 px-3.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer">
            <Icons.Download className="w-3.5 h-3.5" />
            <span>Exportar XLS (SCF)</span>
          </button>
          <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-2 px-3.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer">
            <Icons.Printer className="w-3.5 h-3.5" />
            <span>Imprimir Lote</span>
          </button>
        </div>
      </div>

      {/* Advanced search panel for Documentos */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Subprefeitura</label>
            <select 
              value={docFilterSub} 
              onChange={(e) => setDocFilterSub(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs"
            >
              {subprefeituras.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Auto de Multa</label>
            <input type="text" placeholder="AM-102..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">CPF / CNPJ do Autuado</label>
            <input 
              type="text" 
              placeholder="Somente números" 
              value={docFilterCnpj}
              onChange={(e) => setDocFilterCnpj(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" 
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Razão Social / Nome Fantasia</label>
            <input type="text" placeholder="Digite nome da empresa..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Postura</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Todas</option>
              <option>Muro, Passeio e Limpeza</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Situação no SCF</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
              <option>Processado</option>
              <option>Pendente</option>
              <option>Rejeitado</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 rounded-lg cursor-pointer">
              Pesquisar Documentos
            </button>
          </div>
        </div>
      </div>

      {/* Table of Documentos and Sidebar detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-3">Auto Multa</th>
                  <th className="px-6 py-3">Autuado</th>
                  <th className="px-6 py-3">Assunto</th>
                  <th className="px-6 py-3">Valor</th>
                  <th className="px-6 py-3">Situação SCF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documentos.map(doc => (
                  <tr 
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selectedDoc?.id === doc.id ? "bg-amber-50" : ""}`}
                  >
                    <td className="px-6 py-4 font-bold text-slate-950">{doc.autoMulta}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-900">{doc.razaoSocial}</span>
                        <span className="text-[10px] text-slate-400">{doc.cnpjCpf}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{doc.assunto}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">{doc.valor}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        doc.situacaoScf === 'Processado' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {doc.situacaoScf}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right detail card with validation SCF */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          {selectedDoc ? (
            <>
              <h3 className="text-sm font-bold text-slate-950 uppercase border-b border-slate-100 pb-2">Detalhes da Emissão</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Número do Auto de Multa:</span>
                  <span className="text-slate-950 font-bold font-mono">{selectedDoc.autoMulta}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Razão Social do Infrator:</span>
                  <span className="text-slate-950 font-bold">{selectedDoc.razaoSocial}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Enquadramento / Postura:</span>
                  <span className="text-slate-950 font-bold">{selectedDoc.postura}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Valor Aplicado:</span>
                  <span className="text-red-600 font-bold text-sm">{selectedDoc.valor}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <button 
                  onClick={() => {
                    showToastMessage(`SCF validado para o CNPJ ${selectedDoc.cnpjCpf}. Integrado.`);
                  }}
                  className="w-full bg-slate-900 text-white font-semibold text-xs py-2 px-3 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Verificar Validação SCF</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2 px-3 rounded-lg cursor-pointer">
                  Imprimir Guia de Pagamento (DAM)
                </button>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center">
              <Icons.Info className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-semibold">Nenhum documento selecionado</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
