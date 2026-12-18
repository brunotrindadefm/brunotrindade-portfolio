export type Locale = 'pt' | 'en';
export type Theme = 'dark' | 'light';
export type PipelineStageId =
  | 'android'
  | 'webhook'
  | 'parser'
  | 'postgres'
  | 'pwa'
  | 'mcp';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: LocalizedText;
  isCurrent?: boolean;
  description: LocalizedText;
  stack: LocalizedText;
}

export interface PipelineStage {
  id: PipelineStageId;
  name: string;
  sub: LocalizedText;
  detailLabel: LocalizedText;
  detailText: LocalizedText;
}

export interface EducationEntry {
  id: string;
  title: LocalizedText;
  institution: string;
  period: string;
  note?: LocalizedText;
}

export interface StackLayer {
  id: string;
  label: LocalizedText;
  items: LocalizedText;
}

export const PORTFOLIO_LAST_UPDATED = '2026-12-18';

export const KASHI_MCP = {
  repoUrl: 'https://github.com/brunotrindadefm/kashi-mcp',
  liveUrl: 'https://kashi-mcp.vercel.app',
} as const;

export const KASHI_DEMO_MEDIA = {
  webmPath: '/media/kashi-demo.webm',
  mp4Path: '/media/kashi-demo.mp4',
  posterPath: '/media/kashi-demo-poster.webp',
  width: 1440,
  height: 900,
  durationSeconds: 25,
} as const;

export const PROFILE = {
  name: 'Bruno Trindade',
  role: 'Product Engineer',
  company: 'Morada.ai',
  email: 'bruno.trindadefm@gmail.com',
  githubUrl: 'https://github.com/brunotrindadefm',
  linkedinUrl: 'https://www.linkedin.com/in/brunotrindadefm',
  cvPath: '/CV_BrunoTrindade.pdf',
  location: {
    city: 'Belo Horizonte',
    country: {
      pt: 'Brasil',
      en: 'Brazil',
    },
    timezone: 'GMT-3',
    display: {
      pt: 'Belo Horizonte, Brasil (GMT-3)',
      en: 'Belo Horizonte, Brazil (GMT-3)',
    },
    footer: {
      pt: 'Bruno Trindade, Belo Horizonte (GMT-3)',
      en: 'Bruno Trindade, Belo Horizonte (GMT-3)',
    },
  },
} as const;

export const UI_COPY: Record<
  Locale,
  {
    pageTitle: string;
    metaDescription: string;
    skipToContent: string;
    langGroupLabel: string;
    themeToLight: string;
    themeToDark: string;
    heroTitle: string;
    heroSubtitle: string;
    copyEmail: string;
    copied: string;
    githubAria: string;
    linkedinAria: string;
    cvTitle: string;
    cvAria: string;
    emailCopiedAnnouncement: string;
    secExperience: string;
    secProjects: string;
    projectsSubtitle: string;
    projectsCount: string;
    projKashiTag: string;
    projKashiStatus: string;
    projKashiDesc: string;
    projKashiStack: string;
    kashiMcpRepoLabel: string;
    kashiMcpRepoAria: string;
    kashiMcpLiveLabel: string;
    kashiMcpLiveAria: string;
    kashiDemoRegionLabel: string;
    kashiDemoCaption: string;
    kashiDemoPlay: string;
    kashiDemoPause: string;
    kashiDemoPlayAria: string;
    kashiDemoPauseAria: string;
    kashiDemoExpand: string;
    kashiDemoExpandAria: string;
    kashiDemoVideoLabel: string;
    kashiDemoFallback: string;
    kashiDemoModalTitle: string;
    kashiDemoModalSubtitle: string;
    kashiDemoModalCloseAria: string;
    pipelineRegionLabel: string;
    pipelineTrackLabel: string;
    pipelineTitle: string;
    pipelineHint: string;
    projClinicaTag: string;
    projClinicaDesc: string;
    projClinicaStack: string;
    secFocus: string;
    labelCurrentFocus: string;
    focusDesc: string;
    llmsFocusSummary: string;
    labelEducation: string;
    labelStack: string;
    llmsSubtitle: string;
    copyMarkdown: string;
    openRawLlms: string;
    openRawLlmsAria: string;
    closeLlmsLabel: string;
    llmsPreviewLabel: string;
    markdownCopiedAnnouncement: string;
  }
