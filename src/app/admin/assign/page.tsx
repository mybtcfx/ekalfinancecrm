'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  UserPlus, 
  ArrowRight, 
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Download
} from 'lucide-react'
import { format } from 'date-fns'

interface Caller {
  id: string
  name: string
  email: string
  role: 'CALLER'
  status: 'ACTIVE' | 'INACTIVE' | 'ON_BREAK'
  /**
   * Current presence state of the caller.  A caller can be:
   *  - FREE: available to dial
   *  - ON_CALL: actively speaking with a customer
   *  - WRAP_UP: finishing call notes/disposition
   *  - ON_BREAK: on a scheduled break
   *  - ABSENT: offline or not logged in
   */
  presence: 'FREE' | 'ON_CALL' | 'WRAP_UP' | 'ON_BREAK' | 'ABSENT'
  assignedLeads: number
  callsToday: number
  lastActivity: string
}

interface Lead {
  id: string
  name: string
  mobile: string
  type: 'LOANS' | 'INSURANCE'
  status: string
  assignedTo?: string
  createdAt: string
}

export default function AssignDistribute() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [callers, setCallers] = useState<Caller[]>([])
  const [unassignedLeads, setUnassignedLeads] = useState<Lead[]>([])
  const [selectedLeads, setSelectedLeads] = useState<string[]>([])
  const [selectedCaller, setSelectedCaller] = useState<string>('')
  const [distributionType, setDistributionType] = useState<'manual' | 'equal' | 'fixed'>('manual')
  const [fixedNumber, setFixedNumber] = useState('5')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockCallers: Caller[] = [
        {
          id: '1',
          name: 'John Caller',
          email: 'john@ekal.com',
          role: 'CALLER',
          status: 'ACTIVE',
          presence: 'FREE',
          assignedLeads: 45,
          callsToday: 28,
          lastActivity: '2024-01-15T10:30:00Z'
        },
        {
          id: '2',
          name: 'Jane Caller',
          email: 'jane@ekal.com',
          role: 'CALLER',
          status: 'ACTIVE',
          presence: 'ON_CALL',
          assignedLeads: 38,
          callsToday: 22,
          lastActivity: '2024-01-15T10:25:00Z'
        },
        {
          id: '3',
          name: 'Mike Caller',
          email: 'mike@ekal.com',
          role: 'CALLER',
          status: 'ACTIVE',
          presence: 'WRAP_UP',
          assignedLeads: 42,
          callsToday: 25,
          lastActivity: '2024-01-15T10:15:00Z'
        },
        {
          id: '4',
          name: 'Sarah Caller',
          email: 'sarah@ekal.com',
          role: 'CALLER',
          status: 'INACTIVE',
          presence: 'ABSENT',
          assignedLeads: 0,
          callsToday: 0,
          lastActivity: '2024-01-14T18:00:00Z'
        }
      ]

      const mockUnassignedLeads: Lead[] = [
        {
          id: '1',
          name: 'Rajesh Kumar',
          mobile: '+91 98765 43210',
          type: 'LOANS',
          status: 'NEW',
          createdAt: '2024-01-15T09:00:00Z'
        },
        {
          id: '2',
          name: 'Priya Sharma',
          mobile: '+91 98765 43211',
          type: 'INSURANCE',
          status: 'NEW',
          createdAt: '2024-01-15T08:30:00Z'
        },
        {
          id: '3',
          name: 'Amit Patel',
          mobile: '+91 98765 43212',
          type: 'LOANS',
          status: 'NEW',
          createdAt: '2024-01-15T08:15:00Z'
        },
        {
          id: '4',
          name: 'Sneha Reddy',
          mobile: '+91 98765 43213',
          type: 'INSURANCE',
          status: 'NEW',
          createdAt: '2024-01-15T07:45:00Z'
        },
        {
          id: '5',
          name: 'Vikram Singh',
          mobile: '+91 98765 43214',
          type: 'LOANS',
          status: 'NEW',
          createdAt: '2024-01-15T07:30:00Z'
        }
      ]

      setCallers(mockCallers)
      setUnassignedLeads(mockUnassignedLeads)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPresenceColor = (presence: string) => {
    const colors: { [key: string]: string } = {
      FREE: 'bg-green-100 text-green-800',
      ON_CALL: 'bg-red-100 text-red-800',
      WRAP_UP: 'bg-yellow-100 text-yellow-800',
      ON_BREAK: 'bg-orange-100 text-orange-800',
      ABSENT: 'bg-gray-100 text-gray-800'
    }
    return colors[presence] || 'bg-gray-100 text-gray-800'
  }

  const getStatusColor = (status: string) => {
    return status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  }

  const handleAssignLeads = async () => {
    if (!selectedCaller || selectedLeads.length === 0) {
      alert('Please select a caller and at least one lead')
      return
    }

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update UI
      setUnassignedLeads(prev => prev.filter(lead => !selectedLeads.includes(lead.id)))
      setCallers(prev => prev.map(caller => 
        caller.id === selectedCaller 
          ? { ...caller, assignedLeads: caller.assignedLeads + selectedLeads.length }
          : caller
      ))
      
      setSelectedLeads([])
      setSelectedCaller('')
      
      alert(`Successfully assigned ${selectedLeads.length} leads to caller`)
    } catch (error) {
      console.error('Error assigning leads:', error)
    }
  }

  const handleDistributeEqually = async () => {
    if (unassignedLeads.length === 0 || callers.filter(c => c.status === 'ACTIVE').length === 0) {
      alert('No leads to distribute or no active callers')
      return
    }

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const activeCallers = callers.filter(c => c.status === 'ACTIVE')
      const leadsPerCaller = Math.floor(unassignedLeads.length / activeCallers.length)
      
      alert(`Distributing ${unassignedLeads.length} leads equally among ${activeCallers.length} callers (${leadsPerCaller} per caller)`)
      
      // Clear unassigned leads
      setUnassignedLeads([])
    } catch (error) {
      console.error('Error distributing leads:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading assignment data...</p>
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
            <h1 className="text-3xl font-bold">Assign & Distribute Leads</h1>
            <p className="text-muted-foreground">Assign leads to callers or distribute automatically</p>
          </div>
          
          <Tabs defaultValue="manual" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="manual">Manual Assignment</TabsTrigger>
              <TabsTrigger value="equal">Equal Distribution</TabsTrigger>
              <TabsTrigger value="fixed">Fixed Number</TabsTrigger>
            </TabsList>
            
            <TabsContent value="manual" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Callers */}
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle>Active Callers</CardTitle>
                    <CardDescription>Select a caller to assign leads</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {callers.filter(c => c.status === 'ACTIVE').map((caller) => (
                        <div 
                          key={caller.id}
                          className={`p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                            selectedCaller === caller.id ? 'border-primary bg-primary/5' : ''
                          }`}
                          onClick={() => setSelectedCaller(caller.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-primary-foreground font-medium">
                                  {caller.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-medium">{caller.name}</h4>
                                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                  <Badge className={getPresenceColor(caller.presence)}>
                                    {caller.presence.replace('_', ' ')}
                                  </Badge>
                                  <span>{caller.assignedLeads} leads</span>
                                  <span>{caller.callsToday} calls today</span>
                                </div>
                              </div>
                            </div>
                            {selectedCaller === caller.id && (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                {/* Unassigned Leads */}
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle>Unassigned Leads ({unassignedLeads.length})</CardTitle>
                    <CardDescription>Select leads to assign</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {unassignedLeads.map((lead) => (
                        <div 
                          key={lead.id}
                          className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                            selectedLeads.includes(lead.id) ? 'border-primary bg-primary/5' : ''
                          }`}
                          onClick={() => {
                            if (selectedLeads.includes(lead.id)) {
                              setSelectedLeads(prev => prev.filter(id => id !== lead.id))
                            } else {
                              setSelectedLeads(prev => [...prev, lead.id])
                            }
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">{lead.name}</h4>
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <span>{lead.mobile}</span>
                                <Badge variant="outline">{lead.type}</Badge>
                                <Badge>{lead.status}</Badge>
                              </div>
                            </div>
                            {selectedLeads.includes(lead.id) && (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {selectedLeads.length > 0 && selectedCaller && (
                      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-blue-900">
                              {selectedLeads.length} lead{selectedLeads.length > 1 ? 's' : ''} selected
                            </p>
                            <p className="text-sm text-blue-700">
                              Will be assigned to {callers.find(c => c.id === selectedCaller)?.name}
                            </p>
                          </div>
                          <Button onClick={handleAssignLeads}>
                            Assign Leads
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="equal" className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Equal Distribution</CardTitle>
                  <CardDescription>Distribute leads equally among all active callers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Total Unassigned Leads</Label>
                        <p className="text-2xl font-bold">{unassignedLeads.length}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Active Callers</Label>
                        <p className="text-2xl font-bold">{callers.filter(c => c.status === 'ACTIVE').length}</p>
                      </div>
                    </div>
                    
                    {unassignedLeads.length > 0 && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-blue-900">
                              Each caller will receive {Math.floor(unassignedLeads.length / callers.filter(c => c.status === 'ACTIVE').length)} leads
                            </p>
                            <p className="text-sm text-blue-700">
                              Remaining leads will be distributed sequentially
                            </p>
                          </div>
                          <Button onClick={handleDistributeEqually}>
                            Distribute Equally
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="fixed" className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Fixed Number Distribution</CardTitle>
                  <CardDescription>Assign a fixed number of leads to each caller</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Label htmlFor="fixedNumber">Leads per caller:</Label>
                      <Input
                        id="fixedNumber"
                        type="number"
                        value={fixedNumber}
                        onChange={(e) => setFixedNumber(e.target.value)}
                        className="w-24"
                        min="1"
                      />
                    </div>
                    
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-blue-900">
                            Total callers: {callers.filter(c => c.status === 'ACTIVE').length}
                          </p>
                          <p className="text-sm text-blue-700">
                            Total leads to distribute: {parseInt(fixedNumber) * callers.filter(c => c.status === 'ACTIVE').length}
                          </p>
                        </div>
                        <Button>
                          Distribute Fixed Number
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}