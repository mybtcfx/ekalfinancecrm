'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { 
  Users, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Trash2,
  Phone,
  Mail,
  Calendar
} from 'lucide-react'
import { format } from 'date-fns'

interface Lead {
  id: string
  name: string
  mobile: string
  email?: string
  source?: string
  type: 'LOANS' | 'INSURANCE'
  status: string
  priority: number
  assignedTo?: {
    id: string
    name: string
    email: string
  }
  createdBy?: {
    id: string
    name: string
    email: string
  }
  createdAt: string
  updatedAt: string
}

export default function AllLeads() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [leads, setLeads] = useState<Lead[]>([])
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    fetchLeads()
  }, [])

  useEffect(() => {
    filterLeads()
  }, [leads, searchTerm, statusFilter, typeFilter])

  const fetchLeads = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockLeads: Lead[] = [
        {
          id: '1',
          name: 'Rajesh Kumar',
          mobile: '+91 98765 43210',
          email: 'rajesh@example.com',
          source: 'Website',
          type: 'LOANS',
          status: 'NEW',
          priority: 1,
          assignedTo: {
            id: 'caller1',
            name: 'John Caller',
            email: 'john@ekal.com'
          },
          createdBy: {
            id: 'admin1',
            name: 'Admin User',
            email: 'admin@ekal.com'
          },
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-01-15T10:00:00Z'
        },
        {
          id: '2',
          name: 'Priya Sharma',
          mobile: '+91 98765 43211',
          email: 'priya@example.com',
          source: 'Facebook',
          type: 'INSURANCE',
          status: 'FOLLOW_UP',
          priority: 2,
          assignedTo: {
            id: 'caller2',
            name: 'Jane Caller',
            email: 'jane@ekal.com'
          },
          createdBy: {
            id: 'admin1',
            name: 'Admin User',
            email: 'admin@ekal.com'
          },
          createdAt: '2024-01-14T14:30:00Z',
          updatedAt: '2024-01-15T09:15:00Z'
        },
        {
          id: '3',
          name: 'Amit Patel',
          mobile: '+91 98765 43212',
          email: 'amit@example.com',
          source: 'Google',
          type: 'LOANS',
          status: 'UNDER_DISCUSSION',
          priority: 3,
          assignedTo: {
            id: 'caller1',
            name: 'John Caller',
            email: 'john@ekal.com'
          },
          createdBy: {
            id: 'admin1',
            name: 'Admin User',
            email: 'admin@ekal.com'
          },
          createdAt: '2024-01-13T16:45:00Z',
          updatedAt: '2024-01-15T11:20:00Z'
        }
      ]
      setLeads(mockLeads)
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterLeads = () => {
    let filtered = leads

    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.mobile.includes(searchTerm) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(lead => lead.status === statusFilter)
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(lead => lead.type === typeFilter)
    }

    setFilteredLeads(filtered)
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'NEW': 'bg-blue-100 text-blue-800',
      'FOLLOW_UP': 'bg-yellow-100 text-yellow-800',
      'NOT_CONNECTED': 'bg-red-100 text-red-800',
      'REQUIREMENT_COLLECTED': 'bg-purple-100 text-purple-800',
      'UNDER_DISCUSSION': 'bg-indigo-100 text-indigo-800',
      'ELIGIBLE': 'bg-green-100 text-green-800',
      'NOT_ELIGIBLE': 'bg-red-100 text-red-800',
      'DOCS_REQUESTED': 'bg-orange-100 text-orange-800',
      'DOCS_COLLECTED': 'bg-teal-100 text-teal-800',
      'LOGGED_WITH_AGENCY': 'bg-cyan-100 text-cyan-800',
      'APPROVED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800',
      'CLOSED_WON': 'bg-green-100 text-green-800',
      'CLOSED_LOST': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getTypeColor = (type: string) => {
    return type === 'LOANS' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
  }

  const exportLeads = () => {
    // Mock export functionality
    const csvContent = [
      ['Name', 'Mobile', 'Email', 'Type', 'Status', 'Assigned To', 'Created Date'],
      ...filteredLeads.map(lead => [
        lead.name,
        lead.mobile,
        lead.email || '',
        lead.type,
        lead.status,
        lead.assignedTo?.name || '',
        format(new Date(lead.createdAt), 'yyyy-MM-dd HH:mm')
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads_${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading leads...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        role="ADMIN" 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        <TopBar 
          role="ADMIN" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">All Leads</h1>
                <p className="text-muted-foreground">Manage and view all leads in the system</p>
              </div>
              <Button onClick={exportLeads} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>
          
          {/* Filters */}
          <Card className="rounded-xl mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, mobile, or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="NEW">New</SelectItem>
                    <SelectItem value="FOLLOW_UP">Follow Up</SelectItem>
                    <SelectItem value="UNDER_DISCUSSION">Under Discussion</SelectItem>
                    <SelectItem value="ELIGIBLE">Eligible</SelectItem>
                    <SelectItem value="DOCS_REQUESTED">Docs Requested</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="LOANS">Loans</SelectItem>
                    <SelectItem value="INSURANCE">Insurance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          {/* Leads Table */}
          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle>Leads List</CardTitle>
              <CardDescription>
                Showing {filteredLeads.length} of {leads.length} leads
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLeads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{lead.name}</div>
                            <div className="text-sm text-muted-foreground">{lead.source}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center text-sm">
                              <Phone className="mr-1 h-3 w-3" />
                              {lead.mobile}
                            </div>
                            {lead.email && (
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Mail className="mr-1 h-3 w-3" />
                                {lead.email}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getTypeColor(lead.type)}>
                            {lead.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(lead.status)}>
                            {lead.status.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {lead.assignedTo ? (
                            <div>
                              <div className="font-medium">{lead.assignedTo.name}</div>
                              <div className="text-sm text-muted-foreground">{lead.assignedTo.email}</div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">Unassigned</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center text-sm">
                            <Calendar className="mr-1 h-3 w-3" />
                            {format(new Date(lead.createdAt), 'MMM dd, yyyy')}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              {filteredLeads.length === 0 && (
                <div className="text-center py-8">
                  <Users className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No leads found matching your filters</p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}