> = {
  pt: {
    pageTitle: 'Bruno Trindade — Product Engineer',
    metaDescription:
      'Product Engineer na Morada.ai construindo produtos web e sistemas orientados a IA a partir de Belo Horizonte, Brasil.',
    skipToContent: 'Pular para o conteúdo',
    langGroupLabel: 'Selecionar idioma',
    themeToLight: 'Alternar para tema claro',
    themeToDark: 'Alternar para tema escuro',
    heroTitle:
      'Product Engineer na Morada.ai, construindo produtos web e sistemas orientados a IA.',
    heroSubtitle:
      'Conecto engenharia full-stack em produção ao desenvolvimento nativo com IA — atuando diariamente com Context Engineering, orquestração de agentes, MCPs, tools, skills e Harness Engineering.',
    copyEmail: 'Copiar e-mail',
    copied: 'Copiado',
    githubAria: 'GitHub (abre em nova aba)',
    linkedinAria: 'LinkedIn (abre em nova aba)',
    cvTitle: 'Currículo (PDF)',
    cvAria: 'Currículo em PDF (abre em nova aba)',
    emailCopiedAnnouncement:
      'E-mail bruno.trindadefm@gmail.com copiado para a área de transferência.',
    secExperience: 'Experiência',
    secProjects: 'Projetos',
    projectsSubtitle:
      'Produto autoral em uso diário e participação técnica em plataforma full-stack.',
    projectsCount: '2 projetos',
    projKashiTag: 'Uso pessoal',
    projKashiStatus: 'Em produção',
    projKashiDesc:
      'Sistema de gestão financeira pessoal em uso diário: captura automática via app Android em Kotlin (NotificationListener, WorkManager offline e Android Keystore AES-256-GCM), PWA em Next.js e TypeScript, Supabase PostgreSQL com RLS, reconciliação OFX/CSV/XLSX e o servidor open-source kashi-mcp para assistentes de IA gerarem relatórios financeiros, analisarem gastos e recorrências e apoiarem a conciliação.',
    projKashiStack:
      'Kotlin (Android), Next.js, TypeScript, Supabase PostgreSQL (RLS), MCP, OAuth 2.1, OFX/CSV/XLSX',
    kashiMcpRepoLabel: 'GitHub · kashi-mcp',
    kashiMcpRepoAria: 'Repositório kashi-mcp no GitHub (abre em nova aba)',
    kashiMcpLiveLabel: 'Servidor MCP',
    kashiMcpLiveAria: 'Servidor kashi-mcp ao vivo (abre em nova aba)',
    kashiDemoRegionLabel: 'Demonstração interativa do Kashi',
    kashiDemoCaption: 'Demo interativa · 25s · dados fictícios',
    kashiDemoPlay: 'Reproduzir',
    kashiDemoPause: 'Pausar',
    kashiDemoPlayAria: 'Reproduzir prévia do Kashi',
    kashiDemoPauseAria: 'Pausar prévia do Kashi',
    kashiDemoExpand: 'Expandir',
    kashiDemoExpandAria: 'Expandir vídeo de demonstração do Kashi',
    kashiDemoVideoLabel:
      'Vídeo de demonstração do aplicativo Kashi com dados fictícios',
    kashiDemoFallback:
      'Seu navegador não suporta a reprodução de vídeo HTML5.',
    kashiDemoModalTitle: 'Kashi — Demo do produto',
    kashiDemoModalSubtitle: 'Conta demo com dados sintéticos',
    kashiDemoModalCloseAria: 'Fechar demonstração do Kashi',
    pipelineRegionLabel: 'Arquitetura de dados do Kashi',
    pipelineTrackLabel: 'Etapas da pipeline do Kashi',
    pipelineTitle: 'Fluxo de captura, reconciliação e MCP',
    pipelineHint: 'Selecione uma etapa',
    projClinicaTag: 'Participação em projeto',
    projClinicaDesc:
      'Participação no desenvolvimento full-stack da plataforma, atuando com Java e Spring Boot no backend, Next.js e TypeScript na interface web e infraestrutura em nuvem.',
    projClinicaStack: 'Java, Spring Boot, Next.js, TypeScript, nuvem',
    secFocus: 'Atuação e base técnica',
    labelCurrentFocus: 'Foco atual',
    focusDesc:
      'Engenharia de produto, Context Engineering (gestão e compactação de contexto), design de tools e conectores, sistemas com agentes e AI-Native SDLC (AGENTS.md, specs e guardrails determinísticos de tipos, testes e CI).',
    llmsFocusSummary:
      'Engenharia de produto, Harness Engineering, Context Engineering (gestão e compactação de contexto), design de tools e conectores, MCP (Model Context Protocol), skills, orquestração de agentes (Orca) e AI-Native SDLC (AGENTS.md, specs e guardrails determinísticos de tipos, testes e CI)',
    labelEducation: 'Formação',
    labelStack: 'Core stack',
    llmsSubtitle:
      'Prévia do Markdown servido em /llms.txt e via Accept: text/markdown',
    copyMarkdown: 'Copiar Markdown',
    openRawLlms: 'Abrir /llms.txt',
    openRawLlmsAria: 'Abrir arquivo /llms.txt em nova aba',
    closeLlmsLabel: 'Fechar prévia de llms.txt',
    llmsPreviewLabel: 'Conteúdo Markdown de llms.txt',
    markdownCopiedAnnouncement:
      'Conteúdo de llms.txt copiado para a área de transferência.',
  },
  en: {
    pageTitle: 'Bruno Trindade — Product Engineer',
    metaDescription:
      'Product Engineer at Morada.ai building web products and AI-oriented systems from Belo Horizonte, Brazil.',
    skipToContent: 'Skip to content',
    langGroupLabel: 'Select language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    heroTitle:
      'Product Engineer at Morada.ai, building web products and AI-oriented systems.',
    heroSubtitle:
      'Bridging production full-stack engineering with AI-native development — working daily with Context Engineering, agent orchestration, MCPs, tools, skills, and Harness Engineering.',
    copyEmail: 'Copy email',
    copied: 'Copied',
    githubAria: 'GitHub (opens in a new tab)',
    linkedinAria: 'LinkedIn (opens in a new tab)',
    cvTitle: 'Resume (PDF)',
    cvAria: 'Resume PDF (opens in a new tab)',
    emailCopiedAnnouncement:
      'Email bruno.trindadefm@gmail.com copied to clipboard.',
    secExperience: 'Experience',
    secProjects: 'Projects',
    projectsSubtitle:
      'Self-built daily-driver product and full-stack platform contribution.',
    projectsCount: '2 projects',
    projKashiTag: 'Personal project',
    projKashiStatus: 'In production',
    projKashiDesc:
      'Personal finance system in daily use: automatic capture via a native Android app in Kotlin (NotificationListener, offline WorkManager, Android Keystore AES-256-GCM), a Next.js and TypeScript PWA, Supabase PostgreSQL with RLS, OFX/CSV/XLSX reconciliation, and the open-source kashi-mcp server so AI assistants can generate financial reports, analyze spending and recurring patterns, and assist with reconciliation.',
    projKashiStack:
      'Kotlin (Android), Next.js, TypeScript, Supabase PostgreSQL (RLS), MCP, OAuth 2.1, OFX/CSV/XLSX',
    kashiMcpRepoLabel: 'GitHub · kashi-mcp',
    kashiMcpRepoAria: 'kashi-mcp GitHub repository (opens in a new tab)',
    kashiMcpLiveLabel: 'Live MCP',
    kashiMcpLiveAria: 'Live kashi-mcp server (opens in a new tab)',
    kashiDemoRegionLabel: 'Interactive Kashi product demo',
    kashiDemoCaption: 'Interactive demo · 25s · synthetic data',
    kashiDemoPlay: 'Play',
    kashiDemoPause: 'Pause',
    kashiDemoPlayAria: 'Play Kashi preview',
    kashiDemoPauseAria: 'Pause Kashi preview',
    kashiDemoExpand: 'Expand',
    kashiDemoExpandAria: 'Expand Kashi product demo video',
    kashiDemoVideoLabel:
      'Kashi product demonstration video with synthetic data',
    kashiDemoFallback: 'Your browser does not support HTML5 video playback.',
    kashiDemoModalTitle: 'Kashi — Product demo',
    kashiDemoModalSubtitle: 'Demo account with synthetic data',
    kashiDemoModalCloseAria: 'Close Kashi product demo',
    pipelineRegionLabel: 'Kashi data architecture',
    pipelineTrackLabel: 'Kashi pipeline stages',
    pipelineTitle: 'Capture, reconciliation & MCP flow',
    pipelineHint: 'Select a stage',
    projClinicaTag: 'Project contribution',
    projClinicaDesc:
      'Contributed to full-stack development across a Java and Spring Boot backend, a Next.js and TypeScript web interface, and cloud infrastructure.',
    projClinicaStack: 'Java, Spring Boot, Next.js, TypeScript, cloud',
    secFocus: 'Background & stack',
    labelCurrentFocus: 'Current focus',
    focusDesc:
      'Product engineering, Context Engineering (context management and compaction), tool and connector design, agent-based systems, and AI-Native SDLC (AGENTS.md, specs, and deterministic type, test, and CI guardrails).',
    llmsFocusSummary:
      'Product engineering, Harness Engineering, Context Engineering (context management and compaction), tool and connector design, MCP (Model Context Protocol), skills, agent orchestration (Orca), and AI-Native SDLC (AGENTS.md, specs, and deterministic type, test, and CI guardrails)',
    labelEducation: 'Education',
    labelStack: 'Core stack',
    llmsSubtitle:
      'Preview of the Markdown served at /llms.txt and via Accept: text/markdown',
    copyMarkdown: 'Copy Markdown',
    openRawLlms: 'Open /llms.txt',
    openRawLlmsAria: 'Open raw /llms.txt file in a new tab',
    closeLlmsLabel: 'Close llms.txt preview',
    llmsPreviewLabel: 'llms.txt Markdown content',
    markdownCopiedAnnouncement: 'llms.txt content copied to clipboard.',
  },
};

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'morada-ai',
    company: 'Morada.ai',
    role: 'Product Engineer',
    isCurrent: true,
    period: {
      pt: 'Jul 2026 – Atual',
      en: 'Jul 2026 – Present',
    },
    description: {
      pt: 'Atuação de ponta a ponta em um novo produto — um harness construído para facilitar o fluxo do usuário, conectando integrações com sistemas externos via MCPs (Model Context Protocol), design de tools e conectores, skills, Context Engineering, orquestração com Orca e capacidades de IA, além de outras funcionalidades de produto.',
      en: 'End-to-end work on a new product — a harness built to streamline user workflows by connecting integrations with external systems via MCPs (Model Context Protocol), tool and connector design, skills, Context Engineering, Orca orchestration, and AI capabilities, alongside other product features.',
    },
    stack: {
      pt: 'Harness Engineering, Context Engineering, Tool/Connector Design, MCP, skills, Orca, AI-Native SDLC',
      en: 'Harness Engineering, Context Engineering, Tool/Connector Design, MCP, skills, Orca, AI-Native SDLC',
    },
  },
  {
    id: 'crm-educacional',
    company: 'CRM Educacional',
    role: 'Software Engineer',
    period: {
      pt: 'Mai 2025 – Mai 2026',
      en: 'May 2025 – May 2026',
    },
    description: {
      pt: 'Manutenção e evolução full-stack de sistemas corporativos em produção, garantindo estabilidade operacional, resolução de bugs e melhorias de performance, além da criação e sustentação de integrações entre sistemas e APIs.',
      en: 'Full-stack maintenance and evolution of production corporate systems, ensuring operational stability, bug resolution, and performance improvements alongside building and maintaining system-to-system API integrations.',
    },
    stack: {
      pt: 'C#, .NET Framework, SQL Server, JavaScript, jQuery, REST APIs',
      en: 'C#, .NET Framework, SQL Server, JavaScript, jQuery, REST APIs',
    },
  },
  {
    id: 'pris',
    company: 'Pris',
    role: 'Software Engineer',
    period: {
      pt: 'Out 2024 – Mar 2025',
      en: 'Oct 2024 – Mar 2025',
    },
    description: {
      pt: 'Desenvolvimento full-stack em plataforma web SaaS B2B corporativa, incluindo implementação de autenticação com Identity Provider (IdP), testes unitários com xUnit, modelagem de dados em SQL Server e rotinas de CI/CD no Azure DevOps.',
      en: 'Full-stack development on an enterprise B2B SaaS web platform, including Identity Provider (IdP) authentication services, xUnit unit testing, SQL Server data modeling, and Azure DevOps CI/CD routines.',
    },
    stack: {
      pt: 'C#, .NET, Angular, TypeScript, SQL Server, xUnit, IdP, Azure DevOps',
      en: 'C#, .NET, Angular, TypeScript, SQL Server, xUnit, IdP, Azure DevOps',
    },
  },
];

