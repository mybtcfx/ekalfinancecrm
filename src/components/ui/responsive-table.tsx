import { cn } from '@/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ReactNode } from 'react'

interface ResponsiveTableProps {
  columns: {
    key: string
    label: string
    className?: string
    render?: (value: any, row: any) => ReactNode
  }[]
  data: any[]
  className?: string
  emptyMessage?: string
  loading?: boolean
}

export function ResponsiveTable({ 
  columns, 
  data, 
  className, 
  emptyMessage = 'No data available',
  loading = false 
}: ResponsiveTableProps) {
  if (loading) {
    return (
      <div className={cn('w-full', className)}>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex space-x-4 p-4 border-b">
              {columns.map((_, j) => (
                <div key={j} className="flex-1">
                  <div className="h-4 bg-muted rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className={cn('text-center py-8', className)}>
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={cn('w-full overflow-hidden', className)}>
      {/* Desktop Table */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key} className={column.className}>
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index}>
                {columns.map((column) => (
                  <TableCell key={column.key} className={column.className}>
                    {column.render 
                      ? column.render(row[column.key], row)
                      : row[column.key]
                    }
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {data.map((row, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-3">
            {columns.map((column) => (
              <div key={column.key} className="flex justify-between items-start">
                <span className="text-sm font-medium text-muted-foreground min-w-0 flex-shrink-0">
                  {column.label}:
                </span>
                <span className="text-sm text-right flex-1 min-w-0">
                  {column.render 
                    ? column.render(row[column.key], row)
                    : row[column.key]
                  }
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}