import React, { useState } from 'react';
import { useEad } from '../context/EadContext';
import { Lesson, Course, Comment, Exam, Question } from '../types';
import { 
  BookOpen, 
  Video, 
  FileText, 
  FolderPlus, 
  HelpCircle, 
  Award, 
  MessageSquare, 
  User, 
  LogOut, 
  Plus, 
  Trash2, 
  Check, 
  ExternalLink,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  Send,
  Database,
  Lock,
  ListTodo
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function DashboardTutor() {
  const { currentUser, logout, courses, updateCourse, showToast } = useEad();
  
  // Local reactive navigation state
  const [activeTab, setActiveTab] = useState<'courses' | 'lessons' | 'materials' | 'exercises' | 'exams' | 'comments' | 'doubts' | 'profile'>('courses');
  
  // Find courses assigned to this tutor (Roberto Fragoso gets crs-1, Helena gets crs-2, Paulo is admin, fallback has crs-1)
  const isRoberto = currentUser?.email.toLowerCase().includes('roberto');
  const isHelena = currentUser?.email.toLowerCase().includes('helena');
  const assignedCourseId = isRoberto ? 'crs-1' : isHelena ? 'crs-2' : 'crs-1';
  
  const assignedCourses = courses.filter(c => c.id === assignedCourseId) || [courses[0]];

  // Simulated tutor database of uploaded PDFs specifically in active memory
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 'f-1', title: 'Manual_Vazamento_Incidentes_ANPD.pdf', size: '3.4 MB', course: assignedCourses[0]?.title || 'Direito Digital', date: 'Há 2 horas' },
    { id: 'f-2', title: 'Slides_Curso_Compliance_Concorrencial.pdf', size: '5.8 MB', course: assignedCourses[0]?.title || 'Compliance', date: 'Ontem' },
    { id: 'f-3', title: 'Tratado_Provas_Eletronicas_Prisons.pdf', size: '12.1 MB', course: assignedCourses[0]?.title || 'Direito Digital', date: 'Há 5 dias' }
  ]);

  // Simulated student doubts
  const [studentDoubts, setStudentDoubts] = useState([
    { id: 'd-1', studentName: 'Dr. Lucas Ribeiro', text: 'Professor, o legítimo interesse (Art. 10 da LGPD) pode respaldar cookies de marketing comportamental sem consentimento explícito?', course: assignedCourses[0]?.title || 'Direito Digital', resolved: false, replies: [] as string[] },
    { id: 'd-2', studentName: 'Dra. Amanda Costa', text: 'Qual a multa máxima prevista caso ocorra reincidência de vazamento de credenciais na saúde complementar?', course: assignedCourses[0]?.title || 'Compliance', resolved: true, replies: ['A ANPD define que a multa pode atingir até 2% do faturamento líquido, limitada ao teto de R$ 50 milhões por infração.'] }
  ]);

  // Simulated exercise/quiz builder state
  const [createdQuestions, setCreatedQuestions] = useState<Question[]>([
    { id: 'q-101', text: 'Segundo a LGPD, qual o prazo geral de resposta para confirmação de existência e acesso a dados solicitado pelo titular (Art. 19)?', options: ['Imediatamente ou até 15 dias', 'Até 48 horas', 'Até 30 dias úteis', 'Não há prazo estipulado'], correctAnswerIndex: 0, legalBasis: 'Artigo 19, II, LGPD.' }
  ]);

  // Local quick Forms States
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonDuration, setNewLessonDuration] = useState('');
  const [newLessonVideo, setNewLessonVideo] = useState('');
  const [newLessonDesc, setNewLessonDesc] = useState('');
  const [newPdfTitle, setNewPdfTitle] = useState('');
  const [newPdfSize, setNewPdfSize] = useState('2.4 MB');

  // Doubt Reply Input
  const [activeDoubtId, setActiveDoubtId] = useState<string | null>(null);
  const [doubtTextReply, setDoubtTextReply] = useState('');

  // Exercise Form State
  const [exText, setExText] = useState('');
  const [exOpt1, setExOpt1] = useState('');
  const [exOpt2, setExOpt2] = useState('');
  const [exOpt3, setExOpt3] = useState('');
  const [exOpt4, setExOpt4] = useState('');
  const [exCorrectIdx, setExCorrectIdx] = useState(0);
  const [exBasis, setExBasis] = useState('');

  // Course module selected for adding lesson
  const [selectedModuleId, setSelectedModuleId] = useState('');

  // HANDLERS
  const handleAddNewLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitle || !newLessonVideo) {
      showToast('Insira as especificações mínimas da aula.', 'error');
      return;
    }

    const linkedCourse = assignedCourses[0];
    if (!linkedCourse) {
      showToast('Nenhum curso elegível para este tutor.', 'error');
      return;
    }

    // Default target the first module as placeholder
    const targetModule = linkedCourse.modules[0];
    if (!targetModule) {
      showToast('O curso deve conter pelo menos um módulo para receber novas aulas.', 'error');
      return;
    }

    const newLesson: Lesson = {
      id: `les-${Math.floor(Math.random() * 900) + 100}`,
      title: newLessonTitle,
      duration: newLessonDuration || '12:00',
      videoUrl: newLessonVideo,
      description: newLessonDesc || 'Nenhuma descrição técnica informada para esta aula.',
      resources: [],
      comments: []
    };

    const updatedModules = linkedCourse.modules.map(mod => {
      if (mod.id === targetModule.id) {
        return {
          ...mod,
          lessons: [...mod.lessons, newLesson]
        };
      }
      return mod;
    });

    const updatedCourse: Course = {
      ...linkedCourse,
      modules: updatedModules
    };

    updateCourse(updatedCourse);
    
    // Clear Form
    setNewLessonTitle('');
    setNewLessonDuration('');
    setNewLessonVideo('');
    setNewLessonDesc('');

    Swal.fire({
      icon: 'success',
      title: 'Aula Publicada!',
      text: 'O novo conteúdo em vídeo foi anexado ao módulo pedagógico do curso.',
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#00D1FF'
    });
  };

  const handleUploadFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPdfTitle) return;

    const newFile = {
      id: `f-${Math.random().toString(36).substring(2, 9)}`,
      title: newPdfTitle.endsWith('.pdf') ? newPdfTitle : `${newPdfTitle}.pdf`,
      size: newPdfSize,
      course: assignedCourses[0]?.title || 'Direito Digital',
      date: 'Agora mesmo'
    };

    setUploadedFiles([newFile, ...uploadedFiles]);
    setNewPdfTitle('');
    showToast('Apostila digital disponibilizada na nuvem da LexAcademy.', 'success');
  };

  const handleDeleteFile = (id: string, name: string) => {
    Swal.fire({
      title: 'Remover material complementar?',
      text: `Deseja expurgar o PDF "${name}"? Alunos não conseguirão mais baixar este arquivo.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, expurgar',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then(r => {
      if (r.isConfirmed) {
        setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
        showToast('Documento desvinculado dos servidores.', 'info');
      }
    });
  };

  const handleReplyDoubtSubmit = (doubtId: string) => {
    if (!doubtTextReply) return;

    setStudentDoubts(studentDoubts.map(d => {
      if (d.id === doubtId) {
        return {
          ...d,
          resolved: true,
          replies: [...d.replies, doubtTextReply]
        };
      }
      return d;
    }));

    setDoubtTextReply('');
    setActiveDoubtId(null);
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Sua resposta jurídica foi despachada para o aluno.',
      showConfirmButton: false,
      timer: 2500,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const handleCreateExerciseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exText || !exOpt1 || !exOpt2) {
      showToast('Por favor, defina a pergunta e pelo menos duas alternativas.', 'error');
      return;
    }

    const newQ: Question = {
      id: `q-${Math.floor(Math.random() * 1000) + 200}`,
      text: exText,
      options: [exOpt1, exOpt2, exOpt3 || 'N.D.A.', exOpt4 || 'N.D.A.'],
      correctAnswerIndex: exCorrectIdx,
      legalBasis: exBasis
    };

    setCreatedQuestions([...createdQuestions, newQ]);
    
    // Clear Input
    setExText('');
    setExOpt1('');
    setExOpt2('');
    setExOpt3('');
    setExOpt4('');
    setExBasis('');

    Swal.fire({
      icon: 'success',
      title: 'Questão Criada!',
      text: 'O exercício de fixação foi indexado ao caderno de apoio pedagógico.',
      background: '#0B0F19',
      color: '#F8FAFC',
      confirmButtonColor: '#E2B859'
    });
  };

  return (
    <div className="flex min-h-screen bg-[#0A0C10] text-[#E2E8F0] font-sans relative">
      
      {/* BACKGROUND HIGHLIGHTS */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/3 rounded-full blur-[140px] pointer-events-none" />

      {/* 1. TUTOR LOGICAL ISOLATED SIDEBAR */}
      <aside className="hidden lg:flex w-64 flex-col shrink-0 border-r border-slate-900 bg-[#0B0F17]/95 select-none relative z-10">
        
        {/* Profile Block */}
        <div className="p-6 border-b border-slate-900 bg-[#07090E]/40">
          <div className="flex items-center space-x-3.5">
            <div className="relative">
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'} 
                alt="" 
                className="h-10 w-10 rounded-full border border-cyan-500/30 object-cover bg-slate-950"
              />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-[#0B0F17] animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-cyan-400 font-bold block uppercase">Tutor Jurídico</span>
              <span className="font-bold text-white text-xs block">{currentUser?.name || 'Corpo Técnico'}</span>
              <span className="text-[9px] text-slate-500 font-mono block truncate max-w-[130px]">{currentUser?.email}</span>
            </div>
          </div>
        </div>

        {/* Sidebar Tabs links */}
        <nav className="flex-1 p-4 space-y-1 mt-2">
          
          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 block px-3 py-1.5 uppercase">PEDAGÓGICO</span>

          <button
            onClick={() => setActiveTab('courses')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'courses' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>Meus Cursos Vinculados</span>
          </button>

          <button
            onClick={() => setActiveTab('lessons')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'lessons' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <Video className="h-4 w-4 shrink-0" />
            <span>Grade de Aulas</span>
          </button>

          <button
            onClick={() => setActiveTab('materials')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'materials' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <FileText className="h-4 w-4 shrink-0" />
            <span>Apostilas & Slides</span>
          </button>

          <button
            onClick={() => setActiveTab('exercises')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'exercises' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <ListTodo className="h-4 w-4 shrink-0" />
            <span>Exercícios de Fixação</span>
          </button>

          <button
            onClick={() => setActiveTab('exams')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'exams' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <Award className="h-4 w-4 shrink-0" />
            <span>Exames de Certificação</span>
          </button>

          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 block px-3 py-1.5 uppercase mt-4">INTERAÇÕES</span>

          <button
            onClick={() => setActiveTab('doubts')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'doubts' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3">
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>Dúvidas Jurídicas</span>
            </div>
            <span className="h-2 w-2 bg-amber-500 rounded-full animate-pulse" />
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide duration-150 cursor-pointer ${
              activeTab === 'profile' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-900/50 border border-transparent'
            }`}
          >
            <User className="h-4 w-4 shrink-0" />
            <span>Meu Perfil Docente</span>
          </button>

          {/* SECURITY COMPLIANCE BLOCKED LINKS SHOWCASE */}
          <div className="border-t border-slate-900 pt-3.5 mt-5">
            <span className="text-[8px] font-mono font-bold tracking-widest text-slate-500 uppercase block px-3 mb-1.5 flex items-center space-x-1">
              <ShieldAlert className="h-3 w-3 text-rose-500" />
              <span>RESTRITO COMPLIANCE</span>
            </span>
            <div className="space-y-0.5 px-3">
              <div title="Bloqueado por faturamento segregado" className="flex items-center justify-between text-[11px] text-slate-600 font-mono py-1 select-none">
                <span>Financeiro / Receita</span>
                <Lock className="h-2.5 w-2.5" />
              </div>
              <div title="Configurações globais sob responsabilidade do Administrador executivo" className="flex items-center justify-between text-[11px] text-slate-600 font-mono py-1 select-none">
                <span>Gateway Mercado Pago</span>
                <Lock className="h-2.5 w-2.5" />
              </div>
            </div>
          </div>

        </nav>

        {/* Logout button */}
        <div className="p-4 border-t border-slate-900 shrink-0">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 bg-slate-950 hover:bg-rose-950/20 hover:text-rose-400 border border-slate-900 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Cerrar Licença</span>
          </button>
        </div>

      </aside>

      {/* 2. MAIN WORKSPACE VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        
        {/* Superior Breadcrumb Header info */}
        <header className="h-16 border-b border-slate-900 bg-[#0B0F17]/30 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">PAINEL EXCLUSIVO DO DOCENTE</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600 pb-0.5" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-black">
              {activeTab === 'courses' ? 'Meus Cursos' :
               activeTab === 'lessons' ? 'Aulas' :
               activeTab === 'materials' ? 'Materiais' :
               activeTab === 'exercises' ? 'Exercícios' :
               activeTab === 'exams' ? 'Provas' :
               activeTab === 'comments' ? 'Comentários' :
               activeTab === 'doubts' ? 'Dúvidas' : 'Perfil'}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-900/10 border border-emerald-500/10 px-2.5 py-1 rounded">
              ● CONECTADO COM SUCESSO
            </span>
          </div>
        </header>

        {/* Scrollable View Area */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* TAB CONTENT: 1. MEUS CURSOS */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">CADEIRA ACADÊMICA ATRIBUÍDA</span>
                <h2 className="text-xl font-bold font-serif text-white">Grade Curricular sob sua Tutoria</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {assignedCourses.map((c) => {
                  return (
                    <div key={c.id} className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl overflow-hidden hover:border-slate-800 duration-200 flex flex-col">
                      <div className="h-32 bg-slate-950 relative">
                        <img 
                          src={c.image} 
                          alt="" 
                          className="w-full h-full object-cover opacity-45 select-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] to-transparent" />
                        <span className="absolute top-4 left-4 inline-flex items-center px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-[9px] font-mono font-bold uppercase tracking-widest">
                          {c.category}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-bold text-lg text-white leading-snug">{c.title}</h3>
                          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{c.description}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-5 mt-4 border-t border-slate-900/60 text-center">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 block">DURAÇÃO</span>
                            <span className="text-xs font-bold text-white mt-0.5 block">{c.duration}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 block">ALUNOS</span>
                            <span className="text-xs font-bold text-white mt-0.5 block">{c.enrolledStudents}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 block">MÓDULOS</span>
                            <span className="text-xs font-bold text-white mt-0.5 block">{c.modules?.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB CONTENT: 2. AULAS (INSERTION OF LESSONS) */}
          {activeTab === 'lessons' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">GRADE DE CRONOGRAMA</span>
                <h2 className="text-xl font-bold font-serif text-white">Inserir Nova Aula na Grade</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Form to insert */}
                <form onSubmit={handleAddNewLesson} className="lg:col-span-5 bg-[#0B0F17]/95 border border-slate-900 p-5.5 rounded-xl space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-slate-900 pb-2.5 flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Nova Aula Complementar</span>
                  </h3>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Título do Conteúdo</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: LGPD aplicada às Microempresas"
                      value={newLessonTitle}
                      onChange={(e) => setNewLessonTitle(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Duração (MM:SS)</label>
                      <input 
                        type="text" 
                        placeholder="Ex: 14:45"
                        value={newLessonDuration}
                        onChange={(e) => setNewLessonDuration(e.target.value)}
                        className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Vídeo ID / URL</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: dQw4w9WgXcQ"
                        value={newLessonVideo}
                        onChange={(e) => setNewLessonVideo(e.target.value)}
                        className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Ementa / Assuntos Cobertos</label>
                    <textarea 
                      placeholder="Indique a fundamentação jurídica, artigos analisados (ex: arts. 2º ao 6º da LGPD) e ementas complementares..."
                      rows={3}
                      value={newLessonDesc}
                      onChange={(e) => setNewLessonDesc(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg p-3 text-xs text-white outline-none focus:border-cyan-500/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#E2B859] hover:bg-[#F3C96A] text-slate-950 text-xs font-mono uppercase tracking-wider font-black py-2.5 cursor-pointer block text-center"
                  >
                    Publicar Aula Ativa
                  </button>
                </form>

                {/* List of existing lessons inside their course modules */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    Sua Grade de Conteúdos Atuais
                  </h3>

                  {assignedCourses.map(course => (
                    <div key={course.id} className="bg-[#0B0F17]/50 border border-slate-900 rounded-xl p-4 space-y-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{course.title}</span>
                        <span className="font-mono text-slate-500">{course.modules?.length} módulo(s)</span>
                      </div>

                      {course.modules?.map((mod, idx) => (
                        <div key={mod.id} className="bg-[#07090E] border border-slate-900 rounded-lg p-3.5 space-y-2">
                          <span className="text-[9px] font-mono text-cyan-400 block uppercase font-bold tracking-widest">
                            Módulo {idx + 1}: {mod.title}
                          </span>

                          <div className="divide-y divide-slate-900 space-y-1">
                            {mod.lessons.map(les => (
                              <div key={les.id} className="flex items-center justify-between py-2 text-xs">
                                <div className="flex items-center space-x-2.5 text-left">
                                  <div className="p-1.5 bg-cyan-950/30 text-cyan-400 rounded">
                                    <Video className="h-3.5 w-3.5" />
                                  </div>
                                  <div>
                                    <span className="font-semibold text-white block">{les.title}</span>
                                    <span className="text-[10px] font-mono text-slate-500 mt-0.5 block">Duração: {les.duration} • Código: {les.id}</span>
                                  </div>
                                </div>
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[9px]">
                                  ATIVO
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* TAB CONTENT: 3. MATERIAIS */}
          {activeTab === 'materials' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">FICHÁRIO COMPLEMENTAR</span>
                <h2 className="text-xl font-bold font-serif text-white">Upload de Apostilas, Slides e Modelos de Peças</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Upload Card */}
                <div className="md:col-span-1">
                  <form onSubmit={handleUploadFile} className="bg-[#0B0F17] border border-slate-900 p-5 rounded-xl space-y-4 sticky top-6">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Disponibilizar PDF</span>
                    
                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Título do Documento</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: Roteiro_Peticao_LGPD_Indenizacao"
                        value={newPdfTitle}
                        onChange={(e) => setNewPdfTitle(e.target.value)}
                        className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Tamanho Simulado</label>
                      <select 
                        value={newPdfSize} 
                        onChange={(e) => setNewPdfSize(e.target.value)}
                        className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-slate-350 outline-none focus:border-cyan-500/50"
                      >
                        <option value="1.5 MB">1.5 MB (Leve)</option>
                        <option value="4.2 MB">4.2 MB (Médio)</option>
                        <option value="12.5 MB">12.5 MB (Completo)</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] text-xs text-white uppercase font-mono tracking-wider font-extrabold rounded-lg cursor-pointer"
                    >
                      Disponibilizar Arquivo
                    </button>
                  </form>
                </div>

                {/* Listing Grid */}
                <div className="md:col-span-2 space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">Biblioteca Virtual de Arquivos</span>

                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="p-4 bg-[#0B0F17]/90 border border-slate-900 hover:border-slate-800 rounded-xl flex items-center justify-between transition-colors">
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="p-2.5 bg-[#EF4444]/15 text-[#EF4444] rounded-lg">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white block">{file.title}</span>
                          <span className="text-[10px] font-mono text-slate-500 block mt-0.5">Tamanho: {file.size} • Associado a: {file.course} • {file.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => showToast('Simulando visualização OAB segura', 'legal')}
                          className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-cyan-400 rounded transition-colors cursor-pointer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteFile(file.id, file.title)}
                          className="p-1.5 hover:bg-slate-900 hover:bg-red-950/20 text-slate-500 hover:text-rose-500 rounded transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* TAB CONTENT: 4. EXERCICIOS */}
          {activeTab === 'exercises' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">CADERNO DE QUESTÕES</span>
                <h2 className="text-xl font-bold font-serif text-white">Criar Questionários e Exercícios Jurídicos</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Creator Form */}
                <form onSubmit={handleCreateExerciseSubmit} className="lg:col-span-5 bg-[#0B0F17] border border-slate-900 p-5 rounded-xl space-y-4">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Construir Exercício</span>
                  
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 block mb-1">Enunciado / Pergunta Legal</label>
                    <textarea 
                      placeholder="Diga qual a controvérsia jurídica ou fato normativo..."
                      rows={2.5}
                      required
                      value={exText}
                      onChange={(e) => setExText(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-cyan-500/50 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Alternativas de Matriz</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Alternativa A"
                      value={exOpt1}
                      onChange={(e) => setExOpt1(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-1.5 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                    <input 
                      type="text" 
                      required
                      placeholder="Alternativa B"
                      value={exOpt2}
                      onChange={(e) => setExOpt2(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-1.5 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                    <input 
                      type="text" 
                      placeholder="Alternativa C (Opcional)"
                      value={exOpt3}
                      onChange={(e) => setExOpt3(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-1.5 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                    <input 
                      type="text" 
                      placeholder="Alternativa D (Opcional)"
                      value={exOpt4}
                      onChange={(e) => setExOpt4(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-1.5 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 block mb-1">Gabarito - Alternativa Correta</label>
                    <select
                      value={exCorrectIdx}
                      onChange={(e) => setExCorrectIdx(Number(e.target.value))}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-slate-350 outline-none"
                    >
                      <option value={0}>Alternativa A é correta</option>
                      <option value={1}>Alternativa B é correta</option>
                      <option value={2}>Alternativa C é correta</option>
                      <option value={3}>Alternativa D é correta</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 block mb-1">Fundamentação Jurídica / Base Legal</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Artigo 7º, Inciso V, LGPD."
                      value={exBasis}
                      onChange={(e) => setExBasis(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-1.5 px-3 text-xs text-white outline-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-[#E2B859] hover:bg-[#F3C96A] text-slate-950 font-mono text-xs uppercase tracking-wider font-black rounded-lg cursor-pointer"
                  >
                    Publicar Exercício
                  </button>
                </form>

                {/* Exihibits */}
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">Banco de Questões sob sua Custódia</span>

                  {createdQuestions.map((q, idx) => (
                    <div key={q.id} className="p-4 bg-[#0B0F17]/70 border border-slate-900 rounded-xl space-y-2.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded font-black">
                          QUESTÃO JURÍDICA {idx + 1}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500 font-bold">ID: {q.id}</span>
                      </div>
                      <p className="text-xs font-bold text-white text-left leading-relaxed">{q.text}</p>
                      
                      <div className="space-y-1.5">
                        {q.options.map((opt, oIdx) => (
                          <div 
                            key={oIdx} 
                            className={`p-2 rounded text-xs flex items-center justify-between border ${
                              oIdx === q.correctAnswerIndex 
                                ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-400' 
                                : 'bg-[#07090E] border-slate-900 text-slate-400'
                            }`}
                          >
                            <span>{opt}</span>
                            {oIdx === q.correctAnswerIndex && <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold">Gabarito</span>}
                          </div>
                        ))}
                      </div>

                      {q.legalBasis && (
                        <div className="p-2.5 bg-slate-950 border border-slate-900 rounded text-[11px] text-slate-400">
                          <strong className="text-white font-mono uppercase text-[9px] tracking-wider block mb-0.5">Fundamentação:</strong> {q.legalBasis}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* TAB CONTENT: 5. EXAMES */}
          {activeTab === 'exams' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">BANCA EXAMINADORA</span>
                <h2 className="text-xl font-bold font-serif text-white">Chancelar Configurações de Provas Finais</h2>
              </div>

              <div className="bg-[#0B0F17] border border-slate-900 rounded-xl p-6 space-y-4">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Simulador de Banca LexAcademy</span>
                <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                  As provas de certificação são geradas de forma randômica a partir do banco de questões avaliadas. Como tutor, você detém outorga pedagógica para revisar a pontuação mínima de corte chanceladora da emissão dos diplomas.
                </p>

                <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-900 grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block">DURAÇÃO DO EXAME</span>
                    <span className="text-sm font-bold text-white block mt-1">60 Minutos</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block">MÍNIMO DE APROVAÇÃO</span>
                    <span className="text-sm font-bold text-emerald-400 block mt-1">70% de Acertos</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block">TENTATIVAS PERMITIDAS</span>
                    <span className="text-sm font-bold text-white block mt-1">Ilimitadas (Revisáveis)</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block">DIPLOMA SECURE LINK</span>
                    <span className="text-sm font-bold text-cyan-400 block mt-1">Ativo SHA-256</span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-950/10 border border-emerald-500/10 rounded-lg text-xs leading-relaxed text-slate-400 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>Seu perfil pedagógico confere outorga permanente para validação dos certificados e geração técnica de chancelas.</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: 6. COMENTARIOS & 7. DOUBTS JURÍDICAS */}
          {activeTab === 'doubts' && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">MANIFESTAÇÕES DE ESTUDANTES</span>
                <h2 className="text-xl font-bold font-serif text-white">Canal Integrado de Dúvidas de Alunos</h2>
              </div>

              <div className="space-y-4">
                {studentDoubts.map((doubt) => (
                  <div key={doubt.id} className="bg-[#0B0F17] border border-slate-900 rounded-xl p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3 text-left">
                        <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-amber-500">
                          {doubt.studentName.substring(4, 6)}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white block">{doubt.studentName}</span>
                          <span className="text-[9px] font-mono text-slate-500 block mt-0.5">Dúvida sobre: {doubt.course}</span>
                        </div>
                      </div>

                      {doubt.resolved ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono">
                          RESPONDIDO E RESOLVIDO
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[9px] font-mono animate-pulse">
                          AGUARDANDO RETORNO
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 bg-slate-950/50 p-3 rounded-lg border border-slate-900 font-sans leading-relaxed text-left">
                      {doubt.text}
                    </p>

                    {/* Replies if resolved */}
                    {doubt.replies.map((reply, index) => (
                      <div key={index} className="pl-4 border-l-2 border-cyan-500 space-y-1">
                        <span className="text-[9px] font-mono text-cyan-400 uppercase font-black tracking-widest block">Sua manifestação técnica oficial:</span>
                        <p className="text-xs text-slate-300 font-serif leading-relaxed text-left italic">
                          "{reply}"
                        </p>
                      </div>
                    ))}

                    {/* Form to answer doubt */}
                    {!doubt.resolved && activeDoubtId === doubt.id ? (
                      <div className="space-y-2 pt-2.5">
                        <textarea 
                          placeholder="Digite o parecer jurídico formal..."
                          rows={2.5}
                          value={doubtTextReply}
                          onChange={(e) => setDoubtTextReply(e.target.value)}
                          className="w-full bg-[#07090E] border border-slate-850 rounded-lg p-3 text-xs text-white outline-none focus:border-cyan-500/50 resize-none font-serif leading-relaxed"
                        />
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => setActiveDoubtId(null)}
                            className="px-3.5 py-1.5 bg-slate-900 border border-slate-850 rounded-lg text-slate-400 hover:text-white text-xs cursor-pointer"
                          >
                            Declinar
                          </button>
                          <button 
                            onClick={() => handleReplyDoubtSubmit(doubt.id)}
                            className="bg-cyan-500 hover:bg-cyan-600 text-white text-xs px-4 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer"
                          >
                            <Send className="h-3 w-3" />
                            <span>Despachar Resposta</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      !doubt.resolved && (
                        <div className="flex justify-end">
                          <button 
                            onClick={() => {
                              setActiveDoubtId(doubt.id);
                              setDoubtTextReply('');
                            }}
                            className="rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white text-xs px-4 py-1.5 font-bold cursor-pointer"
                          >
                            Redigir Parecer Tutor
                          </button>
                        </div>
                      )
                    )}

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: 8. PROFILE */}
          {activeTab === 'profile' && currentUser && (
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-400 pl-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">OUTORGA INDIVIDUAL</span>
                <h2 className="text-xl font-bold font-serif text-white">Prontuário e Cadastro Técnico</h2>
              </div>

              <div className="bg-[#0B0F17] border border-slate-900 rounded-xl p-6 max-w-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pb-6 border-b border-slate-900">
                  <img 
                    src={currentUser.avatar} 
                    alt="" 
                    className="h-16 w-16 rounded-full object-cover border border-cyan-500/30 bg-slate-950 shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white font-serif">{currentUser.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{currentUser.title || 'Membro do Colegiado LexAcademy'}</p>
                    <span className="inline-flex items-center px-10 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mt-2">
                      REGISTRO DE OUTORGA HABILITADO
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">E-mail Institucional</span>
                    <span className="text-xs text-white block mt-0.5">{currentUser.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Membro desde</span>
                    <span className="text-xs text-white block mt-0.5">{currentUser.joinedAt}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Identificação de Chave</span>
                    <span className="text-xs text-white font-mono block mt-0.5">{currentUser.id}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Portador OAB</span>
                    <span className="text-xs text-white block mt-0.5">Chave Única Certificada</span>
                  </div>
                </div>

                <div className="p-3 bg-cyan-950/15 border border-cyan-500/50 rounded-lg text-[11px] leading-relaxed text-slate-450 font-mono">
                  Sua assinatura digital criptográfica garante portabilidade e conformidade com os regulamentos de ensino superior e-MEC aplicados à pós-graduação chancelada.
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
