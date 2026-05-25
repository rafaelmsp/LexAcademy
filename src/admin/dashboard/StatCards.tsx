import { BookOpen, Globe, FileText, Users, DollarSign, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Course } from '../../types';

interface StatCardsProps {
  courses: Course[];
}

export default function StatCards({ courses = [] }: StatCardsProps) {
  // Compute metrics dynamically from state
  const totalCourses = courses.length;
  const publishedCourses = courses.filter((c: any) => c.published !== false).length;
  const draftCourses = totalCourses - publishedCourses;
  
  // Calculate simulated student count and revenue
  const totalStudents = courses.reduce((acc, curr) => acc + (curr.enrolledStudents || 0), 0) + 1240; // baseline real-time students
  const totalRevenue = courses.reduce((acc, curr) => {
    const studentCount = curr.enrolledStudents || 120; // baseline
    const price = curr.discountPrice || curr.price || 399;
    return acc + (studentCount * price);
  }, 0) + 142000; // base revenue

  const items = [
    {
      id: 'stat-total-courses',
      title: 'Total de Cursos',
      value: totalCourses,
      icon: BookOpen,
      color: 'text-amber-400 border-amber-500/10',
      badge: 'Ativos & Inativos',
      badgeColor: 'bg-amber-500/10 text-amber-400',
    },
    {
      id: 'stat-published',
      title: 'Cursos Publicados',
      value: publishedCourses,
      icon: Globe,
      color: 'text-cyan-400 border-cyan-500/10',
      badge: 'Grade Disponível',
      badgeColor: 'bg-cyan-500/10 text-cyan-400',
    },
    {
      id: 'stat-drafts',
      title: 'Em Rascunho',
      value: draftCourses,
      icon: FileText,
      color: 'text-slate-400 border-slate-700/10',
      badge: 'Em Desenvolvimento',
      badgeColor: 'bg-slate-700/25 text-slate-400',
    },
    {
      id: 'stat-students',
      title: 'Alunos Matriculados',
      value: totalStudents.toLocaleString('pt-BR'),
      icon: Users,
      color: 'text-emerald-400 border-emerald-500/10',
      badge: 'Engajamento Ativo',
      badgeColor: 'bg-emerald-500/10 text-emerald-400',
    },
    {
      id: 'stat-revenue',
      title: 'Receita Simulada',
      value: `R$ ${totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'text-amber-500 border-amber-500/20',
      badge: 'Fator Conversão',
      badgeColor: 'bg-amber-500/10 text-amber-500',
      growth: '+18.4% LTV',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.id}
            id={item.id}
            variants={cardVariants}
            className="group relative overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/60"
          >
            {/* Ambient glows behind icons */}
            <div className="absolute right-0 top-0 -mr-6 -mt-6 h-20 w-20 rounded-full bg-slate-800/10 blur-xl group-hover:bg-slate-800/20 duration-300 pointer-events-none" />
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase font-medium">
                {item.title}
              </span>
              <div className={`p-2 rounded-lg border bg-slate-950/50 ${item.color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-black text-white font-sans tracking-tight leading-none">
                {item.value}
              </span>

              <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-slate-950/40">
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[8px] tracking-wide font-mono font-bold uppercase ${item.badgeColor}`}>
                  {item.badge}
                </span>
                
                {item.growth && (
                  <span className="text-[9px] font-bold text-emerald-400 flex items-center font-mono">
                    <TrendingUp className="h-3 w-3 mr-0.5" />
                    {item.growth}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
