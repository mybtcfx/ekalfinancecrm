'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Phone, 
  FileText, 
  Clock,
  AlertCircle,
  CheckCircle,
  Eye,
  Edit,
  Calendar,
  MapPin,
  Mail
} from 'lucide-react'
import { format } from 'date-fns'

interface Lead {
  id: string
  name: string
  mobile: string
  email?: string
  type: 'LOANS' | 'INSURANCE'
  status: 'NEW' | 'FOLLOW_UP' | 'NOT_CONNECTED'
  priority: number
  nextFollowUp?: string
  city?: string
  source?: string
  createdAt: string
  /** Timestamp of the last contact attempt.  This field may be null when
   * no contact has yet been made.
   */
  lastContact?: string | null
}

export default function MyLeads() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    fetchLeads()
  }, [])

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
          type: 'LOANS',
          status: 'NEW',
          priority: 1,
          nextFollowUp: '2024-01-15T10:00:00Z',
          city: 'Mumbai',
          source: 'Website',
          createdAt: '2024-01-15T09:00:00Z',
          lastContact: null
        },
        {
          id: '2',
          name: 'Priya Sharma',
          mobile: '+91 98765 43211',
          email: 'priya@example.com',
          type: 'INSURANCE',
          status: 'FOLLOW_UP',
          priority: 2,
          nextFollowUp: '2024-01-15T14:30:00Z',
          city: 'Delhi',
          source: 'Facebook',
          createdAt: '2024-01-14T11:00:00Z',
          lastContact: '2024-01-14T15:00:00Z'
        },
        {
          id: '3',
          name: 'Amit Patel',
          mobile: '+91 98765 43212',
          email: 'amit@example.com',
          type: 'LOANS',
          status: 'NOT_CONNECTED',
          priority: 3,
          nextFollowUp: '2024-01-16T09:00:00Z',
          city: 'Bangalore',
          source: 'Google',
          createdAt: '2024-01-13T16:45:00Z',
          lastContact: '2024-01-13T17:00:00Z'
        },
        {
          id: '4',
          name: 'Sneha Reddy',
          mobile: '+91 98765 43213',
          email: 'sneha@example.com',
          type: 'INSURANCE',
          status: 'NEW',
          priority: 1,
          nextFollowUp: '2024-01-15T11:00:00Z',
          city: 'Hyderabad',
          source: 'Referral',
          createdAt: '2024-01-15T08:30:00Z',
          lastContact: null
        },
        {
          id: '5',
          name: 'Vikram Singh',
          mobile: '+91 98765 43214',
          email: 'vikram@example.com',
          type: 'LOANS',
          status: 'FOLLOW_UP',
          priority: 2,
          nextFollowUp: '2024-01-15T16:00:00Z',
          city: 'Pune',
          source: 'Website',
          createdAt: '2024-01-14T13:00:00Z',
          lastContact: '2024-01-14T14:30:00Z'
        }
      ]
      setLeads(mockLeads)
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'NEW': 'bg-blue-100 text-blue-800',
      'FOLLOW_UP': 'bg-yellow-100 text-yellow-800',
      'NOT_CONNECTED': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getTypeColor = (type: string) => {
    return type === 'LOANS' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
  }

  const getPriorityColor = (priority: number) => {
    const colors = ['bg-red-100 text-red-800', 'bg-yellow-100 text-yellow-800', 'bg-green-100 text-green-800']
    return colors[priority - 1] || 'bg-gray-100 text-gray-800'
  }

  const filterLeads = (status: string) => {
    if (status === 'all') return leads
    return leads.filter(lead => lead.status === status)
  }

  const handleStartCall = (leadId: string) => {
    // In real app, this would start a call and update presence
    console.log('Starting call for lead:', leadId)
  }

  const handleViewDetails = (leadId: string) => {
    // In real app, navigate to lead details page
    console.log('Viewing details for lead:', leadId)
  }

  const LeadCard = ({ lead }: { lead: Lead }) => (
    <Card className="rounded-lg hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-lg">{lead.name}</h3>
              <Badge className={getTypeColor(lead.type)}>
                {lead.type}
              </Badge>
              <Badge className={getPriorityColor(lead.priority)}>
                P{lead.priority}
              </Badge>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center">
                <Phone className="h-3 w-3 mr-1" />
                {lead.mobile}
              </div>
              {lead.email && (
                <div className="flex items-center">
                  <Mail className="h-3 w-3 mr-1" />
                  {lead.email}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              {lead.city && (
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {lead.city}
                </div>
              )}
              {lead.source && (
                <span>Source: {lead.source}</span>
              )}
            </div>
          </div>
          <Badge className={getStatusColor(lead.status)}>
            {lead.status.replace('_', ' ')}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            {lead.nextFollowUp && (
              <div className="flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                Follow-up: {format(new Date(lead.nextFollowUp), 'MMM dd, HH:mm')}
              </div>
            )}
          </div>
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              onClick={() => handleStartCall(lead.id)}
              className="bg-green-600 hover:bg-green-700"
            >
              <Phone className="h-3 w-3 mr-1" />
              Start Call
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleViewDetails(lead.id)}
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading your leads...</p>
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
            <h1 className="text-3xl font-bold">My Leads</h1>
            <p className="text-muted-foreground">Manage and track all your assigned leads</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{leads.length}</div>
                    <div className="text-sm text-muted-foreground">Total Leads</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">N</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{leads.filter(l => l.status === 'NEW').length}</div>
                    <div className="text-sm text-muted-foreground">New Leads</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 font-bold text-sm">F</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{leads.filter(l => l.status === 'FOLLOW_UP').length}</div>
                    <div className="text-sm text-muted-foreground">Follow-ups</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 font-bold text-sm">NC</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{leads.filter(l => l.status === 'NOT_CONNECTED').length}</div>
                    <div className="text-sm text-muted-foreground">Not Connected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Leads Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">
                All Leads ({leads.length})
              </TabsTrigger>
              <TabsTrigger value="NEW">
                New ({leads.filter(l => l.status === 'NEW').length})
              </TabsTrigger>
              <TabsTrigger value="FOLLOW_UP">
                Follow-up ({leads.filter(l => l.status === 'FOLLOW_UP').length})
              </TabsTrigger>
              <TabsTrigger value="NOT_CONNECTED">
                Not Connected ({leads.filter(l => l.status === 'NOT_CONNECTED').length})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value={activeTab} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filterLeads(activeTab).map((lead) => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
              </div>
              
              {filterLeads(activeTab).length === 0 && (
                <Card className="rounded-xl">
                  <CardContent className="p-12 text-center">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No leads found</h3>
                    <p className="text-muted-foreground">
                      {activeTab === 'all' 
                        ? "You don't have any leads assigned to you yet." 
                        : `You don't have any ${activeTab.replace('_', ' ').toLowerCase()} leads.`
                      }
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
          
          {/* Quick Actions */}
          <Card className="rounded-xl mt-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks you can perform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <FileText className="h-6 w-6" />
                  <span>New Loans Lead</span>
                </Button>
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <FileText className="h-6 w-6" />
                  <span>New Insurance Lead</span>
                </Button>
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <Clock className="h-6 w-6" />
                  <span>View Follow-ups</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}