import type { ReactNode } from 'react'
import { highlight } from 'sugar-high'
import { z } from 'zod'

const codeSchema = z.object({
  children: z.string(),
  className: z.enum(['language-typescript', 'language-yaml']).optional(),
})

// eslint-disable-next-line ts/naming-convention
export function Code(props: z.infer<typeof codeSchema>): ReactNode {
  const { children, className } = codeSchema.parse(props)
  const code = className === 'language-typescript' ? highlight(children) : children
  return <code dangerouslySetInnerHTML={{ __html: code }} />
}
