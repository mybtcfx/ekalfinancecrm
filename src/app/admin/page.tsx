'use client'

import { useEffect, useState } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Phone, 
  FileText, 
  TrendingUp, 
  Clock,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Upload,
  Settings
} from 'lucide-react'

interface DashboardStats {
  totalLeads: number
  activeCallers: number
  callsToday: number
  conversionRate: number
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    activeCallers: 0,
    callsToday: 0,
    conversionRate: 0
  })

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      totalLeads: 1247,
      activeCallers: 8,
      callsToday: 156,
      conversionRate: 23.5
    })
  }, [])

  const statCards = [
    {
      title: 'Total Leads',
      value: stats.totalLeads,
      description: '+12% from last month',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Active Callers',
      value: stats.activeCallers,
      description: 'Currently on calls',
      icon: Phone,
      color: 'text-green-600'
    },
    {
      title: 'Calls Today',
      value: stats.callsToday,
      description: '+8% from yesterday',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      description: '+2.3% improvement',
      icon: BarChart3,
      color: 'text-orange-600'
    }
  ]

  const recentActivities = [
    {
      id: 1,
      user: 'John Doe',
      action: 'uploaded 50 new leads',
      time: '2 minutes ago',
      type: 'upload'
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'completed 25 calls',
      time: '15 minutes ago',
      type: 'calls'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      action: 'assigned leads to team',
      time: '1 hour ago',
      type: 'assign'
    }
  ]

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
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activities */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest system activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {activity.type === 'upload' && <FileText className="h-4 w-4 text-blue-600" />}
                        {activity.type === 'calls' && <Phone className="h-4 w-4 text-green-600" />}
                        {activity.type === 'assign' && <Users className="h-4 w-4 text-purple-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">{activity.action}</p>
                      </div>
                      <div className="text-xs text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Actions */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common administrative tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Leads
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Team
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Reports
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  System Settings
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* System Status */}
          <Card className="rounded-xl mt-6">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>Current system health and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Database: Online</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">API: Operational</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm">Backup: In Progress</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}