import React, { useState } from 'react';
import { useEad } from '../../context/EadContext';
import { Tutor, TutorPermissions, Course } from '../../types';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  BookOpen, 
  FileText, 
  Mail, 
  Phone, 
  Layers, 
  ShieldAlert, 
  Key, 
  Edit, 
  Eye, 
  Trash2, 
  Plus, 
  Search, 
  Check, 
  X,
  Lock,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  FileSpreadsheet
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function TutorManagement() {
  const { tutors, courses, addTutor, updateTutor, deleteTutor, showToast } = useEad();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending' | 'inactive'>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');

  // Modal / Editing states 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMaterialsModalOpen, setIsMaterialsModalOpen] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCpf, setFormCpf] = useState('');
  const [formBio, setFormBio] = useState('');
  const [formSpecialty, setFormSpecialty] = useState('');
  const [formAvatar, setFormAvatar] = useState('');
  const [formStatus, setFormStatus] = useState<'active' | 'pending' | 'inactive'>('active');
  const [formCourses, setFormCourses] = useState<string[]>([]);
  
  // Pedagogical permissions state
  const [formPermissions, setFormPermissions] = useState<TutorPermissions>({
    createLesson: true,
    editOwnLesson: true,
    uploadPdf: true,
    uploadSlides: true,
    createExercise: true,
    createExam: true,
    replyComments: true,
    viewStudentDoubts: true,
    viewStudentProgress: true
  });

  // Calculate statistics from state
  const totalTutorsCount = tutors.length;
  const activeTutorsCount = tutors.filter(t => t.status === 'active').length;
  const pendingTutorsCount = tutors.filter(t => t.status === 'pending').length;
  const coursesWithTutorsCount = Array.from(new Set(tutors.flatMap(t => t.courses))).length;
  const totalMaterialsUploaded = tutors.reduce((acc, curr) => acc + curr.materialsCount, 0);

  // Specialties list for filter
  const specialties = Array.from(new Set(tutors.map(t => t.specialty)));

  // Filtered tutors list
  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tutor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tutor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || tutor.status === statusFilter;
    const matchesSpecialty = specialtyFilter === 'all' || tutor.specialty === specialtyFilter;

    return matchesSearch && matchesStatus && matchesSpecialty;
  });

  // HANDLERS
  const handleOpenAddModal = () => {
    setSelectedTutor(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormCpf('');
    setFormBio('');
    setFormSpecialty('Direito Digital');
    setFormAvatar('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150');
    setFormStatus('active');
    setFormCourses([]);
    setFormPermissions({
      createLesson: true,
      editOwnLesson: true,
      uploadPdf: true,
      uploadSlides: true,
      createExercise: true,
      createExam: true,
      replyComments: true,
      viewStudentDoubts: true,
      viewStudentProgress: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (tutor: Tutor) => {
    setSelectedTutor(tutor);
    setFormName(tutor.name);
    setFormEmail(tutor.email);
    setFormPhone(tutor.phone);
    setFormCpf(tutor.cpf);
    setFormBio(tutor.bio);
    setFormSpecialty(tutor.specialty);
    setFormAvatar(tutor.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150');
    setFormStatus(tutor.status);
    setFormCourses(tutor.courses || []);
    setFormPermissions(tutor.permissions || {
      createLesson: true,
      editOwnLesson: true,
      uploadPdf: true,
      uploadSlides: true,
      createExercise: true,
      createExam: true,
      replyComments: true,
      viewStudentDoubts: true,
      viewStudentProgress: true
    });
    setIsModalOpen(true);
  };

  const handleOpenMaterialsModal = (tutor: Tutor) => {
    setSelectedTutor(tutor);
    setIsMaterialsModalOpen(true);
  };

  const handleToggleCourse = (courseId: string) => {
    if (formCourses.includes(courseId)) {
      setFormCourses(formCourses.filter(id => id !== courseId));
    } else {
      setFormCourses([...formCourses, courseId]);
    }
  };

  const handleTogglePermission = (key: keyof TutorPermissions) => {
    setFormPermissions({
      ...formPermissions,
      [key]: !formPermissions[key]
    });
  };

  const handleSaveTutor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formSpecialty) {
      showToast('Por favor, preencha os campos obrigatórios.', 'error');
      return;
    }

    if (selectedTutor) {
      // Update
      const updated: Tutor = {
        ...selectedTutor,
        name: formName,
        email: formEmail,
        phone: formPhone,
        cpf: formCpf,
        bio: formBio,
        specialty: formSpecialty,
        avatar: formAvatar,
        status: formStatus,
        courses: formCourses,
        permissions: formPermissions
      };
      updateTutor(updated);
      Swal.fire({
        icon: 'success',
        title: 'Tutor Atualizado!',
        text: `As permissões pedagógicas e cadastro de ${formName} foram homologados com sucesso.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#00D1FF'
      });
    } else {
      // Create
      const newId = `tut-${Math.floor(Math.random() * 899) + 100}`;
      const created: Tutor = {
        id: newId,
        name: formName,
        email: formEmail,
        phone: formPhone,
        cpf: formCpf,
        bio: formBio,
        specialty: formSpecialty,
        avatar: formAvatar,
        status: formStatus,
        lastAccess: 'Sem acessos',
        courses: formCourses,
        permissions: formPermissions,
        materialsCount: 0,
        lessonsCount: 0
      };
      addTutor(created);
      Swal.fire({
        icon: 'success',
        title: 'Tutor Cadastrado!',
        text: `O novo professor "${formName}" foi registrado e as restrições de faturamento estão ativas.`,
        background: '#0B0F19',
        color: '#F8FAFC',
        confirmButtonColor: '#E2B859'
      });
    }

    setIsModalOpen(false);
  };

  const handleToggleStatus = (tutor: Tutor) => {
    const nextStatus = tutor.status === 'active' ? 'inactive' : 'active';
    const updated = {
      ...tutor,
      status: nextStatus as 'active' | 'inactive'
    };
    updateTutor(updated);
    
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'info',
      title: `Status de ${tutor.name} alterado para: ${nextStatus.toUpperCase()}`,
      showConfirmButton: false,
      timer: 2000,
      background: '#0F172A',
      color: '#F8FAFC'
    });
  };

  const handleResetPassword = (tutorName: string) => {
    Swal.fire({
      title: 'Redefinir Senha do Professor?',
      text: `Uma nova credencial de segurança provisória com criptografia SHA-256 será enviada para o e-mail de ${tutorName}. Deseja prosseguir?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sim, redefinir chave',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#E2B859',
      cancelButtonColor: '#1E293B',
      background: '#0B0F19',
      color: '#F8FAFC'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Senha Redefinida!',
          text: 'O link de acesso provisório institucional foi despachado.',
          icon: 'success',
          background: '#0B0F19',
          color: '#F8FAFC',
          confirmButtonColor: '#00D1FF'
        });
      }
    });
  };

  const handleDeleteTutor = (tutorId: string, tutorName: string) => {
    Swal.fire({
      title: 'Expulsar Tutor do Corpo Didático?',
      text: `Tem certeza de que deseja depor o professor(a) "${tutorName}"? Esta ação revogará imediatamente qualquer chave criptográfica ou postulação de envio de PDF sob a chancela da LexAcademy.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#1E293B',
      confirmButtonText: 'Sim, cassar acesso',
      cancelButtonText: 'Manter credencial',
      background: '#0B0F19',
      color: '#E2E8F0',
      iconColor: '#EF4444'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteTutor(tutorId);
        Swal.fire({
          title: 'Acesso Revogado!',
          text: 'O profissional foi desvinculado dos módulos digitais com êxito.',
          icon: 'success',
          background: '#0B0F19',
          color: '#E2E8F0',
          confirmButtonColor: '#EF4444'
        });
      }
    });
  };

  // Mock materials categories details
  const mockMaterialsList = [
    { title: 'Slides - Aspectos Criminais do Marco Civil da Internet.pdf', size: '4.2 MB', downloads: 142, date: '12 Horas atrás' },
    { title: 'Doutrina Comparada - Vazamento de Dados e Dano Moral ANPD.pdf', size: '8.1 MB', downloads: 98, date: '3 dias atrás' },
    { title: 'Roteiro Prático - Resposta a Incidentes de Segurança de Informação.pdf', size: '2.5 MB', downloads: 215, date: '1 semana atrás' },
    { title: 'Simulado Preparatório - Certificação DPO Exin Core.pdf', size: '1.4 MB', downloads: 350, date: '2 semanas atrás' }
  ];

  return (
    <div className="space-y-6">
      
      {/* SECURITY NOTICE WARNING BAR */}
      <div className="bg-cyan-950/10 border border-cyan-500/10 rounded-xl p-4 flex items-start space-x-3.5 backdrop-blur-md">
        <ShieldCheck className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <span className="font-bold text-cyan-400 block uppercase font-mono tracking-widest text-[9px] mb-1">Princípio do Privilégio Mínimo (Compliance LGPD)</span>
          <p className="text-slate-400 leading-relaxed">
            Profissionais vinculados com a atribuição de <strong className="text-white">Tutor Pedagógico</strong> possuem restrição lógica permanente sobre o módulo de faturamento, Mercado Pago, planos enterprise e de exclusão global de cursos. Eles operam estritamente na curadoria das salas de aula, PDF complementares e dúvidas normativas de seus respectivos cursos atribuídos.
          </p>
        </div>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* STAT 1: Total Instructors */}
        <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl p-4 flex items-center justify-between hover:border-slate-800 duration-150 relative overflow-hidden">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Total de Tutores</span>
            <span className="text-2xl font-bold font-serif text-white block mt-1">{totalTutorsCount}</span>
            <span className="text-[10px] font-mono text-cyan-500 block mt-1">Chancelados</span>
          </div>
          <div className="p-3 bg-cyan-950/20 text-cyan-400 rounded-xl border border-cyan-500/10">
            <Users className="h-5 w-5" />
          </div>
        </div>

        {/* STAT 2: Active Instructors */}
        <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl p-4 flex items-center justify-between hover:border-slate-800 duration-150 relative overflow-hidden">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Tutores Ativos</span>
            <span className="text-2xl font-bold font-serif text-emerald-400 block mt-1">{activeTutorsCount}</span>
            <span className="text-[10px] font-mono text-slate-400 block mt-1">Acesso irrestrito a aulas</span>
          </div>
          <div className="p-3 bg-emerald-950/20 text-emerald-400 rounded-xl border border-emerald-500/10">
            <UserCheck className="h-5 w-5" />
          </div>
        </div>

        {/* STAT 3: Pending Approval */}
        <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl p-4 flex items-center justify-between hover:border-slate-800 duration-150 relative overflow-hidden">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Autorização Pendente</span>
            <span className="text-2xl font-bold font-serif text-amber-500 block mt-1">{pendingTutorsCount}</span>
            <span className="text-[10px] font-mono text-slate-400 block mt-1">Aguardando auditoria</span>
          </div>
          <div className="p-3 bg-amber-950/20 text-amber-500 rounded-xl border border-amber-500/10">
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        {/* STAT 4: Courses with Tutor assigned */}
        <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl p-4 flex items-center justify-between hover:border-slate-800 duration-150 relative overflow-hidden">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Cursos com Instrutor</span>
            <span className="text-2xl font-bold font-serif text-white block mt-1">{coursesWithTutorsCount}</span>
            <span className="text-[10px] font-mono text-slate-400 block mt-1">Trilhas ativas</span>
          </div>
          <div className="p-3 bg-blue-950/20 text-blue-400 rounded-xl border border-blue-500/10">
            <BookOpen className="h-5 w-5" />
          </div>
        </div>

        {/* STAT 5: Total documents uploaded */}
        <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl p-4 flex items-center justify-between hover:border-slate-800 duration-150 relative overflow-hidden">
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">Apostilas & Materiais</span>
            <span className="text-2xl font-bold font-serif text-cyan-400 block mt-1">{totalMaterialsUploaded}</span>
            <span className="text-[10px] font-mono text-slate-400 block mt-1">Uploads em PDF</span>
          </div>
          <div className="p-3 bg-cyan-950/20 text-cyan-400 rounded-xl border border-cyan-500/50">
            <FileText className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* FILTER PANEL AND BAR ACTIONS */}
      <div className="bg-[#0B0F17]/60 border border-slate-900 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Pesquisar tutor, e-mail institucional ou especialidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-cyan-500/40 outline-none transition-colors"
          />
        </div>

        {/* Quick filters selectors */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-[#07090E] border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-300 outline-none focus:border-cyan-500/45"
          >
            <option value="all">Filtro: Todos os Status</option>
            <option value="active">Permissão Ativa</option>
            <option value="pending">Auditoria Pendente</option>
            <option value="inactive">Contrato Suspenso</option>
          </select>

          {/* Specialty */}
          <select
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}
            className="bg-[#07090E] border border-slate-850 rounded-lg px-3 py-2 text-xs text-slate-300 outline-none focus:border-cyan-500/45"
          >
            <option value="all">Todas as Especialidades</option>
            {specialties.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>

          {/* Primary Button */}
          <button
            onClick={handleOpenAddModal}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] px-4.5 py-2 text-xs font-mono uppercase tracking-wider font-black text-white flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            <span>Outorgar Tutor</span>
          </button>
        </div>
      </div>

      {/* TABLE DATA LIST */}
      <div className="bg-[#0B0F17]/90 border border-slate-900 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 border-collapse">
            <thead className="bg-[#07090E] text-[10px] uppercase font-mono tracking-widest text-slate-400 border-b border-slate-900 select-none">
              <tr>
                <th className="py-4 px-6 font-semibold">Tutor / Titulação</th>
                <th className="py-4 px-4 font-semibold">Contato Técnico</th>
                <th className="py-4 px-4 font-semibold text-center">Ementas Vinculadas</th>
                <th className="py-4 px-4 font-semibold text-center">Aulas Criadas</th>
                <th className="py-4 px-4 font-semibold">Último Acesso</th>
                <th className="py-4 px-4 font-semibold">Portaria/Status</th>
                <th className="py-4 px-6 font-semibold text-right">Ações Regulatórias</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40">
              {filteredTutors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 px-6 text-center text-slate-500 font-mono text-xs">
                    Nenhum tutor localizado nos parâmetros de auditoria digital.
                  </td>
                </tr>
              ) : (
                filteredTutors.map((tutor) => {
                  return (
                    <tr key={tutor.id} className="hover:bg-slate-900/20 transition-all">
                      
                      {/* Personal Block */}
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3.5">
                          <img 
                            src={tutor.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150'} 
                            alt={tutor.name}
                            className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-800"
                          />
                          <div>
                            <span className="font-bold text-white text-[13px] block">{tutor.name}</span>
                            <span className="text-[10px] font-mono text-slate-400 block mt-0.5">{tutor.specialty}</span>
                          </div>
                        </div>
                      </td>

                      {/* Contact Info */}
                      <td className="py-4 px-4 font-mono text-[11px] text-slate-300">
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-1.5">
                            <Mail className="h-3 w-3 text-slate-500" />
                            <span>{tutor.email}</span>
                          </div>
                          <div className="flex items-center space-x-1.5 text-slate-450">
                            <Phone className="h-3 w-3 text-slate-500" />
                            <span>{tutor.phone}</span>
                          </div>
                        </div>
                      </td>

                      {/* Course bindings counts */}
                      <td className="py-4 px-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-white font-bold bg-slate-950/80 border border-slate-900 px-2 py-0.5 rounded text-[11px] min-w-[24px]">
                            {tutor.courses?.length || 0}
                          </span>
                          <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono">Disciplinas</span>
                        </div>
                      </td>

                      {/* Upload lessons counts */}
                      <td className="py-4 px-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-cyan-400 font-bold bg-cyan-950/20 border border-cyan-500/10 px-2 py-0.5 rounded text-[11px] min-w-[24px]">
                            {tutor.lessonsCount || 0}
                          </span>
                          <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono">Conteúdos</span>
                        </div>
                      </td>

                      {/* Last access */}
                      <td className="py-4 px-4 text-slate-400 font-mono text-[11px]">
                        {tutor.lastAccess}
                      </td>

                      {/* Outorga status badge */}
                      <td className="py-4 px-4">
                        {tutor.status === 'active' ? (
                          <span className="inline-flex items-center px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                            PORTARIA REITORIA
                          </span>
                        ) : tutor.status === 'pending' ? (
                          <span className="inline-flex items-center px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-mono font-bold uppercase animate-pulse">
                            PENDENTE AUDITORIA
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 rounded bg-[#EF4444]/10 border border-[#EF4444]/20 text-[#EF4444] text-[9px] font-mono font-bold uppercase">
                            SUSPENSO LEGAL
                          </span>
                        )}
                      </td>

                      {/* Action buttons list */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {/* edit */}
                          <button 
                            onClick={() => handleOpenEditModal(tutor)}
                            title="Editar Dados e Outorgas"
                            className="p-1.5 rounded hover:bg-slate-800 text-slate-350 hover:text-white transition-colors cursor-pointer"
                          >
                            <Edit className="h-4 w-4" />
                          </button>

                          {/* materials */}
                          <button 
                            onClick={() => handleOpenMaterialsModal(tutor)}
                            title="Inspecionar Trabalhos e PDFs"
                            className="p-1.5 rounded hover:bg-slate-800 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            <FileSpreadsheet className="h-4 w-4" />
                          </button>

                          {/* enable disable toggler */}
                          <button 
                            onClick={() => handleToggleStatus(tutor)}
                            title={tutor.status === 'active' ? 'Suspender Professor' : 'Ativar Professor'}
                            className={`p-1.5 rounded hover:bg-slate-800 transition-colors cursor-pointer ${tutor.status === 'active' ? 'text-emerald-500' : 'text-slate-500'}`}
                          >
                            <UserCheck className="h-4 w-4" />
                          </button>

                          {/* reset provisioning security credentials */}
                          <button 
                            onClick={() => handleResetPassword(tutor.name)}
                            title="Despachar Chave de Senha"
                            className="p-1.5 rounded hover:bg-slate-800 text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                          >
                            <Key className="h-4 w-4" />
                          </button>

                          {/* strip all titles and remove */}
                          <button 
                            onClick={() => handleDeleteTutor(tutor.id, tutor.name)}
                            title="Expulsar de Definitivo"
                            className="p-1.5 rounded hover:bg-slate-800 hover:bg-red-950/40 text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW/EDIT TUTOR GLASSMORPHISM FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-[#0B0F17] border border-slate-900 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl animate-fade-in my-6">
            
            {/* Header */}
            <header className="p-6 border-b border-slate-900 flex items-center justify-between select-none shrink-0 bg-[#07090E]/60">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 block uppercase tracking-widest">Atribuição de Cargo / Outorga Pedagógica</span>
                <h3 className="text-base sm:text-lg font-bold text-white font-serif mt-0.5">
                  {selectedTutor ? `Edição de Credenciais - ${selectedTutor.name}` : 'Registrar Novo Tutor Docente'}
                </h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 bg-slate-900 border border-slate-800 hover:text-white rounded-lg text-slate-400 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Form */}
            <form onSubmit={handleSaveTutor} className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* SECTION 1: Personal Profile */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-900 pb-2 mb-4">
                  1. Perfil Institucional Integrado
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Colegiado Name */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1 font-bold">Nome Acadêmico / Titulação</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Prof. Dr. Roberto Lemos"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* Mail address */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1 font-bold">E-mail Profissional (OAB/Institucional)</label>
                    <input 
                      type="email" 
                      required
                      placeholder="Ex: roberto.lemos@lexacademy.com.br"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* Phone number */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Telefone / Canal Encriptado</label>
                    <input 
                      type="text" 
                      placeholder="Ex: (11) 98111-2222"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* CPF */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">CPF (Inscrição Receita Federal)</label>
                    <input 
                      type="text" 
                      placeholder="Ex: 123.456.789-10"
                      value={formCpf}
                      onChange={(e) => setFormCpf(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* Specialty */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1 font-bold">Especialidade na Cadeira Jurídica</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: LGPD Portuário & Processo Civil"
                      value={formSpecialty}
                      onChange={(e) => setFormSpecialty(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50"
                    />
                  </div>

                  {/* Profile photo */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">URL da Imagem / Foto do Professor</label>
                    <input 
                      type="text" 
                      value={formAvatar}
                      onChange={(e) => setFormAvatar(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-white outline-none focus:border-cyan-500/50 font-mono"
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Situação de Outorga</label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg py-2 px-3 text-xs text-slate-300 outline-none focus:border-cyan-500/50"
                    >
                      <option value="active">Portaria Ativa (Full)</option>
                      <option value="pending">Pendente Auditoria Cadastral</option>
                      <option value="inactive">Contrato Temporariamente Suspenso</option>
                    </select>
                  </div>

                  {/* mini resume */}
                  <div className="md:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Mini Currículo Detalhado</label>
                    <textarea 
                      placeholder="Descreva a fundamentação docente do especialista, OABs adicionais e conquistas corporativas..."
                      rows={3}
                      value={formBio}
                      onChange={(e) => setFormBio(e.target.value)}
                      className="w-full bg-[#07090E] border border-slate-850 rounded-lg p-3 text-xs text-white outline-none focus:border-cyan-500/50 resize-none"
                    />
                  </div>

                </div>
              </div>

              {/* SECTION 2: Course Bindings */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-900 pb-2 mb-3">
                  2. Atribuição de Disciplinas / Ementas Vinculadas
                </h4>
                <p className="text-[11px] text-slate-500 mb-4">
                  Selecione as disciplinas da grade jurídica para as quais este profissional possui capacidade curadora acadêmica técnica.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {courses.map((course) => {
                    const isLinked = formCourses.includes(course.id);
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => handleToggleCourse(course.id)}
                        className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                          isLinked 
                            ? 'bg-cyan-950/25 border-cyan-500/40 text-cyan-300' 
                            : 'bg-[#07090E] border-slate-850 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div>
                          <span className="text-xs font-bold block">{course.title}</span>
                          <span className="text-[9px] font-mono text-slate-500 uppercase block mt-1">{course.category} • {course.level}</span>
                        </div>
                        <div className={`h-4.5 w-4.5 rounded-md border flex items-center justify-center transition-all ${
                          isLinked ? 'bg-cyan-500/20 border-cyan-400' : 'border-slate-800'
                        }`}>
                          {isLinked && <Check className="h-3.5 w-3.5 text-cyan-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 3: Permission Matrix */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-900 pb-2 mb-3">
                  3. Matriz de Atribuição de Permissões Pedagógicas (Outorga vs Bloqueios)
                </h4>
                <p className="text-[11px] text-slate-500 mb-6">
                  Defina as regras e outorgas computacionais aplicadas à credencial deste tutor. Atribuições bloqueadas serão omitidas das rotas restritas automaticamente em compliance com a segregação de funções.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* PERMITTED (GREEN ZONE) */}
                  <div className="bg-emerald-950/5 border border-emerald-500/10 rounded-xl p-5 space-y-3.5">
                    <div className="flex items-center space-x-2 border-b border-emerald-500/10 pb-2.5">
                      <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">Chancela de Capacitação (Permitidos)</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Inserir nova Aula nos módulos</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.createLesson} 
                          onChange={() => handleTogglePermission('createLesson')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Editar própria Aula vinculada</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.editOwnLesson} 
                          onChange={() => handleTogglePermission('editOwnLesson')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Carregar materiais e apostilas em PDF</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.uploadPdf} 
                          onChange={() => handleTogglePermission('uploadPdf')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Carregar Slides de reuniões técnicas</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.uploadSlides} 
                          onChange={() => handleTogglePermission('uploadSlides')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Criar exercícios de fixação</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.createExercise} 
                          onChange={() => handleTogglePermission('createExercise')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Estruturar Prova de certificação</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.createExam} 
                          onChange={() => handleTogglePermission('createExam')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-xs text-slate-300">Responder dúvidas e moderação</span>
                        <input 
                          type="checkbox" 
                          checked={formPermissions.replyComments} 
                          onChange={() => handleTogglePermission('replyComments')}
                          className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-[#07090E] border-slate-800 cursor-pointer h-4 w-4"
                        />
                      </div>
                    </div>
                  </div>

                  {/* RESTRICTED (RED BLOQUEADOS ZONE) */}
                  <div className="bg-[#EF4444]/5 border border-[#EF4444]/10 rounded-xl p-5 space-y-4">
                    <div className="flex items-center space-x-2 border-b border-[#EF4444]/10 pb-2.5">
                      <ShieldAlert className="h-4.5 w-4.5 text-rose-500" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#EF4444] font-bold">Bloqueios de Infraestrutura (Negados)</span>
                    </div>

                    <div className="space-y-3.5 pt-1.5">
                      <div className="flex items-center justify-between p-2 rounded bg-slate-950/50 border border-slate-900">
                        <div>
                          <span className="text-xs text-slate-300 block font-bold">Acesso ao Módulo Financeiro</span>
                          <span className="text-[9px] text-slate-500 block">Faturamento e assinaturas SAAS</span>
                        </div>
                        <Lock className="h-4 w-4 text-rose-500" />
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-slate-950/50 border border-slate-900">
                        <div>
                          <span className="text-xs text-slate-300 block font-bold">Modificação de preços de cursos</span>
                          <span className="text-[9px] text-slate-500 block">Cupons e precificação global</span>
                        </div>
                        <Lock className="h-4 w-4 text-rose-500" />
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-slate-950/50 border border-slate-900">
                        <div>
                          <span className="text-xs text-slate-300 block font-bold">Exclusão Integral do Curso</span>
                          <span className="text-[9px] text-slate-500 block">Proteção contra expurgamento acidental</span>
                        </div>
                        <Lock className="h-4 w-4 text-rose-500" />
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-slate-950/50 border border-slate-900">
                        <div>
                          <span className="text-xs text-slate-300 block font-bold">Gestão Administrativa</span>
                          <span className="text-[9px] text-slate-500 block">Promoção de Administradores ou Mercado Pago</span>
                        </div>
                        <Lock className="h-4 w-4 text-rose-500" />
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </form>

            {/* Footer buttons */}
            <footer className="p-6 border-t border-slate-900 flex justify-end items-center space-x-3 bg-[#07090E]/60 rounded-b-2xl shrink-0">
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg text-xs font-mono uppercase tracking-wider border border-slate-800 transition-colors cursor-pointer"
              >
                Declinar
              </button>
              <button 
                onClick={handleSaveTutor}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] text-xs font-mono uppercase tracking-wider font-black text-white hover:scale-[1.01] transition-all cursor-pointer"
              >
                {selectedTutor ? 'Salvar Outorga' : 'Cadastrar Tutor Docente'}
              </button>
            </footer>

          </div>
        </div>
      )}

      {/* INSPECT MATERIALS SLIDES DIALOG MODAL */}
      {isMaterialsModalOpen && selectedTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-[#0B0F17] border border-slate-900 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl animate-fade-in">
            
            <header className="p-5 border-b border-slate-900 flex items-center justify-between select-none shrink-0 bg-[#07090E]/60">
              <div className="flex items-center space-x-2.5">
                <FileText className="h-4.5 w-4.5 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white font-serif">Biblioteca Pedagógica - Documentos Enviados</h3>
                  <p className="text-[10px] font-mono text-slate-500">Curadoria ativa de: {selectedTutor.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsMaterialsModalOpen(false)}
                className="p-1 border border-slate-850 hover:bg-slate-900 rounded-lg text-slate-400 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </header>

            <div className="p-5 space-y-4">
              <div className="p-3.5 bg-cyan-950/15 border border-cyan-500/10 rounded-lg text-xs leading-relaxed text-slate-400">
                Os materiais abaixo foram enviados pelo professor via painel do tutor. Eles estão vinculados diretamente às ementas digitais de <strong className="text-white">Direito Digital e Cibernético</strong> e ativos para download na aba de fixação dos alunos correspondentes.
              </div>

              <div className="space-y-2">
                {mockMaterialsList.map((material, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 border border-slate-900 hover:border-slate-850 rounded-lg flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-3 text-left">
                      <div className="p-2 bg-[#EF4444]/10 text-[#EF4444] rounded-md shrink-0">
                        <FileSpreadsheet className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white block truncate max-w-sm sm:max-w-md">{material.title}</span>
                        <span className="text-[9px] font-mono text-slate-500 block mt-0.5">{material.size} • {material.downloads} downloads • {material.date}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => showToast('Abrindo visualização em PDF na OAB Securing Canvas', 'legal')}
                      title="Abrir em Nova Aba"
                      className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-cyan-400 rounded transition-all cursor-pointer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <footer className="p-4 bg-[#07090E]/40 border-t border-slate-900 flex justify-end">
              <button 
                onClick={() => setIsMaterialsModalOpen(false)}
                className="px-4 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 border border-slate-800 rounded-lg text-xs font-mono uppercase cursor-pointer"
              >
                Concluído
              </button>
            </footer>

          </div>
        </div>
      )}

    </div>
  );
}
