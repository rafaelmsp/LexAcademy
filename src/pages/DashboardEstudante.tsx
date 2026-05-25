import { useEad } from '../context/EadContext';
import { 
  Award, 
  BookOpen, 
  Calendar, 
  Play, 
  BarChart, 
  Gavel, 
  Clock, 
  CheckCircle, 
  ChevronRight, 
  Fingerprint, 
  FileText 
} from 'lucide-react';

export default function DashboardEstudante() {
  const { currentUser, courses, setView, setActiveCourse, showToast, exams } = useEad();

  if (!currentUser) {
    return (
      <div className="p-12 text-center text-slate-400">
        Não autenticado. Efetue login para ver seus cursos.
      </div>
    );
  }

  // Find enrolled courses detailed data
  const enrolledDetailed = courses.filter(c => currentUser.enrolledCourses.includes(c.id));

  // Compute stats
  const totalEnrolled = enrolledDetailed.length;
  const completedCount = currentUser.completedLessons.length;
  const certificatesCount = currentUser.certificates.length;

  // Let's create helper to return progress %
  const getCourseProgress = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return 0;
    
    // Get total lessons inside this course
    let totalLessons = 0;
    course.modules.forEach(m => {
      totalLessons += m.lessons.length;
    });

    if (totalLessons === 0) return 0;

    // Get number of completed ones
    let completedLessonsOfCourse = 0;
    course.modules.forEach(m => {
      m.lessons.forEach(l => {
        if (currentUser.completedLessons.includes(l.id)) {
          completedLessonsOfCourse++;
        }
      });
    });

    return Math.round((completedLessonsOfCourse / totalLessons) * 100);
  };

  const handleResumeCourse = (courseId: string) => {
    setActiveCourse(courseId);
    setView('course-player');
  };

  const handleStartExam = (courseId: string) => {
    const exam = exams.find(e => e.courseId === courseId);
    if (!exam) {
      showToast('O exame para esta disciplina está em processo de homologação acadêmica.', 'info');
      return;
    }
    // Set active course as well so that questions load correctly
    setActiveCourse(courseId);
    setView('exam');
  };

  // Mock Calendar agenda
  const agenda = [
    { date: "28 Mai", title: "Painel ANPD: Simpósio Internacional", type: "Webinar" },
    { date: "02 Jun", title: "Prazo Limite: Exame de LGPD Prática", type: "Prova" },
    { date: "10 Jun", title: "Aula ao Vivo: Perícia Legal Blockchain", type: "Mentoria" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-screen">
      
      {/* Header Profile Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-900 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 font-bold block">Sala de Estudos Virtual</span>
          <h1 className="text-2xl font-bold font-sans text-white mt-1">Sala de Aula de {currentUser.name}</h1>
          <p className="text-xs text-slate-400 mt-1 max-w-md truncate">{currentUser.title || 'Membro Colaborador'}</p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-900/40 p-3 rounded-xl border border-slate-900">
          <Clock className="h-4 w-4 text-amber-500 animate-pulse" />
          <div className="text-xs">
            <span className="text-slate-500 block">Tempo total investido</span>
            <span className="text-white font-mono font-bold">{completedCount * 30 + 120} min (Auto-Controle)</span>
          </div>
        </div>
      </div>

      {/* Grid statistics highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        
        <div className="rounded-xl border border-slate-900 bg-slate-950 p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block">Cursos Ativos</span>
            <span className="text-3xl font-extrabold text-white font-sans mt-0.5 block">{totalEnrolled}</span>
          </div>
          <BookOpen className="h-8 w-8 text-amber-500/20" />
        </div>

        <div className="rounded-xl border border-slate-900 bg-slate-950 p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block">Aulas Assistidas</span>
            <span className="text-3xl font-extrabold text-amber-400 font-sans mt-0.5 block">{completedCount}</span>
          </div>
          <CheckCircle className="h-8 w-8 text-amber-500/20" />
        </div>

        <div className="rounded-xl border border-slate-900 bg-slate-950 p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block">Credenciais Ativas</span>
            <span className="text-3xl font-extrabold text-cyan-400 font-sans mt-0.5 block">{certificatesCount}</span>
          </div>
          <Award className="h-8 w-8 text-cyan-500/20" />
        </div>

      </div>

      {/* Middle Layout Main: left bar study / right bar schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Course cards collection */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" /> Matrículas Efetivas
            </h2>
            <button 
              onClick={() => setView('course-explorer')}
              className="text-xs text-slate-500 hover:text-white"
            >
              Inscrever em novos cursos
            </button>
          </div>

          {enrolledDetailed.length === 0 ? (
            <div className="p-8 rounded-2xl border border-slate-900 text-center bg-slate-900/20">
              <p className="text-slate-400 text-xs">Nenhum curso ativo. Navegue pela grade acadêmica e assine um curso.</p>
              <button 
                onClick={() => setView('course-explorer')}
                className="mt-4 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold"
              >
                Explorar Catálogo Lawtech
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {enrolledDetailed.map((crs) => {
                const progress = getCourseProgress(crs.id);
                return (
                  <div 
                    key={crs.id}
                    className="group rounded-xl border border-slate-900 bg-slate-950 p-5 transition-all hover:border-slate-800"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      
                      <div className="flex items-start space-x-3.5">
                        <img 
                          src={crs.image} 
                          alt={crs.title} 
                          className="h-14 w-14 rounded-lg object-cover"
                        />
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 font-bold block">{crs.category.replace('-', ' ')}</span>
                          <h3 
                            className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors mt-0.5 cursor-pointer"
                            onClick={() => handleResumeCourse(crs.id)}
                          >
                            {crs.title}
                          </h3>
                          <p className="text-[10px] text-slate-500 mt-1">Lecionado por {crs.instructor.name}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                        <button 
                          onClick={() => handleResumeCourse(crs.id)}
                          className="flex-1 sm:flex-initial rounded-lg bg-slate-900 hover:bg-slate-800 px-3.5 py-1.5 text-[11px] font-semibold text-slate-200 border border-slate-800 flex items-center justify-center space-x-1 cursor-pointer"
                        >
                          <Play className="h-3 w-3 text-amber-400" />
                          <span>Assistir</span>
                        </button>
                        
                        <button 
                          onClick={() => handleStartExam(crs.id)}
                          className="flex-1 sm:flex-initial rounded-lg bg-amber-400 hover:bg-amber-500 px-3.5 py-1.5 text-[11px] font-bold text-slate-950 flex items-center justify-center space-x-1 cursor-pointer"
                        >
                          <Award className="h-3 w-3" />
                          <span>Prestar Exame</span>
                        </button>
                      </div>

                    </div>

                    {/* Dynamic Progress indicator */}
                    <div className="mt-5 pt-4 border-t border-slate-900/60">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Status de Assistência de Videoaulas</span>
                        <span className="font-mono text-amber-400 font-semibold">{progress}% Concluído</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-950">
                        <div 
                          className="h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-cyan-400 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right sidebar info */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* OAB Study Agenda / Calendar */}
          <div className="rounded-xl border border-slate-900 bg-slate-950 p-5">
            <h3 className="text-xs font-bold font-mono text-amber-400 uppercase tracking-widest flex items-center gap-1.5 mb-4">
              <Calendar className="h-4 w-4" /> Cronograma de Estudos
            </h3>
            
            <div className="space-y-4">
              {agenda.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-xs">
                  <div className="h-12 w-12 rounded bg-slate-900 flex flex-col items-center justify-center font-mono text-amber-400 text-[10px] font-semibold flex-shrink-0">
                    {item.date.split(" ")[0]}
                    <span className="text-[8px] text-slate-500 uppercase">{item.date.split(" ")[1]}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 inline-block mb-1">{item.type}</span>
                    <h4 className="font-bold text-white line-clamp-1">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Legal / RGPD compliance references widget */}
          <div className="rounded-xl border border-slate-900 bg-slate-950 p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Fingerprint className="h-20 w-20 text-cyan-400" />
            </div>
            
            <h3 className="text-xs font-bold font-mono text-amber-500 uppercase tracking-widest flex items-center gap-1.5 mb-4">
              <Gavel className="h-4 w-4" /> Referência Rápida
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
              Mantenha-se atualizado frente às decisões e multas impostas pela ANPD. No LexAcademy oferecemos resumos executivos consolidados das sanções vigentes para apoiar suas adequações.
            </p>

            <button 
              onClick={() => showToast('Iniciando transferência eletrônica de Doutrinas de LGPD (Mocked PDF)...', 'success')}
              className="w-full rounded-lg bg-slate-900 border border-slate-800 py-2 text-[10px] font-mono text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center justify-center space-x-1"
            >
              <FileText className="h-3.5 w-3.5 text-amber-400" />
              <span>Baixar Consolidação LGPD 2026.pdf</span>
            </button>
          </div>

          {/* Quick Certs Shortcut */}
          {currentUser.certificates.length > 0 && (
            <div className="rounded-xl border border-slate-900 bg-gradient-to-br from-amber-500/5 to-transparent p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-amber-400 tracking-wider font-mono">Chancelas e Diplomas</span>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 rounded-full font-bold">{currentUser.certificates.length}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">Sua aprovação nos termos regulamentares gerou certificados digitais autênticos com chaves SHA256 verificadas.</p>
              
              <button 
                onClick={() => setView('student-dashboard')} // Will see certificados list
                className="mt-3 text-[11px] font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1"
              >
                <span>Visualizar meus certificados autorizados</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
