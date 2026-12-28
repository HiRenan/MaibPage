// CV do Renan Mocelin — DADOS, não LABELS.
//
// Convenção (F9 / MAI-502, 506): datas, empresa, instituição e stack são
// locale-neutral; só role/degree/description/result variam por idioma ({ pt, en }).
// Os LABELS de UI (headings, "presente", nomes das categorias) vivem em messages,
// namespace "experience". Datas em 'YYYY' ou 'YYYY-MM' (ex. '2024', '2024-03'):
// string locale-neutral, exibida em mono como está e válida pra <time dateTime>.

// Sentinela de cargo/curso em andamento. No render a Timeline troca por presentLabel
// ("presente"/"present", de messages); nunca renderiza a string crua.
export const PRESENT = 'present';

export type LocalizedText = { pt: string; en: string };

// Organizações com WORDMARK na timeline — components/experience/org-logos.tsx resolve
// a logo de cada key (o `satisfies` de lá quebra o typecheck se faltar logo). Só entram
// as que têm wordmark; projetos da residência (Altona/Olsen) são só nome em texto.
export type OrgKey = 'freedom-ai' | 'senai' | 'paradigma' | 'softplan';

export type ExperienceItem = {
  start: string;
  end: string; // data ('YYYY'|'YYYY-MM') OU o sentinela PRESENT
  role: LocalizedText;
  company: string;
  org?: OrgKey; // marca da organização, exibida junto ao nome
  description: LocalizedText;
  stack: string[];
  // Projetos feitos VIA a organização (não vínculo empregatício) — a Timeline
  // renderiza como linha "projetos com". Nomes em texto (sem logo). Ex.: clientes
  // atendidos na residência.
  projects?: string[];
};

export type EducationItem = {
  start: string;
  end: string; // data ('YYYY'|'YYYY-MM') OU o sentinela PRESENT
  degree: LocalizedText;
  institution: string;
  description?: LocalizedText;
};

// Prêmio/conquista (F9): ponto no tempo, não range. `event` é nome próprio
// (locale-neutral); só `result` (colocação + contexto) varia por idioma.
export type AwardItem = {
  year: string;
  event: string;
  result: LocalizedText;
};

export type SkillCategory = 'frameworks' | 'languages' | 'tools' | 'ai-ml' | 'infra';

export type SkillGroup = {
  category: SkillCategory;
  skills: string[];
};

// Ordem canônica de exibição das categorias (só as presentes entram).
export const SKILL_CATEGORY_ORDER: SkillCategory[] = [
  'frameworks',
  'languages',
  'tools',
  'ai-ml',
  'infra',
];

// Ordena os grupos pela ordem canônica e descarta categorias vazias. Puro, não muta
// a entrada. Tolerante: ordem de entrada e categorias ausentes não importam.
export function sortSkillGroups(groups: SkillGroup[]): SkillGroup[] {
  return groups
    .filter((group) => group.skills.length > 0)
    .sort(
      (a, b) => SKILL_CATEGORY_ORDER.indexOf(a.category) - SKILL_CATEGORY_ORDER.indexOf(b.category),
    );
}

// --- DADOS REAIS (MAI-506) ---
// Curados do CV/LinkedIn pro foco IA/eng. A Softplan (2018-2021, financeiro, pré-tech)
// entrou na timeline em 2026-07, junto com as marcas das orgs. Fora da timeline:
// MAIB (marca atual, vive em header/about/contato — sem data, pra não ser lida
// como "empresa nova").

