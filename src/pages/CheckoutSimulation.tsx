/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useEad } from '../context/EadContext';
import { getPaymentStatus, updateOrderStatus, getPlans } from '../services/paymentService';
import { ShieldCheck, Lock, AlertTriangle, CheckCircle, CreditCard, QrCode, FileText, ArrowRight, CornerDownLeft, Activity } from 'lucide-react';
import Swal from 'sweetalert2';

export default function CheckoutSimulation() {
  const { currentUser, setView, courses, showToast } = useEad();
  const [params, setParams] = useState<{ orderId: string; amount: number; title: string; method: string } | null>(null);
  const [simulationStep, setSimulationStep] = useState<'gateway' | 'result'>('gateway');
  const [finalStatus, setFinalStatus] = useState<'success' | 'refused' | 'pending' | 'cancelled' | null>(null);

  useEffect(() => {
    // Parse order parameters from the current payment simulation or URL search
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId') || `PED-${Math.floor(Math.random() * 8999) + 1000}`;
    const amount = Number(urlParams.get('amount')) || 299.90;
    const title = urlParams.get('title') || 'Formação Premium LexPass';
    const method = urlParams.get('method') || 'mercadopago';

    setParams({ orderId, amount, title, method });
  }, []);

  if (!params) {
    return (
      <div className="min-h-screen bg-[#0A0C10] flex items-center justify-center text-slate-400 font-mono text-xs">
        Carregando simulador de gateway seguro...
      </div>
    );
  }

  const handleSimulateAction = (status: 'success' | 'refused' | 'pending' | 'cancelled') => {
    setFinalStatus(status);
    
    // 1. Update the order in local database
    let explanation = '';
    if (status === 'success') {
      explanation = 'Pagamento aprovado via Webhook Mercado Pago. Canal SSL homologado.';
    } else if (status === 'refused') {
      explanation = 'Transação recusada por insuficiência de limite de liquidez.';
    } else if (status === 'pending') {
      explanation = 'Aguardando compensação do boleto / análise de prevenção cadastral antifraude.';
    } else if (status === 'cancelled') {
      explanation = 'Cancelado de forma voluntária pelo aluno pagador.';
    }

    updateOrderStatus(params.orderId, status, explanation);

    // 2. If approved, unlock course access for the student!
    if (status === 'success' && currentUser) {
      // Find what courses to unlock
      let coursesToUnlock: string[] = [];
      const planList = getPlans();
      const matchedPlan = planList.find(p => p.name === params.title);

      if (matchedPlan) {
        coursesToUnlock = matchedPlan.includedCourses;
      } else {
        // Find which course has this title
        const matchedCourse = courses.find(c => c.title === params.title);
        if (matchedCourse) {
          coursesToUnlock = [matchedCourse.id];
        } else {
          // Fallback, unlock first active course
          if (courses.length > 0) {
            coursesToUnlock = [courses[0].id];
          }
        }
      }

      // Append newly unlocked courses to currentUser
      const currentEnrolled = currentUser.enrolledCourses || [];
      const newEnrolled = Array.from(new Set([...currentEnrolled, ...coursesToUnlock]));
      currentUser.enrolledCourses = newEnrolled;
      
      // Persist in mock data as well (handled by context and local state updates)
      showToast(`Acesso aos cursos do item "${params.title}" liberado!`, 'success');
    }

    setSimulationStep('result');

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: status === 'success' ? 'success' : status === 'refused' ? 'error' : 'info',
      title: `Notificação webhook: ${status.toUpperCase()}`,
      showConfirmButton: false,
      timer: 2500,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const currentMethodLabel = () => {
    switch (params.method) {
      case 'pix': return 'Pix Instantâneo';
      case 'credit_card': return 'Cartão de Crédito';
      case 'boleto': return 'Boleto Bancário';
      default: return 'Mercado Pago Checkout Pro';
    }
  };

  return (
    <div className="min-h-screen bg-[#070A0F] text-slate-100 flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950 font-sans">
      
      {/* Visual Sandbox Header */}
      <nav className="border-b border-yellow-500/20 bg-yellow-500/5 px-4 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2 select-none">
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-yellow-500 animate-ping" />
          <span className="font-mono text-yellow-500 font-bold uppercase tracking-wider">
            [Ambiente de Testes] Mercado Pago Sandbox v2.4
          </span>
        </div>
        <div className="text-slate-400 font-mono text-[11px] sm:text-right">
          Conexão SSL Segura: <strong className="text-emerald-400 uppercase">Simulação Segura Ativa</strong>
        </div>
      </nav>

      {/* Main Container */}
      <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 flex flex-col justify-center items-center">
        {simulationStep === 'gateway' ? (
          <div className="w-full bg-[#0D131F]/90 border border-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
            {/* Ambient Background decoration */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Platform Brand */}
            <div className="flex items-center justify-between border-b border-slate-850 pb-6 mb-8 gap-4 flex-wrap">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/10">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider block font-mono">Gateway Licenciado</span>
                  <h2 className="text-base font-black text-white font-sans flex items-center">
                    Mercado Pago <span className="ml-1.5 px-2 py-0.5 rounded-full text-[9px] bg-slate-900 border border-slate-800 text-slate-400">Checkout Pro</span>
                  </h2>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-slate-500 uppercase block font-mono">ID do Pedido</span>
                <span className="text-sm font-mono font-bold text-cyan-400">{params.orderId}</span>
              </div>
            </div>

            {/* Summary details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-5 bg-slate-950/40 rounded-2xl border border-slate-850 space-y-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block font-mono">Especificação do Item</span>
                <div className="text-sm font-serif font-semibold text-white leading-tight">
                  {params.title}
                </div>
                <div className="text-xs text-slate-400 leading-relaxed font-sans">
                  Licença educacional de capacitação jurídica continuada na LexJuridicus Academy.
                </div>
              </div>

              <div className="p-5 bg-slate-950/40 rounded-2xl border border-slate-850 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block font-mono">Método e Tributo</span>
                  <span className="text-xs font-semibold text-slate-300 block mt-1">
                    {currentMethodLabel()}
                  </span>
                </div>
                <div className="pt-4 border-t border-slate-850/50 mt-4 flex items-baseline justify-between select-none">
                  <span className="text-xs font-medium text-slate-400">Preço Homologado:</span>
                  <span className="text-xl sm:text-2xl font-serif font-black text-white">
                    R$ {params.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Action triggers */}
            <div className="space-y-4">
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-center">
                <p className="text-xs text-yellow-400 leading-relaxed font-sans">
                  <strong>Aviso de Simulação:</strong> Este painel replica a experiência do usuário final no Mercado Pago. Como engenharia de antecipação do Spring Boot, clique nos gatilhos abaixo para disparar o webhook de notificação fictício.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleSimulateAction('success')}
                  className="p-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-bold text-xs text-slate-950 flex items-center justify-center space-x-1.5 transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)] cursor-pointer"
                >
                  <CheckCircle className="h-4.5 w-4.5" />
                  <span>Aprovar Pagamento (Sucesso)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateAction('refused')}
                  className="p-3.5 rounded-xl bg-rose-500 hover:bg-rose-600 font-bold text-xs text-slate-950 flex items-center justify-center space-x-1.5 transition-all shadow-[0_0_15px_rgba(244,63,94,0.15)] cursor-pointer"
                >
                  <AlertTriangle className="h-4.5 w-4.5" />
                  <span>Recusar Transação (Erro)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateAction('pending')}
                  className="p-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-xs text-slate-950 flex items-center justify-center space-x-1.5 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] cursor-pointer"
                >
                  <Activity className="h-4.5 w-4.5" />
                  <span>Pendente (Boleto / Análise)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateAction('cancelled')}
                  className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs text-center flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <CornerDownLeft className="h-4.5 w-4.5" />
                  <span>Cancelar e Sair</span>
                </button>
              </div>
            </div>

            {/* Extra security icons */}
            <div className="mt-8 pt-6 border-t border-slate-850 flex items-center justify-between flex-wrap gap-4 text-xs text-slate-500 font-mono">
              <span className="flex items-center">
                <Lock className="h-3.5 w-3.5 mr-1.5 text-emerald-500" /> Criptografia de ponta a ponta
              </span>
              <span>PCI-DSS Nível 1 Certificado</span>
            </div>
          </div>
        ) : (
          /* RESULT DISPLAY VIEW - REDIRECT TO MAIN OUTLET */
          <div className="w-full max-w-xl bg-[#0D131F] border border-slate-900 rounded-3xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            
            {/* Visual indicators */}
            <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center border bg-slate-950">
              {finalStatus === 'success' ? (
                <div className="h-10 w-10 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-lg font-bold">✓</div>
              ) : finalStatus === 'refused' ? (
                <div className="h-10 w-10 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center text-lg font-bold">✗</div>
              ) : finalStatus === 'pending' ? (
                <div className="h-10 w-10 rounded-full bg-yellow-500/15 text-yellow-400 flex items-center justify-center text-lg font-bold">!</div>
              ) : (
                <div className="h-10 w-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-lg font-bold">←</div>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider font-mono block">Status de Retorno Processado</span>
              <h3 className="text-xl font-serif font-bold text-white">
                {finalStatus === 'success' && 'Pagamento Aprovado!'}
                {finalStatus === 'refused' && 'Pagamento Recusado'}
                {finalStatus === 'pending' && 'Pagamento Pendente / Em Análise'}
                {finalStatus === 'cancelled' && 'Transação Cancelada'}
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                {finalStatus === 'success' && 'Chancela validada eletronicamente. Seu módulo de ensino e plano premium já foram liberados e ativados no dashboard.'}
                {finalStatus === 'refused' && 'Não foi possível autorizar a transação junto à administradora financeira. Revise seu limite ou selecione Pix.'}
                {finalStatus === 'pending' && 'Transação registrada em análise ou pendente de compensação em ambiente de homologação.'}
                {finalStatus === 'cancelled' && 'O processo foi suspenso com segurança. Nenhuma taxa simulada foi faturada.'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-850 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setView(finalStatus === 'success' ? 'student-dashboard' : 'checkout')}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center space-x-1.5 cursor-pointer transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]"
              >
                <span>{finalStatus === 'success' ? 'Acessar meus Cursos' : 'Voltar ao Checkout'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setView('student-dashboard')}
                className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-xs flex items-center justify-center space-x-1.5 cursor-pointer hover:bg-slate-850 transition-all"
              >
                <span>Ir para o Dashboard Geral</span>
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Embedded footer */}
      <footer className="py-4 border-t border-slate-900 text-center text-[10px] text-slate-500 font-mono select-none uppercase">
        Spring Boot Rest API endpoints configurados: POST /api/payments/mercadopago/webhook
      </footer>

    </div>
  );
}
