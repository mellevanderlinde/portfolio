'use client'
import type { ReactNode } from 'react'
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { TextLoop } from '@/components/ui/text-loop'
import { getYear } from '@/lib/utils'

const themes = [
  {
    icon: <SunIcon className="h-4 w-4" />,
    id: 'light',
    label: 'Light',
  },
  {
    icon: <MoonIcon className="h-4 w-4" />,
    id: 'dark',
    label: 'Dark',
  },
  {
    icon: <MonitorIcon className="h-4 w-4" />,
    id: 'system',
    label: 'System',
  },
]

// eslint-disable-next-line ts/naming-convention
function ThemeSwitch(): ReactNode {
  const [mounted, setMounted] = useState(false)
  const { setTheme, theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <AnimatedBackground
      className="pointer-events-none rounded-lg bg-zinc-100 dark:bg-zinc-800"
      defaultValue={theme}
      transition={{
        bounce: 0,
        duration: 0.2,
        type: 'spring',
      }}
      enableHover={false}
      onValueChange={(id) => {
        setTheme(id as string)
      }}
    >
      {themes.map((theme) => {
        return (
          <button
            key={theme.id}
            className="inline-flex h-7 w-7 items-center justify-center text-zinc-500 transition-colors duration-100 focus-visible:outline-2 data-[checked=true]:text-zinc-950 dark:text-zinc-400 dark:data-[checked=true]:text-zinc-50"
            type="button"
            aria-label={`Switch to ${theme.label} theme`}
            data-id={theme.id}
          >
            {theme.icon}
          </button>
        )
      })}
    </AnimatedBackground>
  )
}

// eslint-disable-next-line ts/naming-convention
export function Footer(): ReactNode {
  return (
    <footer className="mt-24 border-t border-zinc-100 px-0 py-4 dark:border-zinc-800">
      <div className="flex items-center justify-between">
        <a href="https://github.com/mellevanderlinde/portfolio" target="_blank" rel="noopener noreferrer">
          <TextLoop className="text-xs text-zinc-500">
            <span>
              {`© ${getYear()} Melle`}
            </span>
            <span>View source code</span>
          </TextLoop>
        </a>
        <div className="text-xs text-zinc-400">
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  )
}