export const experience: ExperienceItem[] = [
  {
    start: '2026-04',
    end: '2026-12',
    role: { pt: 'Engenheiro de IA', en: 'AI Engineer' },
    company: 'Freedom.AI',
    org: 'freedom-ai',
    description: {
      pt: 'Desenvolvi agentes conversacionais e sistemas que buscam trechos de documentos para fundamentar as respostas da IA. Integrei os agentes a ferramentas externas e acompanhei o tempo de resposta e o consumo de tokens com OpenTelemetry.',
      en: 'I built conversational agents and retrieval systems that ground answers in relevant passages from documents. I connected agents to external tools and used OpenTelemetry to track response times and token usage.',
    },
    stack: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'RAG', 'OpenTelemetry', 'MCP'],
  },
  {
    start: '2025-06',
    end: '2026-06',
    role: { pt: 'Engenheiro de IA residente', en: 'AI Engineering Resident' },
    company: 'SENAI/SC',
    org: 'senai',
    description: {
      pt: 'Desenvolvi a plataforma que avalia a maturidade das empresas em IA. Implementei o questionário adaptativo, o cálculo da nota e a integração com Claude para o relatório. O sistema entrou em produção. Também trabalhei com previsão de demanda e validação temporal de modelos.',
      en: 'I built an AI readiness assessment for businesses, from the adaptive questionnaire and scoring rules to the Claude integration for the report. The platform went into production. I also worked on demand forecasting and time-based model validation.',
    },
    stack: ['TypeScript', 'Next.js', 'Amazon Bedrock', 'PostgreSQL', 'Python', 'MLflow'],
  },
  {
    start: '2022-03',
    end: '2025-06',
    role: { pt: 'Estágio e suporte de nível 2', en: 'Support Intern to Level 2 Support Analyst' },
    company: 'Paradigma Business Solutions',
    org: 'paradigma',
    description: {
      pt: 'Comecei como estagiário e passei a analista de suporte N2. Investigava incidentes com clientes e engenharia, rastreava erros em consultas e integrações e enviava correções de código. Também documentei procedimentos para quem entrava na equipe.',
      en: 'I joined as an intern and progressed to Level 2 support. I worked with customers and engineers to trace incidents to database queries and integrations, submitted code fixes and wrote onboarding guides for the team.',
    },
    stack: ['T-SQL', 'XML', 'SOAP'],
  },
  {
    start: '2018-08',
    end: '2021-12',
    role: {
      pt: 'Aprendiz e assistente financeiro',
      en: 'Finance Apprentice and Finance Assistant',
    },
    company: 'Softplan',
    org: 'softplan',
    description: {
      pt: 'Programei pagamentos no Oracle para a empresa e suas afiliadas e preparei os lotes semanais para aprovação da gerência.',
      en: 'I scheduled payments in Oracle for the company and its affiliates and prepared weekly batches for management approval.',
    },
    stack: ['Oracle'],
  },
];

export const education: EducationItem[] = [
  {
    start: '2025',
    end: '2026',
    degree: {
      pt: 'Pós-graduação em Inteligência Artificial Aplicada',
      en: 'Postgraduate Degree in Applied Artificial Intelligence',
    },
    institution: 'UniSENAI SC',
  },
  {
    start: '2026',
    end: '2026',
    degree: {
      pt: 'Global Innovation & International Collaboration Program',
      en: 'Global Innovation & International Collaboration Program',
    },
    institution: 'Centro Universitário SENAI/SC',
    description: {
      pt: 'Extensão profissional de 195 horas em tecnologias emergentes, linguagens globais e interculturalidade profissional.',
      en: 'A 195-hour program in emerging technologies, global languages and intercultural collaboration.',
    },
  },
  {
    start: '2025',
    end: '2025',
    degree: { pt: 'Bootcamp de Ciência de Dados e IA', en: 'Data Science and AI Bootcamp' },
    institution: 'SENAI/SC',
  },
  {
    start: '2025',
    end: '2025',
    degree: { pt: 'AWS Academy Data Engineering', en: 'AWS Academy Data Engineering' },
    institution: 'AWS Academy',
  },
  {
    start: '2020',
    end: '2024',
    degree: {
      pt: 'Bacharelado em Sistemas de Informação',
      en: "Bachelor's Degree in Information Systems",
    },
    institution: 'Universidade Estácio',
  },
];

export const awards: AwardItem[] = [
  {
    year: '2026',
    event: 'ActInSpace',
    result: {
      pt: 'Com a equipe IGNITE, venci a etapa brasileira. Representamos o Brasil em Bordeaux, na França, e recebemos o Airbus Prize na final mundial.',
      en: 'My team, IGNITE, won the Brazilian round. We represented Brazil at the world final in Bordeaux, France, where we received the Airbus Prize.',
    },
  },
  {
    year: '2025',
    event: 'AKCIT',
    result: {
      pt: '2º lugar com o CortAI, que usa texto, áudio e imagem para encontrar destaques em vídeos e gerar clipes curtos.',
      en: 'Second place with CortAI, which uses text, audio and images to find highlights in videos and turn them into short clips.',
    },
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'frameworks',
    skills: ['FastAPI', 'LangChain', 'Pydantic', 'Next.js', 'React', 'Node.js'],
  },
  { category: 'languages', skills: ['Python', 'TypeScript', 'SQL', 'JavaScript'] },
  {
    category: 'tools',
    skills: ['Claude Code', 'Codex', 'Orca', 'Git', 'pytest', 'OpenTelemetry', 'MLflow'],
  },
  {
    category: 'ai-ml',
    skills: ['Claude', 'RAG', 'MCP', 'Embeddings', 'LLM evaluation', 'scikit-learn'],
  },
  { category: 'infra', skills: ['AWS', 'Amazon Bedrock', 'PostgreSQL', 'Docker', 'Supabase'] },
];
