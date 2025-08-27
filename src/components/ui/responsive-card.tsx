import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ReactNode } from 'react'

interface ResponsiveCardProps {
  children: ReactNode
  className?: string
  title?: string
  description?: string
  icon?: React.ReactNode
  hover?: boolean
  onClick?: () => void
}

export function ResponsiveCard({ 
  children, 
  className, 
  title, 
  description, 
  icon, 
  hover = false,
  onClick 
}: ResponsiveCardProps) {
  return (
    <Card 
      className={cn(
        'w-full transition-all duration-200',
        hover && 'hover:shadow-md hover:scale-[1.02] cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {(title || icon) && (
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {icon && (
                <div className="flex-shrink-0">
                  {icon}
                </div>
              )}
              <div>
                {title && (
                  <CardTitle className="text-lg leading-6">
                    {title}
                  </CardTitle>
                )}
                {description && (
                  <CardDescription className="text-sm">
                    {description}
                  </CardDescription>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
      )}
      <CardContent className="pt-0">
        {children}
      </CardContent>
    </Card>
  )
}