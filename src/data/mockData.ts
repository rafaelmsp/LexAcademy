import { Course, Exam, User, Certificate, FinancialMetric } from '../types';

export const INITIAL_USER: User = {
  id: 'usr-100',
  name: 'Dr. Lucas Ribeiro',
  email: 'lucas.ribeiro@adv.oab.br',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
  title: 'Advogado Cível & Consultor de Privacidade',
  joinedAt: '15 Jan 2026',
  enrolledCourses: ['crs-1', 'crs-2'],
  completedLessons: ['crs-1-l1', 'crs-1-l2'],
  certificates: ['cert-101']
};

export const INSTANT_USERS_LIST: User[] = [
  {
    id: 'usr-100',
    name: 'Dr. Lucas Ribeiro',
    email: 'lucas.ribeiro@adv.oab.br',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    title: 'Advogado Cível & Consultor de Privacidade',
    joinedAt: '15/01/2026',
    enrolledCourses: ['crs-1', 'crs-2'],
    completedLessons: ['crs-1-l1', 'crs-1-l2'],
    certificates: ['cert-101']
  },
  {
    id: 'usr-200',
    name: 'Dra. Amanda Costa',
    email: 'amanda.costa@compliance.com.br',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    title: 'Analista de Compliance Sr',
    joinedAt: '10/02/2026',
    enrolledCourses: ['crs-2', 'crs-5'],
    completedLessons: [],
    certificates: []
  },
  {
    id: 'usr-300',
    name: 'Dr. Paulo Albuquerque',
    email: 'paulo.alb@lexlaw.com.br',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
    title: 'Administrador & Coordenador Acadêmico',
    joinedAt: '01/01/2025',
    enrolledCourses: [],
    completedLessons: [],
    certificates: []
  },
  {
    id: 'usr-400',
    name: 'Prof. Dr. Roberto Fragoso',
    email: 'roberto.fragoso@lexlaw.com.br',
    role: 'tutor',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150',
    title: 'Tutor de Direito Digital',
    joinedAt: '12/03/2025',
    enrolledCourses: [],
    completedLessons: [],
    certificates: []
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-oab-2fase',
    title: '2ª Fase OAB: Prática Jurídica Estratégica',
    description: 'Preparação intensiva para a segunda fase da OAB com método de peça profissional, questões discursivas, gestão de tempo, simulados corrigidos e materiais de apoio para Direito Civil, Penal, Trabalho, Constitucional, Administrativo, Tributário e Empresarial.',
    category: 'pratica-forense',
    level: 'Intermediário',
    instructor: {
      name: 'Prof. Dra. Camila Noronha',
      role: 'Advogada, professora de prática profissional e mentora OAB',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150',
      bio: 'Especialista em preparação para a prova prático-profissional da OAB, com metodologia focada em identificação de peça, estrutura de resposta e treino por espelho de correção.'
    },
    duration: '60h - Peças, Questões e Simulados',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600&h=400',
    price: 1497,
    discountPrice: 997,
    enrolledStudents: 2840,
    modules: [
      {
        id: 'crs-oab-2fase-mod1',
        title: 'Módulo 1: Diagnóstico, escolha da área e método de prova',
        lessons: [
          {
            id: 'crs-oab-2fase-l1',
            title: '1.1 Como funciona a 2ª fase da OAB e como pontuar com segurança',
            duration: '24:10',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Leitura estratégica do edital, divisão entre peça e questões, uso do Vade Mecum, critérios de correção e plano de estudos de reta final.',
            resources: ['Mapa_2_Fase_OAB.pdf', 'Checklist_Edital_e_Vade_Mecum.pdf'],
            comments: []
          },
          {
            id: 'crs-oab-2fase-l2',
            title: '1.2 Método de identificação da peça profissional',
            duration: '31:35',
            videoUrl: 'https://media.w3c.org/2010/05/sintel/trailer_hd.mp4',
            description: 'Técnica de leitura do enunciado, localização de competência, rito, pedidos, fundamentos e estrutura mínima para evitar erros eliminatórios.',
            resources: ['Fluxograma_Identificacao_de_Peca.pdf', 'Modelo_Espelho_de_Correcao.docx'],
            comments: []
          }
        ]
      },
      {
        id: 'crs-oab-2fase-mod2',
        title: 'Módulo 2: Peças profissionais e questões discursivas',
        lessons: [
          {
            id: 'crs-oab-2fase-l3',
            title: '2.1 Estrutura de peça: endereçamento, fatos, fundamentos e pedidos',
            duration: '42:20',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Construção de peças com organização visual, fundamentação objetiva, pedidos completos e linguagem compatível com o padrão FGV.',
            resources: ['Template_Peca_Profissional_OAB.docx', 'Banco_de_Expressões_Juridicas.pdf'],
            comments: []
          },
          {
            id: 'crs-oab-2fase-l4',
            title: '2.2 Questões discursivas: resposta em camadas e fundamentação legal',
            duration: '29:45',
            videoUrl: 'https://media.w3c.org/2010/05/sintel/trailer_hd.mp4',
            description: 'Como responder questões em blocos curtos, com artigo, tese, conclusão e atenção ao comando da banca.',
            resources: ['Metodo_IRAC_OAB.pdf', 'Caderno_Questoes_Discursivas.pdf'],
            comments: []
          }
        ]
      },
      {
        id: 'crs-oab-2fase-mod3',
        title: 'Módulo 3: Simulados, correção e reta final',
        lessons: [
          {
            id: 'crs-oab-2fase-l5',
            title: '3.1 Simulado completo com controle de tempo',
            duration: '55:00',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Treino em condições reais, distribuição de tempo, revisão final, prevenção de rasuras e organização do caderno de resposta.',
            resources: ['Simulado_2_Fase_OAB.pdf', 'Plano_Reta_Final_21_Dias.pdf'],
            comments: []
          }
        ]
      }
    ]
  },
  {
    id: 'crs-1',
    title: 'Introdução ao Direito Digital e Cibernético',
    description: 'Domine os fundamentos do Direito Digital, crimes cibernéticos, validade de provas eletrônicas e a estrutura das leis de internet no Brasil (Marco Civil e correlatas).',
    category: 'direito-digital',
    level: 'Iniciante',
    instructor: {
      name: 'Dra. Helena Mendes',
      role: 'Doutora em Direito Digital pela USP e Conselheira da OAB',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150',
      bio: 'Pioneira no estudo de crimes eletrônicos no Brasil, palestrante internacional e autora de mais de 5 livros da área.'
    },
    duration: '32h - Videoaulas e Leituras',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=400',
    price: 1297,
    discountPrice: 897,
    enrolledStudents: 1420,
    modules: [
      {
        id: 'crs-1-mod1',
        title: 'Módulo 1: Fundamentos Jurídicos da Sociedade da Informação',
        lessons: [
          {
            id: 'crs-1-l1',
            title: '1.1 Evolução Histórica da Internet e Regulamentação',
            duration: '14:20',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Nesta introdução, abordaremos como a internet surgiu, a ausência inicial de normas específicas e as primeiras tentativas globais de regulamentação.',
            resources: ['Resumo_Modulo1_Evolucao.pdf', 'MarcoCivildoInternet_Leitura.pdf'],
            comments: [
              { id: 'c1', userName: 'Fernando Souza', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80&h=80', content: 'Aula excelente! Muito claro de como as leis moldaram a evolução das redes sociais no país.', timestamp: 'Há 2 dias', role: 'student' },
              { id: 'c2', userName: 'Dra. Helena Mendes', userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=80&h=80', content: 'Muito obrigada, Fernando! Fico feliz que tenha gostado. No próximo módulo começamos o detalhamento do Marco Civil.', timestamp: 'Há 1 dia', role: 'professor' }
            ]
          },
          {
            id: 'crs-1-l2',
            title: '1.2 Princípios e Garantias do Marco Civil da Internet (Lei 12.965/14)',
            duration: '22:15',
            videoUrl: 'https://media.w3c.org/2010/05/sintel/trailer_hd.mp4',
            description: 'Exploração dos pilares fundamentais: neutralidade da rede, liberdade de expressão e a privacidade do usuário como requisitos indissociáveis.',
            resources: ['Quadro_Sinoptico_MarcoCivil.pdf'],
            comments: []
          }
        ]
      },
      {
        id: 'crs-1-mod2',
        title: 'Módulo 2: Crimes Digitais e Responsabilidade Civil',
        lessons: [
          {
            id: 'crs-1-l3',
            title: '2.1 Crimes contra a Honra no Ambiente Virtual',
            duration: '18:45',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Calúnia, difamação e injúria cometidos por meio de redes sociais. Estudo de casos práticos e pacificação da jurisprudência.',
            resources: ['Jurisprudencia_Calunia_Internet.pdf'],
            comments: []
          },
          {
            id: 'crs-1-l4',
            title: '2.2 Lei Carolina Dieckmann (Lei 12.737/12) e Seus Reflexos',
            duration: '25:10',
            videoUrl: 'https://media.w3c.org/2010/05/sintel/trailer_hd.mp4',
            description: 'Análise detalhada do tipo penal que introduziu a invasão de dispositivo computacional no Código Penal Brasileiro.',
            resources: ['Doutrina_Invasao_Dispositivo.pdf'],
            comments: []
          }
        ]
      }
    ]
  },
  {
    id: 'crs-2',
    title: 'LGPD para Advogados e DPOs (Privacidade na Prática)',
    description: 'Aprenda a realizar um programa completo de adequação de dados, desde a auditoria (gap analysis) até a elaboração do relatório de impacto (DPIA), contratos e governança corporativa.',
    category: 'compliance',
    level: 'Avançado',
    instructor: {
      name: 'Dr. Roberto Silveira',
      role: 'Consultor Internacional e Encarregado de Proteção de Dados (DPO)',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150',
      bio: 'Atua há mais de 10 anos na Europa e América Latina implementando GDPR e LGPD em corporações financeiras e de tecnologia.'
    },
    duration: '45h - Estágio Orientado Prático',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600&h=400',
    price: 2497,
    discountPrice: 1797,
    enrolledStudents: 980,
    modules: [
      {
        id: 'crs-2-mod1',
        title: 'Módulo 1: Fundamentos Práticos e Princípios de Dados',
        lessons: [
          {
            id: 'crs-2-l1',
            title: '1.1 Definições Importantes: Dado Pessoal, Sensível e Anonimizado',
            duration: '18:10',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Descubra a linha tênue do que constitui um dado e como a ANPD se posiciona em relação aos identificadores indiretos.',
            resources: ['Classificacao_de_Dados_Planilha.xlsx', 'Guia_Pratico_Dados_Coletados.pdf'],
            comments: []
          },
          {
            id: 'crs-2-l2',
            title: '1.2 As 10 Bases Legais para Tratamento de Dados',
            duration: '31:40',
            videoUrl: 'https://media.w3c.org/2010/05/sintel/trailer_hd.mp4',
            description: 'Estudo do Consentimento, Legítimo Interesse, Execução de Contratos e Cumprimento de Obrigação Legal.',
            resources: ['Guia_Legitimo_Interesse_LIA.pdf'],
            comments: []
          }
        ]
      },
      {
        id: 'crs-2-mod2',
        title: 'Módulo 2: O Programa de Adequação na Prática (Data Mapping)',
        lessons: [
          {
            id: 'crs-2-l3',
            title: '2.1 Mapeamento do Fluxo de Dados e Inventário de Atividades',
            duration: '28:50',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Como entrevistar setores de uma empresa (RH, Marketing, TI, Vendas) e preencher com excelência a matriz de dados.',
            resources: ['Template_Data_Mapping_Pro.xlsx', 'Manual_Entrevistas.pdf'],
            comments: []
          }
        ]
      }
    ]
  },
  {
    id: 'crs-3',
    title: 'Cibersegurança Jurídica & Perícia Judicial Digital',
    description: 'Curso intensivo sobre segurança e validade de provas eletrônicas. Como atua o perito forense digital no Tribunal e como advogados devem colher evidências via blockchain e ata notarial.',
    category: 'ciberseguranca',
    level: 'Avançado',
    instructor: {
      name: 'Prof. Alexandre Souza',
      role: 'Perito Federal da Polícia e Investigador de Fraudes Tecnológicas',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
      bio: 'Leciona computação e direito forense eletrônico com ampla vivência em desmantelamento de esquemas de ransomware e espionagem industrial.'
    },
    duration: '40h - Prática em Laboratório Virtual',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600&h=400',
    price: 2197,
    enrolledStudents: 670,
    modules: [
      {
        id: 'crs-3-mod1',
        title: 'Módulo 1: Cadeia de Custódia e Evidências Digitais',
        lessons: [
          {
            id: 'crs-3-l1',
            title: '1.1 ISO/IEC 27037 e Guidelines de Evidência Digital',
            duration: '24:35',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Entenda os princípios de aquisição, preservação e análise de evidências sem comprometer a integridade legal no tribunal.',
            resources: ['Guia_ISO_27037_Resumo.pdf'],
            comments: []
          }
        ]
      }
    ]
  },
  {
    id: 'crs-4',
    title: 'Inteligência Artificial Aplicada ao Direito',
    description: 'Utilize Engenharia de Prompts Jurídica, análise preditiva contratual, LLMs customizados privados e automação de peticionamento de forma ética, sem cometer alucinação jurídica.',
    category: 'direito-digital',
    level: 'Intermediário',
    instructor: {
      name: 'Dr. Gabriel Novais',
      role: 'Cofundador de Legaltech e Pesquisador de IA no Direito',
      avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=150&h=150',
      bio: 'Inovador na área de ciência de dados jurídicos, cria modelos de linguagem treinados exclusivamente com jurisprudência brasileira.'
    },
    duration: '38h - Workshop com Códigos e Prompts',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400',
    price: 1897,
    discountPrice: 1397,
    enrolledStudents: 1100,
    modules: [
      {
        id: 'crs-4-mod1',
        title: 'Módulo 1: Era dos LLMs no Cotidiano da Advocacia',
        lessons: [
          {
            id: 'crs-4-l1',
            title: '1.1 Engenharia de Prompts para Revisão e Geração de Contratos',
            duration: '19:40',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Como configurar restrições para IA focar em cláusulas abusivas ou brechas fiscais com alto índice de acerto.',
            resources: ['LexAcademy_Dicionario_de_Prompts.pdf'],
            comments: []
          }
        ]
      }
    ]
  }
];

export const MOCK_EXAMS: Exam[] = [
  {
    id: 'ex-101',
    courseId: 'crs-1',
    courseTitle: 'Introdução ao Direito Digital e Cibernético',
    title: 'Prova de Certificação: Direito Digital e Marco Civil',
    durationMinutes: 15,
    minScore: 70,
    questions: [
      {
        id: 'q1',
        text: 'Qual o pilar fundamental do Marco Civil da Internet que preconiza que todo pacote de dados deve ser tratado da mesma forma, sem distinção de conteúdo, origem, destino ou serviço?',
        options: [
          'Liberdade de Expressão Cibernética',
          'Neutralidade de Rede (Art. 9º da Lei 12.965/14)',
          'Consentimento Expresso e Prévio',
          'Responsabilidade Extracontratual dos Fornecedores'
        ],
        correctAnswerIndex: 1,
        legalBasis: 'Art. 9º da Lei nº 12.965/2014 (Marco Civil da Internet): O responsável pela transmissão, comutação ou roteamento tem o dever de tratar de forma isonômica quaisquer pacotes de dados.'
      },
      {
        id: 'q2',
        text: 'Sob a égide da Lei Carolina Dieckmann (Lei 12.737/12), o crime de invasão de dispositivo computacional exige para a sua consumação:',
        options: [
          'Apenas a conexão sem fio em rede pública do suspeito',
          'A posse física do equipamento alheio sem o conhecimento do dono',
          'A violação de um mecanismo de segurança com o fim de obter, adulterar ou destruir dados sem autorização tácita ou expressa',
          'O compartilhamento comercial de senhas roubadas em canais privados'
        ],
        correctAnswerIndex: 2,
        legalBasis: 'Art. 154-A do Código Penal: Invadir dispositivo informático alheio, mediante violação indevida de mecanismo de segurança e com o fim de obter, adulterar ou destruir dados.'
      },
      {
        id: 'q3',
        text: 'De acordo com o Marco Civil da Internet, qual o prazo geral de guarda obrigatoria de registros de conexão (IPs) por parte de provedores de acesso à internet, sob sigilo?',
        options: [
          '6 meses de guarda',
          '1 ano (12 meses) de guarda',
          '5 anos de guarda para fins tributários',
          'Não há obrigatoriedade de armazenamento'
        ],
        correctAnswerIndex: 1,
        legalBasis: 'Art. 13 da Lei nº 12.965/2014: Na provisão de conexão à internet, cabe ao administrador de sistema autônomo o dever de manter os registros de conexão pelo prazo de 1 ano.'
      }
    ]
  },
  {
    id: 'ex-102',
    courseId: 'crs-2',
    courseTitle: 'LGPD para Advogados e DPOs (Privacidade na Prática)',
    title: 'Exame Final: Governança de Proteção de Dados',
    durationMinutes: 20,
    minScore: 80,
    questions: [
      {
        id: 'q4',
        text: 'Qual a base legal que permite o tratamento de dados pessoais para finalidades legítimas do controlador ou de terceiros, exceto quando prevalecerem direitos e liberdades fundamentais do titular?',
        options: [
          'Consentimento Expresso',
          'Cumprimento de Obrigação Legal',
          'Legítimo Interesse (LIA)',
          'Execução de Políticas Públicas'
        ],
        correctAnswerIndex: 2,
        legalBasis: 'Art. 7º, IX da Lei nº 13.709/2018 (LGPD). O Legítimo Interesse fundamenta o tratamento quando não houver prejuízo aos direitos básicos do titular de dados.'
      },
      {
        id: 'q5',
        text: 'Empresas de pequeno porte e startups possuem prazos e obrigações simplificadas na LGPD segundo a Resolução nº 2/2022 da ANPD. Qual item é flexibilizado para elas?',
        options: [
          'Isenção total de qualquer nível de privacidade no tratamento',
          'Dispensa da indicação obrigatória do Encarregado de Proteção de Dados (DPO) sob certas condições',
          'Livre tráfego de dados sensíveis internacionais em redes públicas',
          'Nenhuma flexibilização administrativa é realizada'
        ],
        correctAnswerIndex: 1,
        legalBasis: 'Resolução CD/ANPD nº 2, de 27 de janeiro de 2022: os agentes de tratamento de pequeno porte não são obrigados a indicar o encarregado pelo tratamento de dados pessoais (DPO).'
      }
    ]
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-101',
    courseId: 'crs-1',
    courseTitle: 'Introdução ao Direito Digital e Cibernético',
    studentName: 'Dr. Lucas Ribeiro',
    issueDate: '24/04/2026',
    credentialCode: 'LEX-9981-DGC2',
    hours: '32h'
  }
];

export const MOCK_NOTIFICATIONS = [
  { id: 'n1', text: 'Novo Ofício-Circular ANPD: Regras de Cookies Publicadas.', type: 'alert', date: 'Hoje às 09:30' },
  { id: 'n2', text: 'Sua prova do curso de Direito Digital foi revisada e aprobada.', type: 'system', date: 'Ontem às 14:15' },
  { id: 'n3', text: 'Dra. Helena Mendes respondeu seu comentário.', type: 'message', date: 'Há 2 dias' }
];

export const FINANCIAL_METRICS: FinancialMetric[] = [
  { month: 'Dez/25', vendas: 45, receita: 19800 },
  { month: 'Jan/26', vendas: 58, receita: 25400 },
  { month: 'Fev/26', vendas: 89, receita: 38200 },
  { month: 'Mar/26', vendas: 110, receita: 49500 },
  { month: 'Abr/26', vendas: 145, receita: 62000 },
  { month: 'Mai/26', vendas: 180, receita: 78500 }
];

import { Tutor } from '../types';

export const INITIAL_TUTORS: Tutor[] = [
  {
    id: 'tut-1',
    name: 'Prof. Dr. Roberto Fragoso',
    email: 'roberto.fragoso@lexlaw.com.br',
    phone: '(11) 98765-4321',
    cpf: '123.456.789-00',
    bio: 'Pós-Doutor em Direito Digital pela USP. Ex-auditor da ANPD e autor de livros fundamentais sobre LGPD e inteligência artificial aplicada ao contencioso.',
    specialty: 'Direito Digital',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150',
    status: 'active',
    lastAccess: '25/05/2026 - 11:42',
    courses: ['crs-1'],
    permissions: {
      createLesson: true,
      editOwnLesson: true,
      uploadPdf: true,
      uploadSlides: true,
      createExercise: true,
      createExam: true,
      replyComments: true,
      viewStudentDoubts: true,
      viewStudentProgress: true
    },
    materialsCount: 14,
    lessonsCount: 8
  },
  {
    id: 'tut-2',
    name: 'Dra. Helena Mendes',
    email: 'helena.mendes@lexlaw.com.br',
    phone: '(21) 99122-3344',
    cpf: '234.567.890-11',
    bio: 'Especialista em Compliance Empresarial e DPO certificada internacionalmente pela EXIN. Atua na estruturação de programas de conformidade e governança de dados em healthtechs.',
    specialty: 'Compliance & DPO',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150',
    status: 'active',
    lastAccess: '24/05/2026 - 18:15',
    courses: ['crs-2'],
    permissions: {
      createLesson: true,
      editOwnLesson: true,
      uploadPdf: true,
      uploadSlides: true,
      createExercise: true,
      createExam: true,
      replyComments: true,
      viewStudentDoubts: true,
      viewStudentProgress: true
    },
    materialsCount: 9,
    lessonsCount: 12
  },
  {
    id: 'tut-3',
    name: 'Dr. Carlos Neves',
    email: 'carlos.neves@cyberforensics.org',
    phone: '(31) 97711-2233',
    cpf: '345.678.901-22',
    bio: 'Perito computacional forense e engenheiro de segurança cibernética. Atua em investigações digitais complexas e vazamento de segredos industriais.',
    specialty: 'Cibersegurança Forense',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150',
    status: 'pending',
    lastAccess: 'Sem acessos',
    courses: [],
    permissions: {
      createLesson: true,
      editOwnLesson: true,
      uploadPdf: true,
      uploadSlides: false,
      createExercise: true,
      createExam: false,
      replyComments: true,
      viewStudentDoubts: true,
      viewStudentProgress: false
    },
    materialsCount: 0,
    lessonsCount: 0
  }
];
