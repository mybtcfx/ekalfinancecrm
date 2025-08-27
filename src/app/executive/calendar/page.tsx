'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, Users, CheckCircle, AlertCircle, Plus } from 'lucide-react'

export default function ExecutiveCalendar() {
  const followUps = [
    {
      id: '1',
      title: 'Follow up with Rajesh Kumar',
      time: '10:00 AM',
      date: '2024-01-15',
      type: 'LOANS',
      status: 'PENDING',
      leadName: 'Rajesh Kumar',
      leadMobile: '+91 98765 43210'
    },
    {
      id: '2',
      title: 'Document verification for Priya Sharma',
      time: '2:30 PM',
      date: '2024-01-15',
      type: 'INSURANCE',
      status: 'PENDING',
      leadName: 'Priya Sharma',
      leadMobile: '+91 98765 43211'
    },
    {
      id: '3',
      title: 'Call Amit Patel for business loan',
      time: '4:00 PM',
      date: '2024-01-15',
      type: 'LOANS',
      status: 'COMPLETED',
      leadName: 'Amit Patel',
      leadMobile: '+91 98765 43212'
    }
  ]

  const getStatusColor = (status: string) => {
    return status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        role="EXECUTIVE" 
        isOpen={true} 
        onClose={() => {}} 
      />
      
      <div className="lg:ml-64">
        <TopBar 
          role="EXECUTIVE" 
          onMenuClick={() => {}} 
        />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Calendar & Follow-ups</h1>
            <p className="text-muted-foreground">Manage your schedule and follow-up activities</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar View */}
            <Card className="rounded-xl lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  Calendar View
                </CardTitle>
                <CardDescription>Your schedule and follow-ups</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-8 text-center">
                  <Calendar className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Calendar Integration</h3>
                  <p className="text-muted-foreground">
                    Calendar view will be integrated with Google Calendar or Outlook
                  </p>
                </div>
              </CardContent>
            </Card>
            
            {/* Today's Follow-ups */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="mr-2 h-5 w-5" />
                  Today's Follow-ups
                </CardTitle>
                <CardDescription>Priority follow-up activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {followUps.map((followUp) => (
                    <div key={followUp.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium">{followUp.title}</h4>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span>{followUp.time}</span>
                            <Badge variant="outline">{followUp.type}</Badge>
                          </div>
                        </div>
                        <Badge className={getStatusColor(followUp.status)}>
                          {followUp.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <div>{followUp.leadName}</div>
                        <div>{followUp.leadMobile}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button className="w-full mt-4" variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Follow-up
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{followUps.length}</div>
                    <div className="text-sm text-muted-foreground">Today's Follow-ups</div>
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
                      {followUps.filter(f => f.status === 'COMPLETED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-8 w-8 text-yellow-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {followUps.filter(f => f.status === 'PENDING').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">5</div>
                    <div className="text-sm text-muted-foreground">This Week</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}