export const KASHI_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'android',
    name: 'Android',
    sub: { pt: 'Kotlin', en: 'Kotlin' },
    detailLabel: { pt: 'Android (Kotlin)', en: 'Android (Kotlin)' },
    detailText: {
      pt: 'NotificationListener captura notificações bancárias, enfileira offline com WorkManager e protege credenciais via Android Keystore (AES-256-GCM).',
      en: 'NotificationListener captures banking notifications, queues offline with WorkManager, and protects credentials via Android Keystore (AES-256-GCM).',
    },
  },
  {
    id: 'webhook',
    name: 'Webhook',
    sub: { pt: 'Seguro', en: 'Secure' },
    detailLabel: { pt: 'Webhook seguro', en: 'Secure webhook' },
    detailText: {
      pt: 'Ingestão autenticada com validação de integridade do payload e idempotência para impedir lançamentos duplicados em retentativas.',
      en: 'Authenticated ingestion endpoint with payload integrity checks and idempotency keys to prevent duplicates during offline retries.',
    },
  },
  {
    id: 'parser',
    name: 'Parser',
    sub: { pt: 'Classificador', en: 'Classifier' },
    detailLabel: { pt: 'Parser e Classificador', en: 'Parser & Classifier' },
    detailText: {
      pt: 'Normaliza valor, estabelecimento e meio de pagamento em tempo real e reconcilia importações de extratos OFX, CSV e XLSX.',
      en: 'Normalizes amount, merchant, and payment method in real time while reconciling imported OFX, CSV, and XLSX bank statements.',
    },
  },
  {
    id: 'postgres',
    name: 'Postgres',
    sub: { pt: 'RLS', en: 'RLS' },
    detailLabel: { pt: 'Postgres RLS', en: 'Postgres RLS' },
    detailText: {
      pt: 'Persistência relacional no Supabase PostgreSQL com Row Level Security forçado por usuário e histórico auditável de transações.',
      en: 'Relational persistence on Supabase PostgreSQL with strict per-user Row Level Security and an auditable transaction ledger.',
    },
  },
  {
    id: 'pwa',
    name: 'PWA',
    sub: { pt: 'Next.js', en: 'Next.js' },
    detailLabel: { pt: 'PWA (Next.js)', en: 'PWA (Next.js)' },
    detailText: {
      pt: 'Aplicação web instalável em Next.js e TypeScript desenhada para consulta diária rápida, categorização e fechamento mensal.',
      en: 'Installable Next.js and TypeScript web app designed for fast daily review, categorization, and monthly closing.',
    },
  },
  {
    id: 'mcp',
    name: 'MCP',
    sub: { pt: 'OAuth 2.1', en: 'OAuth 2.1' },
    detailLabel: {
      pt: 'Servidor MCP (kashi-mcp)',
      en: 'MCP Server (kashi-mcp)',
    },
    detailText: {
      pt: 'Servidor open-source (Streamable HTTP na Vercel + stdio local) com OAuth 2.1 (RFC 9728) delegado ao Supabase Auth e PostgreSQL RLS sem privilégios elevados. Expõe 6 tools (4 leitura, 2 escrita) e o resource kashi://categories para relatórios financeiros, análise de gastos/recorrências e conciliação segura com aprovação HMAC-SHA256 em duas etapas.',
      en: 'Open-source server (Streamable HTTP on Vercel + local stdio) with OAuth 2.1 (RFC 9728) delegated to Supabase Auth and zero-privilege PostgreSQL RLS. Exposes 6 tools (4 read, 2 write) and the kashi://categories resource for financial reports, spending/recurring insights, and safe reconciliation via stateless two-step HMAC-SHA256 write approval.',
    },
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'fumec',
    title: {
      pt: 'Ciência da Computação',
      en: 'Computer Science',
    },
    institution: 'Universidade FUMEC',
    period: '2024 – 2027',
  },
  {
    id: 'cna',
    title: {
      pt: 'Curso de Inglês',
      en: 'English Course',
    },
    institution: 'CNA',
    period: '2023 – 2024',
    note: {
      pt: 'Foco em leitura técnica e comunicação profissional.',
      en: 'Focus on technical reading and professional communication.',
    },
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'web',
    label: {
      pt: 'Produto e web',
      en: 'Product & web',
    },
    items: {
      pt: 'TypeScript, Next.js, Angular, JavaScript',
      en: 'TypeScript, Next.js, Angular, JavaScript',
    },
  },
  {
    id: 'backend',
    label: {
      pt: 'Backend e dados',
      en: 'Backend & data',
    },
    items: {
      pt: 'C#, .NET, Java, Spring Boot, PostgreSQL, SQL Server',
      en: 'C#, .NET, Java, Spring Boot, PostgreSQL, SQL Server',
    },
  },
  {
    id: 'agents',
    label: {
      pt: 'IA, agentes e mobile',
      en: 'AI, agents & mobile',
    },
    items: {
      pt: 'Context Engineering, MCP, tools, skills, Harness Engineering, AI-Native SDLC, Kotlin (Android), Azure DevOps',
      en: 'Context Engineering, MCP, tools, skills, Harness Engineering, AI-Native SDLC, Kotlin (Android), Azure DevOps',
    },
  },
];

