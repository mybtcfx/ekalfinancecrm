import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json()

    // For demo purposes, we'll create users on the fly if they don't exist
    // In production, you should have proper user registration
    
    let user = await db.user.findUnique({
      where: { email }
    })

    if (!user) {
      // Create demo user
      const hashedPassword = await hashPassword(password)
      user = await db.user.create({
        data: {
          email,
          name: email.split('@')[0],
          password: hashedPassword,
          role: role
        }
      })
    }

    // Verify password (in demo, we'll accept any password for demo users)
    // In production, you should properly verify the password
    
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role
    })

    return NextResponse.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}