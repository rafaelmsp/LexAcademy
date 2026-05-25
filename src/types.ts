/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin' | 'tutor';
  avatar: string;
  title?: string;
  phone?: string;
  oabNumber?: string;
  city?: string;
  bio?: string;
  joinedAt: string;
  enrolledCourses: string[]; // Course IDs
  completedLessons: string[]; // Lesson IDs
  certificates: string[]; // Certificate IDs
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  role?: 'student' | 'admin' | 'professor';
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g. "15:30"
  videoUrl: string; // Simulated video id/url
  description: string;
  resources: string[]; // Resumos em PDF, links, etc.
  comments: Comment[];
  textArticle?: string; // Rich article markdown or structured text below video
  exercises?: Question[]; // Exercises of the class
  materialsList?: ClassMaterial[]; // Attached class assets
}

export interface ClassMaterial {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'slides' | 'sheet' | 'flowchart' | 'infographic' | 'link';
  size?: string;
  description: string;
  previewContent?: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'direito-digital' | 'compliance' | 'ciberseguranca' | 'pratica-forense';
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  instructor: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  duration: string; // e.g. "45h"
  rating: number;
  image: string;
  price: number;
  discountPrice?: number;
  modules: Module[];
  enrolledStudents: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  legalBasis?: string; // Fundamentação Jurídica (ex: "Art. 7º da LGPD")
}

export interface Exam {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  durationMinutes: number;
  minScore: number; // e.g. 70
  questions: Question[];
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  issueDate: string;
  credentialCode: string;
  hours: string;
}

export interface PaymentSimulation {
  planType: 'monthly' | 'annual' | 'course';
  courseId?: string;
  amount: number;
  discountCode?: string;
  paymentMethod: 'pix' | 'credit_card' | 'boleto' | 'mercadopago';
  status: 'pending' | 'success' | 'refused';
  qrcode?: string;
  pixCode?: string;
}

export interface PaymentSettings {
  environment: 'sandbox' | 'production';
  publicKey: string;
  accessToken: string;
  clientId: string;
  clientSecret: string;
  webhookUrl: string;
  status: 'active' | 'inactive';
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  expiryDate: string;
  usageLimit: number;
  usageCount: number;
  applicableCourses: string[]; // Course IDs or ["all"]
  status: 'active' | 'inactive';
}

export interface Plan {
  id: string;
  name: string;
  type: 'course' | 'monthly' | 'annual';
  price: number;
  promoPrice?: number;
  description: string;
  benefits: string[];
  includedCourses: string[]; // Course IDs
  status: 'active' | 'inactive';
  trialDays: number;
  accessDays: number;
  autoRenew: boolean;
}

export interface PaymentLog {
  id: string;
  timestamp: string;
  action: string;
  message: string;
}

export interface Order {
  id: string;
  studentName: string;
  studentEmail: string;
  itemTitle: string; // Plan or Course Title
  amount: number;
  paymentMethod: 'pix' | 'credit_card' | 'boleto' | 'mercadopago';
  status: 'pending' | 'success' | 'refused' | 'cancelled' | 'refunded' | 'analyzing';
  date: string;
  gateway: 'Mercado Pago' | 'Pix Local' | 'Manual';
  logs: PaymentLog[];
}

export interface FinancialMetric {
  month: string;
  vendas: number;
  receita: number;
}

export interface TutorPermissions {
  createLesson: boolean;
  editOwnLesson: boolean;
  uploadPdf: boolean;
  uploadSlides: boolean;
  createExercise: boolean;
  createExam: boolean;
  replyComments: boolean;
  viewStudentDoubts: boolean;
  viewStudentProgress: boolean;
}

export interface Tutor {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  bio: string;
  specialty: string;
  avatar: string;
  status: 'active' | 'pending' | 'inactive';
  lastAccess: string;
  courses: string[]; // Course IDs
  permissions: TutorPermissions;
  materialsCount: number;
  lessonsCount: number;
}
