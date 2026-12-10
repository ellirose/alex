/** Language-independent content: skills, colours and media credits. */

export const COLORS = {
  ink: '#1E2B3A',
  slate: '#4A5868',
  mist: '#8C98A6',
  snow: '#FFFDF8',
  paper: '#F7F2E8',
  sand: '#EFE5D3',
  dune: '#E3D3BA',
  copper: '#BC5C33',
  pacific: '#2A7C8E',
  andes: '#9FB4CC',
  sun: '#E9B23C',
  coral: '#D9705C',
} as const;

export type GroupId = 'web' | 'frontend' | 'backend' | 'data' | 'ai' | 'chatbots' | 'tools' | 'mobile' | 'graphic' | 'video';

export type ToolGroup = {
  id: GroupId;
  color: string;
  tools: string[];
  /** Optional split of `tools` into labelled platforms (keys into the toolkit dictionary's `platforms`). */
  subgroups?: { id: 'ios' | 'android' | 'cross'; tools: string[] }[];
};

const MOBILE = {
  ios: ['Swift', 'SwiftUI', 'UIKit', 'Xcode'],
  android: ['Kotlin', 'Java', 'Android SDK', 'Android Studio'],
  cross: ['React Native', 'Flutter (Dart)', 'Expo'],
};

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: 'web',
    color: COLORS.copper,
    tools: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Responsive Design', 'Web Security', 'Performance Optimization'],
  },
  {
    id: 'frontend',
    color: COLORS.pacific,
    tools: ['React.js', 'Next.js', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'UX/UI Integration', 'Jest (Testing)'],
  },
  {
    id: 'backend',
    color: '#3F7F63',
    tools: [
      'Node.js', 'Express.js', 'NestJS', 'PHP', 'Laravel', 'Python', 'Django', 'FastAPI',
      'REST', 'GraphQL', 'SOAP', 'Authentication (JWT/OAuth)',
    ],
  },
  {
    id: 'data',
    color: '#5B7FA6',
    tools: [
      'MySQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Firebase', 'Supabase', 'AWS',
      'Vercel', 'Netlify', 'Docker', 'CI/CD', 'Serverless', 'Caching',
    ],
  },
  {
    id: 'ai',
    color: '#A0526E',
    tools: [
      'TensorFlow', 'PyTorch', 'OpenAI API', 'ChatGPT', 'LangChain', 'LlamaIndex', 'Hugging Face', 'RAG',
      'Vector Databases', 'Multi-Agent Systems', 'Prompt Engineering', 'Context Memory', 'n8n', 'Zapier', 'Make', 'Automation',
    ],
  },
  {
    id: 'chatbots',
    color: COLORS.coral,
    tools: ['Dialogflow', 'Rasa', 'Botpress', 'Stripe', 'Webhooks', 'API Integration', 'ERP', 'CRM'],
  },
  {
    id: 'tools',
    color: COLORS.slate,
    tools: ['Git', 'GitHub', 'DevOps', 'Agile', 'Cloud Hosting', 'Performance Monitoring'],
  },
  {
    id: 'mobile',
    color: '#C99016',
    tools: [...MOBILE.ios, ...MOBILE.android, ...MOBILE.cross],
    subgroups: [
      { id: 'ios', tools: MOBILE.ios },
      { id: 'android', tools: MOBILE.android },
      { id: 'cross', tools: MOBILE.cross },
    ],
  },
  {
    id: 'graphic',
    color: '#7A6A9B',
    tools: [
      'Figma', 'Photoshop', 'Illustrator', 'InDesign', 'Canva Pro',
      'Brand Identity', 'Logo Design', 'Typography', 'Poster & Editorial Design', 'UI/UX Design', 'Apparel Design',
    ],
  },
  {
    id: 'video',
    color: '#35607A',
    tools: [
      'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Audition',
      'Video Editing', 'Motion Graphics', 'Color Grading', 'Sound Design', 'Storyboarding', 'Social Video',
    ],
  },
];

/** Every distinct skill in the toolkit. */
export const TOOL_COUNT = new Set(TOOL_GROUPS.flatMap((g) => g.tools)).size;

/**
 * Third-party media used on the site (from Wikimedia Commons).
 * Attribution is a licence requirement: keep this list in sync with what the site shows.
 */
export const MEDIA_CREDITS: { label: string; author: string; license: string; source: string }[] = [
  {
    label: 'Atacama Desert Panorama',
    author: 'D. Schreiner and S. Degezelle / ESO',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Atacama_Desert_Panorama_(img_2303).jpg',
  },
];
