import type { ImageMetadata } from 'astro';

const _all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,svg,webp,gif}',
  { eager: true }
);

export function getImageSrc(filename: string): string {
  if (!filename) return '';
  const key = `/src/assets/images/${filename}`;
  return _all[key]?.default?.src ?? `/images/${filename}`;
}

export function getImageMeta(filename: string): ImageMetadata | undefined {
  const key = `/src/assets/images/${filename}`;
  return _all[key]?.default;
}
