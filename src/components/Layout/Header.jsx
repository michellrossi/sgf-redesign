import React from 'react';
import Icons from '../Icons';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
      
      {/* Brand/Logo Design */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-3xl font-bold tracking-tight text-slate-900">
            S<span className="text-red-600">G</span>F
          </span>
          <div className="h-6 w-[2px] bg-slate-200"></div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase leading-none">Prefeitura de</span>
            <span className="text-sm font-bold text-slate-700 tracking-tight leading-none mt-0.5">SÃO PAULO</span>
            <span className="text-[9px] font-medium text-slate-500 leading-none mt-0.5">Gestão das Subprefeituras</span>
          </div>
        </div>
      </div>

      {/* Dynamic Global Search */}
      <div className="hidden lg:flex items-center bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 w-96 text-xs text-slate-600">
        <Icons.Search className="w-4 h-4 text-slate-400 mr-2" />
        <span className="text-slate-400 truncate">Busca de processos e logradouros...</span>
      </div>

      {/* User profile & controls */}
      <div className="flex items-center space-x-4">
        <div className="relative group flex items-center space-x-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl p-1.5 pr-3 transition-all cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-slate-700 to-slate-900 flex items-center justify-center text-white font-bold text-sm shadow-inner">
            M
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800 leading-none">Michell Denny Rossi</span>
            <span className="text-[10px] text-slate-500 mt-0.5 font-medium">Fiscal de Posturas</span>
          </div>
        </div>
        
        <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-red-500 transition-colors cursor-pointer" title="Sair do sistema">
          <Icons.LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
