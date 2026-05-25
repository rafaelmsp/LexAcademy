import { useState } from 'react';
import { useEad } from '../context/EadContext';
import { 
  ShieldAlert, 
  LogOut, 
  BookOpen, 
  Award, 
  LayoutDashboard, 
  ShoppingCart, 
  Bell, 
  Sparkles, 
  Menu, 
  X, 
  Scale, 
  Fingerprint, 
  CreditCard 
} from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../data/mockData';

export default function Header() {
  const { currentUser, logout, currentView, setView, cart, showToast } = useEad();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      showToast('Seu carrinho está vazio no momento.', 'info');
      return;
    }
    setView('checkout');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/85 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo - Technological-Juridical Lawtech Look */}
        <div 
          onClick={() => setView('landing')} 
          className="flex cursor-pointer items-center space-x-2.5 group"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 transition-transform group-hover:scale-105">
            <Scale className="h-5 w-5 text-amber-400 group-hover:text-cyan-400 transition-colors" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-amber-400 sm:text-xl font-serif">
              LEX<span className="text-white">ACADEMY</span>
            </span>
            <div className="hidden sm:block text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-bold">
              LAWTECH SYSTEM • v2.4
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {currentUser ? (
            // Authenticated Navigation
            <>
              {currentUser.role === 'admin' ? (
                <>
                  <button 
                    onClick={() => setView('admin-dashboard')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'admin-dashboard' 
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <ShieldAlert className="h-4 w-4" />
                    <span>Painel Admin</span>
                  </button>
                  <button 
                    onClick={() => setView('course-explorer')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'course-explorer' 
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Grade Curricular</span>
                  </button>
                </>
              ) : currentUser.role === 'tutor' ? (
                <>
                  <button 
                    onClick={() => setView('tutor-dashboard')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'tutor-dashboard' 
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <Scale className="h-4 w-4 text-cyan-400" />
                    <span>Painel Tutor</span>
                  </button>
                  <button 
                    onClick={() => setView('course-explorer')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'course-explorer' 
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Grade Curricular</span>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setView('student-dashboard')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'student-dashboard' || currentView === 'course-player'
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Minha Sala</span>
                  </button>
                  <button 
                    onClick={() => setView('course-explorer')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentView === 'course-explorer' 
                        ? 'text-amber-400 bg-slate-900/60' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/30'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Explorar Cursos</span>
                  </button>
                </>
              )}
            </>
          ) : (
            // Public Navigation
            <>
              <button 
                onClick={() => setView('landing')}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Início
              </button>
              <button 
                onClick={() => setView('course-explorer')}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Cursos Lawtech
              </button>
              <a 
                href="#diferenciais" 
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                onClick={(e) => {
                  if (currentView !== 'landing') {
                    e.preventDefault();
                    setView('landing');
                    setTimeout(() => {
                      document.getElementById('diferenciais')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
              >
                Diferenciais
              </a>
              <a 
                href="#planos" 
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                onClick={(e) => {
                  if (currentView !== 'landing') {
                    e.preventDefault();
                    setView('landing');
                    setTimeout(() => {
                      document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
              >
                Planos
              </a>
            </>
          )}
        </nav>

        {/* Right Section Controls - Cart, notifications & Profile */}
        <div className="flex items-center space-x-3">
          
          {/* OAB/ANPD Lawtech Bulletins / Notification center */}
          {currentUser && (
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-900/50 rounded-lg transition-colors"
                title="Avisos Regulatórios & ANPD"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 rounded-xl border border-slate-800 bg-slate-950 p-3 shadow-xl ring-1 ring-black/5 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1">
                      <Fingerprint className="h-3.5 w-3.5" /> Avisos da Coordenação
                    </span>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-500 hover:text-white text-xs"
                    >
                      Fechar
                    </button>
                  </div>
                  <div className="mt-2 space-y-2.5">
                    {MOCK_NOTIFICATIONS.map((not) => (
                      <div key={not.id} className="text-xs p-2 rounded bg-slate-900/40 hover:bg-slate-900/80 transition-colors">
                        <p className="text-slate-300">{not.text}</p>
                        <span className="text-[10px] text-slate-500 mt-1 block">{not.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Checkout Shopping Cart Indicator */}
          {(!currentUser || currentUser.role === 'student') && (
            <button 
              onClick={handleCheckoutClick}
              className="relative p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900/50 rounded-lg transition-colors"
              title="Acessar Matrícula / Carrinho"
            >
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-white">
                  {cart.length}
                </span>
              )}
            </button>
          )}

          {/* User Profile / Login Social Layout Trigger */}
          {currentUser ? (
            <div className="flex items-center space-x-3 pl-3 border-l border-slate-800">
              <div className="hidden lg:flex flex-col items-end text-right">
                <span className="text-xs font-semibold text-white max-w-[120px] truncate">{currentUser.name}</span>
                <span className="text-[10px] text-amber-400 tracking-wide font-mono uppercase">
                  {currentUser.role === 'admin' ? 'Coordenador ADM' : currentUser.role === 'tutor' ? 'Tutor Pedagógico' : 'Especialista'}
                </span>
              </div>
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="h-9 w-9 rounded-full object-cover border border-amber-500/30 shadow-md shadow-amber-500/10"
              />
              <button 
                onClick={logout}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-900/50 rounded-lg transition-colors"
                title="Desconectar do LEXACADEMY"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setView('login')}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Acessar Conta
              </button>
              <button 
                onClick={() => setView('login')}
                className="relative group overflow-hidden px-4 py-1.5 text-xs font-semibold text-slate-950 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 transition-all hover:shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <Sparkles className="h-3 w-3" />
                  <span>Inscrever-se</span>
                </span>
              </button>
            </div>
          )}

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg"
          >
            {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-slate-900 bg-slate-950/95 p-4 space-y-3 shadow-2xl z-50">
          {currentUser ? (
            <>
              {currentUser.role === 'admin' ? (
                <>
                  <button 
                    onClick={() => { setView('admin-dashboard'); setShowMobileMenu(false); }}
                    className="flex w-full items-center space-x-2 p-2 rounded-lg text-slate-200 hover:bg-slate-900 text-sm font-medium"
                  >
                    <ShieldAlert className="h-4 w-4 text-amber-400" />
                    <span>Painel Administrativo</span>
                  </button>
                  <button 
                    onClick={() => { setView('course-explorer'); setShowMobileMenu(false); }}
                    className="flex w-full items-center space-x-2 p-2 rounded-lg text-slate-200 hover:bg-slate-900 text-sm font-medium"
                  >
                    <BookOpen className="h-4 w-4 text-amber-400" />
                    <span>Grade Curricular</span>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => { setView('student-dashboard'); setShowMobileMenu(false); }}
                    className="flex w-full items-center space-x-2 p-2 rounded-lg text-slate-200 hover:bg-slate-900 text-sm font-medium"
                  >
                    <LayoutDashboard className="h-4 w-4 text-amber-400" />
                    <span>Minha Sala de Aula</span>
                  </button>
                  <button 
                    onClick={() => { setView('course-explorer'); setShowMobileMenu(false); }}
                    className="flex w-full items-center space-x-2 p-2 rounded-lg text-slate-200 hover:bg-slate-900 text-sm font-medium"
                  >
                    <BookOpen className="h-4 w-4 text-amber-400" />
                    <span>Explorar Cursos</span>
                  </button>
                </>
              )}
              <div className="pt-2 border-t border-slate-900">
                <button 
                  onClick={() => { logout(); setShowMobileMenu(false); }}
                  className="flex w-full items-center space-x-2 p-2 rounded-lg text-red-400 hover:bg-red-950/20 text-sm font-medium"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sair do LEXACADEMY</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <button 
                onClick={() => { setView('landing'); setShowMobileMenu(false); }}
                className="flex w-full p-2 text-slate-300 hover:text-white text-sm font-medium"
              >
                Início
              </button>
              <button 
                onClick={() => { setView('course-explorer'); setShowMobileMenu(false); }}
                className="flex w-full p-2 text-slate-300 hover:text-white text-sm font-medium"
              >
                Cursos Lawtech
              </button>
              <button 
                onClick={() => { setView('login'); setShowMobileMenu(false); }}
                className="flex w-full items-center justify-center py-2.5 rounded-lg border border-slate-800 text-slate-300 text-sm font-semibold"
              >
                Entrar
              </button>
              <button 
                onClick={() => { setView('login'); setShowMobileMenu(false); }}
                className="flex w-full items-center justify-center py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-sm font-semibold"
              >
                Criar Conta Grátis
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
