import { useState } from 'react';
import { useEad } from '../context/EadContext';
import { Award, Eye, Download, ShieldCheck, Scale, X, ExternalLink, Calendar, Printer } from 'lucide-react';

export default function Certificados() {
  const { currentUser, certificates, showToast } = useEad();
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  if (!currentUser) {
    return <div className="p-12 text-center text-slate-500 text-xs">Acesse sua conta para ver seus diplomas e conquistas.</div>;
  }

  // Filter student certs
  const myCertificates = certificates.filter(cert => currentUser.certificates.includes(cert.id));

  // Find detailed cert for active modal view
  const activeCert = certificates.find(c => c.id === selectedCertId);

  const triggerDownload = (certTitle: string) => {
    showToast(`Iniciando renderização de vetores e exportação do PDF: ${certTitle}`, 'success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-[85vh]">
      
      {/* Upper header */}
      <div className="border-b border-slate-900 pb-5 mb-8">
        <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 font-bold block">Chancelas Institucionais</span>
        <h1 className="text-2xl font-bold font-sans text-white mt-1">Meus Certificados e Outorgas</h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">Diplomas e credenciais emitidos após aprovação regulamentar nas avaliações teóricas do LexAcademy.</p>
      </div>

      {myCertificates.length === 0 ? (
        <div className="rounded-xl border border-slate-900 bg-slate-900/10 p-12 text-center max-w-xl mx-auto">
          <Award className="h-10 w-10 text-slate-600 mx-auto mb-3" />
          <h2 className="text-sm font-semibold text-slate-300">Nenhum Diploma Outorgado</h2>
          <p className="text-xs text-slate-500 mt-1">Selecione suas especializações matriculadas, complete as videoaulas e preste o exame final para atingir o score regulamentar de certificação.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCertificates.map((cert) => (
            <div 
              key={cert.id}
              className="group rounded-xl border border-slate-900 bg-slate-950 p-5 transition-all hover:border-amber-500/35 flex flex-col justify-between"
            >
              <div>
                <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase font-bold flex items-center gap-1">
                  <Award className="h-3 w-3" /> Credencial Registrada
                </span>
                <h3 className="text-sm font-bold text-white mt-2 leading-snug group-hover:text-amber-400 transition-colors">
                  {cert.courseTitle}
                </h3>
                
                <div className="mt-4 space-y-1 text-[11px] text-slate-400">
                  <p>Outorgado à: <strong className="text-slate-300">{cert.studentName}</strong></p>
                  <p className="flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    <span>Emissão: {cert.issueDate}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-slate-900 flex items-center justify-between">
                <span className="font-mono text-[9px] text-slate-500">{cert.credentialCode}</span>
                
                <div className="flex items-center space-x-1.5">
                  <button 
                    onClick={() => setSelectedCertId(cert.id)}
                    className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Visualizar Credencial"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => triggerDownload(cert.courseTitle)}
                    className="p-1.5 rounded bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold transition-all cursor-pointer"
                    title="Baixar PDF do Diploma"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LUXURIOUS CERTIFICATE MODAL VIEW OVERLAY */}
      {selectedCertId && activeCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-y-auto max-h-[92vh]">
            
            {/* Modal close icon */}
            <button 
              onClick={() => setSelectedCertId(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950/60 rounded-xl"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Luxurious Diploma Printable Content */}
            <div className="border border-amber-500/30 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.65),transparent)] rounded-lg p-5 sm:p-10 text-center space-y-8 relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Scale className="h-72 w-72 text-amber-400" />
              </div>

              {/* Header Logos */}
              <div className="flex items-center justify-center space-x-2">
                <Scale className="h-7 w-7 text-amber-500" />
                <span className="text-xs font-mono font-bold tracking-widest text-slate-400">LEXACADEMY JURIDICUS</span>
              </div>

              <div className="space-y-2 select-none">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-widest text-white uppercase font-serif">Outorga de Habilitação Profissional</h2>
                <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
                <span className="text-[10px] text-amber-500 tracking-wider font-mono block">CREDENCIAIS ACADÊMICAS SOB CHAVE PÚBLICA SHA-256</span>
              </div>

              {/* Declaration Statement */}
              <div className="font-sans text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto space-y-4">
                <p>
                  Certificamos para todos os fins técnicos, intelectuais e de instrução de mercado que o(a) operador(a) do Direito
                </p>
                <p className="text-lg sm:text-xl font-bold text-amber-450 uppercase tracking-wide py-1 border-b border-dashed border-slate-800 dark:border-slate-700 font-serif my-2.5">
                  {activeCert.studentName}
                </p>
                <p>
                  concluiu com aproveitamento e aproveitamento pleno nas avaliações regulamentares o programa curricular de especialização em <strong className="text-white font-semibold">{activeCert.courseTitle}</strong>, contemplando disciplinas de marcos regulatórios técnicos e mentoria de prática jurídica forense livre.
                </p>
              </div>

              {/* Class Hours Count details */}
              <div className="py-2 inline-flex items-center space-x-1.5 rounded-full bg-slate-950/60 border border-slate-800 px-4 text-xs">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Carga total homologada no histórico: <strong>{activeCert.hours}</strong></span>
              </div>

              {/* Bottom signatures block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-900/70 max-w-xl mx-auto max-w-lg">
                <div className="text-center">
                  <div className="h-8 flex items-center justify-center">
                    <span className="font-serif italic text-amber-500/80 text-xs select-none">Dra. Helena Mendes</span>
                  </div>
                  <div className="h-px bg-slate-800 w-28 mx-auto my-1" />
                  <span className="text-[9px] text-slate-500 block">Dra. Helena Mendes - Coordenadora Geral</span>
                </div>
                
                <div className="text-center">
                  <div className="h-8 flex items-center justify-center">
                    <span className="font-serif italic text-emerald-500/85 text-xs select-none">Registrado Sob Blockchain</span>
                  </div>
                  <div className="h-px bg-slate-800 w-28 mx-auto my-1" />
                  <span className="text-[9px] text-slate-500 block">LexAcademy Cryptographic Register</span>
                </div>
              </div>

              {/* QR and Verification details */}
              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-white p-0.5 rounded flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=100&h=100" alt="Mock QR Code Validation" className="h-full w-full object-cover" />
                  </div>
                  <div className="text-left font-mono">
                    <p className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Autenticação de Registro</p>
                    <p className="mt-0.5 text-slate-500 max-w-md truncate">{activeCert.credentialCode}</p>
                  </div>
                </div>

                <div className="text-slate-500 font-mono text-right text-[10px]">
                  <span>Data Emissão: {activeCert.issueDate}</span>
                </div>
              </div>

            </div>

            {/* Local Printing trigger controls */}
            <div className="mt-6 flex justify-end space-x-3 border-t border-slate-900 pt-4">
              <button 
                onClick={() => setSelectedCertId(null)}
                className="rounded-lg border border-slate-800 px-4 py-2 text-xs text-slate-400 hover:text-white hover:bg-slate-950 cursor-pointer"
              >
                Fechar Painel
              </button>
              <button 
                onClick={() => window.print()}
                className="rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 px-4 py-2 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <Printer className="h-4 w-4 text-amber-500" />
                <span>Imprimir Diploma</span>
              </button>
              <button 
                onClick={() => triggerDownload(activeCert.courseTitle)}
                className="rounded-lg bg-amber-400 hover:bg-gold-500 px-5 py-2 text-xs font-bold text-slate-950 flex items-center space-x-1 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Exportar PDF Final</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
