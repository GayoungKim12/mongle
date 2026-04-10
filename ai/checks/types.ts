export function checkTypes(filePath: string, code: string) {
  const errors: string[] = []

  if (
    filePath.includes('/constants/') &&
    code.includes('type ')
  ) {
    errors.push('Do not define types inside constants')
  }

  return errors
}
