// Projetos do Renan Mocelin — DADOS, não LABELS.
//
// Convenção (espelha data/experience.ts): name, year, stack e links são
// locale-neutral; só role/description variam por idioma ({ pt, en }). Os LABELS de
// UI (título da página, lead, rótulos dos links) vivem em messages, namespace
// "projects". year em 'YYYY': string locale-neutral, exibida em mono como está e
// válida pra <time dateTime>.

export type LocalizedText = { pt: string; en: string };

// Estudos de caso seguem o idioma da página; demos e repositórios são externos.
export type ProjectLink =
  | { kind: 'repo' | 'demo'; href: string }
  | { kind: 'article'; href: `/blog/${string}` };

export type Project = {
  name: string;
  year: string; // 'YYYY' — ponto no tempo, exibido em mono
  role: LocalizedText;
  description: LocalizedText;
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
};

// Ordena featured-first, preservando a ordem de origem dentro de cada grupo (sort
// estável). Puro, não muta a entrada — espelha sortSkillGroups de data/experience.ts.
export function sortProjects(items: Project[]): Project[] {
  return [...items].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
}

// --- DADOS (MAI-565) ---
// Ordem de origem = ordem de exibição dentro de cada grupo featured/não-featured.
// Métricas/prêmios NÃO inventados: onde há colocação, os fatos seguem o award
// correspondente em data/experience.ts.

