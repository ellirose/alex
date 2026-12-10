/**
 * Web and mobile projects shown in the Projects section. Copy (title, summary, features)
 * lives in the dictionaries under `work.items[id]`; images are in /public/projects.
 */

export type Platform = 'web' | 'mobile';
export type ProjectTag = 'commerce' | 'booking' | 'ai';
export type ProjectFilter = 'all' | Platform | ProjectTag;

export type Project = {
  id: string;
  platform: Platform;
  tags: ProjectTag[];
  /** Tool names, keyed into TOOL_ICONS. Empty when the stack isn't part of the showcase. */
  stack: string[];
  image: string;
};

const p = (id: string, platform: Platform, tags: ProjectTag[], stack: string[]): Project => ({
  id,
  platform,
  tags,
  stack,
  image: `/projects/${id}.jpg`,
});

export const PROJECTS: Project[] = [
  p('resortapp', 'mobile', ['booking', 'ai'], ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'OpenAI API', 'Stripe']),
  p('ign-mirage', 'web', [], ['Next.js', 'Node.js', 'PostgreSQL', 'TikTok API', 'YouTube API']),
  p('estore', 'web', ['commerce'], ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Cloudinary']),
  p('desert-safari', 'mobile', ['booking'], ['React Native', 'Node.js', 'PostgreSQL', 'Google Maps API', 'Stripe']),
  p('energen', 'web', ['booking'], ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Google Calendar API']),
  p('freshly', 'mobile', ['commerce'], ['React Native', 'Node.js', 'PostgreSQL', 'Stripe', 'Google Maps API']),
  p('accounting', 'web', [], ['Next.js', 'Node.js', 'PostgreSQL', 'QuickBooks API', 'Stripe']),
  p('ai-video', 'mobile', ['ai'], []),
  p('freight', 'web', [], ['React.js', 'Node.js', 'PostgreSQL', 'Google Maps API', 'Twilio API']),
  p('collagin', 'mobile', ['ai'], []),
  p('excon', 'web', [], ['Next.js', 'Node.js', 'PostgreSQL', 'Google Maps API', 'SendGrid API']),
  p('playfunnel', 'web', ['ai'], ['Make', 'n8n', 'Zapier', 'Meta', 'HubSpot']),
  p('fashi', 'web', ['commerce'], ['React.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Cloudinary']),
  p('minute-pizza', 'mobile', ['commerce'], ['Google Maps API', 'Google Pay']),
  p('hvac', 'web', ['booking'], ['Next.js', 'Node.js', 'PostgreSQL', 'Google Maps API', 'Twilio API']),
  p('dentista', 'web', ['booking'], ['Next.js', 'TypeScript', 'Tailwind CSS']),
  p('selling', 'web', ['commerce'], ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js']),
  p('fox-university', 'web', [], ['HTML5', 'CSS3', 'JavaScript']),
  p('edustage', 'web', [], []),
];

/** All showcase images share one size. */
export const PROJECT_IMAGE = { w: 1672, h: 941 };

export const PROJECT_FILTERS: ProjectFilter[] = ['all', 'web', 'mobile', 'commerce', 'booking', 'ai'];

export const FILTER_COLORS: Record<ProjectFilter, string> = {
  all: '#1E2B3A',
  web: '#BC5C33',
  mobile: '#C99016',
  commerce: '#2A7C8E',
  booking: '#3F7F63',
  ai: '#A0526E',
};

export function projectsFor(filter: ProjectFilter): Project[] {
  if (filter === 'all') return PROJECTS;
  if (filter === 'web' || filter === 'mobile') return PROJECTS.filter((x) => x.platform === filter);
  return PROJECTS.filter((x) => x.tags.includes(filter));
}

export const countFor = (filter: ProjectFilter) => projectsFor(filter).length;
