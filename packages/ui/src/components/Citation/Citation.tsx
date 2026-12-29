'use client';

import { ExternalLink } from 'lucide-react';
import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover/Popover';

export interface CitationSource {
  title: string;
  /** Only `http:` and `https:` URLs become links. Model output is untrusted input. */
  url?: string;
  snippet?: string;
}

function parseWebUrl(url: string | undefined): URL | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed : null;
  } catch {
    return null;
  }
}

function SourceBody({ source }: { source: CitationSource }) {
  const url = parseWebUrl(source.url);
  return (
    <>
      {url ? (
        <a
          className="hy-citation__title"
          href={url.href}
          target="_blank"
          rel="noopener noreferrer nofollow"
        >
          {source.title}
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      ) : (
        <span className="hy-citation__title">{source.title}</span>
      )}
      {url ? <span className="hy-citation__host">{url.hostname}</span> : null}
      {source.snippet ? <p className="hy-citation__snippet">{source.snippet}</p> : null}
    </>
  );
}

export interface CitationProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  index: number;
  source: CitationSource;
}

export const Citation = forwardRef<HTMLButtonElement, CitationProps>(
  ({ className, index, source, ...props }, ref) => (
    <Popover>
      <PopoverTrigger asChild>
        <button
          ref={ref}
          type="button"
          aria-label={`Source ${index}: ${source.title}`}
          className={cx('hy-citation', className)}
          {...props}
        >
          {index}
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="hy-citation__card"
        align="start"
        aria-label={`Source ${index}: ${source.title}`}
      >
        <SourceBody source={source} />
      </PopoverContent>
    </Popover>
  ),
);
Citation.displayName = 'Citation';

export interface SourceListProps extends HTMLAttributes<HTMLOListElement> {
  sources: CitationSource[];
}

export const SourceList = forwardRef<HTMLOListElement, SourceListProps>(
  ({ className, sources, ...props }, ref) => (
    <ol ref={ref} aria-label="Sources" className={cx('hy-source-list', className)} {...props}>
      {sources.map((source, index) => (
        <li key={`${index}-${source.title}`} className="hy-source-list__item">
          <SourceBody source={source} />
        </li>
      ))}
    </ol>
  ),
);
SourceList.displayName = 'SourceList';
