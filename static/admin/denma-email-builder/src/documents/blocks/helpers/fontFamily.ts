import catalog from './googleFonts.json';

export type Face = { key: string; label: string; value: string; group: string; url?: string; fallback?: string };
const original = [
  {
    key: 'MODERN_SANS',
    label: 'Modern sans',
    value: '"Helvetica Neue", "Arial Nova", "Nimbus Sans", Arial, sans-serif',
  },
  {
    key: 'BOOK_SANS',
    label: 'Book sans',
    value: 'Optima, Candara, "Noto Sans", source-sans-pro, sans-serif',
  },
  {
    key: 'ORGANIC_SANS',
    label: 'Organic sans',
    value: 'Seravek, "Gill Sans Nova", Ubuntu, Calibri, "DejaVu Sans", source-sans-pro, sans-serif',
  },
  {
    key: 'GEOMETRIC_SANS',
    label: 'Geometric sans',
    value: 'Avenir, "Avenir Next LT Pro", Montserrat, Corbel, "URW Gothic", source-sans-pro, sans-serif',
  },
  {
    key: 'HEAVY_SANS',
    label: 'Heavy sans',
    value:
      'Bahnschrift, "DIN Alternate", "Franklin Gothic Medium", "Nimbus Sans Narrow", sans-serif-condensed, sans-serif',
  },
  {
    key: 'ROUNDED_SANS',
    label: 'Rounded sans',
    value:
      'ui-rounded, "Hiragino Maru Gothic ProN", Quicksand, Comfortaa, Manjari, "Arial Rounded MT Bold", Calibri, source-sans-pro, sans-serif',
  },
  {
    key: 'MODERN_SERIF',
    label: 'Modern serif',
    value: 'Charter, "Bitstream Charter", "Sitka Text", Cambria, serif',
  },
  {
    key: 'BOOK_SERIF',
    label: 'Book serif',
    value: '"Iowan Old Style", "Palatino Linotype", "URW Palladio L", P052, serif',
  },
  {
    key: 'MONOSPACE',
    label: 'Monospace',
    value: '"Nimbus Mono PS", "Courier New", "Cutive Mono", monospace',
  },
  {
    key: 'SYSTEM_SANS',
    label: 'System sans',
    value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  },
];

const local = [
  ['Arial', 'Arial, Helvetica, sans-serif'],
  ['Arial Black', '"Arial Black", Arial, sans-serif'],
  ['Century Gothic', '"Century Gothic", Futura, Arial, sans-serif'],
  ['Courier New', '"Courier New", Courier, monospace'],
  ['Geneva', 'Geneva, Verdana, sans-serif'],
  ['Georgia', 'Georgia, "Times New Roman", serif'],
  ['Lucida Grande', '"Lucida Grande", "Lucida Sans Unicode", Verdana, sans-serif'],
  ['New York', '"New York", Georgia, serif'],
  ['Tahoma', 'Tahoma, Verdana, sans-serif'],
  ['Times New Roman', '"Times New Roman", Times, serif'],
  ['Verdana', 'Verdana, Geneva, sans-serif'],
  ['Helvetica', 'Helvetica, Arial, sans-serif'],
  ['Trebuchet MS', '"Trebuchet MS", Arial, sans-serif'],
  ['Palatino', 'Palatino, "Palatino Linotype", Georgia, serif'],
];

const system = original.find(f => f.key === 'SYSTEM_SANS')!;
export const FONT_FAMILIES: Face[] = [
  { ...system, group: 'Email fonts' },
  ...local.map(([label, value]) => ({ label, value, key: label.toUpperCase().replaceAll(' ', '_'), group: 'Email fonts' })),
  ...original.filter(f => f !== system).map(f => ({ ...f, group: 'Font combinations' })),
  ...catalog.map(([label, category, styles]) => {
    const fallback = category === 'monospace' ? 'Courier New' :
      ['serif','handwriting'].includes(category) ? 'Georgia' : 'Arial';
    const stack = local.find(([name]) => name === fallback)![1];
    return {
      label, key: 'GOOGLE_' + label.replaceAll(' ', '_'), group: 'Google Fonts',
      fallback, value: '"' + label + '", ' + stack,
      url: 'https://fonts.googleapis.com/css2?family=' + label.replaceAll(' ', '+') +
        ':ital,wght@' + styles + '&display=swap',
    };
  }),
];

export const FONT_FAMILY_NAMES = FONT_FAMILIES.map(f => f.key) as [string, ...string[]];
export const faces = new Map(FONT_FAMILIES.map(f => [f.key, f]));
export const getFontFamily = (key?: string | null) => key ? faces.get(key)?.value : undefined;
export const getLayoutFont = (key?: string | null) => getFontFamily(key) ?? faces.get('MODERN_SANS')!.value;

// Import only faces chosen in this message. Never use a URL supplied by a draft.
export function fontURLs(blocks: Record<string, {data?: unknown}>) {
  const urls = new Set<string>();
  for (const block of Object.values(blocks)) {
    const data = block?.data as {fontFamily?: string; style?: {fontFamily?: string}} | undefined;
    for (const key of [data?.fontFamily, data?.style?.fontFamily]) {
      const url = key && faces.get(key)?.url;
      if (url) urls.add(url);
    }
  }
  return [...urls];
}

// Return a separate preview. Never replace the writer's selections in the saved draft.
export function fallbackPreview<T extends Record<string, { data?: unknown }>>(blocks: T): T {
  const preview = structuredClone(blocks);
  for (const block of Object.values(preview)) {
    const data = block?.data as {fontFamily?: string; style?: {fontFamily?: string}} | undefined;
    for (const style of [data, data?.style]) {
      if (!style?.fontFamily) continue;
      const fallback = faces.get(style.fontFamily)?.fallback;
      if (fallback) style.fontFamily = fallback.toUpperCase().replaceAll(' ', '_');
    }
  }
  return preview;
}
