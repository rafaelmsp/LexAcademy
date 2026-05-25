import React, { useState, useEffect, useRef } from 'react';
import { useEad } from '../context/EadContext';
import { LESSONS_RICH_DATA, RichBlock, LessonExercise, ClassMaterial } from '../data/lessonContents';
import { 
  CheckSquare, 
  Square, 
  Download, 
  Send, 
  ChevronRight, 
  BookOpen, 
  FileText, 
  MessageSquare, 
  ArrowLeft, 
  Award,
  Lock,
  Play,
  PlayCircle,
  Pause,
  Volume2,
  Tv,
  Subtitles,
  Gauge,
  HelpCircle,
  Check,
  X as CloseIcon,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  FileDown,
  Printer,
  ChevronLeft,
  BookMarked,
  Layers,
  FileCheck,
  Scale
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Live subtitle text generator synchronized with video progress
const getRealtimeSubtitle = (currentTime: number, title: string): string => {
  if (currentTime < 4) {
    return `Bem-vindo à LexJuridicus Academy. Iniciando classe: ${title}.`;
  } else if (currentTime < 9) {
    return "Neste módulo de formação híbrida premium, discutiremos precedentes obrigatórios das cortes.";
  } else if (currentTime < 15) {
    return "Fique atento ao disposto na legislação aplicável e nos resumos doutrinários em tela.";
  } else if (currentTime < 22) {
    return "Verifique as notas de rodapé jurisprudenciais e resolva o caderno de fixação abaixo.";
  } else if (currentTime < 30) {
    return "A moderação interna exige atenção plena aos testes práticos. Bons estudos jurídicos.";
  }
  return "";
};

export default function PlayerAula() {
  const { 
    courses, 
    currentActiveCourseId, 
    currentActiveLessonId, 
    currentUser, 
    toggleLessonCompleted, 
    addComment, 
    setView, 
    setActiveLesson,
    showToast
  } = useEad();

  const [commentInput, setCommentInput] = useState('');
  
  // Custom video player states
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [videoVolume, setVideoVolume] = useState<number>(0.8);
  const [showAutoNextCountdown, setShowAutoNextCountdown] = useState<boolean>(false);
  const [autoNextTimer, setAutoNextTimer] = useState<number>(5);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Tabs layout selection
  const [activeSubTab, setActiveSubTab] = useState<'doutrina' | 'materiais' | 'questoes' | 'forum'>('doutrina');

  // Interactive Document Preview states
  const [previewingMaterial, setPreviewingMaterial] = useState<ClassMaterial | null>(null);
  const [documentZoom, setDocumentZoom] = useState<number>(100);

  // Interactive local quiz completion states for active quiz
  // Maps question index -> answered option index
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showQuizFeedbacks, setShowQuizFeedbacks] = useState<Record<number, boolean>>({});

  // Reset exercise state when lesson changes
  useEffect(() => {
    setSelectedAnswers({});
    setShowQuizFeedbacks({});
    setIsPlaying(false);
    setCurrentTime(0);
    setShowAutoNextCountdown(false);
    setAutoNextTimer(5);
  }, [currentActiveLessonId]);

  // Sync playback speed rate
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Countdown auto next effect
  useEffect(() => {
    let intVal: any;
    if (showAutoNextCountdown && autoNextTimer > 0) {
      intVal = setInterval(() => {
        setAutoNextTimer(prev => prev - 1);
      }, 1000);
    } else if (showAutoNextCountdown && autoNextTimer === 0) {
      setShowAutoNextCountdown(false);
      handleNextLesson();
    }
    return () => clearInterval(intVal);
  }, [showAutoNextCountdown, autoNextTimer]);

  // Find course and active details
  const course = courses.find(c => c.id === currentActiveCourseId);
  
  if (!course) {
    return (
      <div className="p-12 text-center text-slate-400 max-w-7xl mx-auto font-sans">
        <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto mb-4 animate-bounce" />
        <p className="text-sm font-semibold text-white">Nenhum curso selecionado para reprodução digital.</p>
        <button onClick={() => setView('course-explorer')} className="mt-4 rounded bg-amber-400 text-slate-950 px-5 py-2 font-bold text-xs uppercase tracking-wider font-mono hover:bg-amber-500 cursor-pointer text-center">Acessar Cursos</button>
      </div>
    );
  }

  // Get active lesson
  let activeLesson = course.modules[0]?.lessons[0];
  if (currentActiveLessonId) {
    course.modules.forEach(m => {
      const found = m.lessons.find(l => l.id === currentActiveLessonId);
      if (found) activeLesson = found;
    });
  }

  if (!activeLesson) {
    return (
      <div className="p-12 text-center text-slate-400 max-w-7xl mx-auto font-sans">
        <p className="text-sm">Nenhuma aula cadastrada neste módulo curricular.</p>
        <button onClick={() => setView('student-dashboard')} className="mt-4 rounded bg-[#0f172a] text-white px-4 py-2 text-xs border border-slate-800">Voltar à Sala de Aula</button>
      </div>
    );
  }

  // Check if active class is completed
  const isCompleted = currentUser?.completedLessons.includes(activeLesson.id) || false;

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(course.id, activeLesson.id, commentInput);
    setCommentInput('');
  };

  const selectLesson = (lessonId: string) => {
    setActiveLesson(lessonId);
  };

  // Find next lesson to allow auto-play/advance
  const getNextLesson = () => {
    let flatLessons: string[] = [];
    course.modules.forEach(m => {
      m.lessons.forEach(l => {
        flatLessons.push(l.id);
      });
    });
    const currentIndex = flatLessons.indexOf(activeLesson.id);
    if (currentIndex !== -1 && currentIndex < flatLessons.length - 1) {
      return flatLessons[currentIndex + 1];
    }
    return null;
  };

  const nextLessonId = getNextLesson();

  const handleNextLesson = () => {
    if (nextLessonId) {
      setActiveLesson(nextLessonId);
      showToast('Avançando para a próxima classe digital.', 'info');
    } else {
      showToast('Parabéns! Você chegou ao final das videoaulas deste curso. Conclua os questionários e preste o exame final.', 'success');
    }
  };

  // FETCH OR GENERATE STUNNING INTEGRATED RECITATION DOCTRINE FOR CURRENT CLASS
  const getLessonRichContent = () => {
    // 1. Check if we have hardcoded data inside LESSONS_RICH_DATA
    if (LESSONS_RICH_DATA[activeLesson.id]) {
      return LESSONS_RICH_DATA[activeLesson.id];
    }

    // 2. Otherwise, check optional properties inside Lesson itself (from custom tutor uploads/creations)
    if (activeLesson.textArticle) {
      // Return custom structured model representing the edited markdown or article
      return {
        article: [
          { type: 'title', content: activeLesson.title },
          { type: 'paragraph', content: activeLesson.description },
          { type: 'subtitle', content: 'Doutrina Orientada & Anotações de Aula' },
          { type: 'paragraph', content: activeLesson.textArticle }
        ] as RichBlock[],
        exercises: (activeLesson.exercises || []).map((ex: any, idx: number) => ({
          id: `${activeLesson.id}-ex-${idx}`,
          question: ex.question || ex.text || 'Questão Jurídica Analítica',
          options: ex.options || ['Opção A', 'Opção B', 'Opção C', 'Opção D'],
          correctIdx: ex.correctAnswerIndex ?? ex.correctIdx ?? 0,
          explanation: ex.feedback || ex.explanation || 'Justificativa do professor baseada no ordenamento legal vigente.',
          legalBasis: ex.legalBasis || 'Dispositivo legal correspondente.'
        })) as LessonExercise[],
        materials: (activeLesson.materialsList || [
          {
            id: `${activeLesson.id}-mat-fallback`,
            name: (activeLesson.resources?.[0]) || 'Apostila_Leitura_Obrigatoria.pdf',
            type: 'pdf',
            size: '1.8 MB',
            description: 'Apostila oficial de doutrina jurisprudencial correlata.',
            previewContent: `--- SUMÁRIO RECOMENDADO ---\n\nDisciplina: de Prática Jurídica\nTópico: ${activeLesson.title}\n\nEste encarte didático contempla tópicos teóricos aprofundados sobre responsabilidade civil digital.`
          }
        ]) as unknown as ClassMaterial[]
      };
    }

    // 3. Complete Fallback Generator to ensure 100% beautiful visual coverage!
    const generatedArticle: RichBlock[] = [
      {
        type: 'title',
        content: activeLesson.title
      },
      {
        type: 'paragraph',
        content: `Este módulo de ensino complementar dedica-se ao escopo temático da disciplina jurídica: ${activeLesson.description}. A evolução moderna das LawTechs exige que o operador do direito desenvolva competencies além dos normativos em papel, compreendendo as dinâmicas digitais pragmáticas e transacionais aplicadas.`
      },
      {
        type: 'highlight',
        content: `“O operador contemporâneo que ignora a regulação regulatória de dados, os contratos eletrônicos de tecnologia e a integridade de rede limita exponencialmente sua atuação estratégica.”`
      },
      {
        type: 'subtitle',
        content: 'Perspectivas e Soluções Pragmáticas de Advocacia'
      },
      {
        type: 'paragraph',
        content: 'Recomenda-se um estudo analítico estruturado dividindo as atenções fundamentais em eixos estratégicos para mitigação regulatória:'
      },
      {
        type: 'flowchart',
        titleVal: 'Roteiro Metodológico Analítico',
        flowSteps: [
          { title: '1. Auditoria Preliminar', desc: 'Levantamento de fragilidades protocolares do caso analítico.', active: true },
          { title: '2. Enquadramento Jurisprudencial', desc: 'Identificação de julgados unificados das cortes de apelação e tribunais federais.' },
          { title: '3. Parecer Sistêmico', desc: 'Expedição de termo opinativo orientando blindagem contratual ativa.' }
        ]
      },
      {
        type: 'jurisprudence',
        titleVal: 'Referência Doutrinária Consolidadora',
        content: '“A licitude e a eticidade de processos tecnológicos constituem pressupostos inafastáveis para a legitimidade jurídica de ambientes eletrônicos.” (Doutrina Jurídica Unificada, LexAcademy Press).'
      },
      {
        type: 'attention',
        titleVal: 'Aviso Importante e Auditoria Especializada',
        content: 'Foco nos exames e perguntas de ordem. A jurisprudência sumulada adota premissas de responsabilidade direta e solidária sempre que verificado nexo causal objetivo nas infraestruturas mercantis de tecnologia.'
      }
    ];

    const generatedExercises: LessonExercise[] = [
      {
        id: `${activeLesson.id}-genex1`,
        question: `Considerando o tema "${activeLesson.title}", qual diretriz expressa representa o dever geral ético de integridade e mitigação securitária?`,
        options: [
          'A recusa administrativa simples a adequações e auditoria presencial.',
          'A implementação contínua de salvaguardas tecnológicas de governança e relatórios de conformidade baseados em riscos.',
          'Delegar integralmente a segurança de dados e do tráfego a prestadores de telefonia comuns.',
          'Substituir auditorias profissionais por termos verbais de boa-fé não registráveis.'
        ],
        correctIdx: 1,
        explanation: 'A governança corporativa ativa requer obrigatoriamente relatórios constantes e medidas de segurança proporcionais ao risco, conforme regramento internacional.',
        legalBasis: 'Diretrizes Gerais de Organizações de Integridade Digital.'
      }
    ];

    const generatedMaterials: ClassMaterial[] = [
      {
        id: `${activeLesson.id}-genmat1`,
        name: `${activeLesson.title.replace(/[^a-zA-Z0-9]/g, '_')}_Apostila_Complementar.pdf`,
        type: 'pdf',
        size: '1.5 MB',
        description: 'Compilado doutrinário consolidado especificamente para esta classe de aula.',
        previewContent: `--- APOSTILA DIGITAL DE LEITURA COMPLEMENTAR ---\nTítulo: ${activeLesson.title}\n\nTópicos didáticos apresentados:\n- Visão Geral do Ecossistema Pedagógico Jurídico;\n- Normativas Brasileiras e Precedentes Colegiados;\n- Aplicações Técnicas Avançadas e Estudos de Caso das Redes Decorrentes.`
      }
    ];

    return {
      article: generatedArticle,
      exercises: generatedExercises,
      materials: generatedMaterials
    };
  };

  const richContent = getLessonRichContent();

  // Video player control handlers
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const skipRelative = (sec: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += sec;
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (!isCompleted) {
      toggleLessonCompleted(course.id, activeLesson.id);
    }
    
    // Trigger countdown for auto next lesson if available
    if (nextLessonId) {
      setShowAutoNextCountdown(true);
      setAutoNextTimer(5);
    } else {
      showToast('Aula concluída! Você venceu a ementa desta disciplina!', 'success');
    }
  };

  const formatVideoTimer = (sec: number) => {
    if (isNaN(sec)) return "00:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-[#07090E] text-slate-100 min-h-screen font-sans relative">
      
      {/* GLOW ATMOSPHERE */}
      <div className="absolute top-10 left-1/4 h-80 w-80 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 h-96 w-96 rounded-full bg-amber-500/5 blur-[150px] pointer-events-none" />

      {/* Return layout button */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button 
          onClick={() => setView(currentUser?.role === 'admin' ? 'admin-dashboard' : 'student-dashboard')}
          className="flex items-center space-x-2 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer group"
          id="btn-voltar-estudos"
        >
          <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-mono tracking-wide">Voltar à minha sala de estudos</span>
        </button>

        <div className="flex items-center space-x-2 text-slate-400">
          <span className="text-[10px] font-mono uppercase bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-cyan-400 font-bold">
            {course.category.replace('-', ' ').toUpperCase()}
          </span>
          <span className="text-xs font-mono">• {course.level}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Video player & descriptions */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Advanced Interactive Video Frame */}
          <div className="border border-slate-900/80 bg-[#0B0F17]/40 rounded-2xl overflow-hidden shadow-2xl relative group/player">
            
            {/* Aspect box container for video element */}
            <div className="aspect-video bg-black relative flex items-center justify-center">
              <video 
                ref={videoRef}
                key={activeLesson.videoUrl} 
                className="w-full h-full object-contain cursor-pointer" 
                src={activeLesson.videoUrl}
                poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800&h=450"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleVideoEnded}
                onClick={togglePlay}
              />

              {/* HIGH FIDELITY REALTIME SUBTITLES */}
              {showSubtitles && isPlaying && (
                <div className="absolute bottom-12 inset-x-8 text-center pointer-events-none select-none z-10">
                  <span className="bg-black/85 backdrop-blur-md text-white text-xs sm:text-sm px-4 py-2 rounded-lg border border-white/5 shadow-xl leading-relaxed max-w-xl mx-auto inline-block">
                    {getRealtimeSubtitle(currentTime, activeLesson.title)}
                  </span>
                </div>
              )}

              {/* OVERLAY AUTONEXT BANNER */}
              {showAutoNextCountdown && (
                <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 space-y-4 z-20">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full animate-pulse">
                    <FileCheck className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-white text-base font-bold font-serif">Aula Concluída com Sucesso!</h4>
                    <p className="text-xs text-slate-400 mt-1">Próxima classe iniciará automaticamente em {autoNextTimer} segundos.</p>
                  </div>
                  <div className="flex items-center space-x-3 pt-2">
                    <button 
                      onClick={() => setShowAutoNextCountdown(false)}
                      className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      Cancelar
                    </button>
                    <button 
                      onClick={() => {
                        setShowAutoNextCountdown(false);
                        handleNextLesson();
                      }}
                      className="px-4 py-2 bg-amber-400 text-slate-950 rounded-lg text-xs font-bold font-mono hover:bg-amber-500 flex items-center space-x-1"
                    >
                      <Play className="h-3 w-3 fill-slate-950" /> <span>Iniciar Agora</span>
                    </button>
                  </div>
                </div>
              )}

              {/* WATERMARK WATER-BRAND FOR INTELLECTUAL SECURITY */}
              <div className="absolute top-4 right-4 bg-slate-950/70 border border-slate-800/60 px-2.5 py-1 rounded text-[9px] font-mono text-slate-500 uppercase select-none pointer-events-none tracking-widest leading-none">
                {currentUser?.email || 'LEXJURIDICUS'}
              </div>

              {/* LARGE PAUSE/PLAY INDICATOR AT CENTER */}
              {!isPlaying && !showAutoNextCountdown && (
                <button 
                  onClick={togglePlay}
                  className="absolute p-4 sm:p-5 rounded-full bg-amber-400 text-slate-950 hover:scale-105 duration-150 shadow-lg cursor-pointer flex items-center justify-center"
                >
                  <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-slate-950 ml-0.5" />
                </button>
              )}
            </div>

            {/* HIGH-CUSTOM CONTROLS OVERLAY BAR */}
            <div className="bg-slate-950/95 border-t border-slate-900 p-4 flex flex-col gap-3.5 sm:gap-0 sm:flex-row sm:items-center justify-between select-none">
              
              <div className="flex items-center space-x-3.5">
                <button 
                  onClick={togglePlay}
                  className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-900 hover:text-amber-400 border border-slate-850 duration-100 cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-slate-100" />}
                </button>

                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 flex items-center space-x-1">
                    <span className="text-cyan-400 font-semibold">{formatVideoTimer(currentTime)}</span>
                    <span>/</span>
                    <span>{formatVideoTimer(videoDuration || 100)}</span>
                  </span>
                  <span className="text-[11px] font-serif font-bold text-slate-200 line-clamp-1 mt-0.5">{activeLesson.title}</span>
                </div>
              </div>

              {/* INTERACTIVE CONTROLS CENTER */}
              <div className="flex flex-wrap items-center gap-2">
                {/* SUBTITLE TOGGLES */}
                <button 
                  onClick={() => setShowSubtitles(!showSubtitles)}
                  className={`p-1.5 rounded-lg border transition-all text-[10px] uppercase font-mono tracking-wider font-bold cursor-pointer flex items-center space-x-1 ${
                    showSubtitles 
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' 
                      : 'bg-slate-900/40 text-slate-500 border-slate-850 hover:text-slate-350'
                  }`}
                  title="Legendas Transcritas"
                >
                  <Subtitles className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Legenda</span>
                </button>

                {/* SPEED ACCELERATOR */}
                <div className="flex items-center space-x-1 bg-slate-900/80 p-1 rounded-lg border border-slate-850">
                  <Gauge className="h-3.5 w-3.5 text-slate-500 ml-1 shrink-0" />
                  {[1.0, 1.25, 1.5, 2.0].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setPlaybackRate(rate)}
                      className={`px-2 py-1 rounded text-[9.5px] font-mono font-bold hover:bg-slate-800 transition-colors cursor-pointer ${
                        playbackRate === rate 
                          ? 'bg-amber-400 text-slate-950 font-black' 
                          : 'text-slate-450 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                {/* COMPLETE TRIGGER BOX */}
                <button 
                  onClick={() => toggleLessonCompleted(course.id, activeLesson.id)}
                  className={`rounded-lg px-3 py-1.5 text-[10px] uppercase font-mono tracking-wider font-bold border transition-all cursor-pointer flex items-center space-x-1.5 ${
                    isCompleted 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-slate-900 text-slate-400 border-slate-850 hover:text-white hover:bg-slate-850'
                  }`}
                >
                  {isCompleted ? <CheckSquare className="h-3.5 w-3.5" /> : <Square className="h-3.5 w-3.5" />}
                  <span>{isCompleted ? 'Concluída!' : 'Concluir'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* HIGH CONCISE HYBRID PLATFORM NAVIGATION TABS */}
          <div className="flex border-b border-slate-900 bg-[#0B0F17]/30 p-1 rounded-xl gap-1 select-none">
            <button
              onClick={() => setActiveSubTab('doutrina')}
              className={`flex-1 py-3 text-center rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeSubTab === 'doutrina' 
                  ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' 
                  : 'text-slate-450 hover:text-white hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Doutrina & Artigo</span>
            </button>
            <button
              onClick={() => setActiveSubTab('materiais')}
              className={`flex-1 py-3 text-center rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer flex items-center justify-center space-x-1.5 relative ${
                activeSubTab === 'materiais' 
                  ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' 
                  : 'text-slate-450 hover:text-white hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Acervo Digital</span>
              <span className="absolute right-2 px-1 rounded text-[9px] font-sans font-bold bg-slate-900 text-amber-500 border border-slate-800">
                {richContent.materials.length}
              </span>
            </button>
            <button
              onClick={() => setActiveSubTab('questoes')}
              className={`flex-1 py-3 text-center rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeSubTab === 'questoes' 
                  ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' 
                  : 'text-slate-450 hover:text-white hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span>Fixação Prática</span>
              {richContent.exercises.length > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse ml-0.5" />
              )}
            </button>
            <button
              onClick={() => setActiveSubTab('forum')}
              className={`flex-1 py-3 text-center rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeSubTab === 'forum' 
                  ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' 
                  : 'text-slate-450 hover:text-white hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Fórum ({activeLesson.comments?.length || 0})</span>
            </button>
          </div>

          {/* DYNAMIC CONTENT REGION DEPENDING ON SELECTED TABS */}
          <div className="bg-[#0B0F17]/15 border border-slate-900/60 rounded-2xl p-6 shadow-xl min-h-[300px]">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: RICH TEXTBOOK READING (Notion / Blog / LawTech Premium Review) */}
              {activeSubTab === 'doutrina' && (
                <motion.div
                  key="tab-doutrina"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-900 pb-4 mb-4 select-none">
                    <span className="text-[10px] font-mono tracking-widest text-amber-500 font-bold uppercase">Manual de Prática Doutrinária</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-0.5">{activeLesson.title}</h3>
                    <p className="text-xs text-slate-450 mt-1">Ementa: {activeLesson.description}</p>
                  </div>

                  {/* Render RichBlocks parsed nicely */}
                  <div className="space-y-5">
                    {richContent.article.map((block, idx) => {
                      switch (block.type) {
                        case 'title':
                          return (
                            <h1 key={idx} className="text-lg sm:text-2xl font-bold font-serif text-white tracking-tight leading-snug mt-6 border-b border-slate-905 pb-3">
                              {block.content}
                            </h1>
                          );

                        case 'subtitle':
                          return (
                            <h2 key={idx} className="text-base sm:text-lg font-bold text-amber-500 font-serif tracking-normal mt-6 flex items-center gap-1.5">
                              <BookMarked className="h-4.5 w-4.5 text-amber-500" />
                              <span>{block.content}</span>
                            </h2>
                          );

                        case 'paragraph':
                          return (
                            <p key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-normal antialiased">
                              {block.content}
                            </p>
                          );

                        case 'highlight':
                          return (
                            <div key={idx} className="p-4 rounded-xl border-l-[3px] border-amber-550 bg-amber-500/5 text-xs sm:text-sm italic font-serif text-slate-300 leading-relaxed mx-2 my-5">
                              {block.content}
                            </div>
                          );

                        case 'citation':
                          return (
                            <blockquote key={idx} className="pl-4 border-l-2 border-slate-750 italic text-slate-400 font-serif text-xs leading-relaxed p-3 bg-slate-950/45 rounded-r-lg my-4">
                              {block.content}
                            </blockquote>
                          );

                        case 'jurisprudence':
                          return (
                            <div key={idx} className="p-4 border border-slate-900 bg-slate-900/30 rounded-xl space-y-2.5 my-5 flex flex-col">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5 self-start">
                                <Scale className="h-3.5 w-3.5 text-amber-500" />
                                <span>{block.titleVal || 'Precedente Colegiado'}</span>
                              </span>
                              <p className="text-xs sm:text-sm font-serif italic text-slate-300 leading-relaxed">
                                {block.content}
                              </p>
                            </div>
                          );

                        case 'legalCode':
                          return (
                            <div key={idx} className="p-4 bg-slate-950/80 border border-slate-900 rounded-xl font-mono text-xs text-cyan-300 space-y-2 my-5 relative">
                              <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-1.5 shrink-0 text-[10px] text-slate-500 font-sans tracking-widest uppercase font-bold select-none">
                                <span>Dispositivo Legal de Base</span>
                                <span className="text-cyan-400/70">{block.titleVal}</span>
                              </div>
                              <p className="whitespace-pre-line leading-relaxed text-[11px] sm:text-xs">
                                {block.content}
                              </p>
                            </div>
                          );

                        case 'attention':
                          return (
                            <div key={idx} className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-slate-300 leading-relaxed text-xs sm:text-sm flex items-start space-x-3 my-5">
                              <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                              <div className="space-y-1">
                                <span className="font-bold text-amber-500 font-serif block text-xs sm:text-sm">{block.titleVal || 'Aviso de Auditoria'}</span>
                                <p className="text-slate-300 font-sans text-xs sm:text-sm">{block.content}</p>
                              </div>
                            </div>
                          );

                        case 'table':
                          return (
                            <div key={idx} className="overflow-x-auto my-6 border border-slate-900 rounded-xl bg-slate-950/20">
                              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                <thead>
                                  <tr className="border-b border-slate-900 bg-slate-950/80">
                                    {block.headers?.map((h, i) => (
                                      <th key={i} className="p-3 font-mono text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {block.rows?.map((row, rI) => (
                                    <tr key={rI} className="border-b border-slate-900/60 hover:bg-slate-900/20 transition-all">
                                      {row.map((cell, cI) => (
                                        <td key={cI} className="p-3 text-xs text-slate-300 font-sans font-normal leading-normal">
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );

                        case 'flowchart':
                          return (
                            <div key={idx} className="p-5 border border-slate-900 bg-slate-905/30 rounded-xl space-y-4 my-6">
                              <span className="text-[9px] font-mono tracking-widest text-[#00D1FF] font-bold block bg-[#00D1FF]/10 border border-[#00D1FF]/20 px-2 py-0.5 rounded w-fit select-none">
                                FLOWCHART DIAGRAMA
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white font-serif">{block.titleVal}</h4>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                                {block.flowSteps?.map((step, sI) => (
                                  <div key={sI} className="bg-slate-950/60 p-4 border border-slate-900 rounded-lg relative flex flex-col">
                                    {sI < 2 && (
                                      <div className="hidden md:block absolute top-1/2 -right-2.5 -translate-y-1/2 z-10 text-slate-800">
                                        <ChevronRight className="h-5 w-5" />
                                      </div>
                                    )}
                                    <span className="text-[10px] font-mono text-cyan-400 font-bold block mb-1">
                                      {step.title}
                                    </span>
                                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans font-normal">
                                      {step.desc}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );

                        case 'infographic':
                          return (
                            <div key={idx} className="p-5 border border-slate-900 bg-slate-900/10 rounded-xl space-y-4 my-6">
                              <span className="text-[9px] font-mono tracking-widest text-[#FFB800] font-bold block bg-[#FFB800]/10 border border-[#FFB800]/20 px-2.5 py-0.5 rounded w-fit uppercase select-none">
                                Infográfico Analítico
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white font-serif">{block.titleVal}</h4>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
                                {block.infoPoints?.map((pt, pI) => (
                                  <div key={pI} className="p-4 rounded-lg bg-slate-900/40 border border-slate-900 flex flex-col space-y-1 hover:border-slate-800">
                                    <span className="text-[10px] tracking-wide font-mono text-slate-500 font-bold block uppercase">{pt.label}</span>
                                    <span className="text-sm font-bold font-serif text-amber-500 block">{pt.value}</span>
                                    {pt.desc && (
                                      <p className="text-[10.5px] text-slate-400 leading-relaxed leading-snug">{pt.desc}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );

                        default:
                          return null;
                      }
                    })}
                  </div>

                  {/* Complete reading checkbox trigger */}
                  <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
                    <div className="text-left">
                      <h4 className="text-xs text-white font-bold">Autoavaliação de progresso</h4>
                      <p className="text-[11px] text-slate-505">Marque como concluído para que o cronômetro cômpute suas horas didáticas.</p>
                    </div>
                    <button
                      onClick={() => toggleLessonCompleted(course.id, activeLesson.id)}
                      className={`flex items-center space-x-2.5 px-5 py-3 rounded-xl text-xs font-bold ring-1 transition-all cursor-pointer ${
                        isCompleted 
                          ? 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30' 
                          : 'bg-amber-400 text-slate-950 hover:bg-amber-500 font-extrabold shadow-lg'
                      }`}
                    >
                      {isCompleted ? <CheckSquare className="h-4.5 w-4.5" /> : <Square className="h-4.5 w-4.5" />}
                      <span>{isCompleted ? 'Leitura Concluída!' : 'Concluir Leitura de Aula'}</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: COMPLEMENTARY LEGAL MATERIALS (E-reader / interactive Viewer Overlay) */}
              {activeSubTab === 'materiais' && (
                <motion.div
                  key="tab-materiais"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-900 pb-4 mb-4 select-none">
                    <span className="text-[10px] font-mono tracking-widest text-[#00D1FF] font-bold uppercase">Acervo de Materiais Acadêmicos</span>
                    <h3 className="text-sm font-bold text-white font-serif mt-0.5">Apostilas, Pareceres e Slides para Aula</h3>
                    <p className="text-xs text-slate-500 mt-1">Baixe para seu computador ou utilize nosso leitor digital on-line de alta fidelidade.</p>
                  </div>

                  {richContent.materials.length === 0 ? (
                    <div className="p-12 border border-dashed border-slate-900 rounded-xl text-center">
                      <p className="text-xs text-slate-500 font-mono">Nenhum anexo digital acoplado a este encontro de vídeo.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                      {richContent.materials.map((mat) => (
                        <div 
                          key={mat.id} 
                          className="p-4 bg-[#0B0F17]/30 border border-slate-900 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-start space-x-3 max-w-[75%]">
                            <div className="p-2.5 bg-slate-900 border border-slate-850 rounded-lg text-amber-500 mt-1 sm:mt-0 shrink-0">
                              <FileText className="h-5 w-5" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className="text-xs font-bold text-white line-clamp-1">{mat.name}</span>
                                {mat.size && (
                                  <span className="text-[10px] font-mono bg-slate-950 text-slate-500 px-1.5 py-0.5 rounded">{mat.size}</span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-400 leading-snug font-normal font-sans">
                                {mat.description}
                              </p>
                              <span className="text-[9px] font-mono text-cyan-400 font-bold block uppercase tracking-wider">
                                Formato: {mat.type.toUpperCase()} • Homologado OAB
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center mt-2 sm:mt-0 select-none">
                            {/* Visual E-reader Action */}
                            <button
                              onClick={() => {
                                setPreviewingMaterial(mat);
                                setDocumentZoom(100);
                              }}
                              className="px-3.5 py-2 hover:bg-slate-900 text-slate-300 rounded-lg text-xs font-bold border border-slate-850 transition-colors flex items-center space-x-1 hover:text-white cursor-pointer"
                            >
                              <span>Visualizar Leitura</span>
                            </button>

                            {/* Simulated download */}
                            <button
                              onClick={() => showToast(`Baixando anexo: ${mat.name}`, 'success')}
                              className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-amber-500 rounded-lg transition-colors cursor-pointer"
                              title="Download Binário"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 3: PRACTICE CONTINUOUS EXERCISES (Interactive Quiz Console) */}
              {activeSubTab === 'questoes' && (
                <motion.div
                  key="tab-questoes"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-900 pb-4 mb-4 select-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#FFB800] font-bold uppercase">Caderno de Autoavaliação</span>
                      <h3 className="text-sm font-bold text-white font-serif mt-0.5">Questões de Fixação e Jurisprudência Ativa</h3>
                    </div>
                    
                    <span className="text-[10px] font-mono bg-slate-950 text-slate-400 px-2.5 py-1 rounded border border-slate-900">
                      Caderno: {richContent.exercises.length} Questões de Prática
                    </span>
                  </div>

                  {richContent.exercises.length === 0 ? (
                    <div className="p-12 border border-dashed border-slate-900 rounded-xl text-center">
                      <p className="text-xs text-slate-500">Nenhum caderno de perguntas cadastrado nesta classe pelo professor.</p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {richContent.exercises.map((ex, quizIdx) => {
                        const hasSelected = selectedAnswers[quizIdx] !== undefined;
                        const hasSubmittedFeedback = showQuizFeedbacks[quizIdx];
                        const selectedOption = selectedAnswers[quizIdx];

                        return (
                          <div 
                            key={ex.id} 
                            className="p-5 border border-slate-900 bg-slate-950/20 rounded-2xl space-y-4 relative overflow-hidden"
                          >
                            {/* Question context */}
                            <div className="space-y-1">
                              <span className="text-[10px] font-mono text-[#FFB800] font-bold block bg-[#FFB800]/10 px-2.5 py-0.5 border border-[#FFB800]/20 rounded w-fit select-none">
                                QUESTÃO {quizIdx + 1} de {richContent.exercises.length}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white font-sans mt-2 leading-relaxed font-serif">
                                {ex.question}
                              </h4>
                            </div>

                            {/* Options map */}
                            <div className="space-y-2 pt-1 select-none">
                              {ex.options.map((option, optIdx) => {
                                const isThisSelected = selectedOption === optIdx;
                                const isCorrectOpt = ex.correctIdx === optIdx;
                                
                                // Color evaluation classes
                                let optClass = 'bg-slate-900/40 border-slate-850 hover:bg-slate-900 hover:border-slate-800 text-slate-300';
                                if (hasSubmittedFeedback) {
                                  if (isCorrectOpt) {
                                    optClass = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
                                  } else if (isThisSelected && !isCorrectOpt) {
                                    optClass = 'bg-red-500/10 border-red-500/30 text-red-400';
                                  } else {
                                    optClass = 'opacity-40 bg-slate-950 text-slate-500 border-slate-900';
                                  }
                                } else if (isThisSelected) {
                                  optClass = 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 ring-2 ring-cyan-500/20';
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    disabled={hasSubmittedFeedback}
                                    onClick={() => setSelectedAnswers({ ...selectedAnswers, [quizIdx]: optIdx })}
                                    className={`w-full p-3.5 border rounded-xl text-xs text-left cursor-pointer transition-all duration-150 flex items-start gap-3 leading-relaxed ${optClass}`}
                                  >
                                    <span className="h-4.5 w-4.5 rounded-full shrink-0 flex items-center justify-center font-mono text-[9px] font-black uppercase text-center border mt-0.5 bg-black/40 border-slate-700">
                                      {String.fromCharCode(65 + optIdx)}
                                    </span>
                                    <span className="font-sans leading-relaxed tracking-wide">{option}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Submit validation button inside card */}
                            {!hasSubmittedFeedback && (
                              <button
                                type="button"
                                disabled={!hasSelected}
                                onClick={() => setShowQuizFeedbacks({ ...showQuizFeedbacks, [quizIdx]: true })}
                                className="px-5 py-2 rounded-lg bg-amber-400 text-slate-950 font-black text-xs font-mono uppercase tracking-wider hover:bg-amber-500 disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-center"
                              >
                                Conferir Resposta
                              </button>
                            )}

                            {/* Interactive evaluation panel once confirmed */}
                            {hasSubmittedFeedback && (
                              <div className="pt-3.5 border-t border-slate-900 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in text-xs leading-relaxed">
                                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 space-y-1">
                                  <div className="flex items-center space-x-1 text-slate-400 font-mono text-[10px] font-bold uppercase select-none">
                                    <Check className="h-4 w-4 text-emerald-400" />
                                    <span>Gabarito Comentado</span>
                                  </div>
                                  <p className="text-slate-350 font-sans mt-1">
                                    {ex.explanation}
                                  </p>
                                </div>

                                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 space-y-1">
                                  <div className="flex items-center space-x-1 text-slate-400 font-mono text-[10px] font-bold uppercase select-none">
                                    <Scale className="h-4 w-4 text-cyan-400" />
                                    <span>Fundamentação Jurídica</span>
                                  </div>
                                  <p className="text-slate-350 font-sans mt-1">
                                    {ex.legalBasis}
                                  </p>
                                </div>
                              </div>
                            )}

                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Complete reading checkbox trigger */}
                  <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
                    <div className="text-left">
                      <h4 className="text-xs text-white font-bold font-serif">Aprovado pelo Professor</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">As questões resolvidas contam pontos no seu painel de engajamento virtual.</p>
                    </div>
                    <button
                      onClick={() => showToast('Parabéns! Suas respostas ajudaram na análise de aproveitamento escolar.', 'success')}
                      className="px-5 py-3 rounded-xl bg-slate-900 font-bold border border-slate-800 text-slate-300 text-xs"
                    >
                      Ver Estatísticas de Fixação
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: FORUM / DISCUSSIONS (Comments thread) */}
              {activeSubTab === 'forum' && (
                <motion.div
                  key="tab-forum"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-900 pb-4 mb-4 select-none">
                    <span className="text-[10px] font-mono tracking-widest text-[#9333EA] font-bold uppercase">Academia de Debates</span>
                    <h3 className="text-sm font-bold text-white font-serif mt-0.5 font-serif">Manifestações e Considerações entre Acadêmicos</h3>
                    <p className="text-xs text-slate-500 mt-1">Interaja com professores e outros membros da LexAcademy.</p>
                  </div>

                  {/* Comment writer form */}
                  <form onSubmit={handlePostComment} className="flex gap-2.5 my-4">
                    <input 
                      type="text" 
                      placeholder="Insira sua nota de debate, jurisprudência complementar ou dúvida de exame..."
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      className="flex-1 bg-slate-950 rounded-xl border border-slate-850 focus:border-cyan-500/50 p-2.5 text-xs text-white outline-none transition-all placeholder-slate-600 font-sans"
                    />
                    <button 
                      type="submit"
                      className="rounded-xl bg-cyan-500 hover:bg-cyan-600 px-4 text-xs font-bold text-white flex items-center justify-center transition-colors pb-0.5 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>

                  {/* Comments thread list */}
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                    {activeLesson.comments?.length === 0 ? (
                      <p className="text-[11px] text-slate-500 italic text-center py-6 select-none">Sem manifestações nesta aula. Contribua com a ementa!</p>
                    ) : (
                      activeLesson.comments?.map((comm) => (
                        <div key={comm.id} className="text-xs flex gap-3.5 p-3 bg-slate-950/40 rounded-xl border border-slate-900/40">
                          <img 
                            src={comm.userAvatar} 
                            alt={comm.userName} 
                            className="h-8.5 w-8.5 rounded-full object-cover border border-slate-800 shrink-0"
                          />
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-slate-200">{comm.userName}</span>
                              {comm.role && (
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase font-bold ${
                                  comm.role === 'professor' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' : 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/10'
                                }`}>
                                  {comm.role}
                                </span>
                              )}
                              <span className="text-[9.5px] text-slate-650 font-mono">{comm.timestamp}</span>
                            </div>
                            <p className="mt-1 text-slate-350 leading-relaxed font-sans">{comm.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

        {/* Right column: Modules index & interactive layout list */}
        <div className="lg:col-span-4 bg-[#0B0F17]/35 border border-slate-900 rounded-2xl p-4 h-fit max-h-[85vh] overflow-y-auto sticky top-24 shadow-xl select-none">
          <div className="flex items-center space-x-2 pb-3.5 border-b border-slate-900 mb-4 justify-between">
            <div className="flex items-center space-x-2">
              <Layers className="h-5 w-5 text-amber-400" />
              <span className="text-xs font-bold text-white tracking-wider font-mono uppercase">Ementa Curricular</span>
            </div>
            
            <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-slate-900 text-cyan-400 border border-slate-800">
              {currentUser?.completedLessons.length || 0} CONCLUÍDAS
            </span>
          </div>

          <div className="space-y-4">
            {course.modules.map((mod, modIdx) => (
              <div key={mod.id} className="space-y-2">
                
                {/* Module title card */}
                <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl">
                  <span className="text-[9.5px] font-mono text-amber-500 font-bold uppercase tracking-wider block">Unidade {modIdx + 1}</span>
                  <span className="text-xs font-serif font-bold text-slate-200 leading-snug block mt-0.5">{mod.title.replace(`Módulo ${modIdx + 1}:`, '')}</span>
                </div>

                {/* Sub class lesson grid */}
                <div className="space-y-1.5 pl-1">
                  {mod.lessons.map((les) => {
                    const lCompleted = currentUser?.completedLessons.includes(les.id) || false;
                    const isSelected = activeLesson.id === les.id;
                    
                    return (
                      <div 
                        key={les.id}
                        onClick={() => selectLesson(les.id)}
                        className={`flex items-start justify-between p-2.5 rounded-xl text-xs transition-colors cursor-pointer select-none border ${
                          isSelected 
                            ? 'bg-amber-400/5 text-amber-400 border-amber-500/20' 
                            : 'bg-transparent text-slate-400 hover:text-white hover:bg-slate-900/50 border-transparent'
                        }`}
                      >
                        <div className="flex items-start space-x-2.5 max-w-[80%]">
                          <span className="h-4.5 w-4.5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                            {lCompleted ? (
                              <CheckSquare className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <Square className="h-4 w-4 text-slate-650" />
                            )}
                          </span>
                          <span className="font-sans line-clamp-2 leading-tight tracking-wide font-medium">{les.title}</span>
                        </div>
                        <span className="font-mono text-[9px] text-slate-500 shrink-0 mt-0.5">{les.duration}</span>
                      </div>
                    );
                  })}
                </div>

              </div>
            ))}
          </div>

          {/* Quick exam reminder if student completes lots of stuff */}
          <div className="mt-6 pt-4 border-t border-slate-900">
            <button 
              onClick={() => setView('certificados-e-exames')} // point to certifications section
              className="w-full rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/30 py-3 text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer hover:bg-amber-500/15"
            >
              <Award className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-bold text-amber-500 font-mono uppercase tracking-wider">Acessar Chancelaria de Exames</span>
            </button>
          </div>

        </div>

      </div>

      {/* COMPACT MODAL: REALTIME INTERACTIVE E-READER (Document Viewer) */}
      <AnimatePresence>
        {previewingMaterial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-sm p-4 font-sans"
          >
            {/* Modal reader frame */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl w-full bg-[#FCFCFC] border border-slate-300 rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
            >
              
              {/* UPPER BAR FOR E-READER OPTIMIZATIONS */}
              <div className="px-5 py-3.5 bg-slate-100 border-b border-slate-350 flex items-center justify-between select-none">
                <div className="flex items-center space-x-3 text-slate-800">
                  <div className="p-2 bg-slate-200 border border-slate-300 rounded-lg text-amber-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[8.5px] font-mono font-bold uppercase text-slate-500">LEXJURIDICUS LEITOR ACADÊMICO</span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1">{previewingMaterial.name}</h3>
                  </div>
                </div>

                {/* E-reader Controls */}
                <div className="flex items-center space-x-2 text-slate-600">
                  
                  {/* Zoom controller */}
                  <div className="flex items-center space-x-1.5 bg-white border border-slate-300 rounded-lg p-0.5 shrink-0 text-xs text-slate-700">
                    <button 
                      onClick={() => setDocumentZoom(prev => Math.max(70, prev - 10))}
                      className="p-1 hover:bg-slate-100 rounded cursor-pointer"
                      title="Diminuir Zoom"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-[10.5px] px-1">{documentZoom}%</span>
                    <button 
                      onClick={() => setDocumentZoom(prev => Math.min(150, prev + 10))}
                      className="p-1 hover:bg-slate-100 rounded cursor-pointer"
                      title="Aumentar Zoom"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Simulated printing */}
                  <button 
                    onClick={() => window.print()} 
                    className="p-2 hover:bg-slate-200 rounded-lg border border-slate-300 bg-white transition-all cursor-pointer"
                    title="Imprimir Encarte"
                  >
                    <Printer className="h-4 w-4 text-slate-700" />
                  </button>

                  <span className="h-4 w-[1px] bg-slate-300" />

                  {/* Close material preview button */}
                  <button 
                    onClick={() => setPreviewingMaterial(null)}
                    className="p-2 bg-slate-200 hover:bg-red-100 hover:text-red-700 text-slate-700 rounded-lg border border-slate-300 duration-100 cursor-pointer"
                    title="Fechar Documento"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* LIVE DOCUMENT PAGE CONTENT (PRINT LOOK) */}
              <div className="flex-1 overflow-y-auto p-8 bg-slate-300 flex justify-center">
                <div 
                  style={{ transform: `scale(${documentZoom / 100})`, transformOrigin: 'top center' }}
                  className="w-full max-w-2xl bg-white shadow-lg rounded p-12 border border-slate-350 min-h-[840px] text-slate-800 text-xs leading-relaxed font-serif relative transition-transform duration-100"
                >
                  
                  {/* Watermark print seal */}
                  <div className="absolute top-12 right-12 text-[10px] font-mono text-slate-400 uppercase text-right border-b border-slate-200 pb-1.5 w-40">
                    Selo de Autenticidade <br/>
                    <span className="font-bold text-slate-600 font-sans">#LEX-HOMOLOGADO</span>
                  </div>

                  <div className="border-b-2 border-slate-400 pb-4 mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 font-sans">LEXJURIDICUS ACADEMY OFICIAL</h2>
                    <span className="text-[10px] text-slate-500 font-sans">Cátedra de Pós-Graduação e Pesquisa Digital Avançada</span>
                  </div>

                  {/* Dynamic mock page contents */}
                  <div className="space-y-4 whitespace-pre-line text-[11px] sm:text-xs">
                    {previewingMaterial.previewContent || `CONTEÚDO ACADÊMICO DE SUPORTE:\nTópico curricular correspondente a ementa da classe.\nConsulte materiais normativos e resolva debates sob auditoria.`}
                  </div>

                  <div className="mt-16 pt-6 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400 font-sans">
                    <span>© LexJuridicus Academy Press • Todos os direitos reservados.</span>
                    <span>Página 1 de 1</span>
                  </div>
                </div>
              </div>

              {/* READER FOOT BAR */}
              <div className="px-5 py-3 bg-slate-100 border-t border-slate-350 flex items-center justify-between text-xs text-slate-500 select-none">
                <span>Certificado e Auditado no sistema SSL da Chancelaria LexAcad.</span>
                <button 
                  onClick={() => showToast('Simulando Download de PDF...', 'success')}
                  className="px-4 py-1.5 bg-slate-805 hover:bg-[#E2B859] bg-[#E2B859]/85 text-slate-950 font-mono font-bold hover:text-slate-950 border border-slate-350 rounded-lg flex items-center space-x-1"
                >
                  <FileDown className="h-3.5 w-3.5" /> <span>Baixar Cópia Oficial</span>
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
