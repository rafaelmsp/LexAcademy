import { useState } from 'react';
import { useEad } from '../../context/EadContext';
import { Course } from '../../types';
import TutorManagement from '../components/TutorManagement';

import FinanceAdmin from './FinanceAdmin';
import PaymentSettingsAdmin from './PaymentSettingsAdmin';
import OrdersAdmin from './OrdersAdmin';
import CouponsAdmin from './CouponsAdmin';
import PlansAdmin from './PlansAdmin';
import SubscriptionsAdmin from './SubscriptionsAdmin';
import { 
  Plus, 
  HelpCircle, 
  Settings, 
  TrendingUp, 
  Users, 
  Briefcase, 
  BookOpen, 
  ArrowUpRight, 
  Bell, 
  Search, 
  Grid,
  ChevronRight,
  Shield,
  Layers,
  Award,
  CreditCard,
  Building,
  Home,
  Menu,
  X
} from 'lucide-react';
import StatCards from '../dashboard/StatCards';
import CourseTable from '../tables/CourseTable';
import CourseFormModal from '../modals/CourseFormModal';
import Swal from 'sweetalert2';

export default function CourseManagement() {
  const { 
    courses, 
    addCourse, 
    updateCourse, 
    deleteCourse, 
    setView, 
    setActiveCourse 
  } = useEad();

  // Navigation Panel Tab State inside Sidebar
  const [sidebarTab, setSidebarTab] = useState<'courses' | 'finance' | 'payment-settings' | 'orders' | 'coupons' | 'plans' | 'subscriptions' | 'students' | 'certificates' | 'settings' | 'tutors'>('courses');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Modal / Editing states 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // FORM LOOKUPS OPTIONS
  const categoryOptions = [
    { value: 'direito-digital', label: 'Direito Digital' },
    { value: 'compliance', label: 'Compliance & DPO' },
    { value: 'ciberseguranca', label: 'Cibersegurança Forense' },
    { value: 'pratica-forense', label: 'Prática Forense' }
  ];

  const levelOptions = ['Iniciante', 'Intermediário', 'Avançado'];

  // ACTIONS HANDLERS
  const handleOpenAddModal = () => {
    setSelectedCourse(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (course: Course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleVisualize = (courseId: string) => {
    setActiveCourse(courseId);
    setView('course-player');
    
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'info',
      title: 'Espelho do aluno ativado no player.',
      showConfirmButton: false,
      timer: 2000,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const handleDuplicate = (course: Course) => {
    const copyTitle = `${course.title} (Cópia Homologada)`;
    const copyId = `crs-${Math.floor(Math.random() * 899) + 100}`;
    const duplicateObj: Course = {
      ...course,
      id: copyId,
      title: copyTitle,
      enrolledStudents: 0,
      rating: 5.0,
      // clone nested items
      modules: JSON.parse(JSON.stringify(course.modules || []))
    };

    addCourse(duplicateObj);

    Swal.fire({
      icon: 'success',
      title: 'Ementa Duplicada!',
      text: `O curso "${course.title}" foi integralmente clonado com sucesso.`,
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#E2B859',
      iconColor: '#E2B859'
    });
  };

  const handleTogglePublish = (courseId: string, currentStatus: boolean) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updated = {
      ...course,
      published: !currentStatus
    };
    updateCourse(updated as Course);

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: !currentStatus ? 'Status atualizado para: PUBLICADO' : 'Status atualizado para: RASCUNHO',
      showConfirmButton: false,
      timer: 2200,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const handleDelete = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    Swal.fire({
      title: 'Expurgar Grade Curricular?',
      text: `Tem certeza de que deseja banir de forma definitiva as ementas da disciplina "${course.title}"? Esta deliberação administrativa é irreversível.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, expurgar ementa',
      cancelButtonText: 'Cancelar deliberação',
      background: '#0B0F19',
      color: '#E2E8F0',
      iconColor: '#EF4444'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCourse(courseId);
        Swal.fire({
          title: 'Expurgado!',
          text: 'O curso foi removido com sucesso de todas as instâncias do LexAcademy.',
          icon: 'success',
          background: '#0B0F19',
          color: '#E2E8F0',
          confirmButtonColor: '#00D1FF'
        });
      }
    });
  };

  const handleSaveModal = (courseToPersist: Course) => {
    const exists = courses.some(c => c.id === courseToPersist.id);
    if (exists) {
      updateCourse(courseToPersist);
      Swal.fire({
        icon: 'success',
        title: 'Atualizações Homologadas!',
        text: 'A ementa didática e as configurações financeiras foram devidamente atualizadas.',
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#E2B859'
      });
    } else {
      addCourse(courseToPersist);
      Swal.fire({
        icon: 'success',
        title: 'Nova Disciplina Disponível!',
        text: 'O programa curricular foi auditado e inserido na grade letiva com sucesso.',
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#00D1FF'
      });
    }
    setIsModalOpen(false);
  };

  const menuItems = [
    { id: 'courses', label: 'Gestão de Cursos', icon: BookOpen },
    { id: 'tutors', label: 'Corpo Docente/Tutores', icon: Shield },
    { id: 'finance', label: 'Financeiro', icon: CreditCard, badge: 'MÉTRICAS' },
    { id: 'payment-settings', label: 'Config. Pagamentos', icon: Settings },
    { id: 'orders', label: 'Pedidos', icon: Briefcase },
    { id: 'coupons', label: 'Cupons', icon: Award },
    { id: 'plans', label: 'Planos', icon: Layers },
    { id: 'subscriptions', label: 'Assinaturas', icon: Users, badge: 'REC' },
    { id: 'students', label: 'Inscrição de Alunos', icon: Users },
    { id: 'certificates', label: 'Chancelaria Certidões', icon: Award },
    { id: 'settings', label: 'Configs Gerais', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#0A0C10] text-[#E2E8F0] font-sans relative overflow-hidden">
      
      {/* 1. FIXED EXECUTOR SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex w-64 flex-col shrink-0 border-r border-slate-900 bg-[#0B0F17] select-none">
        
        {/* Profile overview inside sidebar header */}
        <div className="p-6 border-b border-slate-900">
          <div className="flex items-center space-x-3.5">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150" 
                alt="" 
                className="h-10 w-10 rounded-full border border-amber-500/30 object-cover bg-slate-950"
              />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-[#0B0F17] animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-amber-500 font-bold block uppercase">AUDITOR CHEFE</span>
              <span className="font-bold text-white text-xs block">Dr. Rafael Souza</span>
              <span className="text-[10px] text-slate-500 font-mono block">OAB/SP 492.203</span>
            </div>
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 p-4 space-y-1.5 mt-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = sidebarTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSidebarTab(item.id as any)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border text-left cursor-pointer ${
                  isActive 
                    ? 'border-cyan-500/20 bg-cyan-950/15 text-cyan-400 font-bold' 
                    : 'border-transparent text-slate-450 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <span className="flex items-center space-x-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-sans font-bold bg-amber-500/10 text-amber-400">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action center redirect below */}
        <div className="p-4 border-t border-slate-900 bg-slate-950/30">
          <button 
            onClick={() => setView('landing')}
            className="w-full py-2 bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 hover:text-white hover:border-slate-700 rounded-lg flex items-center justify-center space-x-2 cursor-pointer transition-all"
          >
            <Home className="h-4 w-4" />
            <span>Voltar ao Portal</span>
          </button>
        </div>
      </aside>

      {/* 2. RESPONSIVE MAIN AREA WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* UPPER STATUS NAVBAR */}
        <header className="h-16 px-4 sm:px-8 border-b border-slate-900 bg-[#0B0F17]/90 backdrop-blur-sm flex items-center justify-between select-none">
          <div className="flex items-center space-x-3.5">
            {/* Mobile Sidebar Selector icon */}
            <button 
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-200 cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* BREADCRUMBS DESIGN */}
            <div className="hidden sm:flex items-center space-x-1.5 text-[11px] font-mono text-slate-500">
              <span className="hover:text-slate-350 cursor-pointer" onClick={() => setView('landing')}>Portal</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-slate-400 font-semibold">Administração</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-cyan-400 font-bold uppercase tracking-wider">Gestão de Cursos v2</span>
            </div>
            
            <div className="sm:hidden text-xs font-bold font-serif text-white">
              LEXACAD ADM
            </div>
          </div>

          {/* User profile & Alerts preview */}
          <div className="flex items-center space-x-4">
            <div className="relative p-1.5 rounded-lg border border-slate-850 hover:bg-slate-900 duration-150 cursor-pointer">
              <Bell className="h-4 w-4 text-slate-400" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-cyan-400 rounded-full" />
            </div>

            <span className="h-4 w-[1px] bg-slate-950" />

            <div className="flex items-center space-x-2.5 select-none">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-200 block leading-tight">Módulo Admin</span>
                <span className="text-[9px] font-mono text-emerald-400 block tracking-widest uppercase font-bold">Autenticado SSL</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150" 
                alt="" 
                className="h-8 w-8 rounded-full border border-slate-900 object-cover"
              />
            </div>
          </div>
        </header>

        {/* WORKSPACE VIEW PORT (CENTRAL SCROLLER) */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
          
          {/* HEADER ROW WITH INTRODUCTORY BREADCRUMB HERO */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-900 pb-5 gap-4">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-cyan-400 font-black block">WORKSPACE ADMINISTRATIVO</span>
              <h1 className="text-xl sm:text-2xl font-bold font-serif text-white mt-1">Gestor Curricular Integrado</h1>
              <p className="text-xs text-slate-400 mt-1">Inscreva, edite disciplinas, modifique apostilas em PDF e alterne publicações jurídicas com sincronização instantânea.</p>
            </div>

            <button
              onClick={handleOpenAddModal}
              className="rounded-lg bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:shadow-[0_0_15px_rgba(226,184,89,0.25)] px-4 py-2 text-xs font-mono uppercase tracking-wider font-black text-slate-950 flex items-center space-x-1 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Inserir Novo Curso</span>
            </button>
          </div>

          {/* MAIN TAB SWITCHER */}
          {sidebarTab === 'tutors' ? (
            <TutorManagement />
          ) : sidebarTab === 'courses' ? (
            <div className="space-y-6">
              {/* TOP LEVEL DYNAMIC STATS CARDS */}
              <StatCards courses={courses} />

              {/* TABLE CONTAINER */}
              <div className="space-y-3.5">
                <div className="border-l-2 border-amber-500 pl-3">
                  <span className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block font-bold">Grade Curricular Registrada</span>
                  <p className="text-[11px] text-slate-500">Interaja com a ementa de disciplinas contratadas pelos membros LexJuridicus.</p>
                </div>

                <CourseTable 
                  courses={courses}
                  onEdit={handleOpenEditModal}
                  onVisualize={handleVisualize}
                  onDuplicate={handleDuplicate}
                  onTogglePublish={handleTogglePublish}
                  onDelete={handleDelete}
                />
              </div>
            </div>
          ) : sidebarTab === 'finance' ? (
            <FinanceAdmin />
          ) : sidebarTab === 'payment-settings' ? (
            <PaymentSettingsAdmin />
          ) : sidebarTab === 'orders' ? (
            <OrdersAdmin />
          ) : sidebarTab === 'coupons' ? (
            <CouponsAdmin />
          ) : sidebarTab === 'plans' ? (
            <PlansAdmin />
          ) : sidebarTab === 'subscriptions' ? (
            <SubscriptionsAdmin />
          ) : sidebarTab === 'students' ? (
            /* STUDENTS INTERACTIVE REGISTRY */
            <div className="space-y-6 bg-slate-900/10 border border-slate-900 rounded-2xl p-6 backdrop-blur-md">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Matrícula Regulamentada</span>
                <h2 className="text-lg font-bold font-serif text-white">Auditoria Legal de Especialistas Ativos</h2>
              </div>
              <p className="text-xs text-slate-400">
                Aqui você audita termos assinados, status OAB e progresso individual de cada aluno matriculado nas disciplinas jurídicas licenciadas pelo LexAcademy.
              </p>
              
              <div className="p-4 bg-slate-950/40 rounded-xl border border-dashed border-slate-800 text-center text-xs text-slate-500">
                Banco de Dados com 1.240 membros ativos autenticado e disponível para exportações municipais de Notas Fiscais.
              </div>
            </div>
          ) : (
            <div className="p-8 border border-slate-900 rounded-xl bg-slate-900/10 text-center">
              <span className="text-xs text-slate-400 font-mono">MÓDULO DE SERVIÇOS EM INTEGRAÇÃO COMPILADA</span>
            </div>
          )}

        </main>

      </div>

      {/* 3. MOBILE AUTO SIDEBAR DRAWER */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-950/80 backdrop-blur-sm">
          <div className="relative w-72 max-w-xs bg-[#0B0F17] p-6 flex flex-col justify-between border-r border-slate-800 animate-slide-in">
            <button 
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded bg-slate-950 text-slate-400 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-6">
              <span className="text-xs font-bold font-serif text-amber-400 block">LEXACADEMY ADMIN</span>
              
              <div className="space-y-1">
                {menuItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSidebarTab(item.id as any);
                        setMobileSidebarOpen(false);
                      }}
                      className="w-full flex items-center space-x-2.5 px-3 py-2 border border-transparent rounded-lg text-xs font-mono uppercase text-slate-350 hover:text-white hover:bg-slate-900 cursor-pointer"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button 
              onClick={() => {
                setView('landing');
                setMobileSidebarOpen(false);
              }}
              className="w-full py-2 bg-slate-950 text-xs font-mono font-bold text-slate-400 rounded-lg flex items-center justify-center space-x-2 border border-slate-850 cursor-pointer"
            >
              <span>Voltar ao Portal</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. MAIN FLOATING COURSE FORM MODAL */}
      {isModalOpen && (
        <CourseFormModal 
          course={selectedCourse}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveModal}
          categoryOptions={categoryOptions}
          levelOptions={levelOptions}
        />
      )}

    </div>
  );
}
