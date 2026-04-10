export function checkComponent(filePath: string, code: string) {
  const errors: string[] = []

  if (
    filePath.includes('/components/ui/') &&
    code.includes('@/types/models')
  ) {
    errors.push('UI components must not import domain models')
  }

  const exportedComponents = (
    code.match(/^export (function|const) [A-Z][A-Za-z0-9]*/gm) ?? []
  )
  if (exportedComponents.length > 1) {
    errors.push(
      `One component per file: found ${exportedComponents.length} exported components (${exportedComponents.map(m => m.split(' ').pop()).join(', ')}). Split into separate files.`
    )
  }

  return errors
}
