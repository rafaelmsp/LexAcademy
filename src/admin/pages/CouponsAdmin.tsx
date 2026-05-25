/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { getCoupons, saveCoupons } from '../../services/paymentService';
import { useEad } from '../../context/EadContext';
import { Coupon } from '../../types';
import { Plus, Trash2, Tag, Percent, Calendar, Check, X, ShieldAlert } from 'lucide-react';
import Swal from 'sweetalert2';

export default function CouponsAdmin() {
  const { courses } = useEad();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  // Form states
  const [code, setCode] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState('10');
  const [expiryDate, setExpiryDate] = useState('2026-12-31');
  const [usageLimit, setUsageLimit] = useState('50');
  const [applicableCourse, setApplicableCourse] = useState('all');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');

  useEffect(() => {
    setCoupons(getCoupons());
  }, []);

  const handleOpenAddForm = () => {
    setEditingCoupon(null);
    setCode('');
    setType('percentage');
    setValue('10');
    setExpiryDate('2026-12-31');
    setUsageLimit('50');
    setApplicableCourse('all');
    setStatus('active');
    setIsEditing(true);
  };

  const handleOpenEditForm = (c: Coupon) => {
    setEditingCoupon(c);
    setCode(c.code);
    setType(c.type);
    setValue(c.value.toString());
    setExpiryDate(c.expiryDate);
    setUsageLimit(c.usageLimit.toString());
    setApplicableCourse(c.applicableCourses[0] || 'all');
    setStatus(c.status);
    setIsEditing(true);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code.trim()) {
      Swal.fire('Insira o Código', 'O código do cupom é obrigatório.', 'error');
      return;
    }

    const valueNum = parseFloat(value) || 0;
    const limitNum = parseInt(usageLimit) || 10;

    const couponData: Coupon = {
      id: editingCoupon ? editingCoupon.id : `cup-${Math.floor(Math.random() * 8999) + 1000}`,
      code: code.trim().toUpperCase(),
      type,
      value: valueNum,
      expiryDate,
      usageLimit: limitNum,
      usageCount: editingCoupon ? editingCoupon.usageCount : 0,
      applicableCourses: applicableCourse === 'all' ? ['all'] : [applicableCourse],
      status
    };

    let updated: Coupon[] = [];
    if (editingCoupon) {
      updated = coupons.map(item => item.id === editingCoupon.id ? couponData : item);
      Swal.fire({
        icon: 'success',
        title: 'Cupom Corrigido!',
        text: `Regras de desconto para [${code.toUpperCase()}] atualizadas com sucesso.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#E2B859'
      });
    } else {
      updated = [couponData, ...coupons];
      Swal.fire({
        icon: 'success',
        title: 'Cupom Homologado',
        text: `O cupom [${code.toUpperCase()}] já pode ser digitado pelo checkout de alunos.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#00D1FF'
      });
    }

    setCoupons(updated);
    saveCoupons(updated);
    setIsEditing(false);
  };

  const handleDeleteCoupon = (couponId: string) => {
    const c = coupons.find(item => item.id === couponId);
    if (!c) return;

    Swal.fire({
      title: 'Extinguir Cupom?',
      text: `Deseja invalidar permanentemente as regalias do cupom [${c.code}]?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#E63946',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Extinguir cupom',
      background: '#0B0F19',
      color: '#E2E8F0'
    }).then((result) => {
      if (result.isConfirmed) {
        const remaining = coupons.filter(item => item.id !== couponId);
        setCoupons(remaining);
        saveCoupons(remaining);
        Swal.fire('Extinto!', 'O cupom de desconto administrativo foi expurgado.', 'success');
      }
    });
  };

  const handleToggleStatus = (c: Coupon) => {
    const newStatus = c.status === 'active' ? 'inactive' : 'active';
    const updated = coupons.map(item => item.id === c.id ? { ...item, status: newStatus as any } : item);
    setCoupons(updated);
    saveCoupons(updated);
    
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: `Cupom ${c.code} ${newStatus === 'active' ? 'HABILITADO' : 'DESABILITADO'}`,
      showConfirmButton: false,
      timer: 1800,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-cyan-400 pl-3.5">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
            Promoções & Ofertas Curriculares
          </span>
          <h2 className="text-xl font-bold font-serif text-white">Chancelaria de Cupons de Desconto</h2>
          <p className="text-xs text-slate-400 mt-1">
            Gere novos códigos de fidelidade com controle temporal de validade e tetos de ativação.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleOpenAddForm}
            className="rounded-lg bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold font-mono uppercase text-xs px-4 py-2.5 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Emitir Novo Cupom</span>
          </button>
        )}
      </div>

      {isEditing ? (
        /* EDIT COUPON FORM */
        <form onSubmit={handleSaveCoupon} className="bg-[#0D121F]/40 border border-slate-900 rounded-2xl p-5 md:p-8 space-y-5 text-xs text-slate-300 backdrop-blur-md animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3.5">
            <h3 className="font-serif font-bold text-white text-sm">
              {editingCoupon ? `Atualizar Cupom: ${editingCoupon.code}` : 'Homologar Novo Cupom Escolar'}
            </h3>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white transition-colors cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">CÓDIGO (Será convertido para UPPERCASE)</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ex: LGPD50"
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono uppercase tracking-widest outline-none"
                required
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Tipo de Abatimento</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300"
              >
                <option value="percentage">Porcentagem (%)</option>
                <option value="fixed">Valor Fixo Abatido (R$)</option>
              </select>
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Valor do Desconto</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pb-3">
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Prazo de Expiração</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 outline-none"
                required
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Limite Máximo de Usagens</label>
              <input
                type="number"
                value={usageLimit}
                onChange={(e) => setUsageLimit(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[9px] font-mono text-slate-400 uppercase block mb-1">Aplicabilidade Restrita</label>
              <select
                value={applicableCourse}
                onChange={(e) => setApplicableCourse(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300"
              >
                <option value="all">Válido para Todos os Cursos e Assinaturas (Sem Filtro)</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 pt-3 border-t border-slate-900/50">
            <input
              type="checkbox"
              id="coupon-active"
              checked={status === 'active'}
              onChange={(e) => setStatus(e.target.checked ? 'active' : 'inactive')}
              className="h-4.5 w-4.5 rounded bg-slate-950 accent-cyan-400 cursor-pointer"
            />
            <label htmlFor="coupon-active" className="text-xs text-slate-300 font-bold select-none cursor-pointer">
              Ativar Cupom Imediatamente
            </label>
          </div>

          <div className="pt-4 border-t border-slate-900 flex justify-end gap-3.5 select-none">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded bg-cyan-500 font-bold hover:bg-cyan-600 text-slate-950 text-xs font-mono"
            >
              SALVAR CUPOM
            </button>
          </div>
        </form>
      ) : (
        /* TABLE OF COUPONS LIST */
        <div className="bg-[#0B0F17] border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950 font-mono text-slate-500 border-b border-slate-900 select-none">
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Código do Cupom</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Abatimento</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Resgates / Limite</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Data de Validade</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold">Restrição</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Status</th>
                  <th className="p-4 uppercase text-[9px] tracking-wider font-bold text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {coupons.map((c) => (
                  <tr 
                    key={c.id}
                    className={`hover:bg-slate-900/40 transition-colors ${
                      c.status === 'inactive' ? 'opacity-55' : ''
                    }`}
                  >
                    <td className="p-4 font-mono font-bold text-white text-xs select-all">
                      <span className="bg-cyan-950/20 text-cyan-400 border border-cyan-900 px-2 py-1 rounded">
                        {c.code}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-slate-200">
                      {c.type === 'percentage' ? (
                        <span className="flex items-center gap-1 text-emerald-400 font-bold font-mono">
                          <Percent className="h-3 w-3" /> {c.value}% OFF
                        </span>
                      ) : (
                        <span className="font-mono text-cyan-400 font-bold">
                          R$ {c.value} OFF
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-mono text-slate-400">
                      <span className="text-slate-200 font-bold">{c.usageCount}</span> / {c.usageLimit}
                    </td>
                    <td className="p-4 font-mono text-slate-500">
                      <span className="flex items-center gap-1.5 leading-none">
                        <Calendar className="h-3.5 w-3.5" />
                        {c.expiryDate}
                      </span>
                    </td>
                    <td className="p-4 font-serif text-slate-400 truncate max-w-[150px]">
                      {c.applicableCourses.includes('all') ? (
                        <span className="text-[10px] text-slate-500 font-mono">Geral (Todos)</span>
                      ) : (
                        <span className="text-[10px] text-amber-500 font-mono">Restrito ID: {c.applicableCourses[0]}</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(c)}
                        className={`mx-auto rounded font-bold font-mono text-[9px] px-2 py-0.5 border cursor-pointer ${
                          c.status === 'active'
                            ? 'border-emerald-950 bg-emerald-500/10 text-emerald-400'
                            : 'border-slate-800 bg-slate-900 text-slate-500'
                        }`}
                      >
                        {c.status === 'active' ? 'HABILITADO' : 'PAUSADO'}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center space-x-2.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEditForm(c)}
                          className="p-1.5 rounded bg-slate-900 text-slate-400 hover:text-white transition-colors"
                          title="Editar"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCoupon(c.id)}
                          className="p-1.5 rounded bg-slate-900 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 bg-slate-950/20 border-t border-slate-900 text-[10px] text-slate-500 font-mono font-medium leading-relaxed uppercase">
            REST API endpoint: POST /api/admin/coupons
          </div>
        </div>
      )}

    </div>
  );
}
