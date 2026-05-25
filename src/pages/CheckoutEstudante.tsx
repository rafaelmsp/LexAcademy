/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useEad } from '../context/EadContext';
import { getPlans, applyCoupon, createPaymentPreference, getCoupons } from '../services/paymentService';
import { Plan, Course, Coupon } from '../types';
import { 
  ShieldCheck, 
  CreditCard, 
  Tag, 
  ArrowRight, 
  ArrowLeft,
  Trash2, 
  QrCode, 
  Check, 
  ShoppingBag, 
  Lock, 
  User, 
  FileText, 
  Percent, 
  Info,
  Layers,
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function CheckoutEstudante() {
  const { 
    cart, 
    removeFromCart, 
    currentUser, 
    setView, 
    showToast 
  } = useEad();

  // Multi-step index: 0=Resumo, 1=Identificação, 2=Cupom, 3=Pagamento, 4=Confirmação
  const [activeStep, setActiveStep] = useState<number>(0);

  // Loaded Plans list
  const [plans, setPlans] = useState<Plan[]>([]);
  // Current chosen checkout subject (Could be 'cart_courses' or a specific Plan ID)
  const [checkoutSubject, setCheckoutSubject] = useState<string>('cart_courses');

  // Student identification fields
  const [studentName, setStudentName] = useState(currentUser?.name || '');
  const [studentEmail, setStudentEmail] = useState(currentUser?.email || '');
  const [studentCpf, setStudentCpf] = useState('');
  const [studentPhone, setStudentPhone] = useState('');

  // Coupon configuration
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Payment method selection
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'boleto' | 'mercadopago'>('mercadopago');

  // Credit card inputs for validation mockup
  const [ccNumber, setCcNumber] = useState('');
  const [ccName, setCcName] = useState('');
  const [ccExpiry, setCcExpiry] = useState('');
  const [ccCvv, setCcCvv] = useState('');

  // Loads persistent plans from storage on mount
  useEffect(() => {
    const loadedPlans = getPlans();
    setPlans(loadedPlans);

    // If the cart has courses, default to checking out cart courses.
    // If cart is empty, default selection to the first available plan.
    if (cart.length === 0 && loadedPlans.length > 0) {
      setCheckoutSubject(loadedPlans[0].id);
    } else {
      setCheckoutSubject('cart_courses');
    }
  }, [cart]);

  // Pricing computations based on chosen subject and coupons
  const getPricing = () => {
    let basePrice = 0;
    let title = 'Compra de Curso';

    if (checkoutSubject === 'cart_courses') {
      basePrice = cart.reduce((acc, c) => acc + (c.discountPrice || c.price), 0);
      title = cart.length === 1 ? cart[0].title : `${cart.length} Cursos em Checkout`;
    } else {
      const plan = plans.find(p => p.id === checkoutSubject);
      if (plan) {
        basePrice = plan.promoPrice !== undefined ? plan.promoPrice : plan.price;
        title = plan.name;
      }
    }

    const finalPrice = Math.max(0, basePrice - discountAmount);

    return {
      basePrice,
      discountAmount,
      finalPrice,
      title
    };
  };

  const { basePrice, finalPrice, title } = getPricing();

  // Step 1 check - ensure items or plan is chosen
  const canGoToStudentIdentification = () => {
    if (checkoutSubject === 'cart_courses' && cart.length === 0) {
      return false;
    }
    return true;
  };

  // Safe manual step navigator with validations
  const handleNextStep = () => {
    if (activeStep === 0) {
      if (!canGoToStudentIdentification()) {
        Swal.fire({
          icon: 'info',
          title: 'Carrinho sem Matrículas',
          text: 'Adicione algum curso ou selecione um de nossos planos e assinaturas recorrentes LexPremium.',
          background: '#0B0F19',
          color: '#F8FAFC',
          confirmButtonColor: '#E2B859'
        });
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (!studentName.trim() || !studentEmail.trim()) {
        showToast('Identificação requerida: Preencha seu nome e endereço de e-mail.', 'error');
        return;
      }
      setActiveStep(2);
    } else if (activeStep === 2) {
      setActiveStep(3);
    } else if (activeStep === 3) {
      if (paymentMethod === 'credit_card') {
        if (!ccName || !ccNumber || !ccExpiry || ccCvv.length < 3) {
          showToast('Preencha as credenciais contidas no cartão para simulação.', 'error');
          return;
        }
      }
      setActiveStep(4);
    }
  };

  const handlePrevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  // Submit and apply coupon code
  const handleApplyCouponCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const res = applyCoupon(couponCode, checkoutSubject === 'cart_courses' && cart.length > 0 ? cart[0].id : undefined, basePrice);
    if (res.success && res.coupon) {
      setAppliedCoupon(res.coupon);
      setDiscountAmount(res.discountVal);
      
      Swal.fire({
        icon: 'success',
        title: 'Desconto Concedido!',
        text: res.message,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#10B981'
      });
    } else {
      setAppliedCoupon(null);
      setDiscountAmount(0);
      Swal.fire({
        icon: 'error',
        title: 'Inviabilidade de Cupom',
        text: res.message,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  // Execute Preference Creation and Simulated Payment
  const handleCheckoutExecution = async () => {
    if (!currentUser) {
      showToast('Autenticação necessária: Entre na sua conta para comprar.', 'info');
      setView('login');
      return;
    }

    try {
      Swal.fire({
        title: 'Conciliando com Mercado Pago',
        text: 'Estabelecendo handshake SSL e gerando link de preferência de pagamento...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
        background: '#0A0C10',
        color: '#E2E8F0',
      });

      const response = await createPaymentPreference({
        studentName,
        studentEmail,
        itemId: checkoutSubject,
        itemTitle: title,
        price: finalPrice,
        paymentMethod
      });

      Swal.close();

      if (response.success) {
        // Redirect standard single-page app view to simulated Mercado Pago gateway
        setView('checkout-simulation');
        
        // Push State parameters into URL manually so CheckoutSimulation can parse them
        const simURL = `?orderId=${response.orderId}&amount=${finalPrice}&title=${encodeURIComponent(title)}&method=${paymentMethod}`;
        window.history.pushState(null, '', simURL);
      } else {
        Swal.fire('Erro', 'Ocorreu um erro ao iniciar a preferência.', 'error');
      }
    } catch (e) {
      Swal.fire('Erro de Rede', 'Incapaz de acessar a API.', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-screen font-sans">
      
      {/* Upper Breadcrumb design */}
      <div className="border-b border-slate-900 pb-5 mb-8">
        <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-cyan-400 font-bold block">
          Ambiente de Checkout LawTech
        </span>
        <h1 className="text-xl sm:text-2xl font-bold font-serif text-white mt-1">Conclusão de Matrícula e Aquisição</h1>
        <p className="text-xs text-slate-400 mt-1">
          Finalize sua filiação ou inscrição nas turmas com faturamento assegurado via Mercado Pago.
        </p>
      </div>

      {/* STEP PROGRESS BAR */}
      <div className="mb-10 max-w-4xl mx-auto">
        <div className="flex items-center justify-between select-none font-mono text-[9px] sm:text-xs">
          {[
            { step: 0, label: '1. RESUMO' },
            { step: 1, label: '2. ALUNO' },
            { step: 2, label: '3. CUPOM' },
            { step: 3, label: '4. FATURA' },
            { step: 4, label: '5. REVISÃO' }
          ].map((item) => (
            <div key={item.step} className="flex items-center space-x-1 sm:space-x-2">
              <span className={`px-2.5 py-1 rounded-full font-bold transition-all ${
                activeStep === item.step 
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.3)]' 
                  : activeStep > item.step 
                  ? 'bg-cyan-950/40 text-cyan-400 border border-cyan-800' 
                  : 'bg-slate-900 text-slate-500 border border-slate-850'
              }`}>
                {item.step + 1}
              </span>
              <span className={`hidden md:inline font-semibold ${activeStep === item.step ? 'text-white' : 'text-slate-500'}`}>
                {item.label.split('. ')[1]}
              </span>
              {item.step < 4 && <div className="hidden md:block h-[1px] w-6 bg-slate-850" />}
            </div>
          ))}
        </div>
      </div>

      {/* TWO COLUMN GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Dynamic Forms depending on activeStep */}
        <div className="lg:col-span-8 bg-[#0D121F]/40 border border-slate-900 rounded-2xl p-5 md:p-8 space-y-6 backdrop-blur-sm">
          
          {/* STEP 0: RESUMO & SELEÇÃO DE ITEM */}
          {activeStep === 0 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-850 pb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-cyan-400 flex items-center">
                  <ShoppingBag className="h-4.5 w-4.5 mr-2 text-cyan-400" />
                  Passo 1: Selecionar Matrícula ou Plano SaaS
                </h3>
                <p className="text-xs text-slate-400 mt-1">Selecione entre a contratação avulsa das matérias do carrinho ou contrate um de nossos planos corporativos.</p>
              </div>

              {/* Subject Radio Groups */}
              <div className="space-y-3.5">
                {cart.length > 0 && (
                  <label className={`block p-4 rounded-xl border transition-all cursor-pointer ${
                    checkoutSubject === 'cart_courses' 
                      ? 'border-cyan-400 bg-cyan-950/10 shadow-[0_0_10px_rgba(6,182,212,0.05)]' 
                      : 'border-slate-900 bg-slate-950 hover:bg-slate-900/50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <input 
                          type="radio" 
                          name="checkout-subject" 
                          value="cart_courses"
                          checked={checkoutSubject === 'cart_courses'}
                          onChange={() => setCheckoutSubject('cart_courses')}
                          className="mt-1 accent-cyan-400"
                        />
                        <div>
                          <span className="text-[10px] uppercase font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-bold">Carrinho</span>
                          <span className="block text-sm font-bold text-white mt-1.5">Matricular Disciplinas do Carrinho ({cart.length})</span>
                          <span className="block text-xs text-slate-400 mt-1">Ensino focado sem recorrência. Acesso vitalício aos cursos selecionados.</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-mono font-bold text-white block">
                          R$ {cart.reduce((s, c) => s + (c.discountPrice || c.price), 0).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Courses Listing inner */}
                    <div className="mt-4 pt-4 border-t border-slate-850 space-y-2">
                      {cart.map((c) => (
                        <div key={c.id} className="flex items-center justify-between text-xs text-slate-350 p-2 rounded bg-slate-950/80 border border-slate-900">
                          <span className="truncate max-w-[80%] font-serif">{c.title}</span>
                          <span className="font-mono text-slate-400">R$ {c.discountPrice || c.price}</span>
                        </div>
                      ))}
                    </div>
                  </label>
                )}

                {/* Plans Management Mapping */}
                <div className="border-t border-slate-850 pt-4 mt-3">
                  <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase font-bold block mb-3.5">Assinaturas Acadêmicas Recorrentes</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {plans.map((p) => {
                      const isSelected = checkoutSubject === p.id;
                      return (
                        <label 
                          key={p.id}
                          className={`block p-4 rounded-xl border transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-cyan-400 bg-cyan-950/10 shadow-[0_0_10px_rgba(6,182,212,0.05)]' 
                              : 'border-slate-900 bg-slate-950 hover:bg-slate-900/50'
                          }`}
                        >
                          <div className="flex items-start space-x-2.5">
                            <input 
                              type="radio" 
                              name="checkout-subject" 
                              value={p.id}
                              checked={isSelected}
                              onChange={() => setCheckoutSubject(p.id)}
                              className="mt-1.5 accent-cyan-400"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-1 select-none">
                                <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold">
                                  {p.type === 'monthly' ? 'MENSAL' : p.type === 'annual' ? 'ANUAL' : 'AVULSO'}
                                </span>
                                {p.promoPrice && (
                                  <span className="text-[8px] bg-emerald-500 text-slate-950 px-1 py-0.5 rounded font-mono font-bold">PROMO</span>
                                )}
                              </div>
                              <span className="block text-xs font-bold text-white mt-1">{p.name}</span>
                              <span className="block text-[11px] text-slate-400 mt-1 leading-normal line-clamp-2">{p.description}</span>
                              
                              <div className="pt-3.5 mt-3.5 border-t border-slate-850/60 flex items-baseline justify-between select-none">
                                <span className="text-[10px] text-slate-500 font-mono">Valor Líquido:</span>
                                <div>
                                  {p.promoPrice ? (
                                    <div className="flex items-center space-x-2">
                                      <span className="text-[10px] text-slate-550 line-through">R$ {p.price.toFixed(2)}</span>
                                      <span className="text-xs font-mono font-bold text-cyan-400">R$ {p.promoPrice.toFixed(2)}</span>
                                    </div>
                                  ) : (
                                    <span className="text-xs font-mono font-bold text-cyan-400">R$ {p.price.toFixed(2)}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* STEP 1: IDENTIFICAÇÃO DO ALUNO */}
          {activeStep === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-850 pb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-cyan-400 flex items-center">
                  <User className="h-4.5 w-4.5 mr-2 text-cyan-400" />
                  Passo 2: Identificação do Aluno / Cadastro Acadêmico
                </h3>
                <p className="text-xs text-slate-400 mt-1">Forneça os dados necessários para gerar seu contrato educacional e registrar as turmas.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase block mb-1">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Nome que será impresso no certificado"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2.5 px-3 text-white outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase block mb-1">E-mail Jurisprudencial</label>
                  <input 
                    type="email" 
                    placeholder="email@escola.com.br"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2.5 px-3 text-white outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase block mb-1">CPF (Necessário para Nota Fiscal)</label>
                  <input 
                    type="text" 
                    placeholder="000.000.000-00"
                    value={studentCpf}
                    onChange={(e) => setStudentCpf(e.target.value)}
                    className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2.5 px-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase block mb-1">Telefone / WhatsApp</label>
                  <input 
                    type="text" 
                    placeholder="(00) 90000-0000"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2.5 px-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="p-3.5 bg-slate-900/35 border border-slate-800 rounded-xl text-[11px] text-slate-450 flex items-start gap-2 leading-relaxed">
                <Info className="h-4 w-4 text-cyan-500 shrink-0 mt-0.5" />
                <p>Estes dados serão protegidos em conformidade com as diretrizes da LGPD corporativa. Eles serão utilizados estritamente para a validação do certificado de aproveitamento escolar com assinatura digital ICP-Brasil futuramente.</p>
              </div>
            </div>
          )}

          {/* STEP 2: CUPOM DE DESCONTO */}
          {activeStep === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-850 pb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-cyan-400 flex items-center">
                  <Tag className="h-4.5 w-4.5 mr-2 text-cyan-400" />
                  Passo 3: Chisel de Abatimento (Aplicar Cupom)
                </h3>
                <p className="text-xs text-slate-400 mt-1">Possui alguma portaria de desconto concedida pelo corpo pedagógico ou parceiros? Digite o código abaixo.</p>
              </div>

              <form onSubmit={handleApplyCouponCode} className="flex gap-3 max-w-md">
                <input 
                  type="text" 
                  placeholder="DIGITE O CÓDIGO DO CUPOM"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-slate-950 rounded-lg border border-slate-850 focus:border-cyan-400 py-2.5 px-4 text-xs text-white uppercase outline-none font-mono tracking-widest"
                />
                <button 
                  type="submit"
                  className="rounded-lg bg-cyan-500 hover:bg-cyan-600 font-bold text-slate-950 px-5 text-xs font-mono transition-colors cursor-pointer"
                >
                  VALIDAR
                </button>
              </form>

              {appliedCoupon ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center justify-between">
                  <div>
                    <span className="font-bold">CUPOM ATIVO: {appliedCoupon.code}</span>
                    <p className="text-[10px] text-slate-400 mt-1">Abatimento financeiro de {appliedCoupon.type === 'percentage' ? `${appliedCoupon.value}%` : `R$ ${appliedCoupon.value}`} calculado com êxito.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setAppliedCoupon(null);
                      setDiscountAmount(0);
                      setCouponCode('');
                    }}
                    className="p-1 px-2.5 rounded bg-rose-500/25 text-rose-400 font-semibold hover:bg-rose-500 hover:text-white transition-colors text-[10px]"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-slate-950/50 border border-slate-900 rounded-xl space-y-2.5">
                  <span className="text-[11px] font-mono text-slate-400 font-bold block">Cupons Homologados Ativos pelo Administrador:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-2 rounded bg-slate-900 border border-slate-850 text-[10px] select-all cursor-copy font-mono text-slate-400 hover:border-cyan-900" onClick={() => setCouponCode('JURIDICO20')}>
                      ⚡ <span className="text-white font-bold">JURIDICO20</span> - 20% OFF plataforma
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-850 text-[10px] select-all cursor-copy font-mono text-slate-400 hover:border-cyan-900" onClick={() => setCouponCode('LEXVALOR100')}>
                      💵 <span className="text-white font-bold">LEXVALOR100</span> - R$ 100 OFF total
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: MÉTODOS DE PAGAMENTO */}
          {activeStep === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-850 pb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-cyan-400 flex items-center">
                  <CreditCard className="h-4.5 w-4.5 mr-2 text-cyan-400" />
                  Passo 4: Métodos de Faturamento Integrados
                </h3>
                <p className="text-xs text-slate-400 mt-1">Escolha o seu canal de processamento financeiro corporativo do Mercado Pago.</p>
              </div>

              {/* Method choice blocks list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('mercadopago')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    paymentMethod === 'mercadopago' 
                      ? 'border-cyan-400 bg-cyan-950/10' 
                      : 'border-slate-900 bg-slate-950/60 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-blue-600/10 text-blue-500 shrink-0">
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Mercado Pago Checkout Pro</span>
                    <span className="block text-[10px] text-slate-450 mt-1 leading-normal">Ambiente virtual seguro. Pague via Pix, Cartão ou saldo.</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    paymentMethod === 'pix' 
                      ? 'border-cyan-400 bg-cyan-950/10' 
                      : 'border-slate-900 bg-slate-950/60 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-[#23c1ae]/10 text-[#23c1ae] shrink-0">
                    <QrCode className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Pix Banco Central</span>
                    <span className="block text-[10px] text-slate-450 mt-1 leading-normal">Compensação instantânea em segundos via QR Code.</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    paymentMethod === 'credit_card' 
                      ? 'border-cyan-400 bg-cyan-950/10' 
                      : 'border-slate-900 bg-slate-950/60 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 shrink-0">
                    <CreditCard className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Cartão de Crédito Online</span>
                    <span className="block text-[10px] text-slate-450 mt-1 leading-normal">Faturamento simulado em até 12x com tarifas mínimas.</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('boleto')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    paymentMethod === 'boleto' 
                      ? 'border-cyan-400 bg-cyan-950/10' 
                      : 'border-slate-900 bg-slate-950/60 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-slate-500/10 text-slate-400 shrink-0">
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">Boleto Registrado</span>
                    <span className="block text-[10px] text-slate-450 mt-1 leading-normal">Compensável de 1 a 2 dias úteis via DDA automático.</span>
                  </div>
                </button>
              </div>

              {/* Credit card fields subform */}
              {paymentMethod === 'credit_card' && (
                <div className="space-y-4 pt-4 border-t border-slate-900/60">
                  <span className="text-[10px] text-slate-500 font-mono tracking-wider block font-bold uppercase">Credenciais do Cartão Simuladas</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Nome no Cartão</label>
                      <input 
                        type="text" 
                        placeholder="DR. CARLOS ALBERTO"
                        value={ccName}
                        onChange={(e) => setCcName(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2 px-3 text-white outline-none focus:border-cyan-500 uppercase"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Número do Plástico</label>
                      <input 
                        type="text" 
                        placeholder="5432 9000 1200 4531"
                        value={ccNumber}
                        onChange={(e) => setCcNumber(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2 px-3 text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Expiração (MM/AA)</label>
                      <input 
                        type="text" 
                        placeholder="12/29"
                        value={ccExpiry}
                        onChange={(e) => setCcExpiry(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2 px-3 text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Cód. Segurança (CVV)</label>
                      <input 
                        type="text" 
                        placeholder="459"
                        maxLength={4}
                        value={ccCvv}
                        onChange={(e) => setCcCvv(e.target.value)}
                        className="w-full bg-slate-950 rounded-lg border border-slate-800 text-xs py-2 px-3 text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: REVISÃO E CONFIRMAÇÃO */}
          {activeStep === 4 && (
            <div className="space-y-5 animate-fade-in">
              <div className="border-b border-slate-850 pb-4">
                <h3 className="text-sm font-bold font-mono uppercase text-cyan-400 flex items-center">
                  <ShieldCheck className="h-4.5 w-4.5 mr-2 text-cyan-400" />
                  Passo 5: Homologação e Confirmação da Transação
                </h3>
                <p className="text-xs text-slate-400 mt-1">Revise as informações consolidadas da transação antes de disparar as preferências ao checkout.</p>
              </div>

              {/* Consolidation specs sheet */}
              <div className="p-5 bg-slate-950/85 border border-slate-900 rounded-xl space-y-3 font-sans text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-slate-900">
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block">Item Contratado:</span>
                    <span className="font-serif font-bold text-slate-200 block mt-1">{title}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block">Canal Selecionado:</span>
                    <span className="font-mono text-cyan-400 font-bold block mt-1 uppercase">{paymentMethod} Gateway</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-3 border-b border-slate-900">
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block font-medium">Nome do Portador:</span>
                    <span className="text-white block mt-0.5">{studentName}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block font-medium">Correio Eletrônico:</span>
                    <span className="text-white block mt-0.5">{studentEmail}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2.5">
                  <span className="text-slate-400 font-semibold text-xs">Aviso de Portaria de Ensaio:</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-500 font-mono font-bold animate-pulse">SSL SEGURO AMBIENTE</span>
                </div>
              </div>

              <div className="pt-2 text-center select-none">
                {paymentMethod === 'mercadopago' ? (
                  <button
                    type="button"
                    onClick={handleCheckoutExecution}
                    className="mx-auto rounded-xl bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-serif font-bold px-12 py-3.5 text-xs flex items-center justify-center space-x-2 cursor-pointer transition-all uppercase"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    <span>Pagar com Mercado Pago</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCheckoutExecution}
                    className="mx-auto rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-mono font-bold px-12 py-3.5 text-xs flex items-center justify-center space-x-1.5 cursor-pointer transition-all uppercase hover:shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                  >
                    <span>Concluir ({paymentMethod.toUpperCase()})</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SHARED BACK & NEXT BUTTONS */}
          <div className="pt-5 border-t border-slate-900 flex items-center justify-between">
            {activeStep > 0 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold px-4 py-2 flex items-center space-x-1.5 transition-colors cursor-pointer text-slate-300"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Voltar</span>
              </button>
            ) : (
              <div />
            )}

            {activeStep < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="rounded-lg bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-xs uppercase px-5 py-2 flex items-center space-x-1 transition-colors cursor-pointer font-mono"
              >
                <span>Avançar</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <div />
            )}
          </div>

        </div>

        {/* Right Side: Order Summary receipt sidebar */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="rounded-2xl border border-slate-900 bg-[#0D121F]/70 p-5 md:p-6 space-y-4 shadow-lg backdrop-blur-sm">
            <span className="text-[10px] text-slate-500 font-mono tracking-widest block font-bold uppercase">Demonstrativo de Custas</span>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Inscrição Homologada</span>
                <span className="text-slate-300 truncate max-w-[150px] font-medium" title={title}>{title}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Valor de Portfólio</span>
                <span className="font-mono text-white">R$ {basePrice.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>Desconto Chisel Aplicado</span>
                  <span className="font-mono">- R$ {discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-slate-850/60 pt-3.5 flex items-baseline justify-between select-none">
                <span className="text-xs font-bold text-slate-300">Total Líquido Final:</span>
                <span className="text-xl sm:text-2xl font-serif font-black text-white">
                  R$ {finalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Simulated SSL Seal */}
            <div className="pt-4 border-t border-slate-900/50 flex items-center justify-between text-[10px] text-slate-550 font-mono select-none">
              <span className="flex items-center">
                <Lock className="h-3 w-3 mr-1 text-emerald-500" /> Transação Segura SSL
              </span>
              <span>PCI-DSS Validated</span>
            </div>
          </div>

          {/* Secure lawtech info box */}
          <div className="p-4 rounded-2xl bg-slate-900/10 border border-slate-900 space-y-2 select-none leading-relaxed">
            <h4 className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1 font-bold">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Compra Garantida LexAcademy
            </h4>
            <p className="text-[10px] text-slate-500">
              O LexAcademy foi projetado para auditorias de alta fidelidade integrando autenticação criptográfica e notificações webhook automáticas em conformidade com o Banco Central e reguladoras financeiras.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
