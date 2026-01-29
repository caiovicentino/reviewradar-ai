import { NextRequest, NextResponse } from 'next/server'
import { stackServerApp } from '@/lib/stack'
import prisma from '@/lib/db'
import { analyzeSentiment } from '@/lib/ai'

export async function GET(request: NextRequest) {
  try {
    const user = await stackServerApp.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const locationId = searchParams.get('locationId')
    const platform = searchParams.get('platform')
    const sentiment = searchParams.get('sentiment')

    const where: Record<string, unknown> = {
      location: {
        userId: user.id
      }
    }

    if (locationId) where.locationId = locationId
    if (platform) where.platform = platform
    if (sentiment) where.sentiment = sentiment

    const reviews = await prisma.review.findMany({
      where,
      include: {
        location: true,
        responses: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { publishedAt: 'desc' }
    })

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error('Error fetching reviews:', error)
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await stackServerApp.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { locationId, platform, authorName, authorAvatar, rating, content, publishedAt, externalId } = body

    // Verify location belongs to user
    const location = await prisma.location.findFirst({
      where: { id: locationId, userId: user.id }
    })

    if (!location) {
      return NextResponse.json({ error: 'Location not found' }, { status: 404 })
    }

    // Analyze sentiment
    const sentimentResult = await analyzeSentiment(content)

    const review = await prisma.review.create({
      data: {
        locationId,
        platform,
        externalId,
        authorName,
        authorAvatar,
        rating,
        content,
        publishedAt: new Date(publishedAt),
        sentiment: sentimentResult.sentiment,
        sentimentScore: sentimentResult.score
      }
    })

    return NextResponse.json({ review })
  } catch (error) {
    console.error('Error creating review:', error)
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 })
  }
}
