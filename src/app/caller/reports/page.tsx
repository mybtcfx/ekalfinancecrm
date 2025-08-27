'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  TrendingUp, 
  Phone, 
  Users,
  Calendar,
  Download,
  Filter
} from 'lucide-react'

export default function CallerReports() {
  const stats = {
    totalCalls: 156,
    connectedCalls: 98,
    conversionRate: 18.5,
    avgCallDuration: '4:32'
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="CALLER" />
      <div className="lg:ml-64">
        <TopBar role="CALLER" />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">My Reports</h1>
            <p className="text-muted-foreground">Your performance metrics and analytics</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.totalCalls}</div>
                    <div className="text-sm text-muted-foreground">Total Calls</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.connectedCalls}</div>
                    <div className="text-sm text-muted-foreground">Connected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.conversionRate}%</div>
                    <div className="text-sm text-muted-foreground">Conversion Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.avgCallDuration}</div>
                    <div className="text-sm text-muted-foreground">Avg Duration</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Call Summary
                </CardTitle>
                <CardDescription>Daily call statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Today</span>
                    <Badge>28 calls</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>This Week</span>
                    <Badge>156 calls</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>This Month</span>
                    <Badge>624 calls</Badge>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Performance
                </CardTitle>
                <CardDescription>Your performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Success Rate</span>
                    <Badge className="bg-green-100 text-green-800">62.8%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Handle Time</span>
                    <Badge>4:32</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Leads Generated</span>
                    <Badge>29</Badge>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  View Details
                </Button>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  Activity Log
                </CardTitle>
                <CardDescription>Recent activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Last Call</span>
                    <span>2 min ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Login</span>
                    <span>Today, 09:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Task Completed</span>
                    <span>5 min ago</span>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  View All
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}