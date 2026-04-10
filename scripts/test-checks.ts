import { checkApi } from '../ai/checks/api'

const badRoute = `export async function POST(req: Request) {
  const stream = await streamComfortResponse()
  return new Response(stream)
}`

const goodRoute = `export async function POST(req: Request) {
  try {
    const stream = await streamComfortResponse()
    return new Response(stream)
  } catch(e) { return new Response('error', { status: 500 }) }
}`

const badStream = `return new ReadableStream({
  async start(controller) {
    for await (const chunk of result) { controller.enqueue(chunk) }
    controller.close()
  }
})`

const goodStream = `return new ReadableStream({
  async start(controller) {
    try {
      for await (const chunk of result) { controller.enqueue(chunk) }
      controller.close()
    } catch(e) { controller.error(e) }
  }
})`

console.log('bad route  :', checkApi('/app/api/route.ts', badRoute))
console.log('good route :', checkApi('/app/api/route.ts', goodRoute))
console.log('bad stream :', checkApi('/lib/provider.ts', badStream))
console.log('good stream:', checkApi('/lib/provider.ts', goodStream))
