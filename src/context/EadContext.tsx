import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Course, Exam, Certificate, Lesson, Comment, PaymentSimulation, Tutor } from '../types';
import { INSTANT_USERS_LIST, INITIAL_COURSES, MOCK_EXAMS, INITIAL_CERTIFICATES, INITIAL_TUTORS } from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'legal';
}

interface EadContextType {
  currentUser: User | null;
  courses: Course[];
  exams: Exam[];
  certificates: Certificate[];
  cart: Course[];
  tutors: Tutor[];
  currentView: 'landing' | 'login' | 'student-dashboard' | 'admin-dashboard' | 'tutor-dashboard' | 'profile-settings' | 'course-explorer' | 'course-player' | 'exam' | 'exercises' | 'checkout' | 'checkout-simulation';
  currentActiveCourseId: string | null;
  currentActiveLessonId: string | null;
  currentActiveExamId: string | null;
  paymentSimulation: PaymentSimulation | null;
  toasts: Toast[];
  
  // Auth Functions
  login: (email: string, role: 'student' | 'admin' | 'tutor') => boolean;
  logout: () => void;
  register: (name: string, email: string, role: 'student' | 'admin' | 'tutor') => void;
  updateUserProfile: (profile: Partial<Pick<User, 'name' | 'email' | 'title' | 'avatar' | 'phone' | 'oabNumber' | 'city' | 'bio'>>) => void;
  
  // Navigation
  setView: (view: 'landing' | 'login' | 'student-dashboard' | 'admin-dashboard' | 'tutor-dashboard' | 'profile-settings' | 'course-explorer' | 'course-player' | 'exam' | 'exercises' | 'checkout' | 'checkout-simulation') => void;
  setActiveCourse: (courseId: string | null) => void;
  setActiveLesson: (lessonId: string | null) => void;
  setActiveExam: (examId: string | null) => void;

  // Cart & Purchases
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  simulatePayment: (method: 'pix' | 'credit_card', plan: 'monthly' | 'annual' | 'course', price: number, courseId?: string) => void;
  confirmMockPayment: () => void;
  
  // Lesson Progress & Comments
  toggleLessonCompleted: (courseId: string, lessonId: string) => void;
  addComment: (courseId: string, lessonId: string, content: string) => void;
  
  // Exams & Certificates
  submitExam: (examId: string, answers: Record<string, number>) => { score: number; passed: boolean; correctAnswers: number; totalQuestions: number };
  
  // Toast Alert Engine
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'legal') => void;
  removeToast: (id: string) => void;

  // Admin CRUD for Courses
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (courseId: string) => void;

  // Tutor CRUD
  addTutor: (tutor: Tutor) => void;
  updateTutor: (tutor: Tutor) => void;
  deleteTutor: (tutorId: string) => void;
}

const EadContext = createContext<EadContextType | undefined>(undefined);

