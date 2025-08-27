'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Phone, Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function AdminTeam() {
  const teamMembers = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@ekal.com',
      role: 'CALLER',
      status: 'ACTIVE',
      presence: 'FREE',
      leadsAssigned: 156,
      callsToday: 28,
      lastActivity: '2 minutes ago'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@ekal.com',
      role: 'CALLER',
      status: 'ACTIVE',
      presence: 'ON_CALL',
      leadsAssigned: 142,
      callsToday: 32,
      lastActivity: '5 minutes ago'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@ekal.com',
      role: 'CALLER',
      status: 'ACTIVE',
      presence: 'WRAP_UP',
      leadsAssigned: 134,
      callsToday: 18,
      lastActivity: '15 minutes ago'
    },
    {
      id: '4',
      name: 'Sarah Wilson',
      email: 'sarah@ekal.com',
      role: 'EXECUTIVE',
      status: 'ACTIVE',
      presence: 'ON_BREAK',
      leadsAssigned: 89,
      processedToday: 23,
      lastActivity: '1 minute ago'
    },
    {
      id: '5',
      name: 'David Brown',
      email: 'david@ekal.com',
      role: 'EXECUTIVE',
      status: 'ACTIVE',
      presence: 'ABSENT',
      leadsAssigned: 76,
      processedToday: 19,
      lastActivity: '8 minutes ago'
    }
  ]

  const getPresenceColor = (presence: string) => {
    const colors = {
      'FREE': 'bg-green-100 text-green-800',
      'ON_CALL': 'bg-blue-100 text-blue-800',
      'WRAP_UP': 'bg-yellow-100 text-yellow-800',
      'ON_BREAK': 'bg-orange-100 text-orange-800',
      'ABSENT': 'bg-red-100 text-red-800'
    }
    return colors[presence as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="ADMIN" />
      <div className="lg:ml-64">
        <TopBar role="ADMIN" />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Team & Presence</h1>
            <p className="text-muted-foreground">Monitor team activity and manage presence</p>
          </div>
          
          {/* Team Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{teamMembers.length}</div>
                    <div className="text-sm text-muted-foreground">Total Team</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {teamMembers.filter(m => m.presence === 'FREE').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Available</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {teamMembers.filter(m => m.presence === 'ON_CALL').length}
                    </div>
                    <div className="text-sm text-muted-foreground">On Calls</div>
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
                    <div className="text-2xl font-bold">
                      {teamMembers.filter(m => m.presence === 'ON_BREAK').length}
                    </div>
                    <div className="text-sm text-muted-foreground">On Break</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Team Members List */}
          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>Current status and activity of all team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-medium">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-sm font-medium">{member.role}</div>
                        <div className="text-xs text-muted-foreground">
                          {member.role === 'CALLER' ? `${member.callsToday} calls` : `${member.processedToday} processed`}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-medium">{member.leadsAssigned} leads</div>
                        <div className="text-xs text-muted-foreground">Assigned</div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge className={getPresenceColor(member.presence)}>
                          {member.presence.replace('_', ' ')}
                        </Badge>
                        <div className="text-xs text-muted-foreground">
                          {member.lastActivity}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}