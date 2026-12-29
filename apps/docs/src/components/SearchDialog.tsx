'use client';

import {
  Badge,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  toast,
} from '@heyomyui/ui';
import { useRouter } from 'next/navigation';
import { COMPONENTS_META } from '@/data/components-meta';
import { DOCS_LINKS } from '@/data/docs-nav';
import { SEARCH_TERMS } from '@/data/search-terms';

/** Loaded the first time someone searches, along with the text it searches through. */
export default function SearchDialog({
  open,
  onOpenChange,
  dark,
  onToggleTheme,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dark: boolean;
  onToggleTheme: () => void;
}) {
  const router = useRouter();
  const close = () => onOpenChange(false);
  const go = (href: string) => {
    close();
    router.push(href);
  };

  const copyText = async (load: () => Promise<string>, title: string) => {
    close();
    try {
      await navigator.clipboard.writeText(await load());
      toast.success(title);
    } catch {
      toast.error('Could not copy', { description: 'Try again.' });
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search heyomyui">
      <CommandInput placeholder="Search components and guides" />
      <CommandList>
        <CommandEmpty>Nothing found. Try what it does, like “upload” or “confirm”.</CommandEmpty>
        <CommandGroup heading="Guides">
          {DOCS_LINKS.map((item) => (
            <CommandItem key={item.href} value={item.label} onSelect={() => go(item.href)}>
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Components">
          {COMPONENTS_META.map((item) => (
            <CommandItem
              key={item.slug}
              value={item.name}
              keywords={[
                item.category,
                item.description,
                ...(SEARCH_TERMS[item.slug]?.terms ?? []),
              ]}
              onSelect={() => go(`/components/${item.slug}`)}
            >
              <span>{item.name}</span>
              <Badge size="sm" style={{ marginLeft: 'auto' }}>
                {item.category}
              </Badge>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem
            value="Toggle light and dark theme"
            onSelect={() => {
              close();
              onToggleTheme();
            }}
          >
            Switch to {dark ? 'light' : 'dark'} theme
          </CommandItem>
          <CommandItem
            value="Copy install command"
            onSelect={() =>
              copyText(
                async () => 'npm install @heyomyui/ui @heyomyui/themes',
                'Copied install command',
              )
            }
          >
            Copy install command
          </CommandItem>
          <CommandItem
            value="Copy docs for your coding agent"
            keywords={['llms', 'markdown']}
            onSelect={() =>
              copyText(async () => {
                const response = await fetch('/llms-full.txt');
                if (!response.ok) throw new Error('Docs unavailable');
                return response.text();
              }, 'Copied the full docs as Markdown')
            }
          >
            Copy docs for your coding agent
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
