'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Phone, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  Search,
  Filter,
  Download,
  User,
  MapPin,
  Play,
  Pause,
  Eye,
  /* Label icon is unused – removed to avoid confusion */
} from 'lucide-react'
import { format } from 'date-fns'

// UI components
import { Label } from '@/components/ui/label'

/**
 * Represents a single call log entry recorded by a caller.  In the live
 * application this data would be persisted in the database and returned
 * from an API.  The `leadId` field is optional because some historic
 * records may not yet be associated with a formal lead entry.  The
 * `disposition` object has been extended to support both loans and
 * insurance products – insurance deals often record a sum insured
 * instead of a loan amount.  See the page documentation for
 * expected values for each field.
 */
interface CallLog {
  id: string
  /**
   * When present, associates this call log with a specific lead.  In
   * earlier iterations of this CRM some calls may not yet have been
   * linked to a lead record; in those cases this field can be omitted.
   */
  leadId?: string
  leadName: string
  leadMobile: string
  leadEmail?: string
  status: 'CONNECTED' | 'NOT_CONNECTED'
  /** ISO-8601 timestamp when the call started */
  startTime: string
  /** ISO-8601 timestamp when the call ended */
  endTime?: string
  /** Duration in seconds.  For connected calls this is endTime-startTime. */
  duration?: number
  /** Notes recorded by the caller */
  notes?: string
  /**
   * Disposition captured at the end of a call.  This object records the
   * customer’s department (Loans or Insurance), the specific product,
   * and financial details.  For loans use the `amount` field, for
   * insurance use the `sumInsured` field.  The `nextFollowUp` indicates
   * when the next action is due.
   */
  disposition?: {
    department: string
    product?: string
    amount?: number
    sumInsured?: number
    nextFollowUp?: string
  }
}

