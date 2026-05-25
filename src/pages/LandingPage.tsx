import { useEad } from '../context/EadContext';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Cpu,
  FileCheck2,
  Fingerprint,
  Globe2,
  Landmark,
  Layers3,
  Network,
  Scale,
  SearchCheck,
  ShieldCheck,
  ShieldHalf,
  ShoppingCart,
  Sparkles,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { Course } from '../types';

const sectionMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut' }
};

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center'
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'center' | 'left';
}) {
  return (
    <motion.div
      {...sectionMotion}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(0,209,255,0.75)]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>
    </motion.div>
  );
}

function HeroDashboardMockup() {
  const panels = [
    { icon: FileCheck2, title: 'Peça Profissional', value: 'roteiro por área', tone: 'text-cyan-300', bg: 'bg-cyan-400/10' },
    { icon: SearchCheck, title: 'Questões Discursivas', value: 'resposta por camadas', tone: 'text-amber-300', bg: 'bg-amber-400/10' },
    { icon: Scale, title: 'Vade Mecum', value: 'consulta estratégica', tone: 'text-emerald-300', bg: 'bg-emerald-400/10' },
    { icon: Award, title: 'Simulados OAB', value: 'espelho de correção', tone: 'text-violet-300', bg: 'bg-violet-400/10' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative mx-auto mt-12 max-w-xl lg:mt-0"
      aria-label="Mockup visual da plataforma LexAcademy"
    >
      <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute right-0 top-14 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-4 shadow-2xl shadow-black/45 backdrop-blur-xl">
        <div className="rounded-[1.5rem] border border-slate-800/80 bg-[#07101d]/95 p-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10">
                <Scale className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">OAB 2ª Fase Cockpit</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">peça, questões e reta final</p>
              </div>
            </div>
            <div className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300 sm:block">
              Online
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {panels.map((panel) => {
              const Icon = panel.icon;
              return (
                <div
                  key={panel.title}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-4 shadow-lg shadow-black/15"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${panel.bg}`}>
                    <Icon className={`h-5 w-5 ${panel.tone}`} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-white">{panel.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{panel.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Plano de aprovação</p>
                <p className="mt-1 text-lg font-bold text-white">2ª Fase OAB - Reta Final</p>
              </div>
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950">82%</span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-slate-800">
              <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-cyan-400 to-amber-300 shadow-[0_0_18px_rgba(0,209,255,0.35)]" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 top-10 hidden rounded-2xl border border-amber-400/20 bg-slate-950/80 p-3 shadow-xl shadow-black/30 backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 text-amber-300" />
          <span className="text-[11px] font-bold text-white">Método para peça profissional</span>
        </div>
      </div>
      <div className="absolute -right-3 bottom-16 hidden rounded-2xl border border-cyan-400/20 bg-slate-950/80 p-3 shadow-xl shadow-black/30 backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-300" />
          <span className="text-[11px] font-bold text-white">Reta final organizada</span>
        </div>
      </div>
    </motion.div>
  );
}

function HeroSection({ onStart, onTracks }: { onStart: () => void; onTracks: () => void }) {
  const authorityBadges = ['Peça Profissional', 'Questões Discursivas', 'Vade Mecum', 'Simulados', 'Reta Final'];

  return (
    <section className="relative overflow-hidden border-b border-slate-900 pt-16 sm:pt-20 lg:pt-24">
      <div className="absolute inset-0 tech-grid-bg" />
      <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-400/[0.08] blur-3xl" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-400/[0.09] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-200 shadow-[0_0_26px_rgba(226,184,89,0.08)]">
            <Sparkles className="h-3.5 w-3.5" />
            Agora com preparação intensiva para 2ª fase OAB
          </div>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Passe na 2ª fase da OAB com método de peça,
            <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-cyan-300 bg-clip-text text-transparent">
              questões discursivas e simulados corrigidos
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Preparação premium para a prova prático-profissional: escolha sua área, aprenda a identificar
            a peça correta, responda discursivas com fundamento legal, treine com simulados e chegue à prova
            com um plano claro de execução.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-amber-500 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_0_28px_rgba(226,184,89,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(226,184,89,0.36)] ${focusRing}`}
            >
              Começar preparação OAB
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onTracks}
              className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/10 ${focusRing}`}
            >
              Ver plano da 2ª fase
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ['7 áreas', 'Civil, Penal, Trabalho e mais'],
              ['60h', 'peças, questões e simulados'],
              ['21 dias', 'roteiro de reta final']
            ].map(([value, label]) => (
              <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <p className="text-xl font-black text-white">{value}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {authorityBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1.5 text-[11px] font-semibold text-slate-300 backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        <HeroDashboardMockup />
      </div>
    </section>
  );
}

function DifferentialsSection() {
  const differentials = [
    { icon: Scale, title: 'Direito + Tecnologia', text: 'Conteúdo jurídico aplicado ao ambiente digital, contratos, provas e processos.' },
    { icon: Cpu, title: 'Inteligência Artificial aplicada', text: 'Uso prático de IA para pesquisa, pareceres, automação e produtividade jurídica.' },
    { icon: ShieldCheck, title: 'Compliance e LGPD', text: 'Governança de dados, bases legais, DPIA, contratos e atuação como DPO.' },
    { icon: Fingerprint, title: 'Cibersegurança e Prova Digital', text: 'Cadeia de custódia, preservação de evidências e perícia digital forense.' },
    { icon: FileCheck2, title: 'Simulados e avaliações', text: 'Exercícios, provas, revisão de fundamentos e aferição de aproveitamento.' },
    { icon: Award, title: 'Certificação profissional', text: 'Certificados digitais para comprovar evolução e posicionamento no mercado.' }
  ];

  return (
    <section id="diferenciais" className="border-b border-slate-900 bg-[#070a10] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Diferenciais"
          title="Uma formação jurídica pensada para o mercado digital"
          description="A LexAcademy combina repertório jurídico, visão tecnológica e prática comercial para formar profissionais prontos para demandas atuais de escritórios, empresas e legaltechs."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                {...sectionMotion}
                className="group rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-xl shadow-black/10 backdrop-blur transition-all hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-cyan-300/[0.055] hover:shadow-[0_0_34px_rgba(0,209,255,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 transition-colors group-hover:border-cyan-300/30 group-hover:bg-cyan-300/10">
                  <Icon className="h-6 w-6 text-amber-300 transition-colors group-hover:text-cyan-300" />
                </div>
                <h3 className="mt-5 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OabSecondPhaseSection({ onStart }: { onStart: () => void }) {
  const areas = ['Civil', 'Penal', 'Trabalho', 'Constitucional', 'Administrativo', 'Tributário', 'Empresarial'];
  const deliverables = [
    { icon: FileCheck2, title: 'Peça profissional sem travar', text: 'Método para identificar a peça, montar estrutura e fechar pedidos com segurança.' },
    { icon: SearchCheck, title: 'Questões discursivas objetivas', text: 'Resposta por camadas: fundamento legal, tese, aplicação ao caso e conclusão.' },
    { icon: Scale, title: 'Vade Mecum estratégico', text: 'Marcação, consulta rápida e uso do índice para ganhar tempo durante a prova.' },
    { icon: Award, title: 'Simulados corrigidos', text: 'Treino em cenário real com checklist de pontuação e plano de reta final.' }
  ];

  return (
    <section id="oab" className="relative overflow-hidden border-b border-slate-900 bg-[#090d14] py-20">
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-amber-300/[0.08] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-300/[0.08] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <motion.div {...sectionMotion}>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-200">
            <Landmark className="h-3.5 w-3.5" />
            Produto principal da plataforma
          </span>
          <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl">
            O curso foi desenhado para uma coisa: transformar sua preparação da 2ª fase em execução de prova.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            Você não precisa só "assistir aula". Precisa saber reconhecer a peça, estruturar a resposta,
            fundamentar sem perder tempo, consultar o Vade Mecum com estratégia e treinar no padrão da banca.
            Este é o núcleo comercial da LexAcademy para quem está entre a primeira aprovação e a carteira da OAB.
          </p>

          <div className="mt-6 rounded-3xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
            <p className="text-sm font-bold text-amber-100">Chamada principal</p>
            <p className="mt-2 text-2xl font-black leading-tight text-white">
              Da dúvida na peça à resposta organizada: prepare-se para escrever como a banca espera corrigir.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {areas.map((area) => (
              <span key={area} className="rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-slate-300">
                {area}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-amber-500 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_0_28px_rgba(226,184,89,0.22)] transition-all hover:-translate-y-0.5 ${focusRing}`}
            >
              Quero passar na 2ª fase
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#planos"
              className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-300/5 px-6 py-3 text-sm font-bold text-cyan-100 transition-all hover:bg-cyan-300/10 ${focusRing}`}
            >
              Ver plano OAB
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div {...sectionMotion} className="grid gap-4 sm:grid-cols-2">
          {deliverables.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 backdrop-blur transition-all hover:-translate-y-1 hover:border-amber-300/35">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300/10">
                  <Icon className="h-6 w-6 text-amber-200" />
                </div>
                <h3 className="mt-5 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function CourseCard({
  course,
  index,
  onView,
  onAddToCart
}: {
  course: Course;
  index: number;
  onView: (courseId: string) => void;
  onAddToCart: (course: Course) => void;
}) {
  const badges = ['Mais vendido', 'Novo', 'Premium', 'Com certificado'];
  const price = course.discountPrice ?? course.price;

  return (
    <motion.article
      {...sectionMotion}
      className="group flex overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-xl shadow-black/20 backdrop-blur transition-all hover:-translate-y-1 hover:border-amber-300/35 hover:shadow-[0_0_36px_rgba(226,184,89,0.1)]"
    >
      <div className="flex w-full flex-col">
        <div className="relative h-56 overflow-hidden bg-slate-900">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-300 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-950">
              {badges[index % badges.length]}
            </span>
            <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-200 backdrop-blur">
              {course.category.replace('-', ' ')}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-400">
            <span className="rounded-full border border-slate-700/70 px-2.5 py-1">{course.level}</span>
            <span className="rounded-full border border-slate-700/70 px-2.5 py-1">{course.duration.split('-')[0].trim()}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 px-2.5 py-1">
              <Award className="h-3 w-3 text-amber-300" />
              Certificado
            </span>
          </div>

          <h3 className="mt-4 text-lg font-bold leading-snug text-white transition-colors group-hover:text-amber-200">
            {course.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{course.description}</p>

          <div className="mt-5 flex items-center gap-3 border-t border-slate-800/80 pt-5">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="h-9 w-9 rounded-full border border-amber-300/20 object-cover"
            />
            <div>
              <p className="text-xs font-semibold text-white">{course.instructor.name}</p>
              <p className="text-[10px] text-slate-500">{course.enrolledStudents.toLocaleString('pt-BR')} alunos</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xl font-black text-white">{formatCurrency(price)}</p>
              {course.discountPrice && <p className="text-xs text-slate-500 line-through">{formatCurrency(course.price)}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onAddToCart(course)}
                aria-label={`Adicionar ${course.title} ao carrinho`}
                className={`rounded-2xl border border-slate-700/70 bg-slate-900/80 p-3 text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-cyan-200 ${focusRing}`}
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onView(course.id)}
                className={`rounded-2xl bg-amber-300 px-4 py-3 text-xs font-black text-slate-950 transition-all hover:bg-amber-200 ${focusRing}`}
              >
                Ver curso
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CoursesSection({
  courses,
  onView,
  onAddToCart
}: {
  courses: Course[];
  onView: (courseId: string) => void;
  onAddToCart: (course: Course) => void;
}) {
  return (
    <section id="cursos" className="border-b border-slate-900 bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            align="left"
            eyebrow="Cursos"
            title="Cursos para aprovação, prática jurídica e tecnologia aplicada"
            description="Comece pela preparação da 2ª fase da OAB ou avance para formações completas em Direito Digital, LGPD, IA jurídica e perícia digital."
          />
          <button
            type="button"
            onClick={() => document.getElementById('trilhas')?.scrollIntoView({ behavior: 'smooth' })}
            className={`inline-flex w-fit items-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-300/5 px-5 py-3 text-sm font-bold text-cyan-200 transition-colors hover:bg-cyan-300/10 ${focusRing}`}
          >
            Explorar trilhas
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {courses.slice(0, 3).map((course, index) => (
            <div key={course.id}>
              <CourseCard
                course={course}
                index={index}
                onView={onView}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    ['01', 'Escolha sua trilha', 'Selecione o caminho profissional de acordo com sua meta.'],
    ['02', 'Assista às aulas', 'Acompanhe aulas objetivas com linguagem jurídica e tecnológica.'],
    ['03', 'Faça exercícios e provas', 'Teste domínio técnico com simulados e avaliações.'],
    ['04', 'Use materiais de apoio', 'Acesse modelos, checklists, peças e mapas de estudo.'],
    ['05', 'Receba certificado', 'Emita certificado digital após aproveitamento mínimo.'],
    ['06', 'Aplique na prática', 'Converta conhecimento em atuação profissional e serviços.' ]
  ];

  return (
    <section className="border-b border-slate-900 bg-[#07101d] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Como funciona"
          title="Da escolha da trilha à aplicação em casos reais"
          description="A jornada foi desenhada para reduzir atrito, manter progressão clara e conectar aprendizado com entregáveis úteis no cotidiano jurídico."
        />

        <div className="relative mt-14">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-amber-300 to-transparent lg:left-1/2 lg:block" />
          <div className="grid gap-5 lg:grid-cols-2">
            {steps.map(([number, title, text], index) => (
              <motion.article
                key={title}
                {...sectionMotion}
                className={`relative rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-xl shadow-black/10 backdrop-blur ${
                  index % 2 === 0 ? 'lg:mr-10' : 'lg:ml-10 lg:translate-y-10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-cyan-300 text-sm font-black text-slate-950">
                    {number}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TracksSection({ onStart }: { onStart: () => void }) {
  const tracks = [
    { icon: Globe2, title: 'Trilha Direito Digital', desc: 'Marco Civil, crimes digitais, responsabilidade civil e contratos tecnológicos.', modules: '6 módulos', level: 'Iniciante' },
    { icon: ShieldHalf, title: 'Trilha LGPD e Compliance', desc: 'Governança, bases legais, mapeamento de dados e atuação como DPO.', modules: '8 módulos', level: 'Avançado' },
    { icon: Cpu, title: 'Trilha IA Jurídica', desc: 'Pesquisa assistida, prompts jurídicos, automação e limites éticos da IA.', modules: '5 módulos', level: 'Intermediário' },
    { icon: Fingerprint, title: 'Trilha Perícia Digital', desc: 'Evidência eletrônica, cadeia de custódia e laudos forenses digitais.', modules: '7 módulos', level: 'Avançado' },
    { icon: Landmark, title: 'Trilha Prática Processual', desc: 'Atuação estratégica, peças, provas, audiências e fluxos processuais.', modules: '6 módulos', level: 'Intermediário' },
    { icon: Network, title: 'Trilha Legaltech', desc: 'Produtos jurídicos digitais, operação SaaS, atendimento e escala comercial.', modules: '4 módulos', level: 'Executivo' }
  ];

  return (
    <section id="trilhas" className="border-b border-slate-900 bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trilhas profissionais"
          title="Escolha uma rota de especialização com posicionamento claro"
          description="Cada trilha reúne cursos, práticas e avaliações para formar competências vendáveis no mercado jurídico-tecnológico."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <motion.article
                key={track.title}
                {...sectionMotion}
                className="group rounded-3xl border border-white/10 bg-slate-900/35 p-6 transition-all hover:-translate-y-1 hover:border-amber-300/35 hover:bg-slate-900/65"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10">
                    <Icon className="h-6 w-6 text-cyan-300" />
                  </div>
                  <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[10px] font-bold uppercase text-amber-200">
                    {track.level}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{track.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{track.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-5">
                  <span className="text-xs font-semibold text-slate-300">{track.modules}</span>
                  <button
                    type="button"
                    onClick={onStart}
                    className={`inline-flex items-center gap-1 text-xs font-bold text-amber-200 transition-colors hover:text-amber-100 ${focusRing}`}
                  >
                    Começar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PricingSection({ onStart }: { onStart: () => void }) {
  const plans = [
    {
      name: 'Plano OAB 2ª Fase',
      price: 'R$ 997',
      note: 'acesso até a prova',
      desc: 'Preparação focada para peça profissional, questões discursivas, Vade Mecum e simulados.',
      features: ['Curso completo 2ª fase OAB', 'Plano de estudo de 21 dias', 'Modelos de peças e checklists', 'Simulados com espelho de correção', 'Reta final guiada'],
      highlighted: true,
      cta: 'Garantir preparação OAB'
    },
    {
      name: 'Plano Essencial',
      price: 'R$ 297',
      note: '/mês',
      desc: 'Para iniciar com cursos selecionados de alta demanda jurídica e certificação.',
      features: ['Acesso a cursos selecionados', 'Exercícios e simulados', 'Certificado digital', 'Materiais de apoio'],
      highlighted: false,
      cta: 'Escolher plano'
    },
    {
      name: 'Plano Profissional',
      price: 'R$ 497',
      note: '/mês no anual',
      desc: 'Para advogados, DPOs e consultores que querem acesso amplo e contínuo.',
      features: ['Todas as trilhas', 'Provas e certificações', 'Modelos práticos', 'Atualizações prioritárias', 'Comunidade profissional'],
      highlighted: false,
      cta: 'Começar plano profissional'
    },
    {
      name: 'Plano Enterprise',
      price: 'Sob consulta',
      note: 'times e escritórios',
      desc: 'Para escritórios, departamentos jurídicos e programas internos de capacitação.',
      features: ['Painel de equipe', 'Relatórios de progresso', 'Turmas dedicadas', 'Suporte consultivo'],
      highlighted: false,
      cta: 'Falar com consultor'
    }
  ];

  return (
    <section id="planos" className="border-b border-slate-900 bg-[#070a10] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Planos"
          title="Planos claros, com destaque para aprovação na 2ª fase da OAB"
          description="O plano OAB foi criado para quem precisa de foco, método e treino até a prova. Os demais planos mantêm a evolução em legaltech, LGPD, IA e prática profissional."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              {...sectionMotion}
              className={`relative flex flex-col rounded-3xl border p-7 shadow-xl shadow-black/20 ${
                plan.highlighted
                  ? 'border-amber-300/50 bg-slate-950 shadow-[0_0_42px_rgba(226,184,89,0.16)]'
                  : 'border-white/10 bg-slate-950/70'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute right-6 top-0 -translate-y-1/2 rounded-full bg-amber-300 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
                  OAB em foco
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{plan.desc}</p>
              <div className="mt-7">
                <span className={plan.highlighted ? 'text-4xl font-black text-amber-200' : 'text-3xl font-black text-white'}>
                  {plan.price}
                </span>
                <span className="ml-2 text-xs text-slate-500">{plan.note}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3 border-t border-slate-800 pt-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className={plan.highlighted ? 'h-4 w-4 text-amber-300' : 'h-4 w-4 text-cyan-300'} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onStart}
                className={`mt-8 rounded-2xl px-5 py-3 text-sm font-black transition-all ${focusRing} ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 hover:shadow-[0_0_30px_rgba(226,184,89,0.28)]'
                    : 'border border-slate-700 bg-slate-900/70 text-white hover:border-cyan-300/40 hover:bg-cyan-300/10'
                }`}
              >
                {plan.cta}
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  const stats = [
    ['+8.000', 'alunos'],
    ['+15', 'trilhas'],
    ['4.9/5', 'avaliação média'],
    ['+3.200', 'certificados emitidos']
  ];
  const testimonials = [
    {
      name: 'Dra. Letícia Brandão',
      role: 'Consultora de Segurança e Auditora',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'A trilha de perícia digital me deu repertório técnico para discutir prova eletrônica com segurança em casos reais.'
    },
    {
      name: 'Dr. Marcos Santos',
      role: 'Advogado e DPO',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'A formação em LGPD virou serviço recorrente no escritório. O conteúdo é direto, aplicável e comercialmente útil.'
    },
    {
      name: 'Amanda Costa',
      role: 'Compliance Officer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'Gostei da combinação de aulas, simulados e materiais. A plataforma passa confiança para estudar e aplicar.'
    }
  ];

  return (
    <section id="comunidade" className="border-b border-slate-900 bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Prova social"
          title="Uma comunidade em expansão no Direito Digital"
          description="Números, depoimentos e resultados de alunos que utilizam a plataforma para crescer em áreas jurídicas de alta demanda."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <motion.div
              key={label}
              {...sectionMotion}
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 text-center backdrop-blur"
            >
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              {...sectionMotion}
              className="rounded-3xl border border-white/10 bg-slate-900/35 p-6"
            >
              <div className="flex gap-1 text-amber-300" aria-label="Avaliação cinco estrelas">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300">"{item.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="h-11 w-11 rounded-full border border-amber-300/20 object-cover" />
                <div>
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    ['O curso tem certificado?', 'Sim. As trilhas e cursos elegíveis possuem certificado digital após conclusão e aproveitamento mínimo.'],
    ['Posso acessar pelo celular?', 'Sim. A interface é responsiva para desktop, tablet e celular.'],
    ['Tem provas e exercícios?', 'Sim. A plataforma inclui exercícios, simulados, provas e revisão de fundamentos jurídicos.'],
    ['O pagamento é seguro?', 'Sim. O fluxo atual simula ambiente seguro e está preparado para integração com gateway real.'],
    ['Há integração com Mercado Pago?', 'A interface já possui fluxo de checkout e simulação para futura integração completa com Mercado Pago.'],
    ['O conteúdo é atualizado?', 'A proposta da plataforma contempla atualização contínua em IA, LGPD, legaltech e prática digital.']
  ];

  return (
    <section id="faq" className="border-b border-slate-900 bg-[#070a10] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <SectionHeader
          align="left"
          eyebrow="FAQ"
          title="Perguntas frequentes"
          description="Respostas rápidas para avaliar acesso, certificação, pagamentos e estrutura da plataforma."
        />

        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <motion.details
              key={question}
              {...sectionMotion}
              className="group rounded-2xl border border-white/10 bg-slate-950/70 p-5 open:border-cyan-300/25"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-white">
                {question}
                <ChevronRight className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-4 text-sm leading-6 text-slate-400">{answer}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterSection({ onNavigate }: { onNavigate: (view: 'landing' | 'course-explorer' | 'login') => void }) {
  const linkClass = `text-sm text-slate-400 transition-colors hover:text-white ${focusRing}`;

  return (
    <footer className="bg-slate-950 py-14 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-slate-900 pb-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className={`flex items-center gap-3 text-left ${focusRing}`}
              aria-label="Ir para o início da LexAcademy"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-300/10">
                <Scale className="h-5 w-5 text-amber-300" />
              </span>
              <span>
                <span className="block text-lg font-black tracking-tight text-white">LEXACADEMY</span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">Legaltech education</span>
              </span>
            </button>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Plataforma EAD jurídico-tecnológica para formar profissionais em Direito Digital, IA, LGPD, perícia digital e prática jurídica.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white">Links úteis</h3>
            <div className="mt-5 flex flex-col gap-3">
              <button type="button" onClick={() => onNavigate('course-explorer')} className={linkClass}>Cursos</button>
              <a href="#trilhas" className={linkClass}>Trilhas</a>
              <a href="#planos" className={linkClass}>Planos</a>
              <a href="#faq" className={linkClass}>FAQ</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white">Institucional</h3>
            <div className="mt-5 flex flex-col gap-3">
              <span className="text-sm text-slate-400">Termos de uso</span>
              <span className="text-sm text-slate-400">Política de privacidade</span>
              <span className="text-sm text-slate-400">Contato</span>
              <span className="text-sm text-slate-400">Segurança</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white">Redes</h3>
            <div className="mt-5 flex flex-col gap-3">
              <span className="text-sm text-slate-400">LinkedIn</span>
              <span className="text-sm text-slate-400">Instagram</span>
              <span className="text-sm text-slate-400">YouTube</span>
              <a href="mailto:contato@lexacademy.com.br" className={linkClass}>contato@lexacademy.com.br</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LexAcademy. Todos os direitos reservados.</p>
          <p>Ambiente educacional preparado para backend, painel admin e Mercado Pago.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  const { courses, addToCart, setView, setActiveCourse } = useEad();

  const goToOabOffer = () => {
    document.getElementById('oab')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewCourse = (courseId: string) => {
    setActiveCourse(courseId);
    setView('course-player');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-300 selection:text-slate-950">
      <HeroSection onStart={() => setView('login')} onTracks={goToOabOffer} />
      <OabSecondPhaseSection onStart={() => setView('login')} />
      <DifferentialsSection />
      <CoursesSection courses={courses} onView={handleViewCourse} onAddToCart={addToCart} />
      <HowItWorksSection />
      <TracksSection onStart={() => setView('login')} />
      <PricingSection onStart={() => setView('login')} />
      <SocialProofSection />
      <FAQSection />
      <FooterSection onNavigate={setView} />
    </div>
  );
}
