import OpenAI from 'openai'

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
})

export interface BrandVoiceConfig {
  tone: string
  keywords: string[]
  avoidWords: string[]
  signature?: string
}

export interface ReviewData {
  authorName: string
  rating: number
  content: string
  platform: string
}

export async function generateReviewResponse(
  review: ReviewData,
  brandVoice: BrandVoiceConfig,
  locationName: string
): Promise<string> {
  const systemPrompt = `You are an expert at writing professional review responses for businesses. 
Your responses should:
- Be ${brandVoice.tone}
- Include these keywords naturally when appropriate: ${brandVoice.keywords.join(', ') || 'none specified'}
- Avoid these words: ${brandVoice.avoidWords.join(', ') || 'none specified'}
- Be personalized to the specific review content
- Address any concerns raised
- Thank the reviewer
- Be concise (2-4 sentences)
${brandVoice.signature ? `- End with: "${brandVoice.signature}"` : ''}`

  const userPrompt = `Write a response to this ${review.rating}-star ${review.platform} review for "${locationName}":

Reviewer: ${review.authorName}
Review: "${review.content}"

Generate a natural, human-sounding response.`

  const response = await openai.chat.completions.create({
    model: 'anthropic/claude-haiku-4.5',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    max_tokens: 300,
    temperature: 0.7,
  })

  return response.choices[0]?.message?.content || ''
}

export async function analyzeSentiment(content: string): Promise<{
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE'
  score: number
}> {
  const response = await openai.chat.completions.create({
    model: 'anthropic/claude-haiku-4.5',
    messages: [
      {
        role: 'system',
        content: 'You are a sentiment analyzer. Analyze the sentiment of the given text and respond with ONLY a JSON object: {"sentiment": "POSITIVE" | "NEUTRAL" | "NEGATIVE", "score": number between -1 and 1}'
      },
      { role: 'user', content }
    ],
    max_tokens: 50,
    temperature: 0,
  })

  try {
    const result = JSON.parse(response.choices[0]?.message?.content || '{}')
    return {
      sentiment: result.sentiment || 'NEUTRAL',
      score: result.score || 0
    }
  } catch {
    return { sentiment: 'NEUTRAL', score: 0 }
  }
}

export async function generateBulkResponses(
  reviews: ReviewData[],
  brandVoice: BrandVoiceConfig,
  locationName: string
): Promise<Map<string, string>> {
  const responses = new Map<string, string>()
  
  for (const review of reviews) {
    const response = await generateReviewResponse(review, brandVoice, locationName)
    responses.set(review.content, response)
  }
  
  return responses
}
