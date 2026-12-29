'use client';

import { useTheme } from '@heyomyui/themes';
import { IconButton, Kbd } from '@heyomyui/ui';
import { Github, Menu, Moon, Search, Sun, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DOCS_GROUPS, DOCS_LINKS } from '@/data/docs-nav';
import { Logo } from './Logo';

const loadSearch = () => import('./SearchDialog');
const SearchDialog = dynamic(loadSearch, { ssr: false });

export interface NavCategory {
  name: string;
  items: Array<{ slug: string; name: string }>;
}

export function DocsShell({
  children,
  components,
  githubUrl,
}: {
  children: ReactNode;
  components: NavCategory[];
  githubUrl: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  // Stays true after the first search, so closing can animate.
  const [searchUsed, setSearchUsed] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  // At the top of the homepage the header is part of the hero.
  const overHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setSearchUsed(true);
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // The menu is only for small screens, so it goes away when the window grows past them.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 901px)');
    const close = () => menuRef.current?.close();
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const sidebarLink = (href: string, label: string) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={pathname === href ? 'page' : undefined}
        className={`hy-docs-sidebar__link ${
          pathname === href ? 'hy-docs-sidebar__link--active' : ''
        }`}
      >
        {label}
      </Link>
    </li>
  );

  const navContent = (
    <nav aria-label="Documentation navigation">
      {DOCS_GROUPS.map((group) => (
        <div key={group} className="hy-docs-sidebar__group">
          <h2 className="hy-docs-sidebar__heading">{group}</h2>
          <ul className="hy-docs-sidebar__list">
            {DOCS_LINKS.filter((item) => item.group === group).map((item) =>
              sidebarLink(item.href, item.label),
            )}
          </ul>
        </div>
      ))}
      {components.map((category) => (
        <div key={category.name} className="hy-docs-sidebar__group">
          <h2 className="hy-docs-sidebar__heading">{category.name}</h2>
          <ul className="hy-docs-sidebar__list">
            {category.items.map((item) => sidebarLink(`/components/${item.slug}`, item.name))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="hy-docs-shell">
      <header
        className="hy-docs-header"
        data-home={isHome || undefined}
        data-over-hero={overHero || undefined}
      >
        <div className="hy-docs-header__inner">
          <div className="hy-docs-header__left">
            <IconButton
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="hy-mobile-menu-btn"
              variant="ghost"
              size="sm"
              icon={<Menu size={18} />}
              onClick={() => menuRef.current?.showModal()}
            />
            <Link href="/" className="hy-docs-brand">
              <Logo />
            </Link>

            <nav className="hy-docs-nav" aria-label="Primary navigation">
              <Link
                href="/components"
                className={`hy-docs-nav__link ${
                  pathname.startsWith('/components') ? 'hy-docs-nav__link--active' : ''
                }`}
              >
                Components
              </Link>
              <Link
                href="/docs/introduction"
                className={`hy-docs-nav__link ${
                  pathname.startsWith('/docs') && pathname !== '/docs/theming'
                    ? 'hy-docs-nav__link--active'
                    : ''
                }`}
              >
                Documentation
              </Link>
              <Link
                href="/docs/theming"
                className={`hy-docs-nav__link ${
                  pathname === '/docs/theming' ? 'hy-docs-nav__link--active' : ''
                }`}
              >
                Themes
              </Link>
              {githubUrl ? (
                <a href={githubUrl} target="_blank" rel="noreferrer" className="hy-docs-nav__link">
                  GitHub
                </a>
              ) : (
                <Link
                  href="/docs/open-source"
                  className={`hy-docs-nav__link ${
                    pathname === '/docs/open-source' ? 'hy-docs-nav__link--active' : ''
                  }`}
                >
                  GitHub
                </Link>
              )}
            </nav>
          </div>

          <div className="hy-docs-header__actions">
            <button
              type="button"
              className="hy-search-trigger"
              onClick={() => setSearchOpen(true)}
              onPointerEnter={() => void loadSearch()}
              onFocus={() => void loadSearch()}
              aria-label="Search documentation"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
                <Search size={13} aria-hidden="true" />
                <span className="hy-search-trigger__label">Search documentation...</span>
              </span>
              <Kbd>⌘K</Kbd>
            </button>

            {githubUrl ? (
              <IconButton
                aria-label="GitHub repository"
                variant="ghost"
                size="sm"
                icon={<Github size={16} />}
                onClick={() => window.open(githubUrl, '_blank', 'noopener,noreferrer')}
              />
            ) : (
              <IconButton
                aria-label="Open-source overview"
                variant="ghost"
                size="sm"
                icon={<Github size={16} />}
                onClick={() => router.push('/docs/open-source')}
              />
            )}

            <IconButton
              aria-label="Toggle color theme"
              variant="ghost"
              size="sm"
              icon={resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              onClick={toggleTheme}
            />
          </div>
        </div>
      </header>

      {/* The browser traps focus, closes on Escape and returns focus to the button. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={menuRef}
        className="hy-menu-panel"
        aria-label="Navigation menu"
        onClick={(event) => {
          const target = event.target as HTMLElement;
          // A click on the dialog itself is a click on the backdrop.
          if (target === event.currentTarget || target.closest('a')) event.currentTarget.close();
        }}
      >
        <div className="hy-menu-panel__bar">
          <Link href="/" className="hy-docs-brand">
            <Logo />
          </Link>
          <IconButton
            aria-label="Close navigation menu"
            variant="ghost"
            icon={<X size={18} />}
            onClick={() => menuRef.current?.close()}
          />
        </div>
        <div className="hy-menu-panel__body">
          <ul className="hy-docs-sidebar__list hy-docs-sidebar__group">
            {sidebarLink('/components', 'All components')}
          </ul>
          {navContent}
        </div>
      </dialog>

      {isHome ? (
        <main style={{ flex: 1 }}>{children}</main>
      ) : (
        <div className="hy-docs-body">
          <aside className="hy-docs-sidebar">{navContent}</aside>
          <main className="hy-docs-main">{children}</main>
        </div>
      )}

      <footer className="hy-footer">
        <div className="hy-footer__inner">
          <div className="hy-footer__brand">
            <Logo />
            <p>Open-source React components for AI agent interfaces. MIT licensed.</p>
          </div>
          <nav aria-label="Guides">
            <h2>Guides</h2>
            <ul>
              {DOCS_LINKS.filter((link) => link.group !== 'Project').map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Agent components">
            <h2>Agent components</h2>
            <ul>
              {components[0]?.items.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <Link href={`/components/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Resources">
            <h2>Resources</h2>
            <ul>
              <li>
                <Link href="/components">All components</Link>
              </li>
              <li>
                <Link href="/docs/open-source">Open source</Link>
              </li>
              <li>
                <Link href="/docs/brand">Brand</Link>
              </li>
              <li>
                <a href="/llms.txt">llms.txt</a>
              </li>
              <li>
                <a href="/llms-full.txt">Docs as Markdown</a>
              </li>
              {githubUrl ? (
                <li>
                  <a href={githubUrl}>GitHub</a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </footer>

      {searchUsed ? (
        <SearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          dark={resolvedTheme === 'dark'}
          onToggleTheme={toggleTheme}
        />
      ) : null}
    </div>
  );
}
