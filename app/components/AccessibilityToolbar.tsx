'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState, useSyncExternalStore } from 'react'
import Button from './Button'
import { cn } from '@/lib/cn'

const MULTIPLIERS = [
  {
    name: 'Default',
    amount: 100,
  },
  {
    name: 'Large',
    amount: 125,
  },
  {
    name: 'Larger',
    amount: 150,
  },
] as const

const subscribe = () => () => {}

const AccessibilityToolbar = () => {
  const [textScale, setTextScale] = useState<number>(100)
  const { resolvedTheme, setTheme } = useTheme()
  useEffect(() => {
    const root = document.documentElement
    root.style.fontSize = `${textScale}%`

    const size =
      MULTIPLIERS.find((m) => m.amount === textScale)?.name.toLowerCase() ??
      'default'
    root.dataset.textSize = size
  }, [textScale])

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  const isDark = mounted && resolvedTheme === 'dark'
  return (
    <section
      aria-label="Accessibility options"
      className="flex min-h-15 items-end bg-surface py-2 font-bold"
    >
      <div className="mx-auto flex w-11/12 max-w-300 items-end justify-between max-mobile:flex-col max-mobile:items-start max-mobile:gap-2 max-mobile:py-2">
        <div
          role="group"
          aria-labelledby="accessibility-text-size"
          className="flex flex-wrap items-center justify-start gap-2 max-mobile:flex-col max-mobile:items-start"
        >
          <span id="accessibility-text-size">Text Size</span>
          <div className="me-8 flex flex-wrap gap-2">
            {MULTIPLIERS.map((multi) => {
              const isActive = textScale === multi.amount
              return (
                <Button
                  key={`text-multiplier-${multi.name}`}
                  aria-pressed={isActive}
                  className={cn(
                    !isActive &&
                      'border-2 border-border-strong bg-transparent text-border-strong',
                  )}
                  text={multi.name}
                  icon={isActive ? 'checkmark' : undefined}
                  onClick={() => setTextScale(multi.amount)}
                />
              )
            })}
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            className="text-nowrap"
            aria-pressed={isDark}
            text={'Dark theme'}
            icon={isDark ? 'checkmark' : undefined}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
          />
        </div>
      </div>
    </section>
  )
}

export default AccessibilityToolbar