function normalizeBaseUrl(siteUrl: string): string {
  return siteUrl.replace(/\/+$/, '');
}

export function getLlmsMarkdown(lang: Locale, siteUrl: string): string {
  const baseUrl = normalizeBaseUrl(siteUrl);
  const copy = UI_COPY[lang];
  const currentExp = EXPERIENCES[0];

  if (lang === 'en') {
    return [
      `# ${PROFILE.name}`,
      '',
      `> ${PROFILE.role} at ${PROFILE.company}, building web products and AI-oriented systems from ${PROFILE.location.display.en}.`,
      '',
      '## Overview',
      `- Current role: ${currentExp.role} at ${currentExp.company} (${currentExp.period.en})`,
      `- Location: ${PROFILE.location.display.en}`,
      `- Focus: ${copy.llmsFocusSummary}`,
      `- Education: B.Sc. in ${EDUCATION[0].title.en}, ${EDUCATION[0].institution} (${EDUCATION[0].period})`,
      `- Languages: ${EDUCATION[1].title.en}, ${EDUCATION[1].institution} (${EDUCATION[1].period}) — ${EDUCATION[1].note?.en ?? ''}`,
      '',
      '## Experience',
      ...EXPERIENCES.map(
        (exp) =>
          `- **${exp.company} — ${exp.role} (${exp.period.en})**: ${exp.description.en} (${exp.stack.en}).`,
      ),
      '',
      '## Projects',
      `- **Kashi** (${copy.projKashiTag}, ${copy.projKashiStatus.toLowerCase()}): ${copy.projKashiDesc} (${copy.projKashiStack}).`,
      `  - **kashi-mcp** (open-source MCP server): Streamable HTTP (${KASHI_MCP.liveUrl}) and local stdio transport with OAuth 2.1 (RFC 9728) delegated to Supabase Auth and zero-privilege PostgreSQL RLS. Exposes 6 tools (4 read, 2 write) plus \`kashi://categories\` for financial reports, spending/recurring analysis, and safe reconciliation with stateless two-step HMAC-SHA256 write approval (no destructive delete tool). Source: ${KASHI_MCP.repoUrl}`,
      `- **Clínica Fácil** (${copy.projClinicaTag}): ${copy.projClinicaDesc} (${copy.projClinicaStack}).`,
      '',
      '## Core Stack',
      ...STACK_LAYERS.map((layer) => `- ${layer.label.en}: ${layer.items.en}`),
      '',
      '## Contact & Links',
      `- Portfolio: ${baseUrl}`,
      `- Full Markdown: ${baseUrl}/index.md`,
      `- Email: ${PROFILE.email}`,
      `- GitHub: ${PROFILE.githubUrl}`,
      `- LinkedIn: ${PROFILE.linkedinUrl}`,
      `- Resume (PDF): ${baseUrl}${PROFILE.cvPath}`,
    ].join('\n');
  }

  return [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE.role} na ${PROFILE.company}, construindo produtos web e sistemas orientados a IA a partir de ${PROFILE.location.display.pt}.`,
    '',
    '## Resumo',
    `- Cargo atual: ${currentExp.role} na ${currentExp.company} (${currentExp.period.pt})`,
    `- Localização: ${PROFILE.location.display.pt}`,
    `- Foco: ${copy.llmsFocusSummary}`,
    `- Formação: ${EDUCATION[0].title.pt}, ${EDUCATION[0].institution} (${EDUCATION[0].period})`,
    `- Idiomas: ${EDUCATION[1].title.pt}, ${EDUCATION[1].institution} (${EDUCATION[1].period}) — ${EDUCATION[1].note?.pt ?? ''}`,
    '',
    '## Experiência',
    ...EXPERIENCES.map(
      (exp) =>
        `- **${exp.company} — ${exp.role} (${exp.period.pt})**: ${exp.description.pt} (${exp.stack.pt}).`,
    ),
    '',
    '## Projetos',
    `- **Kashi** (${copy.projKashiTag}, ${copy.projKashiStatus.toLowerCase()}): ${copy.projKashiDesc} (${copy.projKashiStack}).`,
    `  - **kashi-mcp** (servidor MCP open-source): Streamable HTTP (${KASHI_MCP.liveUrl}) e transporte stdio local com OAuth 2.1 (RFC 9728) delegado ao Supabase Auth e PostgreSQL RLS sem privilégios elevados. Expõe 6 tools (4 leitura, 2 escrita) e o resource \`kashi://categories\` para relatórios financeiros, análise de gastos/recorrências e conciliação segura com aprovação HMAC-SHA256 em duas etapas (sem tool destrutiva de exclusão). Código: ${KASHI_MCP.repoUrl}`,
    `- **Clínica Fácil** (${copy.projClinicaTag}): ${copy.projClinicaDesc} (${copy.projClinicaStack}).`,
    '',
    '## Stack Principal',
    ...STACK_LAYERS.map((layer) => `- ${layer.label.pt}: ${layer.items.pt}`),
    '',
    '## Contato e Links',
    `- Portfólio: ${baseUrl}`,
    `- Markdown completo: ${baseUrl}/index.md`,
    `- E-mail: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.githubUrl}`,
    `- LinkedIn: ${PROFILE.linkedinUrl}`,
    `- Currículo (PDF): ${baseUrl}${PROFILE.cvPath}`,
  ].join('\n');
}

