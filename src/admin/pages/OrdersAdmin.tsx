/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { getOrders, saveOrders, updateOrderStatus, getPlans } from '../../services/paymentService';
import { useEad } from '../../context/EadContext';
import { Order, PaymentLog } from '../../types';
import { 
  Plus, 
  Search, 
  Eye, 
  Mail, 
  CheckCircle, 
  XSquare, 
  History, 
  Trash2, 
  Info,
  Clock, 
  AlertTriangle, 
  ShieldCheck,
  Check,
  ChevronDown
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function OrdersAdmin() {
  const { currentUser, courses, showToast } = useEad();
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  
  // Selected order for trace log modals
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const handleUpdateStatus = (orderId: string, newStatus: Order['status'], explanation?: string) => {
    const updated = updateOrderStatus(orderId, newStatus, explanation);
    if (!updated) return;

    // Refresh display
    const refreshed = getOrders();
    setOrders(refreshed);

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(refreshed.find(o => o.id === orderId) || null);
    }

    Swal.fire({
      icon: 'success',
      title: 'Status Modificado',
      text: `O status da ordem ${orderId} foi alterado para [${newStatus.toUpperCase()}] com sucesso.`,
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#00D1FF'
    });
  };

  const handleLiberarAcessoManualmente = (order: Order) => {
    // Lock guard
    if (order.status === 'success') {
      showToast('Acesso já está liberado!', 'info');
      return;
    }

    Swal.fire({
      title: 'Chancela Pedagógica Manual',
      text: `Deseja chancelar e liberar manualmente os cursos do item "${order.itemTitle}" para ${order.studentName}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10B981',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, homologar acesso',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        // 1. Update order state
        handleUpdateStatus(order.id, 'success', 'Acesso homologado de forma manual pela chancelaria administrativa.');

        // 2. If it is the current student, unlock instantly!
        if (currentUser && currentUser.email === order.studentEmail) {
          let coursesToUnlock: string[] = [];
          const matchedPlan = getPlans().find(p => p.name === order.itemTitle);

          if (matchedPlan) {
            coursesToUnlock = matchedPlan.includedCourses;
          } else {
            const matchedCourse = courses.find(c => c.title === order.itemTitle);
            if (matchedCourse) {
              coursesToUnlock = [matchedCourse.id];
            } else if (courses.length > 0) {
              coursesToUnlock = [courses[0].id];
            }
          }

          currentUser.enrolledCourses = Array.from(new Set([...currentUser.enrolledCourses, ...coursesToUnlock]));
          showToast('Curso ativado no seu perfil de testes!', 'success');
        }
      }
    });
  };

  const handleReenviarConfirmacao = (order: Order) => {
    Swal.fire({
      title: 'Reenviar Fatura de Matrícula',
      text: `Deseja reenviar a notificação de status "${order.status.toUpperCase()}" para o endereço ${order.studentEmail}?`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#00D1FF',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Disparar Email',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.showLoading();
        setTimeout(() => {
          Swal.fire({
            icon: 'success',
            title: 'Notificação Enviada!',
            text: `Protocolo SMTP transmitido chancelado para o e-mail do aluno pagador.`,
            background: '#0B0F19',
            color: '#F8FAFC',
            confirmButtonColor: '#10B981'
          });
        }, 1000);
      }
    });
  };

  const handleCancelarPedido = (order: Order) => {
    if (order.status === 'cancelled') {
      showToast('Estorno já efetuado!', 'info');
      return;
    }

    Swal.fire({
      title: 'Suspender Cobrança?',
      text: `Tem certeza de que deseja invalidar o pedido ${order.id}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Invalidar Pedido',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        handleUpdateStatus(order.id, 'cancelled', 'Suspenso/Cancelado manualmente pelo console de auditoria.');
      }
    });
  };

  // Filter criteria search
  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.studentName.toLowerCase().includes(search.toLowerCase()) ||
    o.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
    o.itemTitle.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'success':
        return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-900/50 px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase">Aprovado</span>;
      case 'pending':
        return <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-900/50 px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase">Pendente</span>;
      case 'refused':
        return <span className="bg-rose-500/10 text-rose-400 border border-rose-900/50 px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase">Recusado</span>;
      case 'cancelled':
        return <span className="bg-slate-850 text-slate-500 border border-slate-900 px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase">Cancelado</span>;
      default:
        return <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-900/50 px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase">Em Análise</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-l-2 border-amber-500 pl-3.5 gap-4">
        <div>
          <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block font-bold">
            Guarda de Receitas & Faturamento
          </span>
          <h2 className="text-xl font-bold font-serif text-white">Auditoria Legal de Pedidos</h2>
          <p className="text-xs text-slate-400 mt-1">
            Audite transações eletrônicas, rastreie webhooks do Mercado Pago e gerencie chancelas manuais de alunos.
          </p>
        </div>

        {/* Search input field */}
        <div className="relative max-w-xs shrink-0 bg-[#0d121f]">
          <input
            type="text"
            placeholder="Pesquisar pedido ou aluno..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8.5 pr-4 py-1.5.5 w-full bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-350 outline-none focus:border-cyan-500 font-sans"
          />
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-650" />
        </div>
      </div>

      {/* ORDERS INDEX TABLE */}
      <div className="bg-[#0B0F17] border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-500 border-b border-slate-900 font-mono select-none">
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Protocolo ID</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Membro Pagador</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Ementa de Ensino</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Valor Líquido</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Faturamento</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Status</th>
                <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Auditoria</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-550 font-mono text-[11px]">
                    Nenhuma transação correspondente encontrada nas planilhas financeiras.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-cyan-400 select-all cursor-copy">
                      {o.id}
                    </td>
                    <td className="p-4">
                      <div>
                        <span className="font-bold text-white block leading-tight">{o.studentName}</span>
                        <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{o.studentEmail}</span>
                      </div>
                    </td>
                    <td className="p-4 font-serif text-slate-300">
                      {o.itemTitle}
                    </td>
                    <td className="p-4 font-mono text-white font-bold whitespace-nowrap">
                      R$ {o.amount.toFixed(2)}
                    </td>
                    <td className="p-4">
                      <div>
                        <span className="text-slate-300 text-[10px] uppercase font-mono block leading-none">{o.paymentMethod}</span>
                        <span className="text-[9px] text-slate-650 block mt-1">{o.gateway}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      {getStatusBadge(o.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center space-x-2">
                        {/* Ver detalhes e Log */}
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(o)}
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-850 rounded text-[10px] font-mono text-slate-300 transition-colors flex items-center space-x-1 cursor-pointer"
                        >
                          <History className="h-3 w-3 text-cyan-400" />
                          <span>Auditar Logs</span>
                        </button>

                        {/* Liberar Acesso Manualmente */}
                        {o.status !== 'success' && (
                          <button
                            type="button"
                            onClick={() => handleLiberarAcessoManualmente(o)}
                            className="p-1 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                            title="Liberar Acesso Pedagógico Manualmente"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {/* Reenviar Email */}
                        <button
                          type="button"
                          onClick={() => handleReenviarConfirmacao(o)}
                          className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                          title="Reenviar Notificação de Fatura"
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </button>

                        {/* Cancelar / Estornar */}
                        {o.status !== 'cancelled' && (
                          <button
                            type="button"
                            onClick={() => handleCancelarPedido(o)}
                            className="p-1 rounded bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors"
                            title="Cancelar / Estornar Pedido"
                          >
                            <XSquare className="h-3.5 w-3.5" />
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
        
        <div className="p-4 bg-slate-950/20 border-t border-slate-900 text-[10px] text-slate-500 font-mono font-medium uppercase">
          PostgreSQL Database queries loaded: SELECT * FROM t_orders ORDER BY f_date DESC;
        </div>
      </div>

      {/* DYNAMIC LOGS MODAL DRAWER OVERLAY */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in select-none">
          <div className="w-full max-w-2xl bg-[#0D121F] border border-slate-900 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden text-xs text-slate-350">
            {/* Design header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-4">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded bg-cyan-950/15 border border-cyan-900/50 text-cyan-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-[#E2B859] font-mono uppercase font-bold">Rastro de Handshake Auditoria</span>
                  <h3 className="font-serif font-black text-white text-sm">Ficha e Logs de Pedido: {selectedOrder.id}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-3 py-1 rounded bg-slate-950 hover:bg-slate-900 text-slate-300 font-semibold"
              >
                Fechar
              </button>
            </div>

            {/* Quick summary specs sheet */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-slate-900 leading-normal">
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Nome do Aluno:</span>
                <span className="font-bold text-white block mt-1">{selectedOrder.studentName}</span>
                <span className="text-[10px] text-slate-405 font-mono select-all mt-0.5 block">{selectedOrder.studentEmail}</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Canal / Gateway:</span>
                <span className="text-white font-mono font-bold block mt-1 uppercase">{selectedOrder.paymentMethod} ({selectedOrder.gateway})</span>
                <span className="text-[10px] text-slate-455 block mt-0.5">Preço chancelado: R$ {selectedOrder.amount.toFixed(2)}</span>
              </div>
            </div>

            {/* Simulated payment log list (The centerpiece of the requirement) */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Histórico de Webhooks e Gatilhos Registrados:</span>
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl max-h-56 overflow-y-auto space-y-3.5 pr-2">
                {selectedOrder.logs && selectedOrder.logs.length > 0 ? (
                  selectedOrder.logs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-[11px] leading-relaxed">
                      <div className="flex flex-col items-center">
                        <div className="h-2 w-2 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                        <div className="w-[1px] flex-1 bg-slate-900" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2.5 font-mono text-[9px] text-slate-500 select-none">
                          <span className="font-bold text-slate-400 uppercase">{log.action}</span>
                          <span>{log.timestamp}</span>
                        </div>
                        <p className="text-slate-300 mt-1">{log.message}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-slate-650 font-mono py-2 select-all">Auditoria preliminar sem ações eletrônicas cadastradas.</p>
                )}
              </div>
            </div>

            {/* Quick status controls inside detailed modal */}
            <div className="pt-4 border-t border-slate-900 flex justify-between items-center flex-wrap gap-3 select-none">
              <span className="text-[10px] text-slate-500 font-mono">Modificar Status Manualmente (Testes):</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'success', 'Liberado sob deliberação pedagógica manual.')}
                  className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-900 font-bold font-mono text-[10px] hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'refused', 'Rejeitado por determinação administrativa.')}
                  className="px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-900 font-bold font-mono text-[10px] hover:bg-rose-500 hover:text-slate-950 transition-all cursor-pointer"
                >
                  Recusar
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'pending', 'Retornado para verificação de compensação.')}
                  className="px-2.5 py-1 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-900 font-bold font-mono text-[10px] hover:bg-yellow-500 hover:text-slate-950 transition-all cursor-pointer"
                >
                  Pendente
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
