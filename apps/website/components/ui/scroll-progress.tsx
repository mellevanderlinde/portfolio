'use client'

import type { SpringOptions } from 'motion/react'
import type { ReactNode, RefObject } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { cn } from '@/lib/utils'

interface ScrollProgressProps {
  className?: string
  springOptions?: SpringOptions
  containerRef?: RefObject<HTMLDivElement>
}

const defaultSpringOptions: SpringOptions = {
  damping: 50,
  restDelta: 0.001,
  stiffness: 200,
}

// eslint-disable-next-line ts/naming-convention
export function ScrollProgress({
  className,
  containerRef,
  springOptions,
}: ScrollProgressProps): ReactNode {
  const { scrollYProgress } = useScroll({
    container: containerRef,
    layoutEffect: Boolean(containerRef?.current),
  })

  const scaleX = useSpring(scrollYProgress, {
    ...defaultSpringOptions,
    ...(springOptions ?? {}),
  })

  return (
    <motion.div
      className={cn('inset-x-0 top-0 h-1 origin-left', className)}
      style={{
        scaleX,
      }}
    />
  )
}
