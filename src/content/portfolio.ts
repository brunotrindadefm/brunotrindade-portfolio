export type Locale = 'pt' | 'en';
export type Theme = 'dark' | 'light';
export type ProjectTier = 'primary' | 'secondary';
export type ProjectLinkKind = 'github' | 'live' | 'external';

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

export interface ProjectLink {
  id: string;
  kind: ProjectLinkKind;
  label: LocalizedText;
  ariaLabel: LocalizedText;
  url: string;
  markdownLabel: LocalizedText;
}

export interface ProjectDemoMedia {
  webmPath: string;
  mp4Path: string;
  posterPath: string;
  width: number;
  height: number;
  durationSeconds: number;
}

export interface ProjectDemoData {
  media: ProjectDemoMedia;
  regionLabel: LocalizedText;
  caption: LocalizedText;
  playAria: LocalizedText;
  pauseAria: LocalizedText;
  expandAria: LocalizedText;
  videoLabel: LocalizedText;
  modalTitle: LocalizedText;
  modalSubtitle: LocalizedText;
  modalCloseAria: LocalizedText;
}

export interface ProjectPipelineStage {
  id: string;
  name: string;
  sub: LocalizedText;
  detailLabel: LocalizedText;
  detailText: LocalizedText;
}

export interface ProjectPipelineData {
  regionLabel: LocalizedText;
  trackLabel: LocalizedText;
  title: LocalizedText;
  stages: ProjectPipelineStage[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  tier: ProjectTier;
  tag: LocalizedText;
  status?: LocalizedText;
  description: LocalizedText;
  stack: LocalizedText;
  links?: ProjectLink[];
  demo?: ProjectDemoData;
  pipeline?: ProjectPipelineData;
  llmsDetails?: LocalizedText[];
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

export const PORTFOLIO_LAST_UPDATED = '2026-12-28';

export function formatProjectsCount(count: number, lang: Locale): string {
  if (lang === 'en') {
    return `${count} ${count === 1 ? 'project' : 'projects'}`;
  }
  return `${count} ${count === 1 ? 'projeto' : 'projetos'}`;
}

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
    demoPlay: string;
    demoPause: string;
    demoExpand: string;
    demoFallback: string;
    pipelineHint: string;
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
      'Produtos autorais em produção e participação técnica em plataforma full-stack.',
    demoPlay: 'Reproduzir',
    demoPause: 'Pausar',
    demoExpand: 'Expandir',
    demoFallback:
      'Seu navegador não suporta a reprodução de vídeo HTML5.',
    pipelineHint: 'Selecione uma etapa',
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
      'Self-built products in production and full-stack platform contribution.',
    demoPlay: 'Play',
    demoPause: 'Pause',
    demoExpand: 'Expand',
    demoFallback: 'Your browser does not support HTML5 video playback.',
    pipelineHint: 'Select a stage',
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

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'kashi',
    name: 'Kashi',
    tier: 'primary',
    tag: {
      pt: 'Uso pessoal',
      en: 'Personal project',
    },
    status: {
      pt: 'Em produção',
      en: 'In production',
    },
    description: {
      pt: 'Sistema de gestão financeira pessoal em uso diário: captura automática via app Android em Kotlin (NotificationListener, WorkManager offline e Android Keystore AES-256-GCM), PWA em Next.js e TypeScript, Supabase PostgreSQL com RLS, reconciliação OFX/CSV/XLSX e o servidor open-source kashi-mcp para assistentes de IA gerarem relatórios financeiros, analisarem gastos e recorrências e apoiarem a conciliação.',
      en: 'Personal finance system in daily use: automatic capture via a native Android app in Kotlin (NotificationListener, offline WorkManager, Android Keystore AES-256-GCM), a Next.js and TypeScript PWA, Supabase PostgreSQL with RLS, OFX/CSV/XLSX reconciliation, and the open-source kashi-mcp server so AI assistants can generate financial reports, analyze spending and recurring patterns, and assist with reconciliation.',
    },
    stack: {
      pt: 'Kotlin (Android), Next.js, TypeScript, Supabase PostgreSQL (RLS), MCP, OAuth 2.1, OFX/CSV/XLSX',
      en: 'Kotlin (Android), Next.js, TypeScript, Supabase PostgreSQL (RLS), MCP, OAuth 2.1, OFX/CSV/XLSX',
    },
    links: [
      {
        id: 'kashi-mcp-repo',
        kind: 'github',
        label: {
          pt: 'GitHub · kashi-mcp',
          en: 'GitHub · kashi-mcp',
        },
        ariaLabel: {
          pt: 'Repositório kashi-mcp no GitHub (abre em nova aba)',
          en: 'kashi-mcp GitHub repository (opens in a new tab)',
        },
        url: 'https://github.com/brunotrindadefm/kashi-mcp',
        markdownLabel: {
          pt: 'kashi-mcp (GitHub)',
          en: 'kashi-mcp (GitHub)',
        },
      },
      {
        id: 'kashi-mcp-live',
        kind: 'live',
        label: {
          pt: 'Servidor MCP',
          en: 'Live MCP',
        },
        ariaLabel: {
          pt: 'Servidor kashi-mcp ao vivo (abre em nova aba)',
          en: 'Live kashi-mcp server (opens in a new tab)',
        },
        url: 'https://kashi-mcp.vercel.app',
        markdownLabel: {
          pt: 'kashi-mcp (Servidor MCP)',
          en: 'kashi-mcp (Live MCP)',
        },
      },
    ],
    demo: {
      media: {
        webmPath: '/media/kashi-demo.webm',
        mp4Path: '/media/kashi-demo.mp4',
        posterPath: '/media/kashi-demo-poster.webp',
        width: 1440,
        height: 900,
        durationSeconds: 25,
      },
      regionLabel: {
        pt: 'Demonstração interativa do Kashi',
        en: 'Interactive Kashi product demo',
      },
      caption: {
        pt: 'Demo interativa · 25s · dados fictícios',
        en: 'Interactive demo · 25s · synthetic data',
      },
      playAria: {
        pt: 'Reproduzir prévia do Kashi',
        en: 'Play Kashi preview',
      },
      pauseAria: {
        pt: 'Pausar prévia do Kashi',
        en: 'Pause Kashi preview',
      },
      expandAria: {
        pt: 'Expandir vídeo de demonstração do Kashi',
        en: 'Expand Kashi product demo video',
      },
      videoLabel: {
        pt: 'Vídeo de demonstração do aplicativo Kashi com dados fictícios',
        en: 'Kashi product demonstration video with synthetic data',
      },
      modalTitle: {
        pt: 'Kashi — Demo do produto',
        en: 'Kashi — Product demo',
      },
      modalSubtitle: {
        pt: 'Conta demo com dados sintéticos',
        en: 'Demo account with synthetic data',
      },
      modalCloseAria: {
        pt: 'Fechar demonstração do Kashi',
        en: 'Close Kashi product demo',
      },
    },
    pipeline: {
      regionLabel: {
        pt: 'Arquitetura de dados do Kashi',
        en: 'Kashi data architecture',
      },
      trackLabel: {
        pt: 'Etapas da pipeline do Kashi',
        en: 'Kashi pipeline stages',
      },
      title: {
        pt: 'Fluxo de captura, reconciliação e MCP',
        en: 'Capture, reconciliation & MCP flow',
      },
      stages: [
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
          detailLabel: {
            pt: 'Parser e Classificador',
            en: 'Parser & Classifier',
          },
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
      ],
    },
    llmsDetails: [
      {
        pt: '**kashi-mcp** (servidor MCP open-source): Streamable HTTP (https://kashi-mcp.vercel.app) e transporte stdio local com OAuth 2.1 (RFC 9728) delegado ao Supabase Auth e PostgreSQL RLS sem privilégios elevados. Expõe 6 tools (4 leitura, 2 escrita) e o resource `kashi://categories` para relatórios financeiros, análise de gastos/recorrências e conciliação segura com aprovação HMAC-SHA256 em duas etapas (sem tool destrutiva de exclusão). Código: https://github.com/brunotrindadefm/kashi-mcp',
        en: '**kashi-mcp** (open-source MCP server): Streamable HTTP (https://kashi-mcp.vercel.app) and local stdio transport with OAuth 2.1 (RFC 9728) delegated to Supabase Auth and zero-privilege PostgreSQL RLS. Exposes 6 tools (4 read, 2 write) plus `kashi://categories` for financial reports, spending/recurring analysis, and safe reconciliation with stateless two-step HMAC-SHA256 write approval (no destructive delete tool). Source: https://github.com/brunotrindadefm/kashi-mcp',
      },
    ],
  },
  {
    id: 'pchess',
    name: 'pchess',
    tier: 'primary',
    tag: {
      pt: 'PWA open-source',
      en: 'Open-source PWA',
    },
    status: {
      pt: 'Em produção',
      en: 'In production',
    },
    description: {
      pt: 'Plataforma PWA mobile-first e offline-first de puzzles ilimitados de xadrez, construída para rodar a custo zero em produção: pipeline ETL streaming em Node.js 24 sobre +6,2M problemas do Lichess gerando 150.000 puzzles em 100 shards JSON estáticos (~375 KB Brotli no carregamento inicial), rating Glicko-2, Puzzle Rush, 73 temas táticos, revisão espaçada (Leitner SRS), análise local com Stockfish 19 WASM em Web Worker e sincronização em Neon PostgreSQL.',
      en: 'Mobile-first, offline-first PWA for unlimited chess puzzles built to run at zero monthly cost in production: a pure Node.js 24 streaming ETL pipeline over 6.2M+ Lichess puzzles generating 150,000 curated puzzles across 100 static JSON shards (~375 KB Brotli initial load), Glicko-2 rating, Puzzle Rush, 73 tactical themes, Leitner spaced-repetition review, client-side Stockfish 19 WASM analysis in a Web Worker, and Neon PostgreSQL sync.',
    },
    stack: {
      pt: 'React 19, TypeScript, Vite PWA (Workbox), Tailwind CSS 4, Stockfish 19 (WASM), IndexedDB, Vercel Serverless, Neon PostgreSQL, Vitest, Playwright',
      en: 'React 19, TypeScript, Vite PWA (Workbox), Tailwind CSS 4, Stockfish 19 (WASM), IndexedDB, Vercel Serverless, Neon PostgreSQL, Vitest, Playwright',
    },
    links: [
      {
        id: 'pchess-repo',
        kind: 'github',
        label: {
          pt: 'GitHub · pchess',
          en: 'GitHub · pchess',
        },
        ariaLabel: {
          pt: 'Repositório pchess no GitHub (abre em nova aba)',
          en: 'pchess GitHub repository (opens in a new tab)',
        },
        url: 'https://github.com/brunotrindadefm/pchess',
        markdownLabel: {
          pt: 'pchess (GitHub)',
          en: 'pchess (GitHub)',
        },
      },
      {
        id: 'pchess-live',
        kind: 'live',
        label: {
          pt: 'App ao vivo',
          en: 'Live app',
        },
        ariaLabel: {
          pt: 'Aplicação pchess ao vivo (abre em nova aba)',
          en: 'Live pchess web app (opens in a new tab)',
        },
        url: 'https://pchess-bt.vercel.app',
        markdownLabel: {
          pt: 'pchess (App ao vivo)',
          en: 'pchess (Live app)',
        },
      },
    ],
    demo: {
      media: {
        webmPath: '/media/pchess-demo.webm',
        mp4Path: '/media/pchess-demo.mp4',
        posterPath: '/media/pchess-demo-poster.webp',
        width: 1440,
        height: 900,
        durationSeconds: 25,
      },
      regionLabel: {
        pt: 'Demonstração interativa do pchess',
        en: 'Interactive pchess product demo',
      },
      caption: {
        pt: 'Demo interativa · 25s · app em produção',
        en: 'Interactive demo · 25s · live production app',
      },
      playAria: {
        pt: 'Reproduzir prévia do pchess',
        en: 'Play pchess preview',
      },
      pauseAria: {
        pt: 'Pausar prévia do pchess',
        en: 'Pause pchess preview',
      },
      expandAria: {
        pt: 'Expandir vídeo de demonstração do pchess',
        en: 'Expand pchess product demo video',
      },
      videoLabel: {
        pt: 'Vídeo de demonstração do aplicativo pchess em produção',
        en: 'pchess live product demonstration video',
      },
      modalTitle: {
        pt: 'pchess — Demo do produto',
        en: 'pchess — Product demo',
      },
      modalSubtitle: {
        pt: 'Sessão gravada em pchess-bt.vercel.app (modo visitante)',
        en: 'Recorded live on pchess-bt.vercel.app (guest mode)',
      },
      modalCloseAria: {
        pt: 'Fechar demonstração do pchess',
        en: 'Close pchess product demo',
      },
    },
    pipeline: {
      regionLabel: {
        pt: 'Arquitetura de dados e engine do pchess',
        en: 'pchess data and engine architecture',
      },
      trackLabel: {
        pt: 'Etapas da pipeline do pchess',
        en: 'pchess pipeline stages',
      },
      title: {
        pt: 'Fluxo de ETL, sharding offline, WASM e sync',
        en: 'ETL, offline sharding, WASM & sync flow',
      },
      stages: [
        {
          id: 'etl',
          name: 'ETL',
          sub: { pt: 'Node 24', en: 'Node 24' },
          detailLabel: {
            pt: 'ETL Streaming (Node.js 24)',
            en: 'Streaming ETL (Node.js 24)',
          },
          detailText: {
            pt: 'Descomprime em streaming o dump oficial do Lichess CC0 (+6,2M puzzles em .csv.zst multi-frame) sem dependências nativas, estratifica 150.000 problemas únicos e valida todos os lances com chess.js.',
            en: 'Streams and decompresses the official Lichess CC0 dump (6.2M+ puzzles in multi-frame .csv.zst) with zero native dependencies, curates 150,000 unique puzzles, and validates move legality with chess.js.',
          },
        },
        {
          id: 'shards',
          name: 'Shards',
          sub: { pt: 'Edge CDN', en: 'Edge CDN' },
          detailLabel: {
            pt: 'Sharding estático na Edge',
            en: 'Static Edge Sharding',
          },
          detailText: {
            pt: 'Publica 100 arquivos JSON estáticos (25 faixas de rating, 73 temas oficiais, 730 diários e manifest versionado). Na abertura mobile, baixa só o manifest e o bucket atual (~375 KB Brotli), zerando queries durante o jogo.',
            en: 'Publishes 100 static JSON files (25 rating buckets, 73 official themes, 730 daily puzzles, and a versioned manifest). Mobile startup fetches only the manifest and current bucket (~375 KB Brotli) with zero database queries during play.',
          },
        },
        {
          id: 'indexeddb',
          name: 'IndexedDB',
          sub: { pt: 'Offline', en: 'Offline' },
          detailLabel: {
            pt: 'PWA Offline-First (IndexedDB)',
            en: 'Offline-First PWA (IndexedDB)',
          },
          detailText: {
            pt: 'Armazena perfil, histórico, fila Leitner SRS e shards cacheados localmente com seleção determinística por seed sem repetição; o Workbox faz precache apenas do app shell para instalação instantânea.',
            en: 'Stores profile, solved history, Leitner SRS mistake queue, and cached shards locally with seed-based deterministic selection to prevent repeats; Workbox precaches only the app shell for instant installation.',
          },
        },
        {
          id: 'stockfish',
          name: 'Stockfish',
          sub: { pt: 'WASM', en: 'WASM' },
          detailLabel: {
            pt: 'Stockfish 19 WASM (Web Worker)',
            en: 'Stockfish 19 WASM (Web Worker)',
          },
          detailText: {
            pt: 'Motor lite-single (~1,76 MiB) carregado sob demanda após o puzzle em Web Worker dedicado, dispensando SharedArrayBuffer/COOP+COEP no mobile e entregando EvalBar, MultiPV (2 linhas SAN) e seta do melhor lance a custo zero de servidor.',
            en: 'Lazy-loaded lite-single engine (~1.76 MiB) running post-puzzle inside a dedicated Web Worker without requiring SharedArrayBuffer/COOP+COEP on mobile, delivering EvalBar, MultiPV (2 SAN lines), and best-move arrows at zero server cost.',
          },
        },
        {
          id: 'api',
          name: 'API',
          sub: { pt: 'Serverless', en: 'Serverless' },
          detailLabel: {
            pt: 'API Serverless consolidada',
            en: 'Consolidated Serverless API',
          },
          detailText: {
            pt: 'Função única catch-all (api/index.ts) na Vercel com auth scrypt + salt, cookies HttpOnly (token salvo em hash SHA-256), validação de Origin/Content-Type, limite de payload e rate limiting contra força bruta.',
            en: 'Single catch-all Vercel function (api/index.ts) with scrypt + random salt authentication, HttpOnly cookies (SHA-256 hashed session tokens), Origin/Content-Type checks, payload limits, and brute-force rate limiting.',
          },
        },
        {
          id: 'neon',
          name: 'Neon',
          sub: { pt: 'Postgres', en: 'Postgres' },
          detailLabel: {
            pt: 'Neon PostgreSQL + Sync determinístico',
            en: 'Neon PostgreSQL + Deterministic Sync',
          },
          detailText: {
            pt: 'Persistência em PostgreSQL (Neon) via pg com merge determinístico entre celular e desktop (rating Glicko-2, recordes de Rush, histórico e caixas Leitner), fallback automático para PGlite em dev/testes sem Docker e suíte de 72 testes (Vitest + Playwright).',
            en: 'PostgreSQL persistence on Neon via pg with deterministic multi-device merge (Glicko-2 rating, Rush highs, solved history, and Leitner boxes), automatic PGlite fallback in dev/tests with no Docker, and 72 automated tests (Vitest + Playwright).',
          },
        },
      ],
    },
    llmsDetails: [
      {
        pt: '**Arquitetura e qualidade**: 150.000 puzzles em 100 shards estáticos (~375 KB Brotli inicial), 5 modos (Ranqueado Glicko-2, Puzzle Rush, 73 temas pt-BR, 730 Diários, Revisão Leitner SRS), Stockfish 19 WASM single-threaded em Web Worker, backend catch-all seguro (scrypt, HttpOnly SHA-256, rate limit, merge determinístico) em Neon PostgreSQL + PGlite sem Docker e 72 testes automatizados (56 Vitest + 16 E2E Playwright). App ao vivo: https://pchess-bt.vercel.app · Código: https://github.com/brunotrindadefm/pchess',
        en: '**Architecture & quality**: 150,000 puzzles across 100 static shards (~375 KB Brotli initial load), 5 modes (Glicko-2 Ranked, Puzzle Rush, 73 themes, 730 Daily puzzles, Leitner SRS review), single-threaded Stockfish 19 WASM in a Web Worker, hardened catch-all serverless API (scrypt, SHA-256 HttpOnly sessions, rate limiting, deterministic merge) on Neon PostgreSQL + Docker-free PGlite, and 72 automated tests (56 Vitest + 16 Playwright E2E). Live app: https://pchess-bt.vercel.app · Source: https://github.com/brunotrindadefm/pchess',
      },
    ],
  },
  {
    id: 'clinica-facil',
    name: 'Clínica Fácil',
    tier: 'secondary',
    tag: {
      pt: 'Participação em projeto',
      en: 'Project contribution',
    },
    description: {
      pt: 'Participação no desenvolvimento full-stack da plataforma, atuando com Java e Spring Boot no backend, Next.js e TypeScript na interface web e infraestrutura em nuvem.',
      en: 'Contributed to full-stack development across a Java and Spring Boot backend, a Next.js and TypeScript web interface, and cloud infrastructure.',
    },
    stack: {
      pt: 'Java, Spring Boot, Next.js, TypeScript, nuvem',
      en: 'Java, Spring Boot, Next.js, TypeScript, cloud',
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

function formatLlmsProjects(lang: Locale): string[] {
  return PROJECTS.flatMap((project) => {
    const meta = project.status
      ? `${project.tag[lang]}, ${project.status[lang].toLowerCase()}`
      : project.tag[lang];
    const lines = [
      `- **${project.name}** (${meta}): ${project.description[lang]} (${project.stack[lang]}).`,
    ];

    if (project.llmsDetails && project.llmsDetails.length > 0) {
      lines.push(...project.llmsDetails.map((detail) => `  - ${detail[lang]}`));
    } else if (project.links && project.links.length > 0) {
      lines.push(
        ...project.links.map(
          (link) => `  - ${link.markdownLabel[lang]}: ${link.url}`,
        ),
      );
    }

    return lines;
  });
}

function formatPageProjects(lang: Locale): string[] {
  return PROJECTS.flatMap((project) => {
    const heading = project.status
      ? `### ${project.name} (${project.tag[lang]} · ${project.status[lang]})`
      : `### ${project.name} (${project.tag[lang]})`;

    const lines: string[] = [heading, '', project.description[lang], ''];

    if (project.links && project.links.length > 0) {
      lines.push(
        `- Stack: ${project.stack[lang]}`,
        ...project.links.map(
          (link) => `- ${link.markdownLabel[lang]}: ${link.url}`,
        ),
      );
    } else {
      lines.push(`Stack: ${project.stack[lang]}`);
    }

    lines.push('');

    if (project.pipeline && project.pipeline.stages.length > 0) {
      lines.push(
        `#### ${project.pipeline.title[lang]}`,
        ...project.pipeline.stages.map(
          (stage, idx) =>
            `${idx + 1}. **${stage.detailLabel[lang]}**: ${stage.detailText[lang]}`,
        ),
        '',
      );
    }

    return lines;
  });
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
      ...formatLlmsProjects('en'),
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
    ...formatLlmsProjects('pt'),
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
      ...formatPageProjects('en'),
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
    ...formatPageProjects('pt'),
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
          'Progressive Web Apps (PWA)',
          'WebAssembly',
        ],
        sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
      },
    ],
  };
}
