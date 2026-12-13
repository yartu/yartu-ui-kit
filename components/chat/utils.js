import { t } from '../../locales';

export const chatT = (key, values) => t(`Chat.${key}`, values);

export const seedIndex = (seed = '') => {
  let h = 0;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 8;
};

export const seedColors = [
  'var(--y-blue)',
  'var(--y-violet)',
  'var(--y-teal)',
  'var(--y-orange)',
  'var(--y-pink)',
  'var(--y-ocean)',
  'var(--y-indigo)',
  'var(--y-keppel)',
];

export const initialsOf = (name = '') => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  const first = Array.from(parts[0])[0] || '';
  const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : '';
  return (first + last).toUpperCase();
};

export const defineChat = (component) => ({
  install(Vue) {
    Vue.component(component.name, component);
  },
});
