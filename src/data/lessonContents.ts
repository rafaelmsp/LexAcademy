export interface RichBlock {
  type: 'title' | 'subtitle' | 'paragraph' | 'highlight' | 'citation' | 'observation' | 'table' | 'list' | 'legalCode' | 'jurisprudence' | 'image' | 'infographic' | 'flowchart' | 'attention';
  content?: string;
  titleVal?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  imageUrl?: string;
  flowSteps?: { title: string; desc: string; active?: boolean }[];
  infoPoints?: { label: string; value: string; desc?: string }[];
}

export interface LessonExercise {
  id: string;
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
  legalBasis: string;
}

export interface ClassMaterial {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'slides' | 'sheet' | 'flowchart' | 'infographic' | 'link';
  size?: string;
  description: string;
  previewContent?: string; // High-fidelity textual preview
}

export const LESSONS_RICH_DATA: Record<string, {
  article: RichBlock[];
  exercises: LessonExercise[];
  materials: ClassMaterial[];
}> = {
  'crs-1-l1': {
    article: [
      {
        type: 'title',
        content: 'Evolução Histórica da Internet e da Regulamentação Jurídica'
      },
      {
        type: 'paragraph',
        content: 'A sociedade contemporânea vivenciou, na última década, uma revolução conceitual sem paralelos históricos. A transição do meio físico para as redes virtuais de comunicação não apenas alterou os modos de produção econômica, mas tensionou de forma definitiva os limites das categorias jurídicas clássicas. O direito civil de propriedade, a noção de responsabilidade por danos de terceiros e a própria soberania estatal sobre territórios geográficos precisaram ser redimensionados perante o tráfego globalizado de bits.'
      },
      {
        type: 'highlight',
        content: '“A rede mundial de computadores surge sem uma governança jurídica centralizada. O ideal libertário dos pioneiros da internet preconizava uma auto-regulamentação absoluta — que se demonstrou insuficiente à medida que a esfera econômica invadiu a grande rede.”'
      },
      {
        type: 'subtitle',
        content: 'Os Três Marcos da Evolução Regulatória Virtual'
      },
      {
        type: 'paragraph',
        content: 'Podemos fracionar o processo histórico de recepção do fenômeno tecnológico pelo Poder Judiciário em três momentos estruturais:'
      },
      {
        type: 'flowchart',
        titleVal: 'Linha Temporal do Desenvolvimento Regulatório',
        flowSteps: [
          { title: '1. Período Pragmático', desc: 'Jurisprudência aplicada por analogia de leis clássicas de imprensa e do Código Civil de 1916.' },
          { title: '2. Era Consolidada (Marco Civil)', desc: 'Consagração internacional do Marco Civil da Internet (Lei 12.965/14), limitando a responsabilidade de servidores.' },
          { title: '3. Hiperregulamentação', desc: 'Inicia com a LGPD e expande-se para marcos de Inteligência Artificial, Sandbox de dados e segurança sistêmica.' }
        ]
      },
      {
        type: 'subtitle',
        content: 'Conflitos Iniciais e Responsabilidade Civil Objetiva'
      },
      {
        type: 'paragraph',
        content: 'Antes da implementação de leis específicas, os tribunais brasileiros sofriam de profunda oscilação. Para decidir crimes contra a honra ou violação de patentes ocorridos na web, aplicava-se cegamente o Código Civil ou disposições de imprensa de 1967. O resultado prático era a insegurança regulatória e a responsabilização contumaz de provedores pelo simples armazenamento de conteúdos gerados por terceiros.'
      },
      {
        type: 'jurisprudence',
        titleVal: 'Precedente Histórico - REsp n. 1.193.059/SP',
        content: '“O provedor de busca de informações que não organiza, não endossa e não hospeda o conteúdo pesquisado não pode ser responsabilizado civilmente pelo teor dos resultados apresentados.” (Rel. Min. Nancy Andrighi, julgado em 07/04/2011, DJe 09/05/2011).'
      },
      {
        type: 'legalCode',
        titleVal: 'Marco Civil da Internet - Lei 12.965/2014',
        content: 'Art. 3º A disciplina do uso da internet no Brasil tem como princípios:\nI - a garantia da liberdade de expressão, comunicação e manifestação de pensamento, nos termos da Constituição Federal;\nII - a proteção da privacidade;\nIII - a proteção dos dados pessoais, na forma da lei;\nIV - a preservação da neutralidade da rede.'
      },
      {
        type: 'table',
        headers: ['Período Histórico', 'Tecnologia Dominante', 'Tratamento Jurídico', 'Nível de Risco'],
        rows: [
          ['Anos 1990 (Web 1.0)', 'Mural Estático, E-mails simples', 'Analogia pura', 'Baixo'],
          ['Anos 2000 (Web 2.0)', 'Redes Sociais, Fóruns públicos', 'Surgimento da Jurisprudência Provedora', 'Médio'],
          ['Pós-2014 (Web 3.0)', 'Big Data, Cloud Computing', 'Marco Civil, LGPD e ANPD', 'Crítico']
        ]
      },
      {
        type: 'attention',
        titleVal: 'Ponto de Alerta Doutrinário',
        content: 'Não confunda a responsabilidade civil do provedor de acesso (que mantêm a infraestrutura de rede) com a responsabilidade do provedor de aplicação (que oferece as redes de redes sociais, comércio eletrônico, etc.). A imunidade do Artigo 19 do Marco Civil aplica-se especificamente aos provedores de aplicação.'
      },
      {
        type: 'infographic',
        titleVal: 'Arquitetura de Atribuição de Responsabilidades em Meio Digital',
        infoPoints: [
          { label: 'Provedor de Conexão', value: 'Imunidade Absoluta', desc: 'Atua puramente no transporte de pacotes IPs. Zero dever de remoção de conteúdos ilegais.' },
          { label: 'Provedor de Aplicação', value: 'Notificação Judicial Prévia', desc: 'Regra geral exige ordem jurídica explícita, sob pena de censura extrajudicial sistemática.' },
          { label: 'Exceções Específicas', value: 'Moderação Imediata', desc: 'Casos envolvendo nudez consentida ou direitos intelectuais possuem ritos específicos fora do Art. 19.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'crs-1-l1-ex1',
        question: 'Qual era o principal gargalo jurisdicional do Brasil no meio cibernético antes da promulgação do Marco Civil da Internet?',
        options: [
          'A falta de cabos de fibra óptica intercontinentais vinculados aos tribunais regionais.',
          'A extrema instabilidade de decisões, que frequentemente responsabilizavam provedores de serviços pelo mero tráfego de conteúdo gerado por terceiros.',
          'O encarecimento das taxas de telecomunicação cobradas pelo Ministério Público.',
          'A exigência de assinatura com certificado físico em formato em papel para todo e-mail enviado.'
        ],
        correctIdx: 1,
        explanation: 'Antes do Marco Civil, as decisões vacilavam intensamente. Ora os provedores de aplicação eram considerados objetivamente responsáveis de forma solidária pelos abusos dos usuários, ora eram isentos, gerando severa insegurança jurídica e travando investimentos tecnológicos.',
        legalBasis: 'Evolução Doutrinária e Jurisprudência pré-2014.'
      },
      {
        id: 'crs-1-l1-ex2',
        question: 'Qual marco regulatório representou a consolidação jurídica dos direitos civis garantidos para navegantes no Brasil civilizado?',
        options: [
          'O Código de Defesa do Consumidor, na seção de vendas eletrônicas internacionais.',
          'A Lei Carolina Dieckmann, regulando apenas o aspecto mercantil.',
          'O Marco Civil da Internet (Lei nº 12.965/2014), atuando como verdadeira Constituição da Internet no Brasil.',
          'O Decreto-Lei de 1940 sobre segredos postais da república.'
        ],
        correctIdx: 2,
        explanation: 'O Marco Civil da Internet de 2014 estabeleceu direitos, garantias, devedores e a definição precisa de neutralidade de rede, privacidade e bases para o posterior desenvolvimento da LGPD.',
        legalBasis: 'Artigo 1º, 2º e 3º da Lei nº 12.965/2014.'
      }
    ],
    materials: [
      {
        id: 'crs1-l1-mat1',
        name: 'Dossie_Historico_Regulacao_Brasil.pdf',
        type: 'pdf',
        size: '2.4 MB',
        description: 'Compilado técnico de 45 páginas apresentando todos os pareceres do Ministério da Justiça durante o desenvolvimento e consulta pública do Marco Civil.',
        previewContent: '--- RESUMO EXECUTIVO [DOSSIÊ TÉCNICO] ---\nTema: História da Legislação de Internet no Brasil\nPeríodo Abrangido: 1995-2014.\n\nPrincipais tópicos abordados:\n- Comitê Gestor da Internet no Brasil (CGI.br) e o Decálogo de Princípios da Internet de 2009;\n- Consulta pública do Ministério da Justiça e as divergências com operadoras de telecomunicações;\n- O impacto das deliberações sobre a Neutralidade da Rede.'
      },
      {
        id: 'crs1-l1-mat2',
        name: 'Slides_Aula_Evolucao_Historica.pdf',
        type: 'slides',
        size: '4.8 MB',
        description: 'Conjunto completo de 18 slides com gráficos didáticos sobre a expansão regulatória.',
        previewContent: 'Visualização dos Slides:\nSlide 1: Capa - Fundamentos Históricos\nSlide 2: A Crise do REsp 1.193.059/SP e a virada doutrinária\nSlide 3: Ritos de Notificação e Retirada de Conteúdo do Ar\nSlide 4: Comparativo EUA (DMCA) vs. Brasil (Marco Civil)'
      },
      {
        id: 'crs1-l1-mat3',
        name: 'Infografico_Linha_Tempo_Regulatoria.png',
        type: 'infographic',
        size: '1.2 MB',
        description: 'Infográfico vetorial de alta definição contendo a representação visual dos avanços de 1995 até o presente.',
        previewContent: 'INFOGRÁFICO INTERATIVO:\n- 1995: Portaria Interministerial nº 147 (Primeiro Ato Regulatório da Internet)\n- 2001: Primeira Medida Provisória das Assinaturas Digitais (Voz aos Certificados ICP-Brasil)\n- 2012: Inclusão do Artigo 154-A no Código Penal Nacional\n- 2014: Promulgação da Lei do Marco Civil da Internet\n- 2018: Promulgação da LGPD'
      }
    ]
  },
  'crs-1-l2': {
    article: [
      {
        type: 'title',
        content: 'Princípios e Garantias do Marco Civil da Internet'
      },
      {
        type: 'paragraph',
        content: 'A Lei nº 12.965/2014 marcou o cenário legislativo mundial ao estruturar as premissas constitucionais de liberdade e circulação dentro da rede de computadores. Trata-se de uma verdadeira "magna carta" virtual, referenciada internacionalmente por estabelecer barreiras protetivas contra a ingerência estatal e privada de pacotes.'
      },
      {
        type: 'subtitle',
        content: 'O Pilar Sólido da Neutralidade de Rede (Art. 9º)'
      },
      {
        type: 'paragraph',
        content: 'O princípio mais combatido em esferas governamentais e empresariais foi a Neutralidade da Rede. Esse postulado prevê que toda a infraestrutura física de cabos de transmissão deve ser cega ao tráfego de dados. Provedores de internet não podem discriminar conexões ou ajustar a velocidade conforme a natureza dos pacotes transmitidos (por exemplo, reduzir deliberadamente a velocidade de streaming de vídeo para beneficiar serviços concorrentes).'
      },
      {
        type: 'attention',
        titleVal: 'Exceções Regulamentares para Quebra da Neutralidade',
        content: 'A quebra da neutralidade da rede é expressamente excepcionalizada pelo regulamento nos casos de:\n1. Requisitos técnicos urgentes e indispensáveis (gerenciamento de congestionamento extremo de rotas).\n2. Priorização de serviços de emergência (notificações do Corpo de Bombeiros ou Defesas Civis estaduais).'
      },
      {
        type: 'legalCode',
        titleVal: 'O Eixo Protetor sobre Guarda de Registros (Arts. 13 e 15)',
        content: 'Os prazos de armazenamento obrigatório de registros de conexão e de dados de aplicações são peremptórios e intransponíveis:\n\n- Provedor de CONEXÃO: Dever de guarda por 1 ano (12 meses).\n- Provedor de APLICAÇÃO: Dever de guarda por 6 meses (se o estabelecimento for empresarial).'
      },
      {
        type: 'jurisprudence',
        titleVal: 'STJ - Sigilo e Identificação IP de Usuário Praticando Fraudes',
        content: '“A fornecedora de aplicação de internet possui o dever de manter o registro de acessos, bem como o IP de origem vinculado à conta infringente, por período não inferior a 6 meses sob sigilo.” (REsp 1.890.344/RS).'
      },
      {
        type: 'flowchart',
        titleVal: 'Procedimento Prático de Quebra de Sigilo de Dados',
        flowSteps: [
          { title: 'Passo 1: Investigação Oficial', desc: 'Identificação de práticas delituosas em fóruns virtuais.' },
          { title: 'Passo 2: Ordem Judicial de Identificação', desc: 'Juiz expede mandado requisitando que o provedor de aplicação forneça o endereço IP e a porta lógica.' },
          { title: 'Passo 3: Ofício ao Provedor de Conexão', desc: 'A operadora de telefonia que detém a concessão informa em até 24h os dados cadastrais do assinante físico titular daquele IP.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'crs-1-l2-ex1',
        question: 'Segundo o Art. 13 do Marco Civil da Internet, qual o prazo de guarda dos registros de conexão (IPS) pelos Provedores de Acesso?',
        options: [
          '3 meses constitutivos sob sigilo.',
          '6 meses não prorrogáveis.',
          '1 ano (12 meses).',
          '5 anos para processos contábeis judiciais.'
        ],
        correctIdx: 2,
        explanation: 'Os provedores de conexão (como grandes empresas de telecomunicação) devem guardar os logs de conexões pelo prazo de 1 ano, enquanto os provedores de aplicação devem fazê-lo em 6 meses.',
        legalBasis: 'Artigo 13 da Lei nº 12.965/2014.'
      }
    ],
    materials: [
      {
        id: 'crs1-l2-mat1',
        name: 'Guia_Pratico_Neutralidade_Rede.pdf',
        type: 'pdf',
        size: '1.9 MB',
        description: 'Aspectos técnicos da ANATEL explicando o controle de pacotes e o que o provedor não pode fazer no tráfego.',
        previewContent: 'Este guia normativo detalha as práticas recomendadas para auditoria de tráfego de dados cibernéticos, respeitando a isonomia legal.'
      }
    ]
  },
  'crs-2-l1': {
    article: [
      {
        type: 'title',
        content: 'Definições Estruturais da LGPD: Dado Pessoal, Sensível e Anonimizado'
      },
      {
        type: 'paragraph',
        content: 'A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) introduziu no ordenamento jurídico brasileiro conceitos indispensáveis para desenhar estratégias contratuais de conformidade.'
      },
      {
        type: 'subtitle',
        content: 'Conceito Expandido de Dado Pessoal (Art. 5º, I)'
      },
      {
        type: 'paragraph',
        content: 'Para a LGPD, dado pessoal não é somente aquilo que identifica de imediato uma pessoa (como Nome, RG, CPF ou Foto do Rosto). A lei abarca no conceito qualquer elemento informativo que, se cruzado em banco de dados, torne um indivíduo identificável. O endereço de IP utilizado em casa, as coordenadas geográficas de um aparelho celular, a geolocalização e o histórico de compras em farmácias encaixam-se nessa definição abrangente.'
      },
      {
        type: 'highlight',
        content: '“A distinção fundamental assenta na identificabilidade. Se o titular pode ser deduzido e pinçado em uma massa de indivíduos através daquele bit de informação, trata-se de dado pessoal sob amparo de direitos civis.”'
      },
      {
        type: 'subtitle',
        content: 'Dados Pessoais Sensíveis e Categorias Específicas'
      },
      {
        type: 'paragraph',
        content: 'O legislador identificou certas esferas da privacidade humana que carregam altíssimo potencial discriminatório. Diante disso, definiu e enquadrou estes bits sob tratamento rígido, com bases legais altamente restritivas.'
      },
      {
        type: 'legalCode',
        titleVal: 'Art. 5º, II da LGPD - Dados Sensíveis',
        content: 'Dado pessoal sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural.'
      },
      {
        type: 'table',
        headers: ['Tipo de Dado', 'Definição Legal', 'Grau de Rigor Base Legal', 'Exemplo Prático'],
        rows: [
          ['Dado Comum', 'Identifica de forma direta ou presumida', 'Médio (Qualquer das 10 bases legais)', 'CPF, RG, E-mail, IP'],
          ['Dado Sensível', 'Possui perigo de segregação/discriminação', 'Altíssimo (Consentimento ou Tutela Saúde)', 'Tipo Sanguíneo, Opção de Voto, Biometria'],
          ['Dado Anonimizado', 'Não é possível rastrear o titular original', 'Isento (Fora das amarras da LGPD)', 'Métricas demográficas agregadas de mercado']
        ]
      },
      {
        type: 'attention',
        titleVal: 'Processo de Diferenciação: Pseudonimizado vs Anonimizado',
        content: 'Cuidado! A pseudonimização é transitória e reversível por meio de chaves auxiliares segregadas. Por isso, os dados pseudonimizados continuam sendo considerados dados pessoais comuns protegidos pela LGPD.'
      }
    ],
    exercises: [
      {
        id: 'crs-2-l1-ex1',
        question: 'Em um exame da OAB ou diagnóstico de compliance, qual dado a seguir NÃO se qualifica como dado de caráter sensível, embora as pessoas comumente acreditem que seja?',
        options: [
          'A biometria do rosto para login.',
          'O histórico de recolhimento de impostos corporativos recolhidos por pessoa natural jurídica fictícia.',
          'A filiação a sindicatos de categoria estudantil.',
          'As convicções espirituais declaradas.'
        ],
        correctIdx: 1,
        explanation: 'Histórico de recolhimento de impostos e salários corporativos representam dados patrimoniais/financeiros íntimos, mas não entram na lista expressa e taxativa de dados sensíveis da LGPD.',
        legalBasis: 'Artigo 5º, Inciso II da LGPD.'
      }
    ],
    materials: [
      {
        id: 'crs2-l1-mat1',
        name: 'Guia_ANPD_Anonimizacao_Estudos_Casos.pdf',
        type: 'pdf',
        size: '1.7 MB',
        description: 'Diretrizes oficiais brasileiras sobre o uso de hashing, mascaramento e segurança técnica contra reidentificação.',
        previewContent: '--- GUIA OFICIAL ANPD ---\nTema: Técnicas aceitas de anonimização e risco de ataque de re-identificação em bases públicas.'
      }
    ]
  },
  'crs-2-l2': {
    article: [
      {
        type: 'title',
        content: 'As 10 Bases Legais para Tratamento de Dados Pessoais'
      },
      {
        type: 'paragraph',
        content: 'O tratamento de dados pessoais necessita obrigatoriamente de um fundamento lícito dentre os taxativamente previstos no artigo 7º da LGPD. Sem isso, qualquer coleta, processamento ou descarte torna-se nulo, passível de multas milionárias da ANPD.'
      },
      {
        type: 'subtitle',
        content: 'A Tríade dos Melhores Fundamentos Operacionais'
      },
      {
        type: 'flowchart',
        titleVal: 'Análise Hierárquica para Escolha de Base Legal',
        flowSteps: [
          { title: '1. Investigar Obrigação Legal', desc: 'A empresa é obrigada por lei a guardar esse dado? Se sim, adote Obrigação Legal (ex: RFB).' },
          { title: '2. Execução Contratual', desc: 'O dado é indispensável para fornecer o produto contratado pelo usuário? Se sim, utilize Execução de Contrato.' },
          { title: '3. Legítimo Interesse', desc: 'Finalidades extras de marketing ou prevenção a fraude. Requer o preenchimento de teste de proporcionalidade (LIA).' }
        ]
      },
      {
        type: 'jurisprudence',
        titleVal: 'Primeiro Grande Acórdão de Multa ANPD - Caso Telemarketing',
        content: '“O tratamento sistemático de dados para fins mercantis sem consentimento ou LIA validamente demonstrado configura excesso de tratamento, violando o princípio da boa-fé objetiva.” (Julgamento Administrativo ANPD nº 001/2023).'
      }
    ],
    exercises: [
      {
        id: 'crs-2-l2-ex1',
        question: 'Para o disparo de e-mails institucionais adicionais não cruciais de divulgação ao consumidor do software, qual base legal é mais recomendada se preenchido o teste LIA de balanço?',
        options: [
          'Cumprimento de Obrigação Fiscal.',
          'Legítimo Interesse do Controlador.',
          'Garantia da Prevenção à Fraude.',
          'Tutela da Saúde e Pesquisa Médica.'
        ],
        correctIdx: 1,
        explanation: 'O Legítimo Interesse é a base legal adequada para finalidades de atração de mercado e marketing, desde que passe pelo teste de proporcionalidade do LIA, garantindo que o consumidor saiba e possa desinscrever.',
        legalBasis: 'Art. 7º, Inciso IX da Lei nº 13.709/2018.'
      }
    ],
    materials: [
      {
        id: 'crs2-l2-mat1',
        name: 'Template_Lia_Relatorio_LegitimoInteresse.docx',
        type: 'docx',
        size: '520 KB',
        description: 'Modelo de documento de teste oficial exigido em auditorias regulatórias para apoiar o uso do legítimo interesse.',
        previewContent: 'DIRETRIZES DO RELATÓRIO DO LEGÍTIMO INTERESSE (LIA):\nSeção 1: Legitimidade do Interesse pretendido pelo controlador\nSeção 2: Teste de Necessidade do tratamento de dados coletados\nSeção 3: Teste de Balanceamento face aos direitos civis e fundamentais do titular'
      }
    ]
  }
};
