/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { getPaymentSettings, updatePaymentSettings, testMercadoPagoConnection } from '../../services/paymentService';
import { PaymentSettings } from '../../types';
import { Shield, Key, Eye, EyeOff, Save, Hammer, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import Swal from 'sweetalert2';

export default function PaymentSettingsAdmin() {
  const [settings, setSettings] = useState<PaymentSettings>({
    environment: 'sandbox',
    publicKey: '',
    accessToken: '',
    clientId: '',
    clientSecret: '',
    webhookUrl: '',
    status: 'inactive'
  });

  const [isTesting, setIsTesting] = useState(false);
  const [showKeys, setShowKeys] = useState(false);

  useEffect(() => {
    setSettings(getPaymentSettings());
  }, []);

  const handleInputChange = (field: keyof PaymentSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const maskValue = (value: string) => {
    if (showKeys || !value) return value;
    if (value.length <= 8) return '•'.repeat(value.length);
    const prefix = value.substring(0, 8);
    return `${prefix}${'•'.repeat(value.length - 8)}`;
  };

  const handleSave = () => {
    updatePaymentSettings(settings);
    Swal.fire({
      icon: 'success',
      title: 'Configurações Salvas!',
      text: 'Credenciais do Mercado Pago e URLs de Webhooks registradas com êxito.',
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#00D1FF'
    });
  };

  const handlePingTest = async () => {
    setIsTesting(true);
    try {
      const response = await testMercadoPagoConnection(settings);
      
      Swal.fire({
        icon: response.success ? 'success' : 'error',
        title: response.success ? 'Handshake Ativo!' : 'Falha na Validação',
        text: response.message,
        footer: `<span style="font-family: monospace; font-size: 11px;">Latência de Handshake: ${response.apiLatencyMs}ms</span>`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: response.success ? '#10B981' : '#EF4444'
      });
    } catch (e) {
      Swal.fire('Erro', 'Incapaz de estabelecer chamada ao gateway fictício.', 'error');
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction */}
      <div className="border-l-2 border-cyan-400 pl-3.5">
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
          Configurações de Faturamento
        </span>
        <h2 className="text-xl font-bold font-serif text-white">Mercado Pago Gateway Integration</h2>
        <p className="text-xs text-slate-400 mt-1">
          Gerencie as credenciais e o ambiente operacional para processamento de transações Pix, cartões e boletos de alunos.
        </p>
      </div>

      {/* Advisory banner warning */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 leading-normal flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Aviso de Arquitetura de Produção:</strong>
          <p className="mt-1 text-[11px] text-slate-350">
            As credenciais sensíveis (Access Tokens e Client Secrets) serão armazenadas apenas no backend futuramente para impedir vazamentos em DevTools. No frontend do LexAcademy, usar apenas dados simulados garantidos pelo sandbox.
          </p>
        </div>
      </div>

      {/* Primary Configuration Container */}
      <div className="bg-[#0D121F]/40 border border-slate-900 rounded-2xl p-5 md:p-8 space-y-6 backdrop-blur-md">
        
        {/* Environment and Status selection row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1.5">Ambiente Operacional</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleInputChange('environment', 'sandbox')}
                className={`flex-1 py-2 py-2.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  settings.environment === 'sandbox'
                    ? 'border-yellow-500 bg-yellow-500/5 text-yellow-500'
                    : 'border-slate-800 bg-slate-900/35 text-slate-450 hover:text-white'
                }`}
              >
                SANDBOX / TESTES
              </button>
              <button
                type="button"
                onClick={() => handleInputChange('environment', 'production')}
                className={`flex-1 py-2 py-2.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  settings.environment === 'production'
                    ? 'border-emerald-500 bg-emerald-500/5 text-emerald-500'
                    : 'border-slate-800 bg-slate-900/35 text-slate-450 hover:text-white'
                }`}
              >
                PRODUÇÃO / LIVE
              </button>
            </div>
            <span className="text-[10px] text-slate-550 block mt-1.5">Regula se o gateway processará faturas fictícias ou reais.</span>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1.5">Status da Integração</label>
            <div className="flex items-center space-x-3 h-10">
              <input
                type="checkbox"
                id="active-settings"
                checked={settings.status === 'active'}
                onChange={(e) => handleInputChange('status', e.target.checked ? 'active' : 'inactive')}
                className="h-5 w-5 rounded bg-slate-950 border-slate-800 accent-cyan-400 cursor-pointer"
              />
              <label htmlFor="active-settings" className="text-xs text-slate-300 font-bold select-none cursor-pointer">
                {settings.status === 'active' ? 'INTEGRAÇÃO ATIVA (ONLINE)' : 'INTEGRAÇÃO INATIVA'}
              </label>
            </div>
          </div>
        </div>

        {/* Credentials Inputs */}
        <div className="pt-4 border-t border-slate-900/60 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-450 uppercase tracking-wider font-bold">Chaves de Barramento Mecânico (Gateway)</span>
            <button
              onClick={() => setShowKeys(!showKeys)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              {showKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showKeys ? 'Ocultar Credenciais' : 'Descriptografar Chaves'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1.5">Public Key (Frontend Safe)</label>
              <div className="relative">
                <input
                  type="text"
                  value={maskValue(settings.publicKey)}
                  onChange={(e) => handleInputChange('publicKey', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 outline-none focus:border-cyan-500"
                  placeholder="APP_USR-f0278ab..."
                />
                <Key className="absolute right-3.5 top-2.5 h-3.5 w-3.5 text-slate-650" />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1.5">Access Token (Sensitive Server Secret)</label>
              <div className="relative">
                <input
                  type="text"
                  value={maskValue(settings.accessToken)}
                  onChange={(e) => handleInputChange('accessToken', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 px-3.5 py-2 rounded-lg text-xs font-mono text-amber-500 outline-none focus:border-cyan-500"
                  placeholder="TEST-849102..."
                />
                <Key className="absolute right-3.5 top-2.5 h-3.5 w-3.5 text-amber-800/30" />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1.5">Client ID</label>
              <input
                type="text"
                value={maskValue(settings.clientId)}
                onChange={(e) => handleInputChange('clientId', e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 outline-none"
                placeholder="4820395029"
              />
            </div>

            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1.5">Client Secret</label>
              <input
                type="text"
                value={maskValue(settings.clientSecret)}
                onChange={(e) => handleInputChange('clientSecret', e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 outline-none"
                placeholder="sh_secret_mp_..."
              />
            </div>
          </div>
        </div>

        {/* Webhook URLs and spring mappings */}
        <div className="pt-4 border-t border-slate-900/60">
          <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1.5">URL de Notificações Webhook IPN (Simulado)</label>
          <input
            type="text"
            value={settings.webhookUrl}
            onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-400 outline-none focus:border-cyan-400"
            placeholder="https://sua-api.com/api/payments/mercadopago/webhook"
          />
          <span className="text-[10px] text-slate-500 font-mono block mt-1.5">
            Mapeada para o RestController do Spring Boot: <strong className="text-cyan-500 select-all">POST /api/payments/mercadopago/webhook</strong>
          </span>
        </div>

        {/* Buttons footer */}
        <div className="pt-5 border-t border-slate-900 flex flex-wrap items-center justify-between gap-3 select-none">
          <button
            type="button"
            onClick={handlePingTest}
            disabled={isTesting}
            className="px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer disabled:opacity-50 transition-colors"
          >
            <Hammer className={`h-4 w-4 ${isTesting ? 'animate-spin' : ''}`} />
            <span>{isTesting ? 'Testando Handshake...' : 'Testar Conexão Fictícia'}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-600 font-bold text-slate-950 text-xs flex items-center space-x-1 transition-colors cursor-pointer font-mono uppercase"
          >
            <Save className="h-4 w-4" />
            <span>Salvar Configurações</span>
          </button>
        </div>

      </div>
    </div>
  );
}
