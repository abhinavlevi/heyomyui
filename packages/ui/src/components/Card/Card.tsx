import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export const cardVariants = cva('hy-card', {
  variants: {
    variant: {
      default: 'hy-card--default',
      elevated: 'hy-card--elevated',
      outlined: 'hy-card--outlined',
      subtle: 'hy-card--subtle',
    },
    interactive: {
      true: 'hy-card--interactive',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  /** Renders the child element as the card, such as a link. */
  asChild?: boolean;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Renders the child element, such as an `h2`, instead of an `h3`. */
  asChild?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, interactive, asChild = false, ...props }, ref) => {
    const Root = asChild ? Slot : 'div';
    return (
      <Root
        ref={ref}
        className={cx(cardVariants({ variant, interactive }), className)}
        {...props}
      />
    );
  },
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx('hy-card__header', className)} {...props} />
  ),
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const Root = asChild ? Slot : 'h3';
    return (
      <Root ref={ref} className={cx('hy-card__title', className)} {...props}>
        {children}
      </Root>
    );
  },
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cx('hy-card__description', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx('hy-card__content', className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx('hy-card__footer', className)} {...props} />
  ),
);
CardFooter.displayName = 'CardFooter';
