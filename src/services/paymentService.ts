/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Order, Coupon, Plan, PaymentSettings, PaymentLog } from '../types';

// Helper to load/save mock data from LocalStorage for persistence in SPA dev preview
const LS_KEYS = {
  SETTINGS: 'lex_payment_settings',
  ORDERS: 'lex_orders',
  COUPONS: 'lex_coupons',
  PLANS: 'lex_plans',
};

// Initial presets configuration
const DEFAULT_SETTINGS: PaymentSettings = {
  environment: 'sandbox',
  publicKey: 'APP_USR-7b89f2a0-432d-45bf-a61d-db7c6eb2dbe4',
  accessToken: 'APP_USR-841938502395-8291-a982-f38b20d39e23-74839210',
  clientId: '841938502395',
  clientSecret: 'sh_secret_mercadopago_token_ac2045ab89d0c2ee4e90',
  webhookUrl: 'https://ais-dev-ev4kkthmnbyo7y7z2qqzvo.run.app/api/payments/mercadopago/webhook',
  status: 'active',
};

const DEFAULT_COUPONS: Coupon[] = [
  {
    id: 'cup-1',
    code: 'JURIDICO20',
    type: 'percentage',
    value: 20,
    expiryDate: '2026-12-31',
    usageLimit: 150,
    usageCount: 42,
    applicableCourses: ['all'],
    status: 'active',
  },
  {
    id: 'cup-2',
    code: 'DIREITODIGITAL50',
    type: 'percentage',
    value: 50,
    expiryDate: '2026-08-30',
    usageLimit: 30,
    usageCount: 12,
    applicableCourses: ['crs-1'], // Applied to specific course
    status: 'active',
  },
  {
    id: 'cup-3',
    code: 'LEXVALOR100',
    type: 'fixed',
    value: 100,
    expiryDate: '2026-11-20',
    usageLimit: 50,
    usageCount: 5,
    applicableCourses: ['all'],
    status: 'active',
  },
  {
    id: 'cup-4',
    code: 'VEXATA_OFF',
    type: 'percentage',
    value: 15,
    expiryDate: '2026-05-30',
    usageLimit: 100,
    usageCount: 99,
    applicableCourses: ['all'],
    status: 'inactive',
  }
];

