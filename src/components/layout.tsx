'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  BarChart3, 
  Upload, 
  Users, 
  Phone, 
  FileText, 
  Settings, 
  Bell,
  Search,
  User,
  Menu,
  X,
  Home,
  Calendar,
  MessageSquare,
  FileCheck,
  Clock
} from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  className?: string
  role?: 'ADMIN' | 'CALLER' | 'EXECUTIVE'
  isOpen?: boolean
  onClose?: () => void
}

const menuItems = {
  ADMIN: [
    { title: 'Dashboard', href: '/admin', icon: BarChart3 },
    { title: 'Upload Leads', href: '/admin/upload', icon: Upload },
    { title: 'Assign/Distribute', href: '/admin/assign', icon: Users },
    { title: 'All Leads', href: '/admin/leads', icon: Users },
    { title: 'Team & Presence', href: '/admin/team', icon: Users },
    { title: 'Rules', href: '/admin/rules', icon: Settings },
    { title: 'Reports/Export', href: '/admin/reports', icon: FileText },
    { title: 'Settings', href: '/admin/settings', icon: Settings },
    { title: 'Audit Log', href: '/admin/audit', icon: FileText },
  ],
  CALLER: [
    { title: 'Home', href: '/caller', icon: Home },
    { title: 'New Loans Lead', href: '/caller/loans', icon: FileText },
    { title: 'New Insurance Lead', href: '/caller/insurance', icon: FileText },
    { title: 'My Leads', href: '/caller/leads', icon: Users },
    { title: 'Call Logs', href: '/caller/calls', icon: Phone },
    { title: 'Tasks/Follow-ups', href: '/caller/tasks', icon: Clock },
    { title: 'My Reports', href: '/caller/reports', icon: BarChart3 },
    { title: 'Lead Chats', href: '/caller/chats', icon: MessageSquare },
  ],
  EXECUTIVE: [
    { title: 'Dashboard', href: '/executive', icon: BarChart3 },
    { title: 'My Queue', href: '/executive/queue', icon: Users },
    { title: 'Document Requests', href: '/executive/documents', icon: FileCheck },
    { title: 'Agency Files', href: '/executive/agency', icon: FileText },
    { title: 'Calendar/Follow-ups', href: '/executive/calendar', icon: Calendar },
    { title: 'Call Logs', href: '/executive/calls', icon: Phone },
    { title: 'Reports', href: '/executive/reports', icon: BarChart3 },
    { title: 'Lead Chats', href: '/executive/chats', icon: MessageSquare },
  ]
}

export function Sidebar({ className, role = 'ADMIN', isOpen = true, onClose }: SidebarProps) {
  const items = menuItems[role] || menuItems.ADMIN

  return (
    <div className={cn(
      'fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transition-transform duration-300 ease-in-out lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full',
      className
    )}>
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center border-b px-6">
          <h2 className="text-xl font-semibold text-primary">Ekal Finance</h2>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto lg:hidden"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <ScrollArea className="flex-1 px-4 py-4">
          <nav className="grid gap-2">
            {items.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                className="justify-start rounded-lg"
                asChild
              >
                <a href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                </a>
              </Button>
            ))}
          </nav>
        </ScrollArea>
      </div>
    </div>
  )
}

interface TopBarProps {
  onMenuClick?: () => void
  role?: 'ADMIN' | 'CALLER' | 'EXECUTIVE'
}

export function TopBar({ onMenuClick, role = 'ADMIN' }: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4">
        <Button
          variant="ghost"
          size="sm"
          className="mr-4 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-4 w-4" />
        </Button>
        
        <div className="flex flex-1 items-center justify-between space-x-4">
          <div className="w-full max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Date Filter */}
            <select className="rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option>Today</option>
              <option>Yesterday</option>
              <option>Last 7 days</option>
              <option>Last 15 days</option>
              <option>Custom</option>
            </select>
            
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-destructive"></span>
            </Button>
            
            {/* Profile */}
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline-block">
                {role === 'ADMIN' ? 'Admin' : role === 'CALLER' ? 'Caller' : 'Executive'}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}