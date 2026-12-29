'use client';

import * as ToastPrimitive from '@radix-ui/react-toast';
import { cva, type VariantProps } from 'class-variance-authority';
import { CircleAlert, CircleCheck, Loader2, TriangleAlert, X } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cx } from '../../utils/cx';
import { buttonVariants } from '../Button/Button';
import { useToast, type ToastMessage } from './store';

export {
  dismissToast,
  toast,
  useToast,
  type ToastInput,
  type ToastMessage,
  type ToastPromiseMessages,
} from './store';

export const ToastProvider = ToastPrimitive.Provider;

export const ToastViewport = forwardRef<
  ElementRef<typeof ToastPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport ref={ref} className={cx('hy-toast-viewport', className)} {...props} />
));
ToastViewport.displayName = 'ToastViewport';

export const toastVariants = cva('hy-toast', {
  variants: {
    variant: {
      default: '',
      success: 'hy-toast--success',
      warning: 'hy-toast--warning',
      danger: 'hy-toast--danger',
      loading: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface ToastProps
  extends
    ComponentPropsWithoutRef<typeof ToastPrimitive.Root>,
    VariantProps<typeof toastVariants> {}

export const Toast = forwardRef<ElementRef<typeof ToastPrimitive.Root>, ToastProps>(
  ({ className, variant, ...props }, ref) => (
    <ToastPrimitive.Root
      ref={ref}
      className={cx(toastVariants({ variant }), className)}
      {...props}
    />
  ),
);
Toast.displayName = 'Toast';

export const ToastTitle = forwardRef<
  ElementRef<typeof ToastPrimitive.Title>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title ref={ref} className={cx('hy-toast__title', className)} {...props} />
));
ToastTitle.displayName = 'ToastTitle';

export const ToastDescription = forwardRef<
  ElementRef<typeof ToastPrimitive.Description>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description
    ref={ref}
    className={cx('hy-toast__description', className)}
    {...props}
  />
));
ToastDescription.displayName = 'ToastDescription';

export const ToastClose = forwardRef<
  ElementRef<typeof ToastPrimitive.Close>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Close
    ref={ref}
    className={cx('hy-toast__close', className)}
    aria-label="Close notification"
    {...props}
  >
    <X size={14} aria-hidden="true" />
  </ToastPrimitive.Close>
));
ToastClose.displayName = 'ToastClose';

export const ToastAction = forwardRef<
  ElementRef<typeof ToastPrimitive.Action>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Action
    ref={ref}
    className={cx(buttonVariants({ variant: 'outline', size: 'sm' }), className)}
    {...props}
  />
));
ToastAction.displayName = 'ToastAction';

const TOAST_ICONS = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  loading: Loader2,
};

function ToastIcon({ variant }: Pick<ToastMessage, 'variant'>) {
  if (!variant || variant === 'default') return null;
  const Icon = TOAST_ICONS[variant];
  return (
    <span className="hy-toast__icon" aria-hidden="true">
      <Icon size={18} className={variant === 'loading' ? 'hy-animate-spin' : undefined} />
    </span>
  );
}

/** Renders toasts sent with `toast()`. Place one near the root of the app. */
export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <ToastProvider>
      {toasts.map((item) => (
        <Toast
          key={item.id}
          variant={item.variant}
          open={item.open !== false}
          duration={item.duration ?? (item.action ? 8000 : 4000)}
          onOpenChange={(open) => {
            if (!open) dismiss(item.id);
          }}
        >
          <ToastIcon variant={item.variant} />
          <div className="hy-toast__body">
            {item.title ? <ToastTitle>{item.title}</ToastTitle> : null}
            {item.description ? <ToastDescription>{item.description}</ToastDescription> : null}
          </div>
          {item.action ? (
            <ToastAction altText={item.action.label} onClick={item.action.onClick}>
              {item.action.label}
            </ToastAction>
          ) : null}
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
