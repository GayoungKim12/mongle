export function checkApi(filePath: string, code: string) {
  const errors: string[] = []

  const isApiRoute = filePath.includes('/app/api/')

  // API route는 반드시 try/catch로 감싸야 한다
  // 없으면 AI SDK 에러(429, 503 등) 발생 시 응답이 hanging됨
  if (isApiRoute) {
    const hasExport = code.includes('export async function') || code.includes('export function')
    const hasTryCatch = code.includes('try {') || code.includes('try{')
    if (hasExport && !hasTryCatch) {
      errors.push('API route handler must have try/catch — unhandled errors cause the response to hang indefinitely')
    }
  }

  // ReadableStream 내부의 start()는 반드시 try/catch로 감싸야 한다
  // 없으면 스트리밍 중 에러 발생 시 controller가 닫히지 않아 클라이언트가 무한 대기
  if (code.includes('new ReadableStream')) {
    const hasStartMethod = code.includes('async start(controller)')
    const hasTryCatchInStream = (() => {
      const streamIdx = code.indexOf('new ReadableStream')
      const afterStream = code.slice(streamIdx)
      return afterStream.includes('try {') || afterStream.includes('try{')
    })()

    if (hasStartMethod && !hasTryCatchInStream) {
      errors.push(
        'ReadableStream start() must have try/catch and call controller.error(e) on failure — ' +
        'otherwise the stream never closes on error'
      )
    }
  }

  return errors
}