const DEFAULT_PLANS: Plan[] = [
  {
    id: 'plan-1',
    name: 'Assinatura Mensal LexPremium',
    type: 'monthly',
    price: 297.00,
    description: 'Acesso imediato a disciplinas selecionadas, simulados e suporte acadêmico.',
    benefits: ['Todas as Trilhas Digitais', 'Suporte Jurídico OAB', 'Emissão de Certidões Ilimitadas'],
    includedCourses: ['crs-1', 'crs-2'],
    status: 'active',
    trialDays: 7,
    accessDays: 30,
    autoRenew: true,
  },
  {
    id: 'plan-2',
    name: 'Anual Prime Masterclass',
    type: 'annual',
    price: 5964.00,
    promoPrice: 4970.00,
    description: 'Nossa formação jurídica híbrida definitiva com certificado chancelado.',
    benefits: ['Acesso de 1 Ano Completo', 'Simulados de Ordem e Casos Reais', 'Acesso Prioritário a Mentorias ao vivo', 'Certificados Chancelados SPC/DPO'],
    includedCourses: ['crs-1', 'crs-2', 'crs-3'],
    status: 'active',
    trialDays: 0,
    accessDays: 365,
    autoRenew: true,
  },
  {
    id: 'plan-3',
    name: 'Curso Avulso - LGPD & Compliance',
    type: 'course',
    price: 2497.00,
    promoPrice: 1797.00,
    description: 'Ementa única focada em adequações corporativas, relatórios de impacto e DPO.',
    benefits: ['Acesso Vitalício', 'Suporte com Doutores Dacia', 'Modelo de Relatório Inclusivo'],
    includedCourses: ['crs-1'],
    status: 'active',
    trialDays: 0,
    accessDays: 999,
    autoRenew: false,
  }
];

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'PED-8472',
    studentName: 'Mariana Alencar Ferreira',
    studentEmail: 'mariana.alencar@oab.org.br',
    itemTitle: 'Anual Prime Masterclass',
    amount: 749.00,
    paymentMethod: 'mercadopago',
    status: 'success',
    date: '24/05/2026',
    gateway: 'Mercado Pago',
    logs: [
      { id: 'log-1', timestamp: '24/05/2026 14:22:15', action: 'Pedido Criado', message: 'Pedido registrado pelo carrinho de compras.' },
      { id: 'log-2', timestamp: '24/05/2026 14:22:20', action: 'Preferência Mercado Pago', message: 'Preferência gerada ID: pref_mp_8492049281' },
      { id: 'log-3', timestamp: '24/05/2026 14:23:05', action: 'Pagamento Iniciado', message: 'Aluno redirecionado para o Sandbox Mercado Pago.' },
      { id: 'log-4', timestamp: '24/05/2026 14:24:11', action: 'Webhook Recebido', message: 'Status de pagamento alterado para approved via webhook.' },
      { id: 'log-5', timestamp: '24/05/2026 14:24:11', action: 'Acesso Liberado', message: 'Chancela pedagógica ativou acesso automático aos cursos incluídos.' }
    ]
  },
  {
    id: 'PED-9102',
    studentName: 'Dr. Roberto Mendes',
    studentEmail: 'roberto@mendesadv.com',
    itemTitle: 'Direito Digital Avançado',
    amount: 299.90,
    paymentMethod: 'pix',
    status: 'pending',
    date: '25/05/2026',
    gateway: 'Mercado Pago',
    logs: [
      { id: 'log-6', timestamp: '25/05/2026T10:11:42', action: 'Pedido Criado', message: 'Iniciada transação de Pix QR Code.' },
      { id: 'log-7', timestamp: '25/05/2026T10:11:45', action: 'Aguardando Webhook', message: 'Notificação do gateway Mercado Pago aguardando liquidação.' }
    ]
  },
  {
    id: 'PED-3058',
    studentName: 'Aline Santos',
    studentEmail: 'aline.santos@reitor.br',
    itemTitle: 'Assinatura Mensal LexPremium',
    amount: 99.90,
    paymentMethod: 'credit_card',
    status: 'refused',
    date: '23/05/2026',
    gateway: 'Mercado Pago',
    logs: [
      { id: 'log-8', timestamp: '23/05/2026 09:12:00', action: 'Pedido Criado', message: 'Iniciada cobrança de cartão de crédito.' },
      { id: 'log-9', timestamp: '23/05/2026 09:12:15', action: 'Negado pelo Emissor', message: 'Mercado Pago rejeitou cartão por saldo insuficiente / restrição temporária.' }
    ]
  }
];

export const getPaymentSettings = (): PaymentSettings => {
  const json = localStorage.getItem(LS_KEYS.SETTINGS);
  if (!json) {
    localStorage.setItem(LS_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  return JSON.parse(json);
};

export const updatePaymentSettings = (settings: PaymentSettings): PaymentSettings => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/admin/payment-settings
   * Request Body: { environment, publicKey, accessToken, clientId, clientSecret, webhookUrl, status }
   * Security constraints: Save access tokens strictly in secure DB/env variables, never return decrypted token to browser.
   */
  localStorage.setItem(LS_KEYS.SETTINGS, JSON.stringify(settings));
  return settings;
};

export const getCoupons = (): Coupon[] => {
  const json = localStorage.getItem(LS_KEYS.COUPONS);
  if (!json) {
    localStorage.setItem(LS_KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    return DEFAULT_COUPONS;
  }
  return JSON.parse(json);
};

export const saveCoupons = (coupons: Coupon[]): void => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/admin/coupons
   * Persists coupons logic to database, ensures coupon checks use server clock.
   */
  localStorage.setItem(LS_KEYS.COUPONS, JSON.stringify(coupons));
};

export const getPlans = (): Plan[] => {
  const json = localStorage.getItem(LS_KEYS.PLANS);
  if (!json) {
    localStorage.setItem(LS_KEYS.PLANS, JSON.stringify(DEFAULT_PLANS));
    return DEFAULT_PLANS;
  }
  return JSON.parse(json);
};

export const savePlans = (plans: Plan[]): void => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/admin/plans
   * Inserts or updates corporate Plans and educational Subscription packages in PostgreSQL.
   */
  localStorage.setItem(LS_KEYS.PLANS, JSON.stringify(plans));
};

