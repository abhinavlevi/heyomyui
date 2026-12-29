---
'@heyomyui/ui': minor
'@heyomyui/animations': patch
'@heyomyui/hooks': patch
'@heyomyui/themes': patch
'@heyomyui/tokens': patch
---

Fix `require()` in every package, which pointed at files the build does not create.

**New**

- `label`, `description` and `error` on Input, Textarea and SelectTrigger. `description` on Switch.
- `toast.success`, `toast.error`, `toast.warning`, `toast.loading`, `toast.promise`, `toast.dismiss`, toast actions, and updating a toast by `id`.
- DataTable: `loading`, `defaultSort`, column `sortValue`, partial selection, and rows typed with a plain interface.
- Command: `keywords`, `shouldFilter`, and matching on rich content.
- Textarea `autoResize`, Avatar `name` and `src`, Card `asChild`, Dialog `size` and `DialogBody`, vertical Tabs, `info` Badge.
- Open and close motion for overlays, toasts and Accordion, off when reduced motion is requested.

**Fixed**

- Long Select, DropdownMenu and Popover content scrolls instead of leaving the screen.
- DropdownMenu opens above Dialog.
- Controls inside Input adornments can be clicked and are exposed to screen readers.
- Command follows screen order, scrolls to the active item, and ignores Enter during text composition.
- DataTable sorts dates by time and numbers in text naturally.
- Tooltip no longer needs a TooltipProvider.
- Controls size correctly in apps without a CSS reset.

**Changed**

- A loading Button uses `aria-disabled` instead of `disabled`, so it keeps focus. Tests that check for `disabled` need updating.
- The tooltip delay is 300ms, down from 700ms.
