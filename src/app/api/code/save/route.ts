import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { code, language } = await request.json()

    if (!code || !language) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    const submission = await prisma.codeSubmission.create({
      data: {
        userId: session.user.id,
        code,
        language,
      }
    })

    return NextResponse.json({ 
      message: 'Code saved successfully',
      submission 
    })
  } catch (error) {
    console.error('Error saving code:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}