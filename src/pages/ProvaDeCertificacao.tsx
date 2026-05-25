import { useState, useEffect } from 'react';
import { useEad } from '../context/EadContext';
import { Timer, ArrowLeft, ChevronLeft, ChevronRight, Award, ShieldAlert, Gavel, Check, X, FileText } from 'lucide-react';

export default function ProvaDeCertificacao() {
  const { 
    currentActiveCourseId, 
    exams, 
    courses, 
    submitExam, 
    setView, 
    showToast 
  } = useEad();

  // Find active exam
  const exam = exams.find(e => e.courseId === currentActiveCourseId);

  // States
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<{ score: number; passed: boolean; correctAnswers: number; totalQuestions: number } | null>(null);

  // Initialize timer on exam load
  useEffect(() => {
    if (exam && !isSubmitted) {
      setTimeLeft(exam.durationMinutes * 60);
    }
  }, [exam, isSubmitted]);

  // Countdown clock effect
  useEffect(() => {
    if (timeLeft <= 0 || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          showToast('Tempo limite esgotado! Seu exame foi submetido automaticamente.', 'info');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted]);

  if (!exam) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center bg-slate-950 text-slate-100 h-[65vh] flex flex-col justify-center items-center">
        <ShieldAlert className="h-12 w-12 text-amber-500 mb-4 animate-bounce" />
        <h2 className="text-lg font-bold">Exame Não Localizado</h2>
        <p className="text-xs text-slate-400 mt-2">Escolha uma especialização na página inicial para iniciar o processo de outorga de diplomas.</p>
        <button 
          onClick={() => setView('student-dashboard')}
          className="mt-6 rounded-lg bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold"
        >
          Ir para Meus Cursos
        </button>
      </div>
    );
  }

  const formatTime = (secondsOfTime: number) => {
    const mins = Math.floor(secondsOfTime / 60);
    const secs = secondsOfTime % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (questionId: string, optionIdx: number) => {
    if (isSubmitted) return;
    setAnswers({
      ...answers,
      [questionId]: optionIdx
    });
  };

  const handleSubmit = () => {
    if (isSubmitted) return;
    
    // Check if everything is answered
    const unansweredCount = exam.questions.length - Object.keys(answers).length;
    if (unansweredCount > 0 && timeLeft > 5) {
      const confirmSubmit = window.confirm(`Você deixou ${unansweredCount} questão(ões) sem resposta. Deseja mesmo submeter o exame de certificação?`);
      if (!confirmSubmit) return;
    }

    const examResults = submitExam(exam.id, answers);
    setResults(examResults);
    setIsSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers({});
    setIsSubmitted(false);
    setResults(null);
    setCurrentPage(0);
    setTimeLeft(exam.durationMinutes * 60);
  };

  const activeQuestion = exam.questions[currentPage];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-screen">
      
      {/* Return button */}
      <div className="mb-6 flex items-center justify-between">
        <button 
          onClick={() => setView('student-dashboard')}
          className="flex items-center space-x-1 text-xs text-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar ao Meu Painel</span>
        </button>

        {/* Dynamic OAB/Concurso style indicator badge */}
        <span className="text-[9px] font-mono uppercase bg-red-500/15 text-red-400 px-3 py-1 rounded-full border border-red-500/20 font-bold tracking-widest animate-pulse">
          AMBIENTE SEGURO DE EXAME ONLINE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Left area: active questions */}
        <div className="lg:col-span-8 space-y-6">
          
          {!isSubmitted ? (
            /* ACTIVE EXAM RUNNING */
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 shadow-2xl space-y-6">
              
              <div className="flex items-start justify-between border-b border-slate-950 pb-5">
                <div>
                  <span className="text-[9px] font-mono uppercase text-amber-500 font-bold block">Avaliação Especializada</span>
                  <h1 className="text-base sm:text-lg font-bold text-white mt-0.5 font-sans leading-tight">{exam.title}</h1>
                  <span className="text-[10px] text-slate-500 font-medium block mt-1">Exigido: Mínimo {exam.minScore}% de aproveitamento</span>
                </div>
              </div>

              {/* Question Statement Panel */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                  <span>SESSÃO PAGINADA {currentPage + 1} DE {exam.questions.length}</span>
                </div>

                <p className="text-sm font-semibold text-slate-200 leading-relaxed font-sans select-none">
                  {currentPage + 1}. {activeQuestion.text}
                </p>

                {/* Question Options */}
                <div className="space-y-3">
                  {activeQuestion.options.map((option, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = answers[activeQuestion.id] === idx;
                    
                    return (
                      <div 
                        key={idx}
                        onClick={() => handleSelectAnswer(activeQuestion.id, idx)}
                        className={`flex items-start space-x-3 p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all select-none cursor-pointer ${
                          isSelected 
                            ? 'border-amber-400 bg-amber-500/5 text-amber-300' 
                            : 'border-slate-900 bg-slate-950/45 hover:border-slate-800 text-slate-300'
                        }`}
                      >
                        <span className={`h-6 w-6 font-mono text-xs font-bold flex items-center justify-center rounded-md border shrink-0 ${
                          isSelected ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}>{letter}</span>
                        <span className="leading-snug classN text-left">{option}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Paginated Controller Controls */}
              <div className="pt-5 border-t border-slate-950/90 flex items-center justify-between">
                <button 
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 flex items-center space-x-1 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>

                {currentPage < exam.questions.length - 1 ? (
                  <button 
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Avançar</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    className="rounded-lg bg-emerald-500 hover:bg-emerald-600 px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Finalizar Concurso
                  </button>
                )}
              </div>

            </div>
          ) : (
            /* SUBMITTED / RESULTS VIEW */
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 shadow-2xl text-center space-y-6">
              
              {results?.passed ? (
                /* APPROVED CASE */
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-full flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/10">
                    <Award className="h-9 w-9" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-semibold block">HOMOLOGADO</span>
                    <h2 className="text-2xl font-bold text-white mt-1">Concurso Aprovado!</h2>
                    <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">Parabéns. Sua outorga de conclusão profissional foi aprovada com um total de <strong className="text-amber-400">{results.score}%</strong> das respostas devidamente chanceladas.</p>
                  </div>
                </div>
              ) : (
                /* REPROVED CASE */
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 bg-[rgba(244,63,94,0.1)] rounded-full flex items-center justify-center text-rose-500">
                    <ShieldAlert className="h-9 w-9" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-rose-400 font-semibold block">NÃO-APROVADO</span>
                    <h2 className="text-2xl font-bold text-white mt-1">Avaliação Insuficiente</h2>
                    <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">Você obteve um score de <strong className="text-rose-400">{results?.score}%</strong>. Para certificação, as portarias exigem um mínimo de aproveitamento no patamar de <strong className="text-white">{exam.minScore}%</strong>.</p>
                  </div>
                </div>
              )}

              {/* Score summary panel */}
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto p-4 rounded-xl bg-slate-900/35 border border-slate-900">
                <div className="text-center">
                  <span className="text-[10px] text-slate-500 uppercase font-mono">Respostas Certas</span>
                  <span className="text-lg font-bold text-white block mt-0.5">{results?.correctAnswers} / {results?.totalQuestions}</span>
                </div>
                <div className="text-center border-l border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-mono font-medium">Aproveitamento</span>
                  <span className={`text-lg font-bold block mt-0.5 ${results?.passed ? 'text-emerald-400' : 'text-rose-400'}`}>{results?.score}%</span>
                </div>
              </div>

              {/* Feed de fundamentações rápidas */}
              <div className="pt-4 border-t border-slate-900 text-left space-y-4">
                <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase flex items-center gap-1">
                  <FileText className="h-4 w-4" /> Gabarito Técnico Comentado
                </h3>

                <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                  {exam.questions.map((q, idx) => {
                    const isCorrect = answers[q.id] === q.correctAnswerIndex;
                    return (
                      <div key={q.id} className="p-3.5 rounded-lg bg-slate-900/30 border border-slate-900 text-xs">
                        <div className="flex items-center gap-1.5 font-bold mb-1">
                          {isCorrect ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <X className="h-3.5 w-3.5 text-rose-400" />}
                          <span className={`${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>Questão {idx + 1} ({isCorrect ? 'Acertou' : 'Errou'})</span>
                        </div>
                        <p className="text-slate-300 font-sans mt-0.5 leading-snug">{q.text}</p>
                        <span className="text-[10px] text-slate-500 mt-2 block italic leading-relaxed font-sans font-medium">{q.legalBasis}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-slate-900/50 flex flex-col sm:flex-row gap-3.5 items-center justify-center">
                {results?.passed ? (
                  <>
                    <button 
                      onClick={() => setView('student-dashboard')} // student dashboard has cert modals or list
                      className="w-full sm:w-auto rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-2.5 text-xs transition-colors cursor-pointer"
                    >
                      Acessar Meus Certificados
                    </button>
                    <button 
                      onClick={() => setView('course-explorer')}
                      className="w-full sm:w-auto rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold px-6 py-2.5 text-xs transition-colors cursor-pointer"
                    >
                      Ver Outros Cursos
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={handleRetake}
                      className="w-full sm:w-auto rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-2.5 text-xs transition-colors cursor-pointer"
                    >
                      Refazer Prova de Certificação
                    </button>
                    <button 
                      onClick={() => setView('student-dashboard')}
                      className="w-full sm:w-auto rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold px-6 py-2.5 text-xs transition-colors cursor-pointer"
                    >
                      Voltar ao Painel
                    </button>
                  </>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Right sidebar: Exam Info index */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active Countdown clock box */}
          {!isSubmitted && (
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-5 text-center">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Tempo Restante de Concurso</span>
              
              <div className="my-3 flex items-center justify-center gap-2">
                <Timer className="h-6 w-6 text-amber-500 animate-pulse" />
                <span className="text-3xl font-extrabold font-mono text-white tracking-widest">{formatTime(timeLeft)}</span>
              </div>
              
              <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${timeLeft < 120 ? 'bg-red-500 animate-ping' : 'bg-amber-400'}`}
                  style={{ width: `${(timeLeft / (exam.durationMinutes * 60)) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Question Navigator map */}
          {!isSubmitted && (
            <div className="rounded-2xl border border-slate-900 bg-slate-950 p-5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-3.5">Mapeamento de Respostas</span>
              
              <div className="grid grid-cols-5 gap-2">
                {exam.questions.map((q, i) => {
                  const hasAnswerValue = answers[q.id] !== undefined;
                  const isCurrent = currentPage === i;

                  let dotStyle = 'bg-slate-900 text-slate-500 border-slate-800/80';
                  if (hasAnswerValue) {
                    dotStyle = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
                  }
                  if (isCurrent) {
                    dotStyle = 'bg-amber-400 text-slate-950 border-amber-400 font-bold';
                  }

                  return (
                    <button 
                      key={q.id}
                      onClick={() => setCurrentPage(i)}
                      className={`h-9 w-9 rounded-lg border text-xs flex items-center justify-center cursor-pointer transition-colors ${dotStyle}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] leading-relaxed text-slate-500 font-sans mt-4">
                Selecione as portarias e responda com atenção. Respostas marcadas ficam registradas provisoriamente.
              </p>
            </div>
          )}

          {/* Guidelines info */}
          <div className="rounded-2xl border border-slate-900 bg-slate-950 p-5 space-y-3">
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
              <Gavel className="h-4 w-4 text-amber-400" /> Diretrizes de Outorga
            </span>
            <ul className="space-y-2 text-[10px] text-slate-400 font-sans list-disc list-inside">
              <li>Mínimo de aproveitamento exigido para a emissão do certificado.</li>
              <li>A revalidação pode ser prestada a qualquer instante sem taxas.</li>
              <li>As chaves criptográficas geradas são cadastradas no banco público simulado.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
