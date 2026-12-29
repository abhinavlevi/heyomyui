'use client';

import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cx } from '../../utils/cx';

export const avatarVariants = cva('hy-avatar', {
  variants: {
    size: {
      xs: 'hy-avatar--xs',
      sm: 'hy-avatar--sm',
      md: 'hy-avatar--md',
      lg: 'hy-avatar--lg',
      xl: 'hy-avatar--xl',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface AvatarProps
  extends
    ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {
  /** Full name. Labels the avatar and supplies its initials. */
  name?: string;
  /** Image URL, used with `name`. Initials show until it loads, or if it fails. */
  src?: string;
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  // Array.from keeps characters outside the basic plane whole.
  return picked
    .map((word) => Array.from(word ?? '')[0] ?? '')
    .join('')
    .toUpperCase();
}

export const Avatar = forwardRef<ElementRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  ({ className, size, name, src, children, ...props }, ref) => (
    <AvatarPrimitive.Root ref={ref} className={cx(avatarVariants({ size }), className)} {...props}>
      {children ??
        (name ? (
          <>
            {src ? <AvatarImage src={src} alt={name} /> : null}
            <AvatarFallback role="img" aria-label={name} delayMs={src ? 300 : undefined}>
              {getInitials(name)}
            </AvatarFallback>
          </>
        ) : null)}
    </AvatarPrimitive.Root>
  ),
);
Avatar.displayName = 'Avatar';

export type AvatarImageProps = ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>;

export const AvatarImage = forwardRef<ElementRef<typeof AvatarPrimitive.Image>, AvatarImageProps>(
  ({ className, alt = '', ...props }, ref) => (
    <AvatarPrimitive.Image
      ref={ref}
      alt={alt}
      className={cx('hy-avatar__image', className)}
      {...props}
    />
  ),
);
AvatarImage.displayName = 'AvatarImage';

export type AvatarFallbackProps = ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>;

export const AvatarFallback = forwardRef<
  ElementRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback ref={ref} className={cx('hy-avatar__fallback', className)} {...props} />
));
AvatarFallback.displayName = 'AvatarFallback';
