import React from 'react';

export default function IncluirSolicitacoesModule({
  novaSolicitacao,
  setNovaSolicitacao,
  handleIncluirSolicitacao,
  subprefeituras
}) {
  return (
    <div className="space-y-6">
      
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-950 tracking-tight">Incluir Solicitação (Canal SP156)</h1>
        <p className="text-xs text-slate-500 mt-1">Registre manualmente uma nova solicitação recebida da Ouvidoria, canais eletrônicos ou por fiscalização direta.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm max-w-2xl">
        <form onSubmit={handleIncluirSolicitacao} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Logradouro *</label>
              <input 
                type="text" 
                placeholder="Ex: Avenida Penha de França" 
                required
                value={novaSolicitacao.logradouro}
                onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, logradouro: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
            
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Número</label>
              <input 
                type="text" 
                placeholder="Ex: 412 ou S/N" 
                value={novaSolicitacao.numero}
                onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, numero: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Subprefeitura *</label>
              <select 
                value={novaSolicitacao.subprefeitura}
                onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, subprefeitura: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors cursor-pointer"
              >
                {subprefeituras.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Tipo de Postura *</label>
              <select 
                value={novaSolicitacao.postura}
                onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, postura: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors cursor-pointer"
              >
                <option value="Passeio Público / Calçadas">Passeio Público / Calçadas</option>
                <option value="Muro e Passeio">Muro e Passeio</option>
                <option value="Poluição Sonora (PSIU)">Poluição Sonora (PSIU)</option>
                <option value="Funcionamento Irregular">Funcionamento Irregular</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Origem da Solicitação</label>
            <select 
              value={novaSolicitacao.origem}
              onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, origem: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors cursor-pointer"
            >
              <option value="Canal SP156">Canal SP156</option>
              <option value="Fiscalização Interna">Fiscalização Interna</option>
              <option value="Ministério Público">Ministério Público</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Assunto / Descrição do Fato Gerador *</label>
            <textarea 
              rows="4" 
              placeholder="Descreva detalhadamente a irregularidade constatada ou denunciada..." 
              required
              value={novaSolicitacao.assunto}
              onChange={(e) => setNovaSolicitacao(prev => ({ ...prev, assunto: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-sky-500 focus:bg-white transition-colors resize-none"
            ></textarea>
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={() => {
                setNovaSolicitacao({
                  logradouro: "",
                  numero: "",
                  subprefeitura: "PENHA",
                  postura: "Passeio Público / Calçadas",
                  assunto: "",
                  origem: "Canal SP156"
                });
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
            >
              Limpar Campos
            </button>
            <button 
              type="submit" 
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 px-5 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              Incluir na Fila de Demandas
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
