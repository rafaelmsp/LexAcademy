import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  BookOpen, 
  Video, 
  DollarSign, 
  Settings, 
  FolderLock, 
  FileText, 
  GraduationCap, 
  Award, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Edit3, 
  Upload, 
  Eye, 
  CheckCircle, 
  PlusCircle, 
  Tag, 
  HelpCircle,
  FileDown,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Swal from 'sweetalert2';
import { Course, Module, Lesson } from '../../types';

interface CourseFormModalProps {
  course: Course | null;
  onClose: () => void;
  onSave: (course: Course) => void;
  categoryOptions: { value: string; label: string }[];
  levelOptions: string[];
}

export default function CourseFormModal({
  course,
  onClose,
  onSave,
  categoryOptions,
  levelOptions
}: CourseFormModalProps) {
  // 1. ACTIVE TAB STATE
  const [activeTab, setActiveTab] = useState<'geral' | 'midia' | 'precos' | 'config' | 'didatica' | 'exercicios' | 'prova' | 'certificado'>('geral');

  // 2. MOCK UPLOAD STATE
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [bannerPreview, setBannerPreview] = useState<string>('');
  const [trailerPreview, setTrailerPreview] = useState<string>('');
  const [isUploading, setIsUploading] = useState<string | null>(null);

  // 3. MASTER REACT STATE (Initializes either with editing course specs or empty defaults)
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<Course['category']>('direito-digital');
  const [level, setLevel] = useState<Course['level']>('Iniciante');
  const [language, setLanguage] = useState('Português (BR)');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');

  // Professor profile
  const [instructorName, setInstructorName] = useState('');
  const [instructorRole, setInstructorRole] = useState('');
  const [instructorAvatar, setInstructorAvatar] = useState('');
  const [instructorBio, setInstructorBio] = useState('');

  // Media
  const [image, setImage] = useState('');
  const [banner, setBanner] = useState('');
  const [videoTrailer, setVideoTrailer] = useState('');

  // Financial Controls
  const [price, setPrice] = useState<number>(399);
  const [discountPrice, setDiscountPrice] = useState<number>(0);
  const [isFree, setIsFree] = useState(false);
  const [planType, setPlanType] = useState<'monthly' | 'annual' | 'course'>('course');
  const [couponCode, setCouponCode] = useState('LEXSTART20');
  const [couponDiscount, setCouponDiscount] = useState<number>(20);

  // Extended Advanced Configurations
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [certificateAuto, setCertificateAuto] = useState(true);
  const [allowDownload, setAllowDownload] = useState(true);
  const [allowComments, setAllowComments] = useState(true);
  const [hasFinalExam, setHasFinalExam] = useState(true);

  // Dynamic Didactica (Course -> Modules -> Aulas)
  const [modules, setModules] = useState<Module[]>([]);
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  // Intermediate Quiz Exercises
  const [quizzes, setQuizzes] = useState<{
    id: string;
    text: string;
    options: string[];
    correctAnswerIndex: number;
    points: number;
    feedback: string;
  }[]>([]);

  // Final exam specs
  const [finalExamMinScore, setFinalExamMinScore] = useState<number>(70);
  const [finalExamDuration, setFinalExamDuration] = useState<number>(60);
  const [finalExamQuestionCount, setFinalExamQuestionCount] = useState<number>(10);
  const [finalExamAutoApprove, setFinalExamAutoApprove] = useState(true);

  // Certificate customization config
  const [certHours, setCertHours] = useState<number>(36);
  const [certSignatureName, setCertSignatureName] = useState('Dra. Helena Mendes de Souza');
  const [certSignatureRole, setCertSignatureRole] = useState('Desembargadora Federal e Reitora LexAcad');

  // 4. ON LOAD: POPULATE EXISTING DYNAMIC STATE
  useEffect(() => {
    if (course) {
      setTitle(course.title || '');
      setSubtitle((course as any).subtitle || 'Especialização e Prática de Nível Avançado');
      setSlug((course as any).slug || course.title.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-'));
      setCategory(course.category || 'direito-digital');
      setLevel(course.level || 'Iniciante');
      setLanguage((course as any).language || 'Português (BR)');
      setDescription(course.description || '');
      setLongDescription((course as any).longDescription || 'Este programa abrange discussões constitucionais aprofundadas sobre responsabilidades eletrônicas e governança regulatória nas Cortes do país.');
      
      setInstructorName(course.instructor?.name || '');
      setInstructorRole(course.instructor?.role || '');
      setInstructorAvatar(course.instructor?.avatar || '');
      setInstructorBio(course.instructor?.bio || '');

      setImage(course.image || '');
      setThumbnailPreview(course.image || '');
      setBanner((course as any).banner || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=400');
      setBannerPreview((course as any).banner || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=400');
      setVideoTrailer((course as any).videoTrailer || 'https://www.w3schools.com/html/mov_bbb.mp4');
      setTrailerPreview((course as any).videoTrailer || 'https://www.w3schools.com/html/mov_bbb.mp4');

      setPrice(course.price || 0);
      setDiscountPrice(course.discountPrice || 0);
      setIsFree((course as any).isFree || false);
      setPlanType((course as any).planType || 'course');
      setCouponCode((course as any).couponCode || 'PROLEX');
      setCouponDiscount((course as any).couponDiscount || 15);

      setPublished((course as any).published !== false);
      setFeatured((course as any).featured || false);
      setCertificateAuto((course as any).certificateAuto !== false);
      setAllowDownload((course as any).allowDownload !== false);
      setAllowComments((course as any).allowComments !== false);
      setHasFinalExam((course as any).hasFinalExam !== false);

      setModules(course.modules || []);
      setQuizzes((course as any).quizzes || [
        {
          id: 'q-1',
          text: 'Qual o fundamento legal correto para o legítimo interesse estabelecido na Lei Geral de Proteção de Dados?',
          options: ['Artigo 7º, Inciso IX', 'Artigo 11, Inciso II', 'Artigo 8º, Parágrafo 4º', 'Artigo 14 da LGPD'],
          correctAnswerIndex: 0,
          points: 10,
          feedback: 'O legítimo interesse para tratamento de dados pessoais encontra escopo no Art. 7º, IX da LGPD.'
        }
      ]);

      if ((course as any).finalExamConfig) {
        setFinalExamMinScore((course as any).finalExamConfig.minScore || 70);
        setFinalExamDuration((course as any).finalExamConfig.durationMinutes || 60);
        setFinalExamQuestionCount((course as any).finalExamConfig.questionCount || 10);
        setFinalExamAutoApprove((course as any).finalExamConfig.autoApprove !== false);
      }

      if ((course as any).certificateConfig) {
        setCertHours((course as any).certificateConfig.hours || 36);
        setCertSignatureName((course as any).certificateConfig.signatureName || 'Dra. Helena Mendes de Souza');
        setCertSignatureRole((course as any).certificateConfig.signatureRole || 'Desembargadora Federal e Reitora LexAcad');
      }
    } else {
      // PREFILL SECURE PRESETS FOR NEW PREMIUM COURSES
      setTitle('');
      setSubtitle('Formação Executiva Avançada para Advocacia Corporativa');
      setSlug('');
      setCategory('direito-digital');
      setLevel('Intermediário');
      setLanguage('Português (BR)');
      setDescription('');
      setLongDescription('Através de um currículo construído para altas exigências, o discente dominará doutrinas unificadas do Superior Tribunal de Justiça e técnicas aplicadas em Compliance Legal.');

      setInstructorName('Dra. Helena Mendes');
      setInstructorRole('Doutora em Direito Constitucional pela USP');
      setInstructorAvatar('https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150');
      setInstructorBio('Pioneira em auditorias de proteção regulatória de dados pessoais nas instâncias públicas do governo federal.');

      setImage('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=400');
      setThumbnailPreview('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=400');
      setBanner('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=400');
      setBannerPreview('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=400');
      setVideoTrailer('https://www.w3schools.com/html/mov_bbb.mp4');
      setTrailerPreview('https://www.w3schools.com/html/mov_bbb.mp4');

      setPrice(499);
      setDiscountPrice(349);
      setIsFree(false);
      setPlanType('course');
      setCouponCode('LEXCORES20');
      setCouponDiscount(20);

      setPublished(true);
      setFeatured(true);
      setCertificateAuto(true);
      setAllowDownload(true);
      setAllowComments(true);
      setHasFinalExam(true);

      // Default Template structure (Course -> Modules -> Aulas)
      setModules([
        {
          id: 'mod-1',
          title: 'Módulo de Ambientação: Arcabouço Teórico e Introdução',
          lessons: [
            {
              id: 'les-template-1',
              title: 'Aula Magna: Boas-vindas ao LexJuridicus Academy',
              duration: '12:45',
              videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              description: 'Neste encontro definiremos o escopo pragmático das diretrizes jurisprudenciais estudadas.',
              resources: ['Ementa_Geral_Programa.pdf'],
              comments: []
            }
          ]
        }
      ]);

      setQuizzes([
        {
          id: 'q-default',
          text: 'Qual o papel fundamental do DPO no tratamento ético corporativo de metadados sigilosos?',
          options: ['Emitir Pareceres de RIOD', 'Realizar auditoria unicamente contábil', 'Determinar demissões jurídicas', 'Reconfigurar fisicamente servidores de rede'],
          correctAnswerIndex: 0,
          points: 10,
          feedback: 'O DPO é encarregado de confeccionar e expedir o Relatório de Impacto à Proteção de Dados (RIOD).'
        }
      ]);
    }
  }, [course]);

  // AUTO SLUG GENERATOR
  useEffect(() => {
    if (!course) {
      const generated = title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // remove accents
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
      setSlug(generated);
    }
  }, [title]);

  // 5. SIMULATED RESILIENT UPLOADS
  const triggerMockUpload = (field: 'thumbnail' | 'banner' | 'trailer', value: string) => {
    setIsUploading(field);
    setTimeout(() => {
      if (field === 'thumbnail') {
        setImage(value);
        setThumbnailPreview(value);
      } else if (field === 'banner') {
        setBanner(value);
        setBannerPreview(value);
      } else if (field === 'trailer') {
        setVideoTrailer(value);
        setTrailerPreview(value);
      }
      setIsUploading(null);
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Mídia carregada e compilada com sucesso!',
        showConfirmButton: false,
        timer: 1800,
        background: '#0F172A',
        color: '#F8FAFC'
      });
    }, 900);
  };

  // 6. DIDACTIC WORKSPACE HELPERS
  const handleAddModule = () => {
    const newModuleId = `mod-${Math.floor(Math.random() * 9999) + 1000}`;
    const newModule: Module = {
      id: newModuleId,
      title: `Novo Módulo ${modules.length + 1}: Especifique o Título da Unidade`,
      lessons: []
    };
    setModules([...modules, newModule]);
  };

  const handleRemoveModule = (modId: string) => {
    setModules(modules.filter(m => m.id !== modId));
  };

  const handleUpdateModuleTitle = (modId: string, text: string) => {
    setModules(modules.map(m => m.id === modId ? { ...m, title: text } : m));
  };

  const moveModule = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === modules.length - 1) return;

    const updated = [...modules];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setModules(updated);
  };

  // LESSON HELPERS
  const handleAddLesson = (modId: string) => {
    const newLessonId = `les-${Math.floor(Math.random() * 9999) + 1000}`;
    const newLesson: Lesson = {
      id: newLessonId,
      title: `Aula de Casos Práticos ${Math.floor(Math.random() * 10) + 1}`,
      duration: '15:00',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      description: 'Análise pragmática focada em teses advocatícias e defesas regulatórias.',
      resources: ['Manual_Jurisprudencia_Exemplo.pdf'],
      comments: []
    };

    setModules(modules.map(m => {
      if (m.id !== modId) return m;
      return {
        ...m,
        lessons: [...m.lessons, newLesson]
      };
    }));
  };

  const handleUpdateLessonField = (modId: string, lesId: string, key: keyof Lesson, value: any) => {
    setModules(modules.map(m => {
      if (m.id !== modId) return m;
      return {
        ...m,
        lessons: m.lessons.map(l => l.id === lesId ? { ...l, [key]: value } : l)
      };
    }));
  };

  const handleRemoveLesson = (modId: string, lesId: string) => {
    setModules(modules.map(m => {
      if (m.id !== modId) return m;
      return {
        ...m,
        lessons: m.lessons.filter(l => l.id !== lesId)
      };
    }));
  };

  // QUIZ BUILDER HELPERS
  const handleAddQuizQuestion = () => {
    const newQuizId = `quiz-${Math.floor(Math.random() * 9999) + 1000}`;
    setQuizzes([...quizzes, {
      id: newQuizId,
      text: 'Insira a nova questão jurídica com base nas ementas propostas?',
      options: ['Alternativa A', 'Alternativa B', 'Alternativa C', 'Alternativa D'],
      correctAnswerIndex: 0,
      points: 10,
      feedback: 'A alternativa de resposta selecionada fundamenta-se nos princípios consolidados.'
    }]);
  };

  const handleUpdateQuizField = (index: number, key: string, value: any) => {
    const updated = [...quizzes];
    (updated[index] as any)[key] = value;
    setQuizzes(updated);
  };

  const handleUpdateQuizOption = (quizIdx: number, optIdx: number, value: string) => {
    const updated = [...quizzes];
    updated[quizIdx].options[optIdx] = value;
    setQuizzes(updated);
  };

  const handleRemoveQuizQuestion = (index: number) => {
    setQuizzes(quizzes.filter((_, idx) => idx !== index));
  };

  // 7. FORM SUBMISSION
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo Obrigatório',
        text: 'Insira um título profissional e polido para o curso.',
        background: '#0F172A',
        color: '#F8FAFC',
        confirmButtonColor: '#E2B859'
      });
      return;
    }

    // Compose cohesive course model
    const finalizedCourse: Course = {
      id: course?.id || `crs-${Math.floor(Math.random() * 900) + 100}`,
      title,
      description,
      category,
      level,
      duration: `${modules.reduce((acc, curr) => acc + curr.lessons.length * 2, 0) + certHours}h - Acadêmicas`,
      rating: course?.rating || 4.9,
      image: image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=400',
      price: isFree ? 0 : Number(price),
      discountPrice: isFree ? 0 : (discountPrice ? Number(discountPrice) : undefined),
      modules,
      enrolledStudents: course?.enrolledStudents || 0,
      
      // Extended fields
      subtitle,
      slug,
      published,
      featured,
      instructor: {
        name: instructorName || 'Dra. Helena Mendes',
        role: instructorRole || 'Catedrática em Regulação Constitucional Digital',
        avatar: instructorAvatar || 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150',
        bio: instructorBio || 'Reconhecida comendadora e especialista em integridade de dados forenses.'
      },
      ...{
        longDescription,
        language,
        banner,
        videoTrailer,
        isFree,
        planType,
        couponCode,
        couponDiscount,
        allowDownload,
        allowComments,
        hasFinalExam,
        quizzes,
        finalExamConfig: {
          minScore: finalExamMinScore,
          durationMinutes: finalExamDuration,
          questionCount: finalExamQuestionCount,
          autoApprove: finalExamAutoApprove
        },
        certificateConfig: {
          hours: certHours,
          signatureName: certSignatureName,
          signatureRole: certSignatureRole
        }
      } as any
    };

    onSave(finalizedCourse);
  };

  // Styling helpers
  const tabItemClass = (tab: typeof activeTab) => {
    const isActive = activeTab === tab;
    return `relative flex items-center space-x-2 px-3 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider font-bold transition-all border shrink-0 cursor-pointer ${
      isActive 
        ? 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400 font-semibold' 
        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700'
    }`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4">
      {/* Container glassmorphic card */}
      <div className="relative max-w-5xl w-full bg-slate-950/90 border border-slate-800/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Glow indicator at top border */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-amber-500 to-cyan-400 shadow-[0_2px_15px_rgba(0,209,255,0.4)]" />
        
        {/* Modal superior head */}
        <div className="px-6 py-4 border-b border-slate-900 flex items-center justify-between bg-slate-900/30 select-none">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-bold block">SaaS Enterprise Suite</span>
              <h2 className="text-base font-bold text-white font-serif mt-0.5">
                {course ? `EDITAR DISCIPLINA • ${course.title}` : 'CADASTRAR NOVA DISCIPLINA PREMIUM'}
              </h2>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-slate-900 text-slate-500 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Selection Row (Horizontal Scrollable) */}
        <div className="px-6 py-2.5 bg-slate-950/50 border-b border-slate-900 flex items-center gap-2 overflow-x-auto scrollbar-hide select-none shrink-0">
          <button type="button" onClick={() => setActiveTab('geral')} className={tabItemClass('geral')}>
            <BookOpen className="h-3.5 w-3.5" /> <span>Geral</span>
          </button>
          <button type="button" onClick={() => setActiveTab('midia')} className={tabItemClass('midia')}>
            <Video className="h-3.5 w-3.5" /> <span>Mídia</span>
          </button>
          <button type="button" onClick={() => setActiveTab('precos')} className={tabItemClass('precos')}>
            <DollarSign className="h-3.5 w-3.5" /> <span>Preços</span>
          </button>
          <button type="button" onClick={() => setActiveTab('config')} className={tabItemClass('config')}>
            <Settings className="h-3.5 w-3.5" /> <span>Configurações</span>
          </button>
          <button type="button" onClick={() => setActiveTab('didatica')} className={tabItemClass('didatica')}>
            <FolderLock className="h-3.5 w-3.5" /> <span>Didática ({modules.length})</span>
          </button>
          <button type="button" onClick={() => setActiveTab('exercicios')} className={tabItemClass('exercicios')}>
            <HelpCircle className="h-3.5 w-3.5" /> <span>Exercícios ({quizzes.length})</span>
          </button>
          <button type="button" onClick={() => setActiveTab('prova')} className={tabItemClass('prova')}>
            <GraduationCap className="h-3.5 w-3.5" /> <span>Prova Final</span>
          </button>
          <button type="button" onClick={() => setActiveTab('certificado')} className={tabItemClass('certificado')}>
            <Award className="h-3.5 w-3.5" /> <span>Certificado</span>
          </button>
        </div>

        {/* MAIN FORM BODY (SCROLLABLE) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* TAB 1: GENERAL SPECIFICATIONS */}
            {activeTab === 'geral' && (
              <motion.div
                key="tab-geral"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Identificação e Linguagem Curricular</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Defina as premissas institucionais e ementas do curso.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Título do Programa</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: LGPD e Proteção de Dados na Saúde Pública"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Slug Link (URL-Friendly)</label>
                    <input 
                      type="text" 
                      required
                      placeholder="ex-lgpd-na-saude-publica"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full bg-slate-900 text-slate-500 rounded-lg border border-slate-800 text-xs p-2.5 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Subtítulo Conciso</label>
                    <input 
                      type="text" 
                      placeholder="Especialização Executiva e Prática de Nível Superior"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Nível</label>
                      <select 
                        value={level}
                        onChange={(e) => setLevel(e.target.value as Course['level'])}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none"
                      >
                        {levelOptions.map(l => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Categoria</label>
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value as Course['category'])}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none"
                      >
                        {categoryOptions.map(cat => (
                          <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Idioma</label>
                      <input 
                        type="text"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Descrição Curta (Ementa)</label>
                    <textarea 
                      rows={4}
                      placeholder="Descrição rápida usada em listas de cursos e catálogo do aluno..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Metodologia e Detalhamento da Ementa</label>
                    <textarea 
                      rows={4}
                      placeholder="Descrição ampla contendo competências teóricas, legislações estudadas e público-alvo de alta performance..."
                      value={longDescription}
                      onChange={(e) => setLongDescription(e.target.value)}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Docente / Professor Subform */}
                <div className="p-5 rounded-xl border border-slate-900 bg-slate-950/40 space-y-4">
                  <div className="border-l-2 border-amber-500 pl-3">
                    <h4 className="text-xs font-bold text-amber-500 uppercase font-mono tracking-wider">Docência Constitucional Especializada</h4>
                    <p className="text-[10px] text-slate-500">Insira a chancelaria acadêmica do professor encarregado.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 block mb-1">Nome Completo do Doutrinador</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Dra. Helena Mendes"
                        value={instructorName}
                        onChange={(e) => setInstructorName(e.target.value)}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 block mb-1">Titulação / Cargo Principal</label>
                      <input 
                        type="text" 
                        placeholder="Catedrática em Direito Digital e DPO"
                        value={instructorRole}
                        onChange={(e) => setInstructorRole(e.target.value)}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-slate-500 block mb-1">Link de Foto do Perfil (URL)</label>
                      <input 
                        type="text" 
                        placeholder="https://images.unsplash.com/..."
                        value={instructorAvatar}
                        onChange={(e) => setInstructorAvatar(e.target.value)}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-400 p-2 outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-mono text-slate-500 block mb-1">Resumo Curricular (Mini Bio)</label>
                    <textarea 
                      rows={2}
                      placeholder="Mini biografia profissional para engajamento acadêmico de alta performance..."
                      value={instructorBio}
                      onChange={(e) => setInstructorBio(e.target.value)}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2 outline-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: MEDIA PREVIEWS & DEMO LINKS */}
            {activeTab === 'midia' && (
              <motion.div
                key="tab-midia"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Identidade Visual & Teaser Teatral</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Defina os banners e vídeos de fechamento para aquisição de alunos.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Thumbnail Component */}
                  <div className="space-y-3 bg-slate-900/30 p-4 rounded-xl border border-slate-900">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">1. Thumbnail (600x400)</span>
                    
                    <div className="aspect-video relative rounded-lg border border-slate-800 overflow-hidden bg-slate-950 flex items-center justify-center">
                      {thumbnailPreview ? (
                        <img src={thumbnailPreview} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-[10px] text-slate-600 font-mono">Sem Visualização</span>
                      )}
                      
                      {isUploading === 'thumbnail' && (
                        <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center text-[10px] font-mono text-cyan-400">
                          Auditando metadados...
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Cole a URL final da Thumbnail..."
                        value={image}
                        onChange={(e) => {
                          setImage(e.target.value);
                          setThumbnailPreview(e.target.value);
                        }}
                        className="w-full bg-slate-950/60 border border-slate-850 rounded-lg p-1.5 text-[10px] text-slate-300 font-mono outline-none"
                      />
                      
                      <button 
                        type="button"
                        onClick={() => triggerMockUpload('thumbnail', 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600&h=400')}
                        className="w-full py-1 bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-sans hover:text-white rounded flex items-center justify-center cursor-pointer"
                      >
                        <Upload className="h-3 w-3 mr-1" /> Simular Upload Presets
                      </button>
                    </div>
                  </div>

                  {/* Banner Landscape Component */}
                  <div className="space-y-3 bg-slate-900/30 p-4 rounded-xl border border-slate-900">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">2. Banner de Cabeçalho (1200x400)</span>
                    
                    <div className="aspect-video relative rounded-lg border border-slate-800 overflow-hidden bg-slate-950 flex items-center justify-center">
                      {bannerPreview ? (
                        <img src={bannerPreview} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-[10px] text-slate-600 font-mono">Sem Visualização</span>
                      )}
                      
                      {isUploading === 'banner' && (
                        <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center text-[10px] font-mono text-cyan-400">
                          Redimensionando mídia...
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Cole a URL final do Banner..."
                        value={banner}
                        onChange={(e) => {
                          setBanner(e.target.value);
                          setBannerPreview(e.target.value);
                        }}
                        className="w-full bg-slate-950/60 border border-slate-850 rounded-lg p-1.5 text-[10px] text-slate-300 font-mono outline-none"
                      />
                      
                      <button 
                        type="button"
                        onClick={() => triggerMockUpload('banner', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200&h=400')}
                        className="w-full py-1 bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-sans hover:text-white rounded flex items-center justify-center cursor-pointer"
                      >
                        <Upload className="h-3 w-3 mr-1" /> Simular Upload Presets
                      </button>
                    </div>
                  </div>

                  {/* Trailer Component */}
                  <div className="space-y-3 bg-slate-900/30 p-4 rounded-xl border border-slate-900">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">3. Vídeo de Apresentação (Teaser)</span>
                    
                    <div className="aspect-video relative rounded-lg border border-slate-800 overflow-hidden bg-slate-950 flex items-center justify-center">
                      {trailerPreview ? (
                        <video 
                          src={trailerPreview} 
                          controls 
                          className="h-full w-full object-cover bg-slate-950 pointer-events-auto"
                        />
                      ) : (
                        <span className="text-[10px] text-slate-600 font-mono">Player Vazio</span>
                      )}

                      {isUploading === 'trailer' && (
                        <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center text-[10px] font-mono text-cyan-400">
                          Verificando codec MP4...
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Cole a URL final do Vídeo MP4..."
                        value={videoTrailer}
                        onChange={(e) => {
                          setVideoTrailer(e.target.value);
                          setTrailerPreview(e.target.value);
                        }}
                        className="w-full bg-slate-950/60 border border-slate-850 rounded-lg p-1.5 text-[10px] text-slate-300 font-mono outline-none"
                      />
                      
                      <button 
                        type="button"
                        onClick={() => triggerMockUpload('trailer', 'https://www.w3schools.com/html/mov_bbb.mp4')}
                        className="w-full py-1 bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-sans hover:text-white rounded flex items-center justify-center cursor-pointer"
                      >
                        <Upload className="h-3 w-3 mr-1" /> Simular Trailer Curto
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: PRICING STRATEGIES */}
            {activeTab === 'precos' && (
              <motion.div
                key="tab-precos"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Faturamento & Planos Corporativos</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Defina precificações avulsas, cupons ou modelos recorrentes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Is Free Choice */}
                  <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-xl space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">Modelo de Ingresso</span>
                    
                    <div className="flex items-center justify-between py-2">
                      <span className="text-xs text-slate-350">Curso Gratuito</span>
                      
                      <button
                        type="button"
                        onClick={() => setIsFree(!isFree)}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                          isFree ? 'bg-cyan-500' : 'bg-slate-800'
                        }`}
                      >
                        <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ${
                          isFree ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-500">Se ativo, anula valores monetários de venda e expõe como cortesia jurídica.</p>
                  </div>

                  {/* Normal Price */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Valor do Curso (R$)</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-xs">R$</div>
                      <input 
                        type="number" 
                        disabled={isFree}
                        value={isFree ? 0 : price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className={`w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 pl-9 outline-none ${isFree ? 'opacity-40' : ''}`}
                      />
                    </div>
                  </div>

                  {/* Discount Price */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Valor Promocional (R$)</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-xs">R$</div>
                      <input 
                        type="number" 
                        disabled={isFree}
                        value={isFree ? 0 : discountPrice}
                        onChange={(e) => setDiscountPrice(Number(e.target.value))}
                        className={`w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 pl-9 outline-none ${isFree ? 'opacity-40' : ''}`}
                      />
                    </div>
                  </div>

                  {/* Plan Choice */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Plano Contratual</label>
                    <select
                      disabled={isFree}
                      value={planType}
                      onChange={(e) => setPlanType(e.target.value as any)}
                      className={`w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none ${isFree ? 'opacity-40' : ''}`}
                    >
                      <option value="course">Comercialização Avulsa</option>
                      <option value="monthly">Assinatura Mensal</option>
                      <option value="annual">Anuidade Premium</option>
                    </select>
                  </div>
                </div>

                {/* Simulated Coupon Widget */}
                <div className="p-5 rounded-xl border border-slate-900 bg-slate-900/10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-amber-500 font-sans flex items-center uppercase tracking-wide">
                      <Tag className="h-4 w-4 mr-1.5 text-amber-500" /> Cupom Promocional de Lançamento
                    </span>
                    <p className="text-[11px] text-slate-450">Configure o código para campanhas mercadológicas de afiliados e mídias.</p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 block mb-1">Código Promocional</span>
                        <input 
                          type="text" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                          className="w-full bg-slate-950 text-xs text-amber-400 border border-slate-850 rounded p-1.5 font-mono uppercase"
                          placeholder="EXAM20"
                        />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 block mb-1">Desconto (%)</span>
                        <input 
                          type="number" 
                          value={couponDiscount}
                          onChange={(e) => setCouponDiscount(Number(e.target.value))}
                          className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-850 rounded p-1.5 font-mono"
                          placeholder="20"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Gorgeous visual Coupon Card */}
                  <div className="relative h-28 rounded-xl border border-dashed border-amber-500/20 bg-slate-950 flex flex-col items-center justify-center overflow-hidden p-4 select-none">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-950 border-r border-amber-500/20 rounded-full" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-950 border-l border-amber-500/20 rounded-full" />
                    
                    <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase mb-1">Cupom Ativo no Checkout</span>
                    <span className="text-lg font-mono font-black text-amber-400 tracking-widest">{couponCode || 'NENHUM'}</span>
                    <span className="text-[11px] font-semibold text-slate-400 mt-1">Concede <span className="text-emerald-400 font-bold">{couponDiscount}% OFF</span> na contratação</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: ADVANCED CONFIGS */}
            {activeTab === 'config' && (
              <motion.div
                key="tab-config"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Diretrizes Regulatórias & Comportamentais</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Disparadores éticos e liberações de mídias de suporte pedagógico.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  
                  {/* Toggle list */}
                  {[
                    { title: 'Status de Publicação', desc: 'Disponível imediatamente no catálogo de vendas.', val: published, change: setPublished, toggleColor: 'bg-cyan-500' },
                    { title: 'Curso em Destaque', desc: 'Promove ao topo com tag recomendada no explorer.', val: featured, change: setFeatured, toggleColor: 'bg-amber-500' },
                    { title: 'Certificado Automático', desc: 'Dispare o PDF assim que aprovado no exame.', val: certificateAuto, change: setCertificateAuto, toggleColor: 'bg-cyan-500' },
                    { title: 'Download de Materiais', desc: 'Permitir que o aluno salve ementas e apostilas.', val: allowDownload, change: setAllowDownload, toggleColor: 'bg-cyan-500' },
                    { title: 'Modulo de Comentários', desc: 'Liberar fórum de discussões jurídicas.', val: allowComments, change: setAllowComments, toggleColor: 'bg-cyan-500' },
                    { title: 'Exigir Prova Final', desc: 'Torna obrigatório o exame para chancela final.', val: hasFinalExam, change: setHasFinalExam, toggleColor: 'bg-cyan-500' },
                  ].map((cfg, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/30 border border-slate-900 rounded-xl flex flex-col justify-between h-28 transition-all hover:border-slate-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white uppercase font-mono tracking-wide">{cfg.title}</span>
                        
                        <button
                          type="button"
                          onClick={() => cfg.change(!cfg.val)}
                          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                            cfg.val ? cfg.toggleColor : 'bg-slate-800'
                          }`}
                        >
                          <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ${
                            cfg.val ? 'translate-x-4' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                      <p className="text-[10px] text-slate-500 leading-relaxed mt-2">{cfg.desc}</p>
                    </div>
                  ))}

                </div>
              </motion.div>
            )}

            {/* TAB 5: DIDACTICA WORKSPACE (Interactive modules / classes editor) */}
            {activeTab === 'didatica' && (
              <motion.div
                key="tab-didatica"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-l-2 border-cyan-400 pl-3">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Organização Curricular (Grade Didática)</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Adicione módulos pedagógicos e suas respectivas classes e vídeos.</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddModule}
                    className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-xs font-mono uppercase tracking-wider font-bold flex items-center space-x-1 transition-all cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> <span>Inserir Módulo</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {modules.length === 0 ? (
                    <div className="p-12 border border-dashed border-slate-800 rounded-xl text-center">
                      <p className="text-xs text-slate-500">Nenhum módulo didático estruturado nesta disciplina. Toque em "Inserir Módulo" para iniciar.</p>
                    </div>
                  ) : (
                    modules.map((mod, idx) => (
                      <div key={mod.id} className="rounded-xl border border-slate-900 bg-slate-900/15 p-4 space-y-3.5 relative overflow-hidden">
                        {/* Upper module control ribbon */}
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2 bg-slate-950/20 -mx-4 px-4 sticky top-0 select-none">
                          <div className="flex items-center space-x-3 flex-1 mr-4">
                            <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/25 px-2 py-0.5 rounded border border-cyan-500/10">
                              MÓDULO {idx + 1}
                            </span>
                            <input 
                              type="text"
                              value={mod.title}
                              onChange={(e) => handleUpdateModuleTitle(mod.id, e.target.value)}
                              className="bg-transparent text-xs font-bold text-white outline-none border-b border-transparent focus:border-slate-800 focus:bg-slate-950/50 py-0.5 px-1.5 rounded flex-1 placeholder-slate-500 transition-all font-serif"
                              placeholder="Ementeie o Título do Módulo..."
                            />
                          </div>

                          <div className="flex items-center space-x-1">
                            <button
                              type="button"
                              onClick={() => moveModule(idx, 'up')}
                              disabled={idx === 0}
                              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded disabled:opacity-20 cursor-pointer"
                              title="Subir Módulo"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveModule(idx, 'down')}
                              disabled={idx === modules.length - 1}
                              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded disabled:opacity-20 cursor-pointer"
                              title="Descer Módulo"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveModule(mod.id)}
                              className="p-1.5 hover:bg-red-950/30 text-slate-500 hover:text-red-400 rounded cursor-pointer"
                              title="Deletar Módulo"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Interactive Classroom List inside this module */}
                        <div className="space-y-3.5 py-1.5">
                          {mod.lessons?.length === 0 ? (
                            <p className="text-[10px] text-slate-550 italic px-4 py-2 border border-slate-900 border-dashed rounded-lg bg-slate-950/10 select-none">
                              Nenhuma aula cadastrada neste módulo corporativo. Clique no botão de inserção abaixo para anexar classes de vídeo.
                            </p>
                          ) : (
                             mod.lessons?.map((les, lessonIdx) => {
                               const isExpanded = expandedLessonId === les.id;
                               
                               const insertTag = (tagType: string) => {
                                 const currentText = les.textArticle || '';
                                 let template = '';
                                 switch (tagType) {
                                   case 'title':
                                     template = '\n[TITULO] Insira o Título do Bloco aqui [/TITULO]\n';
                                     break;
                                   case 'subtitle':
                                     template = '\n[SUBTITULO] Insira o Subtítulo da Seção aqui [/SUBTITULO]\n';
                                     break;
                                   case 'paragraph':
                                     template = '\nInsira um parágrafo de análise técnica jurídica aqui.\n';
                                     break;
                                   case 'citation':
                                     template = '\n[CITAÇÃO] "Insira uma citação ou citação doutrinária neste espaço." [/CITAÇÃO]\n';
                                     break;
                                   case 'jurisprudence':
                                     template = '\n[JURISPRUDENCIA] [Número do REsp ou Súmula] "Tese jurisprudencial unificada das cortes superiores." [/JURISPRUDENCIA]\n';
                                     break;
                                   case 'legalCode':
                                     template = '\n[LEI] [Artigo ou Lei] Art. Xº ... [/LEI]\n';
                                     break;
                                   case 'attention':
                                     template = '\n[ATENÇÃO] [Alerta] Nota importante recomendada para exames e ordem prática. [/ATENÇÃO]\n';
                                     break;
                                   case 'flowchart':
                                     template = '\n[FLUXOGRAMA] Passo 1: Descrição A / Passo 2: Descrição B / Passo 3: Descrição C [/FLUXOGRAMA]\n';
                                     break;
                                   case 'infographic':
                                     template = '\n[INFOGRAFICO] Ponto 1: Detalhe A / Ponto 2: Detalhe B / Ponto 3: Detalhe C [/INFOGRÁFICO]\n';
                                     break;
                                 }
                                 handleUpdateLessonField(mod.id, les.id, 'textArticle', currentText + template);
                               };

                               const handleAddLocalExercise = () => {
                                 const currentEx = les.exercises || [];
                                 const newEx = {
                                   id: `ex-${Math.floor(Math.random() * 9999)}`,
                                   question: 'Qual o correto entendimento regulatório sobre a adequação às instâncias?',
                                   options: ['Alternativa A de resposta', 'Alternativa B de resposta', 'Alternativa C de resposta', 'Alternativa D de resposta'],
                                   correctIdx: 0,
                                   explanation: 'Justificativa estruturada com base no ordenamento.',
                                   legalBasis: 'Dispositivo Legal Adequado.'
                                 };
                                 handleUpdateLessonField(mod.id, les.id, 'exercises', [...currentEx, newEx]);
                               };

                               const handleRemoveLocalExercise = (exIdx: number) => {
                                 const currentEx = les.exercises || [];
                                 handleUpdateLessonField(mod.id, les.id, 'exercises', currentEx.filter((_, idx) => idx !== exIdx));
                               };

                               const handleUpdateLocalExerciseField = (exIdx: number, field: string, value: any) => {
                                 const currentEx = [...(les.exercises || [])];
                                 if (currentEx[exIdx]) {
                                   currentEx[exIdx] = { ...currentEx[exIdx], [field]: value };
                                   handleUpdateLessonField(mod.id, les.id, 'exercises', currentEx);
                                 }
                               };

                               const handleUpdateLocalExerciseOption = (exIdx: number, optIdx: number, value: string) => {
                                 const currentEx = [...(les.exercises || [])];
                                 if (currentEx[exIdx]) {
                                   const updatedOptions = [...currentEx[exIdx].options];
                                   updatedOptions[optIdx] = value;
                                   currentEx[exIdx] = { ...currentEx[exIdx], options: updatedOptions };
                                   handleUpdateLessonField(mod.id, les.id, 'exercises', currentEx);
                                 }
                               };

                               const handleAddLocalMaterial = () => {
                                 const currentMat = les.materialsList || [];
                                 const newMat = {
                                   id: `mat-${Math.floor(Math.random() * 9999)}`,
                                   name: 'Parecer_Tecnico_Blindagem.pdf',
                                   type: 'pdf',
                                   size: '1.2 MB',
                                   description: 'Documento técnico abordando pareceres e adequações estruturadas.',
                                   previewContent: '--- PARECER DE AUDITORIA COMPLEMENTAR ---\nDetalhes e precedentes recomendados para a prática advocatícia.'
                                 };
                                 handleUpdateLessonField(mod.id, les.id, 'materialsList', [...currentMat, newMat]);
                               };

                               const handleRemoveLocalMaterial = (matId: string) => {
                                 const currentMat = les.materialsList || [];
                                 handleUpdateLessonField(mod.id, les.id, 'materialsList', currentMat.filter(m => m.id !== matId));
                               };

                               const handleUpdateLocalMaterialField = (matId: string, field: string, value: any) => {
                                 const currentMat = les.materialsList || [];
                                 handleUpdateLessonField(mod.id, les.id, 'materialsList', currentMat.map(m => m.id === matId ? { ...m, [field]: value } : m));
                               };

                               return (
                                 <div key={les.id} className="border border-slate-900 rounded-xl overflow-hidden bg-slate-950/20 p-1 space-y-2">
                                   
                                   {/* Upper Lesson Controls Row */}
                                   <div className="p-3 bg-slate-950/40 rounded-lg flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                                     <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 flex-1 w-full">
                                       {/* Title & Index */}
                                       <div className="sm:col-span-2 space-y-1">
                                         <div className="flex items-center space-x-1.5">
                                           <span className="text-[9px] font-mono text-slate-505">AULA {idx + 1}.{lessonIdx + 1}</span>
                                         </div>
                                         <input 
                                           type="text"
                                           value={les.title}
                                           onChange={(e) => handleUpdateLessonField(mod.id, les.id, 'title', e.target.value)}
                                           className="w-full bg-slate-900/60 border border-slate-850 rounded text-xs text-white p-1.5 outline-none focus:border-cyan-400/40 font-serif"
                                           placeholder="Título da Aula de Vídeo..."
                                         />
                                       </div>

                                       {/* Duration */}
                                       <div>
                                         <span className="text-[9px] font-mono text-slate-500 block mb-1">Duração (Min/Seg)</span>
                                         <input 
                                           type="text"
                                           value={les.duration}
                                           onChange={(e) => handleUpdateLessonField(mod.id, les.id, 'duration', e.target.value)}
                                           className="w-full bg-slate-900/60 border border-slate-850 rounded text-xs text-slate-300 p-1.5 font-mono outline-none"
                                           placeholder="15:30"
                                         />
                                       </div>

                                       {/* Video URL */}
                                       <div>
                                         <span className="text-[9px] font-mono text-slate-500 block mb-1">Caminho do Stream (.mp4)</span>
                                         <input 
                                           type="text"
                                           value={les.videoUrl}
                                           onChange={(e) => handleUpdateLessonField(mod.id, les.id, 'videoUrl', e.target.value)}
                                           className="w-full bg-slate-900/60 border border-slate-850 rounded text-xs text-cyan-400 p-1.5 font-mono outline-none"
                                         />
                                       </div>
                                     </div>

                                     {/* Action Center Buttons Row (Expand Editor / Remove) */}
                                     <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center mt-2.5 sm:mt-0 select-none">
                                       
                                       {/* Expand/Collapse hybrid editor button */}
                                       <button
                                         type="button"
                                         onClick={() => setExpandedLessonId(isExpanded ? null : les.id)}
                                         className={`px-3 py-1.5 border rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center space-x-1 cursor-pointer ${
                                           isExpanded 
                                             ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/35 ring-2 ring-cyan-500/10' 
                                             : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-850'
                                         }`}
                                         title="Configurar EAD Híbrido"
                                       >
                                         <Settings className="h-3.5 w-3.5" />
                                         <span>{isExpanded ? 'Salvar Híbrido' : 'EAD Híbrido'}</span>
                                       </button>

                                       <button
                                         type="button"
                                         onClick={() => handleRemoveLesson(mod.id, les.id)}
                                         className="p-1.5 hover:bg-red-950/20 text-slate-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                                         title="Remover Aula"
                                       >
                                         <Trash2 className="h-3.5 w-3.5" />
                                       </button>
                                     </div>
                                   </div>

                                   {/* Expandable Panel: Premium Visual Editor Section (Notion/Medium style) */}
                                   {isExpanded && (
                                     <div className="p-4 bg-slate-950/80 border-t border-slate-900 space-y-5 animate-slide-in">
                                       
                                       {/* SECTION A: THE DOCTRINE RICH EDITOR */}
                                       <div className="space-y-3">
                                         <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                                           <div>
                                             <span className="text-[10px] font-mono text-cyan-400 font-bold block">EDITAR CONTEÚDO TEXTUAL JURÍDICO</span>
                                             <p className="text-[10px] text-slate-500 mb-1">Editor estruturado Notion/Medium. Insira tags de design abaixo para embelezação.</p>
                                           </div>
                                         </div>

                                         {/* Easy insert tags buttons board */}
                                         <div className="flex flex-wrap gap-1.5 p-2 bg-slate-900/60 rounded-xl border border-slate-900 select-none">
                                           <button type="button" onClick={() => insertTag('subtitle')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-slate-400 border border-slate-850 hover:text-white">
                                             + Subtítulo
                                           </button>
                                           <button type="button" onClick={() => insertTag('citation')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-slate-405 border border-slate-850 hover:text-white">
                                             + Citação
                                           </button>
                                           <button type="button" onClick={() => insertTag('jurisprudence')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-amber-500 border border-slate-850 hover:text-white">
                                             + Jurisprudência
                                           </button>
                                           <button type="button" onClick={() => insertTag('legalCode')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-cyan-400 border border-slate-850 hover:text-white">
                                             + Código Lei
                                           </button>
                                           <button type="button" onClick={() => insertTag('attention')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-yellow-500 border border-slate-850 hover:text-white">
                                             + Atenção
                                           </button>
                                           <button type="button" onClick={() => insertTag('flowchart')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-slate-500 hover:text-slate-300">
                                             + Fluxograma
                                           </button>
                                           <button type="button" onClick={() => insertTag('infographic')} className="px-2 py-1 bg-slate-950 text-[10px] font-mono rounded text-slate-500 hover:text-slate-300">
                                             + Infográfico
                                           </button>
                                         </div>

                                         <textarea
                                           rows={5}
                                           value={les.textArticle || ''}
                                           onChange={(e) => handleUpdateLessonField(mod.id, les.id, 'textArticle', e.target.value)}
                                           className="w-full bg-slate-900/90 rounded-xl border border-slate-850 text-xs text-slate-200 p-3 outline-none focus:border-cyan-400/40 font-sans leading-relaxed"
                                           placeholder="Comece a redigir o corpo textual da aula aqui..."
                                         />
                                       </div>

                                       {/* SECTION B: LESSON MATERIALS CONFIG */}
                                       <div className="space-y-3 pt-2 border-t border-slate-900/60">
                                         <div className="flex items-center justify-between">
                                           <span className="text-[10px] font-mono text-[#00D1FF] font-bold block">MATERIAIS COMPLEMENTARES DA CLASSE ({les.materialsList?.length || 0})</span>
                                           
                                           <button
                                             type="button"
                                             onClick={handleAddLocalMaterial}
                                             className="px-2.5 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-mono text-[9px] font-bold uppercase rounded border border-cyan-500/20"
                                           >
                                             + Vincular Arquivo
                                           </button>
                                         </div>

                                         <div className="space-y-2">
                                           {(!les.materialsList || les.materialsList.length === 0) ? (
                                             <p className="text-[9.5px] text-slate-500 italic">Nenhum anexo customizado vinculado. Baixará o template padrão.</p>
                                           ) : (
                                             les.materialsList.map((mat, matIdx) => (
                                               <div key={mat.id} className="p-3 bg-slate-950 border border-slate-900 rounded-lg grid grid-cols-1 md:grid-cols-4 gap-2.5 items-center relative">
                                                 <input 
                                                   type="text"
                                                   value={mat.name}
                                                   onChange={(e) => handleUpdateLocalMaterialField(mat.id, 'name', e.target.value)}
                                                   placeholder="Nome_Do_Arquivo.pdf"
                                                   className="bg-slate-900 border border-slate-850 rounded text-xs text-white p-1 font-mono"
                                                 />
                                                 <select
                                                   value={mat.type}
                                                   onChange={(e) => handleUpdateLocalMaterialField(mat.id, 'type', e.target.value)}
                                                   className="bg-slate-900 border border-slate-850 rounded text-xs text-slate-300 p-1"
                                                 >
                                                   <option value="pdf">PDF Documento</option>
                                                   <option value="docx">Word DOCX</option>
                                                   <option value="slides">Slides PDF</option>
                                                   <option value="flowchart">Fluxograma</option>
                                                   <option value="infographic">Infográfico</option>
                                                 </select>
                                                 <input 
                                                   type="text"
                                                   value={mat.description}
                                                   onChange={(e) => handleUpdateLocalMaterialField(mat.id, 'description', e.target.value)}
                                                   placeholder="Descrição para o aluno..."
                                                   className="bg-slate-900 border border-slate-850 rounded text-xs text-slate-350 p-1"
                                                 />
                                                 
                                                 <div className="flex items-center space-x-2 justify-end">
                                                   <input 
                                                     type="text"
                                                     value={mat.size || '1.5 MB'}
                                                     onChange={(e) => handleUpdateLocalMaterialField(mat.id, 'size', e.target.value)}
                                                     placeholder="1.2 MB"
                                                     className="w-16 bg-slate-900 border border-slate-850 rounded text-xs p-1 text-center text-slate-450 font-mono"
                                                   />
                                                   <button
                                                     type="button"
                                                     onClick={() => handleRemoveLocalMaterial(mat.id)}
                                                     className="p-1 hover:bg-red-950/30 text-slate-550 hover:text-red-400 rounded"
                                                     title="Remover Material"
                                                   >
                                                     <Trash2 className="h-3.5 w-3.5" />
                                                   </button>
                                                 </div>

                                                 {/* Custom Preview Content Editor inside Material Row */}
                                                 <div className="col-span-1 md:col-span-4 mt-2">
                                                   <span className="text-[8.5px] font-mono text-slate-500 block mb-1">Simular Páginas do Documento PDF/Doc (Conteúdo de Preview para E-Reader)</span>
                                                   <textarea
                                                     rows={2}
                                                     value={mat.previewContent || ''}
                                                     onChange={(e) => handleUpdateLocalMaterialField(mat.id, 'previewContent', e.target.value)}
                                                     className="w-full bg-slate-900/60 border border-slate-850 rounded text-[11px] p-2 text-slate-300 outline-none"
                                                     placeholder="Insira as linhas de texto reais que aparecerão no leitor digital do aluno..."
                                                   />
                                                 </div>
                                               </div>
                                             ))
                                           )}
                                         </div>
                                       </div>

                                       {/* SECTION C: LESSON EXERCISES CONFIG */}
                                       <div className="space-y-3 pt-2 border-t border-slate-900/60">
                                         <div className="flex items-center justify-between">
                                           <span className="text-[10px] font-mono text-[#FFB800] font-bold block font-sans">CADERNO DE QUESTÕES DA CLASSE ({les.exercises?.length || 0})</span>
                                           
                                           <button
                                             type="button"
                                             onClick={handleAddLocalExercise}
                                             className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 font-mono text-[9px] font-bold uppercase rounded border border-amber-500/20"
                                           >
                                             + Inserir Exercício
                                           </button>
                                         </div>

                                         <div className="space-y-4">
                                           {(!les.exercises || les.exercises.length === 0) ? (
                                             <p className="text-[9.5px] text-slate-500 italic">Nenhum caderno de testes especificamente atrelado a este vídeo.</p>
                                           ) : (
                                             les.exercises.map((ex, exIdx) => (
                                               <div key={ex.id || exIdx} className="p-4 bg-slate-900/30 border border-slate-900/50 rounded-xl space-y-3 relative">
                                                 <button
                                                   type="button"
                                                   onClick={() => handleRemoveLocalExercise(exIdx)}
                                                   className="absolute top-3 right-3 p-1 hover:bg-red-950/20 text-slate-550 hover:text-red-400 rounded"
                                                   title="Remover Questão"
                                                 >
                                                   <Trash2 className="h-3.5 w-3.5" />
                                                 </button>

                                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pb-1.5 border-b border-slate-900/50">
                                                   <span className="text-[9px] font-mono text-amber-500 font-bold block">QUESTÃO DE CLASSE {exIdx + 1}</span>
                                                 </div>

                                                 <div>
                                                   <span className="text-[8.5px] font-mono text-slate-500 block mb-1">Enunciado da Questão Jurídica</span>
                                                   <input 
                                                     type="text"
                                                     value={ex.question}
                                                     onChange={(e) => handleUpdateLocalExerciseField(exIdx, 'question', e.target.value)}
                                                     className="w-full bg-slate-900 border border-slate-850 rounded text-xs text-white p-2 outline-none font-serif"
                                                     placeholder="Qual o correto enquadramento penal da conduta de invasão cibernética?"
                                                   />
                                                 </div>

                                                 {/* Option values grid */}
                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                   {ex.options.map((opt, oI) => (
                                                     <div key={oI} className="flex items-center space-x-1.5">
                                                       <span className="text-[10px] font-mono text-slate-500 w-4 font-black">{String.fromCharCode(65 + oI)}</span>
                                                       <input 
                                                         type="text"
                                                         value={opt}
                                                         onChange={(e) => handleUpdateLocalExerciseOption(exIdx, oI, e.target.value)}
                                                         className="flex-1 bg-slate-900 border border-slate-850 rounded text-xs text-slate-300 p-1.5 outline-none font-sans"
                                                       />
                                                     </div>
                                                   ))}
                                                 </div>

                                                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                   <div>
                                                     <span className="text-[8.5px] font-mono text-slate-500 block mb-1">Opção Correta (Índice)</span>
                                                     <select 
                                                       value={ex.correctIdx}
                                                       onChange={(e) => handleUpdateLocalExerciseField(exIdx, 'correctIdx', Number(e.target.value))}
                                                       className="w-full bg-slate-900 border border-slate-850 rounded text-xs text-slate-300 p-1.5 outline-none"
                                                     >
                                                       <option value={0}>Alternativa A</option>
                                                       <option value={1}>Alternativa B</option>
                                                       <option value={2}>Alternativa C</option>
                                                       <option value={3}>Alternativa D</option>
                                                     </select>
                                                   </div>

                                                   <div>
                                                     <span className="text-[8.5px] font-mono text-slate-500 block mb-1">Justificativa Acadêmica (Feedback)</span>
                                                     <input 
                                                       type="text"
                                                       value={ex.explanation}
                                                       onChange={(e) => handleUpdateLocalExerciseField(exIdx, 'explanation', e.target.value)}
                                                       className="w-full bg-slate-900 border border-slate-850 rounded text-xs text-slate-300 p-1.5 font-sans"
                                                       placeholder="Explicação comentada sobre o gabarito..."
                                                     />
                                                   </div>

                                                   <div>
                                                     <span className="text-[8.5px] font-mono text-slate-500 block mb-1">Foco e Fundamento Legal (Ex: Código Civil)</span>
                                                     <input 
                                                       type="text"
                                                       value={ex.legalBasis}
                                                       onChange={(e) => handleUpdateLocalExerciseField(exIdx, 'legalBasis', e.target.value)}
                                                       className="w-full bg-slate-900 border border-slate-850 rounded text-xs text-slate-300 p-1.5 font-sans"
                                                       placeholder="Artigo de lei ou tese jurisprudencial..."
                                                     />
                                                   </div>
                                                 </div>

                                               </div>
                                             ))
                                           )}
                                         </div>
                                       </div>

                                     </div>
                                   )}

                                 </div>
                               );
                             })
                          )}
                        </div>

                        {/* Add Classroom Trigger button at module foot */}
                        <div className="pt-2 flex justify-start select-none">
                          <button
                            type="button"
                            onClick={() => handleAddLesson(mod.id)}
                            className="text-[10px] text-slate-450 hover:text-cyan-400 font-mono flex items-center bg-slate-950/40 border border-slate-900 hover:border-cyan-500/10 rounded px-2.5 py-1 ease-in duration-100 cursor-pointer"
                          >
                            <PlusCircle className="h-3.5 w-3.5 mr-1" /> Vincular Aula de Vídeo
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 6: INTERMEDIATE QUIZZES */}
            {activeTab === 'exercicios' && (
              <motion.div
                key="tab-exercicios"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-l-2 border-cyan-400 pl-3">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Exercícios de Fixação Teórica</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Cadastre questões objetivas intercaladas nos módulos correspondentes.</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddQuizQuestion}
                    className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-xs font-mono uppercase tracking-wider font-bold flex items-center space-x-1 transition-all cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> <span>Adicionar Exercício</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {quizzes.length === 0 ? (
                    <div className="p-12 border border-dashed border-slate-800 rounded-xl text-center select-none">
                      <p className="text-xs text-slate-500">Nenhum exercício e quiz de fixação configurado. Adicione no botão acima.</p>
                    </div>
                  ) : (
                    quizzes.map((qz, idx) => (
                      <div key={qz.id} className="rounded-xl border border-slate-880/90 bg-slate-900/10 p-4 space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                          <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/20 rounded px-2.5 py-0.5 border border-cyan-500/10 select-none">
                            QUESTÃO OBJETIVA {idx + 1}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleRemoveQuizQuestion(idx)}
                            className="p-1 px-2 text-[10px] text-slate-500 hover:text-red-400 border border-slate-900 hover:border-red-500/10 rounded cursor-pointer font-mono"
                          >
                            Excluír Questão
                          </button>
                        </div>

                        {/* Question Text */}
                        <div>
                          <label className="text-[9px] font-mono text-slate-500 block mb-1 uppercase tracking-wider">Enunciado Principal / Caso Prático</label>
                          <textarea
                            rows={2}
                            value={qz.text}
                            onChange={(e) => handleUpdateQuizField(idx, 'text', e.target.value)}
                            className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none font-serif"
                            placeholder="ex: Nos termos do Artigo 7º da LGPD, qual o correto elemento de consentimento do titular?"
                          />
                        </div>

                        {/* Options Input list */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {qz.options.map((opt, optIdx) => (
                            <div key={optIdx} className="flex items-center space-x-2">
                              {/* radio selection indicating correct answer */}
                              <input 
                                type="radio" 
                                name={`correct-${qz.id}`}
                                checked={qz.correctAnswerIndex === optIdx}
                                onChange={() => handleUpdateQuizField(idx, 'correctAnswerIndex', optIdx)}
                                className="h-4 w-4 text-cyan-500 focus:ring-slate-900 cursor-pointer shrink-0"
                                title="Marcar como alternativa correta"
                              />
                              <input 
                                type="text"
                                value={opt}
                                onChange={(e) => handleUpdateQuizOption(idx, optIdx, e.target.value)}
                                className={`flex-1 bg-slate-900 border text-xs p-2 rounded outline-none ${
                                  qz.correctAnswerIndex === optIdx ? 'border-amber-500/30 text-amber-400' : 'border-slate-800 text-slate-350'
                                }`}
                              />
                            </div>
                          ))}
                        </div>

                        {/* Feedback & Score */}
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-950/50 p-3 rounded-lg border border-slate-950/50">
                          <div className="sm:col-span-3">
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Feedback Automático (Justificativa no Acerto/Erro)</label>
                            <input 
                              type="text" 
                              value={qz.feedback}
                              onChange={(e) => handleUpdateQuizField(idx, 'feedback', e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-300 p-2 outline-none"
                              placeholder="O consentimento nos termos deve ser expresso, livre e informado..."
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Pontuação Atribuída</label>
                            <input 
                              type="number" 
                              value={qz.points}
                              onChange={(e) => handleUpdateQuizField(idx, 'points', Number(e.target.value))}
                              className="w-full bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-mono p-2 outline-none font-bold"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 7: FINAL EXAM DESIGN */}
            {activeTab === 'prova' && (
              <motion.div
                key="tab-prova"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Configuração da Certificação (Exame Final)</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Determine regras rígidas de aprovação e tempo regulado para chancela.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Min Score */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Nota Mínima (%)</label>
                    <input 
                      type="number" 
                      min={10}
                      max={100}
                      value={finalExamMinScore}
                      onChange={(e) => setFinalExamMinScore(Number(e.target.value))}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-amber-400 font-bold p-2.5 outline-none font-mono"
                    />
                    <span className="text-[9px] text-slate-500 mt-1 block">Aprovação requerida (Preset: 70%)</span>
                  </div>

                  {/* Timer */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Temporizador (Minutos)</label>
                    <input 
                      type="number" 
                      min={0}
                      value={finalExamDuration}
                      onChange={(e) => setFinalExamDuration(Number(e.target.value))}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-200 p-2.5 outline-none font-mono"
                    />
                    <span className="text-[9px] text-slate-500 mt-1 block">Tempo máximo tolerado (0 = Livre)</span>
                  </div>

                  {/* Question limit */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Quantidade de Questões</label>
                    <input 
                      type="number" 
                      min={1}
                      value={finalExamQuestionCount}
                      onChange={(e) => setFinalExamQuestionCount(Number(e.target.value))}
                      className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-200 p-2.5 outline-none font-mono"
                    />
                    <span className="text-[9px] text-slate-500 mt-1 block">Sorteados dinamicamente no exame</span>
                  </div>

                  {/* Auto Approval */}
                  <div className="p-2 sm:p-4 bg-slate-900/30 border border-slate-900 rounded-xl flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Aprovação Direta</span>
                      
                      <button
                        type="button"
                        onClick={() => setFinalExamAutoApprove(!finalExamAutoApprove)}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                          finalExamAutoApprove ? 'bg-cyan-500' : 'bg-slate-800'
                        }`}
                      >
                        <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ${
                          finalExamAutoApprove ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                    <p className="text-[9px] text-slate-500 leading-none mt-1.5">Disparado sem moderação manual do docente.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 8: CERTIFICATES SPEC DESIGN (Beautiful live render) */}
            {activeTab === 'certificado' && (
              <motion.div
                key="tab-certificado"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-cyan-400 pl-3">
                  <h3 className="text-sm font-bold text-white uppercase font-sans tracking-wide">Assinaturas e Chancelaria Golden Seal</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Determine os responsáveis que assinam electronicamente o diploma.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Customization Inputs */}
                  <div className="md:col-span-1 space-y-4">
                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Carga Horária (Horas)</label>
                      <input 
                        type="number" 
                        value={certHours}
                        onChange={(e) => setCertHours(Number(e.target.value))}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Nome do Assinante Principal</label>
                      <input 
                        type="text" 
                        value={certSignatureName}
                        onChange={(e) => setCertSignatureName(e.target.value)}
                        className="w-full bg-slate-900 rounded-lg border border-slate-800 text-xs text-white p-2.5 outline-none font-serif"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1.5">Papel / Titularidade Pública</label>
                      <input 
                        type="text" 
                        value={certSignatureRole}
                        onChange={(e) => setCertSignatureRole(e.target.value)}
                        className="w-full bg-slate-900 text-slate-400 rounded-lg border border-slate-800 text-xs p-2.5 outline-none"
                      />
                    </div>
                  </div>

                  {/* PREMIUM CERTIFICATE PREVIEW PANEL */}
                  <div className="md:col-span-2 select-none">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block mb-2.5">Modelo Virtual Ao Vivo (Certificado Premium)</span>
                    
                    <div className="relative border-[8px] border-amber-600/40 border-double bg-slate-900/60 hover:bg-slate-900 p-6 rounded-xl backdrop-blur-md flex flex-col items-center justify-between text-center min-h-[290px]">
                      
                      {/* Background Golden seal watermark emblem */}
                      <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center">
                        <Award className="h-56 w-56 text-amber-500" />
                      </div>

                      {/* Header */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-[0.2em]">LEXJURIDICUS ACADEMY OF LAW</span>
                        <h4 className="text-xl font-bold font-serif text-white tracking-wide">CERTIFICADO DE EXTENSÃO</h4>
                      </div>

                      {/* Student disclaimer */}
                      <div className="space-y-1 mt-4 max-w-sm">
                        <p className="text-[10px] font-mono text-slate-400 leading-relaxed uppercase">
                          Chancelamos que o pesquisador e especialista discente
                        </p>
                        <h5 className="text-sm font-bold text-amber-400 font-serif border-b border-amber-600/20 pb-1.5">
                          [Dra. Roberta de Albuquerque]
                        </h5>
                        <p className="text-[10px] text-slate-400 font-serif leading-relaxed px-2">
                          Concluiu com êxito os requisitos teóricos, exames e ementas do curso <span className="text-white font-bold font-sans">"{title || '[Título do Curso]'}"</span> com aproveitamento integral na carga académica de <span className="text-white font-mono font-bold">{certHours || '36'} horas acadêmicas</span>.
                        </p>
                      </div>

                      {/* Golden seal digital seal and signatures */}
                      <div className="flex items-end justify-between w-full mt-6 pt-4 border-t border-slate-950/40">
                        {/* Golden Digital seal */}
                        <div className="flex items-center space-x-1">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/45 text-amber-400">
                            <Award className="h-5 w-5 animate-pulse" />
                          </div>
                          <div className="text-left font-mono">
                            <span className="text-[7px] text-amber-500 block uppercase font-bold tracking-widest">REGISTRO SUCESSO</span>
                            <span className="text-[6px] text-slate-500 block">COD: LEX-9584-AES</span>
                          </div>
                        </div>

                        {/* President signature */}
                        <div className="text-center font-serif">
                          <p className="text-[8px] text-slate-400 italic font-medium max-w-[155px] truncate border-b border-slate-700/80 pb-0.5 px-2">
                            {certSignatureName || 'Reitor Executivo'}
                          </p>
                          <span className="text-[6px] font-mono text-slate-500 block uppercase font-bold tracking-wider mt-1">
                            {certSignatureRole || 'Chancelaria'}
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* Modal superior foot */}
        <div className="px-6 py-4 border-t border-slate-900 flex items-center justify-between bg-slate-900/10 shrink-0 select-none">
          <span className="text-[10px] font-mono text-slate-500">
            Última alteração: {new Date().toLocaleTimeString('pt-BR')} • Sistema Certificado
          </span>

          <div className="flex items-center space-x-3">
            <button
              type="button" 
              onClick={onClose}
              className="px-4 py-2 border border-slate-800 text-slate-450 hover:text-white rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:scale-[1.02] active:scale-95 text-slate-950 rounded-lg text-xs font-mono uppercase tracking-widest font-extrabold flex items-center space-x-1 shadow-[0_4px_12px_rgba(245,158,11,0.2)] transition-all cursor-pointer"
            >
              <CheckCircle className="h-4 w-4" /> <span>Salvar Grade</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
