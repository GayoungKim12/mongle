import { checkStructure } from '../ai/checks/structure'
import { checkComponent } from '../ai/checks/component'
import { checkTypes }     from '../ai/checks/types'
import { checkApi }       from '../ai/checks/api'

async function run() {
  let code = await ai.generate({
    rules: [
      'structure.md',
      'component.md',
      'types.md',
      'api.md',
    ],
    task: 'Create ProductList component',
  })

  let errors = [
    ...checkStructure('file.tsx', code),
    ...checkComponent('file.tsx', code),
    ...checkTypes('file.tsx', code),
    ...checkApi('file.tsx', code),
  ]

  while (errors.length > 0) {
    code = await ai.fix({
      code,
      errors,
    })

    errors = [
      ...checkStructure('file.tsx', code),
      ...checkComponent('file.tsx', code),
      ...checkTypes('file.tsx', code),
      ...checkApi('file.tsx', code),
    ]
  }

  return code
}

run()
