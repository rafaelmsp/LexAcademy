/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { getOrders, getPlans } from '../../services/paymentService';
import { Order, Plan } from '../../types';
import { Users, Shield, RefreshCw, Layers, Calendar, CheckSquare, Settings, AlertTriangle, Sparkles } from 'lucide-react';
import Swal from 'sweetalert2';

export default function SubscriptionsAdmin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [activeSubs, setActiveSubs] = useState<any[]>([]);

  useEffect(() => {
    const loadedOrders = getOrders();
    const loadedPlans = getPlans();
    setOrders(loadedOrders);
    setPlans(loadedPlans);

    // Filter success orders that match Monthly/Annual plans to represent simulated subscription logs
    const planNamesSet = new Set(loadedPlans.map(p => p.name));
    
    // Find all successful orders matching defined Plans
    const successfulPlanted = loadedOrders.filter(o => 
      o.status === 'success' && 
      (o.itemTitle.includes('Assinatura') || o.itemTitle.includes('Anual') || pNameMatches(o.itemTitle, loadedPlans))
    );

    const subscriptionList = successfulPlanted.map((order, index) => {
      // Find matching plan details
      const planDetail = loadedPlans.find(plan => plan.name === order.itemTitle) || loadedPlans[0];
      
      return {
        id: `SUB-${10293 + index}`,
        studentName: order.studentName,
        studentEmail: order.studentEmail,
        planTitle: order.itemTitle,
        price: order.amount,
        billingCycle: planDetail.type === 'annual' ? 'Anual' : 'Mensal',
        status: planDetail.status === 'active' ? 'Ativo' : 'Pausado',
        trialStatus: planDetail.trialDays > 0 ? `${planDetail.trialDays} dias trial` : 'Acesso imediato',
        joinedAt: order.date,
        nextBilling: planDetail.type === 'annual' ? '24/05/2027' : '24/06/2026',
        autoRenew: planDetail.autoRenew
      };
    });

    setActiveSubs(subscriptionList);
  }, []);

  const pNameMatches = (itemTitle: string, loadedPlans: Plan[]) => {
    return loadedPlans.some(p => p.name === itemTitle);
  };

  const handleToggleAutoRenew = (subId: string, current: boolean) => {
    const updated = activeSubs.map(s => s.id === subId ? { ...s, autoRenew: !current } : s);
    setActiveSubs(updated);

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: !current ? 'Renovação automática ATIVADA' : 'Renovação automática CANCELADA',
      showConfirmButton: false,
      timer: 2000,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const handlePauseSubscription = (sub: any) => {
    Swal.fire({
      title: 'Pausar Cobrança?',
      text: `Deseja suspender temporariamente os faturamentos recorrentes de ${sub.studentName}? O acesso continuará vigente até ${sub.nextBilling}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#E2B859',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, pausar faturamento',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = activeSubs.map(s => s.id === sub.id ? { ...s, status: 'Pausado' } : s);
        setActiveSubs(updated);
        Swal.fire('Suspenso', 'A assinatura recorrente foi pausada no Mercado Pago simuladamente.', 'success');
      }
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-l-2 border-cyan-400 pl-3.5 gap-4">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
            Recorrência & Contratos de Alunos
          </span>
          <h2 className="text-xl font-bold font-serif text-white">Chancelaria de Assinaturas Ativas</h2>
          <p className="text-xs text-slate-400 mt-1">
            Supervisione faturamentos recorrentes e contratos com renovação mensal ou anual processados via Mercado Pago.
          </p>
        </div>
      </div>

      {/* MATRIX STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 select-none">
        <div className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl">
          <span className="text-[9px] font-mono text-slate-500 uppercase block">Membros Assinantes SaaS</span>
          <span className="text-xl font-bold text-white block mt-1">{activeSubs.length} Alunos</span>
        </div>
        <div className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl">
          <span className="text-[9px] font-mono text-slate-500 uppercase block">Ticket Recorrente Estimado</span>
          <span className="text-xl font-bold text-cyan-400 block mt-1">
            R$ {activeSubs.reduce((acc, item) => acc + item.price, 0).toFixed(2)} / mês
          </span>
        </div>
        <div className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl">
          <span className="text-[9px] font-mono text-slate-500 uppercase block">Taxa de Renovação Ativa</span>
          <span className="text-xl font-bold text-[#E2B859] block mt-1">100% de Retenção (MOCK)</span>
        </div>
      </div>

      {/* RECURRING LOGS DATABASE TABLE */}
      <div className="bg-[#0B0F17] border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 font-mono text-slate-500 border-b border-slate-900 select-none">
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Assinatura ID</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Assinante</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Plano SaaS</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Cobrança líquida</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Sequência</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Próximo Débito</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Status</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Controles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900">
              {activeSubs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-550 font-mono">
                    Nenhuma assinatura recorrente registrada para alunos ativos no momento.
                  </td>
                </tr>
              ) : (
                activeSubs.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-cyan-400 select-all">
                      {sub.id}
                    </td>
                    <td className="p-4">
                      <div>
                        <span className="font-bold text-white block leading-tight">{sub.studentName}</span>
                        <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{sub.studentEmail}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-350 font-serif">
                      {sub.planTitle}
                    </td>
                    <td className="p-4 font-mono font-bold text-white">
                      R$ {sub.price.toFixed(2)}
                    </td>
                    <td className="p-4 font-mono text-slate-450">
                      {sub.billingCycle}
                    </td>
                    <td className="p-4 font-mono text-slate-450">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-550" />
                        {sub.nextBilling}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${
                        sub.status === 'Ativo' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-950' 
                          : 'bg-yellow-500/10 text-yellow-400 border border-yellow-950'
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center space-x-2.5">
                        <button
                          type="button"
                          onClick={() => handleToggleAutoRenew(sub.id, sub.autoRenew)}
                          className={`px-2 py-1 rounded text-[9px] font-mono font-bold border transition-colors cursor-pointer ${
                            sub.autoRenew 
                              ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' 
                              : 'border-slate-850 bg-slate-950 text-slate-550'
                          }`}
                          title="Alternar renovação automática"
                        >
                          {sub.autoRenew ? 'Renovável' : 'Cancelada'}
                        </button>

                        {sub.status === 'Ativo' && (
                          <button
                            type="button"
                            onClick={() => handlePauseSubscription(sub)}
                            className="px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 rounded font-mono text-[9px] font-medium text-rose-400 transition-colors"
                          >
                            Pausar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-950/20 border-t border-slate-900 text-[10px] text-slate-500 font-mono font-medium leading-relaxed uppercase">
          Spring Boot Rest Controllers for recurrences triggers: POST /api/payments/mercadopago/subscriptions
        </div>
      </div>

    </div>
  );
}
