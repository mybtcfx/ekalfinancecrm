'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Settings, Save, Plus, Trash2 } from 'lucide-react'

export default function AdminRules() {
  const rules = [
    {
      id: '1',
      name: 'Auto-assign New Leads',
      description: 'Automatically assign new leads to available callers',
      enabled: true,
      type: 'assignment'
    },
    {
      id: '2',
      name: 'Follow-up Reminder',
      description: 'Send reminders for pending follow-ups',
      enabled: true,
      type: 'notification'
    },
    {
      id: '3',
      name: 'Duplicate Detection',
      description: 'Detect and flag duplicate mobile numbers',
      enabled: true,
      type: 'validation'
    },
    {
      id: '4',
      name: 'Presence Auto-wrap',
      description: 'Auto-set wrap-up status after call ends',
      enabled: false,
      type: 'automation'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="ADMIN" />
      <div className="lg:ml-64">
        <TopBar role="ADMIN" />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">System Rules</h1>
            <p className="text-muted-foreground">Configure automation rules and system behavior</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="mr-2 h-5 w-5" />
                    Active Rules
                  </CardTitle>
                  <CardDescription>Manage system automation rules</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {rules.map((rule) => (
                      <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium">{rule.name}</div>
                          <div className="text-sm text-muted-foreground">{rule.description}</div>
                          <Badge variant="outline" className="mt-1">
                            {rule.type}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Switch defaultChecked={rule.enabled} />
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full mt-4" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Rule
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Lead Assignment Rules</CardTitle>
                  <CardDescription>Configure how leads are assigned to callers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Assignment Method</Label>
                        <p className="text-sm text-muted-foreground">How new leads are assigned</p>
                      </div>
                      <Select defaultValue="round-robin">
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="round-robin">Round Robin</SelectItem>
                          <SelectItem value="least-busy">Least Busy</SelectItem>
                          <SelectItem value="manual">Manual</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Max Leads per Caller</Label>
                        <p className="text-sm text-muted-foreground">Maximum concurrent assignments</p>
                      </div>
                      <Input type="number" defaultValue="50" className="w-20" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Priority Assignment</Label>
                        <p className="text-sm text-muted-foreground">Assign high priority leads first</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Save className="mr-2 h-4 w-4" />
                    Save All Changes
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Rule Template
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear All Rules
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Rule Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{rules.length}</div>
                      <div className="text-sm text-muted-foreground">Total Rules</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{rules.filter(r => r.enabled).length}</div>
                      <div className="text-sm text-muted-foreground">Active Rules</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm text-muted-foreground">Rule Efficiency</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}