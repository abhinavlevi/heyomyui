'use client';

import { useEffect, useState } from 'react';

export interface TocItem {
  id: string;
  label: string;
  nested?: boolean;
}

/** Links to each section, with the one being read marked. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        const first = items.find(({ id }) => visible.has(id));
        if (first) setActive(first.id);
      },
      // A band near the top of the window, just below the header.
      { rootMargin: '-80px 0px -65% 0px' },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul>
      {items.map(({ id, label, nested }) => (
        <li key={id} data-nested={nested || undefined}>
          <a href={`#${id}`} aria-current={id === active ? 'true' : undefined}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
