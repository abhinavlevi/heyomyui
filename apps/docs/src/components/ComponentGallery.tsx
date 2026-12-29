'use client';

import { Input } from '@heyomyui/ui';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { ComponentCategory } from '@/data/components-meta';
import { ComponentPreview } from './ComponentPreview';
import { POSTERS } from './GalleryPosters';

const WIDE = new Set(['agent-graph', 'run-timeline', 'data-table']);

export interface GalleryItem {
  slug: string;
  name: string;
  category: ComponentCategory;
  description: string;
  /** Other names people search for. */
  terms: string;
  size: string;
  preview: { name: string; width?: number };
}

export function ComponentGallery({
  items,
  categories,
}: {
  items: GalleryItem[];
  categories: ComponentCategory[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ComponentCategory | null>(null);

  const needle = query.trim().toLowerCase();
  const matches = items.filter(
    (item) =>
      (!category || item.category === category) &&
      `${item.name} ${item.description} ${item.terms}`.toLowerCase().includes(needle),
  );

  return (
    <>
      <div className="hy-gallery-controls">
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          leftElement={<Search size={14} />}
          placeholder="Filter by name or purpose"
          aria-label="Filter components"
        />
        <div className="hy-choice-row" role="group" aria-label="Category">
          {[null, ...categories].map((item) => (
            <button
              key={item ?? 'all'}
              type="button"
              aria-pressed={category === item}
              className="hy-filter-pill"
              onClick={() => setCategory(item)}
            >
              {item ?? 'All'}
            </button>
          ))}
        </div>
      </div>

      <p className="hy-sr-only" role="status">
        {matches.length} components shown
      </p>
      {matches.length === 0 ? (
        <p className="hy-gallery-empty">
          Nothing matches &ldquo;{query}&rdquo;. Try a broader word or another category.
        </p>
      ) : (
        <ul className="hy-gallery">
          {matches.map((item) => (
            <li
              key={item.slug}
              className="hy-gallery__card"
              data-wide={WIDE.has(item.slug) || undefined}
            >
              {/* Previews here are pictures of the component. The full page has the live one. */}
              <div className="hy-gallery__stage" inert>
                {POSTERS[item.slug] ?? <ComponentPreview slug={item.slug} {...item.preview} />}
              </div>
              <div className="hy-gallery__text">
                <div className="hy-gallery__title">
                  <Link href={`/components/${item.slug}`}>{item.name}</Link>
                  <span>{item.size}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
