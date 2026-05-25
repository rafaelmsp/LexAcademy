import { useState } from 'react';
import { useEad } from '../context/EadContext';
import { Gavel, CheckCircle2, XCircle, ArrowRight, HelpCircle, GraduationCap, Award, RefreshCw, Bookmark } from 'lucide-react';

interface LocalQuestion {
  id: string;
  topic: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

const MOCK_PRACTICE_QUESTIONS: LocalQuestion[] = [
  {
    id: 'pq1',
    topic: 'LGPD - Bases Legais',
    text: 'Em qual das seguintes hipóteses o consentimento do titular de dados é ABSOLUTAMENTE DISPENSÁVEL segundo o artigo 7º da Lei 13.709/18?',
    options: [
      'Para o envio de e-mails promocionais de produtos cosméticos em massa',
      'Cumprimento de obrigação legal ou regulatória pelo controlador',
      'Para a realização de qualquer estudo por órgãos de pesquisa privados com fins comerciais',
      'Sempre que houver compartilhamento de dados com redes sociais de entretenimento'
    ],
    correctAnswerIndex: 1,
    explanation: 'Art. 7º, II, LGPD: O tratamento de dados pessoais poderá ser realizado para o cumprimento de obrigação legal ou regulatória pelo controlador, dispensando o consentimento específico.'
  },
  {
    id: 'pq2',
    topic: 'Cibersegurança e Prova Digital',
    text: 'A ata notarial lavrada por tabelião de notas para constatar conteúdo de conversa em aplicativo de mensagens possui presunção de veracidade, mas carece de integridade técnica. Qual medida complementar garante a inalterabilidade do código-fonte da prova?',
    options: [
      'Registro do hash criptográfico dos arquivos em rede Blockchain ou preservação dos metadados originais',
      'Tirar fotografias da tela do celular com outra câmera de celular',
      'Solicitar que duas testemunhas civis assinem uma declaração à mão',
      'A ata notarial já resolve integralmente e impede qualquer contestação pericial de edição'
    ],
    correctAnswerIndex: 0,
    explanation: 'A extração de metadados e registro do hash criptográfico SHA-256 (ou uso de blockchain) garantem a não-repúdio e a integridade matemática da prova eletrônica.'
  },
  {
    id: 'pq3',
    topic: 'Crimes Cibernéticos',
    text: 'A Lei Carolina Dieckmann (Lei 12.737/12) criminalizou a invasão de dispositivo computacional. O que caracteriza o aumento de pena em 1/3 a 2/3 se da invasão resultar na obtenção de:',
    options: [
      'Apenas o histórico de navegação de redes sociais sem relevância',
      'Conteúdo de comunicações eletrônicas privadas, segredos industriais ou comerciais',
      'Acesso ao endereço de protocolo IP público do dispositivo invadido',
      'Instalação de programas de antivírus que facilitem a limpeza'
    ],
    correctAnswerIndex: 1,
    explanation: 'Se da invasão resultar a obtenção de conteúdo de comunicações privadas, segredos industriais ou comerciais, a pena é qualificada (Art. 154-A, §3º do Código Penal).'
  }
];

export default function Exercicios() {
  const { setView, showToast } = useEad();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [points, setPoints] = useState(0);

  const currentQuestion = MOCK_PRACTICE_QUESTIONS[currentIndex];
  const progressPercent = Math.round(((currentIndex) / MOCK_PRACTICE_QUESTIONS.length) * 100);

  const handleOptionSelect = (optionIdx: number) => {
    if (answered) return;
    setSelectedOption(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || answered) return;
    
    setAnswered(true);
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    
    if (isCorrect) {
      setPoints(prev => prev + 10);
      showToast('Resposta correta! Ótima fundamentação legal.', 'legal');
    } else {
      showToast('Resposta incorreta. Analise o fundamento jurídico da norma.', 'error');
    }
  };

  const handleNext = () => {
    if (currentIndex < MOCK_PRACTICE_QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      // Completed last question
      showToast(`Prática finalizada! Total acumulado: ${points} pontos de reputação jurídica.`, 'success');
      setView('student-dashboard');
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswered(false);
    setPoints(0);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-[85vh] flex flex-col justify-center">
      
      {/* Top Progress bar and stats */}
      <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 shadow-2xl space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-5">
          <div className="flex items-center space-x-2.5">
            <div className="h-9 w-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 block">Caderno Prático de Auto-Estudo</span>
              <h1 className="text-base font-bold text-white mt-0.5">Questões do Direito Digital & ANPD</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Reputação Ganha</span>
              <span className="text-sm font-extrabold text-amber-400 font-sans">{points} pts</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Progresso</span>
              <span className="text-sm font-extrabold text-white font-mono">{currentIndex + 1} / {MOCK_PRACTICE_QUESTIONS.length}</span>
            </div>
          </div>
        </div>

        {/* Real Progress indicator bar */}
        <div>
          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / MOCK_PRACTICE_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Active Question Panel */}
        <div className="space-y-5">
          <div className="flex items-center space-x-2">
            <Bookmark className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-bold font-mono text-amber-500 uppercase tracking-wider">{currentQuestion.topic}</span>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed font-sans">
            {currentQuestion.text}
          </p>

          {/* Options layout list */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx); // A, B, C, D
              
              let optionStyle = 'border-slate-900 bg-slate-950/45 hover:border-slate-800 text-slate-300';
              if (selectedOption === idx) {
                optionStyle = 'border-amber-400/50 bg-amber-500/5 text-amber-300';
              }

              if (answered) {
                if (idx === currentQuestion.correctAnswerIndex) {
                  optionStyle = 'border-emerald-500/50 bg-emerald-500/5 text-emerald-400';
                } else if (selectedOption === idx) {
                  optionStyle = 'border-rose-500/50 bg-rose-500/5 text-rose-400';
                } else {
                  optionStyle = 'border-slate-950 bg-slate-950/20 text-slate-600 pointer-events-none';
                }
              }

              return (
                <div 
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  className={`flex items-start space-x-3 p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all select-none cursor-pointer ${optionStyle}`}
                >
                  <span className="h-6 w-6 font-mono text-xs font-bold bg-slate-900 flex items-center justify-center rounded-md border border-slate-800 shrink-0 text-current">{letter}</span>
                  <span className="leading-snug classN text-left">{option}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Elegant rationalization/rational block */}
        {answered && (
          <div className="p-4 rounded-xl border border-slate-900/40 bg-slate-900/20 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 tracking-wide font-sans">
              <Gavel className="h-4 w-4" />
              <span>Fundamentação Jurídica da Norma</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Control actions */}
        <div className="pt-4 border-t border-slate-900/60 flex items-center justify-between">
          <button 
            onClick={() => setView('student-dashboard')}
            className="text-xs text-slate-500 hover:text-white transition-colors cursor-pointer"
          >
            Sair e continuar depois
          </button>

          <div className="flex items-center space-x-2">
            {!answered && (
              <button 
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:hover:bg-orange-500 text-white px-5 py-2.5 text-xs font-bold transition-all cursor-pointer"
              >
                Submeter Resposta
              </button>
            )}

            {answered && (
              <button 
                onClick={handleNext}
                className="rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 px-5 py-2.5 text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <span>{currentIndex < MOCK_PRACTICE_QUESTIONS.length - 1 ? 'Próxima Questão' : 'Concluir Prática'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
