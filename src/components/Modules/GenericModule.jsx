import React from 'react';
import Icons from '../Icons';

export default function GenericModule({ title, description }) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-950 tracking-tight">{title}</h1>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center max-w-xl mx-auto shadow-sm my-8">
        <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto mb-4 border border-sky-100">
          <Icons.Info className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-950">Módulo em Integração</h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-sm mx-auto">
          Este módulo está sendo sincronizado com os servidores centrais da PRODAM e da Secretaria Municipal das Subprefeituras de São Paulo.
        </p>
        <div className="mt-6 flex justify-center space-x-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse mt-1.5 mr-1.5"></span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sincronização Agendada (SCF)</span>
        </div>
      </div>
    </div>
  );
}
