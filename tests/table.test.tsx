import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Table, type TableColumn } from '../src/components/data-display/table'
import { siteContent } from '../src/registry/content'

interface SampleRow extends Record<string, unknown> {
  id: string
  name: string
  age: number
}

const columns: TableColumn<SampleRow>[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'age', label: 'Age', sortable: true },
]

const rows: SampleRow[] = [
  { id: '1', name: 'Charlie', age: 30 },
  { id: '2', name: 'Alice', age: 25 },
  { id: '3', name: 'Bob', age: 35 },
]

describe('Table component', () => {
  it('renders header row, body rows, and empty state', () => {
    const { rerender } = render(<Table columns={columns} data={rows} getRowKey={(r) => r.id} />)

    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('Charlie')).toBeInTheDocument()
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()

    rerender(<Table columns={columns} data={[]} />)
    expect(screen.getByText(siteContent.table.empty)).toBeInTheDocument()
  })

  it('cycles aria-sort between none, ascending, descending, and updates row order', () => {
    render(<Table columns={columns} data={rows} getRowKey={(r) => r.id} />)

    const nameHeader = screen.getByRole('columnheader', { name: 'Name' })
    const ageHeader = screen.getByRole('columnheader', { name: 'Age' })
    const nameSortButton = screen.getByRole('button', { name: 'Name' })

    expect(nameHeader).toHaveAttribute('aria-sort', 'none')
    expect(ageHeader).toHaveAttribute('aria-sort', 'none')

    // Click 1: ascending (Alice, Bob, Charlie)
    fireEvent.click(nameSortButton)
    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
    expect(screen.getByTestId('sort-asc-name')).toBeInTheDocument()

    let bodyRows = screen.getAllByRole('row').slice(1)
    expect(bodyRows[0]).toHaveTextContent('Alice')
    expect(bodyRows[1]).toHaveTextContent('Bob')
    expect(bodyRows[2]).toHaveTextContent('Charlie')

    // Click 2: descending (Charlie, Bob, Alice)
    fireEvent.click(nameSortButton)
    expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
    expect(screen.getByTestId('sort-desc-name')).toBeInTheDocument()

    bodyRows = screen.getAllByRole('row').slice(1)
    expect(bodyRows[0]).toHaveTextContent('Charlie')
    expect(bodyRows[1]).toHaveTextContent('Bob')
    expect(bodyRows[2]).toHaveTextContent('Alice')

    // Click 3: none (restores original order: Charlie, Alice, Bob)
    fireEvent.click(nameSortButton)
    expect(nameHeader).toHaveAttribute('aria-sort', 'none')

    bodyRows = screen.getAllByRole('row').slice(1)
    expect(bodyRows[0]).toHaveTextContent('Charlie')
    expect(bodyRows[1]).toHaveTextContent('Alice')
    expect(bodyRows[2]).toHaveTextContent('Bob')
  })

  it('sorts numeric columns accurately and calls onSort callback', () => {
    const handleSort = vi.fn()
    render(<Table columns={columns} data={rows} onSort={handleSort} getRowKey={(r) => r.id} />)

    const ageSortButton = screen.getByRole('button', { name: 'Age' })
    fireEvent.click(ageSortButton)

    expect(handleSort).toHaveBeenCalledWith('age', 'ascending')
    const bodyRows = screen.getAllByRole('row').slice(1)
    expect(bodyRows[0]).toHaveTextContent('Alice') // 25
    expect(bodyRows[1]).toHaveTextContent('Charlie') // 30
    expect(bodyRows[2]).toHaveTextContent('Bob') // 35
  })
})

