import { SHARE_IMAGE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'heyomyui: interfaces for agents that do real work';
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage(
    'Interfaces for agents that do real work',
    'Open-source, accessible React components',
  );
}