export const projects: Project[] = [
  {
    name: 'Mandatômetro',
    year: '2026',
    role: {
      pt: 'Engenharia de IA e interface de revisão · Hack Brasil',
      en: 'AI engineering and editorial tools · Hack Brasil',
    },
    description: {
      pt: 'Como explicar uma votação sem mudar o que foi decidido? Criei o fluxo que transforma dados oficiais em rascunhos com Claude e a tela onde a equipe confere o texto antes de publicar. A segunda edição reuniu 13 itens com links para as fontes.',
      en: 'How do you explain a vote without changing its meaning? I built the pipeline that turns official records into drafts with Claude and the interface editors use to check each story. Our second issue has 13 entries, each linked to its source.',
    },
    stack: ['Python', 'Pydantic', 'Claude', 'TypeScript'],
    links: [
      { kind: 'demo', href: 'https://mandatometro.com.br/edicoes/2' },
      { kind: 'repo', href: 'https://github.com/HiRenan/mandatometro' },
      { kind: 'article', href: '/blog/mandatometro' },
    ],
    featured: true,
  },
  {
    name: 'SENAI/SC',
    year: '2026',
    role: {
      pt: 'Diagnóstico de maturidade em IA · Residência',
      en: 'AI readiness assessment · Residency',
    },
    description: {
      pt: 'Desenvolvi uma plataforma que adapta as perguntas à realidade de cada empresa. Regras em TypeScript calculam a nota. Uma integração opcional com Claude sugere próximos passos no relatório em PDF. A plataforma entrou em produção.',
      en: 'I built an assessment that adapts its questions to each business. TypeScript rules calculate the score. An optional Claude integration suggests next steps in a PDF report. The platform went into production.',
    },
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Amazon Bedrock'],
    links: [{ kind: 'article', href: '/blog/scoring' }],
    featured: true,
  },
  {
    name: 'IGNITE',
    year: '2026',
    role: {
      pt: 'Desenvolvedor na equipe brasileira · ActInSpace',
      en: 'Developer on the Brazilian team · ActInSpace',
    },
    description: {
      pt: 'Nossa equipe propôs usar imagens de satélite para identificar onde a vegetação ameaça linhas de energia e orientar inspeções. Vencemos a etapa brasileira e recebemos o Airbus Prize na final mundial em Bordeaux, na França.',
      en: 'Our team proposed using satellite imagery to flag vegetation risks along power lines and guide inspections. We won the Brazilian round and received the Airbus Prize at the world final in Bordeaux, France.',
    },
    stack: ['React', 'Vite', 'JavaScript'],
    links: [
      { kind: 'demo', href: 'https://ignite-khaki-six.vercel.app/' },
      { kind: 'repo', href: 'https://github.com/HiRenan/ignite-team' },
    ],
    featured: true,
  },
  {
    name: 'CortAI',
    year: '2025',
    role: { pt: 'Desenvolvedor · 2º lugar no AKCIT', en: 'Developer · Second place at AKCIT' },
    description: {
      pt: 'Encontrar um bom trecho de uma transmissão pode levar mais tempo que editar o clipe. Ajudei a construir uma ferramenta que combina áudio, imagem e transcrição para sugerir destaques e gerar vídeos curtos com legendas.',
      en: 'Finding the right moment in a long recording can take longer than editing the clip. I helped build a tool that combines audio, video and transcripts to spot highlights and generate captioned clips.',
    },
    stack: ['Python', 'FastAPI', 'React'],
    links: [{ kind: 'repo', href: 'https://github.com/HiRenan/CortAI' }],
  },
  {
    name: 'DevQuest',
    year: '2026',
    role: { pt: 'Autor · Projeto de IA generativa', en: 'Creator · Generative AI project' },
    description: {
      pt: 'Criei três formas de explorar uma carreira em tecnologia. A pessoa pode conversar com um mentor, pedir sugestões sobre o currículo ou enviar um repositório do GitHub para análise técnica. Cada análise tem seu próprio formato de resposta.',
      en: 'I built a career mentor for developers. Users can pick up a previous conversation, get feedback on a résumé or request a technical review of a GitHub repository. Each review has its own structured response format.',
    },
    stack: ['LLMs', 'JSON', 'GitHub'],
    links: [{ kind: 'repo', href: 'https://github.com/HiRenan/MAIBIA' }],
  },
  {
    name: 'Freedom.AI · SDR',
    year: '2026',
    role: {
      pt: 'Engenheiro de IA · Qualificação comercial',
      en: 'AI engineer · Lead qualification',
    },
    description: {
      pt: 'Trabalhei em um agente que coleta informações durante a conversa e encaminha o contato para a equipe comercial. Preservei o histórico na transferência para que o cliente pudesse continuar de onde parou.',
      en: 'I worked on an agent that gathers information in conversation and hands the lead over to the sales team. I kept the conversation history intact so the customer could pick up where they left off.',
    },
    stack: [],
    links: [],
  },
  {
    name: 'Freedom.AI · AIOps',
    year: '2026',
    role: {
      pt: 'Investigação de incidentes · Prova de conceito',
      en: 'Incident investigation · Proof of concept',
    },
    description: {
      pt: 'Combinei detecção de anomalias com um agente que organiza hipóteses sobre a causa de um incidente. A pessoa que investiga pode conferir as evidências de cada hipótese antes de tirar uma conclusão.',
      en: 'I combined anomaly detection with an agent that organizes possible causes of an incident. Investigators can review the evidence for each hypothesis before drawing a conclusion.',
    },
    stack: [],
    links: [],
  },
  {
    name: 'Americas TechGuard',
    year: '2026',
    role: { pt: 'Análise de dados geográficos', en: 'Geospatial data analysis' },
    description: {
      pt: 'Usei imagens de satélite para estudar o risco de inundação. Analisei a cobertura vegetal pelo NDVI, um índice que compara a luz vermelha e a infravermelha refletidas pela superfície.',
      en: 'I used satellite imagery to study flood risk. I examined vegetation cover using NDVI, an index that compares the red and near-infrared light reflected by the surface.',
    },
    stack: ['NDVI'],
    links: [],
  },
  {
    name: 'TinyML HAR',
    year: '2026',
    role: { pt: 'Desenvolvedor', en: 'Developer' },
    description: {
      pt: 'Projeto da residência em IA no SENAI. Um modelo de reconhecimento de atividade humana, treinado com o dataset UCI HAR, roda no ESP32-S3 e lê dados de um sensor MPU6050. Tudo acontece na borda, sem nuvem.',
      en: 'A project from my AI residency at SENAI. A human activity recognition model trained on the UCI HAR dataset runs on an ESP32-S3 and reads data from an MPU6050 sensor. Everything happens at the edge, without the cloud.',
    },
    stack: ['C', 'ESP32-S3', 'TensorFlow Lite Micro', 'TinyML'],
    links: [{ kind: 'repo', href: 'https://github.com/HiRenan/uci_har_tinyml' }],
  },
  {
    name: 'MaibPage',
    year: '2026',
    role: {
      pt: 'Autor e desenvolvedor · Portfólio pessoal',
      en: 'Author and developer · Personal portfolio',
    },
    description: {
      pt: 'Este site também é um projeto de engenharia. Escrevo os artigos em português e inglês. Se faltar uma tradução, a verificação dos posts avisa antes da publicação. Um script mede o contraste da paleta de cores.',
      en: 'I write this site in Portuguese and English. The build flags missing translations before articles go live, and a separate script checks the contrast of the color palette.',
    },
    stack: ['Next.js', 'TypeScript', 'MDX', 'Tailwind', 'next-intl'],
    links: [
      { kind: 'repo', href: 'https://github.com/HiRenan/MaibPage' },
      { kind: 'article', href: '/blog/oklch-contrast' },
    ],
  },
];
