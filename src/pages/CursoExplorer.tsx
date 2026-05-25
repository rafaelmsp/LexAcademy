import { useState } from 'react';
import { useEad } from '../context/EadContext';
import { Course } from '../types';
import { Search, Gavel, Star, Clock, GraduationCap, ShoppingCart, Check, BookOpen, Fingerprint } from 'lucide-react';

export default function CursoExplorer() {
  const { courses, addToCart, currentUser, setView, setActiveCourse } = useEad();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedLevel, setSelectedLevel] = useState<string>('todos');

  // Categories helper map
  const categoriesList = [
    { value: 'todos', label: 'Toda Ementa' },
    { value: 'direito-digital', label: 'Direito Digital' },
    { value: 'compliance', label: 'Compliance & LGPD' },
    { value: 'ciberseguranca', label: 'Cybersecurity' },
    { value: 'pratica-forense', label: 'Prática Forense' }
  ];

  // Filtering mechanism
  const filteredCourses = courses.filter((crs) => {
    const matchesSearch = crs.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          crs.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          crs.instructor.name.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesCategory = selectedCategory === 'todos' || crs.category === selectedCategory;
    
    const matchesLevel = selectedLevel === 'todos' || crs.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const handleStudyOrPurchase = (crs: Course) => {
    const isEnrolled = currentUser?.enrolledCourses.includes(crs.id) || false;
    if (isEnrolled) {
      setActiveCourse(crs.id);
      setView('course-player');
    } else {
      addToCart(crs);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 min-h-screen">
      
      {/* Search Header visual */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-bold block">Acervo Jurídico de Elite</span>
        <h1 className="text-3xl font-extrabold text-white mt-1.5 font-sans">Grade Acadêmica de Formações</h1>
        <p className="text-xs text-slate-400 mt-2">Diferencie-se no mercado buscando as cadeiras mais inovadoras do meio lawtech contemporâneo.</p>
      </div>

      {/* Inputs controls center */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-900/40 p-5 rounded-2xl border border-slate-900 mb-10 items-center">
        
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Pesquise por termos, professores etc..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 rounded-xl border border-slate-800 focus:border-amber-500/50 py-2.5 pl-9 pr-4 text-xs text-white outline-none transition-colors"
          />
        </div>

        {/* Categories Selection */}
        <div className="md:col-span-4 flex flex-wrap gap-1">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-slate-950 rounded-xl border border-slate-800 text-xs text-white p-2.5 outline-none focus:border-amber-300"
          >
            {categoriesList.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Levels Selection */}
        <div className="md:col-span-3">
          <select 
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full bg-slate-950 rounded-xl border border-slate-800 text-xs text-white p-2.5 outline-none focus:border-amber-300"
          >
            <option value="todos">Todos os Níveis</option>
            <option value="Iniciante">Iniciante</option>
            <option value="Intermediário">Intermediário</option>
            <option value="Avançado">Avançado</option>
          </select>
        </div>

      </div>

      {/* Response Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="p-12 text-center rounded-xl border border-slate-900 max-w-md mx-auto">
          <p className="text-slate-400 text-xs font-medium">Nenhum programa acadêmico localizado para as ementas selecionadas.</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('todos'); setSelectedLevel('todos'); }}
            className="mt-4 rounded bg-amber-400 text-slate-950 px-3 py-1.5 font-bold text-[10px]"
          >
            Limpar Filtros e Resetar
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((crs) => {
            const isEnrolled = currentUser?.enrolledCourses.includes(crs.id) || false;
            return (
              <div 
                key={crs.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-900 bg-slate-950 transition-all duration-300 hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(245,158,11,0.03)]"
              >
                <div>
                  
                  {/* Photo area with Level badge */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                    <img 
                      src={crs.image} 
                      alt={crs.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                    <div className="absolute top-3 left-3 rounded-md bg-slate-950/80 backdrop-blur px-2.5 py-1 text-[9px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                      {crs.level}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                        {crs.category.replace('-', ' ')}
                      </span>
                      
                      {/* Interactive Stars Rating representation */}
                      <div className="flex items-center space-x-0.5 text-amber-500 text-xs">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="font-mono text-[10px] text-slate-400">{crs.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-tight">
                      {crs.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {crs.description}
                    </p>

                    {/* Instructor box profile */}
                    <div className="mt-4 pt-4 border-t border-slate-900/60 flex items-center space-x-3">
                      <img 
                        src={crs.instructor.avatar} 
                        alt={crs.instructor.name} 
                        className="h-7 w-7 rounded-full object-cover border border-slate-800"
                      />
                      <div>
                        <span className="text-[10px] font-bold text-slate-200 block">{crs.instructor.name}</span>
                        <span className="text-[8px] text-slate-500 block truncate max-w-[150px]">{crs.instructor.role}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Foot Card checkout summary */}
                <div className="border-t border-slate-900 p-5 bg-slate-950/40 flex items-center justify-between">
                  <div>
                    {crs.discountPrice ? (
                      <div className="flex items-baseline space-x-1">
                        <span className="text-base font-extrabold text-white">R$ {crs.discountPrice}</span>
                        <span className="text-[10px] text-slate-500 line-through">R$ {crs.price}</span>
                      </div>
                    ) : (
                      <span className="text-base font-extrabold text-white">R$ {crs.price}</span>
                    )}
                    <span className="text-[9px] text-slate-500 block font-mono">{crs.duration}</span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    
                    {/* Add to Cart indicator icons */}
                    {(!isEnrolled && (!currentUser || currentUser.role === 'student')) && (
                      <button 
                        onClick={() => addToCart(crs)}
                        className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Adicionar Disciplina ao Carrinho"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    )}

                    <button 
                      onClick={() => handleStudyOrPurchase(crs)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                        isEnrolled 
                          ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25' 
                          : 'bg-amber-400 hover:bg-amber-500 text-slate-950'
                      }`}
                    >
                      {isEnrolled ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Estudar Já</span>
                        </>
                      ) : (
                        <span>Matricular</span>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Quick Legal Code footnote */}
      <div className="mt-16 text-center border-t border-slate-900 pt-8 flex items-center justify-center space-x-2 text-[10px] text-slate-600">
        <Fingerprint className="h-4 w-4" />
        <span>Ementas revisadas por comitê acadêmico e em plena integridade com resoluções de Direito Cibernético OAB 2026.</span>
      </div>

    </div>
  );
}
