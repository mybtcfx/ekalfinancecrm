'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Search, 
  Download, 
  Eye,
  User,
  Calendar,
  Settings,
  Filter
} from 'lucide-react'
import { format } from 'date-fns'

interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  entityId?: string
  entityType?: string
  ipAddress: string
  userAgent: string
  createdAt: string
}

export default function AdminAudit() {
  const auditLogs: AuditLog[] = [
    {
      id: '1',
      userId: '1',
      userName: 'John Admin',
      action: 'LOGIN',
      ipAddress: '192.168.1.100',
      userAgent: 'Chrome/91.0',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      userId: '1',
      userName: 'John Admin',
      action: 'LEAD_CREATED',
      entityId: 'lead-123',
      entityType: 'Lead',
      ipAddress: '192.168.1.100',
      userAgent: 'Chrome/91.0',
      createdAt: '2024-01-15T10:15:00Z'
    },
    {
      id: '3',
      userId: '2',
      userName: 'Jane Caller',
      action: 'LEAD_ASSIGNED',
      entityId: 'lead-123',
      entityType: 'Lead',
      ipAddress: '192.168.1.101',
      userAgent: 'Chrome/91.0',
      createdAt: '2024-01-15T09:45:00Z'
    },
    {
      id: '4',
      userId: '3',
      userName: 'Mike Executive',
      action: 'DOCUMENT_REQUESTED',
      entityId: 'doc-456',
      entityType: 'Document',
      ipAddress: '192.168.1.102',
      userAgent: 'Chrome/91.0',
      createdAt: '2024-01-15T09:30:00Z'
    },
    {
      id: '5',
      userId: '1',
      userName: 'John Admin',
      action: 'SETTINGS_UPDATED',
      ipAddress: '192.168.1.100',
      userAgent: 'Chrome/91.0',
      createdAt: '2024-01-15T09:00:00Z'
    }
  ]

  const getActionColor = (action: string) => {
    const colors = {
      'LOGIN': 'bg-green-100 text-green-800',
      'LOGOUT': 'bg-gray-100 text-gray-800',
      'LEAD_CREATED': 'bg-blue-100 text-blue-800',
      'LEAD_UPDATED': 'bg-blue-100 text-blue-800',
      'LEAD_ASSIGNED': 'bg-purple-100 text-purple-800',
      'DOCUMENT_REQUESTED': 'bg-yellow-100 text-yellow-800',
      'DOCUMENT_UPLOADED': 'bg-green-100 text-green-800',
      'SETTINGS_UPDATED': 'bg-orange-100 text-orange-800'
    }
    return colors[action as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="ADMIN" />
      <div className="lg:ml-64">
        <TopBar role="ADMIN" />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Audit Log</h1>
            <p className="text-muted-foreground">Track all system activities and changes</p>
          </div>
          
          {/* Filters */}
          <Card className="rounded-xl mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by user, action, or entity..."
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="LOGIN">Login</SelectItem>
                    <SelectItem value="LEAD_CREATED">Lead Created</SelectItem>
                    <SelectItem value="LEAD_ASSIGNED">Lead Assigned</SelectItem>
                    <SelectItem value="DOCUMENT_REQUESTED">Document Requested</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="today">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="yesterday">Yesterday</SelectItem>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          {/* Audit Logs Table */}
          <Card className="rounded-xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    System Activities
                  </CardTitle>
                  <CardDescription>Recent system activities and user actions</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Log
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{log.userName}</span>
                          <Badge className={getActionColor(log.action)}>
                            {log.action.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {log.entityType && `${log.entityType} • `}
                          {log.ipAddress} • {format(new Date(log.createdAt), 'MMM dd, yyyy HH:mm')}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}