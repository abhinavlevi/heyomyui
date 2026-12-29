'use client';

import { useControllableState } from '@heyomyui/hooks';
import { ChevronRight, File, Folder, FolderOpen } from 'lucide-react';
import {
  forwardRef,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cx } from '../../utils/cx';
import { buildTree, type FileTreeFile, type FileTreeStatus, type TreeNode } from './buildTree';

export type { FileTreeFile, FileTreeStatus } from './buildTree';

export interface FileTreeProps extends Omit<HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  files: FileTreeFile[];
  /** Accessible name of the tree. */
  label?: string;
  /** Path of the open file. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (path: string) => void;
  /** Folders that start closed. */
  defaultCollapsed?: string[];
}

const STATUS_TEXT: Record<FileTreeStatus, [mark: string, text: string]> = {
  added: ['A', 'added'],
  modified: ['M', 'modified'],
  deleted: ['D', 'deleted'],
};

interface Row {
  node: TreeNode;
  level: number;
  position: number;
  size: number;
}

export const FileTree = forwardRef<HTMLUListElement, FileTreeProps>(
  (
    {
      className,
      files,
      label = 'Files',
      value,
      defaultValue = '',
      onValueChange,
      defaultCollapsed = [],
      ...props
    },
    ref,
  ) => {
    const [selected, setSelected] = useControllableState({
      value,
      defaultValue,
      onChange: onValueChange,
    });
    const [collapsed, setCollapsed] = useState(() => new Set(defaultCollapsed));
    const [focused, setFocused] = useState<string | null>(null);
    const items = useRef(new Map<string, HTMLLIElement>());
    const tree = useMemo(() => buildTree(files), [files]);

    const rows: Row[] = [];
    const add = (nodes: TreeNode[], level: number) =>
      nodes.forEach((node, index) => {
        rows.push({ node, level, position: index + 1, size: nodes.length });
        if (!collapsed.has(node.path)) add(node.children, level + 1);
      });
    add(tree, 1);

    // One row is in the tab order: the last one used, else the open file, else the first.
    const has = (path: string | null) => rows.some((row) => row.node.path === path);
    const tabStop = has(focused) ? focused : has(selected) ? selected : rows[0]?.node.path;

    const setOpen = (path: string, open: boolean) =>
      setCollapsed((current) => {
        const next = new Set(current);
        if (open) next.delete(path);
        else next.add(path);
        return next;
      });
    const activate = (node: TreeNode) => {
      if (node.file) setSelected(node.path);
      else setOpen(node.path, collapsed.has(node.path));
    };

    const onKeyDown = (event: KeyboardEvent, index: number) => {
      const { node, level } = rows[index]!;
      const open = !node.file && !collapsed.has(node.path);
      const focus = (row?: Row) => row && items.current.get(row.node.path)?.focus();
      switch (event.key) {
        case 'ArrowDown':
          focus(rows[index + 1]);
          break;
        case 'ArrowUp':
          focus(rows[index - 1]);
          break;
        case 'Home':
          focus(rows[0]);
          break;
        case 'End':
          focus(rows[rows.length - 1]);
          break;
        case 'ArrowRight':
          if (open) focus(rows[index + 1]);
          else if (!node.file) setOpen(node.path, true);
          break;
        case 'ArrowLeft':
          if (open) setOpen(node.path, false);
          else
            focus(
              rows
                .slice(0, index)
                .reverse()
                .find((row) => row.level < level),
            );
          break;
        case 'Enter':
        case ' ':
          activate(node);
          break;
        default:
          return;
      }
      event.preventDefault();
    };

    return (
      <ul
        ref={ref}
        role="tree"
        aria-label={label}
        className={cx('hy-file-tree', className)}
        {...props}
      >
        {rows.map(({ node, level, position, size }, index) => {
          const open = !node.file && !collapsed.has(node.path);
          const { status, additions, deletions } = node.file ?? {};
          const FolderIcon = open ? FolderOpen : Folder;
          return (
            <li
              key={node.path}
              ref={(element) => {
                if (element) items.current.set(node.path, element);
                else items.current.delete(node.path);
              }}
              role="treeitem"
              aria-level={level}
              aria-posinset={position}
              aria-setsize={size}
              aria-expanded={node.file ? undefined : open}
              aria-selected={node.file ? selected === node.path : undefined}
              tabIndex={node.path === tabStop ? 0 : -1}
              data-status={status}
              className="hy-file-tree__row"
              style={{ '--hy-depth': level - 1 } as CSSProperties}
              onFocus={() => setFocused(node.path)}
              onClick={() => activate(node)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="hy-file-tree__chevron"
                data-open={open || undefined}
                style={node.file ? { visibility: 'hidden' } : undefined}
              />
              {node.file ? (
                <File size={14} aria-hidden="true" />
              ) : (
                <FolderIcon size={14} aria-hidden="true" />
              )}
              <span className="hy-file-tree__name">{node.name}</span>
              {additions || deletions ? (
                <span className="hy-file-tree__counts">
                  {additions ? (
                    <span data-kind="added">
                      +{additions}
                      <span className="hy-sr-only"> lines</span>
                    </span>
                  ) : null}
                  {deletions ? (
                    <span data-kind="deleted">
                      <span aria-hidden="true">−</span>
                      <span className="hy-sr-only">minus </span>
                      {deletions}
                    </span>
                  ) : null}
                </span>
              ) : null}
              {status ? (
                <span className="hy-file-tree__status">
                  <span aria-hidden="true">{STATUS_TEXT[status][0]}</span>
                  <span className="hy-sr-only">, {STATUS_TEXT[status][1]}</span>
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    );
  },
);
FileTree.displayName = 'FileTree';
