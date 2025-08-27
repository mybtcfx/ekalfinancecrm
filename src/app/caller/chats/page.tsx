'use client'

import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MessageSquare, 
  Send, 
  User,
  Clock,
  CheckCircle,
  AlertCircle,
  Phone,
  FileText
} from 'lucide-react'
import { format } from 'date-fns'

interface ChatMessage {
  id: string
  leadId: string
  leadName: string
  message: string
  messageType: 'TEXT' | 'SYSTEM' | 'ALERT'
  sender: 'CALLER' | 'EXECUTIVE' | 'SYSTEM'
  createdAt: string
}

interface LeadChat {
  leadId: string
  leadName: string
  leadMobile: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

export default function LeadChats() {
  const leadChats: LeadChat[] = [
    {
      leadId: '1',
      leadName: 'Rajesh Kumar',
      leadMobile: '+91 98765 43210',
      lastMessage: 'Please send the loan documents',
      lastMessageTime: '2024-01-15T10:30:00Z',
      unreadCount: 2
    },
    {
      leadId: '2',
      leadName: 'Priya Sharma',
      leadMobile: '+91 98765 43211',
      lastMessage: 'Thanks for the information!',
      lastMessageTime: '2024-01-15T09:45:00Z',
      unreadCount: 0
    },
    {
      leadId: '3',
      leadName: 'Amit Patel',
      leadMobile: '+91 98765 43212',
      lastMessage: 'When can we expect the approval?',
      lastMessageTime: '2024-01-15T08:30:00Z',
      unreadCount: 1
    }
  ]

  const messages: ChatMessage[] = [
    {
      id: '1',
      leadId: '1',
      leadName: 'Rajesh Kumar',
      message: 'Hi, I need information about personal loans',
      messageType: 'TEXT',
      sender: 'CALLER',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      leadId: '1',
      leadName: 'Rajesh Kumar',
      message: 'Welcome! I can help you with personal loans. What\'s your loan amount requirement?',
      messageType: 'TEXT',
      sender: 'CALLER',
      createdAt: '2024-01-15T10:05:00Z'
    },
    {
      id: '3',
      leadId: '1',
      leadName: 'Rajesh Kumar',
      message: 'I need around 5 lakhs for home renovation',
      messageType: 'TEXT',
      sender: 'CALLER',
      createdAt: '2024-01-15T10:10:00Z'
    },
    {
      id: '4',
      leadId: '1',
      leadName: 'Rajesh Kumar',
      message: 'Great! I\'ll check your eligibility and get back to you',
      messageType: 'TEXT',
      sender: 'EXECUTIVE',
      createdAt: '2024-01-15T10:15:00Z'
    },
    {
      id: '5',
      leadId: '1',
      leadName: 'Rajesh Kumar',
      message: 'Please send the loan documents',
      messageType: 'TEXT',
      sender: 'CALLER',
      createdAt: '2024-01-15T10:30:00Z'
    }
  ]

  const getSenderColor = (sender: string) => {
    return sender === 'CALLER' ? 'bg-blue-100 text-blue-800' : 
           sender === 'EXECUTIVE' ? 'bg-green-100 text-green-800' : 
           'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="CALLER" />
      <div className="lg:ml-64">
        <TopBar role="CALLER" />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Lead Chats</h1>
            <p className="text-muted-foreground">Communicate with leads and track conversations</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat List */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle>Conversations</CardTitle>
                <CardDescription>Your active lead chats</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leadChats.map((chat) => (
                    <div key={chat.leadId} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{chat.leadName}</div>
                            <div className="text-sm text-muted-foreground">{chat.leadMobile}</div>
                          </div>
                        </div>
                        {chat.unreadCount > 0 && (
                          <Badge className="bg-red-100 text-red-800">{chat.unreadCount}</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {chat.lastMessage}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {format(new Date(chat.lastMessageTime), 'MMM dd, HH:mm')}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Chat Window */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center">
                        <MessageSquare className="mr-2 h-5 w-5" />
                        Rajesh Kumar
                      </CardTitle>
                      <CardDescription>+91 98765 43210 • Personal Loan</CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="flex items-start space-x-3">
                        <div className="h-8 w-8 bg-muted rounded-full flex items-center justify-center">
                          <User className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium">{message.leadName}</span>
                            <Badge className={getSenderColor(message.sender)} variant="secondary">
                              {message.sender}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {format(new Date(message.createdAt), 'HH:mm')}
                            </span>
                          </div>
                          <div className="bg-muted p-3 rounded-lg">
                            {message.message}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Message Input */}
                  <div className="border-t pt-4">
                    <div className="flex space-x-2">
                      <Input 
                        placeholder="Type your message..." 
                        className="flex-1"
                      />
                      <Button>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Quick Actions */}
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Button className="justify-start" variant="outline">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Lead
                    </Button>
                    <Button className="justify-start" variant="outline">
                      <FileText className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                    <Button className="justify-start" variant="outline">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Mark Qualified
                    </Button>
                    <Button className="justify-start" variant="outline">
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Flag Issue
                    </Button>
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