export function getPageMarkdown(lang: Locale, siteUrl: string): string {
  const baseUrl = normalizeBaseUrl(siteUrl);
  const copy = UI_COPY[lang];

  if (lang === 'en') {
    return [
      `# ${PROFILE.name} — ${PROFILE.role}`,
      '',
      `> ${copy.heroTitle}`,
      '',
      copy.heroSubtitle,
      '',
      `- Location: ${PROFILE.location.display.en}`,
      `- Email: ${PROFILE.email}`,
      `- GitHub: ${PROFILE.githubUrl}`,
      `- LinkedIn: ${PROFILE.linkedinUrl}`,
      `- Resume (PDF): ${baseUrl}${PROFILE.cvPath}`,
      `- Agent Index: ${baseUrl}/llms.txt`,
      '',
      `## ${copy.secExperience}`,
      '',
      ...EXPERIENCES.flatMap((exp) => [
        `### ${exp.company} — ${exp.role}`,
        `*${exp.period.en}*`,
        '',
        exp.description.en,
        '',
        `Stack: ${exp.stack.en}`,
        '',
      ]),
      `## ${copy.secProjects}`,
      '',
      `### Kashi (${copy.projKashiTag} · ${copy.projKashiStatus})`,
      '',
      copy.projKashiDesc,
      '',
      `- Stack: ${copy.projKashiStack}`,
      `- kashi-mcp (GitHub): ${KASHI_MCP.repoUrl}`,
      `- kashi-mcp (Live MCP): ${KASHI_MCP.liveUrl}`,
      '',
      `#### ${copy.pipelineTitle}`,
      ...KASHI_PIPELINE_STAGES.map(
        (stage, idx) =>
          `${idx + 1}. **${stage.detailLabel.en}**: ${stage.detailText.en}`,
      ),
      '',
      `### Clínica Fácil (${copy.projClinicaTag})`,
      '',
      copy.projClinicaDesc,
      '',
      `Stack: ${copy.projClinicaStack}`,
      '',
      `## ${copy.secFocus}`,
      '',
      `### ${copy.labelCurrentFocus}`,
      copy.focusDesc,
      '',
      `### ${copy.labelEducation}`,
      ...EDUCATION.map(
        (edu) =>
          `- **${edu.title.en}** — ${edu.institution} (${edu.period})${edu.note ? ` · ${edu.note.en}` : ''}`,
      ),
      '',
      `### ${copy.labelStack}`,
      ...STACK_LAYERS.map(
        (layer) => `- **${layer.label.en}**: ${layer.items.en}`,
      ),
    ].join('\n');
  }

  return [
    `# ${PROFILE.name} — ${PROFILE.role}`,
    '',
    `> ${copy.heroTitle}`,
    '',
    copy.heroSubtitle,
    '',
    `- Localização: ${PROFILE.location.display.pt}`,
    `- E-mail: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.githubUrl}`,
    `- LinkedIn: ${PROFILE.linkedinUrl}`,
    `- Currículo (PDF): ${baseUrl}${PROFILE.cvPath}`,
    `- Índice para agentes: ${baseUrl}/llms.txt`,
    '',
    `## ${copy.secExperience}`,
    '',
    ...EXPERIENCES.flatMap((exp) => [
      `### ${exp.company} — ${exp.role}`,
      `*${exp.period.pt}*`,
      '',
      exp.description.pt,
      '',
      `Stack: ${exp.stack.pt}`,
      '',
    ]),
    `## ${copy.secProjects}`,
    '',
    `### Kashi (${copy.projKashiTag} · ${copy.projKashiStatus})`,
    '',
    copy.projKashiDesc,
    '',
    `- Stack: ${copy.projKashiStack}`,
    `- kashi-mcp (GitHub): ${KASHI_MCP.repoUrl}`,
    `- kashi-mcp (Servidor MCP): ${KASHI_MCP.liveUrl}`,
    '',
    `#### ${copy.pipelineTitle}`,
    ...KASHI_PIPELINE_STAGES.map(
      (stage, idx) =>
        `${idx + 1}. **${stage.detailLabel.pt}**: ${stage.detailText.pt}`,
    ),
    '',
    `### Clínica Fácil (${copy.projClinicaTag})`,
    '',
    copy.projClinicaDesc,
    '',
    `Stack: ${copy.projClinicaStack}`,
    '',
    `## ${copy.secFocus}`,
    '',
    `### ${copy.labelCurrentFocus}`,
    copy.focusDesc,
    '',
    `### ${copy.labelEducation}`,
    ...EDUCATION.map(
      (edu) =>
        `- **${edu.title.pt}** — ${edu.institution} (${edu.period})${edu.note ? ` · ${edu.note.pt}` : ''}`,
    ),
    '',
    `### ${copy.labelStack}`,
    ...STACK_LAYERS.map(
      (layer) => `- **${layer.label.pt}**: ${layer.items.pt}`,
    ),
  ].join('\n');
}

