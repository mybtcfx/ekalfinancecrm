'use client'

import { useState } from 'react'
import { Sidebar, TopBar } from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Save, 
  Phone, 
  Mail, 
  MapPin,
  Calendar,
  CheckCircle,
  Clock,
  Users,
  Shield
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'

interface InsuranceFormData {
  name: string
  mobile: string
  email: string
  source: string
  product: string
  sumInsured: string
  idv: string
  renewalDate: string
  city: string
  pin: string
  notes: string
  nextFollowUp: string
  assignedTo: string
  assignedToAll: boolean
}

export default function NewInsuranceLead() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<InsuranceFormData>({
    name: '',
    mobile: '',
    email: '',
    source: '',
    product: '',
    sumInsured: '',
    idv: '',
    renewalDate: '',
    city: '',
    pin: '',
    notes: '',
    nextFollowUp: '',
    assignedTo: '',
    assignedToAll: false
  })

  const insuranceProducts = [
    'HEALTH',
    'LIFE',
    'MOTOR',
    'TERM',
    'COMMERCIAL',
    'TRAVEL'
  ]

  const executives = [
    { id: 'exec1', name: 'Executive 1' },
    { id: 'exec2', name: 'Executive 2' },
    { id: 'exec3', name: 'Executive 3' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate required fields
      if (!formData.name || !formData.mobile) {
        toast({
          title: "Validation Error",
          description: "Name and mobile are required fields",
          variant: "destructive",
        })
        return
      }

      // Normalize mobile number
      let normalizedMobile = formData.mobile.replace(/\D/g, '')
      if (!normalizedMobile.startsWith('91')) {
        normalizedMobile = '91' + normalizedMobile
      }
      normalizedMobile = '+' + normalizedMobile

      // Mock API call - in real app, call your API
      await new Promise(resolve => setTimeout(resolve, 1000))

      toast({
        title: "Success",
        description: "Insurance lead created successfully and assigned to executive",
      })

      // Reset form or redirect
      setFormData({
        name: '',
        mobile: '',
        email: '',
        source: '',
        product: '',
        sumInsured: '',
        idv: '',
        renewalDate: '',
        city: '',
        pin: '',
        notes: '',
        nextFollowUp: '',
        assignedTo: '',
        assignedToAll: false
      })

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create lead. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof InsuranceFormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        role="CALLER" 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        <TopBar 
          role="CALLER" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="p-6">
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Button variant="ghost" className="mr-4">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold">New Insurance Lead</h1>
                <p className="text-muted-foreground">Create a new insurance lead and assign to executive</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Lead Information */}
            <Card className="rounded-xl lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Lead Information
                </CardTitle>
                <CardDescription>Basic information about the lead</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number *</Label>
                      <Input
                        id="mobile"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange('mobile', e.target.value)}
                        placeholder="Enter mobile number"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter email address"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="source">Lead Source</Label>
                      <Select value={formData.source} onValueChange={(value) => handleInputChange('source', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Website">Website</SelectItem>
                          <SelectItem value="Facebook">Facebook</SelectItem>
                          <SelectItem value="Google">Google</SelectItem>
                          <SelectItem value="Referral">Referral</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {/* Insurance Details */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium mb-4">Insurance Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="product">Insurance Product *</Label>
                        <Select value={formData.product} onValueChange={(value) => handleInputChange('product', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select insurance product" />
                          </SelectTrigger>
                          <SelectContent>
                            {insuranceProducts.map(product => (
                              <SelectItem key={product} value={product}>
                                {product.replace('_', ' ')}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="sumInsured">Sum Insured (₹)</Label>
                        <Input
                          id="sumInsured"
                          type="number"
                          value={formData.sumInsured}
                          onChange={(e) => handleInputChange('sumInsured', e.target.value)}
                          placeholder="Enter sum insured amount"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="idv">IDV (₹) - For Motor Insurance</Label>
                        <Input
                          id="idv"
                          type="number"
                          value={formData.idv}
                          onChange={(e) => handleInputChange('idv', e.target.value)}
                          placeholder="Enter IDV (if applicable)"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="renewalDate">Renewal Date</Label>
                        <Input
                          id="renewalDate"
                          type="date"
                          value={formData.renewalDate}
                          onChange={(e) => handleInputChange('renewalDate', e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          placeholder="Enter city"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="pin">PIN Code</Label>
                        <Input
                          id="pin"
                          value={formData.pin}
                          onChange={(e) => handleInputChange('pin', e.target.value)}
                          placeholder="Enter PIN code"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Assignment */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium mb-4">Assignment</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="assignedTo">Assign to Executive</Label>
                        <Select value={formData.assignedTo} onValueChange={(value) => handleInputChange('assignedTo', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select executive" />
                          </SelectTrigger>
                          <SelectContent>
                            {executives.map(exec => (
                              <SelectItem key={exec.id} value={exec.id}>
                                {exec.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="nextFollowUp">Next Follow-up</Label>
                        <Input
                          id="nextFollowUp"
                          type="datetime-local"
                          value={formData.nextFollowUp}
                          onChange={(e) => handleInputChange('nextFollowUp', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-4">
                      <input
                        type="checkbox"
                        id="assignedToAll"
                        checked={formData.assignedToAll}
                        onChange={(e) => handleInputChange('assignedToAll', e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor="assignedToAll">Assign to all executives</Label>
                    </div>
                  </div>
                  
                  {/* Notes */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium mb-4">Additional Notes</h3>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Enter any additional notes or information..."
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-4">
                    <Button type="button" variant="outline">
                      Save as Draft
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Creating...' : 'Create Lead & Assign'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
            
            {/* Quick Info Panel */}
            <div className="space-y-6">
              {/* Status Card */}
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle className="text-lg">Current Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-blue-100 text-blue-800">NEW</Badge>
                      <span className="text-sm text-muted-foreground">Lead Status</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 text-green-800">FREE</Badge>
                      <span className="text-sm text-muted-foreground">Your Presence</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Tips Card */}
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-2">
                      <Shield className="h-4 w-4 text-blue-600 mt-0.5" />
                      <span>For motor insurance, IDV is mandatory field</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Sum insured should be realistic for the product</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Renewal date is important for existing policies</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Set follow-up date to 24 hours from now by default</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Product Info */}
              <Card className="rounded-xl">
                <CardHeader>
                  <CardTitle className="text-lg">Insurance Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div><strong>Health:</strong> Medical coverage</div>
                    <div><strong>Life:</strong> Life insurance coverage</div>
                    <div><strong>Motor:</strong> Vehicle insurance</div>
                    <div><strong>Term:</strong> Term life insurance</div>
                    <div><strong>Commercial:</strong> Business insurance</div>
                    <div><strong>Travel:</strong> Travel insurance</div>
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