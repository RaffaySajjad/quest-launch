import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../table'

const mockData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
]

describe('Table', () => {
  it('renders a basic table structure', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockData.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )

    // Check headers
    expect(
      screen.getByRole('columnheader', { name: 'Name' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Email' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Role' })
    ).toBeInTheDocument()

    // Check data cells
    expect(screen.getByRole('cell', { name: 'John Doe' })).toBeInTheDocument()
    expect(
      screen.getByRole('cell', { name: 'jane@example.com' })
    ).toBeInTheDocument()
    // Use getAllByRole since there are multiple cells with 'User'
    const userCells = screen.getAllByRole('cell', { name: 'User' })
    expect(userCells).toHaveLength(2)

    // Check row count
    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(4) // 1 header + 3 data rows
  })

  it('renders table with caption', () => {
    render(
      <Table>
        <TableCaption>A list of recent users</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>John Doe</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    expect(screen.getByText('A list of recent users')).toBeInTheDocument()
  })

  it('renders table with footer', () => {
    const { container } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead className="text-right">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Product A</TableCell>
            <TableCell className="text-right">$100</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Product B</TableCell>
            <TableCell className="text-right">$200</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell className="text-right">$300</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )

    // Check footer is rendered
    const tfoot = container.querySelector('tfoot')
    expect(tfoot).toBeInTheDocument()
    const footerCells = tfoot?.querySelectorAll('td')
    expect(footerCells).toHaveLength(2)
    expect(screen.getByText('Total')).toBeInTheDocument()
    expect(screen.getByText('$300')).toBeInTheDocument()
  })

  it('applies custom className to components', () => {
    render(
      <Table className="custom-table">
        <TableHeader className="custom-header">
          <TableRow className="custom-header-row">
            <TableHead className="custom-head">Header</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="custom-body">
          <TableRow className="custom-row">
            <TableCell className="custom-cell">Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    const table = screen.getByRole('table')
    expect(table).toHaveClass('custom-table')
    expect(table).toHaveClass('w-full') // default class

    // Note: Due to how the components are structured, we check for applied styles
    const headerRow = screen.getByRole('row', { name: /header/i }).parentElement
    expect(headerRow).toHaveClass('custom-header')

    const bodyRow = screen.getByRole('row', { name: /cell/i })
    expect(bodyRow).toHaveClass('custom-row')
  })

  it('handles empty table gracefully', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[].map((item, index) => (
            <TableRow key={index}>
              <TableCell>No data</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )

    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(1) // Only header row
  })

  it('maintains semantic HTML structure', () => {
    const { container } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Column 1</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Data 1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    // Check semantic elements
    expect(container.querySelector('table')).toBeInTheDocument()
    expect(container.querySelector('thead')).toBeInTheDocument()
    expect(container.querySelector('tbody')).toBeInTheDocument()
    expect(container.querySelector('tr')).toBeInTheDocument()
    expect(container.querySelector('th')).toBeInTheDocument()
    expect(container.querySelector('td')).toBeInTheDocument()
  })

  it('supports complex table layouts', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead rowSpan={2}>Name</TableHead>
            <TableHead colSpan={2} className="text-center">
              Contact
            </TableHead>
          </TableRow>
          <TableRow>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>John Doe</TableCell>
            <TableCell>john@example.com</TableCell>
            <TableCell>123-456-7890</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    const nameHeader = screen.getByRole('columnheader', { name: 'Name' })
    expect(nameHeader).toHaveAttribute('rowspan', '2')

    const contactHeader = screen.getByRole('columnheader', { name: 'Contact' })
    expect(contactHeader).toHaveAttribute('colspan', '2')
  })
})
