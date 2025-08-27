'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  MessageSquare, 
  Send, 
  Phone, 
  Mail,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Calendar
} from 'lucide-react'
import { format } from 'date-fns'

interface ChatMessage {
  id: string
  leadId: string
  leadName: string
  message: string
  messageType: 'TEXT' | 'SYSTEM' | 'ALERT'
  createdAt: string
  user?: {
    name: string
    role: string
  }
}

interface ChatSession {
  id: string
  leadId: string
  leadName: string
  leadMobile: string
  lastMessage: string
  lastActivity: string
  unreadCount: number
  status: string
}

export default function LeadChats() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([])
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChatSessions()
  }, [])

  useEffect(() => {
    if (activeChat) {
      fetchMessages(activeChat)
    }
  }, [activeChat])

  const fetchChatSessions = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockSessions: ChatSession[] = [
        {
          id: '1',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          leadMobile: '+91 98765 43210',
          lastMessage: 'Looking for personal loan, amount 5L',
          lastActivity: '2024-01-15T10:30:00Z',
          unreadCount: 2,
          status: 'ACTIVE'
        },
        {
          id: '2',
          leadId: '2',
          leadName: 'Priya Sharma',
          leadMobile: '+91 98765 43211',
          lastMessage: 'Documents uploaded successfully',
          lastActivity: '2024-01-15T09:15:00Z',
          unreadCount: 0,
          status: 'ACTIVE'
        },
        {
          id: '3',
          leadId: '3',
          leadName: 'Amit Patel',
          leadMobile: '+91 98765 43212',
          lastMessage: 'Need to check eligibility criteria',
          lastActivity: '2024-01-14T16:45:00Z',
          unreadCount: 1,
          status: 'ACTIVE'
        }
      ]
      setChatSessions(mockSessions)
    } catch (error) {
      console.error('Error fetching chat sessions:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (chatId: string) => {
    try {
      // Mock data - in real app, fetch from API
      const mockMessages: ChatMessage[] = [
        {
          id: '1',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          message: 'Hi, I\'m interested in a personal loan',
          messageType: 'TEXT',
          createdAt: '2024-01-15T10:00:00Z',
          user: {
            name: 'Rajesh Kumar',
            role: 'LEAD'
          }
        },
        {
          id: '2',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          message: 'Welcome! I can help you with that. What amount are you looking for?',
          messageType: 'TEXT',
          createdAt: '2024-01-15T10:05:00Z',
          user: {
            name: 'Executive 1',
            role: 'EXECUTIVE'
          }
        },
        {
          id: '3',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          message: 'Looking for personal loan, amount 5L',
          messageType: 'TEXT',
          createdAt: '2024-01-15T10:30:00Z',
          user: {
            name: 'Rajesh Kumar',
            role: 'LEAD'
          }
        },
        {
          id: '4',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          message: 'System: Lead status updated to UNDER_DISCUSSION',
          messageType: 'SYSTEM',
          createdAt: '2024-01-15T10:31:00Z'
        }
      ]
      setMessages(mockMessages)
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeChat) return

    try {
      // Mock API call
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        leadId: activeChat,
        leadName: chatSessions.find(s => s.id === activeChat)?.leadName || '',
        message: newMessage,
        messageType: 'TEXT',
        createdAt: new Date().toISOString(),
        user: {
          name: 'Executive 1',
          role: 'EXECUTIVE'
        }
      }

      setMessages(prev => [...prev, newMsg])
      setNewMessage('')

      // Update last message in session
      setChatSessions(prev => prev.map(session => 
        session.id === activeChat 
          ? { ...session, lastMessage: newMessage, lastActivity: new Date().toISOString() }
          : session
      ))
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'SYSTEM': return 'bg-blue-100 text-blue-800'
      case 'ALERT': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading chats...</p>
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
            <h1 className="text-3xl font-bold">Lead Chats</h1>
            <p className="text-muted-foreground">Communicate with leads and track conversations</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Sessions List */}
            <Card className="rounded-xl lg:col-span-1">
              <CardHeader>
                <CardTitle>Active Chats</CardTitle>
                <CardDescription>{chatSessions.length} conversations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {chatSessions.map((session) => (
                    <div 
                      key={session.id}
                      className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                        activeChat === session.id ? 'border-primary bg-primary/5' : ''
                      }`}
                      onClick={() => setActiveChat(session.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium">{session.leadName}</h4>
                            <Badge className={getStatusColor(session.status)}>
                              {session.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{session.leadMobile}</p>
                        </div>
                        {session.unreadCount > 0 && (
                          <Badge className="bg-red-100 text-red-800">
                            {session.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {session.lastMessage}
                      </p>
                      <div className="flex items-center text-xs text-muted-foreground mt-1">
                        <Clock className="h-3 w-3 mr-1" />
                        {format(new Date(session.lastActivity), 'MMM dd, HH:mm')}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Chat Window */}
            <Card className="rounded-xl lg:col-span-2">
              <CardHeader>
                {activeChat ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>
                        {chatSessions.find(s => s.id === activeChat)?.leadName}
                      </CardTitle>
                      <CardDescription>
                        {chatSessions.find(s => s.id === activeChat)?.leadMobile}
                      </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <CardTitle>Select a chat</CardTitle>
                    <CardDescription>Choose a conversation from the list</CardDescription>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {activeChat ? (
                  <div className="flex flex-col h-96">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                      {messages.map((message) => (
                        <div key={message.id} className="flex items-start space-x-3">
                          {message.user ? (
                            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-primary-foreground text-sm font-medium">
                                {message.user.name.charAt(0)}
                              </span>
                            </div>
                          ) : (
                            <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <MessageSquare className="h-4 w-4 text-gray-600" />
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              {message.user && (
                                <>
                                  <span className="font-medium text-sm">{message.user.name}</span>
                                  <Badge variant="outline" className="text-xs">
                                    {message.user.role}
                                  </Badge>
                                </>
                              )}
                              {message.messageType !== 'TEXT' && (
                                <Badge className={getMessageTypeColor(message.messageType)}>
                                  {message.messageType}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {format(new Date(message.createdAt), 'HH:mm')}
                              </span>
                            </div>
                            <p className="text-sm">{message.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Message Input */}
                    <div className="flex space-x-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      />
                      <Button onClick={sendMessage}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="h-96 flex items-center justify-center text-center">
                    <div>
                      <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">No Chat Selected</h3>
                      <p className="text-muted-foreground">
                        Select a conversation from the list to start messaging
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}