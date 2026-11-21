/** Client video spots shown in the Motion section (files live in /public/video/<category>/). */

export type ClipCategory = 'clothing' | 'characters' | 'food' | 'beauty' | 'jewelry' | 'lifestyle' | 'sports';

export type Clip = {
  id: string;
  category: ClipCategory;
  src: string;
  poster: string;
  w: number;
  h: number;
  /** Seconds. */
  dur: number;
};

export const CLIP_CATEGORIES: ClipCategory[] = ['clothing', 'characters', 'food', 'beauty', 'jewelry', 'lifestyle', 'sports'];

export const CLIP_COLORS: Record<ClipCategory | 'all', string> = {
  all: '#1E2B3A',
  clothing: '#BC5C33',
  characters: '#2A7C8E',
  food: '#C99016',
  beauty: '#D9705C',
  jewelry: '#A0526E',
  lifestyle: '#5B7FA6',
  sports: '#3F7F63',
};

const RAW: Record<ClipCategory, [id: string, w: number, h: number, dur: number][]> = {
  clothing: [
    ['flower-garden-couture-presentation', 3840, 2160, 7.3],
    ['orange-blazer-flower-crown', 2160, 3840, 6.38],
    ['embroidered-floral-jacket', 2560, 1440, 8],
    ['lehenga-beach-sunset', 1920, 1080, 8],
  ],
  characters: [
    ['sunlit-anime-audio-lifestyle-character', 3840, 2160, 10],
    ['holographic-male-model', 1920, 1080, 8.23],
    ['laughing-woman-park', 3840, 2160, 5.18],
    ['sunglasses-fashion-portrait', 1920, 1080, 5.88],
  ],
  food: [
    ['fresh-oranges-paper-bag', 3840, 2160, 5.04],
    ['affogato-espresso-pour', 1212, 2160, 10.01],
    ['fresh-apple-product-display', 2160, 3840, 10],
    ['oatmeal-breakfast-showcase', 2160, 3840, 10],
    ['pastel-cupcake', 1080, 1972, 5.21],
  ],
  beauty: [
    ['glitter-eye-makeup', 1920, 1080, 5.04],
    ['lipstick-mirror', 1920, 1080, 8],
    ['wooden-sauna-wellness', 1920, 1080, 6.07],
  ],
  jewelry: [
    ['gold-ring-sparkle', 2700, 1440, 10],
    ['crown-jewelry-portrait', 3836, 2160, 10],
  ],
  lifestyle: [
    ['striped-sunglasses-fashion', 1080, 1920, 10.01],
    ['blonde-cafe-pink-outfit', 1080, 1952, 6.07],
  ],
  sports: [
    ['cheetah-tennis-player', 3840, 2160, 8],
    ['kayak-whitewater-pov', 1624, 2160, 10],
    ['barbell-gym-training', 1080, 1920, 8],
  ],
};

export const CLIPS: Record<ClipCategory, Clip[]> = Object.fromEntries(
  CLIP_CATEGORIES.map((category) => [
    category,
    RAW[category].map(([id, w, h, dur]) => ({
      id,
      category,
      src: `/video/${category}/${id}.mp4`,
      poster: `/video/${category}/${id}.jpg`,
      w,
      h,
      dur,
    })),
  ]),
) as Record<ClipCategory, Clip[]>;

const isWide = (c: Clip) => c.w / c.h > 1.3;

/** Alternate wide and tall clips so the justified rows pack evenly instead of stretching. */
function alternate(list: Clip[]): Clip[] {
  const wide = list.filter(isWide);
  const tall = list.filter((c) => !isWide(c));
  const out: Clip[] = [];
  while (wide.length || tall.length) {
    if (wide.length) out.push(wide.shift()!);
    if (tall.length) out.push(tall.shift()!);
  }
  return out;
}

/** One category, or every clip dealt round-robin across categories so "All" mixes them. */
export function clipsFor(filter: ClipCategory | 'all'): Clip[] {
  if (filter !== 'all') return alternate(CLIPS[filter]);
  const out: Clip[] = [];
  const longest = Math.max(...CLIP_CATEGORIES.map((c) => CLIPS[c].length));
  for (let i = 0; i < longest; i++) for (const c of CLIP_CATEGORIES) if (CLIPS[c][i]) out.push(CLIPS[c][i]);
  return alternate(out);
}

/** "4K", "1440p", "1080p" — from the clip's long edge. */
export function resolutionLabel(clip: Clip) {
  const long = Math.max(clip.w, clip.h);
  return long >= 3800 ? '4K' : long >= 2500 ? '1440p' : '1080p';
}

export function aspectLabel(clip: Clip) {
  const r = clip.w / clip.h;
  return r > 1.5 ? '16:9' : r < 0.7 ? '9:16' : r < 1 ? '3:4' : '1:1';
}

/** 0:08 */
export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
