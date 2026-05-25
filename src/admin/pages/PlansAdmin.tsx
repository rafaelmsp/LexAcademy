/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { getPlans, savePlans } from '../../services/paymentService';
import { useEad } from '../../context/EadContext';
import { Plan } from '../../types';
import { Plus, Trash2, Edit3, ShieldAlert, Layers, Check, Sparkles, RefreshCw, Eye } from 'lucide-react';
import Swal from 'sweetalert2';

export default function PlansAdmin() {
  const { courses } = useEad();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [type, setType] = useState<'course' | 'monthly' | 'annual'>('monthly');
  const [price, setPrice] = useState('0');
  const [promoPrice, setPromoPrice] = useState('');
  const [description, setDescription] = useState('');
  const [benefitsString, setBenefitsString] = useState('');
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [trialDays, setTrialDays] = useState('0');
  const [accessDays, setAccessDays] = useState('30');
  const [autoRenew, setAutoRenew] = useState(true);

  useEffect(() => {
    setPlans(getPlans());
  }, []);

  const handleOpenAddForm = () => {
    setEditingPlan(null);
    setName('');
    setType('monthly');
    setPrice('0');
    setPromoPrice('');
    setDescription('');
    setBenefitsString('');
    setSelectedCourses([]);
    setStatus('active');
    setTrialDays('0');
    setAccessDays('30');
    setAutoRenew(true);
    setIsEditing(true);
  };

  const handleOpenEditForm = (p: Plan) => {
    setEditingPlan(p);
    setName(p.name);
    setType(p.type);
    setPrice(p.price.toString());
    setPromoPrice(p.promoPrice !== undefined ? p.promoPrice.toString() : '');
    setDescription(p.description);
    setBenefitsString(p.benefits.join('\n'));
    setSelectedCourses(p.includedCourses || []);
    setStatus(p.status);
    setTrialDays(p.trialDays.toString());
    setAccessDays(p.accessDays.toString());
    setAutoRenew(p.autoRenew);
    setIsEditing(true);
  };

  const handleToggleCourseSelection = (courseId: string) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      Swal.fire('Preenchimento Inválido', 'Insira o nome do Plano.', 'error');
      return;
    }

    const priceNum = parseFloat(price) || 0;
    const promoNum = promoPrice.trim() ? parseFloat(promoPrice) : undefined;

    const benefits = benefitsString
      .split('\n')
      .map(b => b.trim())
      .filter(b => b.length > 0);

    const planData: Plan = {
      id: editingPlan ? editingPlan.id : `plan-${Math.floor(Math.random() * 8999) + 1000}`,
      name,
      type,
      price: priceNum,
      promoPrice: promoNum,
      description,
      benefits,
      includedCourses: selectedCourses,
      status,
      trialDays: parseInt(trialDays) || 0,
      accessDays: parseInt(accessDays) || 30,
      autoRenew
    };

    let updatedList: Plan[] = [];
    if (editingPlan) {
      updatedList = plans.map(p => p.id === editingPlan.id ? planData : p);
      Swal.fire({
        icon: 'success',
        title: 'Plano Atualizado',
        text: `O plano "${name}" foi salvo com êxito na portaria de faturamento.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#E2B859'
      });
    } else {
      updatedList = [planData, ...plans];
      Swal.fire({
        icon: 'success',
        title: 'Novo Plano Cadastrado',
        text: `Plano "${name}" incorporado às ementas LexAcademy.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#00D1FF'
      });
    }

    setPlans(updatedList);
    savePlans(updatedList);
    setIsEditing(false);
  };

  const handleDeletePlan = (planId: string) => {
    const matched = plans.find(p => p.id === planId);
    if (!matched) return;

    Swal.fire({
      title: 'Extinguir Plano?',
      text: `Deseja remover definitivamente o plano "${matched.name}"? Novas assinaturas serão bloqueadas.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#E63946',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, banir plano',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        const remaining = plans.filter(p => p.id !== planId);
        setPlans(remaining);
        savePlans(remaining);
        Swal.fire('Excluído', 'O plano foi removido com sucesso.', 'success');
      }
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-amber-500 pl-3.5">
        <div>
          <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block font-bold">
            Gerenciador Curricular Financeiro
          </span>
          <h2 className="text-xl font-bold font-serif text-white">Cartéis de Planos & Assinaturas</h2>
          <p className="text-xs text-slate-400 mt-1">
            Determine planos recorrentes mensais, pacotes recorrentes anuais ou compras individuais de ementas didáticas.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleOpenAddForm}
            className="rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold font-mono uppercase text-xs px-4 py-2.5 transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center gap-1 cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Cadastrar Novo Plano</span>
          </button>
        )}
      </div>

      {isEditing ? (
        /* EDIT FORM CONTAINER */
        <form onSubmit={handleSavePlan} className="bg-[#0D121F]/40 border border-slate-900 rounded-2xl p-5 md:p-8 space-y-6 backdrop-blur-md animate-fade-in text-xs text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3.5">
            <h3 className="font-serif font-bold text-white text-sm">
              {editingPlan ? `Editar Especificações: ${editingPlan.name}` : 'Formular Novo Plano Educacional'}
            </h3>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 hover:text-white transition-colors cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Nome do Plano Comercial</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Assinatura Mensal LexPremium OAB"
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-serif outline-none"
                required
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Tipo de recorrência</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300"
              >
                <option value="course">Curso Avulso (Sem Recorrência)</option>
                <option value="monthly">Assinatura Mensal SaaS</option>
                <option value="annual">Assinatura Anual Recorrente</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-900/50">
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Preço Normal (R$)</label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Preço Promocional (R$)</label>
              <input
                type="number"
                step="0.01"
                value={promoPrice}
                onChange={(e) => setPromoPrice(e.target.value)}
                placeholder="Opcional"
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-emerald-400 font-bold"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Trial Gratuito (Dias)</label>
              <input
                type="number"
                value={trialDays}
                onChange={(e) => setTrialDays(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white animate-pulse"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Dias de acesso total</label>
              <input
                type="number"
                value={accessDays}
                onChange={(e) => setAccessDays(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Descrição Comercial Resumida</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva de forma persuasiva..."
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 h-24 text-xs outline-none"
                required
              />

              <div className="mt-4 flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="auto-renew"
                    checked={autoRenew}
                    onChange={(e) => setAutoRenew(e.target.checked)}
                    className="h-4.5 w-4.5 rounded bg-slate-950 border-slate-800 accent-cyan-400"
                  />
                  <label htmlFor="auto-renew" className="text-xs text-slate-300 font-bold cursor-pointer">Filiação Autorenovável</label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="plan-status"
                    checked={status === 'active'}
                    onChange={(e) => setStatus(e.target.checked ? 'active' : 'inactive')}
                    className="h-4.5 w-4.5 rounded bg-slate-950 border-slate-800 accent-cyan-400"
                  />
                  <label htmlFor="plan-status" className="text-xs text-slate-300 font-bold cursor-pointer">Disponibilizar no Checkout</label>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Benefícios e Vantagens (Um por linha)</label>
              <textarea
                value={benefitsString}
                onChange={(e) => setBenefitsString(e.target.value)}
                placeholder="Exemplo:&#10;Mentoria direta com Doutores&#10;Exames com selo ICP-Brasil&#10;Download ilimitado de PDFs"
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 h-24 text-xs outline-none font-sans"
              />
            </div>
          </div>

          {/* Connected target courses matrix selector */}
          <div className="pt-4 border-t border-slate-900/60">
            <label className="text-[10px] font-mono text-slate-400 uppercase block mb-3 font-bold">Vincular Disciplinas ao Plano (Turmas Liberadas)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-2">
              {courses.map(c => {
                const isChecked = selectedCourses.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleToggleCourseSelection(c.id)}
                    className={`p-2 rounded text-left border flex items-center justify-between transition-all ${
                      isChecked 
                        ? 'border-cyan-500 bg-cyan-950/15 text-white font-bold' 
                        : 'border-slate-900 bg-slate-950 text-slate-400 hover:bg-slate-900/60'
                    }`}
                  >
                    <span className="truncate max-w-[85%] font-serif">{c.title}</span>
                    {isChecked ? <Check className="h-4 w-4 text-cyan-400 shrink-0" /> : <Layers className="h-4 w-4 text-slate-700 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-900 flex justify-end gap-3.5 select-none">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-slate-400 hover:text-white text-xs font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded bg-cyan-500 font-bold hover:bg-cyan-600 text-slate-950 text-xs font-mono"
            >
              SALVAR PLANO
            </button>
          </div>
        </form>
      ) : (
        /* PLANS DIRECTORY INDEX */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div 
              key={p.id}
              className={`border rounded-2xl p-5 flex flex-col justify-between text-xs space-y-4 shadow-xl select-none ${
                p.status === 'active' 
                  ? 'border-slate-850 bg-[#0D121F]/20 backdrop-blur-sm' 
                  : 'border-slate-900 bg-slate-900/10 opacity-60'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  {/* Category bubble */}
                  <span className="text-[9px] uppercase font-mono font-bold bg-[#E2B859]/10 text-[#E2B859] px-2 py-0.5 rounded">
                    {p.type.toUpperCase()} REC
                  </span>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold ${
                    p.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {p.status === 'active' ? 'COBRANDO CHECKOUT' : 'PAUSADO'}
                  </span>
                </div>

                <h3 className="font-serif font-black text-sm text-slate-100 leading-tight">
                  {p.name}
                </h3>
                <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-2">
                  {p.description}
                </p>
              </div>

              {/* Pricing section */}
              <div className="pt-4 border-t border-slate-900 mt-2 flex items-baseline justify-between select-none p-1.5 bg-slate-950/40 rounded-xl border border-slate-900">
                <span className="text-slate-500 font-mono text-[9px] uppercase">Gabarito de Faturamento</span>
                <div className="text-right">
                  {p.promoPrice ? (
                    <div>
                      <span className="text-[9px] line-through text-slate-500 mr-1.5">R$ {p.price.toFixed(2)}</span>
                      <span className="text-sm font-bold text-cyan-400 font-mono">R$ {p.promoPrice.toFixed(2)}</span>
                    </div>
                  ) : (
                    <span className="text-sm font-bold text-white font-mono">R$ {p.price.toFixed(2)}</span>
                  )}
                </div>
              </div>

              {/* Benefits highlight lists */}
              <div className="space-y-1.5 my-2">
                <span className="text-[9px] text-slate-500 font-mono block">Cursos vinculados: <strong className="text-slate-300">{(p.includedCourses || []).length} turmas</strong></span>
                <span className="text-[9px] text-slate-500 font-mono block">Trial gratuito: <strong className="text-[#E2B859]">{p.trialDays} dias</strong></span>
              </div>

              {/* Action and operations footer */}
              <div className="pt-3 border-t border-slate-900 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenEditForm(p)}
                  className="rounded-lg bg-slate-900 border border-slate-850 hover:bg-slate-800 transition-colors py-1.5 px-3 font-mono font-bold text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Editar</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeletePlan(p.id)}
                  className="rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors py-1.5 px-3 font-mono font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Banir</span>
                </button>
              </div>

            </div>
          ))}
          
          {/* Spring Boot documentation card placeholder */}
          <div className="p-5 border border-dashed border-slate-800 rounded-2xl flex flex-col justify-center items-center text-center space-y-2 select-none bg-slate-950/10 opacity-60">
            <Sparkles className="h-6 w-6 text-[#E2B859] animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-slate-400">PostgreSQL Schema Connected</span>
            <p className="text-[9px] text-slate-500 leading-relaxed font-sans">
              Endpoint para o applet backend real:<br/><strong>POST /api/admin/plans</strong>
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
