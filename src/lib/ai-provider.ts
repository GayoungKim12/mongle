type AIProvider = 'anthropic' | 'gemini'

function getProvider(): AIProvider {
  return process.env.AI_PROVIDER === 'anthropic' ? 'anthropic' : 'gemini'
}

export async function streamComfortResponse(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream<Uint8Array>> {
  const provider = getProvider()
  return provider === 'anthropic'
    ? streamWithAnthropic(journalText, systemPrompt)
    : streamWithGemini(journalText, systemPrompt)
}

async function streamWithAnthropic(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream<Uint8Array>> {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  return new ReadableStream({
    async start(controller) {
      try {
        const response = await client.messages.create({
          model: 'claude-opus-4-6',
          max_tokens: 1024,
          system: systemPrompt,
          messages: [{ role: 'user', content: journalText }],
          stream: true,
        })

        for await (const event of response) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(new TextEncoder().encode(event.delta.text))
          }
        }
        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })
}

async function streamWithGemini(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream<Uint8Array>> {
  const { GoogleGenerativeAI } = await import('@google/generative-ai')
  const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? '')
  const model = genai.getGenerativeModel({
    model: 'gemini-3-flash-preview',
    systemInstruction: systemPrompt,
  })

  return new ReadableStream({
    async start(controller) {
      try {
        const result = await model.generateContentStream(journalText)
        for await (const chunk of result.stream) {
          const text = chunk.text()
          if (text) controller.enqueue(new TextEncoder().encode(text))
        }
        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })
}
