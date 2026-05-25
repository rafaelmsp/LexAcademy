import { useEad } from '../context/EadContext';
import { 
  ShieldCheck, 
  Scale, 
  Cpu, 
  Globe2, 
  ArrowRight, 
  Star, 
  Briefcase, 
  GraduationCap, 
  Users, 
  Check, 
  KeyRound, 
  Award,
  Sparkles,
  ShoppingCart
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const { courses, addToCart, setView, setSelectedCourseId = () => {}, setActiveCourse } = useEad();

  // Selected lawtech pillars
  const pillars = [
    {
      icon: Scale,
      title: "Visual Law e Legal Design",
      desc: "Petições estruturadas com UX refinado para aumentar conversões nos tribunais pátrios."
    },
    {
      icon: Cpu,
      title: "Inteligência Artificial Forense",
      desc: "Automação ética e predição de julgados sem as alucinações de modelos de linguagem genéricos."
    },
    {
      icon: ShieldCheck,
      title: "Compliance e LGPD",
      desc: "Implementação prática passo a passo, governança interna e templates de relatórios de impacto (DPIA)."
    },
    {
      icon: Globe2,
      title: "Cibersegurança e Prova Digital",
      desc: "Cadeia de custódia inabalável utilizando blockchain, criptografia e análise de metadados criminais."
    }
  ];

  const testimonials = [
    {
      name: "Dr. Marcos Vinicius Santos",
      role: "Advogado Tributarista & DPO",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
      content: "A LexAcademy moldou minha transição para o Direito Digital. Hoje, o programa de adequação de LGPD que vendo para indústrias vale 10 vezes o investimento nesta plataforma."
    },
    {
      name: "Dra. Letícia Brandão",
      role: "Consultora de Segurança e Auditora",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
      content: "A metodologia de perícia judicial digital é fantástica. As aulas da cadeia de custódia e ISO 27037 me prepararam integralmente para atuar junto a juizados cíveis paulistas."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center_left,rgba(6,182,212,0.08),transparent_40%)]" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Upper Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 animate-spin" />
              <span>O Futuro da Advocacia é Tecnológico</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-white font-sans"
            >
              Acelere sua Carreira com a Maior <br/>
              <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-cyan-400 bg-clip-text text-transparent">
                Plataforma de Direito e Tecnologia
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-6 max-w-3xl text-sm sm:text-base text-slate-300 leading-relaxed font-sans"
            >
              Formação especializada em <strong className="text-amber-400">Direito Digital, LGPD, Cibersegurança Jurídica</strong> e <strong className="text-cyan-400">IA Forense</strong>. Aprenda diretamente com DPOs, Peritos Federais e advogados de elite, obtendo credenciais seguras para se destacar no mercado contemporâneo.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <button 
                onClick={() => setView('course-explorer')}
                className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] px-6 py-3.5 text-sm font-bold text-slate-950 transition-all transform hover:scale-102 cursor-pointer"
              >
                <span>Inscrever-se na LexAcademy</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button 
                onClick={() => setView('login')}
                className="flex items-center space-x-2 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                <span>Entrar no Portal</span>
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 rounded-2xl border border-slate-900 bg-slate-900/40 p-6 backdrop-blur-sm sm:grid-cols-4"
            >
              <div className="p-2 text-center">
                <p className="text-2xl font-bold text-white font-sans">8.2k+</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-mono font-medium mt-1">Alunos Jurídicos</p>
              </div>
              <div className="p-2 text-center border-l border-slate-800">
                <p className="text-2xl font-bold text-amber-400 font-sans">98%</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-mono font-medium mt-1">Aprovação OAB/ANPD</p>
              </div>
              <div className="p-2 text-center border-l border-slate-800">
                <p className="text-2xl font-bold text-cyan-400 font-sans">15+</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-mono font-medium mt-1">Peritos e DPOs</p>
              </div>
              <div className="p-2 text-center border-l border-slate-800">
                <p className="text-2xl font-bold text-white font-sans">100%</p>
                <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-mono font-medium mt-1">SaaS Prático</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lawtech Features Section */}
      <section id="diferenciais" className="py-20 border-t border-slate-900 bg-slate-950/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold text-amber-500 tracking-widest uppercase font-mono">Pilares Curriculares</h2>
            <p className="mt-3 text-3xl font-extrabold text-white font-sans">Nossos Diferenciais Práticos</p>
            <p className="mt-4 text-slate-400 text-sm">Oferecemos ementas meticulosamente elaboradas por profissionais ativos nas maiores lawtechs e órgãos reguladores federais.</p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pil, idx) => {
              const Icon = pil.icon;
              return (
                <div 
                  key={idx}
                  className="group relative rounded-2xl border border-slate-900 bg-slate-950 p-6 shadow-xl transition-all duration-300 hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(245,158,11,0.05)] hover:-translate-y-1"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 group-hover:bg-amber-500/10 transition-colors">
                    <Icon className="h-6 w-6 text-amber-400 group-hover:text-amber-300 transition-colors" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{pil.title}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{pil.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Cards Gallery (Destaques) */}
      <section className="py-20 bg-slate-900/30 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div>
              <h2 className="text-xs font-bold text-cyan-400 tracking-widest uppercase font-mono">Especializações</h2>
              <p className="mt-2 text-3xl font-extrabold text-white font-sans">Formações Recomendadas</p>
            </div>
            <button 
              onClick={() => setView('course-explorer')}
              className="mt-4 md:mt-0 inline-flex items-center space-x-1 text-sm font-semibold text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              <span>Ver grade completa de cursos</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((crs) => (
              <div 
                key={crs.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition-all hover:border-slate-700/80"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                    <img 
                      src={crs.image} 
                      alt={crs.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 rounded-md bg-slate-950/80 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-amber-400 uppercase tracking-widest">
                      {crs.level}
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                      {crs.category.replace('-', ' ')}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-tight">
                      {crs.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 line-clamp-2">
                      {crs.description}
                    </p>

                    <div className="mt-4 flex items-center space-x-2">
                      <img 
                        src={crs.instructor.avatar} 
                        alt={crs.instructor.name}
                        className="h-6 w-6 rounded-full object-cover"
                      />
                      <span className="text-xs font-medium text-slate-300">{crs.instructor.name}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-900 p-5 bg-slate-950/50 flex items-center justify-between">
                  <div>
                    {crs.discountPrice ? (
                      <div className="flex items-baseline space-x-1.5">
                        <span className="text-lg font-bold text-white">R$ {crs.discountPrice}</span>
                        <span className="text-[11px] text-slate-500 line-through">R$ {crs.price}</span>
                      </div>
                    ) : (
                      <span className="text-lg font-bold text-white">R$ {crs.price}</span>
                    )}
                    <span className="text-[10px] text-slate-500 block mt-0.5">{crs.duration}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => addToCart(crs)}
                      className="rounded-lg bg-slate-900 border border-slate-800 p-2 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Adicionar ao Carrinho"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => {
                        setActiveCourse(crs.id);
                        setView('course-player');
                      }}
                      className="rounded-lg bg-amber-400 hover:bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
                    >
                      Ver Ementa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos (SaaS Multi-tier Pricing) */}
      <section id="planos" className="py-20 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold text-amber-500 tracking-widest uppercase font-mono">Assinaturas</h2>
            <p className="mt-1 text-3xl font-extrabold text-white font-sans">Escolha seu Plano de Carreira</p>
            <p className="mt-4 text-slate-400 text-sm">Torne-se membro completo do LexAcademy para ter acesso irrestrito de forma contínua ou adquira disciplinas individualizadas.</p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Plan 1 */}
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">Mensal</span>
                <h3 className="text-xl font-bold text-white mt-1">Plano Prático</h3>
                <p className="text-xs text-slate-400 mt-2">Excelente para advogados que precisam de solução pontual para casos corporativos urgentes.</p>
                <div className="my-6">
                  <span className="text-3xl font-extrabold text-white">R$ 99</span>
                  <span className="text-slate-500 text-xs"> /mês</span>
                </div>
                <ul className="space-y-3.5 border-t border-slate-900 pt-6">
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-cyan-400" />
                    <span>Acesso a todas videoaulas</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-cyan-400" />
                    <span>Downloads limitados dos PDF</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-cyan-400" />
                    <span>Exames e Certificado digital</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => setView('login')}
                className="mt-8 w-full py-2.5 rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 transition-all font-semibold text-xs cursor-pointer"
              >
                Iniciar plano mensal
              </button>
            </div>

            {/* Plan 2 - Highlighted */}
            <div className="rounded-2xl border-2 border-amber-500/50 bg-slate-950 p-6 flex flex-col justify-between relative shadow-[0_0_25px_rgba(245,158,11,0.1)]">
              <div className="absolute top-0 right-6 transform -translate-y-1/2 rounded-full bg-amber-500 px-3 py-1 text-[9px] font-mono font-bold text-slate-950 uppercase tracking-widest">
                Recomendado
              </div>
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-semibold">Anual</span>
                <h3 className="text-xl font-bold text-white mt-1">LexPass Gold</h3>
                <p className="text-xs text-slate-400 mt-2">Acesso irrestrito a todas as grades de Direito Digital, Cybersecurity, LGPD e IA Forense.</p>
                <div className="my-6">
                  <span className="text-3xl font-extrabold text-amber-400">R$ 79</span>
                  <span className="text-slate-500 text-xs"> /mês (faturado anual)</span>
                </div>
                <ul className="space-y-3.5 border-t border-slate-900 pt-6">
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-amber-400" />
                    <span>Todos os cursos e atualizações semanais</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-amber-400" />
                    <span>Templates de DPIA e pareceres inclusos</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-amber-400" />
                    <span>Conselho profissional OAB consultivo</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => setView('login')}
                className="mt-8 w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all font-bold text-xs cursor-pointer"
              >
                Adquirir LexPass Anual
              </button>
            </div>

            {/* Plan 3 */}
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">Corporativo</span>
                <h3 className="text-xl font-bold text-white mt-1">LegalTech Enterprise</h3>
                <p className="text-xs text-slate-400 mt-2">Adequação corporativa em massa para escritórios de advocacia de médio e grande porte.</p>
                <div className="my-6">
                  <span className="text-xl font-extrabold text-white">Sob Consulta</span>
                  <span className="text-slate-500 text-xsBlock block"> Painéis dedicados</span>
                </div>
                <ul className="space-y-3.5 border-t border-slate-900 pt-6 block text-left">
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-slate-400" />
                    <span>Relatórios de progresso de associados</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-slate-400" />
                    <span>Sessões ao vivo sob demanda</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-slate-400" />
                    <span>Garantia de conformidade ANPD</span>
                  </li>
                </ul>
              </div>
              <a 
                href="mailto:suporte@lexacademy.com.br"
                className="mt-8 w-full block text-center py-2.5 rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 transition-all font-semibold text-xs cursor-pointer"
              >
                Falar com consultor
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-cyan-400 tracking-widest uppercase font-mono">Feedback Real</h2>
            <p className="mt-2 text-3xl font-extrabold text-white font-sans">Opiniões de Operadores do Direito</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((test, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 backdrop-blur-sm">
                <p className="text-xs md:text-sm text-slate-300 italic leading-relaxed">
                  "{test.content}"
                </p>
                <div className="mt-6 flex items-center space-x-3">
                  <img src={test.avatar} alt={test.name} className="h-10 w-10 rounded-full object-cover border border-amber-500/20" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">{test.name}</h4>
                    <p className="text-[10px] text-slate-500">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-900 pb-8">
            <div className="flex items-center space-x-2">
              <Scale className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-bold tracking-wider text-white">LEXACADEMY LTD</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500">
              <span className="hover:text-slate-300 cursor-pointer" onClick={() => setView('landing')}>Home</span>
              <span className="hover:text-slate-300 cursor-pointer" onClick={() => setView('course-explorer')}>Cursos</span>
              <span>Políticas de Privacidade</span>
              <span>Contato Regulatório</span>
            </div>
          </div>

          <p className="mt-8 text-center text-[10px] text-slate-600 leading-relaxed max-w-3xl mx-auto">
            © {new Date().getFullYear()} LexAcademy. Todos os direitos reservados. Em estrita conformidade técnica e ética com a Lei Geral de Proteção de Dados (LGPD) - Lei nº 13.709/2018 e o Código de Ética e Disciplina da Ordem dos Advogados do Brasil (OAB). Os cursos e simulações aqui oferecidos possuem natureza strictly livre-educacional e visam capacitação profissional complementar.
          </p>
        </div>
      </footer>

    </div>
  );
}
