import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const tableEntry: ComponentRegistryEntry = {
  id: 'table',
  name: siteContent.table.name,
  category: 'data-display',
  description: siteContent.table.description,
  importPath: '@/components/data-display/table',
  exampleCode: `import { Table } from '@/components/data-display/table'

export function TableExample() {
  return (
    <Table
      columns={[
        { key: 'name', label: '${siteContent.table.columns.name}', sortable: true },
        { key: 'role', label: '${siteContent.table.columns.role}', sortable: true },
      ]}
      data={[]}
    />
  )
}`,
  props: [
    {
      name: 'columns',
      type: 'TableColumn<T>[]',
      required: true,
      description: 'Column definitions including key, label, and sortable flag',
    },
    {
      name: 'data',
      type: 'T[]',
      required: true,
      description: 'Array of row objects to display in the table body',
    },
    {
      name: 'emptyMessage',
      type: 'string',
      defaultValue: `'${siteContent.table.empty}'`,
      description: 'Message rendered in a full-width row when data is empty',
      control: { type: 'text' },
    },
    {
      name: 'onSort',
      type: '(columnKey: string, direction: SortDirection) => void',
      description: 'Optional callback fired when a sortable column header is clicked',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab: moves focus to sortable column header buttons',
      'Enter / Space: cycles column sort order (none -> ascending -> descending)',
    ],
    ariaAttributes: [
      '<th> sets aria-sort="ascending" | "descending" | "none" on sortable columns',
      'Sort button accessible name matches the column label',
    ],
    contrastNotes: 'Active sort indicator uses color-primary; header uses color-surface.',
  },
  defaultProps: {
    emptyMessage: siteContent.table.empty,
  },
}

