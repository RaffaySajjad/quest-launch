import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

interface DenseTableProps extends React.HTMLAttributes<HTMLDivElement> {
  headers: string[]
  rows: Array<Array<React.ReactNode>>
}

export function DenseTable({
  headers,
  rows,
  className,
  ...props
}: DenseTableProps) {
  return (
    <div
      className={cn('overflow-x-auto rounded-md border', className)}
      {...props}
    >
      <Table className="min-w-full">
        <TableHeader>
          <TableRow>
            {headers.map((header, index) => (
              <TableHead key={index} className="h-9 px-3 text-xs">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex} className="px-3 py-2 text-sm">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
