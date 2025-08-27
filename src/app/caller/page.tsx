'use client'

import { useEffect, useState } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Phone, 
  Users, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  FileText,
  MessageSquare
} from 'lucide-react'

interface CallerStats {
  myLeads: number
  callsToday: number
  followUps: number
  conversionRate: number
}

interface Lead {
  id: string
  name: string
  mobile: string
  status: string
  type: string
  nextFollowUp?: string
}

export default function CallerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [stats, setStats] = useState<CallerStats>({
    myLeads: 0,
    callsToday: 0,
    followUps: 0,
    conversionRate: 0
  })
  const [leads, setLeads] = useState<Lead[]>([])

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      myLeads: 45,
      callsToday: 28,
      followUps: 12,
      conversionRate: 18.5
    })
    
    setLeads([
      {
        id: '1',
        name: 'Rajesh Kumar',
        mobile: '+91 98765 43210',
        status: 'NEW',
        type: 'LOANS',
        nextFollowUp: '2024-01-15T10:00:00Z'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        mobile: '+91 98765 43211',
        status: 'FOLLOW_UP',
        type: 'INSURANCE',
        nextFollowUp: '2024-01-15T14:30:00Z'
      },
      {
        id: '3',
        name: 'Amit Patel',
        mobile: '+91 98765 43212',
        status: 'NOT_CONNECTED',
        type: 'LOANS',
        nextFollowUp: '2024-01-16T09:00:00Z'
      }
    ])
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NEW': return 'bg-blue-100 text-blue-800'
      case 'FOLLOW_UP': return 'bg-yellow-100 text-yellow-800'
      case 'NOT_CONNECTED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const statCards = [
    {
      title: 'My Leads',
      value: stats.myLeads,
      description: 'Assigned to you',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Calls Today',
      value: stats.callsToday,
      description: 'Completed calls',
      icon: Phone,
      color: 'text-green-600'
    },
    {
      title: 'Follow-ups',
      value: stats.followUps,
      description: 'Pending follow-ups',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      description: 'This month',
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ]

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
            <h1 className="text-3xl font-bold">Caller Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here are your leads for today.</p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <Card key={index} className="rounded-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* My Leads Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* New Leads */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  My Leads
                </CardTitle>
                <CardDescription>Leads assigned to you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <div key={lead.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{lead.name}</h4>
                          <Badge className={getStatusColor(lead.status)}>
                            {lead.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{lead.mobile}</p>
                        <p className="text-xs text-muted-foreground">
                          {lead.type} • {lead.nextFollowUp ? 'Follow-up: ' + new Date(lead.nextFollowUp).toLocaleDateString() : 'No follow-up'}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Actions */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common caller tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  New Loans Lead
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  New Insurance Lead
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Clock className="mr-2 h-4 w-4" />
                  View Follow-ups
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Lead Chats
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Presence Status */}
          <Card className="rounded-xl mt-6">
            <CardHeader>
              <CardTitle>Your Presence Status</CardTitle>
              <CardDescription>Update your current availability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default" className="bg-green-100 text-green-800">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Free
                </Badge>
                <Badge variant="secondary">
                  <Phone className="mr-1 h-3 w-3" />
                  On Call
                </Badge>
                <Badge variant="secondary">
                  <Clock className="mr-1 h-3 w-3" />
                  Wrap-up
                </Badge>
                <Badge variant="secondary">
                  <AlertCircle className="mr-1 h-3 w-3" />
                  On Break
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Current status: <span className="font-medium text-green-600">Free</span> - Ready to take calls
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}