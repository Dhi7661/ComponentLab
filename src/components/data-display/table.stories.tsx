import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table, type TableColumn } from './table'
import { siteContent } from '../../registry/content'

interface RowData extends Record<string, unknown> {
  id: string
  name: string
  role: string
  status: string
}

const columns: TableColumn<RowData>[] = [
  { key: 'name', label: siteContent.table.columns.name, sortable: true },
  { key: 'role', label: siteContent.table.columns.role, sortable: true },
  { key: 'status', label: siteContent.table.columns.status },
]

const sampleData: RowData[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Engineer', status: 'Active' },
  { id: '2', name: 'Grace Hopper', role: 'Architect', status: 'Active' },
  { id: '3', name: 'Alan Turing', role: 'Researcher', status: 'Pending' },
]

const meta = {
  title: 'Data display/Table',
  component: Table<RowData>,
  args: {
    columns,
    data: sampleData,
  },
} satisfies Meta<typeof Table<RowData>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { data: [] } }
