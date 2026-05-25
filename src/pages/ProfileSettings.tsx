import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, BadgeCheck, Camera, Mail, MapPin, Phone, Save, ShieldCheck, UserRound } from 'lucide-react';
import { useEad } from '../context/EadContext';

const fieldClass = 'w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-600 focus:border-amber-300/70 focus:ring-2 focus:ring-amber-300/15';
const labelClass = 'mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400';

export default function ProfileSettings() {
  const { currentUser, setView, updateUserProfile } = useEad();
  const [form, setForm] = useState({
    name: '',
    email: '',
    title: '',
    avatar: '',
    phone: '',
    oabNumber: '',
    city: '',
    bio: ''
  });

  useEffect(() => {
    if (!currentUser) {
      setView('login');
      return;
    }

    setForm({
      name: currentUser.name || '',
      email: currentUser.email || '',
      title: currentUser.title || '',
      avatar: currentUser.avatar || '',
      phone: currentUser.phone || '',
      oabNumber: currentUser.oabNumber || '',
      city: currentUser.city || '',
      bio: currentUser.bio || ''
    });
  }, [currentUser, setView]);

  if (!currentUser) {
    return null;
  }

  const dashboardView =
    currentUser.role === 'admin' ? 'admin-dashboard' : currentUser.role === 'tutor' ? 'tutor-dashboard' : 'student-dashboard';

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateUserProfile(form);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-900 bg-[#070a10] py-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-amber-300/[0.07] blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-cyan-300/[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setView(dashboardView)}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:border-cyan-300/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao painel
          </button>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-xl shadow-black/20 backdrop-blur">
              <div className="flex items-start gap-5">
                <div className="relative">
                  <img
                    src={form.avatar || currentUser.avatar}
                    alt={form.name || currentUser.name}
                    className="h-24 w-24 rounded-3xl border border-amber-300/25 object-cover shadow-lg shadow-black/30"
                  />
                  <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 text-amber-300">
                    <Camera className="h-4 w-4" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-300">Perfil do usuário</p>
                  <h1 className="mt-2 truncate text-2xl font-black text-white">{form.name || currentUser.name}</h1>
                  <p className="mt-1 text-sm text-slate-400">{form.title || 'Configure seu posicionamento profissional'}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <ShieldCheck className="h-5 w-5 text-cyan-300" />
                  <div>
                    <p className="text-xs font-bold text-white">Tipo de conta</p>
                    <p className="text-[11px] uppercase tracking-widest text-slate-500">{currentUser.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <BadgeCheck className="h-5 w-5 text-amber-300" />
                  <div>
                    <p className="text-xs font-bold text-white">Membro desde</p>
                    <p className="text-[11px] text-slate-500">{currentUser.joinedAt}</p>
                  </div>
                </div>
              </div>
            </aside>

            <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-slate-900/35 p-6 shadow-xl shadow-black/20 backdrop-blur">
              <div className="flex flex-col gap-2 border-b border-slate-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">Configurações</p>
                  <h2 className="mt-2 text-2xl font-black text-white">Dados do perfil</h2>
                  <p className="mt-2 text-sm text-slate-400">Atualize seus dados de identificação, contato e posicionamento profissional.</p>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-amber-500 px-5 py-3 text-sm font-black text-slate-950 transition-all hover:shadow-[0_0_28px_rgba(226,184,89,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80"
                >
                  <Save className="h-4 w-4" />
                  Salvar dados
                </button>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <label>
                  <span className={labelClass}>Nome completo</span>
                  <div className="relative">
                    <UserRound className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                    <input className={`${fieldClass} pl-11`} value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
                  </div>
                </label>

                <label>
                  <span className={labelClass}>E-mail</span>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                    <input className={`${fieldClass} pl-11`} type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
                  </div>
                </label>

                <label>
                  <span className={labelClass}>Título profissional</span>
                  <input className={fieldClass} value={form.title} onChange={(e) => handleChange('title', e.target.value)} placeholder="Ex: Advogado, Bacharel, DPO, Concurseiro OAB" />
                </label>

                <label>
                  <span className={labelClass}>Telefone</span>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                    <input className={`${fieldClass} pl-11`} value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} placeholder="(11) 99999-9999" />
                  </div>
                </label>

                <label>
                  <span className={labelClass}>OAB / Inscrição</span>
                  <input className={fieldClass} value={form.oabNumber} onChange={(e) => handleChange('oabNumber', e.target.value)} placeholder="Ex: OAB/SP 000000 ou Bacharel" />
                </label>

                <label>
                  <span className={labelClass}>Cidade / UF</span>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                    <input className={`${fieldClass} pl-11`} value={form.city} onChange={(e) => handleChange('city', e.target.value)} placeholder="Ex: São Paulo/SP" />
                  </div>
                </label>

                <label className="md:col-span-2">
                  <span className={labelClass}>URL da foto</span>
                  <input className={fieldClass} value={form.avatar} onChange={(e) => handleChange('avatar', e.target.value)} placeholder="https://..." />
                </label>

                <label className="md:col-span-2">
                  <span className={labelClass}>Bio / objetivo atual</span>
                  <textarea
                    className={`${fieldClass} min-h-28 resize-y`}
                    value={form.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    placeholder="Ex: Estou me preparando para a 2ª fase da OAB em Direito do Trabalho e quero organizar minha rotina de estudos."
                  />
                </label>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