export const getOrders = (): Order[] => {
  const json = localStorage.getItem(LS_KEYS.ORDERS);
  if (!json) {
    localStorage.setItem(LS_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    return DEFAULT_ORDERS;
  }
  return JSON.parse(json);
};

export const saveOrders = (orders: Order[]): void => {
  localStorage.setItem(LS_KEYS.ORDERS, JSON.stringify(orders));
};

// SIMULATE SENSITIVE MERCADO PAGO API KEY CONTEXT CONNECTION (FRONTLINE TEST)
export const testMercadoPagoConnection = async (settings: PaymentSettings): Promise<{ success: boolean; message: string; apiLatencyMs: number }> => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/payments/mercadopago/test-connection
   * Uses backend-located access token with Mercado Pago GET /v1/payment_methods to execute physical ping.
   */
  return new Promise((resolve) => {
    setTimeout(() => {
      if (settings.status === 'inactive') {
        resolve({
          success: false,
          message: 'Falha na autenticação: A integração está definida como INATIVA nas chaves.',
          apiLatencyMs: 85
        });
      } else if (!settings.accessToken.startsWith('TEST-') && !settings.accessToken.startsWith('APP_USR-')) {
        resolve({
          success: false,
          message: 'Credenciais inválidas: Mercado Pago Token deve iniciar com "TEST-" ou "APP_USR-".',
          apiLatencyMs: 140
        });
      } else {
        resolve({
          success: true,
          message: `Conexão efetuada com sucesso! Resposta Handshake 200 OK do gateway Mercado Pago em ambiente de [${settings.environment.toUpperCase()}]. Handshake SSL ativo.`,
          apiLatencyMs: Math.floor(Math.random() * 300) + 180
        });
      }
    }, 1200);
  });
};

// APPLY VALUABLE COUPON DISCOUNT LOGIC
export const applyCoupon = (code: string, courseId?: string, currentTotal: number = 0): { success: boolean; discountVal: number; message: string; coupon?: Coupon } => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/payments/coupons/validate
   * Body: { code, courseId, amount }
   */
  const coupons = getCoupons();
  const c = coupons.find(item => item.code.toUpperCase() === code.trim().toUpperCase());
  if (!c) {
    return { success: false, discountVal: 0, message: 'Código de cupom inexistente.' };
  }

  if (c.status === 'inactive') {
    return { success: false, discountVal: 0, message: 'Este cupom foi desativado pela auditoria administrativa.' };
  }

  // Check expiration date
  const now = new Date();
  const expiry = new Date(c.expiryDate);
  if (now > expiry) {
    return { success: false, discountVal: 0, message: 'Prazo expirado: Este cupom expirou em ' + c.expiryDate };
  }

  // Check limit of usages
  if (c.usageCount >= c.usageLimit) {
    return { success: false, discountVal: 0, message: 'Limite de usos atingido pelo cupom LexAcademy.' };
  }

  // Check applicability
  if (courseId && c.applicableCourses.length > 0 && !c.applicableCourses.includes('all') && !c.applicableCourses.includes(courseId)) {
    return { success: false, discountVal: 0, message: 'Este cupom não é aplicável a esta disciplina específica.' };
  }

  let finalDiscount = 0;
  if (c.type === 'percentage') {
    finalDiscount = Number(((currentTotal * c.value) / 100).toFixed(2));
  } else {
    finalDiscount = Math.min(c.value, currentTotal);
  }

  return {
    success: true,
    discountVal: finalDiscount,
    message: `Cupom [${c.code}] aplicado com sucesso! Desconto de ` + (c.type === 'percentage' ? `${c.value}%` : `R$ ${c.value}`),
    coupon: c
  };
};

