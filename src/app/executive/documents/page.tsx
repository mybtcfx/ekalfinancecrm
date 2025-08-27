'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  FileCheck, 
  Upload, 
  Download, 
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
  Link,
  Copy,
  Mail,
  Phone,
  Calendar,
  Users,
  FileText
} from 'lucide-react'
import { format } from 'date-fns'
import { toast } from '@/hooks/use-toast'

interface Document {
  id: string
  leadId: string
  leadName: string
  leadMobile: string
  name: string
  type: string
  status: 'REQUESTED' | 'UPLOADED' | 'VERIFIED' | 'REJECTED'
  uploadUrl?: string
  uploadExpiry?: string
  uploadedAt?: string
  verifiedAt?: string
  notes?: string
  createdAt: string
}

export default function DocumentRequests() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const [isRequesting, setIsRequesting] = useState(false)
  const [newDocument, setNewDocument] = useState({
    name: '',
    type: '',
    notes: ''
  })

  useEffect(() => {
    fetchDocuments()
  }, [])

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockDocuments: Document[] = [
        {
          id: '1',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          leadMobile: '+91 98765 43210',
          name: 'PAN Card',
          type: 'IDENTITY_PROOF',
          status: 'REQUESTED',
          uploadUrl: 'https://ekalfinance.com/u/abc123',
          uploadExpiry: '2024-01-22T10:00:00Z',
          createdAt: '2024-01-15T09:00:00Z'
        },
        {
          id: '2',
          leadId: '2',
          leadName: 'Priya Sharma',
          leadMobile: '+91 98765 43211',
          name: 'Address Proof',
          type: 'ADDRESS_PROOF',
          status: 'UPLOADED',
          uploadUrl: 'https://ekalfinance.com/u/def456',
          uploadExpiry: '2024-01-22T10:00:00Z',
          uploadedAt: '2024-01-15T14:30:00Z',
          createdAt: '2024-01-14T11:00:00Z'
        },
        {
          id: '3',
          leadId: '3',
          leadName: 'Amit Patel',
          leadMobile: '+91 98765 43212',
          name: 'Income Statement',
          type: 'INCOME_PROOF',
          status: 'VERIFIED',
          uploadUrl: 'https://ekalfinance.com/u/ghi789',
          uploadExpiry: '2024-01-22T10:00:00Z',
          uploadedAt: '2024-01-14T16:45:00Z',
          verifiedAt: '2024-01-15T09:30:00Z',
          createdAt: '2024-01-13T16:45:00Z'
        },
        {
          id: '4',
          leadId: '4',
          leadName: 'Sneha Reddy',
          leadMobile: '+91 98765 43213',
          name: 'Bank Statement',
          type: 'BANK_STATEMENT',
          status: 'REQUESTED',
          uploadUrl: 'https://ekalfinance.com/u/jkl012',
          uploadExpiry: '2024-01-22T10:00:00Z',
          createdAt: '2024-01-15T08:30:00Z'
        },
        {
          id: '5',
          leadName: 'Vikram Singh',
          leadMobile: '+91 98765 43214',
          name: 'Property Documents',
          type: 'PROPERTY_PROOF',
          status: 'REJECTED',
          uploadUrl: 'https://ekalfinance.com/u/mno345',
          uploadExpiry: '2024-01-22T10:00:00Z',
          uploadedAt: '2024-01-14T13:00:00Z',
          notes: 'Document quality is poor, please upload clear scan',
          createdAt: '2024-01-14T13:00:00Z'
        }
      ]
      setDocuments(mockDocuments)
    } catch (error) {
      console.error('Error fetching documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'REQUESTED': 'bg-yellow-100 text-yellow-800',
      'UPLOADED': 'bg-blue-100 text-blue-800',
      'VERIFIED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const handleRequestDocument = async () => {
    if (!selectedDocument) return

    setIsRequesting(true)
    try {
      // Mock API call - in real app, call your API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: "Success",
        description: "Document request sent successfully",
      })
      
      // Update document status
      setDocuments(prev => prev.map(doc => 
        doc.id === selectedDocument.id 
          ? { ...doc, status: 'REQUESTED', uploadUrl: `https://ekalfinance.com/u/${Math.random().toString(36).substr(2, 9)}` }
          : doc
      ))
      
      setNewDocument({ name: '', type: '', notes: '' })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to request document",
        variant: "destructive",
      })
    } finally {
      setIsRequesting(false)
    }
  }

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url)
    toast({
      title: "Link Copied",
      description: "Upload link copied to clipboard",
    })
  }

  const handleVerifyDocument = async (documentId: string) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setDocuments(prev => prev.map(doc => 
        doc.id === documentId 
          ? { ...doc, status: 'VERIFIED', verifiedAt: new Date().toISOString() }
          : doc
      ))
      
      toast({
        title: "Success",
        description: "Document verified successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to verify document",
        variant: "destructive",
      })
    }
  }

  const DocumentCard = ({ document }: { document: Document }) => (
    <Card className="rounded-lg hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => setSelectedDocument(document)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold">{document.name}</h3>
              <Badge className={getStatusColor(document.status)}>
                {document.status}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground mb-2">
              <div className="flex items-center">
                <span className="font-medium">{document.leadName}</span>
                <span className="mx-2">•</span>
                <span>{document.leadMobile}</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Type: {document.type.replace('_', ' ')} • 
              Requested: {format(new Date(document.createdAt), 'MMM dd, yyyy')}
            </div>
          </div>
          <FileCheck className="h-5 w-5 text-blue-600" />
        </div>
        
        {document.uploadUrl && (
          <div className="mt-3 p-2 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Upload Link</span>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  handleCopyLink(document.uploadUrl!)
                }}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Expires: {document.uploadExpiry ? format(new Date(document.uploadExpiry), 'MMM dd, yyyy') : 'Never'}
            </div>
          </div>
        )}
        
        {document.uploadedAt && (
          <div className="mt-2 text-xs text-green-600">
            ✓ Uploaded on {format(new Date(document.uploadedAt), 'MMM dd, yyyy HH:mm')}
          </div>
        )}
        
        {document.verifiedAt && (
          <div className="mt-2 text-xs text-green-600">
            ✓ Verified on {format(new Date(document.verifiedAt), 'MMM dd, yyyy HH:mm')}
          </div>
        )}
      </CardContent>
    </Card>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Loading documents...</p>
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
            <h1 className="text-3xl font-bold">Document Requests</h1>
            <p className="text-muted-foreground">Manage document requests and track uploads</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileCheck className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{documents.length}</div>
                    <div className="text-sm text-muted-foreground">Total Requests</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {documents.filter(d => d.status === 'REQUESTED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Upload className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {documents.filter(d => d.status === 'UPLOADED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Uploaded</div>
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
                      {documents.filter(d => d.status === 'VERIFIED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Verified</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Documents List */}
            <div className="lg:col-span-2">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Document Requests</CardTitle>
                  <CardDescription>All document requests and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {documents.map((document) => (
                      <DocumentCard key={document.id} document={document} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Document Details */}
            <div className="space-y-6">
              {selectedDocument ? (
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle>Document Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Document Name</Label>
                      <p className="text-sm">{selectedDocument.name}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Type</Label>
                      <p className="text-sm">{selectedDocument.type.replace('_', ' ')}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Lead Information</Label>
                      <div className="text-sm space-y-1">
                        <p>{selectedDocument.leadName}</p>
                        <p className="text-muted-foreground">{selectedDocument.leadMobile}</p>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Status</Label>
                      <Badge className={getStatusColor(selectedDocument.status)}>
                        {selectedDocument.status}
                      </Badge>
                    </div>
                    
                    {selectedDocument.uploadUrl && (
                      <div>
                        <Label className="text-sm font-medium">Upload Link</Label>
                        <div className="mt-1 p-2 bg-muted rounded text-xs font-mono break-all">
                          {selectedDocument.uploadUrl}
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="mt-2 w-full"
                          onClick={() => handleCopyLink(selectedDocument.uploadUrl!)}
                        >
                          <Copy className="h-3 w-3 mr-1" />
                          Copy Link
                        </Button>
                      </div>
                    )}
                    
                    {selectedDocument.notes && (
                      <div>
                        <Label className="text-sm font-medium">Notes</Label>
                        <p className="text-sm text-muted-foreground">{selectedDocument.notes}</p>
                      </div>
                    )}
                    
                    {selectedDocument.status === 'UPLOADED' && (
                      <Button 
                        className="w-full" 
                        onClick={() => handleVerifyDocument(selectedDocument.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Verify Document
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="rounded-xl">
                  <CardContent className="p-12 text-center">
                    <FileCheck className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">Select a Document</h3>
                    <p className="text-muted-foreground">
                      Choose a document to view details and manage
                    </p>
                  </CardContent>
                </Card>
              )}
              
              {/* Quick Actions */}
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <FileCheck className="mr-2 h-4 w-4" />
                    View All Documents
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="mr-2 h-4 w-4" />
                    My Queue
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Agency Files
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Calendar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}