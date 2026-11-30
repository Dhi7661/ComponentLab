import * as React from 'react'
import { cn } from '../../utils/cn'
import { siteContent } from '../../registry/content'

export type SortDirection = 'ascending' | 'descending' | 'none'

export interface TableColumn<T> {
  key: keyof T & string
  label: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export interface TableProps<T extends Record<string, unknown>> {
  columns: TableColumn<T>[]
  data: T[]
  getRowKey?: (row: T, index: number) => string | number
  sortColumn?: string
  sortDirection?: SortDirection
  onSort?: (columnKey: string, direction: SortDirection) => void
  emptyMessage?: string
  caption?: string
  className?: string
}

function getNextSortDirection(current: SortDirection): SortDirection {
  if (current === 'none') return 'ascending'
  if (current === 'ascending') return 'descending'
  return 'none'
}

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  getRowKey,
  sortColumn: controlledSortColumn,
  sortDirection: controlledSortDirection,
  onSort,
  emptyMessage = siteContent.table.empty,
  caption,
  className,
}: TableProps<T>) {
  const [internalSortColumn, setInternalSortColumn] = React.useState<string | null>(null)
  const [internalSortDirection, setInternalSortDirection] = React.useState<SortDirection>('none')

  const isControlled = controlledSortColumn !== undefined && controlledSortDirection !== undefined
  const activeSortColumn = isControlled ? controlledSortColumn : internalSortColumn
  const activeSortDirection = isControlled ? controlledSortDirection : internalSortDirection

  const handleSortClick = (columnKey: string) => {
    const currentDirection: SortDirection =
      activeSortColumn === columnKey ? activeSortDirection : 'none'
    const nextDirection = getNextSortDirection(currentDirection)

    if (!isControlled) {
      setInternalSortColumn(nextDirection === 'none' ? null : columnKey)
      setInternalSortDirection(nextDirection)
    }
    onSort?.(columnKey, nextDirection)
  }

  const sortedData = React.useMemo(() => {
    if (isControlled || !activeSortColumn || activeSortDirection === 'none') {
      return data
    }

    return [...data].sort((a, b) => {
      const valA = a[activeSortColumn]
      const valB = b[activeSortColumn]

      if (valA === valB) return 0
      if (valA === null || valA === undefined) return 1
      if (valB === null || valB === undefined) return -1

      let comparison = 0
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB
      } else {
        comparison = String(valA).localeCompare(String(valB))
      }

      return activeSortDirection === 'ascending' ? comparison : -comparison
    })
  }, [data, isControlled, activeSortColumn, activeSortDirection])

  return (
    <div className={cn('w-full overflow-x-auto rounded-lg border border-border bg-bg', className)}>
      <table className="w-full border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="h-12 bg-surface border-b border-border">
            {columns.map((col) => {
              const colSort: SortDirection =
                activeSortColumn === col.key ? activeSortDirection : 'none'

              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={col.sortable ? colSort : undefined}
                  className="px-4 text-sm font-semibold text-text-muted whitespace-nowrap"
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSortClick(col.key)}
                      className="inline-flex items-center gap-1.5 cursor-pointer hover:text-text transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span>{col.label}</span>
                      {colSort === 'ascending' ? (
                        <svg
                          data-testid={`sort-asc-${col.key}`}
                          className="w-4 h-4 text-primary shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                        </svg>
                      ) : colSort === 'descending' ? (
                        <svg
                          data-testid={`sort-desc-${col.key}`}
                          className="w-4 h-4 text-primary shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      ) : (
                        <svg
                          data-testid={`sort-none-${col.key}`}
                          className="w-4 h-4 text-text-muted shrink-0 opacity-60"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                        </svg>
                      )}
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr className="h-12">
              <td
                colSpan={columns.length}
                className="px-4 text-sm text-text-muted text-center"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, idx) => (
              <tr
                key={getRowKey ? getRowKey(row, idx) : idx}
                className="h-12 border-b border-border last:border-b-0 hover:bg-muted transition-colors"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 text-sm text-text">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

