/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EadProvider, useEad } from './context/EadContext';
import Header from './components/Header';
import Toasts from './components/Toasts';
import LandingPage from './pages/LandingPage';
import LoginCadastro from './pages/LoginCadastro';
import DashboardEstudante from './pages/DashboardEstudante';
import PlayerAula from './pages/PlayerAula';
import Exercicios from './pages/Exercicios';
import ProvaDeCertificacao from './pages/ProvaDeCertificacao';
import Certificados from './pages/Certificados';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardTutor from './pages/DashboardTutor';
import CursoExplorer from './pages/CursoExplorer';
import CheckoutEstudante from './pages/CheckoutEstudante';
import CheckoutSimulation from './pages/CheckoutSimulation';
import ProfileSettings from './pages/ProfileSettings';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { useState } from 'react';

function AppContent() {
  const { currentView, currentUser, setView } = useEad();
  
  // Local tab switcher for student dashboard views (courses vs certs)
  const [studentSubTab, setStudentSubTab] = useState<'courses' | 'certificates' | 'exercises'>('courses');

  const renderActiveView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'login':
        return <LoginCadastro />;
      case 'admin-dashboard':
        return <DashboardAdmin />;
      case 'tutor-dashboard':
        return <DashboardTutor />;
      case 'profile-settings':
        return <ProfileSettings />;
      case 'course-explorer':
        return <CursoExplorer />;
      case 'course-player':
        return <PlayerAula />;
      case 'exam':
        return <ProvaDeCertificacao />;
      case 'checkout':
        return <CheckoutEstudante />;
      case 'checkout-simulation':
        return <CheckoutSimulation />;
      case 'exercises':
        return <Exercicios />;
      case 'student-dashboard':
        /* Multi-tab student-dashboard layout for a clean SaaS premium setup */
        return (
          <div className="bg-slate-950 min-h-screen">
            {/* Local Tab Selector inside student view only */}
            <div className="border-b border-slate-900 bg-slate-900/10">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex space-x-6">
                  <button
                    onClick={() => setStudentSubTab('courses')}
                    className={`flex items-center space-x-1.5 py-4 text-xs font-bold font-mono tracking-widest uppercase relative transition-colors cursor-pointer ${
                      studentSubTab === 'courses' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Minhas Matrículas</span>
                    {studentSubTab === 'courses' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                    )}
                  </button>

                  <button
                    onClick={() => setStudentSubTab('certificates')}
                    className={`flex items-center space-x-1.5 py-4 text-xs font-bold font-mono tracking-widest uppercase relative transition-colors cursor-pointer ${
                      studentSubTab === 'certificates' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Award className="h-4 w-4" />
                    <span>Meus Diplomas</span>
                    {studentSubTab === 'certificates' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setStudentSubTab('exercises');
                      setView('exercises');
                    }}
                    className={`flex items-center space-x-1.5 py-4 text-xs font-bold font-mono tracking-widest uppercase relative transition-colors cursor-pointer ${
                      studentSubTab === 'exercises' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <GraduationCap className="h-4 w-4" />
                    <span>Caderno de Fixação</span>
                    {studentSubTab === 'exercises' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Sub-tab view render switcher */}
            {studentSubTab === 'courses' && <DashboardEstudante />}
            {studentSubTab === 'certificates' && <Certificados />}
            {studentSubTab === 'exercises' && (
              <div className="py-6 text-center text-slate-550 text-xs">
                Redirecionamento ao simulador de questões cibernéticas...
              </div>
            )}
          </div>
        );
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans flex flex-col justify-between tech-grid-bg">
      <div className="flex-1 flex flex-col">
        {/* Navigation Head */}
        <Header />
        
        {/* Switched view frame wrapper */}
        <main className="transition-all duration-300 relative flex-1">
          {renderActiveView()}
        </main>
        
        {/* Professional Technical Telemetry and Status Footer */}
        <footer className="h-12 border-t border-slate-800 bg-slate-950 px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-mono gap-1.5 py-2 mt-auto shrink-0 select-none">
          <div>LEXJURIDICUS ACADEMY © 2026 - PROTOCOLO DE SEGURANÇA SSL-AES-256</div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span> 
              <span>SISTEMA SEGURO</span>
            </span>
            <span className="flex items-center text-amber-400">
              <svg className="w-3.5 h-3.5 mr-1 fill-current text-amber-400" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12V12a4 4 0 002 3.464l.001.001c.404.233.844.43 1.306.584l.235.078a1 1 0 00.72-.038l4-1.714a1 1 0 00.322-.18l.004-.004c.15-.124.295-.26.435-.409l.044-.047A4 4 0 0015 12V10.12l1.69-.723a1 1 0 011.31 1.485l-7 7a1 1 0 01-1.414 0l-7-7a1 1 0 011.314-1.485z" />
              </svg> 
              <span>MODO PREMIUM ATIVO</span>
            </span>
          </div>
        </footer>
      </div>

      {/* Embedded Live Toasts container alerts */}
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <EadProvider>
      <AppContent />
    </EadProvider>
  );
}
