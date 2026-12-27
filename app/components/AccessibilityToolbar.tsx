'use client'
import { useTheme } from 'next-themes'
import { useEffect, useId, useState, useSyncExternalStore } from 'react'
import Button from "./Button"
import { cn } from "@/lib/cn"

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

        const size = MULTIPLIERS.find((m) => m.amount === textScale)?.name.toLowerCase() ?? 'default'
        root.dataset.textSize = size
    }, [textScale])


    const mounted = useSyncExternalStore(subscribe, () => true, () => false)
    const isDark = mounted && resolvedTheme === 'dark'
    return (
        <section aria-label="Accessibility options" className="min-h-15 bg-surface font-bold flex items-center">
            <div className="w-11/12 max-w-300 mx-auto flex justify-end items-center max-mobile:flex-col max-mobile:gap-2 max-mobile:items-start max-mobile:py-2">
            <div role="group" aria-labelledby="accessibility-text-size" className="flex justify-end items-center max-mobile:items-start max-mobile:flex-col gap-2 px-2 tablet:px-8 flex-wrap">
                <span id="accessibility-text-size">Text Size</span>
                <div className='flex gap-2 flex-wrap'>
                    {MULTIPLIERS.map((multi) => {
                        const isActive = textScale === multi.amount
                        return (
                            <Button key={`text-multiplier-${multi.name}`} aria-pressed={isActive} className={cn(!isActive && 'bg-transparent border-2 border-border-strong text-border-strong')} text={multi.name} icon={isActive ? "checkmark" : undefined} onClick={() => setTextScale(multi.amount)}/>
                        )
                    })}
                </div>
            </div>
            <div className="flex justify-end px-2 tablet:px-8">
                <Button aria-pressed={isDark} text={'Dark theme'} icon={isDark ? "checkmark" : undefined} onClick={() => setTheme(isDark ? 'light' : 'dark')}/>
            </div>
            </div>
        </section>
    )
}

export default AccessibilityToolbar