'use client'

import { useState, useEffect } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart3, 
  TrendingUp, 
  Phone, 
  Users,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react'
import { format, subDays } from 'date-fns'

interface ReportData {
  callsMade: number
  callsAnswered: number
  callsNotAnswered: number
  conversionRate: number
  funnelData: {
    stage: string
    count: number
    conversion: number
  }[]
  agentProductivity: {
    name: string
    calls: number
    conversions: number
    avgCallTime: string
  }[]
  tatData: {
    stage: string
    avgTime: string
    minTime: string
    maxTime: string
  }[]
}

export default function Reports() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState('7')
  const [reportData, setReportData] = useState<ReportData | null>(null)

  useEffect(() => {
    fetchReportData()
  }, [dateRange])

  const fetchReportData = async () => {
    try {
      setLoading(true)
      // Mock data - in real app, fetch from API
      const mockData: ReportData = {
        callsMade: 1247,
        callsAnswered: 856,
        callsNotAnswered: 391,
        conversionRate: 23.5,
        funnelData: [
          { stage: 'New Leads', count: 1247, conversion: 100 },
          { stage: 'Requirement Collected', count: 856, conversion: 68.6 },
          { stage: 'Under Discussion', count: 623, conversion: 49.9 },
          { stage: 'Eligible', count: 445, conversion: 35.7 },
          { stage: 'Docs Requested', count: 312, conversion: 25.0 },
          { stage: 'Docs Collected', count: 234, conversion: 18.8 },
          { stage: 'Logged with Agency', count: 156, conversion: 12.5 },
          { stage: 'Approved', count: 89, conversion: 7.1 }
        ],
        agentProductivity: [
          { name: 'John Caller', calls: 156, conversions: 37, avgCallTime: '3:45' },
          { name: 'Jane Caller', calls: 142, conversions: 33, avgCallTime: '4:12' },
          { name: 'Mike Caller', calls: 134, conversions: 29, avgCallTime: '3:58' },
          { name: 'Sarah Caller', calls: 128, conversions: 31, avgCallTime: '4:25' },
          { name: 'David Caller', calls: 119, conversions: 26, avgCallTime: '3:52' }
        ],
        tatData: [
          { stage: 'New to Requirement', avgTime: '2h 15m', minTime: '1h 30m', maxTime: '4h 45m' },
          { stage: 'Requirement to Discussion', avgTime: '1d 4h', minTime: '8h', maxTime: '3d' },
          { stage: 'Discussion to Eligibility', avgTime: '6h 30m', minTime: '2h', maxTime: '12h' },
          { stage: 'Eligibility to Docs', avgTime: '1d 8h', minTime: '4h', maxTime: '2d' },
          { stage: 'Docs to Agency', avgTime: '2d 6h', minTime: '1d', maxTime: '4d' }
        ]
      }
      setReportData(mockData)
    } catch (error) {
      console.error('Error fetching report data:', error)
    } finally {
      setLoading(false)
    }
  }

  const exportReport = (type: 'csv' | 'xlsx') => {
    // Mock export functionality
    const filename = `ekal-finance-report-${format(new Date(), 'yyyy-MM-dd')}.${type}`
    toast({
      title: "Export Started",
      description: `Report is being exported as ${type.toUpperCase()}`,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2">Generating reports...</p>
        </div>
      </div>
    )
  }

  if (!reportData) return null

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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Reports & Analytics</h1>
                <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
              </div>
              <div className="flex items-center space-x-4">
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Today</SelectItem>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="15">Last 15 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={fetchReportData}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{reportData.callsMade.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Total Calls Made</div>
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
                    <div className="text-2xl font-bold">{reportData.callsAnswered.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Calls Answered</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{reportData.callsNotAnswered.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Not Answered</div>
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
                    <div className="text-2xl font-bold">{reportData.conversionRate}%</div>
                    <div className="text-sm text-muted-foreground">Conversion Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Tabs defaultValue="funnel" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="funnel">Funnel Analysis</TabsTrigger>
              <TabsTrigger value="productivity">Agent Productivity</TabsTrigger>
              <TabsTrigger value="tat">TAT Analysis</TabsTrigger>
              <TabsTrigger value="export">Export Reports</TabsTrigger>
            </TabsList>
            
            <TabsContent value="funnel" className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Conversion Funnel</CardTitle>
                  <CardDescription>Lead progression through different stages</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.funnelData.map((stage, index) => (
                      <div key={stage.stage} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{stage.stage}</span>
                          <div className="flex items-center space-x-4">
                            <span className="text-sm text-muted-foreground">{stage.count} leads</span>
                            <Badge variant="outline">{stage.conversion}%</Badge>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${stage.conversion}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="productivity" className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Agent Productivity</CardTitle>
                  <CardDescription>Performance metrics for each caller</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.agentProductivity.map((agent, index) => (
                      <div key={agent.name} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium">{agent.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {agent.calls} calls • {agent.conversions} conversions
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{((agent.conversions / agent.calls) * 100).toFixed(1)}%</div>
                          <div className="text-sm text-muted-foreground">Avg: {agent.avgCallTime}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="tat" className="space-y-6">
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle>Turnaround Time (TAT) Analysis</CardTitle>
                  <CardDescription>Average time spent at each stage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.tatData.map((tat, index) => (
                      <div key={tat.stage} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <Clock className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <div className="font-medium">{tat.stage}</div>
                            <div className="text-sm text-muted-foreground">
                              Range: {tat.minTime} - {tat.maxTime}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{tat.avgTime}</div>
                          <div className="text-sm text-muted-foreground">Average</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="export" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Download className="mr-2 h-5 w-5" />
                      Export Reports
                    </CardTitle>
                    <CardDescription>Download reports in different formats</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => exportReport('csv')}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Export as CSV
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => exportReport('xlsx')}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Export as Excel
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Generate PDF Report
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="rounded-xl">
                  <CardHeader>
                    <CardTitle>Available Reports</CardTitle>
                    <CardDescription>Pre-built report templates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Calls Summary Report</div>
                      <div className="text-sm text-muted-foreground">Total calls, answered, not answered</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Funnel Conversion Report</div>
                      <div className="text-sm text-muted-foreground">Lead progression through stages</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">Agent Performance Report</div>
                      <div className="text-sm text-muted-foreground">Individual caller metrics</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="font-medium">TAT Analysis Report</div>
                      <div className="text-sm text-muted-foreground">Time analysis per stage</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}