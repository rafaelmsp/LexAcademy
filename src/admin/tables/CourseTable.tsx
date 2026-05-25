import { useState } from 'react';
import { 
  Edit, 
  Trash2, 
  Eye, 
  Copy, 
  Globe, 
  Lock, 
  Search, 
  FileText, 
  BookOpen,
  Filter,
  CheckCircle,
  Clock,
  UserCheck
} from 'lucide-react';
import { Course } from '../../types';

interface CourseTableProps {
  courses: Course[];
  onEdit: (course: Course) => void;
  onVisualize: (courseId: string) => void;
  onDuplicate: (course: Course) => void;
  onTogglePublish: (courseId: string, currentStatus: boolean) => void;
  onDelete: (courseId: string) => void;
}

export default function CourseTable({
  courses = [],
  onEdit,
  onVisualize,
  onDuplicate,
  onTogglePublish,
  onDelete
}: CourseTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Dynamic state filters
  const filteredCourses = courses.filter(crs => {
    const matchesSearch = crs.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (crs.instructor?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || crs.category === selectedCategory;
    
    // Support draft / published status
    const isPublished = (crs as any).published !== false;
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'published' ? isPublished : !isPublished);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'direito-digital': return 'Direito Digital';
      case 'compliance': return 'Compliance';
      case 'ciberseguranca': return 'Cibersegurança';
      case 'pratica-forense': return 'Prática Forense';
      default: return cat;
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'direito-digital': return 'bg-amber-400/10 text-amber-400 border-amber-400/20';
      case 'compliance': return 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20';
      case 'ciberseguranca': return 'bg-red-400/15 text-red-400 border-red-400/20';
      case 'pratica-forense': return 'bg-violet-400/15 text-violet-400 border-violet-400/20';
      default: return 'bg-slate-400/10 text-slate-400 border-slate-400/20';
    }
  };

  return (
    <div className="space-y-4">
      {/* Table Filters Header */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/40 p-4 border border-slate-800/80 rounded-xl backdrop-blur-md">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Buscar por curso ou doutrinador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950/80 rounded-lg border border-slate-800 focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20 py-1.5 pl-9 pr-4 text-xs text-white placeholder-slate-500 outline-none transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Category Filter */}
          <div className="flex items-center space-x-1 bg-slate-950/40 border border-slate-800/60 rounded-lg px-2.5 py-1.5">
            <Filter className="h-3 w-3 text-slate-500" />
            <span className="text-[10px] font-mono uppercase text-slate-400">Categoria:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-xs text-white font-medium outline-none ml-1 cursor-pointer"
            >
              <option value="all" className="bg-slate-950 text-white">Todos</option>
              <option value="direito-digital" className="bg-slate-950 text-white">Direito Digital</option>
              <option value="compliance" className="bg-slate-950 text-white">Compliance & DPO</option>
              <option value="ciberseguranca" className="bg-slate-950 text-white">Cibersegurança</option>
              <option value="pratica-forense" className="bg-slate-950 text-white">Prática Forense</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-1 bg-slate-950/40 border border-slate-800/60 rounded-lg px-2.5 py-1.5">
            <Globe className="h-3 w-3 text-slate-500" />
            <span className="text-[10px] font-mono uppercase text-slate-400">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-transparent text-xs text-white font-medium outline-none ml-1 cursor-pointer"
            >
              <option value="all" className="bg-slate-950 text-white">Todos os Status</option>
              <option value="published" className="bg-slate-950 text-white">Publicados</option>
              <option value="draft" className="bg-slate-950 text-white">Rascunhos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid Table Container */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/20 overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 pointer-events-auto">
            <thead className="bg-slate-900/60 font-mono text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-850 select-none">
              <tr>
                <th className="px-4 py-3.5 text-center w-14">Poster</th>
                <th className="px-4 py-3.5">Nome do Curso</th>
                <th className="px-4 py-3.5">Categoria</th>
                <th className="px-4 py-3.5">Professor</th>
                <th className="px-4 py-3.5 text-center">Aulas</th>
                <th className="px-4 py-3.5 text-center">Alunos</th>
                <th className="px-4 py-3.5 text-right font-medium">Preço</th>
                <th className="px-4 py-3.5 text-center">Status</th>
                <th className="px-4 py-3.5 text-center">Registro</th>
                <th className="px-4 py-3.5 text-center">Ações de Gestão (SaaS)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850/60 font-sans">
              {filteredCourses.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-16 text-center select-none">
                    <div className="flex flex-col items-center justify-center max-w-md mx-auto space-y-3.5">
                      <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
                        <BookOpen className="h-6 w-6 text-slate-650" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">Nenhum programa curricular localizado</h4>
                        <p className="text-xs text-slate-500 mt-1">Refine o filtro ou cadastre um novo programa educacional premium na grade ativa.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredCourses.map((crs) => {
                  const lessonCount = crs.modules?.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0) || 0;
                  const isPublished = (crs as any).published !== false;
                  // Simulated created date derived from id to keep reliable static text or dynamic template
                  const numericId = parseInt(crs.id.replace(/\D/g, '')) || 5;
                  const createdDate = `${((numericId * 3) % 28) + 1}/${String(((numericId * 2) % 12) + 1).padStart(2, '0')}/2026`;

                  return (
                    <tr key={crs.id} id={`row-${crs.id}`} className="hover:bg-slate-900/20 transition-all duration-150 group">
                      {/* Thumbnail col */}
                      <td className="px-4 py-3 text-center">
                        <div className="relative inline-block h-10 w-10 overflow-hidden rounded-md border border-slate-800 shadow-sm bg-slate-950">
                          <img 
                            src={crs.image} 
                            alt="" 
                            className="h-full w-full object-cover group-hover:scale-105 duration-300"
                            loading="lazy"
                          />
                        </div>
                      </td>

                      {/* Course Title col */}
                      <td className="px-4 py-3 max-w-xs md:max-w-sm">
                        <div className="font-bold text-slate-100 group-hover:text-cyan-400 duration-150 truncate" title={crs.title}>
                          {crs.title}
                        </div>
                        <div className="text-[10px] text-slate-450 font-mono truncate-3-lines mt-0.5">
                          ID: <span className="text-slate-500">{crs.id}</span> • Nível: {crs.level || 'Avançado'}
                        </div>
                      </td>

                      {/* Category Badge */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wide font-bold border capitalize ${getCategoryColor(crs.category)}`}>
                          {getCategoryLabel(crs.category)}
                        </span>
                      </td>

                      {/* Instructor Bio Profile */}
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <img 
                            src={crs.instructor?.avatar || 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=64&h=64'} 
                            alt="" 
                            className="h-5 w-5 rounded-full object-cover bg-slate-950"
                          />
                          <div className="truncate text-xs text-slate-200 font-medium max-w-[120px]">
                            {crs.instructor?.name || 'Prof. Emérito'}
                          </div>
                        </div>
                      </td>

                      {/* Lesson Count */}
                      <td className="px-4 py-3 text-center font-mono font-bold text-white text-xs whitespace-nowrap">
                        {lessonCount} <span className="text-[10px] text-slate-500 font-normal">aulas</span>
                      </td>

                      {/* Registered Studs */}
                      <td className="px-4 py-3 text-center whitespace-nowrap font-mono text-slate-300">
                        {(crs.enrolledStudents || 0).toLocaleString('pt-BR')} <span className="text-[9px] text-slate-550">alun.</span>
                      </td>

                      {/* Pricing with possible promos */}
                      <td className="px-4 py-3 text-right font-mono text-xs whitespace-nowrap">
                        {crs.discountPrice ? (
                          <div className="flex flex-col items-end">
                            <span className="text-emerald-400 font-bold">R$ {crs.discountPrice}</span>
                            <span className="text-[9px] text-slate-500 line-through">R$ {crs.price}</span>
                          </div>
                        ) : (
                          <span className="text-white font-bold">R$ {crs.price}</span>
                        )}
                      </td>

                      {/* Publishing Status */}
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {isPublished ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-[9px] font-bold tracking-wider uppercase border border-cyan-500/15">
                            <Globe className="h-2.5 w-2.5 mr-1" /> Publicado
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-800/60 text-slate-450 font-mono text-[9px] font-bold tracking-wider uppercase border border-slate-800">
                            <Lock className="h-2.5 w-2.5 mr-1" /> Rascunho
                          </span>
                        )}
                      </td>

                      {/* Creation Date */}
                      <td className="px-4 py-3 text-center font-mono text-[10px] text-slate-450 whitespace-nowrap">
                        {createdDate}
                      </td>

                      {/* Action Triggers */}
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {/* Publish/Unpublish */}
                          <button
                            onClick={() => onTogglePublish(crs.id, isPublished)}
                            className={`p-1.5 rounded transition-all cursor-pointer ${
                              isPublished 
                                ? 'hover:bg-slate-800 text-slate-400 hover:text-amber-500' 
                                : 'hover:bg-cyan-500/10 text-slate-550 hover:text-cyan-400'
                            }`}
                            title={isPublished ? "Colocar em Rascunho" : "Publicar Curso"}
                          >
                            {isPublished ? <Lock className="h-3.5 w-3.5" /> : <Globe className="h-3.5 w-3.5" />}
                          </button>

                          {/* Preview Player */}
                          <button
                            onClick={() => onVisualize(crs.id)}
                            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                            title="Visualizar no Player de Aluno"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>

                          {/* Edit Form */}
                          <button
                            onClick={() => onEdit(crs)}
                            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-all cursor-pointer"
                            title="Editar Course Spec / Didática"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>

                          {/* Duplicate Course */}
                          <button
                            onClick={() => onDuplicate(crs)}
                            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-emerald-400 transition-all cursor-pointer"
                            title="Duplicar Curso"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>

                          {/* Expunge Course */}
                          <button
                            onClick={() => onDelete(crs.id)}
                            className="p-1.5 rounded hover:bg-red-950/20 text-slate-550 hover:text-red-400 transition-all cursor-pointer"
                            title="Excluir Permanentemente"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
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

        {/* Dynamic Grid Info Footer */}
        <div className="bg-slate-900/35 border-t border-slate-850 px-4 py-2 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-mono gap-1 select-none">
          <div>Exibindo {filteredCourses.length} de {courses.length} disciplinas reguladas</div>
          <div>Banco de Dados LegalTech: ATIVO • Sincronização em tempo real</div>
        </div>
      </div>
    </div>
  );
}
