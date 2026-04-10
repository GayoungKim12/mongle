export function checkStructure(filePath: string, code: string) {
  const errors: string[] = []

  if (filePath.includes('/app/') && code.includes('useState')) {
    errors.push('Do not use business logic inside app/')
  }

  if (code.split('\n').length > 300) {
    errors.push('File too long: must split into smaller components')
  }

  return errors
}
