/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { getOrders } from '../../services/paymentService';
import { Order } from '../../types';
import { CreditCard, TrendingUp, DollarSign, Percent, ShieldCheck, Download, RefreshCw, BarChart2, Clock } from 'lucide-react';
import Swal from 'sweetalert2';

export default function FinanceAdmin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [metrics, setMetrics] = useState({
    totalRevenue: 0,
    approvedCount: 0,
    pendingRevenue: 0,
    averageTicket: 0,
    mrrEst: 38600
  });

  useEffect(() => {
    const loadedList = getOrders();
    setOrders(loadedList);

    const approved = loadedList.filter(o => o.status === 'success');
    const totalRevenue = approved.reduce((acc, o) => acc + o.amount, 0);
    const averageTicket = approved.length > 0 ? totalRevenue / approved.length : 0;
    
    const pending = loadedList.filter(o => o.status === 'pending');
    const pendingRevenue = pending.reduce((acc, o) => acc + o.amount, 0);

    setMetrics({
      totalRevenue,
      approvedCount: approved.length,
      pendingRevenue,
      averageTicket,
      mrrEst: approved.length * 125 + 38600 // Simulating addition to MRR
    });
  }, []);

  const handleExportData = () => {
    Swal.fire({
      icon: 'success',
      title: 'Relatório Consolidado',
      text: 'O balancete PDF e o extrato CSV foram chancelados e transmitidos por download simulado.',
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#00D1FF'
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-l-2 border-[#E2B859] pl-3.5 gap-4">
        <div>
          <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block font-bold">
            Conciliação & Faturamento
          </span>
          <h2 className="text-xl font-bold font-serif text-white">Painel de Métricas Financeiras</h2>
          <p className="text-xs text-slate-400 mt-1">
            Controle seu Ticket Médio, MRR consolidado de assinantes recorrentes e receitas líquidas chanceladas.
          </p>
        </div>

        <button
          onClick={handleExportData}
          className="rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-850 duration-150 py-2 px-3.5 text-xs text-slate-250 font-mono font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="h-4 w-4 text-cyan-400" />
          <span>Exportar Balancete</span>
        </button>
      </div>

      {/* MATRIX METRICS BOARD BENTO */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
        
        {/* Approved Revenue Card */}
        <div className="bg-[#0D121F]/40 border border-slate-905 rounded-2xl p-5 space-y-3 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-550">
            <span className="text-[10px] font-mono uppercase tracking-wider block font-semibold">Faturamento Líquido</span>
            <DollarSign className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div>
            <span className="text-2xl font-serif font-bold text-white block">
              R$ {metrics.totalRevenue.toFixed(2)}
            </span>
            <span className="text-[10px] text-emerald-400 block font-mono font-bold mt-1">
              + 14.8% este mês (SSL)
            </span>
          </div>
        </div>

        {/* Dynamic Estimated MRR */}
        <div className="bg-[#0D121F]/40 border border-slate-905 rounded-2xl p-5 space-y-3 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-550">
            <span className="text-[10px] font-mono uppercase tracking-wider block font-semibold">MRR Est. Assinaturas</span>
            <TrendingUp className="h-4.5 w-4.5 text-cyan-400" />
          </div>
          <div>
            <span className="text-2xl font-serif font-bold text-white block">
              R$ {metrics.mrrEst.toFixed(2)}
            </span>
            <span className="text-[10px] text-cyan-450 block font-mono font-bold mt-1">
              Recorrência mensal ativa
            </span>
          </div>
        </div>

        {/* Ticket size */}
        <div className="bg-[#0D121F]/40 border border-slate-905 rounded-2xl p-5 space-y-3 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-550">
            <span className="text-[10px] font-mono uppercase tracking-wider block font-semibold">Ticket Médio de Venda</span>
            <span className="text-xs text-amber-500 font-mono font-bold">AVG</span>
          </div>
          <div>
            <span className="text-2xl font-serif font-bold text-white block">
              R$ {metrics.averageTicket.toFixed(2)}
            </span>
            <span className="text-[10px] text-slate-450 block font-mono mt-1">
              Base: {metrics.approvedCount} matrículas
            </span>
          </div>
        </div>

        {/* Projected accounts */}
        <div className="bg-[#0D121F]/40 border border-slate-905 rounded-2xl p-5 space-y-3 backdrop-blur-sm">
          <div className="flex items-center justify-between text-slate-550">
            <span className="text-[10px] font-mono uppercase tracking-wider block font-semibold">Receitas em Análise / Pendentes</span>
            <Clock className="h-4.5 w-4.5 text-yellow-500" />
          </div>
          <div>
            <span className="text-2xl font-serif font-bold text-[#E2B859] block">
              R$ {metrics.pendingRevenue.toFixed(2)}
            </span>
            <span className="text-[10px] text-yellow-500/80 block font-mono font-bold mt-1 animate-pulse">
              Aguardando Webhooks MP
            </span>
          </div>
        </div>

      </div>

      {/* Visual analytics graphics representation using clean raw visual meters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Split charts channels */}
        <div className="lg:col-span-7 bg-[#0D121F]/30 border border-slate-900 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Desempenho de Vendas Semanais</span>
            <BarChart2 className="h-4.5 w-4.5 text-slate-600" />
          </div>

          <div className="space-y-4 pt-2 select-none text-xs text-slate-400 font-mono">
            {/* Week 4 */}
            <div>
              <div className="flex justify-between mb-1.5">
                <span>Semana 4 (Novas Turmas LGPD)</span>
                <span className="font-bold text-slate-250">R$ 14.800 (Aprovado)</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                <div className="bg-cyan-400 h-full rounded" style={{ width: '85%' }} />
              </div>
            </div>

            {/* Week 3 */}
            <div>
              <div className="flex justify-between mb-1.5">
                <span>Semana 3 (Assinaturas Prime)</span>
                <span className="font-bold text-slate-250">R$ 12.400 (Aprovado)</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                <div className="bg-[#E2B859] h-full rounded" style={{ width: '70%' }} />
              </div>
            </div>

            {/* Week 2 */}
            <div>
              <div className="flex justify-between mb-1.5">
                <span>Semana 2 (DPO & Compliance)</span>
                <span className="font-bold text-slate-250">R$ 9.150 (Aprovado)</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full" style={{ width: '52%' }} />
              </div>
            </div>

            {/* Week 1 */}
            <div>
              <div className="flex justify-between mb-1.5">
                <span>Semana 1 (Avulsos OAB)</span>
                <span className="font-bold text-slate-250">R$ 7.900 (Aprovado)</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                <div className="bg-[#E2B859] h-full rounded-full" style={{ width: '45%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Gateways splitter breakdown */}
        <div className="lg:col-span-5 bg-[#0D121F]/30 border border-slate-900 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider font-bold">Canais de Checkout</span>
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
          </div>

          <div className="space-y-4 pt-2.5 text-xs">
            <div className="flex items-center justify-between p-3.5 bg-slate-950/50 rounded-xl border border-slate-900">
              <div className="flex items-center space-x-2.5">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="font-serif font-bold text-slate-300">Mercado Pago Checkout Pro</span>
              </div>
              <span className="font-mono text-white font-bold">62% das compras</span>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-950/50 rounded-xl border border-slate-900">
              <div className="flex items-center space-x-2.5">
                <div className="h-2 w-2 rounded-full bg-[#23c1ae]" />
                <span className="font-serif font-bold text-slate-300">Pix Instantâneo</span>
              </div>
              <span className="font-mono text-white font-bold">28% das compras</span>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-950/50 rounded-xl border border-slate-900">
              <div className="flex items-center space-x-2.5">
                <div className="h-2 w-2 rounded-full bg-slate-400" />
                <span className="font-serif font-bold text-slate-300">Cartão de Crédito / Outrac</span>
              </div>
              <span className="font-mono text-white font-bold">10% das compras</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
