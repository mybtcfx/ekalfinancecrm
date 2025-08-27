'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Building2, 
  CheckCircle, 
  Clock,
  AlertCircle,
  Calendar,
  Upload,
  Download,
  Eye,
  Edit,
  Plus
} from 'lucide-react'
import { format } from 'date-fns'

interface AgencyFile {
  id: string
  leadId: string
  leadName: string
  leadMobile: string
  agencyName: string
  fileNumber: string
  loanType: string
  amount: number
  status: 'SUBMITTED' | 'UNDER_PROCESSING' | 'APPROVED' | 'REJECTED'
  submittedAt: string
  expectedDecision?: string
  actualDecision?: string
  documents: string[]
  notes?: string
}

export default function AgencyFiles() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [agencyFiles, setAgencyFiles] = useState<AgencyFile[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedFile, setSelectedFile] = useState<AgencyFile | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newFile, setNewFile] = useState({
    leadId: '',
    agencyName: '',
    fileNumber: '',
    loanType: '',
    amount: '',
    expectedDecision: ''
  })

  useEffect(() => {
    fetchAgencyFiles()
  }, [])

  const fetchAgencyFiles = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockFiles: AgencyFile[] = [
        {
          id: '1',
          leadId: '1',
          leadName: 'Rajesh Kumar',
          leadMobile: '+91 98765 43210',
          agencyName: 'HDFC Bank',
          fileNumber: 'HDFC-2024-001',
          loanType: 'Personal Loan',
          amount: 500000,
          status: 'SUBMITTED',
          submittedAt: '2024-01-15T10:00:00Z',
          expectedDecision: '2024-01-22T10:00:00Z',
          documents: ['Application Form', 'ID Proof', 'Address Proof', 'Income Proof'],
          notes: 'Application submitted with all required documents'
        },
        {
          id: '2',
          leadId: '2',
          leadName: 'Priya Sharma',
          leadMobile: '+91 98765 43211',
          agencyName: 'ICICI Bank',
          fileNumber: 'ICICI-2024-002',
          loanType: 'Home Loan',
          amount: 2500000,
          status: 'UNDER_PROCESSING',
          submittedAt: '2024-01-14T11:00:00Z',
          expectedDecision: '2024-01-21T11:00:00Z',
          documents: ['Application Form', 'Property Documents', 'Income Proof'],
          notes: 'Under verification process'
        },
        {
          id: '3',
          leadId: '3',
          leadName: 'Amit Patel',
          leadMobile: '+91 98765 43212',
          agencyName: 'SBI Bank',
          fileNumber: 'SBI-2024-003',
          loanType: 'Business Loan',
          amount: 1000000,
          status: 'APPROVED',
          submittedAt: '2024-01-13T16:45:00Z',
          expectedDecision: '2024-01-20T16:45:00Z',
          actualDecision: '2024-01-18T14:30:00Z',
          documents: ['Application Form', 'Business Proof', 'Financial Statements'],
          notes: 'Approved successfully'
        },
        {
          id: '4',
          leadName: 'Sneha Reddy',
          leadMobile: '+91 98765 43213',
          agencyName: 'Axis Bank',
          fileNumber: 'AXIS-2024-004',
          loanType: 'Car Loan',
          amount: 800000,
          status: 'REJECTED',
          submittedAt: '2024-01-12T09:00:00Z',
          expectedDecision: '2024-01-19T09:00:00Z',
          actualDecision: '2024-01-16T11:00:00Z',
          documents: ['Application Form', 'ID Proof'],
          notes: 'Rejected due to insufficient credit score'
        }
      ]
      setAgencyFiles(mockFiles)
    } catch (error) {
      console.error('Error fetching agency files:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'SUBMITTED': 'bg-blue-100 text-blue-800',
      'UNDER_PROCESSING': 'bg-yellow-100 text-yellow-800',
      'APPROVED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const handleSubmitFile = async () => {
    if (!selectedFile) return

    setIsSubmitting(true)
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update file status
      setAgencyFiles(prev => prev.map(file => 
        file.id === selectedFile.id 
          ? { ...file, status: 'SUBMITTED' }
          : file
      ))
      
      setSelectedFile(null)
    } catch (error) {
      console.error('Error submitting file:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const AgencyFileCard = ({ file }: { file: AgencyFile }) => (
    <Card className="rounded-lg hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => setSelectedFile(file)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold">{file.leadName}</h3>
              <Badge className={getStatusColor(file.status)}>
                {file.status.replace('_', ' ')}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground mb-2">
              <div className="flex items-center">
                <span className="font-medium">{file.agencyName}</span>
                <span className="mx-2">•</span>
                <span>{file.fileNumber}</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              {file.loanType} • ₹{file.amount.toLocaleString()} • 
              Submitted: {format(new Date(file.submittedAt), 'MMM dd, yyyy')}
            </div>
          </div>
          <Building2 className="h-5 w-5 text-blue-600" />
        </div>
        
        {file.expectedDecision && (
          <div className="mt-2 text-sm">
            <span className="text-muted-foreground">Expected decision: </span>
            <span className="font-medium">{format(new Date(file.expectedDecision), 'MMM dd, yyyy')}</span>
          </div>
        )}
        
        {file.actualDecision && (
          <div className="mt-1 text-sm">
            <span className="text-muted-foreground">Actual decision: </span>
            <span className="font-medium">{format(new Date(file.actualDecision), 'MMM dd, yyyy')}</span>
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
          <p className="mt-2">Loading agency files...</p>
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
            <h1 className="text-3xl font-bold">Agency Files</h1>
            <p className="text-muted-foreground">Track applications submitted to financial agencies</p>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{agencyFiles.length}</div>
                    <div className="text-sm text-muted-foreground">Total Files</div>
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
                      {agencyFiles.filter(f => f.status === 'UNDER_PROCESSING').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Under Processing</div>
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
                      {agencyFiles.filter(f => f.status === 'APPROVED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Approved</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {agencyFiles.filter(f => f.status === 'REJECTED').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Rejected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Files List */}
            <div className="lg:col-span-2">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Agency Files</CardTitle>
                  <CardDescription>All submitted applications and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agencyFiles.map((file) => (
                      <AgencyFileCard key={file.id} file={file} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* File Details */}
            <div className="space-y-6">
              {selectedFile ? (
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle>File Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Lead Information</Label>
                      <div className="mt-1 space-y-1">
                        <p className="font-medium">{selectedFile.leadName}</p>
                        <p className="text-sm text-muted-foreground">{selectedFile.leadMobile}</p>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Agency Details</Label>
                      <div className="mt-1 space-y-1">
                        <p className="font-medium">{selectedFile.agencyName}</p>
                        <p className="text-sm text-muted-foreground">{selectedFile.fileNumber}</p>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Loan Information</Label>
                      <div className="mt-1 space-y-1">
                        <p className="font-medium">{selectedFile.loanType}</p>
                        <p className="text-sm text-muted-foreground">₹{selectedFile.amount.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Status</Label>
                      <Badge className={getStatusColor(selectedFile.status)}>
                        {selectedFile.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Timeline</Label>
                      <div className="mt-1 space-y-1 text-sm">
                        <p>Submitted: {format(new Date(selectedFile.submittedAt), 'MMM dd, yyyy')}</p>
                        {selectedFile.expectedDecision && (
                          <p>Expected: {format(new Date(selectedFile.expectedDecision), 'MMM dd, yyyy')}</p>
                        )}
                        {selectedFile.actualDecision && (
                          <p>Actual: {format(new Date(selectedFile.actualDecision), 'MMM dd, yyyy')}</p>
                        )}
                      </div>
                    </div>
                    
                    {selectedFile.documents && selectedFile.documents.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium">Documents</Label>
                        <div className="mt-1 space-y-1">
                          {selectedFile.documents.map((doc, index) => (
                            <div key={index} className="text-sm flex items-center space-x-2">
                              <FileText className="h-3 w-3" />
                              <span>{doc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {selectedFile.notes && (
                      <div>
                        <Label className="text-sm font-medium">Notes</Label>
                        <p className="text-sm text-muted-foreground mt-1">{selectedFile.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="rounded-xl">
                  <CardContent className="p-12 text-center">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">Select a File</h3>
                    <p className="text-muted-foreground">
                      Choose an agency file to view details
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
                    <FileText className="mr-2 h-4 w-4" />
                    View All Files
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="mr-2 h-4 w-4" />
                    My Queue
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Calendar
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Lead Chats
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