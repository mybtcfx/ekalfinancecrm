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
  FileCheck, 
  Clock,
  AlertCircle,
  CheckCircle,
  Eye,
  MessageSquare,
  Calendar,
  MapPin,
  Mail,
  Download,
  Upload,
  FileText
} from 'lucide-react'
import { format } from 'date-fns'

interface QueueItem {
  id: string
  name: string
  mobile: string
  email?: string
  type: 'LOANS' | 'INSURANCE'
  status: string
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  department?: string
  product?: string
  amount?: number
  sumInsured?: number
  city?: string
  assignedAt: string
  lastActivity?: string
  documentsRequested?: boolean
  documentsCollected?: boolean
}

export default function ExecutiveQueue() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [queueItems, setQueueItems] = useState<QueueItem[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('my-queue')

  useEffect(() => {
    fetchQueueItems()
  }, [])

  const fetchQueueItems = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockQueue: QueueItem[] = [
        {
          id: '1',
          name: 'Rajesh Kumar',
          mobile: '+91 98765 43210',
          email: 'rajesh@example.com',
          type: 'LOANS',
          status: 'REQUIREMENT_COLLECTED',
          priority: 'HIGH',
          department: 'LOANS',
          product: 'PERSONAL',
          amount: 500000,
          city: 'Mumbai',
          assignedAt: '2024-01-15T09:00:00Z',
          lastActivity: '2024-01-15T10:30:00Z',
          documentsRequested: false,
          documentsCollected: false
        },
        {
          id: '2',
          name: 'Priya Sharma',
          mobile: '+91 98765 43211',
          email: 'priya@example.com',
          type: 'INSURANCE',
          status: 'UNDER_DISCUSSION',
          priority: 'MEDIUM',
          department: 'INSURANCE',
          product: 'HEALTH',
          sumInsured: 1000000,
          city: 'Delhi',
          assignedAt: '2024-01-14T11:00:00Z',
          lastActivity: '2024-01-14T15:00:00Z',
          documentsRequested: true,
          documentsCollected: false
        },
        {
          id: '3',
          name: 'Amit Patel',
          mobile: '+91 98765 43212',
          email: 'amit@example.com',
          type: 'LOANS',
          status: 'ELIGIBLE',
          priority: 'HIGH',
          department: 'LOANS',
          product: 'HOME',
          amount: 2500000,
          city: 'Bangalore',
          assignedAt: '2024-01-13T16:45:00Z',
          lastActivity: '2024-01-14T09:30:00Z',
          documentsRequested: true,
          documentsCollected: true
        },
        {
          id: '4',
          name: 'Sneha Reddy',
          mobile: '+91 98765 43213',
          email: 'sneha@example.com',
          type: 'INSURANCE',
          status: 'DOCS_REQUESTED',
          priority: 'MEDIUM',
          department: 'INSURANCE',
          product: 'MOTOR',
          sumInsured: 800000,
          city: 'Hyderabad',
          assignedAt: '2024-01-15T08:30:00Z',
          lastActivity: '2024-01-15T11:00:00Z',
          documentsRequested: true,
          documentsCollected: false
        },
        {
          id: '5',
          name: 'Vikram Singh',
          mobile: '+91 98765 43214',
          email: 'vikram@example.com',
          type: 'LOANS',
          status: 'UNDER_DISCUSSION',
          priority: 'LOW',
          department: 'LOANS',
          product: 'BUSINESS',
          amount: 1000000,
          city: 'Pune',
          assignedAt: '2024-01-14T13:00:00Z',
          lastActivity: '2024-01-14T14:30:00Z',
          documentsRequested: false,
          documentsCollected: false
        }
      ]
      setQueueItems(mockQueue)
    } catch (error) {
      console.error('Error fetching queue items:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'REQUIREMENT_COLLECTED': 'bg-blue-100 text-blue-800',
      'UNDER_DISCUSSION': 'bg-yellow-100 text-yellow-800',
      'ELIGIBLE': 'bg-green-100 text-green-800',
      'NOT_ELIGIBLE': 'bg-red-100 text-red-800',
      'DOCS_REQUESTED': 'bg-purple-100 text-purple-800',
      'DOCS_COLLECTED': 'bg-teal-100 text-teal-800',
      'LOGGED_WITH_AGENCY': 'bg-cyan-100 text-cyan-800',
      'APPROVED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      'HIGH': 'bg-red-100 text-red-800',
      'MEDIUM': 'bg-yellow-100 text-yellow-800',
      'LOW': 'bg-green-100 text-green-800'
    }
    return colors[priority] || 'bg-gray-100 text-gray-800'
  }

  const getTypeColor = (type: string) => {
    return type === 'LOANS' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
  }

  const handleClaimLead = (leadId: string) => {
    // In real app, claim the lead from pool
    console.log('Claiming lead:', leadId)
  }

  const handleRequestDocuments = (leadId: string) => {
    // In real app, request documents
    console.log('Requesting documents for lead:', leadId)
  }

  const handleCall = (leadId: string) => {
    // In real app, initiate call
    console.log('Calling lead:', leadId)
  }

  const handleWhatsApp = (leadId: string) => {
    // In real app, open WhatsApp
    console.log('WhatsApp to lead:', leadId)
  }

  const QueueItemCard = ({ item, showClaim = false }: { item: QueueItem; showClaim?: boolean }) => (
    <Card className="rounded-lg hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <Badge className={getTypeColor(item.type)}>
                {item.type}
              </Badge>
              <Badge className={getPriorityColor(item.priority)}>
                {item.priority}
              </Badge>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center">
                <Phone className="h-3 w-3 mr-1" />
                {item.mobile}
              </div>
              {item.email && (
                <div className="flex items-center">
                  <Mail className="h-3 w-3 mr-1" />
                  {item.email}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              {item.city && (
                <div className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {item.city}
                </div>
              )}
              <span>{item.department} • {item.product}</span>
            </div>
          </div>
          <Badge className={getStatusColor(item.status)}>
            {item.status.replace('_', ' ')}
          </Badge>
        </div>
        
        {/* Product Details */}
        <div className="mb-3 p-3 bg-muted rounded-lg">
          <div className="text-sm">
            {item.type === 'LOANS' && item.amount && (
              <span>Loan Amount: ₹{item.amount.toLocaleString()}</span>
            )}
            {item.type === 'INSURANCE' && item.sumInsured && (
              <span>Sum Insured: ₹{item.sumInsured.toLocaleString()}</span>
            )}
          </div>
        </div>
        
        {/* Document Status */}
        <div className="flex items-center space-x-4 mb-3 text-sm">
          <div className="flex items-center space-x-1">
            {item.documentsRequested ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-gray-400" />
            )}
            <span>Docs Requested</span>
          </div>
          <div className="flex items-center space-x-1">
            {item.documentsCollected ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-gray-400" />
            )}
            <span>Docs Collected</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              Assigned: {format(new Date(item.assignedAt), 'MMM dd')}
            </div>
          </div>
          <div className="flex space-x-2">
            {showClaim ? (
              <Button 
                size="sm" 
                onClick={() => handleClaimLead(item.id)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Claim
              </Button>
            ) : (
              <>
                <Button 
                  size="sm" 
                  onClick={() => handleCall(item.id)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Phone className="h-3 w-3" />
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => console.log('WhatsApp to lead:', item.id)}
                >
                  <MessageSquare className="h-3 w-3" />
                </Button>
                {!item.documentsRequested && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleRequestDocuments(item.id)}
                  >
                    <Upload className="h-3 w-3" />
                  </Button>
                )}
                <Button 
                  size="sm" 
                  variant="outline"
                >
                  <Eye className="h-3 w-3" />
                </Button>
              </>
            )}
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
          <p className="mt-2">Loading queue...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        role="EXECUTIVE" 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        <TopBar 
          role="EXECUTIVE" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">My Queue</h1>
            <p className="text-muted-foreground">Manage leads assigned to you and claim from the pool</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{queueItems.length}</div>
                    <div className="text-sm text-muted-foreground">My Queue</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileCheck className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {queueItems.filter(q => q.documentsRequested).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Docs Requested</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {queueItems.filter(q => q.documentsCollected).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Docs Collected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {queueItems.filter(q => q.status === 'ELIGIBLE').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Eligible</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Queue Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="my-queue">
                My Queue ({queueItems.length})
              </TabsTrigger>
              <TabsTrigger value="pool">
                Available in Pool (5)
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="my-queue" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {queueItems.map((item) => (
                  <QueueItemCard key={item.id} item={item} />
                ))}
              </div>
              
              {queueItems.length === 0 && (
                <Card className="rounded-xl">
                  <CardContent className="p-12 text-center">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No leads in your queue</h3>
                    <p className="text-muted-foreground">
                      Claim some leads from the pool to get started.
                    </p>
                    <Button className="mt-4" onClick={() => setActiveTab('pool')}>
                      View Pool
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="pool" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Mock pool items - in real app, these would be unassigned leads */}
                {[1, 2, 3, 4, 5].map((i) => (
                  <QueueItemCard 
                    key={i} 
                    item={{
                      ...queueItems[0],
                      id: `pool-${i}`,
                      name: `Pool Lead ${i}`,
                      mobile: `+91 98765 4321${i}`,
                      priority: i === 1 ? 'HIGH' : i === 2 ? 'MEDIUM' : 'LOW'
                    }}
                    showClaim={true}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
          
          {/* Quick Actions */}
          <Card className="rounded-xl mt-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks you can perform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <FileCheck className="h-6 w-6" />
                  <span>Document Requests</span>
                </Button>
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <FileText className="h-6 w-6" />
                  <span>Agency Files</span>
                </Button>
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <Calendar className="h-6 w-6" />
                  <span>Calendar</span>
                </Button>
                <Button className="h-20 flex-col space-y-2" variant="outline">
                  <MessageSquare className="h-6 w-6" />
                  <span>Lead Chats</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}