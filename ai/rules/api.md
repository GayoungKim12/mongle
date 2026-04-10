# API Route Rules

- API route handlers (export async function GET/POST/...) MUST be wrapped in try/catch
  - Without it: AI SDK errors (429, 503, network) cause the response to hang indefinitely
  - On error: return a Response with status 500 and a JSON error body

- ReadableStream `start(controller)` MUST have try/catch
  - On error: call `controller.error(error)` — never let the stream close silently
  - Without it: the client waits forever when the stream encounters an error

- AI model names must be verified against the available models list before use
  - gemini-2.0-flash may hit free-tier quota limits → use gemini-3-flash-preview
  - Never hardcode a model name without confirming it works with the current API key
