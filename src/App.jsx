import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Componentes do Projeto
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import HomeDashboard from './components/Modules/HomeDashboard';
import DemandasModule from './components/Modules/DemandasModule';
import IncluirSolicitacoesModule from './components/Modules/IncluirSolicitacoesModule';
import LegislacaoModule from './components/Modules/LegislacaoModule';
import DocumentosModule from './components/Modules/DocumentosModule';
import FiscalizacaoModule from './components/Modules/FiscalizacaoModule';
import GenericModule from './components/Modules/GenericModule';

// Mocks de Dados
import {
  subprefeituras,
  initialAlerts,
  mockDemandas,
  mockLegislacoes,
  mockDocumentos,
  mockFiscalizacoes
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [showOriginalComparison, setShowOriginalComparison] = useState(false);
  const [user, setUser] = useState(null);

  // Custom Toast State
  const [toast, setToast] = useState(null);

  const showToastMessage = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Sidebar sections expand-collapse states
  const [expandedSections, setExpandedSections] = useState({
    acompanhamento: true,
    solicitacoes: true,
    planejamento: false,
    cadastro: false,
    legislacao: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Home Page Alert State
  const [alerts, setAlerts] = useState(initialAlerts);
  const [activeAlertDetails, setActiveAlertDetails] = useState(null);
  const [filterAlertSituacao, setFilterAlertSituacao] = useState("Todos");

  // Demandas State
  const [searchDemandaTerm, setSearchDemandaTerm] = useState("");
  const [demandas, setDemandas] = useState(mockDemandas);
  const [selectedDemanda, setSelectedDemanda] = useState(null);
  const [showAdvancedDemandaFilters, setShowAdvancedDemandaFilters] = useState(false);
  const [demandaFilterSub, setDemandaFilterSub] = useState("PENHA");
  const [demandaFilterPostura, setDemandaFilterPostura] = useState("Todas");

  // Form para nova solicitação (SP156)
  const [novaSolicitacao, setNovaSolicitacao] = useState({
    logradouro: "",
    numero: "",
    subprefeitura: "PENHA",
    postura: "Passeio Público / Calçadas",
    assunto: "",
    origem: "Canal SP156"
  });

  // Legislação State
  const [legislationMode, setLegislationMode] = useState("irregularidade"); 
  const [selectedLegislas] = useState(mockLegislacoes);
  const [searchLegislationTerm, setSearchLegislationTerm] = useState("");

  // Documentos State
  const [documentos] = useState(mockDocumentos);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [docFilterSub, setDocFilterSub] = useState("PENHA");
  const [docFilterCnpj, setDocFilterCnpj] = useState("");

  // Fiscalização State
  const [fiscalizacoes] = useState(mockFiscalizacoes);
  const [selectedFisc, setSelectedFisc] = useState(null);
  const [fiscSearchLogradouro, setFiscSearchLogradouro] = useState("");

  // Firebase Setup with Rules Safeguard
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      if (typeof __firebase_config !== 'undefined') {
        const firebaseConfig = JSON.parse(__firebase_config);
        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

        const initAuth = async () => {
          if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
            await signInWithCustomToken(auth, __initial_auth_token);
          } else {
            await signInAnonymously(auth);
          }
        };
        initAuth();
        unsubscribe = onAuthStateChanged(auth, (usr) => {
          if (usr) {
            setUser(usr);
            const publicDataCol = doc(db, 'artifacts', appId, 'public', 'data', 'general_config');
            setDoc(publicDataCol, { lastUpdated: new Date().toISOString() }, { merge: true }).catch(() => {});
          }
        });
      }
    } catch (e) {
      console.warn("Firebase initialization skipped: using in-memory standard state.", e);
    }
    return () => unsubscribe();
  }, []);

  // Filter logic for Alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      if (filterAlertSituacao === "Todos") return true;
      return alert.situacao === filterAlertSituacao;
    });
  }, [alerts, filterAlertSituacao]);

  // Filter logic for Demandas
  const filteredDemandas = useMemo(() => {
    return demandas.filter(dem => {
      const matchSearch = dem.logradouro.toLowerCase().includes(searchDemandaTerm.toLowerCase()) || 
                          dem.assunto.toLowerCase().includes(searchDemandaTerm.toLowerCase()) ||
                          dem.id.toLowerCase().includes(searchDemandaTerm.toLowerCase());
      const matchSub = demanFilterSubMatch(dem.subprefeitura);
      const matchPostura = demanFilterPosturaMatch(dem.postura);
      return matchSearch && matchSub && matchPostura;
    });

    function demanFilterSubMatch(sub) {
      return demandaFilterSub === "Todos" || sub === demandaFilterSub;
    }
    function demanFilterPosturaMatch(post) {
      return demandaFilterPostura === "Todas" || post === demandaFilterPostura;
    }
  }, [demandas, searchDemandaTerm, demandaFilterSub, demandaFilterPostura]);

  // Filter logic for Legislações
  const filteredLegislacoes = useMemo(() => {
    return selectedLegislas.filter(leg => {
      const text = `${leg.postura} ${leg.assunto} ${leg.irregularidade} ${leg.leiAplicada}`.toLowerCase();
      return text.includes(searchLegislationTerm.toLowerCase());
    });
  }, [selectedLegislas, searchLegislationTerm]);

  const markAlertAsRead = (id) => {
    setAlerts(prev => prev.map(al => al.id === id ? { ...al, situacao: "Lido" } : al));
    if (activeAlertDetails?.id === id) {
      setActiveAlertDetails(prev => ({ ...prev, situacao: "Lido" }));
    }
    showToastMessage("Aviso interno marcado como lido com sucesso.");
  };

  const handleIncluirSolicitacao = (e) => {
    e.preventDefault();
    if (!novaSolicitacao.logradouro || !novaSolicitacao.assunto) {
      showToastMessage("Por favor, preencha o logradouro e o assunto da solicitação.", "warning");
      return;
    }
    const novoItem = {
      id: `DEM-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      logradouro: novaSolicitacao.logradouro,
      numero: novaSolicitacao.numero || "S/N",
      subprefeitura: novaSolicitacao.subprefeitura,
      origem: novaSolicitacao.origem,
      postura: novaSolicitacao.postura,
      assunto: novaSolicitacao.assunto,
      situacao: "Pendente",
      dataAbertura: new Date().toLocaleDateString('pt-BR'),
      processo: `6025.2026/00${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(Math.random() * 9)}`
    };
    setDemandas(prev => [novoItem, ...prev]);
    setNovaSolicitacao({
      logradouro: "",
      numero: "",
      subprefeitura: "PENHA",
      postura: "Passeio Público / Calçadas",
      assunto: "",
      origem: "Canal SP156"
    });
    showToastMessage("Solicitação registrada com sucesso! Fila de demandas atualizada.");
    setActiveTab("demandas");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-red-500 selection:text-white relative">
      
      {/* Importação Dinâmica do Plus Jakarta Sans */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        
        body, html, #root, .font-sans {
          font-family: 'Plus Jakarta Sans', sans-serif !important;
        }

        .font-black, .font-extrabold {
          font-weight: 700 !important;
        }
        .font-bold {
          font-weight: 600 !important;
        }
        .font-semibold {
          font-weight: 500 !important;
        }
      `}</style>

      {/* TOAST SYSTEM */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fadeIn transition-all">
          <div className={`p-4 rounded-xl shadow-lg border text-xs flex items-center space-x-3 ${
            toast.type === "success" ? "bg-emerald-900 border-emerald-800 text-emerald-100" :
            toast.type === "warning" ? "bg-amber-900 border-amber-800 text-amber-100" :
            "bg-slate-900 border-slate-800 text-slate-100"
          }`}>
            <span className="font-bold flex items-center">
              <span className={`h-2.5 w-2.5 rounded-full mr-2 ${
                toast.type === "success" ? "bg-emerald-400" : "bg-amber-400"
              }`}></span>
              {toast.message}
            </span>
            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white font-bold ml-2">✕</button>
          </div>
        </div>
      )}
      
      {/* Top Banner & Quick Feedback Alert */}
      <div className="bg-slate-900 border-b border-slate-800 py-1.5 px-4 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center space-x-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SGF Redesign Concept • Ativo na Subprefeitura <strong>PENHA (PE)</strong></span>
        </div>
        <div className="flex items-center space-x-4">
          <span>{new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <button 
            onClick={() => setShowOriginalComparison(!showOriginalComparison)}
            className="flex items-center space-x-1 bg-red-600/90 hover:bg-red-600 text-white font-semibold py-1 px-2.5 rounded transition-all active:scale-95 cursor-pointer shadow-sm shadow-red-950"
          >
            <span>{showOriginalComparison ? "Ver Novo Design" : "Ver Telas Originais"}</span>
          </button>
        </div>
      </div>

      {/* Main SGF Top Header */}
      <Header />

      {/* Main Grid View */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <Sidebar 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          expandedSections={expandedSections}
          toggleSection={toggleSection}
          alerts={alerts}
          showToastMessage={showToastMessage}
          setSelectedDemanda={setSelectedDemanda}
        />

        {/* Center Content Workspace */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === "home" && (
            <HomeDashboard 
              alerts={alerts}
              filteredAlerts={filteredAlerts}
              filterAlertSituacao={filterAlertSituacao}
              setFilterAlertSituacao={setFilterAlertSituacao}
              activeAlertDetails={activeAlertDetails}
              setActiveAlertDetails={setActiveAlertDetails}
              markAlertAsRead={markAlertAsRead}
              showOriginalComparison={showOriginalComparison}
              setShowOriginalComparison={setShowOriginalComparison}
              setActiveTab={setActiveTab}
              setAlerts={setAlerts}
              initialAlerts={initialAlerts}
            />
          )}

          {activeTab === "demandas" && (
            <DemandasModule 
              searchDemandaTerm={searchDemandaTerm}
              setSearchDemandaTerm={setSearchDemandaTerm}
              demandaFilterSub={demandaFilterSub}
              setDemandaFilterSub={setDemandaFilterSub}
              demandaFilterPostura={demandaFilterPostura}
              setDemandaFilterPostura={setDemandaFilterPostura}
              showAdvancedDemandaFilters={showAdvancedDemandaFilters}
              setShowAdvancedDemandaFilters={setShowAdvancedDemandaFilters}
              filteredDemandas={filteredDemandas}
              selectedDemanda={selectedDemanda}
              setSelectedDemanda={setSelectedDemanda}
              subprefeituras={subprefeituras}
              showToastMessage={showToastMessage}
            />
          )}

          {activeTab === "incluir-solicitacoes" && (
            <IncluirSolicitacoesModule 
              novaSolicitacao={novaSolicitacao}
              setNovaSolicitacao={setNovaSolicitacao}
              handleIncluirSolicitacao={handleIncluirSolicitacao}
              subprefeituras={subprefeituras}
            />
          )}

          {activeTab === "legislacao" && (
            <LegislacaoModule 
              legislationMode={legislationMode}
              setLegislationMode={setLegislationMode}
              searchLegislationTerm={searchLegislationTerm}
              setSearchLegislationTerm={setSearchLegislationTerm}
              filteredLegislacoes={filteredLegislacoes}
              showToastMessage={showToastMessage}
            />
          )}

          {activeTab === "documentos" && (
            <DocumentosModule 
              documentos={documentos}
              selectedDoc={selectedDoc}
              setSelectedDoc={setSelectedDoc}
              docFilterSub={docFilterSub}
              setDocFilterSub={setDocFilterSub}
              docFilterCnpj={docFilterCnpj}
              setDocFilterCnpj={setDocFilterCnpj}
              subprefeituras={subprefeituras}
              showToastMessage={showToastMessage}
            />
          )}

          {activeTab === "fiscalizacao" && (
            <FiscalizacaoModule 
              fiscalizacoes={fiscalizacoes}
              selectedFisc={selectedFisc}
              setSelectedFisc={setSelectedFisc}
              fiscSearchLogradouro={fiscSearchLogradouro}
              setFiscSearchLogradouro={setFiscSearchLogradouro}
              subprefeituras={subprefeituras}
              showToastMessage={showToastMessage}
            />
          )}

          {/* Abas Adicionais Fictícias para Garantir Estabilidade */}
          {activeTab === "dispositivo-movel" && (
            <GenericModule 
              title="Uso do Dispositivo Móvel" 
              description="Gerenciamento de tablets, celulares e sincronização offline dos agentes de vistoria."
            />
          )}

          {activeTab === "escala-plantao" && (
            <GenericModule 
              title="Escala de Plantão" 
              description="Escala de serviços, plantões de fim de semana e alocação de equipes regionais."
            />
          )}

          {activeTab === "painel-fiscalizacao" && (
            <GenericModule 
              title="Painel de Fiscalização" 
              description="Visão analítica de performance de campo e mapas de calor de posturas irregulares."
            />
          )}

          {activeTab === "programacao-psiu" && (
            <GenericModule 
              title="Programação PSIU" 
              description="Calendário integrado para vistorias noturnas de emissão sonora comercial."
            />
          )}

          {activeTab === "cadastros-decibelimetros" && (
            <GenericModule 
              title="Cadastro de Decibelímetros" 
              description="Inventário e calibração de instrumentos de medição de ruído oficiais."
            />
          )}

          {activeTab === "cadastros-feiras" && (
            <GenericModule 
              title="Cadastro de Feiras Livres" 
              description="Controle de termos de permissão de uso (TPU) e demarcação de barracas em feiras."
            />
          )}
        </main>
      </div>

    </div>
  );
}