export function getPortfolioJsonLd(siteUrl: string) {
  const baseUrl = normalizeBaseUrl(siteUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${baseUrl}/#profilepage`,
        url: baseUrl,
        name: UI_COPY.pt.pageTitle,
        description: UI_COPY.pt.metaDescription,
        inLanguage: ['pt-BR', 'en'],
        dateModified: PORTFOLIO_LAST_UPDATED,
        mainEntity: {
          '@id': `${baseUrl}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/#person`,
        name: PROFILE.name,
        url: baseUrl,
        jobTitle: PROFILE.role,
        email: `mailto:${PROFILE.email}`,
        description: UI_COPY.pt.heroTitle,
        address: {
          '@type': 'PostalAddress',
          addressLocality: PROFILE.location.city,
          addressCountry: 'BR',
        },
        worksFor: {
          '@type': 'Organization',
          name: PROFILE.company,
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: EDUCATION[0].institution,
        },
        knowsAbout: [
          'Product Engineering',
          'Harness Engineering',
          'Context Engineering',
          'Tool and Connector Design',
          'AI-Native SDLC',
          'Model Context Protocol (MCP)',
          'Agent Orchestration',
          'TypeScript',
          'Next.js',
          'C#',
          '.NET',
          'Java',
          'Spring Boot',
          'Kotlin',
          'PostgreSQL',
          'SQL Server',
        ],
        sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
      },
    ],
  };
}
