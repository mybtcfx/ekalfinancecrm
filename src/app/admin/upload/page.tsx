'use client'

import { useState, useRef } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Upload, FileText, CheckCircle, AlertCircle, ArrowRight, Users } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

interface ColumnMapping {
  csvColumn: string
  dbField: string
  required: boolean
}

interface MappedData {
  name: string
  mobile: string
  email?: string
  source?: string
  [key: string]: any
}

export default function UploadLeads() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [file, setFile] = useState<File | null>(null)
  const [csvData, setCsvData] = useState<any[]>([])
  const [columns, setColumns] = useState<string[]>([])
  const [mapping, setMapping] = useState<ColumnMapping[]>([])
  const [mappedData, setMappedData] = useState<MappedData[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [skipDuplicates, setSkipDuplicates] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const requiredFields = ['name', 'mobile']
  const dbFields = ['name', 'mobile', 'email', 'source']

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      // Mock CSV parsing - in real app, use proper CSV parser
      const mockData = [
        { Name: 'John Doe', Mobile: '9876543210', Email: 'john@example.com', Source: 'Website' },
        { Name: 'Jane Smith', Mobile: '9876543211', Email: 'jane@example.com', Source: 'Facebook' },
        { Name: 'Bob Johnson', Mobile: '9876543212', Email: 'bob@example.com', Source: 'Google' }
      ]
      setCsvData(mockData)
      setColumns(Object.keys(mockData[0]))
      
      // Initialize mapping
      const initialMapping = dbFields.map(field => ({
        csvColumn: '',
        dbField: field,
        required: requiredFields.includes(field)
      }))
      setMapping(initialMapping)
    }
  }

  const handleMappingChange = (dbField: string, csvColumn: string) => {
    setMapping(prev => 
      prev.map(m => m.dbField === dbField ? { ...m, csvColumn } : m)
    )
  }

  const previewMapping = () => {
    if (csvData.length === 0 || mapping.every(m => !m.csvColumn)) return []

    return csvData.slice(0, 5).map(row => {
      const mapped: MappedData = { name: '', mobile: '' }
      mapping.forEach(m => {
        if (m.csvColumn) {
          mapped[m.dbField as keyof MappedData] = row[m.csvColumn]
        }
      })
      return mapped
    })
  }

  const processUpload = async () => {
    const nameMapping = mapping.find(m => m.dbField === 'name')
    const mobileMapping = mapping.find(m => m.dbField === 'mobile')
    
    if (!nameMapping?.csvColumn || !mobileMapping?.csvColumn) {
      toast({
        title: "Mapping Error",
        description: "Name and Mobile fields are required",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    setProgress(0)

    try {
      // Process and map the data
      const processedData = csvData.map(row => {
        const mapped: MappedData = { name: '', mobile: '' }
        const customFields: any = {}
        
        mapping.forEach(m => {
          if (m.csvColumn) {
            const value = row[m.csvColumn]
            if (dbFields.includes(m.dbField)) {
              mapped[m.dbField as keyof MappedData] = value
            } else {
              customFields[m.csvColumn] = value
            }
          }
        })
        
        // Normalize mobile number
        if (mapped.mobile) {
          mapped.mobile = mapped.mobile.replace(/\D/g, '')
          if (!mapped.mobile.startsWith('91')) {
            mapped.mobile = '91' + mapped.mobile
          }
          mapped.mobile = '+' + mapped.mobile
        }
        
        // Add custom fields as JSON
        if (Object.keys(customFields).length > 0) {
          (mapped as any).customJson = JSON.stringify(customFields)
        }
        
        return mapped
      })

      // Simulate progress
      const totalRecords = processedData.length
      for (let i = 0; i <= 100; i += 10) {
        setProgress(i)
        await new Promise(resolve => setTimeout(resolve, 50))
      }

      setMappedData(processedData)
      
      toast({
        title: "Upload Successful",
        description: `Processed ${processedData.length} leads successfully`,
      })
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to process leads",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const distributeLeads = async () => {
    try {
      const response = await fetch('/api/leads/distribute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          leads: mappedData,
          distributionType: 'equal'
        }),
      })

      const result = await response.json()

      if (response.ok) {
        toast({
          title: "Distribution Successful",
          description: result.message,
        })
      } else {
        toast({
          title: "Distribution Failed",
          description: result.message || "Failed to distribute leads",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to distribute leads. Please try again.",
        variant: "destructive",
      })
    }
  }

  const previewData = previewMapping()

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
            <h1 className="text-3xl font-bold">Upload Leads</h1>
            <p className="text-muted-foreground">Upload and map your lead data from Excel/CSV files</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upload Section */}
            <Card className="rounded-xl lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="mr-2 h-5 w-5" />
                  Upload File
                </CardTitle>
                <CardDescription>
                  Select Excel or CSV file containing lead data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!file ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <Label htmlFor="file-upload" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">
                          Drop your file here, or click to browse
                        </span>
                      </Label>
                      <Input
                        id="file-upload"
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">CSV, XLS, XLSX up to 10MB</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(file.size / 1024).toFixed(1)} KB • {csvData.length} records
                          </p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setFile(null)
                          setCsvData([])
                          setColumns([])
                          if (fileInputRef.current) fileInputRef.current.value = ''
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                    
                    {columns.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="font-medium">Map Columns</h3>
                        <div className="space-y-3">
                          {mapping.map((map) => (
                            <div key={map.dbField} className="flex items-center space-x-4">
                              <Label className="w-32 font-medium">
                                {map.dbField.charAt(0).toUpperCase() + map.dbField.slice(1)}
                                {map.required && <span className="text-red-500 ml-1">*</span>}
                              </Label>
                              <Select 
                                value={map.csvColumn} 
                                onValueChange={(value) => handleMappingChange(map.dbField, value)}
                              >
                                <SelectTrigger className="flex-1">
                                  <SelectValue placeholder="Select CSV column" />
                                </SelectTrigger>
                                <SelectContent>
                                  {columns.map(col => (
                                    <SelectItem key={col} value={col}>{col}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="skip-duplicates"
                            checked={skipDuplicates}
                            onCheckedChange={(checked) => setSkipDuplicates(checked as boolean)}
                          />
                          <Label htmlFor="skip-duplicates">Skip duplicate mobile numbers</Label>
                        </div>
                        
                        <Button 
                          onClick={processUpload} 
                          disabled={isProcessing}
                          className="w-full"
                        >
                          {isProcessing ? 'Processing...' : 'Preview & Process'}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Preview Section */}
            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle>Preview</CardTitle>
                <CardDescription>First 5 records preview</CardDescription>
              </CardHeader>
              <CardContent>
                {previewData.length > 0 ? (
                  <div className="space-y-3">
                    {previewData.map((row, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">Record {index + 1}</Badge>
                          <div className="flex space-x-1">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                        <div className="space-y-1 text-sm">
                          <p><span className="font-medium">Name:</span> {row.name}</p>
                          <p><span className="font-medium">Mobile:</span> {row.mobile}</p>
                          {row.email && <p><span className="font-medium">Email:</span> {row.email}</p>}
                          {row.source && <p><span className="font-medium">Source:</span> {row.source}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    <FileText className="mx-auto h-8 w-8 mb-2" />
                    <p>Upload a file and map columns to see preview</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Processing Status */}
          {isProcessing && (
            <Card className="rounded-xl mt-6">
              <CardHeader>
                <CardTitle>Processing Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={progress} className="w-full" />
                  <p className="text-sm text-muted-foreground">
                    Processing {csvData.length} records... {Math.round(progress)}% complete
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Distribution Section */}
          {mappedData.length > 0 && (
            <Card className="rounded-xl mt-6">
              <CardHeader>
                <CardTitle>Distribution Options</CardTitle>
                <CardDescription>Choose how to distribute the uploaded leads</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-4 text-center">
                      <Users className="mx-auto h-8 w-8 mb-2 text-blue-600" />
                      <h4 className="font-medium">Equal Distribution</h4>
                      <p className="text-sm text-muted-foreground">Distribute equally among all callers</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-4 text-center">
                      <Users className="mx-auto h-8 w-8 mb-2 text-green-600" />
                      <h4 className="font-medium">Fixed Number</h4>
                      <p className="text-sm text-muted-foreground">Assign N leads per caller</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-2 border-dashed">
                    <CardContent className="p-4 text-center">
                      <Users className="mx-auto h-8 w-8 mb-2 text-purple-600" />
                      <h4 className="font-medium">Manual Assignment</h4>
                      <p className="text-sm text-muted-foreground">Assign manually to specific callers</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="mt-6 flex justify-end space-x-4">
                  <Button variant="outline">Save as Draft</Button>
                  <Button onClick={distributeLeads}>
                    Distribute Leads
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}