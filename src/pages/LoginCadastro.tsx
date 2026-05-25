import React, { useState } from 'react';
import { useEad } from '../context/EadContext';
import { ShieldCheck, Scale, KeyRound, Mail, User, Eye, EyeOff, Gavel, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function LoginCadastro() {
  const { login, register, showToast, setView } = useEad();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [showRecover, setShowRecover] = useState(false);

  // States
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [recoverEmail, setRecoverEmail] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Por favor, informe um endereço de e-mail.', 'error');
      return;
    }
    const success = login(email, role);
    if (!success) {
      showToast('Erro de autenticação para o papel selecionado.', 'error');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Preencha todos os campos obrigatórios.', 'error');
      return;
    }
    register(name, email, role);
  };

  const handleRecoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoverEmail) {
      showToast('Digite seu e-mail registrado.', 'error');
      return;
    }
    showToast(`Instruções de redefinição enviadas para ${recoverEmail}. Verifique sua caixa de entrada.`, 'info');
    setShowRecover(false);
  };

  // Quick filler helper
  const fillCredentialsAndLogin = (eMailStr: string, userRole: 'student' | 'admin') => {
    setEmail(eMailStr);
    setPassword('******');
    setRole(userRole);
    // instant logging
    setTimeout(() => {
      login(eMailStr, userRole);
    }, 200);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-950 px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.03),transparent_40%)] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 max-w-5xl w-full border border-slate-900 rounded-2xl overflow-hidden bg-slate-950 shadow-2xl relative z-10">
        
        {/* Editorial Side panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 p-8 flex flex-col justify-between border-r border-slate-900">
          <div>
            <div className="flex items-center space-x-2 text-amber-500 font-sans font-bold">
              <Scale className="h-5 w-5" />
              <span className="text-sm tracking-widest uppercase">LexAcademy Vault</span>
            </div>
            
            <h2 className="text-2xl font-bold font-sans text-white mt-8 leading-tight">
              Acesso Restrito ao Ecossistema Digital
            </h2>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              Inicie sua jornada nas trilhas normativas de dados, investigação cibernética e compliance digital. Todos os acessos são monitorados em conformidade com as diretivas de cibersegurança do portal.
            </p>
          </div>

          {/* Quick Mock Access Panel (Super Developer Friendly) */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-amber-500 block mb-3">
              Credenciais Rápidas de Teste
            </span>
            <div className="space-y-2.5">
              <button
                onClick={() => fillCredentialsAndLogin('lucas.ribeiro@adv.oab.br', 'student')}
                className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-900 text-left transition-colors text-xs"
              >
                <div>
                  <span className="text-white font-semibold block">Dr. Lucas Ribeiro (Aluno)</span>
                  <span className="text-[10px] text-slate-500 font-mono">lucas.ribeiro@adv.oab.br</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-amber-500" />
              </button>

              <button
                onClick={() => fillCredentialsAndLogin('paulo.alb@lexlaw.com.br', 'admin')}
                className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-900 text-left transition-colors text-xs"
              >
                <div>
                  <span className="text-white font-semibold block">Dr. Paulo (Administrador)</span>
                  <span className="text-[10px] text-slate-500 font-mono">paulo.alb@lexlaw.com.br</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Panel Forms */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          {showRecover ? (
            /* Recover Form */
            <div>
              <h3 className="text-xl font-bold text-white font-sans">Recuperação de Credenciais</h3>
              <p className="text-xs text-slate-400 mt-2">Informe seu e-mail institucional OAB ou profissional. Enviaremos as instruções de chave criptográfica para redefinir sua senha.</p>
              
              <form onSubmit={handleRecoverSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 font-bold">E-mail Cadastrado</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input 
                      type="email" 
                      required
                      placeholder="seu.nome@adv.oab.br"
                      value={recoverEmail}
                      onChange={(e) => setRecoverEmail(e.target.value)}
                      className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowRecover(false)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Voltar para o Login
                  </button>
                  <button 
                    type="submit" 
                    className="rounded-lg bg-amber-400 hover:bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors"
                  >
                    Enviar Link de Chave
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Login & Register Tabs view */
            <div>
              {/* Tabs */}
              <div className="flex border-b border-slate-900 mb-6">
                <button 
                  onClick={() => setActiveTab('login')}
                  className={`pb-3 pr-6 text-sm font-bold tracking-wider relative transition-colors ${activeTab === 'login' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  login
                  {activeTab === 'login' && <div className="absolute bottom-0 left-0 right-6 h-0.5 bg-amber-400" />}
                </button>
                <button 
                  onClick={() => setActiveTab('register')}
                  className={`pb-3 px-6 text-sm font-bold tracking-wider relative transition-colors ${activeTab === 'register' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  cadastro
                  {activeTab === 'register' && <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-amber-400" />}
                </button>
              </div>

              {/* Account Role Selector */}
              <div className="mb-6">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2 font-bold">Papel Profissional</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button"
                    onClick={() => setRole('student')}
                    className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${role === 'student' ? 'border-amber-500/40 bg-amber-500/5 text-amber-400' : 'border-slate-900 bg-slate-950 text-slate-400 hover:text-white'}`}
                  >
                    <Gavel className="h-3.5 w-3.5" />
                    <span>Estudante / Especialista</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${role === 'admin' ? 'border-cyan-500/40 bg-cyan-500/5 text-cyan-400' : 'border-slate-900 bg-slate-950 text-slate-400 hover:text-white'}`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Coordenador Acadêmico</span>
                  </button>
                </div>
              </div>

              {activeTab === 'login' ? (
                /* Login Form */
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 font-bold">Endereço de E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        placeholder="seu.nome@adv.oab.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Código de Acesso (Senha)</label>
                      <button 
                        type="button" 
                        onClick={() => setShowRecover(true)}
                        className="text-[10px] text-amber-400 hover:text-amber-300 font-sans"
                      >
                        Esqueci?
                      </button>
                    </div>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-10 text-xs text-white outline-none transition-colors"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full mt-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:scale-[1.01] transition-all py-2.5 text-xs font-bold text-slate-950 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Liberar Acesso Acadêmico</span>
                  </button>
                </form>
              ) : (
                /* Register Form */
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 font-bold">Nome Completo</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        type="text" 
                        required
                        placeholder="Dr. Alexandre Costa"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 font-bold">E-mail Corporativo ou OAB</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        placeholder="nome@lexlaw.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 font-bold">Criar Senha Segura</label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 focus:border-amber-500/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Ao registrar sua assinatura livre, concorda com a retenção de dados cadastrais mínimos conforme artigo 7º, V da LGPD para fins escolares e contratação livre de serviços.
                  </p>

                  <button 
                    type="submit" 
                    className="w-full mt-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:scale-[1.01] transition-all py-2.5 text-xs font-bold text-slate-950 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Confirmar Registro Técnico</span>
                  </button>
                </form>
              )}

              {/* Social Login Visual Preparation */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-900" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-950 px-3.5 text-[9px] font-mono text-slate-500 tracking-widest">Ou Acessar via OAB Card</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <button 
                  type="button" 
                  onClick={() => {
                    setEmail('dr.albuquerque@adv.oab.br');
                    showToast('Assinatura digital padrão OAB detectada', 'legal');
                  }}
                  className="flex items-center justify-center space-x-2 rounded-xl border border-slate-900 bg-slate-950 hover:bg-slate-900 hover:text-white py-2.5 text-xs font-semibold text-slate-400 transition-colors pointer-events-auto"
                >
                  <Gavel className="h-4 w-4 text-amber-500" />
                  <span>OAB Federal Login</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    setEmail('pericia@federal.gov.br');
                    showToast('Assinatura Gov.br detectada', 'legal');
                  }}
                  className="flex items-center justify-center space-x-2 rounded-xl border border-slate-900 bg-slate-950 hover:bg-slate-900 hover:text-white py-2.5 text-xs font-semibold text-slate-400 transition-colors pointer-events-auto"
                >
                  <span className="text-amber-500 text-xs font-bold">Gov.br</span>
                  <span>Chave Única</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