export default function CallLogs() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [callLogs, setCallLogs] = useState<CallLog[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  /**
   * Controls which date range the call logs are filtered by.  Accepted
   * values are:
   *  - 'today': only show calls from the current calendar day
   *  - 'last7': calls from the last 7 days
   *  - 'last15': calls from the last 15 days
   *  - 'all': no date filtering
   */
  const [dateFilter, setDateFilter] = useState<'today' | 'last7' | 'last15' | 'all'>('today')

  useEffect(() => {
    fetchCallLogs()
  }, [])

  const fetchCallLogs = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockCallLogs: CallLog[] = [
        {
          id: '1',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          leadMobile: '+91 98765 43210',
          leadEmail: 'rajesh@example.com',
          status: 'CONNECTED',
          startTime: '2024-01-15T10:00:00Z',
          endTime: '2024-01-15T10:15:00Z',
          duration: 900,
          notes: 'Interested in personal loan, salary 50k',
          disposition: {
            department: 'LOANS',
            product: 'PERSONAL',
            amount: 500000,
            nextFollowUp: '2024-01-16T10:00:00Z'
          }
        },
        {
          id: '2',
          leadId: '2',
          leadName: 'Priya Sharma',
          leadMobile: '+91 98765 43211',
          leadEmail: 'priya@example.com',
          status: 'NOT_CONNECTED',
          startTime: '2024-01-15T09:30:00Z',
          endTime: '2024-01-15T09:32:00Z',
          duration: 120,
          notes: 'Switched off, will try again later'
        },
        {
          id: '3',
          leadId: '3',
          leadName: 'Amit Patel',
          leadMobile: '+91 98765 43212',
          leadEmail: 'amit@example.com',
          status: 'CONNECTED',
          startTime: '2024-01-15T09:00:00Z',
          endTime: '2024-01-15T09:25:00Z',
          duration: 1500,
          notes: 'Looking for home loan, pre-approved for 25L',
          disposition: {
            department: 'LOANS',
            product: 'HOME',
            amount: 2500000,
            nextFollowUp: '2024-01-16T11:00:00Z'
          }
        },
        {
          id: '4',
          leadName: 'Sneha Reddy',
          leadMobile: '+91 98765 43213',
          leadEmail: 'sneha@example.com',
          status: 'CONNECTED',
          startTime: '2024-01-14T16:45:00Z',
          endTime: '2024-01-14T17:00:00Z',
          duration: 900,
          notes: 'Interested in health insurance, family of 4',
          disposition: {
            department: 'INSURANCE',
            product: 'HEALTH',
            sumInsured: 1000000,
            nextFollowUp: '2024-01-15T14:30:00Z'
          }
        },
        {
          id: '5',
          leadName: 'Vikram Singh',
          leadMobile: '+91 98765 43214',
          leadEmail: 'vikram@example.com',
          status: 'NOT_CONNECTED',
          startTime: '2024-01-14T15:30:00Z',
          endTime: '2024-01-14T15:31:00Z',
          duration: 60,
          notes: 'Busy, call back later'
        }
      ]
      setCallLogs(mockCallLogs)
    } catch (error) {
      console.error('Error fetching call logs:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'CONNECTED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const filteredCallLogs = callLogs.filter(log => {
    const matchesSearch = log.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.leadMobile.includes(searchTerm)
    const matchesStatus = statusFilter === 'all' || log.status === statusFilter
    // Apply date range filtering.  Parse the ISO strings into Date objects
    // once and compare only the date part.  When the filter is 'all' we
    // include every record.
    let matchesDate = true
    if (dateFilter !== 'all') {
      const startOfToday = new Date()
      startOfToday.setHours(0, 0, 0, 0)
      const logDate = new Date(log.startTime)
      switch (dateFilter) {
        case 'today':
          matchesDate = logDate >= startOfToday
          break
        case 'last7': {
          const sevenDaysAgo = new Date(startOfToday)
          sevenDaysAgo.setDate(startOfToday.getDate() - 7)
          matchesDate = logDate >= sevenDaysAgo && logDate <= startOfToday
          break
        }
        case 'last15': {
          const fifteenDaysAgo = new Date(startOfToday)
          fifteenDaysAgo.setDate(startOfToday.getDate() - 15)
          matchesDate = logDate >= fifteenDaysAgo && logDate <= startOfToday
          break
        }
      }
    }
    return matchesSearch && matchesStatus && matchesDate
  })

  // Aggregate statistics.  Only count connected calls when computing averages.
  const totalCalls = callLogs.length
  const connectedCalls = callLogs.filter(log => log.status === 'CONNECTED').length
  const notConnectedCalls = callLogs.filter(log => log.status === 'NOT_CONNECTED').length
  // Percentage of calls that were connected.  Default to 0 when there are no calls.
  const connectionRate = totalCalls > 0 ? ((connectedCalls / totalCalls) * 100).toFixed(1) : '0'
  // Total duration across only connected calls with a duration set
  const totalConnectedDuration = callLogs
    .filter(log => log.status === 'CONNECTED' && typeof log.duration === 'number')
    .reduce((sum, log) => sum + (log.duration || 0), 0)
  // Average duration in seconds.  If there are no connected calls the average is 0.
  const avgDuration = connectedCalls > 0 ? totalConnectedDuration / connectedCalls : 0

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading call logs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        role="CALLER" 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        <TopBar 
          role="CALLER" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Call Logs</h1>
            <p className="text-muted-foreground">Track and manage your call history</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Phone className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{totalCalls}</div>
                    <div className="text-sm text-muted-foreground">Total Calls</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">{connectedCalls}</div>
                    <div className="text-sm text-muted-foreground">Connected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <div className="text-2xl font-bold">{notConnectedCalls}</div>
                    <div className="text-sm text-muted-foreground">Not Connected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">{connectionRate}%</div>
                    <div className="text-sm text-muted-foreground">Connection Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Filters */}
          <Card className="rounded-xl mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or mobile..."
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
                    <SelectItem value="CONNECTED">Connected</SelectItem>
                    <SelectItem value="NOT_CONNECTED">Not Connected</SelectItem>
                  </SelectContent>
                </Select>
                {/* Date range selector.  Uses union values defined on dateFilter state. */}
                <Select value={dateFilter} onValueChange={(val) => setDateFilter(val as any)}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by date" />
                  </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="last7">Last 7 days</SelectItem>
                      <SelectItem value="last15">Last 15 days</SelectItem>
                      <SelectItem value="all">All</SelectItem>
                    </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          {/* Call Logs List */}
          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle>Call History</CardTitle>
              <CardDescription>
                {filteredCallLogs.length} call{filteredCallLogs.length !== 1 ? 's' : ''} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredCallLogs.map((callLog) => (
                  <div key={callLog.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold">{callLog.leadName}</h3>
                          <Badge className={getStatusColor(callLog.status)}>
                            {callLog.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {callLog.leadMobile}
                          </div>
                          {callLog.leadEmail && (
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1" />
                              {callLog.leadEmail}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {format(new Date(callLog.startTime), 'MMM dd, yyyy HH:mm')}
                          </div>
                          {callLog.duration && (
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {formatDuration(callLog.duration)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    {callLog.notes && (
                      <div className="mt-3 p-3 bg-muted rounded-lg">
                        <p className="text-sm">{callLog.notes}</p>
                      </div>
                    )}
                    
                    {callLog.disposition && (
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-blue-50 rounded-lg">
                        <div>
                          <Label className="text-sm font-medium">Department</Label>
                          <p className="text-sm">{callLog.disposition.department}</p>
                        </div>
                        {callLog.disposition.product && (
                          <div>
                            <Label className="text-sm font-medium">Product</Label>
                            <p className="text-sm">{callLog.disposition.product}</p>
                          </div>
                        )}
                        {/* Display loan amount if present */}
                        {typeof callLog.disposition.amount === 'number' && (
                          <div>
                            <Label className="text-sm font-medium">Amount</Label>
                            <p className="text-sm">₹{callLog.disposition.amount.toLocaleString()}</p>
                          </div>
                        )}
                        {/* Display sum insured for insurance products when provided */}
                        {typeof callLog.disposition.sumInsured === 'number' && (
                          <div>
                            <Label className="text-sm font-medium">Sum Insured</Label>
                            <p className="text-sm">₹{callLog.disposition.sumInsured.toLocaleString()}</p>
                          </div>
                        )}
                        {callLog.disposition.nextFollowUp && (
                          <div>
                            <Label className="text-sm font-medium">Next Follow-up</Label>
                            <p className="text-sm">{format(new Date(callLog.disposition.nextFollowUp), 'MMM dd, yyyy HH:mm')}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {filteredCallLogs.length === 0 && (
                <div className="text-center py-8">
                  <Phone className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No call logs found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filters to find what you're looking for.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}