// CREATE REAL PREFERENCE FOR CHECKOUT REDIRECT SIMULATION
export const createPaymentPreference = async (orderData: {
  studentName: string;
  studentEmail: string;
  itemId: string;
  itemTitle: string;
  price: number;
  paymentMethod: 'pix' | 'credit_card' | 'boleto' | 'mercadopago';
}): Promise<{ success: boolean; preferenceId: string; redirectUrl: string; orderId: string }> => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * POST /api/payments/mercadopago/preference
   * Body: { studentName, studentEmail, itemId, itemTitle, price, paymentMethod }
   * Back-end utilizes Mercado Pago SDK (PreferenceClient) to generate preference.
   */
  return new Promise((resolve) => {
    setTimeout(() => {
      const orderId = `PED-${Math.floor(Math.random() * 8999) + 1000}`;
      const prefId = `pref_lex_${Math.random().toString(36).substring(2, 12)}`;
      
      // Persist the newly created order in our state with logs
      const orderLogs: PaymentLog[] = [
        { id: `log-${Math.random()}`, timestamp: new Date().toLocaleString('pt-BR'), action: 'Pedido Criado', message: `Pedido ${orderId} registrado via checkout estudantil.` },
        { id: `log-${Math.random()}`, timestamp: new Date().toLocaleString('pt-BR'), action: 'Pref-ID Mercado Pago', message: `Preferência gerada ID: ${prefId} no gateway fictício.` },
      ];

      if (orderData.paymentMethod === 'mercadopago') {
        orderLogs.push({ id: `log-${Math.random()}`, timestamp: new Date().toLocaleString('pt-BR'), action: 'Redirecionamento', message: 'Aluno encaminhado para o Checkout Pro Mercado Pago.' });
      } else {
        orderLogs.push({ id: `log-${Math.random()}`, timestamp: new Date().toLocaleString('pt-BR'), action: 'Ordem Gerada', message: `Gabarito de liquidação gerado para método [${orderData.paymentMethod.toUpperCase()}].` });
      }

      const newOrder: Order = {
        id: orderId,
        studentName: orderData.studentName,
        studentEmail: orderData.studentEmail,
        itemTitle: orderData.itemTitle,
        amount: orderData.price,
        paymentMethod: orderData.paymentMethod,
        status: 'pending',
        date: new Date().toLocaleDateString('pt-BR'),
        gateway: 'Mercado Pago',
        logs: orderLogs
      };

      const orders = getOrders();
      saveOrders([newOrder, ...orders]);

      // URL to direct visual simulator to the sandbox gateway page
      const redirectUrl = `checkout-simulation?orderId=${orderId}&amount=${orderData.price}&title=${encodeURIComponent(orderData.itemTitle)}&method=${orderData.paymentMethod}`;

      resolve({
        success: true,
        preferenceId: prefId,
        redirectUrl,
        orderId
      });
    }, 800);
  });
};

// GET STATUS OF PEDIDO WITH REFRESH LOGS
export const getPaymentStatus = (orderId: string): Order | null => {
  /**
   * BACKEND CORRESPONDING ENDPOINT:
   * GET /api/payments/status/{orderId}
   */
  const orders = getOrders();
  return orders.find(o => o.id === orderId) || null;
};

// UPDATE STATUS OF THE ENERGETIC ORDER SIMULATION (e.g. Approved / Refused / Analysing)
export const updateOrderStatus = (orderId: string, newStatus: Order['status'], explanation?: string): Order | null => {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index === -1) return null;

  const order = orders[index];
  const updatedLogs = [...order.logs];
  
  updatedLogs.push({
    id: `log-${Math.random()}`,
    timestamp: new Date().toLocaleString('pt-BR'),
    action: 'Transição de Status',
    message: `Notificação webhook processada: status alterado para [${newStatus.toUpperCase()}]. ${explanation || ''}`
  });

  if (newStatus === 'success') {
    updatedLogs.push({
      id: `log-${Math.random()}`,
      timestamp: new Date().toLocaleString('pt-BR'),
      action: 'Acesso Liberado',
      message: 'Chancela pedagógica ativou acesso automático aos cursos.'
    });
  }

  const updatedOrder: Order = {
    ...order,
    status: newStatus,
    logs: updatedLogs
  };

  orders[index] = updatedOrder;
  saveOrders(orders);
  return updatedOrder;
};
