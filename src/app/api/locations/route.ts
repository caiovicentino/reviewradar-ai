import { NextRequest, NextResponse } from 'next/server'
import { stackServerApp } from '@/lib/stack'
import prisma from '@/lib/db'

export async function GET() {
  try {
    const user = await stackServerApp.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const locations = await prisma.location.findMany({
      where: { userId: user.id },
      include: {
        _count: {
          select: { reviews: true }
        }
      }
    })

    return NextResponse.json({ locations })
  } catch (error) {
    console.error('Error fetching locations:', error)
    return NextResponse.json({ error: 'Failed to fetch locations' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await stackServerApp.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name, address, googlePlaceId, yelpId } = body

    // Check user exists in DB or create
    let dbUser = await prisma.user.findUnique({
      where: { stackId: user.id }
    })

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          stackId: user.id,
          email: user.primaryEmail || '',
          name: user.displayName
        }
      })
    }

    const location = await prisma.location.create({
      data: {
        userId: dbUser.id,
        name,
        address,
        googlePlaceId,
        yelpId
      }
    })

    return NextResponse.json({ location })
  } catch (error) {
    console.error('Error creating location:', error)
    return NextResponse.json({ error: 'Failed to create location' }, { status: 500 })
  }
}
