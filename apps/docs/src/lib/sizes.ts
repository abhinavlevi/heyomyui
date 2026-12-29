import sizes from '@/data/sizes.json';

export const TOTAL_SIZE = sizes.all;
export const CSS_SIZE = sizes.css;
export const COMPONENT_SIZES: Record<string, number> = sizes.components;

/** Bytes as kB, with one decimal. */
export const formatSize = (bytes: number) => `${(bytes / 1000).toFixed(1)} kB`;
