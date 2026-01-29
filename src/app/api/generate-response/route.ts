import { NextRequest, NextResponse } from 'next/server'
import { stackServerApp } from '@/lib/stack'
import prisma from '@/lib/db'
import { generateReviewResponse } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const user = await stackServerApp.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { reviewId } = body

    // Get the review with location
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
      include: {
        location: {
          include: {
            user: {
              include: {
                brandVoice: true
              }
            }
          }
        }
      }
    })

    if (!review) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 })
    }

    // Check user owns this review
    if (review.location.user.stackId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Get brand voice or use defaults
    const brandVoice = review.location.user.brandVoice || {
      tone: 'professional and friendly',
      keywords: [],
      avoidWords: [],
      signature: null
    }

    // Generate response
    const responseContent = await generateReviewResponse(
      {
        authorName: review.authorName,
        rating: review.rating,
        content: review.content,
        platform: review.platform
      },
      {
        tone: brandVoice.tone,
        keywords: brandVoice.keywords,
        avoidWords: brandVoice.avoidWords,
        signature: brandVoice.signature || undefined
      },
      review.location.name
    )

    // Save response to database
    const savedResponse = await prisma.response.create({
      data: {
        reviewId,
        content: responseContent,
        aiGenerated: true
      }
    })

    return NextResponse.json({ response: savedResponse })
  } catch (error) {
    console.error('Error generating response:', error)
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 })
  }
}