export function EadProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [exams] = useState<Exam[]>(MOCK_EXAMS);
  const [certificates, setCertificates] = useState<Certificate[]>(INITIAL_CERTIFICATES);
  const [cart, setCart] = useState<Course[]>([]);
  const [tutors, setTutors] = useState<Tutor[]>(INITIAL_TUTORS);
  const [currentView, setCurrentView] = useState<EadContextType['currentView']>('landing');
  const [currentActiveCourseId, setCurrentActiveCourseId] = useState<string | null>(null);
  const [currentActiveLessonId, setCurrentActiveLessonId] = useState<string | null>(null);
  const [currentActiveExamId, setCurrentActiveExamId] = useState<string | null>(null);
  const [paymentSimulation, setPaymentSimulation] = useState<PaymentSimulation | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Simple Helper for Toasts
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'legal') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth Mechanisms
  const login = (email: string, role: 'student' | 'admin' | 'tutor'): boolean => {
    const matchedUser = INSTANT_USERS_LIST.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );
    if (matchedUser) {
      setCurrentUser(matchedUser);
      showToast(`Bem-vindo, ${matchedUser.name}! Acesso autorizado.`, 'success');
      setCurrentView(role === 'admin' ? 'admin-dashboard' : role === 'tutor' ? 'tutor-dashboard' : 'student-dashboard');
      return true;
    } else {
      // Fallback auto-create login to make testing extremely seamless and premium
      const fallbackUser: User = {
        id: `usr-${Math.floor(Math.random() * 900) + 100}`,
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: role,
        avatar: role === 'admin' 
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150' 
          : role === 'tutor'
          ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
        joinedAt: '25/05/2026',
        enrolledCourses: role === 'admin' ? [] : ['crs-1'],
        completedLessons: [],
        certificates: []
      };
      setCurrentUser(fallbackUser);
      showToast(`Nova credencial LexAcademy gerada para ${email}`, 'info');
      setCurrentView(role === 'admin' ? 'admin-dashboard' : role === 'tutor' ? 'tutor-dashboard' : 'student-dashboard');
      return true;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    setPaymentSimulation(null);
    setCurrentActiveCourseId(null);
    setCurrentActiveLessonId(null);
    showToast('Sessão encerrada com segurança no LexAcademy.', 'info');
    setCurrentView('landing');
  };

  const register = (name: string, email: string, role: 'student' | 'admin' | 'tutor') => {
    const newUser: User = {
      id: `usr-${Math.floor(Math.random() * 1000)}`,
      name,
      email,
      role,
      avatar: role === 'tutor'
        ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
      joinedAt: '25/05/2026',
      enrolledCourses: role === 'admin' ? [] : ['crs-1', 'crs-2'],
      completedLessons: [],
      certificates: []
    };
    setCurrentUser(newUser);
    showToast(`Matrícula registrada! Bem-vindo(a) ao LexAcademy.`, 'success');
    setCurrentView(role === 'admin' ? 'admin-dashboard' : role === 'tutor' ? 'tutor-dashboard' : 'student-dashboard');
  };

  const updateUserProfile = (profile: Partial<Pick<User, 'name' | 'email' | 'title' | 'avatar' | 'phone' | 'oabNumber' | 'city' | 'bio'>>) => {
    setCurrentUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        ...profile,
        name: profile.name?.trim() || prev.name,
        email: profile.email?.trim() || prev.email,
        avatar: profile.avatar?.trim() || prev.avatar
      };
    });
    showToast('Dados do perfil atualizados com sucesso.', 'success');
  };

  // Nav helpers
  const setView = (view: EadContextType['currentView']) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const setActiveCourse = (courseId: string | null) => {
    setCurrentActiveCourseId(courseId);
    if (courseId) {
      const course = courses.find(c => c.id === courseId);
      if (course && course.modules.length > 0 && course.modules[0].lessons.length > 0) {
        setCurrentActiveLessonId(course.modules[0].lessons[0].id);
      }
    } else {
      setCurrentActiveLessonId(null);
    }
  };

  const setActiveLesson = (lessonId: string | null) => {
    setCurrentActiveLessonId(lessonId);
  };

  const setActiveExam = (examId: string | null) => {
    setCurrentActiveExamId(examId);
  };

  // Cart Functions
  const addToCart = (course: Course) => {
    if (currentUser?.enrolledCourses.includes(course.id)) {
      showToast('Você já é matriculado(a) neste curso!', 'info');
      return;
    }
    if (cart.some(c => c.id === course.id)) {
      showToast('O curso já está no carrinho!', 'info');
      return;
    }
    setCart([...cart, course]);
    showToast(`Curso adicionado ao seu carrinho jurídico`, 'success');
  };

  const removeFromCart = (courseId: string) => {
    setCart(cart.filter(c => c.id !== courseId));
    showToast('Curso removido do carrinho.', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const simulatePayment = (method: 'pix' | 'credit_card', plan: 'monthly' | 'annual' | 'course', price: number, courseId?: string) => {
    const randomHex = Math.random().toString(16).substring(2, 10).toUpperCase();
    const pixCode = `00020101021126330014br.gov.bcb.pix01110025LEX-ACADEMY-MOCK-PIX-PAYMENT-HASH-${randomHex}5204000053039865405${price.toFixed(2)}5802BR5910LEXACADEMY6009SAOPAULO62070503***6304D1AF`;
    
    setPaymentSimulation({
      planType: plan,
      courseId,
      amount: price,
      paymentMethod: method,
      status: 'pending',
      qrcode: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200&h=200', // Mock QR Code Visual
      pixCode
    });
    
    showToast('Ordem de pagamento gerada com o Mercado Pago', 'info');
  };

  const confirmMockPayment = () => {
    if (!paymentSimulation || !currentUser) return;
    
    let coursesToEnroll: string[] = [];
    if (paymentSimulation.courseId) {
      coursesToEnroll = [paymentSimulation.courseId];
    } else {
      // If subscription or cart checkout
      coursesToEnroll = cart.map(c => c.id);
      if (coursesToEnroll.length === 0) {
        // Enrolling in everything as subscription mock
        coursesToEnroll = courses.map(c => c.id);
      }
    }

    const updatedEnrolled = Array.from(new Set([...currentUser.enrolledCourses, ...coursesToEnroll]));
    setCurrentUser({
      ...currentUser,
      enrolledCourses: updatedEnrolled
    });

    setCart([]);
    setPaymentSimulation(null);
    showToast('Pagamento confirmado! Matrícula liberada com sucesso.', 'success');
    setView('student-dashboard');
  };

  const toggleLessonCompleted = (courseId: string, lessonId: string) => {
    if (!currentUser) return;
    const completed = currentUser.completedLessons;
    const exists = completed.includes(lessonId);
    let newCompleted: string[];
    
    if (exists) {
      newCompleted = completed.filter(id => id !== lessonId);
      showToast('Aula desmarcada como concluída.', 'info');
    } else {
      newCompleted = [...completed, lessonId];
      showToast('Aula marcada como concluída! Progresso atualizado.', 'success');
    }

    setCurrentUser({
      ...currentUser,
      completedLessons: newCompleted
    });
  };

  const addComment = (courseId: string, lessonId: string, content: string) => {
    if (!currentUser) return;
    const commentUser = currentUser;
    const newComment: Comment = {
      id: `comm-${Math.random().toString(36).substring(2, 9)}`,
      userName: commentUser.name,
      userAvatar: commentUser.avatar,
      content,
      timestamp: 'Agora mesmo',
      role: commentUser.role === 'admin' ? 'admin' : 'student'
    };

    setCourses(prevCourses =>
      prevCourses.map(course => {
        if (course.id !== courseId) return course;
        return {
          ...course,
          modules: course.modules.map(mod => ({
            ...mod,
            lessons: mod.lessons.map(les => {
              if (les.id !== lessonId) return les;
              return {
                ...les,
                comments: [...les.comments, newComment]
              };
            })
          }))
        };
      })
    );
    showToast('Sua manifestação ou dúvida jurídica foi enviada para moderação.', 'legal');
  };

  const submitExam = (examId: string, answers: Record<string, number>) => {
    const exam = exams.find(e => e.id === examId);
    if (!exam || !currentUser) return { score: 0, passed: false, correctAnswers: 0, totalQuestions: 0 };

    let correctCount = 0;
    exam.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / exam.questions.length) * 100);
    const passed = score >= exam.minScore;

    if (passed) {
      // Issue certificate
      const certId = `cert-${Math.floor(Math.random() * 89999) + 10000}`;
      const newCertificate: Certificate = {
        id: certId,
        courseId: exam.courseId,
        courseTitle: exam.courseTitle,
        studentName: currentUser.name,
        issueDate: new Date().toLocaleDateString('pt-BR'),
        credentialCode: `LEX-${Math.floor(Math.random() * 8999) + 1000}-${Math.floor(Math.random() * 8999) + 1000}`,
        hours: courses.find(c => c.id === exam.courseId)?.duration || '32h'
      };

      setCertificates(prev => [newCertificate, ...prev]);
      setCurrentUser(prevUser => {
        if (!prevUser) return null;
        return {
          ...prevUser,
          certificates: Array.from(new Set([...prevUser.certificates, certId]))
        };
      });
      showToast('Parabéns! Sua aprovação foi devidamente chancelada e o Certificado emitido.', 'success');
    } else {
      showToast('Pontuação insuficiente para certificação. Revise os materiais e preste o exame novamente.', 'error');
    }

    return {
      score,
      passed,
      correctAnswers: correctCount,
      totalQuestions: exam.questions.length
    };
  };

  // ADMIN OPERATIONS
  const addCourse = (newCourse: Course) => {
    setCourses([newCourse, ...courses]);
    showToast(`Curso "${newCourse.title}" cadastrado na grade curricular.`, 'success');
  };

  const updateCourse = (updated: Course) => {
    setCourses(courses.map(c => c.id === updated.id ? updated : c));
    showToast(`Instruções e ementa do curso atualizadas com sucesso.`, 'success');
  };

  const deleteCourse = (courseId: string) => {
    setCourses(courses.filter(c => c.id !== courseId));
    showToast('Curso excluído da LexAcademy.', 'info');
  };

  // TUTOR CRM OPERATIONS
  const addTutor = (newTutor: Tutor) => {
    setTutors([newTutor, ...tutors]);
    showToast(`Professor(a) ${newTutor.name} cadastrado(a) nas ementas pedagógicas.`, 'success');
  };

  const updateTutor = (updated: Tutor) => {
    setTutors(tutors.map(t => t.id === updated.id ? updated : t));
    showToast(`Especificações e outorga de ${updated.name} atualizadas.`, 'success');
  };

  const deleteTutor = (tutorId: string) => {
    setTutors(tutors.filter(t => t.id !== tutorId));
    showToast('Registro de tutor cancelado na chancelaria acadêmica.', 'info');
  };

  return (
    <EadContext.Provider
      value={{
        currentUser,
        courses,
        exams,
        certificates,
        cart,
        tutors,
        currentView,
        currentActiveCourseId,
        currentActiveLessonId,
        currentActiveExamId,
        paymentSimulation,
        toasts,
        login,
        logout,
        register,
        updateUserProfile,
        setView,
        setActiveCourse,
        setActiveLesson,
        setActiveExam,
        addToCart,
        removeFromCart,
        clearCart,
        simulatePayment,
        confirmMockPayment,
        toggleLessonCompleted,
        addComment,
        submitExam,
        showToast,
        removeToast,
        addCourse,
        updateCourse,
        deleteCourse,
        addTutor,
        updateTutor,
        deleteTutor
      }}
    >
      {children}
    </EadContext.Provider>
  );
}

export function useEad() {
  const context = useContext(EadContext);
  if (context === undefined) {
    throw new Error('useEad must be used within an EadProvider');
  }
  return context;
}
