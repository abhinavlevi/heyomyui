'use client';

import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Input } from '../Input/Input';
import { Skeleton } from '../Skeleton/Skeleton';

export interface DataTableColumn<TData> {
  id: string;
  header: ReactNode;
  accessorKey?: keyof TData;
  cell?: (row: TData) => ReactNode;
  sortable?: boolean;
  /** Value to sort by, for computed columns or custom orders. Defaults to `accessorKey`. */
  sortValue?: (row: TData) => unknown;
  align?: 'left' | 'center' | 'right';
}

export type SortDirection = 'asc' | 'desc' | null;

export interface DataTableProps<TData extends object> {
  data: TData[];
  columns: DataTableColumn<TData>[];
  getRowId?: (row: TData, index: number) => string;
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  selectedRowIds?: string[];
  onSelectedRowIdsChange?: (ids: string[]) => void;
  pageSize?: number;
  defaultSort?: { columnId: string; direction: 'asc' | 'desc' };
  /** Shows placeholder rows, or dims the current rows while they refresh. */
  loading?: boolean;
  emptyMessage?: ReactNode;
  className?: string;
  caption?: string;
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

function compareValues(a: unknown, b: unknown): number {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return collator.compare(String(a), String(b));
}

export function DataTable<TData extends object>({
  data,
  columns,
  getRowId = (_row, index) => String(index),
  searchable = false,
  searchPlaceholder = 'Filter rows...',
  selectable = false,
  selectedRowIds: controlledSelectedIds,
  onSelectedRowIdsChange,
  pageSize,
  defaultSort,
  loading = false,
  emptyMessage = 'No records found.',
  className,
  caption,
}: DataTableProps<TData>) {
  const [query, setQuery] = useState('');
  const [sortCol, setSortCol] = useState<string | null>(defaultSort?.columnId ?? null);
  const [sortDir, setSortDir] = useState<SortDirection>(defaultSort?.direction ?? null);
  const [page, setPage] = useState(0);
  const [internalSelectedIds, setInternalSelectedIds] = useState<string[]>([]);

  const selectedIds = controlledSelectedIds ?? internalSelectedIds;
  const setSelectedIds = (next: string[]) => {
    if (controlledSelectedIds === undefined) setInternalSelectedIds(next);
    onSelectedRowIdsChange?.(next);
  };

  const indexedRows = useMemo(
    () => data.map((row, index) => ({ row, id: getRowId(row, index) })),
    [data, getRowId],
  );

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexedRows;
    return indexedRows.filter(({ row }) =>
      columns.some((col) => {
        if (!col.accessorKey) return false;
        const val = row[col.accessorKey];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
      }),
    );
  }, [indexedRows, query, columns]);

  const sortedRows = useMemo(() => {
    if (!sortCol || !sortDir) return filteredRows;
    const column = columns.find((c) => c.id === sortCol);
    if (!column) return filteredRows;
    const { accessorKey, sortValue } = column;
    const valueOf = (row: TData) =>
      sortValue ? sortValue(row) : accessorKey ? row[accessorKey] : undefined;

    return [...filteredRows].sort((a, b) => {
      const av = valueOf(a.row);
      const bv = valueOf(b.row);
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      const cmp = compareValues(av, bv);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filteredRows, sortCol, sortDir, columns]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(sortedRows.length / pageSize)) : 1;
  const hasPages = Boolean(pageSize && sortedRows.length > pageSize);
  const safePage = Math.min(page, totalPages - 1);
  const visibleRows = useMemo(() => {
    if (!pageSize) return sortedRows;
    const start = safePage * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, pageSize, safePage]);

  const toggleSort = (colId: string) => {
    if (sortCol !== colId) {
      setSortCol(colId);
      setSortDir('asc');
    } else if (sortDir === 'asc') {
      setSortDir('desc');
    } else {
      setSortCol(null);
      setSortDir(null);
    }
    setPage(0);
  };

  const selectedSet = new Set(selectedIds);
  const visibleSelectedCount = visibleRows.filter((r) => selectedSet.has(r.id)).length;
  const allVisibleSelected = visibleRows.length > 0 && visibleSelectedCount === visibleRows.length;

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(visibleRows.map((r) => r.id));
      setSelectedIds(selectedIds.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...visibleRows.map((r) => r.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className={cx('hy-datatable', className)}>
      {searchable ? (
        <div className="hy-datatable-toolbar">
          <div className="hy-datatable-search">
            <Input
              size="sm"
              placeholder={searchPlaceholder}
              leftElement={<Search size={14} />}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              aria-label={searchPlaceholder}
            />
          </div>
        </div>
      ) : null}

      <div className="hy-datatable-scroll">
        <table className="hy-datatable-table" aria-busy={loading || undefined}>
          {caption ? <caption className="hy-sr-only">{caption}</caption> : null}
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className="hy-datatable-th" style={{ width: 40 }}>
                  <Checkbox
                    size="sm"
                    aria-label="Select all rows"
                    checked={
                      allVisibleSelected || (visibleSelectedCount > 0 ? 'indeterminate' : false)
                    }
                    disabled={visibleRows.length === 0}
                    onCheckedChange={toggleAllVisible}
                  />
                </th>
              ) : null}
              {columns.map((col) => {
                const isSorted = sortCol === col.id ? sortDir : null;
                return (
                  <th
                    key={col.id}
                    scope="col"
                    className="hy-datatable-th"
                    style={{ textAlign: col.align ?? 'left' }}
                    aria-sort={
                      isSorted === 'asc'
                        ? 'ascending'
                        : isSorted === 'desc'
                          ? 'descending'
                          : col.sortable
                            ? 'none'
                            : undefined
                    }
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        className="hy-datatable-sort-btn"
                        onClick={() => toggleSort(col.id)}
                      >
                        <span>{col.header}</span>
                        {isSorted === 'asc' ? (
                          <ArrowUp size={13} aria-hidden="true" />
                        ) : isSorted === 'desc' ? (
                          <ArrowDown size={13} aria-hidden="true" />
                        ) : (
                          <ArrowUpDown size={13} style={{ opacity: 0.45 }} aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading && data.length === 0 ? (
              Array.from({ length: pageSize ?? 5 }, (_, index) => (
                <tr key={index} className="hy-datatable-tr">
                  <td colSpan={columns.length + (selectable ? 1 : 0)} className="hy-datatable-td">
                    {index === 0 ? <span className="hy-sr-only">Loading</span> : null}
                    <Skeleton width={`${85 - (index % 3) * 15}%`} />
                  </td>
                </tr>
              ))
            ) : visibleRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="hy-datatable-empty">
                  {emptyMessage}
                  {query ? (
                    <div className="hy-datatable-reset">
                      <Button size="sm" variant="outline" onClick={() => setQuery('')}>
                        Clear search
                      </Button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ) : (
              visibleRows.map(({ row, id }) => (
                <tr
                  key={id}
                  className="hy-datatable-tr"
                  data-selected={(selectable && selectedSet.has(id)) || undefined}
                >
                  {selectable ? (
                    <td className="hy-datatable-td">
                      <Checkbox
                        size="sm"
                        aria-label={`Select row ${id}`}
                        checked={selectedSet.has(id)}
                        onCheckedChange={() => toggleRow(id)}
                      />
                    </td>
                  ) : null}
                  {columns.map((col) => (
                    <td
                      key={col.id}
                      className="hy-datatable-td"
                      style={{ textAlign: col.align ?? 'left' }}
                    >
                      {col.cell
                        ? col.cell(row)
                        : col.accessorKey
                          ? String(row[col.accessorKey] ?? '')
                          : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectable || hasPages ? (
        <div className="hy-datatable-footer">
          <span aria-live="polite">
            {[
              selectable && `${selectedIds.length} of ${data.length} selected`,
              hasPages && `Page ${safePage + 1} of ${totalPages} (${sortedRows.length} total)`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
          {hasPages ? (
            <div className="hy-datatable-pagination">
              <Button
                size="sm"
                variant="outline"
                disabled={safePage === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
              >
                Previous
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={safePage >= totalPages - 1}
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              >
                Next
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
