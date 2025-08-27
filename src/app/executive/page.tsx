'use client'

import { useEffect, useState } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  FileCheck, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Phone,
  FileText,
  MessageSquare,
  Clock
} from 'lucide-react'

interface ExecutiveStats {
  myQueue: number
  docsPending: number
  followUps: number
  processedToday: number
}

interface QueueItem {
  id: string
  name: string
  mobile: string
  type: string
  status: string
  priority: string
}

export default function ExecutiveDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [stats, setStats] = useState<ExecutiveStats>({
    myQueue: 0,
    docsPending: 0,
    followUps: 0,
    processedToday: 0
  })
  const [queueItems, setQueueItems] = useState<QueueItem[]>([])

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      myQueue: 23,
      docsPending: 8,
      followUps: 15,
      processedToday: 12
    })
    
    setQueueItems([
      {
        id: '1',
        name: 'Rajesh Kumar',
        mobile: '+91 98765 43210',
        type: 'LOANS',
        status: 'REQUIREMENT_COLLECTED',
        priority: 'HIGH'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        mobile: '+91 98765 43211',
        type: 'INSURANCE',
        status: 'UNDER_DISCUSSION',
        priority: 'MEDIUM'
      },
      {
        id: '3',
        name: 'Amit Patel',
        mobile: '+91 98765 43212',
        type: 'LOANS',
        status: 'ELIGIBLE',
        priority: 'HIGH'
      }
    ])
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'REQUIREMENT_COLLECTED': return 'bg-blue-100 text-blue-800'
      case 'UNDER_DISCUSSION': return 'bg-yellow-100 text-yellow-800'
      case 'ELIGIBLE': return 'bg-green-100 text-green-800'
      case 'DOCS_REQUESTED': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800'
      case 'LOW': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const statCards = [
    {
      title: 'My Queue',
      value: stats.myQueue,
      description: 'Leads to process',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Docs Pending',
      value: stats.docsPending,
      description: 'Awaiting documents',
      icon: FileCheck,
      color: 'text-purple-600'
    },
    {
      title: 'Follow-ups',
      value: stats.followUps,
      description: 'Pending follow-ups',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'Processed Today',
      value: stats.processedToday,
      description: 'Successfully processed',
      icon: TrendingUp,
      color: 'text-green-600'
    }
  ]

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
            <h1 className="text-3xl font-bold">Executive Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your queue for today.</p>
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
          
          {/* My Queue Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Queue Items */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  My Queue
                </CardTitle>
                <CardDescription>Leads waiting for processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {queueItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{item.name}</h4>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('_', ' ')}
                          </Badge>
                          <Badge className={getPriorityColor(item.priority)}>
                            {item.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.mobile}</p>
                        <p className="text-xs text-muted-foreground">{item.type}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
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
                <CardDescription>Common executive tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  View My Queue
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileCheck className="mr-2 h-4 w-4" />
                  Document Requests
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Calendar/Follow-ups
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Lead Chats
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Pipeline Overview */}
          <Card className="rounded-xl mt-6">
            <CardHeader>
              <CardTitle>Pipeline Overview</CardTitle>
              <CardDescription>Current stage distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-sm text-muted-foreground">Requirement Collected</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">8</div>
                  <div className="text-sm text-muted-foreground">Under Discussion</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">12</div>
                  <div className="text-sm text-muted-foreground">Eligible</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">3</div>
                  <div className="text-sm text-muted-foreground">Docs Requested</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}