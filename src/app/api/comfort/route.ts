import { streamComfortResponse } from '@/lib/ai-provider'
import { buildSystemPrompt }     from '@/lib/personaPrompts'

export async function POST(req: Request) {
  try {
    const { journalText, personaText } = await req.json()

    const stream = await streamComfortResponse(
      journalText,
      buildSystemPrompt(personaText),
    )

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  } catch (error) {
    console.error('[/api/comfort]', error)
    return new Response(
      JSON.stringify({ error: 'AI 응답 생성에 실패했습니다.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
}
