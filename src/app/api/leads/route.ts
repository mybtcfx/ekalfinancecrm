import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { LeadType, LeadStatus } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { leads, distributionType } = body

    if (!leads || !Array.isArray(leads) || leads.length === 0) {
      return NextResponse.json(
        { message: 'Invalid leads data' },
        { status: 400 }
      )
    }

    // Get active callers for distribution
    const callers = await db.user.findMany({
      where: {
        role: 'CALLER',
        status: 'ACTIVE'
      }
    })

    if (callers.length === 0) {
      return NextResponse.json(
        { message: 'No active callers available for distribution' },
        { status: 400 }
      )
    }

    const processedLeads = []
    const duplicates = []

    for (const lead of leads) {
      // Check for duplicates
      const existingLead = await db.lead.findFirst({
        where: {
          mobile: lead.mobile
        }
      })

      if (existingLead) {
        duplicates.push(lead.mobile)
        continue
      }

      // Determine lead type (default to LOANS if not specified)
      const leadType = lead.type === 'INSURANCE' ? LeadType.INSURANCE : LeadType.LOANS

      // Create lead
      const newLead = await db.lead.create({
        data: {
          name: lead.name,
          mobile: lead.mobile,
          email: lead.email || null,
          source: lead.source || null,
          type: leadType,
          status: LeadStatus.NEW,
          customJson: lead.customJson || null,
          notes: lead.notes || null
        }
      })

      processedLeads.push(newLead)
    }

    // Distribute leads based on type
    if (distributionType === 'equal') {
      // Equal distribution among all callers
      const leadsPerCaller = Math.floor(processedLeads.length / callers.length)
      
      for (let i = 0; i < callers.length; i++) {
        const startIndex = i * leadsPerCaller
        const endIndex = i === callers.length - 1 ? processedLeads.length : (i + 1) * leadsPerCaller
        const callerLeads = processedLeads.slice(startIndex, endIndex)

        await db.lead.updateMany({
          where: {
            id: {
              in: callerLeads.map(lead => lead.id)
            }
          },
          data: {
            assignedToId: callers[i].id,
            assignedAt: new Date()
          }
        })
      }
    }

    return NextResponse.json({
      message: 'Leads uploaded and distributed successfully',
      processed: processedLeads.length,
      duplicates: duplicates.length,
      distributionType
    })
  } catch (error) {
    console.error('Lead upload error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const assignedTo = searchParams.get('assignedTo')

    const where: any = {}
    if (status) where.status = status
    if (type) where.type = type
    if (assignedTo) where.assignedToId = assignedTo

    const leads = await db.lead.findMany({
      where,
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(leads)
  } catch (error) {
    console.error('Get leads error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}