import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { LeadType, LeadStatus } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const { leads, distributionType } = await request.json()

    if (!leads || !Array.isArray(leads) || leads.length === 0) {
      return NextResponse.json(
        { message: 'No leads to distribute' },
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

    let distributionResults = []

    if (distributionType === 'equal') {
      // Equal distribution among all callers
      const leadsPerCaller = Math.floor(leads.length / callers.length)
      
      for (let i = 0; i < callers.length; i++) {
        const startIndex = i * leadsPerCaller
        const endIndex = i === callers.length - 1 ? leads.length : (i + 1) * leadsPerCaller
        const callerLeads = leads.slice(startIndex, endIndex)

        for (const lead of callerLeads) {
          // Check if lead already exists
          const existingLead = await db.lead.findFirst({
            where: {
              mobile: lead.mobile
            }
          })

          if (!existingLead) {
            const newLead = await db.lead.create({
              data: {
                name: lead.name,
                mobile: lead.mobile,
                email: lead.email || null,
                source: lead.source || null,
                type: lead.type === 'INSURANCE' ? LeadType.INSURANCE : LeadType.LOANS,
                status: LeadStatus.NEW,
                customJson: lead.customJson || null,
                assignedToId: callers[i].id,
                assignedAt: new Date()
              }
            })
            distributionResults.push(newLead)
          }
        }
      }
    }

    return NextResponse.json({
      message: `Successfully distributed ${distributionResults.length} leads to ${callers.length} callers`,
      distributed: distributionResults.length,
      callers: callers.length
    })
  } catch (error) {
    console.error('Distribution error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}